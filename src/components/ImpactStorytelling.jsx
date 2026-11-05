import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import FluxLines from './FluxLines'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function ImpactStorytelling() {
  const containerRef = useRef(null)
  const pinRef = useRef(null)
  const pressureRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined') return

    // Respect prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const container = containerRef.current
    const pin = pinRef.current
    const pressureEl = pressureRef.current
    if (!container || !pin) return

    // Detect touch / non-hover devices
    const isTouch = 
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0 ||
      window.matchMedia('(hover: none)').matches

    // GSAP Context guarantees 100% clean teardown on unmount / re-render
    const ctx = gsap.context(() => {
      // Layer Containers (for absolute layer isolation)
      const stage1Layer = pin.querySelector('.stage-layer-1')
      const stage2Layer = pin.querySelector('.stage-layer-2')
      const stage3Layer = pin.querySelector('.stage-layer-3')
      const stage4Layer = pin.querySelector('.stage-layer-4')

      // Words divided into base (warm off-white) and accent (Northup orange) for delayed reveal
      const s1Base = pin.querySelectorAll('.s1-base')
      const s1Accent = pin.querySelectorAll('.s1-accent')

      const s2Base = pin.querySelectorAll('.s2-base')
      const s2Accent = pin.querySelectorAll('.s2-accent')
      const s2Trail = pin.querySelectorAll('.s2-trail')

      const s3Base1 = pin.querySelectorAll('.s3-base-1')
      const s3Accent1 = pin.querySelectorAll('.s3-accent-1')
      const s3Base2 = pin.querySelectorAll('.s3-base-2')
      const s3Accent2 = pin.querySelectorAll('.s3-accent-2')

      const s4Base = pin.querySelectorAll('.s4-base')
      const s4Accent = pin.querySelectorAll('.s4-accent')

      // Initial visual states:
      // Stage 1 starts 100% crisp and readable immediately on arrival
      gsap.set(stage1Layer, { autoAlpha: 1, zIndex: 10 })
      gsap.set([s1Base, s1Accent], { opacity: 1, y: 0, filter: 'blur(0px)' })

      // Stages 2-4: Completely invisible and hidden from render tree
      gsap.set(stage2Layer, { autoAlpha: 0, zIndex: 1 })
      gsap.set([s2Base, s2Accent, s2Trail], { opacity: 0, y: 26, filter: 'blur(10px)' })

      gsap.set(stage3Layer, { autoAlpha: 0, zIndex: 1 })
      gsap.set([s3Base1, s3Accent1, s3Base2, s3Accent2], { opacity: 0, y: 26, filter: 'blur(10px)' })

      gsap.set(stage4Layer, { autoAlpha: 0, zIndex: 1 })
      gsap.set([s4Base, s4Accent], { opacity: 0, y: 32, filter: 'blur(12px)' })

      // Pinned GSAP ScrollTrigger Scrub Timeline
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
      // Chapter 1 -> 2 Transition (0.15 -> 0.24)
      // Strictly sequential: Chapter 1 fully disappears BEFORE Chapter 2 appears.
      // Zero text overlap or layer bleeding at any scroll progress.
      // =========================================================================
      // Chapter 1 Blur & Fade Out upward
      tl.to([s1Base, s1Accent], {
        opacity: 0,
        y: -26,
        filter: 'blur(8px)',
        stagger: 0.01,
        duration: 0.07,
        ease: 'power2.in',
      }, 0.15)

      // Fully hide Chapter 1 from render tree before Chapter 2 begins
      tl.set(stage1Layer, { autoAlpha: 0, zIndex: 1 }, 0.22)

      // Enable Chapter 2 Layer cleanly
      tl.set(stage2Layer, { autoAlpha: 1, zIndex: 10 }, 0.24)

      // Chapter 2 BlurText / SplitText Reveal:
      // 1. Lead word ("But") enters blur-to-sharp
      tl.to(s2Base, {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.08,
        ease: 'power2.out',
      }, 0.24)

      // 2. Orange accent ("impact?") reveals with purposeful delay
      tl.to(s2Accent, {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.09,
        ease: 'power2.out',
      }, 0.26)

      // 3. Trail words ("That's rare.") resolve smoothly
      tl.to(s2Trail, {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        stagger: 0.015,
        duration: 0.08,
        ease: 'power2.out',
      }, 0.28)

      // =========================================================================
      // Chapter 2 -> 3 Transition (0.44 -> 0.52)
      // Strictly sequential: Chapter 2 fully disappears BEFORE Chapter 3 appears.
      // =========================================================================
      // Chapter 2 Blur & Fade Out upward
      tl.to([s2Base, s2Accent, s2Trail], {
        opacity: 0,
        y: -26,
        filter: 'blur(8px)',
        stagger: 0.01,
        duration: 0.06,
        ease: 'power2.in',
      }, 0.44)

      // Fully hide Chapter 2 from render tree before Chapter 3 begins
      tl.set(stage2Layer, { autoAlpha: 0, zIndex: 1 }, 0.50)

      // Enable Chapter 3 Layer cleanly
      tl.set(stage3Layer, { autoAlpha: 1, zIndex: 10 }, 0.52)

      // Chapter 3 BlurText Reveal:
      // Line 1: "We turn ideas into"
      tl.to(s3Base1, {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        stagger: 0.015,
        duration: 0.08,
        ease: 'power2.out',
      }, 0.52)

      // Line 1 Accent: "experiences." (delayed reveal)
      tl.to(s3Accent1, {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.09,
        ease: 'power2.out',
      }, 0.55)

      // Line 2: "Experiences into"
      tl.to(s3Base2, {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        stagger: 0.015,
        duration: 0.08,
        ease: 'power2.out',
      }, 0.57)

      // Line 2 Accent: "growth." (delayed reveal)
      tl.to(s3Accent2, {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.09,
        ease: 'power2.out',
      }, 0.60)

      // =========================================================================
      // Chapter 3 -> 4 Transition (0.72 -> 0.80)
      // Strictly sequential: Chapter 3 fully disappears BEFORE Chapter 4 appears.
      // =========================================================================
      // Chapter 3 Blur & Fade Out upward
      tl.to([s3Base1, s3Accent1, s3Base2, s3Accent2], {
        opacity: 0,
        y: -26,
        filter: 'blur(8px)',
        stagger: 0.01,
        duration: 0.06,
        ease: 'power2.in',
      }, 0.72)

      // Fully hide Chapter 3 from render tree before Chapter 4 begins
      tl.set(stage3Layer, { autoAlpha: 0, zIndex: 1 }, 0.78)

      // Enable Chapter 4 Layer cleanly
      tl.set(stage4Layer, { autoAlpha: 1, zIndex: 10 }, 0.80)

      // Chapter 4 Climax BlurText Reveal:
      // "And growth into something"
      tl.to(s4Base, {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        stagger: 0.018,
        duration: 0.09,
        ease: 'power2.out',
      }, 0.80)

      // Climax Orange Accent: "that lasts." (delayed reveal with visual punch)
      tl.to(s4Accent, {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        stagger: 0.02,
        duration: 0.11,
        ease: 'power2.out',
      }, 0.83)

      // Chapter 4 remains locked and visible with commanding presence through 1.00 until unpinning
    }, container)

    // =========================================================================
    // Desktop Micro-Interaction: React Bits TextPressure Proximity Response
    // Damped, organic cursor tracking strictly on non-touch devices
    // =========================================================================
    if (!isTouch && pressureEl) {
      let isOver = false

      const handleMouseMove = (e) => {
        const rect = pin.getBoundingClientRect()
        // Only react when section is active in viewport
        if (rect.bottom < 0 || rect.top > window.innerHeight) return

        const cx = rect.left + rect.width / 2
        const cy = rect.top + rect.height / 2
        // Normalized offset from center: -1.0 to 1.0
        const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / (rect.width / 2)))
        const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / (rect.height / 2)))

        // Almost imperceptible displacement (max 5px translation, 1.0deg 3D tilt)
        gsap.to(pressureEl, {
          x: nx * 5,
          y: ny * 4,
          rotationY: nx * 1.0,
          rotationX: -ny * 1.0,
          duration: 0.8,
          ease: 'power2.out',
          transformPerspective: 1200,
          overwrite: 'auto',
        })
      }

      const handleMouseEnter = () => {
        isOver = true
      }

      const handleMouseLeave = () => {
        isOver = false
        gsap.to(pressureEl, {
          x: 0,
          y: 0,
          rotationY: 0,
          rotationX: 0,
          duration: 1.0,
          ease: 'power2.out',
          overwrite: 'auto',
        })
      }

      window.addEventListener('mousemove', handleMouseMove, { passive: true })
      pin.addEventListener('mouseenter', handleMouseEnter)
      pin.addEventListener('mouseleave', handleMouseLeave)

      return () => {
        ctx.revert()
        window.removeEventListener('mousemove', handleMouseMove)
        pin.removeEventListener('mouseenter', handleMouseEnter)
        pin.removeEventListener('mouseleave', handleMouseLeave)
      }
    }

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="manifesto"
      ref={containerRef}
      aria-label="Studio Manifesto"
      className="relative z-10 w-full select-none bg-[#080808] overflow-hidden"
      style={{ backgroundColor: '#080808' }}
    >
      {/* Pinned Stage Canvas: Full viewport height, pure negative space, zero chrome */}
      <div
        ref={pinRef}
        className="relative w-full h-screen min-h-[100svh] flex items-center justify-center px-4 sm:px-8 lg:px-12 overflow-hidden bg-[#080808] [isolation:isolate]"
        style={{ backgroundColor: '#080808' }}
      >
        {/* Layer 2: Animated Flux Lines background (Official React Bits component) */}
        <div
          className="absolute inset-0 w-full h-full z-0 overflow-hidden bg-transparent"
          style={{ backgroundColor: 'transparent' }}
          aria-hidden="true"
        >
          <FluxLines
            colors={['#ffffff', '#ffffff', '#ffffff']}
            glow={2}
            rimWidth={0.2}
            lineWidth={1}
            flowDirection="down"
            mouseInteraction
            clickSwirl
            transparent
            backgroundColor="#080808"
          />
        </div>

        {/*
          Layer 3: Main manifesto headline
          TextPressure Interactive Transform Wrapper (Desktop only)
          GSAP transforms this parent element for cursor proximity response
          while the word spans inside are scrubbed by ScrollTrigger
        */}
        <div
          ref={pressureRef}
          className="relative z-[2] w-full max-w-[1240px] flex items-center justify-center text-center overflow-hidden min-h-[260px] sm:min-h-[360px] lg:min-h-[420px] bg-transparent pointer-events-none"
          style={{ willChange: 'transform', backgroundColor: 'transparent' }}
        >
          {/* Chapter 01: Ideas are everywhere. */}
          <div className="stage-layer-1 absolute inset-0 flex flex-col items-center justify-center text-center bg-transparent">
            <h2 className="font-anton pointer-events-auto text-[clamp(3.2rem,8.4vw,7.6rem)] leading-[0.90] uppercase tracking-tight text-[#F3F0EB]">
              <span className="block mb-1 sm:mb-2">
                <span className="s1-base inline-block mr-[0.24em]">Ideas</span>
                <span className="s1-base inline-block">are</span>
              </span>
              <span className="block">
                <span className="s1-accent inline-block text-[#FF5A1F]">everywhere.</span>
              </span>
            </h2>
          </div>

          {/* Chapter 02: But impact? That's rare. */}
          <div className="stage-layer-2 absolute inset-0 flex flex-col items-center justify-center text-center bg-transparent">
            <h2 className="font-anton pointer-events-auto text-[clamp(3.2rem,8.4vw,7.6rem)] leading-[0.90] uppercase tracking-tight text-[#F3F0EB]">
              <span className="block mb-1 sm:mb-2">
                <span className="s2-base inline-block mr-[0.24em]">But</span>
                <span className="s2-accent inline-block text-[#FF5A1F]">impact?</span>
              </span>
              <span className="block">
                <span className="s2-trail inline-block mr-[0.24em]">That's</span>
                <span className="s2-trail inline-block">rare.</span>
              </span>
            </h2>
          </div>

          {/* Chapter 03: We turn ideas into experiences. Experiences into growth. */}
          <div className="stage-layer-3 absolute inset-0 flex flex-col items-center justify-center text-center bg-transparent">
            <h2 className="font-anton pointer-events-auto text-[clamp(2.5rem,6.0vw,5.6rem)] leading-[0.94] uppercase tracking-tight text-[#F3F0EB]">
              <span className="block mb-2 sm:mb-3">
                <span className="s3-base-1 inline-block mr-[0.22em]">We</span>
                <span className="s3-base-1 inline-block mr-[0.22em]">turn</span>
                <span className="s3-base-1 inline-block mr-[0.22em]">ideas</span>
                <span className="s3-base-1 inline-block mr-[0.22em]">into</span>
                <span className="s3-accent-1 inline-block text-[#FF5A1F]">experiences.</span>
              </span>
              <span className="block">
                <span className="s3-base-2 inline-block mr-[0.22em]">Experiences</span>
                <span className="s3-base-2 inline-block mr-[0.22em]">into</span>
                <span className="s3-accent-2 inline-block text-[#FF5A1F]">growth.</span>
              </span>
            </h2>
          </div>

          {/* Chapter 04: And growth into something that lasts. (Climax) */}
          <div className="stage-layer-4 absolute inset-0 flex flex-col items-center justify-center text-center bg-transparent">
            <h2 className="font-anton pointer-events-auto text-[clamp(3.5rem,9.0vw,8.4rem)] leading-[0.88] uppercase tracking-tight text-[#F3F0EB]">
              <span className="block mb-1 sm:mb-2">
                <span className="s4-base inline-block mr-[0.22em]">And</span>
                <span className="s4-base inline-block mr-[0.22em]">growth</span>
                <span className="s4-base inline-block mr-[0.22em]">into</span>
                <span className="s4-base inline-block mr-[0.22em]">something</span>
              </span>
              <span className="block">
                <span className="s4-accent inline-block mr-[0.22em] text-[#FF5A1F]">that</span>
                <span className="s4-accent inline-block text-[#FF5A1F]">lasts.</span>
              </span>
            </h2>
          </div>

        </div>

      </div>
    </section>
  )
}
