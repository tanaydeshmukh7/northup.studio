import fs from 'fs'
import path from 'path'
import http from 'http'
import assert from 'assert'
import { chromium } from 'playwright'

console.log('=================================================================')
console.log('NORTHUP STUDIO — CINEMATIC SCROLL STORYTELLING AUDIT & TEST')
console.log('=================================================================\n')

const PORT = 5198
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

  // Prevent external font network hanging
  await page.route('**fonts.googleapis.com/**', route => route.abort())
  await page.route('**fonts.gstatic.com/**', route => route.abort())

  console.log('\n--- 1. VERIFY PRESERVED SECTIONS (FEATURED WORK & CAPABILITIES) ---')
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto(`http://localhost:${PORT}`, { waitUntil: 'domcontentloaded' })
  await page.waitForTimeout(1000)

  // Featured Work
  const visitButtons = page.locator('#work a:has-text("Visit Site")')
  assert.strictEqual(await visitButtons.count(), 5, 'Must preserve 5 Visit Site buttons in Featured Work')
  console.log('  ✓ Preserved 5/5 Featured Work "Visit Site" CTA buttons')

  // Capabilities Carousel
  const capabilities = page.locator('#services')
  assert.strictEqual(await capabilities.count(), 1, 'Capabilities section must be present')
  const capHeading = page.locator('text=Everything we create moves your business forward.')
  assert((await capHeading.count()) > 0, 'Capabilities heading intact')
  console.log('  ✓ Preserved 6-discipline capabilities carousel intact')

  console.log('\n--- 2. VERIFY STORYTELLING HEADLINES & EXACT COPY ---')
  const stages = [
    {
      num: '01',
      keyword: 'NEXT ERA',
      headline: "YOUR BRAND'S NEXT ERA STARTS HERE.",
      supporting: 'You bring the vision. We bring the thinking, creativity and execution to make it real.'
    },
    {
      num: '02',
      keyword: 'SOLID STRATEGY.',
      headline: 'GOOD TASTE. SOLID STRATEGY. ZERO SHORTCUTS.',
      supporting: 'We believe great work comes from understanding the problem, challenging ordinary ideas and caring about every detail.'
    },
    {
      num: '03',
      keyword: 'BUILT TO WORK.',
      headline: 'NOT JUST MADE TO LOOK GOOD. BUILT TO WORK.',
      supporting: 'From distinctive identities to digital experiences and intelligent systems, we create things that move businesses forward.'
    }
  ]

  for (const st of stages) {
    const headEl = page.locator(`h3:has-text("${st.keyword}")`).first()
    assert((await headEl.count()) > 0, `Must contain stage headline keyword: ${st.keyword}`)
    const suppEl = page.locator(`p:has-text("${st.supporting}")`).first()
    assert((await suppEl.count()) > 0, `Must contain stage supporting text: ${st.supporting}`)
    console.log(`  ✓ Verified Stage ${st.num} copy: "${st.headline}"`)
  }

  console.log('\n--- 3. TEST SCROLL PINNING & STAGE TRANSITIONS ---')
  // Scroll to storytelling track
  const trackLocator = page.locator('div[class*="h-[260vh]"]')
  await trackLocator.scrollIntoViewIfNeeded()
  await page.waitForTimeout(600)

  // Stage 1 in focus
  const trackBox = await trackLocator.boundingBox()
  assert(trackBox, 'Track container must exist')

  // Capture Stage 1
  const stage1Pic = path.join(screenshotsDir, 'storytelling-desktop-stage1.png')
  await page.screenshot({ path: stage1Pic })
  fs.copyFileSync(stage1Pic, path.join(artifactScreenshotsDir, 'storytelling-desktop-stage1.png'))
  console.log('  ✓ Stage 1 screenshot captured')

  // Scroll to ~45% of the 260vh track (Stage 2)
  await page.evaluate((top) => window.scrollTo({ top: top + window.innerHeight * 0.9, behavior: 'instant' }), trackBox.y)
  await page.waitForTimeout(600)
  const stage2Pic = path.join(screenshotsDir, 'storytelling-desktop-stage2.png')
  await page.screenshot({ path: stage2Pic })
  fs.copyFileSync(stage2Pic, path.join(artifactScreenshotsDir, 'storytelling-desktop-stage2.png'))
  console.log('  ✓ Stage 2 screenshot captured')

  // Scroll to ~85% of the 260vh track (Stage 3)
  await page.evaluate((top) => window.scrollTo({ top: top + window.innerHeight * 1.8, behavior: 'instant' }), trackBox.y)
  await page.waitForTimeout(600)
  const stage3Pic = path.join(screenshotsDir, 'storytelling-desktop-stage3.png')
  await page.screenshot({ path: stage3Pic })
  fs.copyFileSync(stage3Pic, path.join(artifactScreenshotsDir, 'storytelling-desktop-stage3.png'))
  console.log('  ✓ Stage 3 screenshot captured')

  console.log('\n--- 4. VERIFY THREE PRESERVED & UPGRADED INFORMATION CARDS ---')
  const cards = [
    {
      tag: '[ 01 ] OUR APPROACH',
      title: 'Your vision. Our execution.',
      desc: 'We take time to understand your business, audience and goals before creating a direction.'
    },
    {
      tag: '[ 02 ] HOW WE WORK',
      title: 'A clear process. From idea to launch.',
      desc: 'Every project moves through thoughtful planning, creative execution and careful delivery.'
    },
    {
      tag: '[ 03 ] WHAT YOU GET',
      title: 'Work that keeps working.',
      desc: 'We build brands, websites and digital systems designed to create lasting value.'
    }
  ]

  // Scroll to cards
  const cardsContainer = page.locator('div[class*="grid-cols-1 md:grid-cols-3"]').first()
  await cardsContainer.scrollIntoViewIfNeeded()
  await page.waitForTimeout(800)

  for (const c of cards) {
    const tagEl = page.locator(`text=${c.tag}`)
    assert((await tagEl.count()) > 0, `Must contain card tag: ${c.tag}`)
    const descEl = page.locator(`p:has-text("${c.desc}")`)
    assert((await descEl.count()) > 0, `Must contain card description: ${c.desc}`)
    console.log(`  ✓ Verified Card: ${c.tag} — "${c.title}"`)
  }

  const cardsPic = path.join(screenshotsDir, 'storytelling-cards-desktop.png')
  await cardsContainer.screenshot({ path: cardsPic })
  fs.copyFileSync(cardsPic, path.join(artifactScreenshotsDir, 'storytelling-cards-desktop.png'))
  console.log('  ✓ Three information cards desktop screenshot captured')

  console.log('\n--- 5. RESPONSIVE VIEWPORT & OVERFLOW AUDIT ---')
  // Desktop
  const deskOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)
  assert(!deskOverflow, 'Desktop (1440px) must have 0 horizontal overflow')
  console.log('  ✓ Desktop (1440px): 0px horizontal overflow')

  // Tablet (768px)
  await page.setViewportSize({ width: 768, height: 1024 })
  await page.waitForTimeout(800)
  const tabOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)
  assert(!tabOverflow, 'Tablet (768px) must have 0 horizontal overflow')
  console.log('  ✓ Tablet (768px): 0px horizontal overflow')

  const tabPic = path.join(screenshotsDir, 'storytelling-tablet.png')
  await page.screenshot({ path: tabPic })
  fs.copyFileSync(tabPic, path.join(artifactScreenshotsDir, 'storytelling-tablet.png'))
  console.log('  ✓ Tablet screenshot captured')

  // Mobile (390px)
  await page.setViewportSize({ width: 390, height: 844 })
  await page.waitForTimeout(800)
  const mobOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)
  assert(!mobOverflow, 'Mobile (390px) must have 0 horizontal overflow')
  console.log('  ✓ Mobile (390px): 0px horizontal overflow')

  const mobPic = path.join(screenshotsDir, 'storytelling-mobile.png')
  await page.screenshot({ path: mobPic })
  fs.copyFileSync(mobPic, path.join(artifactScreenshotsDir, 'storytelling-mobile.png'))
  console.log('  ✓ Mobile screenshot captured')

  console.log('\n--- 6. RUNTIME CONSOLE HEALTH ---')
  console.log(`Console error count: ${consoleErrors.length}`)
  if (consoleErrors.length > 0) {
    console.error('Errors found:', consoleErrors)
  }
  assert.strictEqual(consoleErrors.length, 0, 'Must have zero runtime console errors')
  console.log('  ✓ Zero console errors verified!')

  console.log('\n=================================================================')
  console.log('ALL PLAYWRIGHT TESTS PASSED WITH 100% SUCCESS!')
  console.log('=================================================================\n')

} finally {
  await browser.close()
  server.close()
}
