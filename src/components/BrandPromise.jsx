import React, { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'

export default function BrandPromise() {
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: true, margin: '-100px' })
  const shouldReduceMotion = useReducedMotion()

  // Refined cubic-bezier easing for smooth editorial reveal
  const easeCurve = [0.16, 1, 0.3, 1]

  return (
    <section 
      id="promise" 
      ref={containerRef}
      className="relative z-10 py-24 sm:py-36 lg:py-44 px-4 sm:px-6 lg:px-10 max-w-[1400px] mx-auto select-none overflow-hidden"
      aria-label="Northup Studio Brand Promise"
    >
      {/* Background subtle warm radial depth strictly centered */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-gradient-radial from-[#FF5500]/[0.07] via-transparent to-transparent blur-[110px] pointer-events-none"
        aria-hidden="true" 
      />

      <div className="relative z-10 max-w-[1240px] mx-auto text-center flex flex-col items-center">
        
        {/* Subtle Signature Marker */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: easeCurve }}
          className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] mb-8 sm:mb-12 font-mono text-[10px] sm:text-[11px] text-[#FF8738] uppercase tracking-[0.22em]"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF5500] animate-pulse" />
          <span>STUDIO PROMISE</span>
        </motion.div>

        {/* 
          Main Statement Revealed in 3 Staggered Phrases:
          1. Clear thinking.
          2. Considered design.
          3. Built to work long after launch.
        */}
        <div className="space-y-2 sm:space-y-4 max-w-[1100px]">
          
          {/* Phrase 1: Clear thinking. */}
          <div className="overflow-hidden">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 45 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.75, delay: 0.1, ease: easeCurve }}
              className="font-hammer text-[clamp(2.5rem,6.8vw,6.4rem)] leading-[0.94] tracking-tight uppercase text-[#F5F1ED]"
            >
              Clear thinking.
            </motion.div>
          </div>

          {/* Phrase 2: Considered design. */}
          <div className="overflow-hidden">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 45 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.75, delay: 0.28, ease: easeCurve }}
              className="font-hammer text-[clamp(2.5rem,6.8vw,6.4rem)] leading-[0.94] tracking-tight uppercase text-[#BDB4AE]"
            >
              Considered design.
            </motion.div>
          </div>

          {/* Phrase 3: Built to work long after launch. */}
          <div className="overflow-hidden pt-1">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 45 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.85, delay: 0.46, ease: easeCurve }}
              className="font-hammer text-[clamp(2.5rem,6.8vw,6.4rem)] leading-[0.94] tracking-tight uppercase text-[#F5F1ED]"
            >
              <span>Built to work </span>
              <span className="text-[#FF5500] drop-shadow-[0_0_24px_rgba(255,85,0,0.35)]">
                long after launch.
              </span>
            </motion.div>
          </div>

        </div>

        {/* Elegant Centered Line Animation */}
        <motion.div
          initial={shouldReduceMotion ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
          animate={isInView ? { scaleX: 1, opacity: 1 } : {}}
          transition={{ duration: 1.0, delay: 0.65, ease: easeCurve }}
          className="w-full max-w-[360px] sm:max-w-[480px] h-px bg-gradient-to-r from-transparent via-[#FF5500]/50 to-transparent my-8 sm:my-12 origin-center"
          aria-hidden="true"
        />

        {/* Supporting Signature Details */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.8, ease: easeCurve }}
          className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 font-mono text-[11px] sm:text-[12px] text-white/45 tracking-widest uppercase"
        >
          <span>ENGINEERED FOR RESILIENCE</span>
          <span className="hidden sm:inline text-white/20">&middot;</span>
          <span className="text-[#FF8738]/80">ZERO CODE OBSOLESCENCE</span>
          <span className="hidden sm:inline text-white/20">&middot;</span>
          <span>PUNE &times; WORLDWIDE</span>
        </motion.div>

      </div>
    </section>
  )
}
