import fs from 'fs'
import path from 'path'
import assert from 'assert'
import { SEO_PAGES } from '../src/services/seoData.js'

console.log('=================================================================')
console.log('NORTHUP STUDIO — PAGE TITLE LENGTH & OPTIMISATION VALIDATION')
console.log('Semrush Audit Prevention: Max 70 chars, Target 50-65 chars')
console.log('=================================================================\n')

const distDir = path.resolve('dist')
const routes = Object.keys(SEO_PAGES)
const seenTitles = new Map()

let passed = 0
let failed = 0

function test(condition, message) {
  if (condition) {
    console.log(`  ✓ ${message}`)
    passed++
  } else {
    console.error(`  ✗ FAILED: ${message}`)
    failed++
  }
}

console.log('--- 1. AUDITING TITLES IN SEO_PAGES REGISTRY & DIST HTML ---')

for (const route of routes) {
  const page = SEO_PAGES[route]
  const title = page.title || ''
  const len = title.length

  // Check 1: Non-empty
  test(len > 0, `[${route}] Title is non-empty`)

  // Check 2: Length <= 70 chars
  test(len <= 70, `[${route}] Title length <= 70 chars (${len} chars: "${title}")`)

  // Check 3: Unique
  if (seenTitles.has(title)) {
    test(false, `[${route}] Duplicate title found: already used on ${seenTitles.get(title)}`)
  } else {
    test(true, `[${route}] Title is globally unique`)
    seenTitles.set(title, route)
  }

  // Check 4: Prerendered HTML matching
  const filePath = route === '/' 
    ? path.join(distDir, 'index.html') 
    : path.join(distDir, route.replace(/^\//, ''), 'index.html')

  if (fs.existsSync(filePath)) {
    const html = fs.readFileSync(filePath, 'utf8')
    const decodedTitle = title.replace(/&/g, '&amp;')

    test(
      html.includes(`<title>${title}</title>`) || html.includes(`<title>${decodedTitle}</title>`),
      `[${route}] Prerendered HTML <title> matches SEO_PAGES title`
    )

    test(
      html.includes(`content="${title}"`) || html.includes(`content="${decodedTitle}"`),
      `[${route}] Prerendered HTML og:title matches SEO_PAGES title`
    )
  } else {
    test(false, `[${route}] Prerendered file missing at ${filePath}`)
  }
}

console.log(`\n=================================================================`)
console.log(`TITLE LENGTH VALIDATION RESULTS: ${passed} passed, ${failed} failed`)
console.log(`=================================================================`)

if (failed > 0) {
  process.exit(1)
}
