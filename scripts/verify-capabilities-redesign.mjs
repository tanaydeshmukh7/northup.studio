import fs from 'fs'
import path from 'path'
import http from 'http'
import assert from 'assert'
import { chromium } from 'playwright'

console.log('=================================================================')
console.log('NORTHUP STUDIO — INTERACTIVE CAPABILITIES SHOWCASE TEST & AUDIT')
console.log('=================================================================\n')

const PORT = 5195
const distDir = path.resolve('dist')
const screenshotsDir = path.resolve('public/screenshots')
const artifactScreenshotsDir = path.resolve('C:/Users/tanay/.gemini/antigravity-cli/brain/31afb185-81de-4436-97f4-526ef898c650/screenshots')

if (!fs.existsSync(screenshotsDir)) fs.mkdirSync(screenshotsDir, { recursive: true })
if (!fs.existsSync(artifactScreenshotsDir)) fs.mkdirSync(artifactScreenshotsDir, { recursive: true })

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
console.log(`Local test server running at http://localhost:${PORT}`)

const browser = await chromium.launch({ headless: true })
const consoleErrors = []

try {
  const context = await browser.newContext()
  const page = await context.newPage()

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      const text = msg.text()
      if (!text.includes('favicon') && !text.includes('Failed to load resource')) {
        consoleErrors.push(text)
      }
    }
  })

  // Abort external fonts hanging
  await page.route('**fonts.googleapis.com/**', route => route.abort())
  await page.route('**fonts.gstatic.com/**', route => route.abort())

  console.log('\n--- 1. VERIFY FEATURED WORK "VISIT SITE ↗" BUTTONS ---')
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto(`http://localhost:${PORT}`, { waitUntil: 'domcontentloaded' })
  await page.waitForTimeout(1000)

  const verifiedWorkUrls = [
    'https://atelier-estates-alpha.vercel.app/',
    'https://aurelis-dental.vercel.app/',
    'https://maison-de-sucre.vercel.app/',
    'https://drop-cult-zeta.vercel.app/',
    'https://aurex-gym.vercel.app/'
  ]

  const featuredSection = page.locator('#work')
  await featuredSection.scrollIntoViewIfNeeded()
  await page.waitForTimeout(500)

  const visitButtons = page.locator('#work a:has-text("Visit Site")')
  const count = await visitButtons.count()
  console.log(`Found ${count} "Visit Site" buttons in Featured Work (Expected 5)`)
  assert.strictEqual(count, 5, 'Must have exactly 5 "Visit Site" buttons in Featured Work')

  for (let i = 0; i < count; i++) {
    const btn = visitButtons.nth(i)
    const href = await btn.getAttribute('href')
    const target = await btn.getAttribute('target')
    const rel = await btn.getAttribute('rel')
    assert.strictEqual(target, '_blank', `Button ${i + 1} must open in new tab`)
    assert.strictEqual(rel, 'noopener noreferrer', `Button ${i + 1} must have secure rel`)
    assert(verifiedWorkUrls.includes(href), `Button ${i + 1} href "${href}" must match verified work URLs`)
    console.log(`  ✓ Work card ${i + 1}: ${href} [target="${target}", rel="${rel}"]`)
  }

  // Screenshot Featured Work
  const fwScreenshot = path.join(screenshotsDir, 'featured-work-desktop.png')
  await featuredSection.screenshot({ path: fwScreenshot })
  fs.copyFileSync(fwScreenshot, path.join(artifactScreenshotsDir, 'featured-work-desktop.png'))
  console.log('  ✓ Featured Work desktop screenshot captured')

  console.log('\n--- 2. VERIFY CAPABILITIES / WHAT WE DO SECTION HEADINGS & COPY ---')
  const capabilitiesSection = page.locator('#services')
  await capabilitiesSection.scrollIntoViewIfNeeded()
  await page.waitForTimeout(800)

  // Eyebrow
  const eyebrow = await capabilitiesSection.locator('text=CAPABILITIES / WHAT WE DO').first()
  await eyebrow.waitFor({ state: 'visible', timeout: 5000 })
  console.log('  ✓ Eyebrow verified: "CAPABILITIES / WHAT WE DO"')

  // Main Heading
  const mainHeading = await capabilitiesSection.locator('text=Everything we create moves your business forward.').first()
  await mainHeading.waitFor({ state: 'visible', timeout: 5000 })
  console.log('  ✓ Main Heading verified: "Everything we create moves your business forward."')

  // Supporting Text
  const supportingText = await capabilitiesSection.locator('text=Six disciplines. One creative-tech studio.').first()
  await supportingText.waitFor({ state: 'visible', timeout: 5000 })
  console.log('  ✓ Supporting Text verified')

  // 6 Disciplines content check
  const disciplines = [
    { num: '01', title: 'Branding', desc: 'Distinctive identities, brand strategy, visual systems and guidelines.' },
    { num: '02', title: 'Design', desc: 'Digital visuals, creative campaigns, editorial design and visual communication.' },
    { num: '03', title: 'Web Development', desc: 'High-performance websites, interactive experiences, responsive interfaces and CMS solutions.' },
    { num: '04', title: 'Digital Marketing', desc: 'Digital campaigns, audience growth, social media strategy and online visibility.' },
    { num: '05', title: 'Content Creation', desc: 'Creative content, visual storytelling, social media assets and campaign production.' },
    { num: '06', title: 'AI & Automation', desc: 'Intelligent workflows, AI-powered agents, business automation and connected systems.' },
  ]

  for (const d of disciplines) {
    const titleEl = capabilitiesSection.locator(`h3:has-text("${d.title}")`).first()
    assert((await titleEl.count()) > 0, `Must contain discipline title: ${d.title}`)
    const descEl = capabilitiesSection.locator(`p:has-text("${d.desc}")`).first()
    assert((await descEl.count()) > 0, `Must contain discipline description: ${d.desc}`)
    console.log(`  ✓ Discipline verified: [${d.num} — ${d.title.toUpperCase()}]`)
  }

  console.log('\n--- 3. VERIFY INTERACTIVE 3D PERSPECTIVE CAROUSEL BEHAVIOR ---')
  // Check initial active card is 01
  const counterEl = capabilitiesSection.locator('text=01 / 06').first()
  await counterEl.waitFor({ state: 'visible', timeout: 3000 })
  console.log('  ✓ Initial counter badge: "01 / 06"')

  // Click Next button
  const nextBtn = capabilitiesSection.locator('button[aria-label="Next discipline"]')
  await nextBtn.click()
  await page.waitForTimeout(600)
  const counterAfterNext = await capabilitiesSection.locator('text=02 / 06').first()
  await counterAfterNext.waitFor({ state: 'visible', timeout: 3000 })
  console.log('  ✓ After Next click, counter updated to: "02 / 06"')

  // Click Pill indicator 4 (04 — DIGITAL MARKETING)
  const pill4 = capabilitiesSection.locator('button[aria-label="Go to discipline 04 Digital Marketing"]')
  await pill4.click()
  await page.waitForTimeout(600)
  const counterAfterPill = await capabilitiesSection.locator('text=04 / 06').first()
  await counterAfterPill.waitFor({ state: 'visible', timeout: 3000 })
  console.log('  ✓ After pill click (04), counter updated to: "04 / 06"')

  // Click Prev button twice to go back to 02
  const prevBtn = capabilitiesSection.locator('button[aria-label="Previous discipline"]')
  await prevBtn.click()
  await page.waitForTimeout(400)
  await prevBtn.click()
  await page.waitForTimeout(600)
  const counterAfterPrev = await capabilitiesSection.locator('text=02 / 06').first()
  await counterAfterPrev.waitFor({ state: 'visible', timeout: 3000 })
  console.log('  ✓ After Prev clicks, counter returned to: "02 / 06"')

  // Reset to 01
  await prevBtn.click()
  await page.waitForTimeout(600)

  // Drag interaction simulation
  const carouselTrack = capabilitiesSection.locator('.touch-pan-y').first()
  const box = await carouselTrack.boundingBox()
  if (box) {
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
    await page.mouse.down()
    await page.mouse.move(box.x + box.width / 2 - 120, box.y + box.height / 2, { steps: 5 })
    await page.mouse.up()
    await page.waitForTimeout(600)
    console.log('  ✓ Drag gesture executed successfully on desktop track')
  }

  // Capture Desktop screenshots
  const deskScreenshot = path.join(screenshotsDir, 'capabilities-desktop.png')
  await capabilitiesSection.screenshot({ path: deskScreenshot })
  fs.copyFileSync(deskScreenshot, path.join(artifactScreenshotsDir, 'capabilities-desktop.png'))
  console.log('  ✓ Desktop capabilities screenshot captured')

  console.log('\n--- 4. VERIFY RESPONSIVE LAYOUT & HORIZONTAL OVERFLOW ---')
  // Check Desktop overflow
  const desktopOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)
  assert(!desktopOverflow, 'Desktop (1440px) must have no horizontal overflow')
  console.log('  ✓ Desktop (1440px): No horizontal overflow (scrollWidth <= clientWidth)')

  // Tablet Viewport (768x1024)
  await page.setViewportSize({ width: 768, height: 1024 })
  await page.waitForTimeout(800)
  await capabilitiesSection.scrollIntoViewIfNeeded()
  const tabletOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)
  assert(!tabletOverflow, 'Tablet (768px) must have no horizontal overflow')
  console.log('  ✓ Tablet (768px): No horizontal overflow')

  const tabScreenshot = path.join(screenshotsDir, 'capabilities-tablet.png')
  await capabilitiesSection.screenshot({ path: tabScreenshot })
  fs.copyFileSync(tabScreenshot, path.join(artifactScreenshotsDir, 'capabilities-tablet.png'))
  console.log('  ✓ Tablet capabilities screenshot captured')

  // Mobile Viewport (390x844)
  await page.setViewportSize({ width: 390, height: 844 })
  await page.waitForTimeout(800)
  await capabilitiesSection.scrollIntoViewIfNeeded()
  const mobileOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)
  assert(!mobileOverflow, 'Mobile (390px) must have no horizontal overflow')
  console.log('  ✓ Mobile (390px): No horizontal page overflow')

  // Mobile carousel swipe test
  const mobileBox = await capabilitiesSection.boundingBox()
  if (mobileBox) {
    await page.mouse.move(mobileBox.x + 250, mobileBox.y + 350)
    await page.mouse.down()
    await page.mouse.move(mobileBox.x + 80, mobileBox.y + 350, { steps: 5 })
    await page.mouse.up()
    await page.waitForTimeout(600)
    console.log('  ✓ Mobile swipe gesture executed successfully')
  }

  const mobScreenshot = path.join(screenshotsDir, 'capabilities-mobile.png')
  await capabilitiesSection.screenshot({ path: mobScreenshot })
  fs.copyFileSync(mobScreenshot, path.join(artifactScreenshotsDir, 'capabilities-mobile.png'))
  console.log('  ✓ Mobile capabilities screenshot captured')

  console.log('\n--- 5. CONSOLE ERROR CHECK ---')
  console.log(`Console error count: ${consoleErrors.length}`)
  if (consoleErrors.length > 0) {
    console.error('Console errors encountered:', consoleErrors)
  }
  assert.strictEqual(consoleErrors.length, 0, 'Must have zero runtime console errors')
  console.log('  ✓ Zero console errors verified across desktop, tablet, and mobile!')

  console.log('\n=================================================================')
  console.log('ALL PLAYWRIGHT TESTS PASSED WITH 100% SUCCESS!')
  console.log('=================================================================\n')

} finally {
  await browser.close()
  server.close()
}
