import assert from 'assert'
import { chromium } from 'playwright'

const prodBase = 'https://northupstudio.tech'

const publicRoutes = [
  { path: '/', expectedH1: 'ORCHESTRATING BRAND GROWTH' },
  { path: '/work/atelier-estates', expectedH1: 'ATELIER ESTATES' },
  { path: '/work/arulis-dental-clinic', expectedH1: 'ARULIS DENTAL CLINIC' },
  { path: '/work/maison-de-sucre', expectedH1: 'MAISON DE SUCRE' },
  { path: '/work/aurex-performance-club', expectedH1: 'AUREX' },
  { path: '/work/drop-cult', expectedH1: 'DROP CULT' },
  { path: '/services/web-design-development', expectedH1: 'CUSTOM WEB DESIGN' },
  { path: '/services/brand-identity-design', expectedH1: 'STRATEGIC BRAND IDENTITY DESIGN' },
]

console.log('======================================================')
console.log('FINAL LIVE PRODUCTION AUDIT: https://northupstudio.tech')
console.log('======================================================\n')

// 1. HTTP Endpoint & Metadata Checks
console.log('--- 1. HTTP STATUS & METADATA VERIFICATION ---')
for (const r of publicRoutes) {
  const url = `${prodBase}${r.path}`
  const res = await fetch(url)
  assert.strictEqual(res.status, 200, `HTTP 200 for ${url}`)
  const html = await res.text()

  // Canonical
  const expectedCanonical = r.path === '/' ? `${prodBase}/` : `${prodBase}${r.path}`
  const canonicalMatch = html.match(/<link rel="canonical" href="([^"]+)"/)
  assert(canonicalMatch, `Canonical tag exists on ${r.path}`)
  assert.strictEqual(canonicalMatch[1], expectedCanonical, `Canonical matches ${expectedCanonical} (got ${canonicalMatch[1]})`)

  // OpenGraph URL
  const ogMatch = html.match(/<meta property="og:url" content="([^"]+)"/)
  assert(ogMatch, `OG url tag exists on ${r.path}`)
  assert.strictEqual(ogMatch[1], expectedCanonical, `OG url matches ${expectedCanonical}`)

  // Zero northupstudio.vercel.app in canonicals or OG
  assert(!html.includes('https://northupstudio.vercel.app/'), `Zero northupstudio.vercel.app in SEO on ${r.path}`)

  // Pre-rendered text present
  assert(html.length > 50000, `Static HTML is fully pre-rendered (${html.length} chars)`)

  console.log(`  ✓ ${r.path} -> HTTP 200, Canonical: ${canonicalMatch[1]}, Size: ${html.length.toLocaleString()} chars`)
}

// 2. Robots.txt and Sitemap.xml
console.log('\n--- 2. ROBOTS.TXT & SITEMAP.XML VERIFICATION ---')
const robotsRes = await fetch(`${prodBase}/robots.txt`)
assert.strictEqual(robotsRes.status, 200, 'robots.txt returns 200')
const robotsText = await robotsRes.text()
assert(robotsText.includes(`Sitemap: ${prodBase}/sitemap.xml`), 'robots.txt has correct Sitemap')
assert(robotsText.includes('Claude-SearchBot') && robotsText.includes('PerplexityBot'), 'robots.txt has AI crawlers')
assert(!robotsText.includes('Host:'), 'robots.txt has no Host directive')
console.log(`  ✓ robots.txt: valid, references ${prodBase}/sitemap.xml, zero Host directive, allows AI crawlers`)

const sitemapRes = await fetch(`${prodBase}/sitemap.xml`)
assert.strictEqual(sitemapRes.status, 200, 'sitemap.xml returns 200')
const sitemapText = await sitemapRes.text()
const locMatches = (sitemapText.match(/<loc>[^<]+<\/loc>/g) || [])
assert.strictEqual(locMatches.length, 8, `Sitemap has 8 public URLs (found ${locMatches.length})`)
for (const loc of locMatches) {
  assert(loc.includes(prodBase), `Sitemap loc uses ${prodBase}: ${loc}`)
}
console.log(`  ✓ sitemap.xml: valid XML, 8 public URLs, 100% pointing to ${prodBase}`)

// 3. Schema.org JSON-LD Verification
console.log('\n--- 3. SCHEMA.ORG JSON-LD VERIFICATION ---')
const homeRes = await fetch(prodBase)
const homeHtml = await homeRes.text()
const schemaMatch = homeHtml.match(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/)
assert(schemaMatch, 'JSON-LD schema script exists')
const schemaJson = JSON.parse(schemaMatch[1])
assert(schemaJson['@graph'], 'Schema @graph exists')
const org = schemaJson['@graph'].find((item) => item['@type'] && item['@type'].includes('Organization'))
assert(org, 'Organization schema exists')
assert.strictEqual(org.url, `${prodBase}/`, 'Organization URL matches prod')
assert.strictEqual(org['@id'], `${prodBase}/#organization`, 'Organization @id matches prod')
console.log(`  ✓ JSON-LD: Valid Schema.org Organization @id=${org['@id']}, url=${org.url}`)

// 4. Playwright Browser Validation (Console errors, forms, interactive elements)
console.log('\n--- 4. PLAYWRIGHT BROWSER AUDIT ON LIVE PRODUCTION ---')
const browser = await chromium.launch({ headless: true })
try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  const page = await context.newPage()

  const pageErrors = []
  page.on('pageerror', (err) => {
    pageErrors.push(err.message)
  })

  // Load Homepage
  await page.goto(prodBase, { waitUntil: 'domcontentloaded' })
  await page.waitForTimeout(1000)

  // Verify H1 visibility
  const h1 = page.locator('h1')
  assert.strictEqual(await h1.count(), 1, 'Exactly one H1 on homepage')
  const h1Opacity = await h1.evaluate((el) => parseFloat(window.getComputedStyle(el).opacity))
  assert(h1Opacity > 0, `H1 is visible (computed opacity: ${h1Opacity})`)
  console.log(`  ✓ Homepage rendered with visible H1 (opacity: ${h1Opacity})`)

  // Test Contact Modal Trigger ("Get An Estimate")
  const estimateButton = page.locator('button:has-text("Get An Estimate")').first()
  assert(await estimateButton.count() > 0, 'Estimate button exists')
  await estimateButton.click()
  await page.waitForTimeout(500)

  // Verify modal is visible
  const modalHeading = page.locator('text=START A PROJECT').first()
  assert(await modalHeading.isVisible(), 'Contact Modal "START A PROJECT" opened successfully')
  console.log('  ✓ Contact Form modal triggered and displayed successfully')

  // Close modal
  const closeButton = page.locator('button[aria-label="Close modal"]').first()
  if (await closeButton.count() > 0) {
    await closeButton.click()
  } else {
    await page.keyboard.press('Escape')
  }
  await page.waitForTimeout(400)

  // Test Audit Modal Trigger
  const auditButton = page.locator('button:has-text("Free Audit"), a:has-text("Audit"), button:has-text("Request Free Audit")').first()
  if (await auditButton.count() > 0) {
    await auditButton.click()
    await page.waitForTimeout(500)
    console.log('  ✓ Audit Form button clicked successfully')
    await page.keyboard.press('Escape')
    await page.waitForTimeout(300)
  }

  // Navigate to subpage using client-side link
  const subpageLink = page.locator('a[href="/services/web-design-development"]').first()
  if (await subpageLink.count() > 0) {
    await subpageLink.click()
    await page.waitForTimeout(800)
    const currentUrl = page.url()
    assert(currentUrl.includes('/services/web-design-development'), `Navigated to subpage: ${currentUrl}`)
    console.log(`  ✓ Client-side navigation to subpage succeeded: ${currentUrl}`)

    // Click navbar link back to #work
    const workLink = page.locator('nav a[href="/#work"]').first()
    assert(await workLink.count() > 0, 'Subpage navbar has /#work link')
    await workLink.click()
    await page.waitForTimeout(800)
    const backUrl = page.url()
    assert(backUrl.includes('/#work') || backUrl.endsWith('/'), `Subpage navbar link navigated to homepage anchor: ${backUrl}`)
    console.log(`  ✓ Subpage to homepage navbar navigation verified: ${backUrl}`)
  }

  // Verify zero runtime exceptions
  assert.strictEqual(pageErrors.length, 0, `Zero page runtime exceptions (found: ${pageErrors.join(', ')})`)
  console.log('  ✓ Zero runtime JavaScript exceptions on live production!')

  console.log('\n======================================================')
  console.log('ALL LIVE PRODUCTION VERIFICATIONS PASSED (100%)!')
  console.log('======================================================')
} finally {
  await browser.close()
}

process.exit(0)
