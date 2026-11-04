import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function ImpactStorytelling() {
  const containerRef = useRef(null)
  const pinRef = useRef(null)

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
      gsap.set(stage2Words, { opacity: 0, y: 30, filter: 'blur(8px)' })

      gsap.set(stage3Layer, { autoAlpha: 0, zIndex: 1 })
      gsap.set(stage3Words, { opacity: 0, y: 30, filter: 'blur(8px)' })

      gsap.set(stage4Layer, { autoAlpha: 0, zIndex: 1 })
      gsap.set(stage4Words, { opacity: 0, y: 36, filter: 'blur(10px)' })

      // Pinned scrub timeline with exact layer gating
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: '+=2600',
          pin: pin,
          pinSpacing: true,
          scrub: 0.8,
          anticipatePin: 1,
        },
      })

      // =========================================================================
      // Transition 1 -> 2 (0.20 -> 0.34)
      // =========================================================================
      tl.set(stage2Layer, { autoAlpha: 1, zIndex: 10 }, 0.20)
      tl.to(stage1Words, {
        opacity: 0,
        y: -30,
        filter: 'blur(8px)',
        stagger: 0.02,
        duration: 0.11,
        ease: 'power2.inOut',
      }, 0.20)
      tl.to(stage2Words, {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        stagger: 0.025,
        duration: 0.13,
        ease: 'power2.out',
      }, 0.23)
      tl.set(stage1Layer, { autoAlpha: 0, zIndex: 1 }, 0.34)

      // =========================================================================
      // Transition 2 -> 3 (0.48 -> 0.62)
      // =========================================================================
      tl.set(stage3Layer, { autoAlpha: 1, zIndex: 10 }, 0.48)
      tl.to(stage2Words, {
        opacity: 0,
        y: -30,
        filter: 'blur(8px)',
        stagger: 0.02,
        duration: 0.11,
        ease: 'power2.inOut',
      }, 0.48)
      tl.to(stage3Words, {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        stagger: 0.02,
        duration: 0.13,
        ease: 'power2.out',
      }, 0.51)
      tl.set(stage2Layer, { autoAlpha: 0, zIndex: 1 }, 0.62)

      // =========================================================================
      // Transition 3 -> 4 (0.74 -> 0.88)
      // =========================================================================
      tl.set(stage4Layer, { autoAlpha: 1, zIndex: 10 }, 0.74)
      tl.to(stage3Words, {
        opacity: 0,
        y: -30,
        filter: 'blur(8px)',
        stagger: 0.02,
        duration: 0.11,
        ease: 'power2.inOut',
      }, 0.74)
      tl.to(stage4Words, {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        stagger: 0.025,
        duration: 0.15,
        ease: 'power2.out',
      }, 0.77)
      tl.set(stage3Layer, { autoAlpha: 0, zIndex: 1 }, 0.88)

      // Stage 4 remains visible with supreme authority through 1.00 until release
    }, container)

    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={containerRef}
      className="relative z-10 w-full select-none"
    >
      {/* Pinned Stage Canvas: Full viewport height, pure negative space, zero distractions */}
      <div
        ref={pinRef}
        className="w-full h-screen min-h-[550px] max-h-[1080px] flex items-center justify-center px-4 sm:px-8 lg:px-12"
      >
        {/* Central Pure Typography Arena */}
        <div className="relative w-full max-w-[1240px] flex items-center justify-center text-center overflow-hidden min-h-[260px] sm:min-h-[360px] lg:min-h-[420px]">
          
          {/* Chapter 01: Ideas are everywhere. */}
          <div className="stage-layer-1 absolute inset-0 flex flex-col items-center justify-center text-center">
            <h2 className="font-anton text-[clamp(3.2rem,8.4vw,7.6rem)] leading-[0.90] uppercase tracking-tight text-[#F3F0EB]">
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
            <h2 className="font-anton text-[clamp(3.2rem,8.4vw,7.6rem)] leading-[0.90] uppercase tracking-tight text-[#F3F0EB]">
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
            <h2 className="font-anton text-[clamp(2.5rem,6.0vw,5.6rem)] leading-[0.94] uppercase tracking-tight text-[#F3F0EB]">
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
            <h2 className="font-anton text-[clamp(3.5rem,9.0vw,8.4rem)] leading-[0.88] uppercase tracking-tight text-[#F3F0EB]">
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
    </div>
  )
}
