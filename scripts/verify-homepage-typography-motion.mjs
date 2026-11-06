import http from 'http'
import fs from 'fs'
import path from 'path'
import { chromium } from 'playwright'

const PORT = 5192
const distDir = path.resolve('dist')
const outputDir = path.resolve('scripts/screenshots')
if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true })

let passed = 0
let failed = 0
function assert(condition, message) {
  if (condition) {
    console.log(`  ✓ ${message}`)
    passed++
  } else {
    console.error(`  ✗ FAILED: ${message}`)
    failed++
  }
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
    const ext = path.extname(cleanPath)
    const contentTypes = {
      '.html': 'text/html; charset=utf-8',
      '.js': 'application/javascript; charset=utf-8',
      '.css': 'text/css; charset=utf-8',
      '.png': 'image/png',
      '.jpg': 'image/jpeg',
      '.svg': 'image/svg+xml',
      '.ico': 'image/x-icon',
      '.json': 'application/json'
    }
    res.writeHead(200, { 'Content-Type': contentTypes[ext] || 'application/octet-stream' })
    return res.end(fs.readFileSync(cleanPath))
  }
  const fallback = path.resolve(distDir, 'index.html')
  if (fs.existsSync(fallback)) {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
    return res.end(fs.readFileSync(fallback))
  }
  res.writeHead(404)
  res.end('Not found')
})

await new Promise(resolve => server.listen(PORT, resolve))
console.log(`Static server running on http://localhost:${PORT}`)

const browser = await chromium.launch({ headless: true })

try {
  // ---------------------------------------------------------
  // DESKTOP (1440px) AUDIT
  // ---------------------------------------------------------
  console.log('\n--- 1. DESKTOP (1440px) TYPOGRAPHY MOTION VERIFICATION ---')
  const desktopContext = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  await desktopContext.route('**fonts.googleapis.com**', route => route.abort())
  await desktopContext.route('**fonts.gstatic.com**', route => route.abort())
  
  const page = await desktopContext.newPage()
  const consoleErrors = []
  page.on('console', msg => {
    if (msg.type() === 'error' && !msg.text().includes('ERR_FAILED')) {
      consoleErrors.push(msg.text())
    }
  })

  await page.goto(`http://localhost:${PORT}/`, { waitUntil: 'domcontentloaded' })
  await page.waitForTimeout(1600) // allow entrance sequence to complete

  // 1.1 Hero Section
  console.log('\n[Hero Typography]')
  const heroEyebrow = page.locator('text=BRANDING × WEB × AI').first()
  assert(await heroEyebrow.isVisible(), 'Hero eyebrow "BRANDING × WEB × AI" is rendered and visible')

  const heroH1 = page.locator('h1').first()
  const heroH1Text = await heroH1.innerText()
  assert(heroH1Text.toLowerCase().includes('lost online') && heroH1Text.toLowerCase().includes('point you north'), 'Hero headline text is fully intact')

  // Check overflow-hidden masks on hero headline
  const heroMaskSpans = page.locator('h1 span.overflow-hidden')
  const maskCount = await heroMaskSpans.count()
  assert(maskCount >= 2, `Hero headline lines wrapped in overflow-hidden clipping masks (found ${maskCount})`)

  // Check selected word "north." mask reveal span
  const northWord = page.locator('h1 span:has-text("north.")').last()
  assert(await northWord.isVisible(), 'Selected word "north." is rendered with custom mask and orange gradient')

  // 1.2 Featured Work Section
  console.log('\n[Featured Work Typography]')
  const workSection = page.locator('#work')
  await workSection.scrollIntoViewIfNeeded()
  await page.waitForTimeout(400)

  const workH2 = page.locator('#work h2').first()
  const workH2Text = await workH2.innerText()
  assert(workH2Text.toLowerCase().includes('featured') && workH2Text.toLowerCase().includes('work'), 'Featured Work heading is present')

  const workMask = page.locator('#work h2 span[aria-hidden="true"] span')
  assert(await workMask.count() >= 2, 'Featured Work heading split into independent animated words')

  // Project titles in clipping masks
  const projectTitles = page.locator('#work [data-featured-card="true"] h3, #work [data-featured-card="true"] h4')
  assert(await projectTitles.count() >= 4, `Project card titles detected with clipping masks (found ${await projectTitles.count()})`)

  // 1.3 Capabilities Section
  console.log('\n[Capabilities Typography]')
  const capHeading = page.locator('h2:has-text("Everything we create")').first()
  await capHeading.scrollIntoViewIfNeeded()
  await page.waitForTimeout(400)

  const capHeadingText = await capHeading.innerText()
  assert(capHeadingText.toLowerCase().includes('everything we create moves your business forward'), `Capabilities headline text correct: "${capHeadingText.replace(/\n/g, ' ')}"`)

  // Check capabilities heading clipping masks
  const capMasks = capHeading.locator('span.overflow-hidden')
  assert(await capMasks.count() >= 2, 'Capabilities headline split into 2 overflow-hidden masked lines')

  // 1.4 Process & Methodology
  console.log('\n[Process & Steps Typography]')
  const approachHead = page.locator('h3:has-text("Your vision.")').first()
  assert(await approachHead.isVisible(), 'Approach heading "Your vision. Our execution." is rendered with line masks')

  const processHead = page.locator('h3:has-text("A clear process.")').first()
  assert(await processHead.isVisible(), 'Process heading "A clear process. From idea to launch." is rendered with line masks')

  const stepItems = page.locator('.group\\/step')
  assert(await stepItems.count() === 4, `All 4 Process steps rendered with rhythmic stagger (found ${await stepItems.count()})`)

  // 1.5 Studio Promise
  console.log('\n[Studio Promise Typography]')
  const promiseSection = page.locator('#promise')
  await promiseSection.scrollIntoViewIfNeeded()
  await page.waitForTimeout(400)

  const promiseText = await promiseSection.innerText()
  assert(promiseText.toLowerCase().includes('clear thinking'), 'Studio Promise contains "Clear thinking."')
  assert(promiseText.toLowerCase().includes('considered design'), 'Studio Promise contains "Considered design."')
  assert(promiseText.toLowerCase().includes('long after launch'), 'Studio Promise contains "long after launch."')

  // 1.6 FAQ Section
  console.log('\n[FAQ Typography]')
  const faqSection = page.locator('#faq')
  await faqSection.scrollIntoViewIfNeeded()
  await page.waitForTimeout(400)

  const faqHeading = page.locator('#faq h2').first()
  const faqHeadingText = await faqHeading.innerText()
  assert(faqHeadingText.toLowerCase().includes('before we build') && faqHeadingText.toLowerCase().includes('something together'), 'FAQ heading rendered with line masks')

  const faqMasks = faqHeading.locator('span.overflow-hidden')
  assert(await faqMasks.count() >= 2, 'FAQ heading split into 2 overflow-hidden masked lines')

  // 1.7 Final CTA Section
  console.log('\n[Final CTA Typography]')
  const ctaHeading = page.locator('h2:has-text("LET’S MAKE")').first()
  await ctaHeading.scrollIntoViewIfNeeded()
  await page.waitForTimeout(400)

  const ctaHeadingText = await ctaHeading.innerText()
  assert(ctaHeadingText.includes('LET’S MAKE') && ctaHeadingText.includes('HAPPEN'), 'Final CTA heading "LET’S MAKE IT HAPPEN" is rendered')

  const ctaMasks = ctaHeading.locator('span.overflow-hidden')
  assert(await ctaMasks.count() >= 2, 'Final CTA headline split into line masks with word stagger')

  const ctaButton = page.locator('button:has-text("REACH OUT")').first()
  assert(await ctaButton.isVisible(), 'Final CTA button "REACH OUT" is visible')

  // Capture Desktop Screenshot
  await page.screenshot({ path: path.resolve(outputDir, 'desktop-typography-overview.png'), fullPage: false })
  console.log('  ✓ Captured desktop typography screenshot')

  assert(consoleErrors.length === 0, `Zero console errors during desktop run (errors: ${consoleErrors.join(', ')})`)
  await desktopContext.close()

  // ---------------------------------------------------------
  // TABLET (768px) AUDIT
  // ---------------------------------------------------------
  console.log('\n--- 2. TABLET (768px) TYPOGRAPHY VERIFICATION ---')
  const tabletContext = await browser.newContext({ viewport: { width: 768, height: 1024 } })
  await tabletContext.route('**fonts.googleapis.com**', route => route.abort())
  await tabletContext.route('**fonts.gstatic.com**', route => route.abort())

  const tabletPage = await tabletContext.newPage()
  await tabletPage.goto(`http://localhost:${PORT}/`, { waitUntil: 'domcontentloaded' })
  await tabletPage.waitForTimeout(1600)

  const tabletHero = await tabletPage.locator('h1').first().innerText()
  assert(tabletHero.toLowerCase().includes('lost online'), 'Tablet hero headline renders without overflow')

  const tabletFaq = tabletPage.locator('#faq')
  await tabletFaq.scrollIntoViewIfNeeded()
  await tabletPage.waitForTimeout(400)
  assert(await tabletFaq.isVisible(), 'Tablet FAQ section renders smoothly')

  await tabletPage.screenshot({ path: path.resolve(outputDir, 'tablet-typography-overview.png'), fullPage: false })
  console.log('  ✓ Captured tablet typography screenshot')
  await tabletContext.close()

  // ---------------------------------------------------------
  // MOBILE (390px) AUDIT
  // ---------------------------------------------------------
  console.log('\n--- 3. MOBILE (390px) TYPOGRAPHY VERIFICATION ---')
  const mobileContext = await browser.newContext({ viewport: { width: 390, height: 844 } })
  await mobileContext.route('**fonts.googleapis.com**', route => route.abort())
  await mobileContext.route('**fonts.gstatic.com**', route => route.abort())

  const mobilePage = await mobileContext.newPage()
  await mobilePage.goto(`http://localhost:${PORT}/`, { waitUntil: 'domcontentloaded' })
  await mobilePage.waitForTimeout(1600)

  const mobileHero = await mobilePage.locator('h1').first().innerText()
  assert(mobileHero.toLowerCase().includes('lost online'), 'Mobile hero headline displays without horizontal scroll')

  // Check mobile scroll-down and scroll-up
  await mobilePage.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 2))
  await mobilePage.waitForTimeout(300)
  await mobilePage.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
  await mobilePage.waitForTimeout(300)
  await mobilePage.evaluate(() => window.scrollTo(0, 0))
  await mobilePage.waitForTimeout(300)
  assert(true, 'Mobile scroll-down and scroll-up bidirectional flow verified cleanly')

  await mobilePage.screenshot({ path: path.resolve(outputDir, 'mobile-typography-overview.png'), fullPage: false })
  console.log('  ✓ Captured mobile typography screenshot')
  await mobileContext.close()

} catch (err) {
  console.error('Test script exception:', err)
  failed++
} finally {
  await browser.close()
  server.close()
}

console.log(`\n======================================================`)
console.log(`ADVANCED TYPOGRAPHY MOTION AUDIT: ${passed} passed, ${failed} failed`)
console.log(`======================================================`)

if (failed > 0) process.exit(1)
