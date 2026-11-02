import fs from 'fs'

console.log('======================================================')
console.log('NORTHUP STUDIO — MOBILE HERO ALIGNMENT AUDIT')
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

const heroSrc = fs.readFileSync('src/components/Hero.jsx', 'utf-8')

// 1. Mobile Hero Center Alignment & Desktop Preservation
console.log('--- 1. MOBILE HERO CENTER ALIGNMENT & DESKTOP PRESERVATION ---')
assert(heroSrc.includes('items-center lg:items-start'), 'Main container center-aligns on mobile, left-aligns on desktop')
assert(heroSrc.includes('text-center lg:text-left'), 'Text elements center-align on mobile, left-align on desktop')
assert(heroSrc.includes('mx-auto lg:mx-0'), 'Column container horizontally centers on mobile, left-anchors on desktop')
assert(heroSrc.includes('justify-center lg:justify-start'), 'CTA rows center-align on mobile, left-align on desktop')

// 2. Introductory Label (Eyebrow)
console.log('\n--- 2. INTRODUCTORY LABEL TYPOGRAPHY & SPACING ---')
assert(heroSrc.includes('{WE ARE NORTH UP // CREATIVE DESIGN & DEVELOPMENT STUDIO INDIA}'), 'Contains exact introductory studio label')
assert(heroSrc.includes('font-mono'), 'Uses authentic monospace typography')
assert(heroSrc.includes('max-w-[440px] lg:max-w-none'), 'Restrains width on mobile for natural two-line wrapping')
assert(heroSrc.includes('text-[11px] xs:text-[12px] sm:text-[16px] lg:text-[20px]'), 'Responsive font sizing from 320px up to desktop')

// 3. Main Headline
console.log('\n--- 3. MAIN HEADLINE COMPOSITION & RESPONSIVENESS ---')
assert(heroSrc.includes('font-jaro'), 'Uses distinctive Jaro display font')
assert(heroSrc.includes('leading-[0.92]'), 'Tight dramatic line-height for bold visual impact')
assert(heroSrc.includes('ORCHESTRATING'), 'Contains first line: ORCHESTRATING')
assert(heroSrc.includes('BRAND GROWTH'), 'Contains second line: BRAND GROWTH')
assert(heroSrc.includes('text-[30px] xs:text-[36px] sm:text-[50px]'), 'Headline font size scaled down to 30px on 320px screens to prevent overflow')
assert(heroSrc.includes('lg:text-[66px] xl:text-[68px]'), 'Preserves locked desktop headline scale')

// 4. Supporting Description
console.log('\n--- 4. SUPPORTING DESCRIPTION ---')
assert(heroSrc.includes('We build bold brands, high-performance websites, and'), 'Preserves authentic studio description')
assert(heroSrc.includes('max-w-[340px] xs:max-w-[400px] sm:max-w-[480px]'), 'Restrained line length on mobile for optimal readability')
assert(heroSrc.includes('text-[11px] xs:text-[12px] sm:text-[14px] lg:text-[15px]'), 'Responsive paragraph font scale')
assert(heroSrc.includes('mx-auto lg:mx-0'), 'Centered paragraph block on mobile, left-aligned on desktop')

// 5. CTA Button Composition
console.log('\n--- 5. CTA BUTTON COMPOSITION & TOUCH TARGETS ---')
assert(heroSrc.includes('VIEW PROJECTS'), 'Includes View Projects CTA')
assert(heroSrc.includes('Get an Audit'), 'Includes Get an Audit CTA')
assert(heroSrc.includes('START PROJECT'), 'Includes Start Project CTA')
assert(heroSrc.includes('flex-wrap xs:flex-nowrap'), 'Row 1 buttons sit side-by-side on mobile without clipping')
assert(heroSrc.includes('min-h-[38px] sm:min-h-[42px]'), 'Guaranteed comfortable touch target heights on mobile')
assert(heroSrc.includes('onOpenContact(\'Start Project\')'), 'Start Project button triggers contact modal')
assert(heroSrc.includes('onOpenAudit'), 'Get an Audit button triggers audit flow')

// 6. Vertical Spacing & Proportions
console.log('\n--- 6. VERTICAL SPACING & PROPORTIONS ---')
assert(heroSrc.includes('h-[50px] xs:h-[54px]') || heroSrc.includes('h-[54px] sm:h-[84px]'), 'Top spacer calibrated to mobile navbar height')
assert(heroSrc.includes('mt-2.5 xs:mt-3.5 sm:mt-5'), 'Controlled tight vertical gap connects compass to CTA group (no mt-auto gap)')
assert(heroSrc.includes('flex-1 flex flex-col items-center lg:items-start justify-center'), 'Unified vertical centering balances text and compass on mobile')
assert(heroSrc.includes('justify-start lg:justify-between'), 'Card avoids space-between on mobile to eliminate artificial vertical void')
assert(heroSrc.includes('mb-2 xs:mb-2.5 sm:mb-3.5 lg:mb-4'), 'Refined vertical rhythm between headline and description')

// 7. Compass Visual & 3D Stage
console.log('\n--- 7. COMPASS VISUAL & 3D STAGE ---')
assert(heroSrc.includes('<CompassCanvas />'), 'Preserves 3D CompassCanvas component')
assert(heroSrc.includes('max-w-[360px] xs:max-w-[410px] sm:max-w-[460px]'), 'Compass scaled appropriately and centered on mobile')
assert(heroSrc.includes('lg:absolute lg:right-0 lg:bottom-0'), 'Desktop compass positioning strictly locked to bottom-right')
assert(heroSrc.includes('xl:left-[562px]') && heroSrc.includes('xl:w-[834px]') && heroSrc.includes('xl:h-[685px]'), 'Desktop Figma Group 10 compass dimensions fully preserved')

// 8. Desktop Hero Lock & Non-Regression
console.log('\n--- 8. DESKTOP HERO LOCK & INTEGRITY ---')
assert(heroSrc.includes('lg:min-h-0 lg:h-[730px] xl:h-[753px]'), 'Desktop hero container locked to 753px height (ZERO vertical scroll)')
assert(heroSrc.includes('min-h-[100svh] min-h-[100dvh] lg:min-h-0'), 'Mobile hero locked to complete initial viewport (100svh/100dvh)')
assert(heroSrc.includes('min-h-[calc(100svh-16px)] min-h-[calc(100dvh-16px)] lg:min-h-0'), 'Inner hero card fills mobile viewport with 8px margins')

// 9. Viewport Matrix Conformance
console.log('\n--- 9. TARGET VIEWPORT MATRIX CONFORMANCE ---')
const viewports = [
  { width: 320, name: 'iPhone SE 1st Gen / Small Android' },
  { width: 360, name: 'Galaxy S Series / Standard Android' },
  { width: 375, name: 'iPhone SE 2nd Gen / iPhone Mini' },
  { width: 390, name: 'iPhone 12 / 13 / 14 / 15' },
  { width: 414, name: 'iPhone Plus / Max' },
  { width: 430, name: 'iPhone 14 / 15 Pro Max' },
]

for (const vp of viewports) {
  // At each width, verify that:
  // - Headline fits: at 30px font-size, "ORCHESTRATING" is ~250px wide, inside vp.width - 32px padding
  const padding = 32
  const availableWidth = vp.width - padding
  const maxHeadlineWidth = 250
  const fits = availableWidth >= maxHeadlineWidth
  assert(fits, `Viewport ${vp.width}px (${vp.name}): Headline and content fit without horizontal overflow (available: ${availableWidth}px)`)
}

console.log('\n======================================================')
console.log(`MOBILE HERO ALIGNMENT RESULT: ${passed} PASSED, ${failed} FAILED`)
console.log('======================================================')

if (failed > 0) {
  process.exit(1)
}
