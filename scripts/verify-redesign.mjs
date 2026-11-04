import { chromium } from 'playwright'
import http from 'http'
import fs from 'fs'
import path from 'path'

function createStaticServer(distDir, port) {
  const mimeTypes = {
    '.html': 'text/html',
    '.js': 'application/javascript',
    '.css': 'text/css',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.woff2': 'font/woff2',
    '.woff': 'font/woff'
  }

  const server = http.createServer((req, res) => {
    let reqPath = decodeURI(req.url.split('?')[0])
    if (reqPath === '/') reqPath = '/index.html'

    let filePath = path.join(distDir, reqPath)
    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
      filePath = path.join(filePath, 'index.html')
    }

    if (!fs.existsSync(filePath)) {
      filePath = path.join(distDir, 'index.html')
    }

    const ext = path.extname(filePath).toLowerCase()
    const contentType = mimeTypes[ext] || 'application/octet-stream'

    fs.readFile(filePath, (err, content) => {
      if (err) {
        res.writeHead(500)
        res.end('Server error')
      } else {
        res.writeHead(200, { 'Content-Type': contentType })
        res.end(content)
      }
    })
  })

  return new Promise((resolve) => {
    server.listen(port, () => resolve(server))
  })
}

async function runAudit() {
  const distDir = path.resolve('dist')
  const screenshotsDir = path.resolve('public/screenshots')
  if (!fs.existsSync(screenshotsDir)) {
    fs.mkdirSync(screenshotsDir, { recursive: true })
  }

  const port = 4182
  console.log(`Starting static server on port ${port}...`)
  const server = await createStaticServer(distDir, port)
  const baseUrl = `http://localhost:${port}`

  console.log('Launching browser...')
  const browser = await chromium.launch({ headless: true })
  
  const results = {
    visitButtons: [],
    serviceCards: [],
    flipInteraction: null,
    consoleErrors: [],
    responsiveChecks: {}
  }

  try {
    // ----------------------------------------------------
    // TEST 1: DESKTOP AUDIT (1440 x 900)
    // ----------------------------------------------------
    console.log('\n--- 1. DESKTOP AUDIT (1440x900) ---')
    const contextDesktop = await browser.newContext({
      viewport: { width: 1440, height: 900 }
    })
    const pageDesktop = await contextDesktop.newPage()

    pageDesktop.on('console', msg => {
      if (msg.type() === 'error') {
        console.error('Browser console error:', msg.text())
        results.consoleErrors.push(msg.text())
      }
    })

    // Abort external fonts to guarantee fast, deterministic local load
    await pageDesktop.route('**fonts.googleapis.com/**', route => route.abort())
    await pageDesktop.route('**fonts.gstatic.com/**', route => route.abort())

    await pageDesktop.goto(baseUrl, { waitUntil: 'domcontentloaded' })
    await pageDesktop.waitForTimeout(1000)

    // Audit Featured Work Visit Site buttons
    console.log('Auditing Featured Work "Visit Site ↗" buttons...')
    const expectedSites = [
      { name: 'Atelier', url: 'https://atelier-estates-alpha.vercel.app/' },
      { name: 'Aurelis', url: 'https://aurelis-dental.vercel.app/' },
      { name: 'Maison de Sucre', url: 'https://maison-de-sucre.vercel.app/' },
      { name: 'Drop Cult', url: 'https://drop-cult-zeta.vercel.app/' },
      { name: 'AUREX', url: 'https://aurex-gym.vercel.app/' }
    ]

    for (const site of expectedSites) {
      const btn = pageDesktop.locator(`a[href="${site.url}"]`)
      const count = await btn.count()
      if (count >= 1) {
        const text = await btn.first().innerText()
        const target = await btn.first().getAttribute('target')
        const rel = await btn.first().getAttribute('rel')
        console.log(`  ✓ Found button for ${site.name}: text="${text.trim()}", target="${target}", rel="${rel}"`)
        results.visitButtons.push({
          site: site.name,
          url: site.url,
          found: true,
          target,
          rel,
          text: text.trim()
        })
      } else {
        console.error(`  ✗ Missing button for ${site.name} (${site.url})`)
        results.visitButtons.push({ site: site.name, url: site.url, found: false })
      }
    }

    // Scroll to Featured Work and take screenshot
    const workSection = pageDesktop.locator('#work')
    await workSection.scrollIntoViewIfNeeded()
    await pageDesktop.waitForTimeout(500)
    await pageDesktop.screenshot({
      path: path.join(screenshotsDir, 'featured-work-desktop.png'),
      animations: 'disabled'
    })
    console.log('  ✓ Saved screenshot: featured-work-desktop.png')

    // Audit Services & Expertise Section
    console.log('\nAuditing Services & Expertise section...')
    const servicesSection = pageDesktop.locator('#services')
    await servicesSection.scrollIntoViewIfNeeded()
    await pageDesktop.waitForTimeout(500)

    // Check Eyebrow & Headings
    const eyebrow = await servicesSection.locator('text=SERVICES & EXPERTISE').first().innerText()
    const heading = await servicesSection.locator('text=Six disciplines. One direction.').first().innerText()
    const subtext = await servicesSection.locator('text=Different disciplines. One shared purpose').first().innerText()
    console.log(`  ✓ Eyebrow: "${eyebrow}"`)
    console.log(`  ✓ Heading: "${heading}"`)
    console.log(`  ✓ Subtext: "${subtext}"`)

    // Check the 6 Service Disciplines
    const expectedDisciplines = [
      {
        index: '01',
        title: 'Branding',
        desc: 'We build distinctive brand identities that give businesses a recognisable voice, personality and direction.'
      },
      {
        index: '02',
        title: 'Design',
        desc: 'From digital visuals to creative campaigns, we turn ideas into thoughtful visual experiences.'
      },
      {
        index: '03',
        title: 'Web Development',
        desc: 'We design and develop high-performance websites and digital experiences that turn visitors into customers.'
      },
      {
        index: '04',
        title: 'Digital Marketing',
        desc: 'We help brands reach the right audience through strategic digital campaigns and meaningful online presence.'
      },
      {
        index: '05',
        title: 'Content Creation',
        desc: 'We create purposeful content that captures attention, communicates your story and builds audience connection.'
      },
      {
        index: '06',
        title: 'AI & Automation',
        desc: 'We build intelligent AI-powered systems that automate repetitive work, streamline operations and help businesses work smarter.'
      }
    ]

    for (const item of expectedDisciplines) {
      const titleLoc = servicesSection.locator(`text=${item.title}`).first()
      const descLoc = servicesSection.locator(`text=${item.desc}`).first()
      const titleVisible = await titleLoc.isVisible()
      const descVisible = await descLoc.isVisible()

      console.log(`  Discipline [${item.index} - ${item.title}]: Title visible=${titleVisible}, Desc visible=${descVisible}`)
      results.serviceCards.push({
        index: item.index,
        title: item.title,
        titleVisible,
        descVisible
      })
    }

    // Take Desktop Services screenshot (Front Face)
    await pageDesktop.screenshot({
      path: path.join(screenshotsDir, 'services-desktop.png'),
      animations: 'disabled'
    })
    console.log('  ✓ Saved screenshot: services-desktop.png')

    // Test 3D Flip Card Interaction
    console.log('\nTesting 3D Flip Card Interaction on Branding & Web Dev cards...')
    const brandingCard = servicesSection.locator('[aria-label*="Branding discipline card"]').first()
    await brandingCard.click()
    await pageDesktop.waitForTimeout(600)

    const deliverablesHeader = await servicesSection.locator('text=Branding // DELIVERABLES').first().isVisible()
    console.log(`  ✓ Flipped Branding card. Deliverables header visible: ${deliverablesHeader}`)
    results.flipInteraction = deliverablesHeader

    // Flip Web Dev card as well for dual inspection screenshot
    const webDevCard = servicesSection.locator('[aria-label*="Web Development discipline card"]').first()
    await webDevCard.click()
    await pageDesktop.waitForTimeout(600)

    await pageDesktop.screenshot({
      path: path.join(screenshotsDir, 'services-desktop-flipped.png'),
      animations: 'disabled'
    })
    console.log('  ✓ Saved screenshot: services-desktop-flipped.png')

    // Flip back
    await brandingCard.click()
    await webDevCard.click()
    await pageDesktop.waitForTimeout(500)

    await contextDesktop.close()

    // ----------------------------------------------------
    // TEST 2: TABLET AUDIT (768 x 1024)
    // ----------------------------------------------------
    console.log('\n--- 2. TABLET AUDIT (768x1024) ---')
    const contextTablet = await browser.newContext({
      viewport: { width: 768, height: 1024 }
    })
    const pageTablet = await contextTablet.newPage()
    await pageTablet.route('**fonts.googleapis.com/**', route => route.abort())
    await pageTablet.route('**fonts.gstatic.com/**', route => route.abort())

    await pageTablet.goto(baseUrl, { waitUntil: 'domcontentloaded' })
    await pageTablet.waitForTimeout(1000)

    const tabletServices = pageTablet.locator('#services')
    await tabletServices.scrollIntoViewIfNeeded()
    await pageTablet.waitForTimeout(500)

    const tabletOverflow = await pageTablet.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth
    })
    console.log(`  Tablet horizontal overflow: ${tabletOverflow ? 'YES (BUG)' : 'NO (PASSED)'}`)
    results.responsiveChecks.tabletOverflow = tabletOverflow

    await pageTablet.screenshot({
      path: path.join(screenshotsDir, 'services-tablet.png'),
      animations: 'disabled'
    })
    console.log('  ✓ Saved screenshot: services-tablet.png')

    await contextTablet.close()

    // ----------------------------------------------------
    // TEST 3: MOBILE AUDIT (390 x 844)
    // ----------------------------------------------------
    console.log('\n--- 3. MOBILE AUDIT (390x844) ---')
    const contextMobile = await browser.newContext({
      viewport: { width: 390, height: 844 }
    })
    const pageMobile = await contextMobile.newPage()
    await pageMobile.route('**fonts.googleapis.com/**', route => route.abort())
    await pageMobile.route('**fonts.gstatic.com/**', route => route.abort())

    await pageMobile.goto(baseUrl, { waitUntil: 'domcontentloaded' })
    await pageMobile.waitForTimeout(1000)

    // Featured Work on mobile
    const mobileWork = pageMobile.locator('#work')
    await mobileWork.scrollIntoViewIfNeeded()
    await pageMobile.waitForTimeout(500)
    await pageMobile.screenshot({
      path: path.join(screenshotsDir, 'featured-work-mobile.png'),
      animations: 'disabled'
    })
    console.log('  ✓ Saved screenshot: featured-work-mobile.png')

    // Services on mobile
    const mobileServices = pageMobile.locator('#services')
    await mobileServices.scrollIntoViewIfNeeded()
    await pageMobile.waitForTimeout(500)

    const mobileFirstDesc = await pageMobile.locator(`text=${expectedDisciplines[0].desc}`).first().isVisible()
    console.log(`  Mobile discipline description always visible without hover: ${mobileFirstDesc}`)
    results.responsiveChecks.mobileDescAlwaysVisible = mobileFirstDesc

    const mobileOverflow = await pageMobile.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth
    })
    console.log(`  Mobile horizontal overflow: ${mobileOverflow ? 'YES (BUG)' : 'NO (PASSED)'}`)
    results.responsiveChecks.mobileOverflow = mobileOverflow

    await pageMobile.screenshot({
      path: path.join(screenshotsDir, 'services-mobile.png'),
      animations: 'disabled'
    })
    console.log('  ✓ Saved screenshot: services-mobile.png')

    await contextMobile.close()

  } finally {
    await browser.close()
    server.close()
    console.log('Static server closed.')
  }

  // Summary
  console.log('\n========================================')
  console.log('AUDIT SUMMARY:')
  console.log(`Visit Site CTAs Verified: ${results.visitButtons.filter(b => b.found).length} / 5`)
  console.log(`Service Cards Verified: ${results.serviceCards.filter(c => c.titleVisible && c.descVisible).length} / 6`)
  console.log(`3D Flip Interaction: ${results.flipInteraction ? 'SUCCESS' : 'FAILED'}`)
  console.log(`Console Errors: ${results.consoleErrors.length}`)
  console.log(`Tablet Overflow: ${results.responsiveChecks.tabletOverflow}`)
  console.log(`Mobile Overflow: ${results.responsiveChecks.mobileOverflow}`)
  console.log(`Mobile Always Visible: ${results.responsiveChecks.mobileDescAlwaysVisible}`)
  console.log('========================================\n')
}

runAudit().catch(err => {
  console.error('Audit failed with error:', err)
  process.exit(1)
})
