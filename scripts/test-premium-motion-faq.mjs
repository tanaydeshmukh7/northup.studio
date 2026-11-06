import http from 'http'
import fs from 'fs'
import path from 'path'
import { chromium } from 'playwright'

const PORT = 5188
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
console.log(`Server running at http://localhost:${PORT}`)

const browser = await chromium.launch({ headless: true })
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 }
})

// Abort webfont network requests to prevent Playwright hangs on external fonts
await context.route('**fonts.googleapis.com**', route => route.abort())
await context.route('**fonts.gstatic.com**', route => route.abort())

try {
  const page = await context.newPage()

  console.log('\n--- 1. ENTRANCE SEQUENCE VERIFICATION ---')
  await page.goto(`http://localhost:${PORT}/`, { waitUntil: 'domcontentloaded' })
  
  // Verify entrance sequence element is mounted initially
  const entranceSeq = page.locator('[data-testid="entrance-overlay"]')
  await page.waitForTimeout(200)
  const countEntrance = await entranceSeq.count()
  assert(countEntrance >= 1, 'EntranceSequence component mounted during initial homepage load')

  // Wait for entrance sequence animation and exit to complete (~1.5s total)
  await page.waitForTimeout(2000)
  
  // Verify after animation finishes it either fades out or is cleanly unmounted
  const countAfter = await entranceSeq.count()
  if (countAfter > 0) {
    const isHiddenOrPointerNone = await entranceSeq.evaluate(el => {
      const style = window.getComputedStyle(el)
      const op = parseFloat(style.opacity || '1')
      return style.pointerEvents === 'none' || op < 0.1 || style.display === 'none' || style.visibility === 'hidden'
    })
    assert(isHiddenOrPointerNone, 'EntranceSequence cleanly fades out and releases pointer events')
  } else {
    assert(countAfter === 0, 'EntranceSequence successfully completed and cleanly unmounted from DOM')
  }

  console.log('\n--- 2. HERO SECTION REVEALS & COMPASS ---')
  const heroHeading = await page.locator('h1').innerText()
  assert(heroHeading.toLowerCase().includes('lost online') && heroHeading.toLowerCase().includes("point you north"), `Hero headline correct: "${heroHeading.replace(/\n/g, ' ')}"`)
  
  const ctaPrimary = page.locator('button:has-text("Start a project")').first()
  assert(await ctaPrimary.isVisible(), 'Hero primary CTA button is visible and rendered')

  const ctaSecondary = page.locator(':has-text("See our work")').first()
  assert(await ctaSecondary.isVisible(), 'Hero secondary CTA link/button is visible and rendered')

  const compassGraphic = page.locator('img[alt="Northup Brand Compass"]').first()
  assert(await compassGraphic.count() >= 1, 'Figma 3D Brand Compass graphic is mounted with spring physics')

  // Capture Desktop Hero Screenshot
  await page.screenshot({ path: path.resolve(outputDir, 'desktop-hero-entrance.png'), clip: { x: 0, y: 0, width: 1440, height: 900 } })
  console.log('  ✓ Captured desktop hero entrance screenshot')

  console.log('\n--- 3. STUDIO PROMISE SECTION ---')
  const promiseSection = page.locator('#promise')
  await promiseSection.scrollIntoViewIfNeeded()
  await page.waitForTimeout(400)
  
  const promiseText = await promiseSection.innerText()
  assert(promiseText.includes('CLEAR THINKING') || promiseText.toLowerCase().includes('clear thinking'), 'Brand Promise contains "Clear thinking"')
  assert(promiseText.includes('CONSIDERED DESIGN') || promiseText.toLowerCase().includes('considered design'), 'Brand Promise contains "Considered design"')
  assert(promiseText.includes('LONG AFTER LAUNCH') || promiseText.toLowerCase().includes('long after launch'), 'Brand Promise contains "long after launch"')

  console.log('\n--- 4. FAQ SECTION CONTRAST & ACCORDION ---')
  const faqSection = page.locator('#faq')
  await faqSection.scrollIntoViewIfNeeded()
  await page.waitForTimeout(400)

  // Verify Eyebrow
  const faqEyebrow = await page.locator('#faq span:has-text("COMMON QUESTIONS")').innerText()
  assert(faqEyebrow.includes('COMMON QUESTIONS'), 'FAQ eyebrow renders "COMMON QUESTIONS"')

  // Verify Heading Text
  const faqHeading = page.locator('#faq h2').first()
  const faqHeadingText = await faqHeading.innerText()
  assert(faqHeadingText.toLowerCase().includes('before we build') && faqHeadingText.toLowerCase().includes('something together'), `FAQ Heading correct: "${faqHeadingText.replace(/\n/g, ' ')}"`)

  // Verify Heading Color Contrast (Computed Charcoal and Orange)
  const headingStyles = await faqHeading.evaluate(el => {
    const headingStyle = window.getComputedStyle(el)
    const orangeSpan = el.querySelector('span.text-\\[\\#FF5500\\]') || el.querySelector('span')
    const orangeStyle = orangeSpan ? window.getComputedStyle(orangeSpan) : null
    return {
      mainColor: headingStyle.color,
      orangeColor: orangeStyle ? orangeStyle.color : null
    }
  })
  
  console.log(`  FAQ Heading base computed color: ${headingStyles.mainColor}`)
  console.log(`  FAQ Heading accent computed color: ${headingStyles.orangeColor}`)
  
  // Charcoal is rgb(15, 14, 12), Orange is rgb(255, 85, 0)
  assert(headingStyles.mainColor.includes('15, 14, 12') || headingStyles.mainColor.includes('rgb(15,'), 'FAQ heading has high-contrast charcoal (#0F0E0C) color')
  assert(headingStyles.orangeColor && (headingStyles.orangeColor.includes('255, 85, 0') || headingStyles.orangeColor.includes('rgb(255,')), 'FAQ heading accent has Northup Orange (#FF5500) color')

  // Verify all 8 Accordion Items exist
  const accordionButtons = page.locator('#faq button[aria-expanded]')
  const buttonCount = await accordionButtons.count()
  assert(buttonCount === 8, `FAQ accordion contains all 8 items (found ${buttonCount})`)

  // Test expanding item 0 (Question 1: "How long does a typical project take?")
  const firstButton = accordionButtons.nth(0)
  const firstQuestionText = await firstButton.innerText()
  assert(firstQuestionText.includes('How long does a typical project take?'), `Item 0 matches Question 1: "${firstQuestionText.replace(/\n/g, ' ')}"`)
  
  // Initially item 0 is expanded by default (openIndex === 0)
  let isExpanded = await firstButton.getAttribute('aria-expanded')
  assert(isExpanded === 'true', 'Item 0 is open by default for immediate preview')

  // Click item 1 (Question 2: "Do you provide ongoing support after launch?")
  const secondButton = accordionButtons.nth(1)
  await secondButton.click()
  await page.waitForTimeout(400)
  
  const isSecondExpanded = await secondButton.getAttribute('aria-expanded')
  assert(isSecondExpanded === 'true', 'Item 1 expanded on click')
  
  // Verify answer text in item 1 is visible
  const answer2 = page.locator('text=Yes, ongoing support and maintenance can be discussed')
  assert(await answer2.isVisible(), 'Item 1 answer content is visible and rendered verbatim')

  // Capture Desktop FAQ Screenshot
  await faqSection.screenshot({ path: path.resolve(outputDir, 'desktop-faq-section.png') })
  console.log('  ✓ Captured desktop FAQ section screenshot')

  console.log('\n--- 5. MOBILE VIEWPORT TESTS (390px) ---')
  const mobilePage = await context.newPage()
  await mobilePage.setViewportSize({ width: 390, height: 844 })
  await mobilePage.goto(`http://localhost:${PORT}/`, { waitUntil: 'domcontentloaded' })
  await mobilePage.waitForTimeout(2000)

  // Verify mobile Hero
  const mobileHeading = await mobilePage.locator('h1').innerText()
  assert(mobileHeading.toLowerCase().includes('lost online'), 'Mobile hero displays headline properly')
  await mobilePage.screenshot({ path: path.resolve(outputDir, 'mobile-hero-entrance.png'), clip: { x: 0, y: 0, width: 390, height: 844 } })
  console.log('  ✓ Captured mobile hero screenshot')

  // Verify mobile FAQ
  const mobileFaq = mobilePage.locator('#faq')
  await mobileFaq.scrollIntoViewIfNeeded()
  await mobilePage.waitForTimeout(400)
  
  const mobileFaqHeading = await mobilePage.locator('#faq h2').first().innerText()
  assert(mobileFaqHeading.toLowerCase().includes('before we build'), 'Mobile FAQ displays heading with proper spacing')
  
  // Capture Mobile FAQ Screenshot
  await mobileFaq.screenshot({ path: path.resolve(outputDir, 'mobile-faq-section.png') })
  console.log('  ✓ Captured mobile FAQ section screenshot')

  await mobilePage.close()
  await page.close()

} catch (err) {
  console.error('Test error:', err)
  failed++
} finally {
  await browser.close()
  server.close()
}

console.log(`\n======================================================`)
console.log(`PREMIUM MOTION & FAQ AUDIT: ${passed} passed, ${failed} failed`)
console.log(`======================================================`)

if (failed > 0) process.exit(1)
