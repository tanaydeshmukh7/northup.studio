import http from 'http'
import fs from 'fs'
import path from 'path'
import { chromium } from 'playwright'

const PORT = 5179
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

server.listen(PORT, async () => {
  console.log(`Server running at http://localhost:${PORT}`)
  const browser = await chromium.launch({ headless: true })

  console.log('\n--- 1. DESKTOP VIEWPORT (1440x900) VERIFICATION ---')
  const desktopContext = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  await desktopContext.route('https://fonts.googleapis.com/**', route => route.abort())
  await desktopContext.route('https://fonts.gstatic.com/**', route => route.abort())
  const desktopPage = await desktopContext.newPage()
  
  const consoleErrors = []
  desktopPage.on('pageerror', err => consoleErrors.push(err.message))
  desktopPage.on('console', msg => {
    if (msg.type() === 'error') consoleErrors.push(msg.text())
  })

  await desktopPage.goto(`http://localhost:${PORT}/`, { waitUntil: 'domcontentloaded' })
  await desktopPage.waitForTimeout(600)

  // Verify Eyebrow
  const eyebrowText = await desktopPage.locator('#hero div:has-text("BRANDING × WEB × AI")').first().innerText()
  assert(eyebrowText.includes('BRANDING × WEB × AI'), `Eyebrow contains "BRANDING × WEB × AI" ("${eyebrowText.trim()}")`)

  // Verify Headline
  const h1Text = await desktopPage.locator('#hero h1').innerText()
  assert(h1Text.includes('Lost online?') && h1Text.includes("We'll point you") && h1Text.includes("north."), `Headline contains "Lost online? We'll point you north."`)

  // Verify Supporting Description
  const descText = await desktopPage.locator('#hero p').first().innerText()
  assert(descText.includes('Northup Studio is a creative-tech studio'), `Supporting description verified`)

  // Verify Primary CTA
  const primaryCta = desktopPage.locator('#hero button:has-text("Start a project")')
  assert(await primaryCta.isVisible(), 'Primary CTA "Start a project" is visible')

  // Verify Secondary CTA
  const secondaryCta = desktopPage.locator('#hero a[href="#work"]:has-text("See our work")')
  assert(await secondaryCta.isVisible(), 'Secondary CTA "See our work" linking to #work is visible')

  // Verify Trust Line
  const trustText = await desktopPage.locator('#hero div:has-text("Built with care, shipped with clarity.")').first().innerText()
  assert(trustText.includes('Built with care, shipped with clarity.'), 'Trust line is visible')

  // Verify Brand Details: EST. 2026 & PUNE, INDIA
  const estText = await desktopPage.locator('#hero div:has-text("EST. 2026")').first().innerText()
  assert(estText.includes('EST. 2026'), 'Studio signature "EST. 2026" is visible in upper corner')
  const puneText = await desktopPage.locator('#hero div:has-text("PUNE, INDIA")').first().innerText()
  assert(puneText.includes('PUNE, INDIA'), 'Location marker "PUNE, INDIA" is visible in lower corner')

  // Capture Desktop Screenshot
  await desktopPage.screenshot({
    path: path.join(outputDir, 'hero-desktop-after.png'),
    clip: { x: 0, y: 0, width: 1440, height: 820 },
    animations: 'disabled'
  })
  console.log('  ✓ Captured hero-desktop-after.png')

  // Test Primary CTA interaction (Opens Contact Modal)
  console.log('\n--- 2. INTERACTIVE CTA FUNCTIONALITY TESTS ---')
  await primaryCta.click()
  await desktopPage.waitForTimeout(400)
  const contactModal = desktopPage.locator('div[role="dialog"], div:has-text("LET\'S BUILD SOMETHING")').first()
  assert(await contactModal.isVisible(), 'Clicking "Start a project" successfully opened Contact Modal')

  // Close modal via Escape or close button
  await desktopPage.keyboard.press('Escape')
  await desktopPage.waitForTimeout(300)

  // Test Secondary CTA interaction (Smooth scroll to #work)
  const initialScrollY = await desktopPage.evaluate(() => window.scrollY)
  await secondaryCta.click()
  await desktopPage.waitForTimeout(1000)
  const finalScrollY = await desktopPage.evaluate(() => window.scrollY)
  assert(finalScrollY > initialScrollY || desktopPage.url().includes('#work'), `Clicking "See our work" triggered smooth scroll towards #work (scrollY: ${initialScrollY} -> ${finalScrollY})`)

  // 3. Tablet Viewport (768x1024)
  console.log('\n--- 3. TABLET VIEWPORT (768x1024) VERIFICATION ---')
  const tabletContext = await browser.newContext({ viewport: { width: 768, height: 1024 } })
  await tabletContext.route('https://fonts.googleapis.com/**', route => route.abort())
  await tabletContext.route('https://fonts.gstatic.com/**', route => route.abort())
  const tabletPage = await tabletContext.newPage()
  await tabletPage.goto(`http://localhost:${PORT}/`, { waitUntil: 'domcontentloaded' })
  await tabletPage.waitForTimeout(600)
  assert(await tabletPage.locator('#hero h1').isVisible(), 'Headline visible on tablet')
  assert(await tabletPage.locator('#hero button:has-text("Start a project")').isVisible(), 'Primary CTA visible on tablet')
  assert(await tabletPage.locator('#hero a:has-text("See our work")').isVisible(), 'Secondary CTA visible on tablet')
  await tabletPage.screenshot({
    path: path.join(outputDir, 'hero-tablet-after.png'),
    clip: { x: 0, y: 0, width: 768, height: 900 },
    animations: 'disabled'
  })
  console.log('  ✓ Captured hero-tablet-after.png')

  // 4. Mobile Viewport (390x844)
  console.log('\n--- 4. MOBILE VIEWPORT (390x844) VERIFICATION ---')
  const mobileContext = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true })
  await mobileContext.route('https://fonts.googleapis.com/**', route => route.abort())
  await mobileContext.route('https://fonts.gstatic.com/**', route => route.abort())
  const mobilePage = await mobileContext.newPage()
  await mobilePage.goto(`http://localhost:${PORT}/`, { waitUntil: 'domcontentloaded' })
  await mobilePage.waitForTimeout(600)

  // Verify mobile headline spans exactly 2 lines
  const h1Spans = await mobilePage.locator('#hero h1 > span.block').all()
  assert(h1Spans.length === 2, `Mobile headline has exactly 2 semantic block spans (${h1Spans.length})`)

  // Check headline bounding boxes to verify lines
  const line1Box = await h1Spans[0].boundingBox()
  const line2Box = await h1Spans[1].boundingBox()
  const line1Height = line1Box.height
  const line2Height = line2Box.height
  // If line wraps, height would double (> 55px at clamp ~32px-36px)
  assert(line1Height < 60, `Line 1 ("Lost online?") height is single line (${line1Height.toFixed(1)}px)`)
  assert(line2Height < 60, `Line 2 ("We'll point you north.") height is single line (${line2Height.toFixed(1)}px)`)

  // Verify horizontal overflow on mobile
  const scrollWidth = await mobilePage.evaluate(() => document.documentElement.scrollWidth)
  const clientWidth = await mobilePage.evaluate(() => document.documentElement.clientWidth)
  assert(scrollWidth <= clientWidth, `Zero horizontal overflow on mobile (scrollWidth: ${scrollWidth}px, clientWidth: ${clientWidth}px)`)

  // Verify both CTAs visible on mobile
  const mobilePrimary = mobilePage.locator('#hero button:has-text("Start a project")')
  const mobileSecondary = mobilePage.locator('#hero a:has-text("See our work")')
  assert(await mobilePrimary.isVisible(), 'Mobile Primary CTA is visible')
  assert(await mobileSecondary.isVisible(), 'Mobile Secondary CTA is visible')

  // Verify EST. 2026 and PUNE, INDIA on mobile
  assert(await mobilePage.locator('#hero div:has-text("EST. 2026")').first().isVisible(), 'EST. 2026 visible on mobile')
  assert(await mobilePage.locator('#hero div:has-text("PUNE, INDIA")').first().isVisible(), 'PUNE, INDIA visible on mobile')

  // Capture Mobile Screenshot
  await mobilePage.screenshot({
    path: path.join(outputDir, 'hero-mobile-after.png'),
    clip: { x: 0, y: 0, width: 390, height: 844 },
    animations: 'disabled'
  })
  console.log('  ✓ Captured hero-mobile-after.png')

  console.log('\n--- 5. CONSOLE AND RUNTIME INTEGRITY ---')
  if (consoleErrors.length > 0) {
    console.log('Console errors encountered:', consoleErrors)
  }
  // Exclude third-party or network abort errors if any
  const criticalErrors = consoleErrors.filter(e => !e.includes('net::ERR_FAILED') && !e.includes('fonts.googleapis.com'))
  assert(criticalErrors.length === 0, `Zero runtime console errors (critical: ${criticalErrors.length})`)

  console.log(`\n======================================================`)
  console.log(`TEST SUMMARY: ${passed} PASSED, ${failed} FAILED`)
  console.log(`======================================================`)

  await browser.close()
  server.close()
  process.exit(failed > 0 ? 1 : 0)
})
