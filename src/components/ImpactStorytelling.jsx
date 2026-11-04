import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function ImpactStorytelling() {
  const containerRef = useRef(null)
  const pinRef = useRef(null)
  const progressLineRef = useRef(null)
  const [activeStage, setActiveStage] = useState(1)

  // 4-Stage Narrative definition
  const stages = [
    {
      id: 1,
      num: '01',
      tag: 'THE REALITY',
      leadWords: ['Ideas', 'are'],
      accentWords: ['everywhere.'],
      trailWords: [],
      raw: 'Ideas are everywhere.',
    },
    {
      id: 2,
      num: '02',
      tag: 'THE TRUTH',
      leadWords: ['But'],
      accentWords: ['impact?'],
      trailWords: ["That's", 'rare.'],
      raw: "But impact? That's rare.",
    },
    {
      id: 3,
      num: '03',
      tag: 'THE SHIFT',
      // "We turn ideas into experiences. Experiences into growth."
      sections: [
        {
          lead: ['We', 'turn', 'ideas', 'into'],
          accent: ['experiences.'],
        },
        {
          lead: ['Experiences', 'into'],
          accent: ['growth.'],
        },
      ],
      raw: 'We turn ideas into experiences. Experiences into growth.',
    },
    {
      id: 4,
      num: '04',
      tag: 'THE DESTINATION',
      // "And growth into something that lasts."
      leadWords: ['And', 'growth', 'into', 'something'],
      accentWords: ['that', 'lasts.'],
      trailWords: [],
      raw: 'And growth into something that lasts.',
      isClimax: true,
    },
  ]

  useEffect(() => {
    if (typeof window === 'undefined') return

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const container = containerRef.current
    const pin = pinRef.current
    if (!container || !pin) return

    // Set up GSAP Context for bulletproof React cleanup
    const ctx = gsap.context(() => {
      // Collect word elements per stage
      const stage1Words = pin.querySelectorAll('.stage-1-word')
      const stage2Words = pin.querySelectorAll('.stage-2-word')
      const stage3Words = pin.querySelectorAll('.stage-3-word')
      const stage4Words = pin.querySelectorAll('.stage-4-word')

      // Initial visual states
      gsap.set(stage1Words, { opacity: 1, y: 0, filter: 'blur(0px)' })
      gsap.set(stage2Words, { opacity: 0, y: 24, filter: 'blur(6px)' })
      gsap.set(stage3Words, { opacity: 0, y: 24, filter: 'blur(6px)' })
      gsap.set(stage4Words, { opacity: 0, y: 32, filter: 'blur(8px)' })

      // Master ScrollTrigger timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top top+=70',
          end: '+=2400',
          pin: pin,
          pinSpacing: true,
          scrub: 0.8,
          anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress
            if (p < 0.28) {
              setActiveStage(1)
            } else if (p < 0.54) {
              setActiveStage(2)
            } else if (p < 0.78) {
              setActiveStage(3)
            } else {
              setActiveStage(4)
            }

            // Update thin progress bar
            if (progressLineRef.current) {
              gsap.set(progressLineRef.current, { scaleX: Math.max(0.04, p) })
            }
          },
        },
      })

      // Timeline progression (0 to 1)
      // 0.00 -> 0.20: Stage 1 holds steady
      // 0.20 -> 0.32: Stage 1 exits up with blur, Stage 2 enters from bottom
      tl.to(stage1Words, {
        opacity: 0,
        y: -26,
        filter: 'blur(6px)',
        stagger: 0.02,
        duration: 0.12,
        ease: 'power2.inOut',
      }, 0.20)

      tl.to(stage2Words, {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        stagger: 0.03,
        duration: 0.14,
        ease: 'power2.out',
      }, 0.24) // Overlaps for continuous contrast

      // 0.32 -> 0.46: Stage 2 holds steady
      // 0.46 -> 0.58: Stage 2 exits up, Stage 3 enters
      tl.to(stage2Words, {
        opacity: 0,
        y: -26,
        filter: 'blur(6px)',
        stagger: 0.02,
        duration: 0.12,
        ease: 'power2.inOut',
      }, 0.46)

      tl.to(stage3Words, {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        stagger: 0.025,
        duration: 0.14,
        ease: 'power2.out',
      }, 0.50)

      // 0.58 -> 0.72: Stage 3 holds steady
      // 0.72 -> 0.86: Stage 3 exits up, Stage 4 (Climax) enters with authority
      tl.to(stage3Words, {
        opacity: 0,
        y: -26,
        filter: 'blur(6px)',
        stagger: 0.02,
        duration: 0.12,
        ease: 'power2.inOut',
      }, 0.72)

      tl.to(stage4Words, {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        stagger: 0.035,
        duration: 0.16,
        ease: 'power2.out',
      }, 0.76)

      // 0.86 -> 1.00: Stage 4 holds with high authority to release point
    }, container)

    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={containerRef}
      className="relative z-10 w-full my-12 sm:my-16 lg:my-20 select-none"
    >
      {/* Pinned Stage Canvas */}
      <div
        ref={pinRef}
        className="w-full min-h-[520px] sm:min-h-[580px] lg:min-h-[620px] flex flex-col justify-between py-6 sm:py-8"
      >
        {/* Top Editorial Identifier Strip */}
        <div className="flex items-center justify-between pb-4 sm:pb-5 border-b border-white/[0.08]">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-[2px] bg-[#FF641A] inline-block" />
            <span className="font-mono text-[#FF641A] text-[11px] sm:text-[12px] font-semibold tracking-[0.24em] uppercase">
              STUDIO MANIFESTO
            </span>
            <span className="text-white/20 hidden xs:inline">//</span>
            <span className="font-mono text-[#8E8982] text-[11px] sm:text-[12px] tracking-wider uppercase hidden xs:inline">
              IDEAS &middot; EXPERIENCES &middot; IMPACT
            </span>
          </div>

          {/* Minimalist 4-Stage Index Counter */}
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] sm:text-[12px] text-white/40 tracking-widest uppercase">
              CHAPTER
            </span>
            <span className="font-mono text-[12px] sm:text-[13px] font-bold text-[#FF641A] tracking-wider px-2.5 py-0.5 rounded-full bg-white/[0.03] border border-white/[0.08]">
              0{activeStage} / 04
            </span>
          </div>
        </div>

        {/* Central Narrative Presentation Stage */}
        <div className="relative w-full flex-1 flex items-center justify-center py-10 sm:py-14 min-h-[340px] sm:min-h-[380px]">
          {/* Stage 01: Ideas are everywhere. */}
          <div
            className={`absolute inset-0 flex flex-col justify-center transition-opacity duration-300 ${
              activeStage === 1 ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
          >
            <div className="font-mono text-[#8E8982] text-[11px] sm:text-[12px] font-medium tracking-[0.22em] uppercase mb-4 sm:mb-6">
              [ 01 // THE REALITY ]
            </div>
            <h2 className="font-anton text-[clamp(2.6rem,6.8vw,6.2rem)] leading-[0.92] uppercase tracking-tight text-[#F3F0EB] max-w-[1100px]">
              <span className="stage-1-word inline-block mr-[0.25em]">Ideas</span>
              <span className="stage-1-word inline-block mr-[0.25em]">are</span>
              <span className="stage-1-word inline-block text-[#FF641A]">everywhere.</span>
            </h2>
          </div>

          {/* Stage 02: But impact? That's rare. */}
          <div
            className={`absolute inset-0 flex flex-col justify-center transition-opacity duration-300 ${
              activeStage === 2 ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
          >
            <div className="font-mono text-[#8E8982] text-[11px] sm:text-[12px] font-medium tracking-[0.22em] uppercase mb-4 sm:mb-6">
              [ 02 // THE TRUTH ]
            </div>
            <h2 className="font-anton text-[clamp(2.6rem,6.8vw,6.2rem)] leading-[0.92] uppercase tracking-tight text-[#F3F0EB] max-w-[1100px]">
              <span className="stage-2-word inline-block mr-[0.25em]">But</span>
              <span className="stage-2-word inline-block mr-[0.25em] text-[#FF641A]">impact?</span>
              <span className="stage-2-word inline-block mr-[0.25em]">That's</span>
              <span className="stage-2-word inline-block">rare.</span>
            </h2>
          </div>

          {/* Stage 03: We turn ideas into experiences. Experiences into growth. */}
          <div
            className={`absolute inset-0 flex flex-col justify-center transition-opacity duration-300 ${
              activeStage === 3 ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
          >
            <div className="font-mono text-[#8E8982] text-[11px] sm:text-[12px] font-medium tracking-[0.22em] uppercase mb-4 sm:mb-6">
              [ 03 // THE SHIFT ]
            </div>
            <h2 className="font-anton text-[clamp(2.2rem,5.6vw,5.2rem)] leading-[0.95] uppercase tracking-tight text-[#F3F0EB] max-w-[1150px]">
              <span className="block mb-2 sm:mb-3">
                <span className="stage-3-word inline-block mr-[0.22em]">We</span>
                <span className="stage-3-word inline-block mr-[0.22em]">turn</span>
                <span className="stage-3-word inline-block mr-[0.22em]">ideas</span>
                <span className="stage-3-word inline-block mr-[0.22em]">into</span>
                <span className="stage-3-word inline-block text-[#FF641A]">experiences.</span>
              </span>
              <span className="block">
                <span className="stage-3-word inline-block mr-[0.22em]">Experiences</span>
                <span className="stage-3-word inline-block mr-[0.22em]">into</span>
                <span className="stage-3-word inline-block text-[#FF641A]">growth.</span>
              </span>
            </h2>
          </div>

          {/* Stage 04: And growth into something that lasts. (Climax) */}
          <div
            className={`absolute inset-0 flex flex-col justify-center transition-opacity duration-300 ${
              activeStage === 4 ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
          >
            <div className="font-mono text-[#FF641A] text-[11px] sm:text-[12px] font-semibold tracking-[0.22em] uppercase mb-4 sm:mb-6 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF641A]" />
              <span>[ 04 // THE DESTINATION ]</span>
            </div>
            <h2 className="font-anton text-[clamp(2.8rem,7.5vw,6.8rem)] leading-[0.90] uppercase tracking-tight text-[#F3F0EB] max-w-[1200px]">
              <span className="block mb-1 sm:mb-2">
                <span className="stage-4-word inline-block mr-[0.22em]">And</span>
                <span className="stage-4-word inline-block mr-[0.22em]">growth</span>
                <span className="stage-4-word inline-block mr-[0.22em]">into</span>
                <span className="stage-4-word inline-block mr-[0.22em]">something</span>
              </span>
              <span className="block">
                <span className="stage-4-word inline-block mr-[0.22em] text-[#FF641A]">that</span>
                <span className="stage-4-word inline-block text-[#FF641A]">lasts.</span>
              </span>
            </h2>
          </div>
        </div>

        {/* Bottom Progression & Minimalist Navigation Guidance */}
        <div className="pt-4 sm:pt-5 border-t border-white/[0.08]">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-[11px]">
            {/* Scroll hint */}
            <div className="flex items-center gap-2.5 text-[#8E8982]">
              <span className="w-1 h-3 bg-[#FF641A]/70 animate-pulse" />
              <span className="tracking-widest uppercase">
                SCROLL TO ADVANCE NARRATIVE
              </span>
            </div>

            {/* Segmented chapter badges */}
            <div className="flex items-center gap-3 text-white/50">
              {stages.map((st) => (
                <div
                  key={st.id}
                  className={`flex items-center gap-1.5 transition-colors duration-300 ${
                    activeStage === st.id ? 'text-[#FF641A] font-semibold' : 'text-white/30'
                  }`}
                >
                  <span className="text-[10px]">{st.num}</span>
                  <div
                    className={`h-[2px] transition-all duration-300 rounded-full ${
                      activeStage === st.id
                        ? 'w-7 sm:w-9 bg-[#FF641A]'
                        : activeStage > st.id
                        ? 'w-4 bg-white/40'
                        : 'w-3 bg-white/15'
                    }`}
                  />
                </div>
              ))}
            </div>

            {/* Stage title label */}
            <div className="hidden md:inline-block font-mono text-[11px] text-[#FF641A] uppercase tracking-wider">
              {stages.find((s) => s.id === activeStage)?.tag}
            </div>
          </div>

          {/* Continuous thin orange progression line */}
          <div className="relative w-full h-[1.5px] bg-white/[0.06] mt-3 rounded-full overflow-hidden">
            <div
              ref={progressLineRef}
              style={{ transformOrigin: 'left', transform: 'scaleX(0.04)' }}
              className="h-full w-full bg-gradient-to-r from-[#FF641A] via-[#FF8738] to-[#FF641A]"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
