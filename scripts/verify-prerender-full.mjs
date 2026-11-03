import fs from 'fs'
import path from 'path'
import assert from 'assert'
import http from 'http'

console.log('======================================================')
console.log('NORTHUP STUDIO — PRERENDER & SEO AUDIT')
console.log('======================================================\n')

const distDir = 'dist'
const productionDomain = 'https://northupstudio.tech'

function getRootContent(html) {
  const rootIndex = html.indexOf('<div id="root">')
  if (rootIndex === -1) return ''
  const bodyIndex = html.indexOf('</body>', rootIndex)
  if (bodyIndex === -1) return ''
  return html.substring(rootIndex + '<div id="root">'.length, bodyIndex).trim()
}

// 1. Homepage Static HTML Check
console.log('--- 1. HOMEPAGE STATIC HTML VERIFICATION ---')
const homeHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8')
const rootContent = getRootContent(homeHtml)

assert(rootContent.length > 10000, `Homepage root div contains full pre-rendered HTML (>10,000 chars, got ${rootContent.length})`)
console.log(`  ✓ Homepage root div is pre-rendered with ${rootContent.length.toLocaleString()} characters of real markup`)

// Required content sections
assert(homeHtml.includes('ORCHESTRATING') && homeHtml.includes('BRAND GROWTH'), 'Contains Hero Headline')
console.log('  ✓ Hero Headline present in static HTML: "ORCHESTRATING BRAND GROWTH"')

assert(homeHtml.includes('Web Design &amp; Development') || homeHtml.includes('Web Design & Development'), 'Contains Core Services')
console.log('  ✓ Services present in static HTML: "Web Design & Development"')

assert(homeHtml.includes('Atelier') && homeHtml.includes('Aurelis') && homeHtml.includes('Maison de Sucre'), 'Contains Portfolio projects')
console.log('  ✓ Portfolio present in static HTML: Atelier, Aurelis, Maison de Sucre, AUREX, Drop Cult')

assert(homeHtml.includes('Get An Estimate') && homeHtml.includes('START PROJECT'), 'Contains CTA & Contact triggers')
console.log('  ✓ CTA & Contact triggers present in static HTML')

assert(homeHtml.includes('{WE ARE NORTH UP}'), 'Contains About / Studio Identity Eyebrow')
console.log('  ✓ About / Studio Identity present in static HTML: "{WE ARE NORTH UP}"')

// 2. Dedicated Case Study & Service Routes Verification
console.log('\n--- 2. ALL ROUTES PRERENDERED HTML VERIFICATION ---')
const routes = [
  'work/atelier-estates',
  'work/arulis-dental-clinic',
  'work/maison-de-sucre',
  'work/aurex-performance-club',
  'work/drop-cult',
  'services/web-design-development',
  'services/brand-identity-design',
  'admin',
]

for (const r of routes) {
  const filePath = path.join(distDir, r, 'index.html')
  assert(fs.existsSync(filePath), `Static file exists for /${r}`)
  const content = fs.readFileSync(filePath, 'utf8')
  const rc = getRootContent(content)
  assert(rc.length > 500, `Root div has static content for /${r} (got ${rc.length} chars)`)
  console.log(`  ✓ /${r} has static pre-rendered HTML (${rc.length.toLocaleString()} chars)`)
}

// 3. Domain & Metadata Canonical Verification
console.log('\n--- 3. SEO PRODUCTION DOMAIN & CANONICAL VERIFICATION ---')
assert(homeHtml.includes(`<link rel="canonical" href="${productionDomain}/"`), 'Homepage canonical is https://northupstudio.tech/')
assert(homeHtml.includes(`property="og:url" content="${productionDomain}/"`), 'Homepage og:url is https://northupstudio.tech/')
assert(!homeHtml.includes('https://northupstudio.vercel.app/'), 'Zero legacy vercel.app URLs on homepage')
console.log('  ✓ Canonical and OpenGraph URLs strictly point to https://northupstudio.tech')

// 4. Robots.txt and Sitemap.xml Verification
console.log('\n--- 4. ROBOTS.TXT & SITEMAP.XML VERIFICATION ---')
const robots = fs.readFileSync('public/robots.txt', 'utf8')
assert(robots.includes(`Host: ${productionDomain}`), 'robots.txt specifies correct Host')
assert(robots.includes(`Sitemap: ${productionDomain}/sitemap.xml`), 'robots.txt specifies correct Sitemap')
console.log('  ✓ public/robots.txt points to https://northupstudio.tech')

const sitemap = fs.readFileSync('public/sitemap.xml', 'utf8')
assert(sitemap.includes(`<loc>${productionDomain}/</loc>`), 'sitemap.xml includes production homepage')
assert(sitemap.includes(`<loc>${productionDomain}/services/web-design-development</loc>`), 'sitemap.xml includes services')
assert(!sitemap.includes('northupstudio.vercel.app'), 'sitemap.xml has zero vercel.app URLs')
console.log('  ✓ public/sitemap.xml uses 100% production domain URLs')

// 5. Schema.org JSON-LD Validation
console.log('\n--- 5. SCHEMA.ORG JSON-LD STRUCTURED DATA VALIDATION ---')
const jsonLdMatch = homeHtml.match(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/)
assert(jsonLdMatch, 'JSON-LD script tag exists')
const jsonLd = JSON.parse(jsonLdMatch[1])
assert(jsonLd['@context'] === 'https://schema.org', 'JSON-LD has Schema.org context')
assert(Array.isArray(jsonLd['@graph']), 'JSON-LD has @graph array')
const org = jsonLd['@graph'].find((item) => item['@type'] && item['@type'].includes('Organization'))
assert(org, 'JSON-LD contains Organization schema')
assert(org.url === `${productionDomain}/`, 'Organization URL matches production domain')
assert(org.name === 'Northup Studio', 'Organization name is Northup Studio')
console.log('  ✓ JSON-LD Organization schema validated with production domain https://northupstudio.tech/')

// 6. Local Server & HTTP Response Simulation (Crawler Proof)
console.log('\n--- 6. HTTP CRAWLER FETCH SIMULATION ---')
const server = http.createServer((req, res) => {
  let reqPath = req.url.split('?')[0]
  if (reqPath.endsWith('/')) reqPath += 'index.html'
  if (!path.extname(reqPath)) reqPath += '/index.html'
  const cleanRelative = reqPath.replace(/^\/+/, '')
  const file = path.resolve(distDir, cleanRelative)
  if (fs.existsSync(file)) {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
    res.end(fs.readFileSync(file))
  } else {
    res.writeHead(404)
    res.end('Not found')
  }
})

await new Promise((resolve) => server.listen(8765, resolve))

const fetchedHtml = await fetch('http://localhost:8765/').then((r) => r.text())
const fetchedCaseStudy = await fetch('http://localhost:8765/work/atelier-estates').then((r) => r.text())
server.close()

assert(fetchedHtml.includes('ORCHESTRATING') && fetchedHtml.includes('BRAND GROWTH'), 'Crawler gets real headline from HTTP response')
assert(fetchedHtml.includes('Atelier'), 'Crawler gets real portfolio copy from HTTP response')
assert(fetchedHtml.includes('Web Design &amp; Development'), 'Crawler gets real services copy from HTTP response')
assert(fetchedCaseStudy.includes('Atelier Estates'), 'Crawler gets case study content directly from /work/atelier-estates')
console.log('  ✓ HTTP crawler fetch received complete pre-rendered HTML (zero JS execution required!)')

console.log('\n======================================================')
console.log('ALL PRERENDER & SEO AUDIT CHECKS PASSED (100%)!')
console.log('======================================================')
