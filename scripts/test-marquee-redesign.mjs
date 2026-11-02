import fs from 'fs'
import path from 'path'

console.log('======================================================')
console.log('NORTHUP STUDIO — MARQUEE REDESIGN AUTOMATED AUDIT')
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

// 1. Heading & Section Composition
console.log('--- 1. HEADING & EDITORIAL COMPOSITION ---')
assert(tickerSrc.includes('Moving forward') || tickerSrc.includes('Moving Forward'), 'Section contains {Moving forward} heading')
assert(tickerSrc.includes('font-mono'), 'Heading uses font-mono typography')
assert(tickerSrc.includes('STUDIO CAPABILITIES'), 'Includes studio capabilities meta label')
assert(tickerSrc.includes('DEPLOYED NATIONWIDE'), 'Includes nationwide deployment editorial badge')
assert(tickerSrc.includes('bg-white'), 'Preserves white background container')
assert(tickerSrc.includes('border-y border-black/[0.08]'), 'Frames marquee stage with architectural hairline borders')

// 2. All 11 Services Preserved
console.log('\n--- 2. SERVICE INVENTORY VERIFICATION ---')
const expectedServices = [
  'Branding',
  'Design',
  'Websites',
  'Landing Pages',
  'E-commerce',
  'SaaS',
  'WhatsApp Bots',
  'Digital Marketing',
  'AI & Automation',
  'Web Security',
  'Content'
]

for (const svc of expectedServices) {
  assert(tickerSrc.includes(`title: "${svc}"`), `Preserves service: "${svc}"`)
}

// 3. Typographic Hierarchy & Highlights
console.log('\n--- 3. TYPOGRAPHIC CONTRAST & HIGHLIGHTING ---')
assert(tickerSrc.includes('highlighted: true'), 'Flags core flagship disciplines for Northup orange highlight')
assert(tickerSrc.includes('text-[#FF4D0A]'), 'Signature Northup orange accent present')
assert(tickerSrc.includes('font-hammer'), 'Bold editorial font-hammer used for service titles')
assert(tickerSrc.includes('service.tag'), 'Includes metadata discipline tag')
assert(tickerSrc.includes('service.index'), 'Includes numbered index for each service')

// 4. Bespoke Separators & Zero Sparkles / AI Slop
console.log('\n--- 4. BESPOKE SEPARATORS & ANTI-AI-SLOP ---')
assert(tickerSrc.includes('//'), 'Uses geometric slash // separators instead of basic bullets')
assert(!tickerSrc.includes('<Sparkles'), 'Zero generic AI Sparkles components')
assert(!tickerSrc.includes('from \'lucide-react\'') || !tickerSrc.includes('Sparkles'), 'Zero Sparkles imports from lucide-react')

// 5. Seamless 1:1 Loop Architecture
console.log('\n--- 5. SEAMLESS INFINITE LOOP ARCHITECTURE ---')
assert(tickerSrc.includes("renderTrackItems('track-a'"), 'Renders Track A primary sequence')
assert(tickerSrc.includes("renderTrackItems('track-b', true)"), 'Renders Track B duplicated loop sequence')
assert(tickerSrc.includes('aria-hidden={isAriaHidden}'), 'Track B marked aria-hidden for screen-reader accessibility')
assert(tickerSrc.includes('animate-[marquee_'), 'Uses performant CSS transform keyframe animation')
assert(tickerSrc.includes('hover:[animation-play-state:paused]'), 'Pauses marquee smoothly on pointer hover')
assert(tickerSrc.includes('focus-within:[animation-play-state:paused]'), 'Pauses marquee on keyboard focus for accessibility')

// 6. Interactive Inquiry & Modals
console.log('\n--- 6. INTERACTIVITY & INTEGRATION ---')
assert(tickerSrc.includes('onClick={() => handleServiceClick(service)}'), 'Service items have click handler')
assert(tickerSrc.includes('onOpenContact(`Project Inquiry: ${service.title}`)'), 'Clicking service opens contact modal pre-populated')
assert(appSrc.includes('<Ticker onOpenContact={handleOpenContact} />'), 'App.jsx passes handleOpenContact to Ticker')
assert(tickerSrc.includes('hover:scale-[1.02]'), 'Subtle non-disruptive scale on item hover')

// 7. Accessibility & Mobile Overflow Prevention
console.log('\n--- 7. ACCESSIBILITY & MOBILE RESPONSIVENESS ---')
assert(tickerSrc.includes('motion-reduce:animate-none'), 'Respects prefers-reduced-motion via CSS')
assert(tickerSrc.includes('overflow-hidden'), 'Outer section and marquee stage enforce overflow-hidden to prevent horizontal page scroll')
assert(tickerSrc.includes('whitespace-nowrap'), 'Prevents awkward text wrapping inside the ticker')
assert(tickerSrc.includes('flex-shrink-0'), 'Prevents flex items from collapsing on small screens')
assert(tickerSrc.includes('aria-label='), 'Section and marquee have informative aria-labels')

console.log('\n======================================================')
console.log(`MARQUEE AUDIT RESULT: ${passed} PASSED, ${failed} FAILED`)
console.log('======================================================')

if (failed > 0) {
  process.exit(1)
}
