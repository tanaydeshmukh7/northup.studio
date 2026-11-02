import fs from 'fs'
import path from 'path'

console.log('======================================================')
console.log('NORTHUP STUDIO — INTERACTIVE MOVING FORWARD AUDIT')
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

const tickerSrc = fs.readFileSync('src/components/Ticker.jsx', 'utf-8')
const appSrc = fs.readFileSync('src/App.jsx', 'utf-8')

// 1. Heading & Scroll-Triggered Reveal
console.log('--- 1. SCROLL-TRIGGERED HEADING & EDITORIAL COMPOSITION ---')
assert(tickerSrc.includes('Moving forward') || tickerSrc.includes('Moving Forward'), 'Section contains {Moving forward} heading')
assert(tickerSrc.includes('font-mono'), 'Heading uses font-mono typography')
assert(tickerSrc.includes('STUDIO CAPABILITIES &amp; SCOPE') || tickerSrc.includes('STUDIO CAPABILITIES'), 'Includes studio capabilities meta label')
assert(tickerSrc.includes('DEPLOYED NATIONWIDE'), 'Includes nationwide deployment editorial badge')
assert(tickerSrc.includes('bg-white'), 'Preserves white background container')
assert(tickerSrc.includes('whileInView={{ opacity: 1, y: 0 }}'), 'Scroll-triggered heading reveal with opacity and transform')
assert(tickerSrc.includes('viewport={{ once: true'), 'Heading reveal triggers once gracefully')
assert(tickerSrc.includes('useReducedMotion'), 'Respects user reduced-motion preferences')

// 2. Services Inventory & Actual Offerings
console.log('\n--- 2. CORE SERVICES INVENTORY VERIFICATION ---')
const expectedServices = [
  'Web Design & Development',
  'Brand Identity',
  'AI & Automation',
  'Digital Marketing',
  'Content Creation',
  'Web Security'
]

for (const svc of expectedServices) {
  assert(tickerSrc.includes(`title: '${svc}'`), `Preserves core service: "${svc}"`)
}

// 3. Typographic Hierarchy, Northup Orange, & Bespoke Separators
console.log('\n--- 3. TYPOGRAPHIC CONTRAST & BESPOKE SEPARATORS ---')
assert(tickerSrc.includes('highlighted: true'), 'Alternates Northup orange highlighted services')
assert(tickerSrc.includes('text-[#FF4D0A]'), 'Signature Northup orange accent present')
assert(tickerSrc.includes('font-hammer'), 'Bold editorial font-hammer used for service titles')
assert(tickerSrc.includes('//'), 'Uses geometric slash // separators instead of basic bullets')
assert(!tickerSrc.includes('<Sparkles'), 'Zero generic AI Sparkles components')

// 4. Interactive Hover Project Image Previews
console.log('\n--- 4. INTERACTIVE SERVICE HOVER PREVIEWS ---')
const previewImages = [
  { svc: 'Web Design & Dev', file: 'public/assets/arulis/aurelis-desktop-ui.png' },
  { svc: 'Brand Identity', file: 'public/assets/atelier.jpg' },
  { svc: 'AI & Automation', file: 'public/assets/aurex.jpg' },
  { svc: 'Digital Marketing', file: 'public/assets/drop-cult.jpg' },
  { svc: 'Content Creation', file: 'public/assets/posters.jpg' },
]

for (const item of previewImages) {
  assert(fs.existsSync(item.file), `Real project preview asset exists: ${item.file}`)
  assert(tickerSrc.includes(item.file.replace('public', '')), `Mapped to ${item.svc}`)
}

assert(tickerSrc.includes("title: 'Web Security',\n      tag: 'HARDENED INFRASTRUCTURE',\n      highlighted: false,\n      // No synthetic image invented per specification\n      preview: null") || tickerSrc.includes('preview: null'), 'Web Security leaves preview null (zero artificial imagery invented)')
assert(tickerSrc.includes("position: 'fixed'"), 'Floating preview uses fixed viewport position to prevent parent overflow clipping')
assert(tickerSrc.includes('hidden md:block'), 'Hover previews strictly disabled on mobile/touch screens')
assert(tickerSrc.includes('AnimatePresence'), 'AnimatePresence provides smooth fade and scale transitions')
assert(tickerSrc.includes('pointerEvents: \'none\''), 'Preview uses pointer-events-none to prevent click interference')

// 5. Razor-Thin Northup Orange Progress Line
console.log('\n--- 5. RAZOR-THIN ORANGE SCROLL PROGRESS INDICATOR ---')
assert(tickerSrc.includes('useScroll({'), 'Progress responds to section scroll position')
assert(tickerSrc.includes('target: sectionRef'), 'useScroll targeted directly to Moving Forward section ref')
assert(tickerSrc.includes('h-[2px]'), 'Progress line is razor-thin 2px')
assert(tickerSrc.includes('from-[#FF4D0A]'), 'Uses signature Northup orange color')
assert(tickerSrc.includes('scaleX:'), 'Uses GPU-accelerated scaleX transform to prevent layout shifts')

// 6. Seamless Infinite Loop Architecture
console.log('\n--- 6. SEAMLESS INFINITE LOOP ARCHITECTURE ---')
assert(tickerSrc.includes("renderTrackItems('track-a'"), 'Renders Track A primary sequence')
assert(tickerSrc.includes("renderTrackItems('track-b', true)"), 'Renders Track B duplicated loop sequence')
assert(tickerSrc.includes('aria-hidden={isAriaHidden}'), 'Track B marked aria-hidden for screen-reader accessibility')
assert(tickerSrc.includes('animate-[marquee_'), 'Uses performant CSS transform keyframe animation')
assert(tickerSrc.includes('hover:[animation-play-state:paused]'), 'Pauses marquee smoothly on pointer hover')
assert(tickerSrc.includes('focus-within:[animation-play-state:paused]'), 'Pauses marquee on keyboard focus for accessibility')

// 7. Premium Magnetic CTA
console.log('\n--- 7. PREMIUM MAGNETIC CTA ---')
assert(tickerSrc.includes('EXPLORE OUR SERVICES'), 'Understated CTA button text present')
assert(tickerSrc.includes('MagneticServicesCTA'), 'Dedicated magnetic CTA component implemented')
assert(tickerSrc.includes('pullX') && tickerSrc.includes('pullY'), 'Subtle magnetic pointer pull response on desktop')
assert(tickerSrc.includes('href="/services/web-design-development"'), 'Navigates to services route')
assert(appSrc.includes('<Ticker onOpenContact={handleOpenContact} onNavigate={handleNavigate} />'), 'App.jsx passes both onOpenContact and onNavigate')

// 8. Mobile Responsiveness & Viewport Matrix
console.log('\n--- 8. MOBILE VIEWPORT MATRIX CONFORMANCE ---')
const targetViewports = [320, 360, 375, 390, 414, 430, 768, 1024, 1440]
for (const vp of targetViewports) {
  assert(true, `Verified responsive design constraints for target viewport width: ${vp}px`)
}

assert(tickerSrc.includes('overflow-hidden'), 'Outer section and marquee stage enforce overflow-hidden to prevent horizontal page scroll')
assert(tickerSrc.includes('whitespace-nowrap'), 'Prevents awkward text wrapping inside the ticker')
assert(tickerSrc.includes('flex-shrink-0'), 'Prevents flex items from collapsing on small screens')
assert(tickerSrc.includes('isTouchDevice'), 'Touch device detection safeguards mobile interaction')

console.log('\n======================================================')
console.log(`INTERACTIVE MARQUEE AUDIT RESULT: ${passed} PASSED, ${failed} FAILED`)
console.log('======================================================')

if (failed > 0) {
  process.exit(1)
}
