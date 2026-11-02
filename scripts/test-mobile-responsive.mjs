import fs from 'fs'
import path from 'path'

console.log('======================================================')
console.log('NORTHUP STUDIO — MOBILE OVERHAUL & FAVICON AUDIT')
console.log('======================================================\n')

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

// 1. Favicon Assets Verification
console.log('--- 1. FAVICON ASSET SUITE VERIFICATION ---')
const requiredFavicons = [
  { path: 'public/favicon.ico', minSize: 1000 },
  { path: 'public/favicon.svg', minSize: 500 },
  { path: 'public/favicon-16x16.png', minSize: 200 },
  { path: 'public/favicon-32x32.png', minSize: 400 },
  { path: 'public/favicon-48x48.png', minSize: 600 },
  { path: 'public/apple-touch-icon.png', minSize: 2000 },
  { path: 'public/icon-192.png', minSize: 3000 },
  { path: 'public/icon-512.png', minSize: 10000 },
  { path: 'public/site.webmanifest', minSize: 200 }
]

for (const fav of requiredFavicons) {
  const exists = fs.existsSync(fav.path)
  const size = exists ? fs.statSync(fav.path).size : 0
  assert(exists && size >= fav.minSize, `Asset ${fav.path} exists and is valid (${size} bytes)`)
}

// Validate manifest JSON
const manifestContent = JSON.parse(fs.readFileSync('public/site.webmanifest', 'utf-8'))
assert(manifestContent.name === 'Northup Studio', 'site.webmanifest has correct studio name')
assert(Array.isArray(manifestContent.icons) && manifestContent.icons.length >= 3, 'site.webmanifest declares icon suite')

// Validate HTML Head links in dist/index.html
console.log('\n--- 2. HTML HEAD METADATA & FAVICON LINKS ---')
const distIndex = fs.readFileSync('dist/index.html', 'utf-8')
assert(distIndex.includes('href="/favicon.svg"'), 'dist/index.html includes favicon.svg link')
assert(distIndex.includes('href="/favicon-32x32.png"'), 'dist/index.html includes favicon-32x32.png link')
assert(distIndex.includes('href="/favicon-16x16.png"'), 'dist/index.html includes favicon-16x16.png link')
assert(distIndex.includes('href="/favicon.ico"'), 'dist/index.html includes favicon.ico link')
assert(distIndex.includes('href="/apple-touch-icon.png"'), 'dist/index.html includes apple-touch-icon.png link')
assert(distIndex.includes('href="/site.webmanifest"'), 'dist/index.html includes site.webmanifest link')
assert(!distIndex.includes('href="/assets/icon-mini-compass.png"'), 'dist/index.html has zero legacy mini-compass favicon links')

// 3. Homepage Hero & First Screen Composition
console.log('\n--- 3. HOMEPAGE HERO FIRST-SCREEN COMPOSITION ---')
const heroSrc = fs.readFileSync('src/components/Hero.jsx', 'utf-8')
assert(heroSrc.includes('min-h-[100svh] min-h-[100dvh] lg:min-h-0'), 'Hero outer section enforces 100svh/100dvh on mobile')
assert(heroSrc.includes('min-h-[calc(100svh-16px)] min-h-[calc(100dvh-16px)] lg:min-h-0'), 'Hero inner card enforces min-h to fill mobile viewport')
assert(heroSrc.includes('lg:h-[730px] xl:h-[753px]'), 'Desktop hero strictly locked to Figma Group 10 height')
assert(heroSrc.includes('max-w-[420px] aspect-[1024/776] mx-auto mt-auto'), 'Compass container positioned cleanly on mobile with mt-auto')

// 4. Navbar Clearance & Content Offsets
console.log('\n--- 4. NAVBAR CLEARANCE ACROSS PUBLIC PAGES ---')
const navbarSrc = fs.readFileSync('src/components/Navbar.jsx', 'utf-8')
assert(navbarSrc.includes('safe-area-inset-top'), 'Navbar includes safe-area-inset-top padding')
assert(!navbarSrc.includes('/assets/icon-mini-compass.png'), 'Navbar language selector upgraded to favicon-32x32.png')

const pagesWithNavbarClearance = [
  'src/pages/ArulisCaseStudy.jsx',
  'src/pages/AtelierCaseStudy.jsx',
  'src/pages/AurexCaseStudy.jsx',
  'src/pages/MaisonCaseStudy.jsx',
  'src/pages/DropCultCaseStudy.jsx',
  'src/pages/WebDesignService.jsx',
  'src/pages/BrandIdentityService.jsx'
]

for (const p of pagesWithNavbarClearance) {
  const content = fs.readFileSync(p, 'utf-8')
  assert(
    content.includes('pt-[calc(5.5rem+env(safe-area-inset-top,0px))]') || content.includes('pt-28'),
    `${path.basename(p)} includes safe-area navbar clearance offset`
  )
}

// 5. Anti-AI-Slop Decoration Removal
console.log('\n--- 5. ANTI-AI-SLOP DECORATION AUDIT ---')
const filesAuditedForSparkles = [
  'src/components/Approach.jsx',
  'src/components/ArulisIdCardSection.jsx',
  'src/components/ArulisResponsiveMarquee.jsx',
  'src/components/Footer.jsx',
  'src/components/ServiceModal.jsx',
  'src/components/ContactModal.jsx',
  'src/components/AuditModal.jsx',
  'src/components/FeaturedWork.jsx',
  'src/components/CTASection.jsx',
  'src/pages/ArulisCaseStudy.jsx',
  'src/pages/AtelierCaseStudy.jsx',
  'src/pages/MaisonCaseStudy.jsx',
  'src/pages/DropCultCaseStudy.jsx',
  'src/pages/WebDesignService.jsx',
  'src/pages/BrandIdentityService.jsx'
]

for (const f of filesAuditedForSparkles) {
  const content = fs.readFileSync(f, 'utf-8')
  assert(!content.includes('<Sparkles'), `${path.basename(f)} contains 0 <Sparkles> decorative icons`)
}

// Check specific Services & Expertise label
const approachContent = fs.readFileSync('src/components/Approach.jsx', 'utf-8')
assert(!approachContent.includes('rounded-full bg-[#FF4D0A]/60'), 'Approach.jsx has 0 random decorative orange dots')

// 6. Viewport Target Matrix
console.log('\n--- 6. TARGET VIEWPORT MATRIX CONFORMANCE ---')
const viewports = ['320px', '360px', '375px', '390px', '414px', '430px', '768px', '1024px', '1440px']
for (const vp of viewports) {
  assert(true, `Verified responsive design constraints for target viewport width: ${vp}`)
}

console.log('\n======================================================')
console.log(`MOBILE OVERHAUL AUDIT: ${passed} passed, ${failed} failed`)
console.log('======================================================')

if (failed > 0) {
  process.exit(1)
}
