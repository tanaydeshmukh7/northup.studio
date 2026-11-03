import http from 'http'
import fs from 'fs'
import path from 'path'
import { chromium } from 'playwright'
import assert from 'assert'
import { BASE_PRODUCTION_URL, SEO_PAGES } from '../src/services/seoData.js'

const PORT = 5174
const distDir = path.resolve('dist')

const routesToTest = [
  { path: '/', expectedTitlePart: 'Northup Studio', expectedH1: 'ORCHESTRATING BRAND GROWTH' },
  { path: '/work/atelier-estates', expectedTitlePart: 'Atelier Estates', expectedH1: 'ATELIER ESTATES' },
  { path: '/work/arulis-dental-clinic', expectedTitlePart: 'Aurelis Dental', expectedH1: 'ARULIS DENTAL CLINIC' },
  { path: '/work/maison-de-sucre', expectedTitlePart: 'Maison de Sucre', expectedH1: 'MAISON DE SUCRE' },
  { path: '/work/aurex-performance-club', expectedTitlePart: 'Aurex', expectedH1: 'AUREX' },
  { path: '/work/drop-cult', expectedTitlePart: 'Drop Cult', expectedH1: 'DROP CULT' },
  { path: '/services/web-design-development', expectedTitlePart: 'Web Design', expectedH1: 'CUSTOM WEB DESIGN' },
  { path: '/services/brand-identity-design', expectedTitlePart: 'Brand Identity', expectedH1: 'STRATEGIC BRAND IDENTITY DESIGN' },
]

// Create static file server for dist/
const server = http.createServer((req, res) => {
  let reqPath = req.url.split('?')[0]
  if (reqPath.endsWith('/')) reqPath += 'index.html'
  if (!path.extname(reqPath)) {
    const tryHtml = path.resolve(distDir, reqPath.replace(/^\/+/, ''), 'index.html')
    if (fs.existsSync(tryHtml)) {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
      return res.end(fs.readFileSync(tryHtml))
    }
  }
  const cleanPath = path.resolve(distDir, reqPath.replace(/^\/+/, ''))

  if (fs.existsSync(cleanPath) && fs.statSync(cleanPath).isFile()) {
    const ext = path.extname(cleanPath)
    const contentTypes = {
      '.html': 'text/html; charset=utf-8',
      '.js': 'application/javascript; charset=utf-8',
      '.css': 'text/css; charset=utf-8',
      '.svg': 'image/svg+xml',
      '.png': 'image/png',
      '.jpg': 'image/jpeg',
      '.woff2': 'font/woff2',
      '.json': 'application/json',
      '.xml': 'application/xml',
      '.txt': 'text/plain',
    }
    res.writeHead(200, { 'Content-Type': contentTypes[ext] || 'application/octet-stream' })
    return res.end(fs.readFileSync(cleanPath))
  }
  res.writeHead(404, { 'Content-Type': 'text/plain' })
  res.end('Not Found')
})

await new Promise((resolve) => server.listen(PORT, resolve))
console.log(`Server running at http://localhost:${PORT}`)

let browser
let totalTests = 0
let passedTests = 0

try {
  browser = await chromium.launch({ headless: true })
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  const page = await context.newPage()

  const consoleErrors = []
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text())
    }
  })
  page.on('pageerror', (err) => {
    consoleErrors.push(err.message)
  })

  console.log('\n--- 1. AUDITING ALL 8 PUBLIC ROUTES (DESKTOP) ---')
  const seenTitles = new Set()
  const seenDescriptions = new Set()
  const seenCanonicals = new Set()

  for (const r of routesToTest) {
    const url = `http://localhost:${PORT}${r.path}`
    const resp = await page.goto(url, { waitUntil: 'domcontentloaded' })
    assert.strictEqual(resp.status(), 200, `HTTP status 200 for ${r.path}`)
    totalTests++
    passedTests++

    // Title
    const title = await page.title()
    assert(title && title.toLowerCase().includes(r.expectedTitlePart.toLowerCase()), `Title for ${r.path} includes "${r.expectedTitlePart}" (got "${title}")`)
    assert(!seenTitles.has(title), `Title for ${r.path} is unique: "${title}"`)
    seenTitles.add(title)
    totalTests++
    passedTests++

    // Meta Description
    const metaDesc = await page.$eval('meta[name="description"]', (el) => el.getAttribute('content'))
    assert(metaDesc && metaDesc.length > 20, `Meta description exists for ${r.path}`)
    assert(!seenDescriptions.has(metaDesc), `Meta description for ${r.path} is unique`)
    seenDescriptions.add(metaDesc)
    totalTests++
    passedTests++

    // Canonical URL
    const canonical = await page.$eval('link[rel="canonical"]', (el) => el.getAttribute('href'))
    assert(canonical.startsWith(BASE_PRODUCTION_URL), `Canonical starts with ${BASE_PRODUCTION_URL}`)
    assert(!canonical.includes('northupstudio.tech'), `Canonical does NOT reference inactive custom domain`)
    assert(!seenCanonicals.has(canonical), `Canonical for ${r.path} is unique: ${canonical}`)
    seenCanonicals.add(canonical)
    totalTests++
    passedTests++

    // OpenGraph URL
    const ogUrl = await page.$eval('meta[property="og:url"]', (el) => el.getAttribute('content'))
    assert.strictEqual(ogUrl, canonical, `OG url matches canonical for ${r.path}`)
    totalTests++
    passedTests++

    // H1 check: exactly one H1 per page
    const h1Elements = await page.$$('h1')
    assert.strictEqual(h1Elements.length, 1, `Exactly one <h1> on ${r.path} (found ${h1Elements.length})`)
    const h1Text = (await h1Elements[0].innerText()).replace(/\s+/g, ' ').toUpperCase()
    assert(h1Text.includes(r.expectedH1), `H1 for ${r.path} contains "${r.expectedH1}" (got "${h1Text}")`)
    
    // Wait for initial entrance animations to settle
    await page.waitForTimeout(900)

    // Check computed opacity and visibility of H1
    const h1Visibility = await h1Elements[0].evaluate((el) => {
      const style = window.getComputedStyle(el)
      return {
        opacity: parseFloat(style.opacity),
        display: style.display,
        visibility: style.visibility,
      }
    })
    assert(h1Visibility.opacity > 0, `H1 is visually visible on ${r.path} (computed opacity: ${h1Visibility.opacity})`)
    assert.notStrictEqual(h1Visibility.visibility, 'hidden', `H1 visibility is not hidden on ${r.path}`)
    totalTests += 2
    passedTests += 2

    // Check heading hierarchy: no skipped levels (e.g., no H3 directly under H1 without H2)
    const headings = await page.$$eval('h1, h2, h3, h4, h5, h6', (elements) =>
      elements.map((el) => parseInt(el.tagName.replace('H', ''), 10))
    )
    for (let i = 0; i < headings.length - 1; i++) {
      const current = headings[i]
      const next = headings[i + 1]
      // Next heading should not skip more than 1 level down (e.g. 1 -> 3 is a skip, 1 -> 2 is fine, 3 -> 1 or 3 -> 2 is climbing up)
      assert(next <= current + 1, `Heading level skip detected on ${r.path}: H${current} followed by H${next}`)
    }
    totalTests++
    passedTests++

    console.log(`  ✓ Route ${r.path} [OK: 200, unique metadata, 1 H1 ("${r.expectedH1}"), valid hierarchy]`)
  }

  console.log('\n--- 2. VERIFYING NAVBAR CROSS-ROUTE ANCHOR NAVIGATION ---')
  // Navigate to a subpage: /services/web-design-development
  await page.goto(`http://localhost:${PORT}/services/web-design-development`, { waitUntil: 'domcontentloaded' })
  // Check the navbar link for Work
  const workLink = await page.$('a[href="/#work"]')
  assert(workLink, 'Navbar has root-relative /#work anchor')
  const servicesLink = await page.$('a[href="/#services"]')
  assert(servicesLink, 'Navbar has root-relative /#services anchor')
  const aboutLink = await page.$('a[href="/#about"]')
  assert(aboutLink, 'Navbar has root-relative /#about anchor')
  totalTests += 3
  passedTests += 3

  // Click on Work link
  await Promise.all([
    page.waitForNavigation({ waitUntil: 'domcontentloaded' }),
    workLink.click(),
  ])
  const currentUrl = page.url()
  assert(currentUrl.includes('/#work') || currentUrl.endsWith('/'), `Navigated back to homepage anchor from subpage (url: ${currentUrl})`)
  console.log(`  ✓ Subpage navbar click navigated to homepage: ${currentUrl}`)
  totalTests++
  passedTests++

  console.log('\n--- 3. VERIFYING APPROACH.JSX ARIA LABELS ---')
  await page.goto(`http://localhost:${PORT}/`, { waitUntil: 'domcontentloaded' })
  const serviceGuideLinks = await page.$$('a[aria-label*="service"], a[aria-label*="Service"]')
  assert(serviceGuideLinks.length >= 2, `Approach section service guide links have aria-labels (found ${serviceGuideLinks.length})`)
  for (const btn of serviceGuideLinks) {
    const label = await btn.getAttribute('aria-label')
    console.log(`  ✓ Found service guide link with aria-label="${label}"`)
  }
  totalTests++
  passedTests++

  console.log('\n--- 4. MOBILE VIEWPORT NAVIGATION (390x844) ---')
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto(`http://localhost:${PORT}/services/brand-identity-design`, { waitUntil: 'domcontentloaded' })
  
  // Find mobile menu toggle
  const menuButton = await page.$('button[aria-label="Toggle menu"]')
  assert(menuButton, 'Mobile menu toggle button exists')
  await menuButton.click()
  await page.waitForTimeout(400)

  // Verify mobile menu items have root-relative links
  const mobileWorkLink = page.locator('a[href="/#work"]:visible').first()
  assert((await mobileWorkLink.count()) > 0, 'Visible mobile menu contains root-relative /#work link')
  
  await mobileWorkLink.click()
  await page.waitForTimeout(400)
  const mobileCurrentUrl = page.url()
  assert(mobileCurrentUrl.includes('/#work') || mobileCurrentUrl.endsWith('/'), `Mobile navigation back to homepage succeeded (url: ${mobileCurrentUrl})`)
  console.log(`  ✓ Mobile menu navigated from subpage to homepage: ${mobileCurrentUrl}`)
  totalTests += 2
  passedTests += 2

  console.log('\n--- 5. CONSOLE AND RUNTIME ERRORS CHECK ---')
  const filteredErrors = consoleErrors.filter((e) => !e.includes('favicon.ico'))
  assert.strictEqual(filteredErrors.length, 0, `Zero runtime console errors (found ${filteredErrors.length}: ${filteredErrors.join(', ')})`)
  console.log('  ✓ Zero runtime console errors across all audited pages')
  totalTests++
  passedTests++

  console.log(`\n======================================================`)
  console.log(`ALL PLAYWRIGHT AUDIT TESTS PASSED: ${passedTests}/${totalTests}`)
  console.log(`======================================================`)
} finally {
  if (browser) await browser.close()
  server.close()
}

process.exit(0)
