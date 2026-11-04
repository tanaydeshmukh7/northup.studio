import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function ImpactStorytelling() {
  const containerRef = useRef(null)
  const pinRef = useRef(null)
  const [activeStage, setActiveStage] = useState(1)

  const stageMeta = [
    { id: 1, num: '01', tag: '01 // THE REALITY' },
    { id: 2, num: '02', tag: '02 // THE TRUTH' },
    { id: 3, num: '03', tag: '03 // THE SHIFT' },
    { id: 4, num: '04', tag: '04 // THE DESTINATION' },
  ]

  useEffect(() => {
    if (typeof window === 'undefined') return

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const container = containerRef.current
    const pin = pinRef.current
    if (!container || !pin) return

    // GSAP Context guarantees 100% clean teardown on unmount / re-render
    const ctx = gsap.context(() => {
      const stage1Layer = pin.querySelector('.stage-layer-1')
      const stage2Layer = pin.querySelector('.stage-layer-2')
      const stage3Layer = pin.querySelector('.stage-layer-3')
      const stage4Layer = pin.querySelector('.stage-layer-4')

      const stage1Words = pin.querySelectorAll('.stage-1-word')
      const stage2Words = pin.querySelectorAll('.stage-2-word')
      const stage3Words = pin.querySelectorAll('.stage-3-word')
      const stage4Words = pin.querySelectorAll('.stage-4-word')

      // Layer 1 starts fully active; Layers 2-4 are isolated with visibility:hidden (autoAlpha: 0)
      gsap.set(stage1Layer, { autoAlpha: 1, zIndex: 10 })
      gsap.set(stage1Words, { opacity: 1, y: 0, filter: 'blur(0px)' })

      gsap.set(stage2Layer, { autoAlpha: 0, zIndex: 1 })
      gsap.set(stage2Words, { opacity: 0, y: 22, filter: 'blur(5px)' })

      gsap.set(stage3Layer, { autoAlpha: 0, zIndex: 1 })
      gsap.set(stage3Words, { opacity: 0, y: 22, filter: 'blur(5px)' })

      gsap.set(stage4Layer, { autoAlpha: 0, zIndex: 1 })
      gsap.set(stage4Words, { opacity: 0, y: 26, filter: 'blur(6px)' })

      // Pinned scrub timeline with exact layer gating
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top top+=80',
          end: '+=2600',
          pin: pin,
          pinSpacing: true,
          scrub: 0.8,
          anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress
            if (p < 0.26) {
              setActiveStage(1)
            } else if (p < 0.52) {
              setActiveStage(2)
            } else if (p < 0.78) {
              setActiveStage(3)
            } else {
              setActiveStage(4)
            }
          },
        },
      })

      // =========================================================================
      // Transition 1 -> 2 (0.22 -> 0.34)
      // =========================================================================
      tl.set(stage2Layer, { autoAlpha: 1, zIndex: 10 }, 0.22)
      tl.to(stage1Words, {
        opacity: 0,
        y: -22,
        filter: 'blur(5px)',
        stagger: 0.02,
        duration: 0.10,
        ease: 'power2.inOut',
      }, 0.22)
      tl.to(stage2Words, {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        stagger: 0.025,
        duration: 0.12,
        ease: 'power2.out',
      }, 0.24)
      tl.set(stage1Layer, { autoAlpha: 0, zIndex: 1 }, 0.34)

      // =========================================================================
      // Transition 2 -> 3 (0.48 -> 0.60)
      // =========================================================================
      tl.set(stage3Layer, { autoAlpha: 1, zIndex: 10 }, 0.48)
      tl.to(stage2Words, {
        opacity: 0,
        y: -22,
        filter: 'blur(5px)',
        stagger: 0.02,
        duration: 0.10,
        ease: 'power2.inOut',
      }, 0.48)
      tl.to(stage3Words, {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        stagger: 0.02,
        duration: 0.12,
        ease: 'power2.out',
      }, 0.50)
      tl.set(stage2Layer, { autoAlpha: 0, zIndex: 1 }, 0.60)

      // =========================================================================
      // Transition 3 -> 4 (0.74 -> 0.88)
      // =========================================================================
      tl.set(stage4Layer, { autoAlpha: 1, zIndex: 10 }, 0.74)
      tl.to(stage3Words, {
        opacity: 0,
        y: -22,
        filter: 'blur(5px)',
        stagger: 0.02,
        duration: 0.10,
        ease: 'power2.inOut',
      }, 0.74)
      tl.to(stage4Words, {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        stagger: 0.025,
        duration: 0.14,
        ease: 'power2.out',
      }, 0.76)
      tl.set(stage3Layer, { autoAlpha: 0, zIndex: 1 }, 0.88)

      // Stage 4 remains visible at 100% opacity through 1.00 until release
    }, container)

    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={containerRef}
      className="relative z-10 w-full my-8 sm:my-14 lg:my-16 select-none"
    >
      {/* Pinned Stage Canvas */}
      <div
        ref={pinRef}
        className="w-full min-h-[500px] sm:min-h-[560px] lg:min-h-[600px] flex flex-col justify-between py-6 sm:py-8"
      >
        {/* 1. HEADER BAR: Unchanged STUDIO MANIFESTO on left, CHAPTER counter on right */}
        <div className="flex items-center justify-between pb-4 sm:pb-5 border-b border-white/[0.08]">
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-[1px] bg-[#FF641A] inline-block" />
            <span className="font-mono text-[#FF641A] text-[11px] sm:text-[12px] font-semibold tracking-[0.24em] uppercase">
              STUDIO MANIFESTO
            </span>
            <span className="text-white/20 hidden xs:inline">//</span>
            <span className="font-mono text-[#8E8982] text-[11px] sm:text-[12px] tracking-wider uppercase hidden xs:inline">
              IDEAS &middot; EXPERIENCES &middot; IMPACT
            </span>
          </div>

          {/* Chapter 0X / 04 Index Badge */}
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] sm:text-[12px] text-white/40 tracking-widest uppercase">
              CHAPTER
            </span>
            <span className="font-mono text-[12px] sm:text-[13px] font-bold text-[#FF641A] tracking-wider px-2.5 py-0.5 rounded-full bg-white/[0.03] border border-white/[0.08]">
              0{activeStage} / 04
            </span>
          </div>
        </div>

        {/* 2. CENTRAL EDITORIAL COMPOSITION (Centered Horizontally & Vertically) */}
        <div className="flex-1 flex flex-col items-center justify-center text-center my-auto py-8 sm:py-12">
          
          {/* Centered Active Chapter Label & Accent Indicator */}
          <div className="flex flex-col items-center gap-2 mb-6 sm:mb-8 font-mono text-[11px] sm:text-[12px] font-semibold text-[#FF641A] tracking-[0.24em] uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF641A]" />
            <span>{stageMeta[activeStage - 1].tag}</span>
          </div>

          {/* Centered Main Headline Area (Controlled max-width, intentional line breaks) */}
          <div className="relative w-full max-w-[960px] min-h-[220px] sm:min-h-[260px] lg:min-h-[280px] flex items-center justify-center overflow-hidden">
            
            {/* Chapter 01: Ideas are everywhere. */}
            <div className="stage-layer-1 absolute inset-0 flex flex-col items-center justify-center text-center">
              <h2 className="font-anton text-[clamp(2.4rem,5.6vw,4.6rem)] leading-[0.96] uppercase tracking-tight text-[#F3F0EB]">
                <span className="block mb-1 sm:mb-2">
                  <span className="stage-1-word inline-block mr-[0.24em]">Ideas</span>
                  <span className="stage-1-word inline-block">are</span>
                </span>
                <span className="block">
                  <span className="stage-1-word inline-block text-[#FF641A]">everywhere.</span>
                </span>
              </h2>
            </div>

            {/* Chapter 02: But impact? That's rare. */}
            <div className="stage-layer-2 absolute inset-0 flex flex-col items-center justify-center text-center">
              <h2 className="font-anton text-[clamp(2.4rem,5.6vw,4.6rem)] leading-[0.96] uppercase tracking-tight text-[#F3F0EB]">
                <span className="block mb-1 sm:mb-2">
                  <span className="stage-2-word inline-block mr-[0.24em]">But</span>
                  <span className="stage-2-word inline-block text-[#FF641A]">impact?</span>
                </span>
                <span className="block">
                  <span className="stage-2-word inline-block mr-[0.24em]">That's</span>
                  <span className="stage-2-word inline-block">rare.</span>
                </span>
              </h2>
            </div>

            {/* Chapter 03: We turn ideas into experiences. Experiences into growth. */}
            <div className="stage-layer-3 absolute inset-0 flex flex-col items-center justify-center text-center">
              <h2 className="font-anton text-[clamp(2.1rem,4.8vw,4.2rem)] leading-[0.98] uppercase tracking-tight text-[#F3F0EB]">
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

            {/* Chapter 04: And growth into something that lasts. (Climax) */}
            <div className="stage-layer-4 absolute inset-0 flex flex-col items-center justify-center text-center">
              <h2 className="font-anton text-[clamp(2.6rem,6.2vw,5.2rem)] leading-[0.94] uppercase tracking-tight text-[#F3F0EB]">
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

        </div>

        {/* 3. CLEAN BOTTOM NAVIGATION STRIP (No progress bar underneath) */}
        <div className="pt-4 sm:pt-5 border-t border-white/[0.08]">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px]">
            {/* Scroll hint */}
            <div className="flex items-center gap-2.5 text-[#8E8982]">
              <span className="w-1 h-3 bg-[#FF641A]/80 animate-pulse" />
              <span className="tracking-widest uppercase">
                SCROLL TO ADVANCE NARRATIVE
              </span>
            </div>

            {/* Segmented chapter bars */}
            <div className="flex items-center gap-3 text-white/50">
              {stageMeta.map((st) => (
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
            <div className="hidden sm:inline-block font-mono text-[11px] text-[#FF641A] uppercase tracking-wider">
              {stageMeta[activeStage - 1].tag}
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
