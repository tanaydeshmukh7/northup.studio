import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import CompassCanvas from './CompassCanvas'
import { ArrowUpRight } from 'lucide-react'

export default function Hero({ onOpenContact, onOpenAudit }) {
  const shouldReduceMotion = useReducedMotion()

  // Refined ease curve for high-end studio reveal
  const easeCurve = [0.16, 1, 0.3, 1]

  return (
    <section id="hero" className="w-full flex justify-center items-start px-2 sm:px-4 lg:px-6 xl:px-8 2xl:px-12 pt-2 sm:pt-4 pb-4 sm:pb-6 select-none min-h-[100svh] min-h-[100dvh] lg:min-h-0">
      
      {/* 
        Hero Frame Container — Fluid & Proportional across 1280px to 2560px
      */}
      <div className="relative w-full max-w-[1720px] 2xl:max-w-[1820px] min-h-[calc(100svh-16px)] min-h-[calc(100dvh-16px)] lg:min-h-0 lg:h-[740px] xl:h-[790px] 2xl:h-[850px] lg:max-h-[90vh] rounded-[20px] sm:rounded-[28px] overflow-hidden border border-white/15 shadow-[0_16px_50px_rgba(0,0,0,0.85)] flex flex-col justify-between">
        
        {/* Background Layer: Dramatic Cinematic Crimson-to-Golden Gradient */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          {/* Base Layered CSS Gradients for rich saturation */}
          <div 
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(circle at 74% 58%, #ff4d00 0%, #d41600 30%, #760900 58%, #140503 85%, #080302 100%)'
            }}
          />

          {/* Exact Figma Background Gradient Asset */}
          <img 
            src="/assets/hero-bg-figma.png" 
            alt="" 
            aria-hidden="true"
            fetchPriority="high"
            className="w-full h-full object-cover mix-blend-screen opacity-95 scale-105"
          />

          {/* Soft dark vignette on the far left to keep text contrast razor sharp */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/35 to-transparent w-full lg:w-1/2" />
          <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-black/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/50 to-transparent" />
        </div>

        {/* Studio Signature: EST. 2026 (Upper corner editorial marker with animated letter-spacing) */}
        <motion.div 
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -8, letterSpacing: '0.36em' }}
          animate={{ opacity: 1, y: 0, letterSpacing: '0.24em' }}
          transition={{ duration: 0.5, delay: 0.0, ease: easeCurve }}
          className="absolute top-[68px] sm:top-[86px] lg:top-[96px] xl:top-[104px] left-5 sm:left-8 lg:left-12 xl:left-16 z-30 pointer-events-none select-none flex items-center gap-2 text-white/55 font-mono text-[10px] sm:text-[11px] tracking-[0.24em] uppercase"
        >
          <span className="w-1 h-1 rounded-full bg-[#FF4D0A]" />
          <span>EST. 2026</span>
        </motion.div>

        {/* 1. Top Spacer matching fixed viewport navbar height & padding */}
        <div className="relative z-10 w-full h-[60px] sm:h-[84px] xl:h-[92px] pointer-events-none select-none" aria-hidden="true" />

        {/* 2. Main Hero Body */}
        <div className="relative z-20 w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 flex-1 flex flex-col items-center lg:items-start justify-center pt-2 sm:pt-4 lg:pt-0 lg:my-auto">
          
          {/* Hero Content Area: Editorial hierarchy (Mobile: center; Desktop: left column) */}
          <div className="w-full lg:w-[48%] xl:w-[46%] 2xl:w-[44%] max-w-[560px] xl:max-w-[640px] 2xl:max-w-[700px] flex flex-col items-center lg:items-start text-center lg:text-left z-20 flex-shrink-0 mx-auto lg:mx-0">
            
            {/* Eyebrow: BRANDING × WEB × AI with Animated Tracking & Opacity */}
            <motion.div 
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 8, letterSpacing: '0.34em' }}
              animate={{ opacity: 1, y: 0, letterSpacing: '0.22em' }}
              transition={{ duration: 0.5, delay: 0.05, ease: easeCurve }}
              className="w-full text-[#FF8738] font-mono text-[11px] sm:text-[12px] lg:text-[13px] xl:text-[14px] font-medium tracking-[0.2em] sm:tracking-[0.22em] uppercase mb-2 sm:mb-2.5 select-none text-center lg:text-left"
            >
              BRANDING × WEB × AI
            </motion.div>

            {/* Main Headline: Lost online? / We'll point you north. (Cinematic Staggered Mask Reveal) */}
            <h1 className="font-jaro text-[clamp(32px,8vw,48px)] sm:text-[54px] md:text-[60px] lg:text-[66px] xl:text-[76px] 2xl:text-[84px] leading-[0.96] sm:leading-[0.92] text-white tracking-normal mb-3.5 sm:mb-4 select-none drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)] w-full text-center lg:text-left">
              <span className="sr-only">Lost online? We'll point you north. — Creative-Tech Studio in Pune, India helping businesses build sharper brands, better websites, and smarter systems.</span>
              
              {/* Line 1: Lost online? (Clipping mask + word stagger) */}
              <span className="block overflow-hidden" aria-hidden="true">
                <span className="inline-flex flex-wrap justify-center lg:justify-start gap-x-[0.28em]">
                  <motion.span 
                    initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: '95%' }}
                    animate={{ opacity: 1, y: '0%' }}
                    transition={{ duration: 0.5, delay: 0.08, ease: easeCurve }}
                    className="inline-block whitespace-nowrap text-white/95"
                  >
                    Lost
                  </motion.span>
                  <motion.span 
                    initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: '95%' }}
                    animate={{ opacity: 1, y: '0%' }}
                    transition={{ duration: 0.5, delay: 0.12, ease: easeCurve }}
                    className="inline-block whitespace-nowrap text-white/95"
                  >
                    online?
                  </motion.span>
                </span>
              </span>

              {/* Line 2: We'll point you north. (Clipping mask + word stagger + horizontal mask reveal on "north.") */}
              <span className="block overflow-hidden pt-0.5 sm:pt-1" aria-hidden="true">
                <span className="inline-flex flex-wrap justify-center lg:justify-start items-baseline gap-x-[0.28em]">
                  <motion.span 
                    initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: '95%' }}
                    animate={{ opacity: 1, y: '0%' }}
                    transition={{ duration: 0.5, delay: 0.16, ease: easeCurve }}
                    className="inline-block whitespace-nowrap text-white"
                  >
                    We'll
                  </motion.span>
                  <motion.span 
                    initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: '95%' }}
                    animate={{ opacity: 1, y: '0%' }}
                    transition={{ duration: 0.5, delay: 0.20, ease: easeCurve }}
                    className="inline-block whitespace-nowrap text-white"
                  >
                    point
                  </motion.span>
                  <motion.span 
                    initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: '95%' }}
                    animate={{ opacity: 1, y: '0%' }}
                    transition={{ duration: 0.5, delay: 0.24, ease: easeCurve }}
                    className="inline-block whitespace-nowrap text-white"
                  >
                    you
                  </motion.span>
                  {/* Selected word "north." introduced with a horizontal mask reveal + subtle pulse glow */}
                  <span className="relative inline-block overflow-hidden align-baseline">
                    <motion.span 
                      initial={shouldReduceMotion ? { opacity: 1, clipPath: 'inset(0 0% 0 0)' } : { opacity: 0, clipPath: 'inset(0 100% 0 0)', x: -6 }}
                      animate={{ opacity: 1, clipPath: 'inset(0 0% 0 0)', x: 0 }}
                      transition={{ duration: 0.55, delay: 0.28, ease: easeCurve }}
                      className="inline-block whitespace-nowrap text-[#FF4D0A] text-transparent bg-clip-text bg-gradient-to-r from-[#FF4D0A] via-[#FF7C00] to-[#FF9E2C] drop-shadow-[0_0_26px_rgba(255,77,10,0.5)]"
                    >
                      north.
                    </motion.span>
                  </span>
                </span>
              </span>
            </h1>

            {/* Supporting Description with Delayed Smooth Entrance */}
            <motion.p 
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32, ease: easeCurve }}
              className="font-mono text-[12.5px] sm:text-[14px] lg:text-[14.5px] xl:text-[15.5px] 2xl:text-[16.5px] font-normal text-white/80 max-w-[480px] xl:max-w-[540px] 2xl:max-w-[600px] leading-relaxed mb-5 sm:mb-6 xl:mb-7 text-center lg:text-left mx-auto lg:mx-0"
            >
              Northup Studio is a creative-tech studio helping businesses get a sharper brand, a better site and smarter systems.
            </motion.p>

            {/* 
              CTA Buttons:
              - Primary: Start a project (Dominant Northup orange gradient)
              - Secondary: See our work (Thin elegant outline border, transparent background)
            */}
            <motion.div 
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.36, ease: easeCurve }}
              className="flex flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 xl:gap-5 flex-wrap w-full max-w-[440px] sm:max-w-none"
            >
              {/* Primary CTA: Start a project */}
              <button 
                type="button"
                onClick={() => onOpenContact('Start a project')}
                data-cursor="hover"
                className="group inline-flex items-center justify-center gap-2 h-[42px] sm:h-[46px] xl:h-[50px] px-6 sm:px-8 xl:px-9 rounded-full bg-gradient-to-r from-[#ff4500] to-[#ff7c00] text-white font-keania text-[13px] sm:text-[14px] xl:text-[15px] tracking-wider hover:brightness-110 active:scale-95 transition-all duration-200 shadow-lg shadow-[#ff4500]/30 whitespace-nowrap cursor-pointer"
              >
                <span className="inline-block group-hover:translate-x-0.5 transition-transform duration-200">Start a project</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
              </button>

              {/* Secondary CTA: See our work */}
              <a 
                href="#work"
                data-cursor="hover"
                className="group inline-flex items-center justify-center h-[42px] sm:h-[46px] xl:h-[50px] px-6 sm:px-8 xl:px-9 rounded-full bg-transparent text-white border border-white/20 hover:border-white/55 hover:bg-white/[0.06] font-keania text-[13px] sm:text-[14px] xl:text-[15px] tracking-wider active:scale-95 transition-all duration-200 shadow-sm whitespace-nowrap cursor-pointer"
              >
                <span className="inline-block group-hover:tracking-widest transition-all duration-200">See our work</span>
              </a>
            </motion.div>

            {/* Trust Line: Built with care, shipped with clarity. */}
            <motion.div 
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.40, ease: easeCurve }}
              className="flex items-center justify-center lg:justify-start gap-2 pt-3 sm:pt-4 text-white/55 font-mono text-[11px] sm:text-[12px] xl:text-[13px] tracking-wide select-none"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D0A]/70 animate-pulse" />
              <span>Built with care, shipped with clarity.</span>
            </motion.div>

          </div>

        </div>

        {/* 
          Single Brand Compass:
          - Desktop (lg+): Anchored to bottom right of hero container, touching the bottom edge (bottom: 0)
          - Mobile (<lg): Centered in lower portion of hero, dramatic scale, extending to bottom edge
        */}
        <motion.div 
          initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: easeCurve }}
          className="pointer-events-none select-none z-10
            relative w-[100%] max-w-[420px] aspect-[1024/776] mx-auto mt-auto -mb-2 sm:-mb-6
            lg:mt-0 lg:mb-0 lg:w-[54%] xl:w-[54%] 2xl:w-[52%] lg:h-[685px] xl:h-[750px] 2xl:h-[820px] lg:aspect-auto lg:max-w-[960px] 2xl:max-w-[1100px]
            lg:absolute lg:right-0 lg:bottom-0
            flex items-end justify-center lg:justify-end overflow-hidden"
        >
          <CompassCanvas />
        </motion.div>

        {/* Location Marker: PUNE, INDIA (Lower corner editorial marker) */}
        <motion.div 
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.42, ease: easeCurve }}
          className="absolute bottom-3.5 sm:bottom-5 lg:bottom-6 xl:bottom-8 left-5 sm:left-8 lg:left-12 xl:left-16 z-30 pointer-events-none select-none flex items-center gap-1.5 sm:gap-2 text-white/55 font-mono text-[10px] sm:text-[11px] tracking-[0.22em] uppercase"
        >
          <span className="text-[#FF4D0A] font-bold">↗</span>
          <span>PUNE, INDIA</span>
          <span className="hidden xl:inline text-white/30 text-[9px] font-mono tracking-normal ml-1">[ 18.5204° N, 73.8567° E ]</span>
        </motion.div>

        {/* Bottom edge padding */}
        <div className="relative z-10 w-full pb-2" />

      </div>
    </section>
  )
}
