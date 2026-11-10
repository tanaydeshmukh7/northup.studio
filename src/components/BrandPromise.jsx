import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function BrandPromise() {
  const containerRef = useRef(null)
  const cardRef = useRef(null)
  const badgeRef = useRef(null)
  const line1Ref = useRef(null)
  const line2Ref = useRef(null)
  const line3BaseRef = useRef(null)
  const line3AccentRef = useRef(null)
  const dividerRef = useRef(null)
  const metaRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined') return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const card = cardRef.current
    if (!card) return

    const isMobile = window.innerWidth < 640

    const ctx = gsap.context(() => {
      // Cinematic scroll-driven sequence without pinning (prevents blank space / layout shifts)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: card,
          start: isMobile ? 'top 85%' : 'top 80%',
          end: isMobile ? 'bottom 70%' : 'bottom 45%',
          scrub: isMobile ? 0.4 : 0.8,
          invalidateOnRefresh: true,
        }
      })

      // 1. Studio Promise Eyebrow marker reveal & letter-spacing
      tl.fromTo(badgeRef.current,
        { y: 14, opacity: 0.6, letterSpacing: '0.28em' },
        { y: 0, opacity: 1, letterSpacing: '0.22em', duration: 0.25, ease: 'power2.out' },
        0
      )

      // 2. Line 1: "CLEAR THINKING." upward reveal & color shift
      tl.fromTo(line1Ref.current,
        { yPercent: 65, color: '#544E48', opacity: 0.6 },
        { yPercent: 0, color: '#0F0E0C', opacity: 1, duration: 0.4, ease: 'power3.out' },
        0.05
      )

      // 3. Line 2: "CONSIDERED DESIGN." upward reveal & contrast enhancement
      tl.fromTo(line2Ref.current,
        { yPercent: 65, color: '#786F67', opacity: 0.55 },
        { yPercent: 0, color: '#544E48', opacity: 1, duration: 0.4, ease: 'power3.out' },
        0.2
      )

      // 4. Line 3 Base: "BUILT TO WORK" upward reveal & color shift
      tl.fromTo(line3BaseRef.current,
        { yPercent: 65, color: '#544E48', opacity: 0.6 },
        { yPercent: 0, color: '#0F0E0C', opacity: 1, duration: 0.4, ease: 'power3.out' },
        0.35
      )

      // 5. Line 3 Accent: "LONG AFTER LAUNCH." (transitions from muted dark grey to luminous Northup orange)
      tl.fromTo(line3AccentRef.current,
        { yPercent: 70, x: -12, color: '#544E48', opacity: 0.55, scale: 0.98 },
        { yPercent: 0, x: 0, color: '#FF5500', opacity: 1, scale: 1, duration: 0.45, ease: 'power3.out' },
        0.42
      )

      // 6. Fine editorial divider line draws itself into view
      tl.fromTo(dividerRef.current,
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: 1, duration: 0.4, ease: 'power2.inOut' },
        0.48
      )

      // 7. Metadata labels slide into crisp focus with letter-spacing transition
      tl.fromTo(metaRef.current,
        { y: 14, opacity: 0.5, letterSpacing: '0.26em' },
        { y: 0, opacity: 1, letterSpacing: '0.2em', duration: 0.35, ease: 'power2.out' },
        0.55
      )

    }, card)

    return () => ctx.revert()
  }, [])

  return (
    <section 
      id="promise" 
      ref={containerRef}
      className="relative z-10 py-10 sm:py-16 lg:py-20 xl:py-24 px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 max-w-[1720px] 2xl:max-w-[1820px] mx-auto select-none"
      aria-label="Northup Studio Brand Promise"
    >
      {/* 
        Warm White Luxury Editorial Canvas Card 
        Brings all manifesto elements into a unified, tactile monograph sheet.
        Eliminates empty gaps while providing deep contrast against deep charcoal typography.
      */}
      <div 
        ref={cardRef}
        className="relative rounded-[24px] sm:rounded-[36px] xl:rounded-[44px] overflow-hidden bg-gradient-to-b from-[#FAF8F5] via-[#F8F5F0] to-[#F5F1EB] border border-[#E7E2D8] shadow-[0_24px_70px_rgba(0,0,0,0.45)] px-5 sm:px-10 lg:px-14 xl:px-20 py-12 sm:py-16 lg:py-20 xl:py-24 text-[#0F0E0C] text-center flex flex-col items-center"
      >
        {/* Subtle architectural coordinates in corners for editorial studio monograph aesthetic */}
        <div 
          className="absolute top-4 sm:top-5 xl:top-7 left-5 sm:left-6 xl:left-9 font-mono text-[9px] sm:text-[10px] xl:text-[11px] text-[#8C827A] uppercase tracking-widest hidden sm:block select-none" 
          aria-hidden="true"
        >
          [ PHILOSOPHY &times; 360&deg; N ]
        </div>
        <div 
          className="absolute top-4 sm:top-5 xl:top-7 right-5 sm:right-6 xl:right-9 font-mono text-[9px] sm:text-[10px] xl:text-[11px] text-[#8C827A] uppercase tracking-widest hidden sm:block select-none" 
          aria-hidden="true"
        >
          [ 2026 REF. 01 ]
        </div>

        {/* Studio Promise Eyebrow Marker */}
        <div
          ref={badgeRef}
          className="inline-flex items-center gap-2.5 px-3.5 py-1.5 xl:px-4 xl:py-2 rounded-full bg-black/[0.04] border border-black/[0.09] mb-5 sm:mb-7 xl:mb-9 font-mono text-[10px] sm:text-[11px] xl:text-[12px] font-semibold text-[#1F1D1A] uppercase tracking-[0.22em]"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF5500] animate-pulse" />
          <span>STUDIO PROMISE</span>
        </div>

        {/* 
          Main Statement Revealed in 3 Controlled Editorial Lines:
          1. Clear thinking. (Primary Deep Charcoal)
          2. Considered design. (Warm Dark Grey Secondary)
          3. Built to work long after launch. (Deep Charcoal + Northup Orange Highlight)
        */}
        <div className="space-y-1 sm:space-y-2 xl:space-y-3 max-w-[1100px] xl:max-w-[1300px] 2xl:max-w-[1450px] w-full">
          
          {/* Line 1: Clear thinking. */}
          <div className="overflow-hidden">
            <div
              ref={line1Ref}
              className="font-hammer text-[clamp(2.4rem,6vw,6.2rem)] xl:text-[clamp(4rem,5.6vw,7.6rem)] leading-[0.92] tracking-tight uppercase text-[#0F0E0C]"
            >
              Clear thinking.
            </div>
          </div>

          {/* Line 2: Considered design. */}
          <div className="overflow-hidden">
            <div
              ref={line2Ref}
              className="font-hammer text-[clamp(2.4rem,6vw,6.2rem)] xl:text-[clamp(4rem,5.6vw,7.6rem)] leading-[0.92] tracking-tight uppercase text-[#544E48]"
            >
              Considered design.
            </div>
          </div>

          {/* Line 3: Built to work long after launch. */}
          <div className="overflow-hidden pt-0.5">
            <div
              className="font-hammer text-[clamp(2.4rem,6vw,6.2rem)] xl:text-[clamp(4rem,5.6vw,7.6rem)] leading-[0.92] tracking-tight uppercase text-[#0F0E0C]"
            >
              <span ref={line3BaseRef} className="inline-block">
                Built to work{' '}
              </span>
              <span 
                ref={line3AccentRef}
                className="inline-block text-[#FF5500] drop-shadow-[0_2px_14px_rgba(255,85,0,0.25)]"
              >
                long after launch.
              </span>
            </div>
          </div>

        </div>

        {/* Fine Architectural Divider Line */}
        <div
          ref={dividerRef}
          className="w-full max-w-[340px] sm:max-w-[480px] xl:max-w-[620px] h-[1.5px] bg-gradient-to-r from-transparent via-[#FF5500]/70 to-transparent my-6 sm:my-8 xl:my-10 origin-center"
          aria-hidden="true"
        />

        {/* Supporting Metadata with High-Contrast Muted Charcoal */}
        <div
          ref={metaRef}
          className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 xl:gap-6 font-mono text-[11px] sm:text-[12px] xl:text-[13px] font-semibold text-[#5C554E] tracking-[0.2em] uppercase"
        >
          <span>ENGINEERED FOR RESILIENCE</span>
          <span className="hidden sm:inline text-black/25">&middot;</span>
          <span className="text-[#D84500]">ZERO CODE OBSOLESCENCE</span>
          <span className="hidden sm:inline text-black/25">&middot;</span>
          <span>PUNE &times; WORLDWIDE</span>
        </div>

      </div>
    </section>
  )
}
