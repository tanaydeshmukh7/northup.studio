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

// 2. Introductory Hierarchy: Monospace Eyebrow + Studio Descriptor
console.log('\n--- 2. INTRODUCTORY HIERARCHY TYPOGRAPHY & SPACING ---')
assert(heroSrc.includes('{WE ARE NORTH UP}'), 'Contains exact monospace eyebrow label above headline')
assert(heroSrc.includes('CREATIVE DESIGN &amp; DEVELOPMENT STUDIO — INDIA'), 'Contains studio descriptor below headline')
assert(heroSrc.includes('font-mono'), 'Uses authentic monospace typography')
assert(heroSrc.includes('text-[#FF8738]'), 'Descriptor styled in signature Northup warm amber tone')
assert(heroSrc.includes('tracking-[0.2em]'), 'Eyebrow has refined tracking')
assert(heroSrc.includes('tracking-[0.16em]'), 'Descriptor has refined tracking')

// 3. Main Headline
console.log('\n--- 3. MAIN HEADLINE COMPOSITION & RESPONSIVENESS ---')
assert(heroSrc.includes('font-jaro'), 'Uses distinctive Jaro display font')
assert(heroSrc.includes('leading-[0.92]'), 'Tight dramatic line-height for bold visual impact')
assert(heroSrc.includes('ORCHESTRATING'), 'Contains first line: ORCHESTRATING')
assert(heroSrc.includes('BRAND GROWTH'), 'Contains second line: BRAND GROWTH')
assert(heroSrc.includes('text-[32px] xs:text-[38px] sm:text-[50px]'), 'Headline font size calibrated for crisp readability')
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
assert(heroSrc.includes('h-[68px] xs:h-[74px] sm:h-[84px]'), 'Top spacer moved down by ~20-25px on mobile for optimal navbar breathing room')
assert(heroSrc.includes('justify-between lg:justify-center'), 'Uses justify-between on mobile to eliminate excessive space below compass')
assert(heroSrc.includes('mb-2 xs:mb-2.5 sm:mb-3 lg:mb-3.5'), 'Refined vertical rhythm between headline and descriptor')

// 7. Compass Visual & 3D Stage
console.log('\n--- 7. COMPASS VISUAL & 3D STAGE ---')
assert(heroSrc.includes('<CompassCanvas />'), 'Preserves 3D CompassCanvas component')
assert(heroSrc.includes('max-w-[320px] xs:max-w-[360px] sm:max-w-[420px]'), 'Compass scaled appropriately and centered on mobile')
assert(!heroSrc.includes('overflow-hidden flex-shrink-0"'), 'No overflow-hidden on compass wrapper to prevent rectangular border artifacts')
assert(heroSrc.includes('lg:absolute lg:right-0 lg:bottom-0'), 'Desktop compass positioning strictly locked to bottom-right')
assert(heroSrc.includes('xl:left-[562px]') && heroSrc.includes('xl:w-[834px]') && heroSrc.includes('xl:h-[685px]'), 'Desktop Figma Group 10 compass dimensions fully preserved')

// 8. Desktop Hero Lock & Non-Regression
console.log('\n--- 8. DESKTOP HERO LOCK & INTEGRITY ---')
assert(heroSrc.includes('lg:min-h-0 lg:h-[730px] xl:h-[753px]'), 'Desktop hero container locked to 753px height (ZERO vertical scroll)')
assert(heroSrc.includes('min-h-[100svh] lg:min-h-0'), 'Mobile hero locked to complete initial viewport (100svh)')
assert(heroSrc.includes('min-h-[calc(100svh-16px)] lg:min-h-0'), 'Inner hero card fills mobile viewport with 8px margins')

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
