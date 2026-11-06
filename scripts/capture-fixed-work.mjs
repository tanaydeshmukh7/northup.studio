import http from 'http'
import fs from 'fs'
import path from 'path'
import { chromium } from 'playwright'

const PORT = 5202
const distDir = path.resolve('dist')
const outputDir = path.resolve('public/screenshots/fixed-work')
if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true })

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
    const viewports = [
      { name: 'desktop-1440', width: 1440, height: 900 },
      { name: 'laptop-1366', width: 1366, height: 768 },
      { name: 'tablet-768', width: 768, height: 1024 },
      { name: 'mobile-390', width: 390, height: 844 },
      { name: 'mobile-360', width: 360, height: 800 }
    ]

    for (const vp of viewports) {
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        deviceScaleFactor: 2
      })
      await context.route('https://fonts.googleapis.com/**', route => route.abort())
      await context.route('https://fonts.gstatic.com/**', route => route.abort())
      const page = await context.newPage()
      await page.goto(`http://localhost:${PORT}/`, { waitUntil: 'load', timeout: 15000 })
      await page.waitForTimeout(800)

      // Scroll to #work
      const workSection = page.locator('#work')
      await workSection.scrollIntoViewIfNeeded()
      await page.waitForTimeout(1400)

      // Section screenshot
      await workSection.screenshot({
        path: path.join(outputDir, `work-section-${vp.name}.png`)
      })
      console.log(`Captured work-section-${vp.name}.png`)

      // Individual cards
      const cards = await page.locator('#work [data-featured-card="true"]').all()
      for (let i = 0; i < cards.length; i++) {
        await cards[i].scrollIntoViewIfNeeded()
        await page.waitForTimeout(1000)
        await cards[i].screenshot({
          path: path.join(outputDir, `card-${i}-${vp.name}.png`)
        })
      }
      console.log(`Captured ${cards.length} cards for ${vp.name}`)
      await context.close()
    }
  } catch (err) {
    console.error('Error during capture:', err)
  } finally {
    await browser.close()
    server.close()
    console.log('Capture finished.')
  }
})
