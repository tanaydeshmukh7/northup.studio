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
          {/* Calm, Grounded Editorial Gradient Background */}
          <div 
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(circle at 74% 58%, #9a2f0c 0%, #5c1608 28%, #260906 55%, #110605 80%, #090605 100%)'
            }}
          />

          {/* Subtle Background Texture Asset (dialed back for calm, high-end warmth) */}
          <img 
            src="/assets/hero-bg-figma.png" 
            alt="" 
            aria-hidden="true"
            fetchPriority="high"
            className="w-full h-full object-cover mix-blend-screen opacity-40 scale-105"
          />

          {/* Soft dark editorial vignette to ground the scene and sharpen text contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#090605]/90 via-[#090605]/50 to-transparent w-full lg:w-3/5" />
          <div className="absolute top-0 left-0 right-0 h-28 bg-gradient-to-b from-[#090605]/65 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[#090605]/65 to-transparent" />
        </div>

        {/* 1. Top Spacer matching fixed viewport navbar height & padding */}
        <div className="relative z-10 w-full h-[60px] sm:h-[84px] xl:h-[92px] pointer-events-none select-none" aria-hidden="true" />

        {/* 2. Main Hero Body */}
        <div className="relative z-20 w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 flex-1 flex flex-col items-center lg:items-start justify-center pt-2 sm:pt-4 lg:pt-0 lg:my-auto">
          
          {/* Hero Content Area: Editorial hierarchy (Mobile: center; Desktop: left column) */}
          <div className="w-full lg:w-[48%] xl:w-[46%] 2xl:w-[44%] max-w-[560px] xl:max-w-[640px] 2xl:max-w-[700px] flex flex-col items-center lg:items-start text-center lg:text-left z-20 flex-shrink-0 mx-auto lg:mx-0">

            {/* Main Headline: Lost online? / We'll point you north. (Single monochrome editorial color) */}
            <h1 className="font-jaro text-[clamp(34px,8.5vw,50px)] sm:text-[56px] md:text-[62px] lg:text-[68px] xl:text-[78px] 2xl:text-[86px] leading-[0.95] sm:leading-[0.91] text-[#F5F1ED] tracking-normal mb-4 sm:mb-5 select-none w-full text-center lg:text-left">
              <span className="sr-only">Lost online? We'll point you north. — Creative-Tech Studio in Pune, India helping businesses build sharper brands, better websites, and smarter systems.</span>
              
              {/* Line 1: Lost online? (Clipping mask + word stagger) */}
              <span className="block overflow-hidden" aria-hidden="true">
                <span className="inline-flex flex-wrap justify-center lg:justify-start gap-x-[0.28em]">
                  <motion.span 
                    initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: '95%' }}
                    animate={{ opacity: 1, y: '0%' }}
                    transition={{ duration: 0.5, delay: 0.06, ease: easeCurve }}
                    className="inline-block whitespace-nowrap text-[#F5F1ED]"
                  >
                    Lost
                  </motion.span>
                  <motion.span 
                    initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: '95%' }}
                    animate={{ opacity: 1, y: '0%' }}
                    transition={{ duration: 0.5, delay: 0.10, ease: easeCurve }}
                    className="inline-block whitespace-nowrap text-[#F5F1ED]"
                  >
                    online?
                  </motion.span>
                </span>
              </span>

              {/* Line 2: We'll point you north. (Unified monochrome off-white) */}
              <span className="block overflow-hidden pt-0.5 sm:pt-1" aria-hidden="true">
                <span className="inline-flex flex-wrap justify-center lg:justify-start items-baseline gap-x-[0.28em]">
                  <motion.span 
                    initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: '95%' }}
                    animate={{ opacity: 1, y: '0%' }}
                    transition={{ duration: 0.5, delay: 0.14, ease: easeCurve }}
                    className="inline-block whitespace-nowrap text-[#F5F1ED]"
                  >
                    We'll
                  </motion.span>
                  <motion.span 
                    initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: '95%' }}
                    animate={{ opacity: 1, y: '0%' }}
                    transition={{ duration: 0.5, delay: 0.18, ease: easeCurve }}
                    className="inline-block whitespace-nowrap text-[#F5F1ED]"
                  >
                    point
                  </motion.span>
                  <motion.span 
                    initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: '95%' }}
                    animate={{ opacity: 1, y: '0%' }}
                    transition={{ duration: 0.5, delay: 0.22, ease: easeCurve }}
                    className="inline-block whitespace-nowrap text-[#F5F1ED]"
                  >
                    you
                  </motion.span>
                  <motion.span 
                    initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: '95%' }}
                    animate={{ opacity: 1, y: '0%' }}
                    transition={{ duration: 0.5, delay: 0.26, ease: easeCurve }}
                    className="inline-block whitespace-nowrap text-[#F5F1ED]"
                  >
                    north.
                  </motion.span>
                </span>
              </span>
            </h1>

            {/* Supporting Description with Delayed Smooth Entrance */}
            <motion.p 
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.30, ease: easeCurve }}
              className="font-mono text-[12.5px] sm:text-[14px] lg:text-[14.5px] xl:text-[15.5px] 2xl:text-[16.5px] font-normal text-white/75 max-w-[460px] xl:max-w-[520px] 2xl:max-w-[580px] leading-relaxed mb-7 sm:mb-8 xl:mb-9 text-center lg:text-left mx-auto lg:mx-0"
            >
              Northup Studio is a creative-tech studio helping businesses get a sharper brand, a better site and smarter systems.
            </motion.p>

            {/* 
              CTA Buttons:
              - Primary: Start a project (Crisp high-contrast off-white with dark text, no glow)
              - Secondary: See our work (Minimal hairline border)
            */}
            <motion.div 
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.34, ease: easeCurve }}
              className="flex flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 flex-wrap w-full max-w-[440px] sm:max-w-none"
            >
              {/* Primary CTA: Start a project */}
              <button 
                type="button"
                onClick={() => onOpenContact('Start a project')}
                data-cursor="hover"
                className="group inline-flex items-center justify-center gap-2 h-[44px] sm:h-[48px] xl:h-[52px] px-6 sm:px-8 xl:px-9 rounded-full bg-[#F5F1ED] hover:bg-white text-[#0B0908] font-keania text-[13px] sm:text-[14px] xl:text-[15px] tracking-wider active:scale-[0.98] transition-colors duration-200 whitespace-nowrap cursor-pointer"
              >
                <span>Start a project</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              {/* Secondary CTA: See our work */}
              <a 
                href="#work"
                data-cursor="hover"
                className="group inline-flex items-center justify-center h-[44px] sm:h-[48px] xl:h-[52px] px-6 sm:px-8 xl:px-9 rounded-full bg-transparent text-white/85 hover:text-white border border-white/20 hover:border-white/45 font-keania text-[13px] sm:text-[14px] xl:text-[15px] tracking-wider active:scale-[0.98] transition-colors duration-200 whitespace-nowrap cursor-pointer"
              >
                <span>See our work</span>
              </a>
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

        {/* Location Marker: PUNE, INDIA (Minimal lower corner label) */}
        <motion.div 
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.38, ease: easeCurve }}
          className="absolute bottom-4 sm:bottom-6 xl:bottom-8 left-5 sm:left-8 lg:left-12 xl:left-16 z-30 pointer-events-none select-none text-white/45 font-mono text-[10px] sm:text-[11px] tracking-[0.2em] uppercase"
        >
          PUNE, INDIA
        </motion.div>

        {/* Bottom edge padding */}
        <div className="relative z-10 w-full pb-2" />

      </div>
    </section>
  )
}
