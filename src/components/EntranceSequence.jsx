import React, { useState, useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

export default function EntranceSequence({ onComplete }) {
  const [stage, setStage] = useState('active') // 'active' | 'exiting' | 'complete'
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    // If reduced motion is requested, complete immediately without animation
    if (shouldReduceMotion) {
      setStage('complete')
      onComplete && onComplete()
      return
    }

    // Stage 1: Brand reveal active (0ms - 850ms)
    const exitTimer = setTimeout(() => {
      setStage('exiting')
    }, 850)

    // Stage 2: Curtain exit transition finishes, cleanly unmounts from DOM (1300ms)
    const completeTimer = setTimeout(() => {
      setStage('complete')
      onComplete && onComplete()
    }, 1300)

    return () => {
      clearTimeout(exitTimer)
      clearTimeout(completeTimer)
    }
  }, [shouldReduceMotion, onComplete])

  if (typeof window === 'undefined' || stage === 'complete') return null

  const isExiting = stage === 'exiting'

  return (
    <motion.div
      key="northup-entrance-overlay"
      data-testid="entrance-overlay"
      aria-label="Northup Studio Entrance Reveal"
      initial={{ opacity: 1 }}
      animate={isExiting ? { opacity: 0, y: -12 } : { opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed inset-0 z-[9999] bg-[#080808] flex flex-col items-center justify-center select-none ${
        isExiting ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
      aria-hidden="true"
    >
      {/* Subtle warm center radial ambiance */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-gradient-radial from-[#FF5500]/[0.08] via-transparent to-transparent blur-[90px] pointer-events-none" 
      />

      <div className="relative z-10 flex flex-col items-center text-center px-6">
        
        {/* Northup Compass Emblem Monogram */}
        <motion.div
          initial={{ scale: 0.88, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="w-12 h-12 rounded-full border border-white/[0.12] bg-white/[0.03] flex items-center justify-center mb-5 shadow-[0_0_24px_rgba(255,85,0,0.15)]"
        >
          {/* Compass Needle Glyph */}
          <div className="relative w-5 h-5 flex items-center justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF5500] animate-pulse" />
            <span className="absolute top-0 w-0.5 h-2 bg-gradient-to-t from-[#FF5500] to-transparent" />
            <span className="absolute bottom-0 w-0.5 h-2 bg-gradient-to-b from-white/40 to-transparent" />
          </div>
        </motion.div>

        {/* Studio Brand Name */}
        <motion.div
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-hammer text-[22px] sm:text-[26px] tracking-[0.2em] uppercase text-[#F5F1ED] mb-2"
        >
          NORTHUP STUDIO
        </motion.div>

        {/* Restrained Thin Orange Accent Line */}
        <div className="w-[160px] h-[2px] bg-white/[0.08] rounded-full overflow-hidden my-3">
          <motion.div
            initial={{ scaleX: 0, originX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full bg-gradient-to-r from-[#FF5500] via-[#FF8738] to-[#FF5500]"
          />
        </div>

        {/* Studio Signature Metadata */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.25 }}
          className="font-mono text-[10px] tracking-[0.26em] text-white/40 uppercase"
        >
          CREATIVE-TECH &times; PUNE
        </motion.div>

      </div>
    </motion.div>
  )
}
