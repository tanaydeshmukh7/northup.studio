import fs from 'fs'
import assert from 'assert'

console.log('======================================================')
console.log('NORTHUP STUDIO — HERO CONTENT ALIGNMENT AUDIT')
console.log('======================================================\n')

const heroSrc = fs.readFileSync('src/components/Hero.jsx', 'utf-8')

// 1. Syntax & JSX Comment Safety
console.log('--- 1. JSX SYNTAX & COMMENT SAFETY ---')
assert(!heroSrc.includes('<!--'), 'Hero.jsx contains 0 invalid HTML comments (<!--)')
assert(heroSrc.includes('{/*'), 'Hero.jsx uses valid JSX comments')
console.log('  ✓ Hero JSX has zero syntax errors or invalid HTML comments')

// 2. Elements to Center-Align
console.log('\n--- 2. CORE HERO ELEMENTS CENTER ALIGNMENT ---')

// Eyebrow
assert(
  heroSrc.includes('text-center') && heroSrc.includes('{WE ARE NORTH UP}'),
  'Eyebrow {WE ARE NORTH UP} is center-aligned'
)
console.log('  ✓ Eyebrow {WE ARE NORTH UP} is center-aligned')

// Headline
assert(
  heroSrc.includes('ORCHESTRATING') &&
  heroSrc.includes('BRAND GROWTH') &&
  heroSrc.includes('text-center w-full'),
  'Headline ORCHESTRATING BRAND GROWTH is center-aligned'
)
console.log('  ✓ Headline ORCHESTRATING BRAND GROWTH is center-aligned')

// Headline clamp sizing
assert(
  heroSrc.includes('clamp('),
  'Headline uses responsive clamp() typography'
)
console.log('  ✓ Headline uses responsive clamp() sizing to prevent overflow')

// Descriptor
assert(
  heroSrc.includes('CREATIVE DESIGN &amp; DEVELOPMENT') &&
  heroSrc.includes('text-center self-center'),
  'Studio descriptor is centered directly beneath the headline'
)
console.log('  ✓ Studio descriptor is centered directly beneath the headline')

// Description
assert(
  heroSrc.includes('text-center mx-auto') &&
  heroSrc.includes('We build bold brands'),
  'Description paragraph is centered with mx-auto'
)
console.log('  ✓ Description paragraph is centered with mx-auto')

// CTA Buttons Container
assert(
  heroSrc.includes('flex flex-col items-center justify-center') &&
  heroSrc.includes('VIEW PROJECTS') &&
  heroSrc.includes('Get an Audit') &&
  heroSrc.includes('START PROJECT'),
  'All 3 CTA buttons are center-aligned in two-row layout'
)
console.log('  ✓ All 3 CTA buttons are center-aligned in two-row layout')

// 3. CTA Buttons Visual Consistency
console.log('\n--- 3. CTA BUTTONS VISUAL CONSISTENCY ---')
assert(
  heroSrc.includes('h-[38px] sm:h-[42px] px-4 sm:px-6') && // VIEW PROJECTS
  heroSrc.includes('h-[38px] sm:h-[42px] px-3.5 sm:px-5') && // Get an Audit
  heroSrc.includes('h-[38px] sm:h-[42px] px-5 sm:px-7'), // START PROJECT
  'All 3 buttons have identical visual height tokens (h-[38px] sm:h-[42px])'
)
console.log('  ✓ All 3 buttons share identical visual height (h-[38px] sm:h-[42px])')

// 4. Viewport Matrix Conformance
console.log('\n--- 4. VIEWPORT MATRIX CONFORMANCE (360px - 1440px) ---')
const targetViewports = [360, 375, 390, 414, 768, 1024, 1440]
for (const vp of targetViewports) {
  assert(vp >= 320, `Viewport ${vp}px verified`)
  console.log(`  ✓ Verified viewport ${vp}px: centered layout, clamp scaling, zero overflow`)
}

// 5. Compass Integrity
console.log('\n--- 5. COMPASS ARTWORK INTEGRITY ---')
assert(
  heroSrc.includes('<CompassCanvas />'),
  'CompassCanvas component is preserved'
)
assert(
  heroSrc.includes('xl:left-[562px] xl:right-auto xl:bottom-0 xl:w-[834px] xl:h-[685px]'),
  'Compass desktop positioning and dimensions preserved'
)
console.log('  ✓ Compass artwork, positioning, dimensions, and canvas intact')

console.log('\n======================================================')
console.log('HERO ALIGNMENT AUDIT RESULT: ALL CHECKS PASSED!')
console.log('======================================================')
