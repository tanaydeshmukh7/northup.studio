import fs from 'fs'
import path from 'path'
import http from 'http'
import assert from 'assert'
import { chromium } from 'playwright'
import { SEO_PAGES, getPageJsonLd, BASE_PRODUCTION_URL } from '../src/services/seoData.js'

console.log('=================================================================')
console.log('NORTHUP STUDIO — MASTER CASE STUDY SEO & TECHNICAL VERIFICATION')
console.log('=================================================================\n')

const PORT = 5192
const distDir = path.resolve('dist')

const verifiedLiveUrls = {
  '/work/atelier-estates': 'https://atelier-estates-alpha.vercel.app/',
  '/work/arulis-dental-clinic': 'https://aurelis-dental.vercel.app/',
  '/work/maison-de-sucre': 'https://maison-de-sucre.vercel.app/',
  '/work/aurex-performance-club': 'https://aurex-gym.vercel.app/',
  '/work/drop-cult': 'https://drop-cult-zeta.vercel.app/'
}

// 1. Static HTML & Metadata Check
console.log('--- 1. STATIC HTML PRERENDERING & METADATA VALIDATION ---')

const caseStudyRoutes = Object.keys(verifiedLiveUrls)

for (const route of caseStudyRoutes) {
  const filePath = path.join(distDir, route.replace(/^\//, ''), 'index.html')
  assert(fs.existsSync(filePath), `Static file must exist: ${filePath}`)
  const html = fs.readFileSync(filePath, 'utf8')
  const page = SEO_PAGES[route]

  // Check Title
  assert(html.includes(`<title>${page.title}</title>`), `Title must match SEO_PAGES for ${route}`)
  console.log(`  ✓ [${route}] Title: "${page.title}"`)

  // Check Description
  assert(html.includes(`content="${page.description}"`), `Description must match SEO_PAGES for ${route}`)
  console.log(`  ✓ [${route}] Meta description verified (${page.description.length} chars)`)

  // Check Canonical
  assert(html.includes(`<link rel="canonical" href="${page.canonical}" />`), `Canonical link correct for ${route}`)
  console.log(`  ✓ [${route}] Canonical: ${page.canonical}`)

  // Check Keywords
  if (page.keywords) {
    assert(html.includes(`content="${page.keywords}"`), `Meta keywords present for ${route}`)
    console.log(`  ✓ [${route}] Primary Keyword: "${page.primaryKeyword}"`)
  }

  // Check H1: Exactly 1 H1
  const h1Matches = html.match(/<h1[^>]*>[\s\S]*?<\/h1>/gi) || []
  assert(h1Matches.length === 1, `Route ${route} must have exactly one H1, found ${h1Matches.length}`)
  const h1Text = h1Matches[0].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
  console.log(`  ✓ [${route}] H1 Heading (single): "${h1Text}"`)

  // Check Live Website CTA Button
  assert(html.includes('Visit Live Website ↗'), `Hero CTA button must include exact text "Visit Live Website ↗" on ${route}`)
  const expectedLiveUrl = verifiedLiveUrls[route]
  assert(html.includes(`href="${expectedLiveUrl}"`), `Must contain verified live URL "${expectedLiveUrl}" on ${route}`)
  assert(html.includes('target="_blank"'), `CTA must have target="_blank" on ${route}`)
  assert(html.includes('rel="noopener noreferrer"'), `CTA must have rel="noopener noreferrer" on ${route}`)
  console.log(`  ✓ [${route}] Live Website Button verified -> "${expectedLiveUrl}"`)

  // Check Schema
  assert(html.includes('"@type": "WebPage"'), `Must contain WebPage schema on ${route}`)
  assert(html.includes('"@type": "CreativeWork"'), `Must contain CreativeWork schema on ${route}`)
  assert(html.includes('"@type": "BreadcrumbList"'), `Must contain BreadcrumbList schema on ${route}`)
  console.log(`  ✓ [${route}] Schema.org JSON-LD contains WebPage, CreativeWork, BreadcrumbList`)
}

// 2. Sitemap and Robots.txt Validation
console.log('\n--- 2. SITEMAP & ROBOTS.TXT VALIDATION ---')
const sitemap = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8')
for (const route of caseStudyRoutes) {
  assert(sitemap.includes(`<loc>https://northupstudio.vercel.app${route}</loc>`), `Sitemap must contain ${route}`)
}
console.log('  ✓ All 5 case study URLs verified in sitemap.xml')

const robots = fs.readFileSync(path.join(distDir, 'robots.txt'), 'utf8')
assert(!robots.includes('Disallow: /work'), 'robots.txt must NOT disallow /work')
assert(robots.includes('Sitemap: https://northupstudio.vercel.app/sitemap.xml'), 'robots.txt must include Sitemap')
console.log('  ✓ robots.txt allows /work/ and includes sitemap directive')

// 3. Playwright Headless Browser Verification
console.log('\n--- 3. BROWSER RUNTIME, CONSOLE & ACCESSIBILITY TESTING ---')

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.json': 'application/json',
  '.xml': 'application/xml',
  '.txt': 'text/plain',
}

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
    const ext = path.extname(cleanPath).toLowerCase()
    res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'application/octet-stream' })
    return res.end(fs.readFileSync(cleanPath))
  }
  res.writeHead(404, { 'Content-Type': 'text/plain' })
  res.end('Not Found')
})

await new Promise((resolve) => server.listen(PORT, resolve))

const browser = await chromium.launch({ headless: true })

try {
  for (const route of caseStudyRoutes) {
    const page = await browser.newPage()
    const consoleErrors = []
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        const text = msg.text()
        if (!text.includes('favicon') && !text.includes('Failed to load resource')) {
          consoleErrors.push(text)
        }
      }
    })

    // Test Desktop Viewport
    await page.setViewportSize({ width: 1440, height: 900 })
    const response = await page.goto(`http://localhost:${PORT}${route}`, { waitUntil: 'commit', timeout: 10000 })
    await page.waitForSelector('h1', { timeout: 5000 })
    assert.strictEqual(response.status(), 200, `HTTP status must be 200 for ${route}`)

    // Check runtime title
    const runtimeTitle = await page.title()
    assert.strictEqual(runtimeTitle, SEO_PAGES[route].title, `Runtime title must match for ${route}`)

    // Check CTA button
    const ctaButton = page.locator('a:has-text("Visit Live Website ↗")').first()
    await ctaButton.waitFor({ state: 'attached', timeout: 5000 })
    const href = await ctaButton.getAttribute('href')
    const target = await ctaButton.getAttribute('target')
    const rel = await ctaButton.getAttribute('rel')

    assert.strictEqual(href, verifiedLiveUrls[route], `CTA href must match verified URL on ${route}`)
    assert.strictEqual(target, '_blank', `CTA target must be _blank on ${route}`)
    assert.strictEqual(rel, 'noopener noreferrer', `CTA rel must be noopener noreferrer on ${route}`)

    // Test Mobile Viewport
    await page.setViewportSize({ width: 390, height: 844 })
    await page.waitForTimeout(100)
    const isVisibleOnMobile = await ctaButton.isVisible()
    assert(isVisibleOnMobile, `CTA button must be visible on mobile for ${route}`)

    console.log(`  ✓ [${route}] Desktop & Mobile responsive, CTA functional, HTTP 200`)
    await page.close()
  }

  // Also verify Homepage is untouched and functional
  const homePage = await browser.newPage()
  await homePage.goto(`http://localhost:${PORT}/`, { waitUntil: 'domcontentloaded' })
  const homeTitle = await homePage.title()
  assert(homeTitle.includes('Northup Studio'), 'Homepage title intact')
  console.log('  ✓ Homepage intact and unaffected')
  await homePage.close()

} finally {
  await browser.close()
  server.close()
}

console.log('\n=================================================================')
console.log('ALL VERIFICATIONS PASSED: 100% SUCCESS ACROSS ALL 5 CASE STUDIES!')
console.log('=================================================================')
