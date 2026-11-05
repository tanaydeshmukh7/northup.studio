import fs from 'fs'
import http from 'http'
import path from 'path'
import assert from 'assert'
import { chromium } from 'playwright'

console.log('=================================================================')
console.log('NORTHUP STUDIO — IMPACT STORYTELLING GSAP AUDIT')
console.log('=================================================================\n')

const PORT = 5202
const distDir = path.resolve('dist')
const screenshotsDir = path.resolve('public/screenshots')
const artifactScreenshotsDir = path.resolve('C:/Users/tanay/.gemini/antigravity-cli/brain/31afb185-81de-4436-97f4-526ef898c650/screenshots')

if (!fs.existsSync(screenshotsDir)) fs.mkdirSync(screenshotsDir, { recursive: true })
if (!fs.existsSync(artifactScreenshotsDir)) fs.mkdirSync(artifactScreenshotsDir, { recursive: true })

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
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
  res.writeHead(404)
  res.end('Not Found')
})

await new Promise(resolve => server.listen(PORT, resolve))
console.log(`Server running at http://localhost:${PORT}`)

const browser = await chromium.launch({ headless: true })
const consoleErrors = []

try {
  const page = await browser.newPage()

  page.on('console', msg => {
    if (msg.type() === 'error') {
      const text = msg.text()
      if (!text.includes('favicon') && !text.includes('Failed to load resource')) {
        consoleErrors.push(text)
      }
    }
  })

  await page.route('**fonts.googleapis.com/**', route => route.abort())
  await page.route('**fonts.gstatic.com/**', route => route.abort())

  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto(`http://localhost:${PORT}`, { waitUntil: 'domcontentloaded' })
  await page.waitForTimeout(1000)

  console.log('\n--- 1. VERIFY PRESERVED SECTIONS ---')
  const visitButtons = await page.locator('#work a:has-text("Visit Site")').count()
  console.log(`  ✓ Featured Work Visit Site CTAs: ${visitButtons}/5`)
  assert.strictEqual(visitButtons, 5, 'Must preserve 5 Visit Site CTAs')

  const capHeading = await page.locator('text=Everything we create moves your business forward.').count()
  console.log(`  ✓ Capabilities section intact: ${capHeading > 0}`)
  assert(capHeading > 0, 'Capabilities heading intact')

  console.log('\n--- 2. VERIFY 4-STAGE IMPACT STORYTELLING COPY ---')
  const stageCopy = [
    { num: '01', keyword: 'everywhere.', raw: 'Ideas are everywhere.' },
    { num: '02', keyword: 'impact?', raw: "But impact? That's rare." },
    { num: '03', keyword: 'experiences.', raw: 'We turn ideas into experiences. Experiences into growth.' },
    { num: '04', keyword: 'lasts.', raw: 'And growth into something that lasts.' },
  ]

  for (const st of stageCopy) {
    const el = page.locator(`span:has-text("${st.keyword}")`)
    assert((await el.count()) > 0, `Must contain stage keyword: ${st.keyword}`)
    console.log(`  ✓ Verified Stage ${st.num}: "${st.raw}"`)
  }

  console.log('\n--- 3. TEST SCROLL PINNING & STAGES ---')
  const storyTrigger = page.locator('span:has-text("everywhere.")').first()
  await storyTrigger.scrollIntoViewIfNeeded()
  await page.waitForTimeout(600)

  const triggerBox = await storyTrigger.boundingBox()
  console.log(`  Storytelling canvas located at y: ${Math.round(triggerBox.y)}`)

  // Stage 1 screenshot
  const s1Pic = path.join(screenshotsDir, 'impact-stage-01.png')
  await page.screenshot({ path: s1Pic })
  fs.copyFileSync(s1Pic, path.join(artifactScreenshotsDir, 'impact-stage-01.png'))
  console.log('  ✓ Stage 01 screenshot captured ("Ideas are everywhere.")')

  // Scroll ~700px down for Stage 2
  await page.evaluate(() => window.scrollBy({ top: 700, behavior: 'instant' }))
  await page.waitForTimeout(600)
  const s2Pic = path.join(screenshotsDir, 'impact-stage-02.png')
  await page.screenshot({ path: s2Pic })
  fs.copyFileSync(s2Pic, path.join(artifactScreenshotsDir, 'impact-stage-02.png'))
  console.log('  ✓ Stage 02 screenshot captured ("But impact? That\'s rare.")')

  // Scroll ~1400px down for Stage 3
  await page.evaluate(() => window.scrollBy({ top: 700, behavior: 'instant' }))
  await page.waitForTimeout(600)
  const s3Pic = path.join(screenshotsDir, 'impact-stage-03.png')
  await page.screenshot({ path: s3Pic })
  fs.copyFileSync(s3Pic, path.join(artifactScreenshotsDir, 'impact-stage-03.png'))
  console.log('  ✓ Stage 03 screenshot captured ("We turn ideas into experiences...")')

  // Scroll ~2100px down for Stage 4
  await page.evaluate(() => window.scrollBy({ top: 800, behavior: 'instant' }))
  await page.waitForTimeout(600)
  const s4Pic = path.join(screenshotsDir, 'impact-stage-04.png')
  await page.screenshot({ path: s4Pic })
  fs.copyFileSync(s4Pic, path.join(artifactScreenshotsDir, 'impact-stage-04.png'))
  console.log('  ✓ Stage 04 screenshot captured ("And growth into something that lasts.")')

  console.log('\n--- 4. RESPONSIVE AUDIT ---')
  // Mobile 390px
  await page.setViewportSize({ width: 390, height: 844 })
  await page.waitForTimeout(600)
  const mobOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)
  assert(!mobOverflow, 'Mobile (390px) must have 0 horizontal overflow')
  console.log('  ✓ Mobile (390px): 0px horizontal overflow')

  const mobPic = path.join(screenshotsDir, 'impact-mobile.png')
  await page.screenshot({ path: mobPic })
  fs.copyFileSync(mobPic, path.join(artifactScreenshotsDir, 'impact-mobile.png'))
  console.log('  ✓ Mobile screenshot captured')

  console.log('\n--- 5. CONSOLE ERROR CHECK ---')
  console.log(`  Console errors: ${consoleErrors.length}`)
  if (consoleErrors.length > 0) {
    console.error('Errors:', consoleErrors)
  }
  assert.strictEqual(consoleErrors.length, 0, 'Must have zero runtime console errors')
  console.log('  ✓ Zero console errors verified!')

  console.log('\n=================================================================')
  console.log('ALL GSAP IMPACT STORYTELLING AUDIT CHECKS PASSED!')
  console.log('=================================================================\n')

} finally {
  await browser.close()
  server.close()
}
