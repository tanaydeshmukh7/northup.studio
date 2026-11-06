import http from 'http'
import fs from 'fs'
import path from 'path'
import { chromium } from 'playwright'

const PORT = 5208
const distDir = path.resolve('dist')

let passed = 0
let failed = 0
function assert(condition, message) {
  if (condition) {
    console.log(`  ✓ ${message}`)
    passed++
  } else {
    console.error(`  ✗ FAIL: ${message}`)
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
  res.end('Not Found')
})

server.listen(PORT, async () => {
  console.log(`Server started on http://localhost:${PORT}`)
  const browser = await chromium.launch({ headless: true })

  try {
    // 1. DESKTOP VERIFICATION (1440px)
    console.log('\n--- 1. DESKTOP VERIFICATION (1440px) ---')
    const desktopContext = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 2
    })
    await desktopContext.route('https://fonts.googleapis.com/**', route => route.abort())
    await desktopContext.route('https://fonts.gstatic.com/**', route => route.abort())
    const desktopPage = await desktopContext.newPage()
    await desktopPage.goto(`http://localhost:${PORT}/`, { waitUntil: 'load' })
    await desktopPage.waitForTimeout(600)

    const workSection = desktopPage.locator('#work')
    await workSection.scrollIntoViewIfNeeded()
    await desktopPage.waitForTimeout(1200)

    const cards = await desktopPage.locator('#work [data-featured-card="true"]').all()
    assert(cards.length === 6, `Found exactly 6 project cards on desktop (found ${cards.length})`)

    // Verify 3-Column Cards (indices 3, 4, 5: Maison de Sucre, Drop Cult, Aurex)
    for (let i = 3; i < 6; i++) {
      const card = cards[i]
      await card.scrollIntoViewIfNeeded()
      await desktopPage.waitForTimeout(800)

      const title = card.locator('h4')
      const categoryTag = card.locator('span[title]')
      const ctaBtn = card.locator('a[aria-label*="live website"]')

      const titleBox = await title.boundingBox()
      const tagBox = await categoryTag.boundingBox()
      const ctaBox = await ctaBtn.boundingBox()

      assert(titleBox && titleBox.width > 0, `Card ${i} title exists and has width (${titleBox?.width.toFixed(1)}px)`)
      assert(tagBox && tagBox.width > 0, `Card ${i} category tag exists and has width (${tagBox?.width.toFixed(1)}px)`)
      assert(ctaBox && ctaBox.width > 0, `Card ${i} CTA button exists and has width (${ctaBox?.width.toFixed(1)}px)`)

      // Title must be above the metadata row
      assert(titleBox.y + titleBox.height <= tagBox.y + 2, `Card ${i} title is cleanly above the category tag (title bottom: ${titleBox.y + titleBox.height}, tag top: ${tagBox.y})`)

      // Category tag and CTA button must be vertically centered on desktop
      const tagCenterY = tagBox.y + tagBox.height / 2
      const ctaCenterY = ctaBox.y + ctaBox.height / 2
      const verticalDiff = Math.abs(tagCenterY - ctaCenterY)
      assert(verticalDiff < 2, `Card ${i} category tag and CTA button are vertically centered (diff: ${verticalDiff.toFixed(2)}px)`)

      // CTA button must be positioned to the right of category tag
      assert(ctaBox.x > tagBox.x + tagBox.width, `Card ${i} CTA button is on the right of category tag`)
    }

    // Verify Aurelis (index 2: full-width)
    const aurelisCard = cards[2]
    await aurelisCard.scrollIntoViewIfNeeded()
    await desktopPage.waitForTimeout(800)
    const aurelisTitle = aurelisCard.locator('h3')
    const aurelisTag = aurelisCard.locator('div:has-text("Brand identity & web development")').last()
    const aurelisBtn = aurelisCard.locator('a[aria-label*="Aurelis Dental Clinic live website"]')

    const aTitleBox = await aurelisTitle.boundingBox()
    const aTagBox = await aurelisTag.boundingBox()
    const aBtnBox = await aurelisBtn.boundingBox()

    assert(aTitleBox && aTitleBox.y + aTitleBox.height <= aTagBox.y + 4, `Aurelis title is positioned cleanly above category pill without overlap`)
    assert(aBtnBox.x < aTagBox.x, `Aurelis CTA button is anchored on bottom-left (${aBtnBox.x.toFixed(1)}px) and metadata is on bottom-right (${aTagBox.x.toFixed(1)}px)`)
    const aBottomDiff = Math.abs((aBtnBox.y + aBtnBox.height) - (aTagBox.y + aTagBox.height))
    assert(aBottomDiff < 6, `Aurelis CTA button and category pill share the same visual bottom baseline (diff: ${aBottomDiff.toFixed(2)}px)`)

    // Verify Atelier (index 0: col-span-8)
    const atelierCard = cards[0]
    await atelierCard.scrollIntoViewIfNeeded()
    await desktopPage.waitForTimeout(800)
    const atelierTitle = atelierCard.locator('h3')
    const atelierTag = atelierCard.locator('div:has-text("Webdesign & development")').last()
    const atelierBtn = atelierCard.locator('a[aria-label*="Atelier Estates live website"]')

    const atTitleBox = await atelierTitle.boundingBox()
    const atTagBox = await atelierTag.boundingBox()
    const atBtnBox = await atelierBtn.boundingBox()

    assert(atTitleBox && atTitleBox.y + atTitleBox.height <= atTagBox.y + 4, `Atelier title is positioned cleanly above category badge without overlap`)
    assert(atTagBox.x < atBtnBox.x, `Atelier metadata badge is on left and CTA button is on right`)

    await desktopContext.close()

    // 2. MOBILE VERIFICATION (390px)
    console.log('\n--- 2. MOBILE VERIFICATION (390px iPhone) ---')
    const mobile390Context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2
    })
    await mobile390Context.route('https://fonts.googleapis.com/**', route => route.abort())
    await mobile390Context.route('https://fonts.gstatic.com/**', route => route.abort())
    const mobile390Page = await mobile390Context.newPage()
    await mobile390Page.goto(`http://localhost:${PORT}/`, { waitUntil: 'load' })
    await mobile390Page.waitForTimeout(600)

    const work390 = mobile390Page.locator('#work')
    await work390.scrollIntoViewIfNeeded()
    await mobile390Page.waitForTimeout(1000)

    // Check no overflow inside #work
    const workOverflow390 = await work390.evaluate(el => el.scrollWidth > el.clientWidth)
    assert(!workOverflow390, `No horizontal overflow inside #work at 390px`)

    const cards390 = await mobile390Page.locator('#work [data-featured-card="true"]').all()
    assert(cards390.length === 6, `All 6 cards render on 390px mobile`)

    for (let i = 0; i < cards390.length; i++) {
      await cards390[i].scrollIntoViewIfNeeded()
      await mobile390Page.waitForTimeout(500)
      const c = cards390[i]
      const t = c.locator('h3, h4').first()
      const tBox = await t.boundingBox()
      const b = c.locator('a[aria-label*="live website"]').first()
      const bBox = await b.count() > 0 ? await b.boundingBox() : null

      assert(tBox && tBox.width > 0 && tBox.height > 0, `Card ${i} title visible with height ${tBox?.height.toFixed(1)}px at 390px`)
      if (bBox) {
        assert(bBox.width >= 90 && bBox.height >= 30, `Card ${i} CTA button is fully tap-friendly at 390px (${bBox.width.toFixed(1)}x${bBox.height.toFixed(1)})`)
      }
    }
    await mobile390Context.close()

    // 3. SMALL MOBILE VERIFICATION (360px Android)
    console.log('\n--- 3. SMALL MOBILE VERIFICATION (360px Android) ---')
    const mobile360Context = await browser.newContext({
      viewport: { width: 360, height: 800 },
      deviceScaleFactor: 2
    })
    await mobile360Context.route('https://fonts.googleapis.com/**', route => route.abort())
    await mobile360Context.route('https://fonts.gstatic.com/**', route => route.abort())
    const mobile360Page = await mobile360Context.newPage()
    await mobile360Page.goto(`http://localhost:${PORT}/`, { waitUntil: 'load' })
    await mobile360Page.waitForTimeout(600)

    const work360 = mobile360Page.locator('#work')
    await work360.scrollIntoViewIfNeeded()
    await mobile360Page.waitForTimeout(1000)

    const workOverflow360 = await work360.evaluate(el => el.scrollWidth > el.clientWidth)
    assert(!workOverflow360, `No horizontal overflow inside #work at 360px`)

    // Check Drop Cult card on 360px (longest category label)
    const dropCultCard360 = mobile360Page.locator('#work [data-featured-card="true"]').nth(4)
    await dropCultCard360.scrollIntoViewIfNeeded()
    await mobile360Page.waitForTimeout(600)
    const dropCultTitle = dropCultCard360.locator('h4')
    const dropCultTag = dropCultCard360.locator('span[title]')
    const dropCultBtn = dropCultCard360.locator('a[aria-label*="live website"]')

    const dcTBox = await dropCultTitle.boundingBox()
    const dcTagBox = await dropCultTag.boundingBox()
    const dcBtnBox = await dropCultBtn.boundingBox()

    assert(dcTBox.y + dcTBox.height <= dcTagBox.y + 2, `Drop Cult title does not overlap category tag on 360px`)
    assert(dcTagBox.y + dcTagBox.height <= dcBtnBox.y + 2, `Drop Cult category tag does not overlap CTA button on 360px`)
    assert(dcBtnBox.x + dcBtnBox.width <= 360, `Drop Cult CTA button does not exceed 360px viewport`)

    await mobile360Context.close()

    // 4. INTERACTIVE CATEGORY FILTER TEST
    console.log('\n--- 4. INTERACTIVE FILTERING & NAVIGATION TESTS ---')
    const filterContext = await browser.newContext({ viewport: { width: 1440, height: 900 } })
    await filterContext.route('https://fonts.googleapis.com/**', route => route.abort())
    await filterContext.route('https://fonts.gstatic.com/**', route => route.abort())
    const filterPage = await filterContext.newPage()
    await filterPage.goto(`http://localhost:${PORT}/`, { waitUntil: 'load' })
    await filterPage.waitForTimeout(600)

    await filterPage.locator('#work').scrollIntoViewIfNeeded()
    await filterPage.waitForTimeout(500)

    // Click 'POSTER DESIGN'
    await filterPage.click('button:has-text("POSTER DESIGN")')
    await filterPage.waitForTimeout(400)
    let visibleCards = await filterPage.locator('#work [data-featured-card="true"]').all()
    assert(visibleCards.length === 1, `Filtering by 'POSTER DESIGN' shows exactly 1 card (found ${visibleCards.length})`)

    // Click 'ALL WORK'
    await filterPage.click('button:has-text("ALL WORK")')
    await filterPage.waitForTimeout(400)
    visibleCards = await filterPage.locator('#work [data-featured-card="true"]').all()
    assert(visibleCards.length === 6, `Filtering by 'ALL WORK' restores all 6 cards`)

    await filterContext.close()

  } catch (err) {
    console.error('Test execution error:', err)
    failed++
  } finally {
    await browser.close()
    server.close()
    console.log(`\n======================================================`)
    console.log(`TEST RESULTS: ${passed} PASSED, ${failed} FAILED`)
    console.log(`======================================================`)
    process.exit(failed > 0 ? 1 : 0)
  }
})
