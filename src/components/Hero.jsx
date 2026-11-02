import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import CompassCanvas from './CompassCanvas'
import { ArrowUpRight } from 'lucide-react'

export default function Hero({ onOpenContact, onOpenAudit }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="hero" className="w-full flex justify-center items-start px-2 sm:px-4 xl:px-0 pt-2 xl:pt-0 pb-3 sm:pb-6 xl:pb-0 select-none min-h-[100svh] lg:min-h-0">
      
      {/* 
        Hero Frame Container:
        - Mobile (<lg): Fits the actual mobile browser viewport using 100svh (accounting for browser address bars and toolbars).
        - Desktop (lg+): Strictly locked to Figma Group 10 [1405x753, cornerRadius: 20] - ZERO vertical scroll.
      */}
      <div className="relative w-full max-w-[1405px] min-h-[calc(100svh-16px)] lg:min-h-0 lg:h-[730px] xl:h-[753px] rounded-[20px] sm:rounded-[24px] overflow-hidden border border-white/15 shadow-[0_16px_50px_rgba(0,0,0,0.85)] flex flex-col justify-between">
        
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
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/30 to-transparent w-full lg:w-1/2" />
          <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-black/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/50 to-transparent" />
        </div>

        {/* 1. Top Spacer: moves the entire text + CTA group downward by ~20-25px on mobile for optimal breathing room below navbar */}
        <div className="relative z-10 w-full h-[68px] xs:h-[74px] sm:h-[84px] lg:h-[84px] pointer-events-none select-none flex-shrink-0" aria-hidden="true" />

        {/* 
          2. Unified Hero Content Area:
          - Mobile (<lg): Uses justify-between to keep Group A (Text & CTAs) and Group B (Compass) vertically cohesive within 100svh.
            Eliminates excessive space below the compass and keeps the hero tightly composed within the visible mobile viewport.
          - Desktop (lg+): Left-aligned text column with right-anchored 3D compass (Figma Group 10 lock).
        */}
        <div className="relative z-20 w-full px-4 sm:px-8 lg:px-14 flex-1 flex flex-col items-center lg:items-start justify-between lg:justify-center py-1 sm:py-2 lg:py-0 lg:my-auto">
          
          {/* GROUP A: Text & CTA Composition (Centered on mobile, Left-column on desktop) */}
          <div className="w-full max-w-[540px] lg:w-[48%] xl:w-[45%] flex flex-col items-center lg:items-start text-center lg:text-left z-20 flex-shrink-0 mx-auto lg:mx-0">
            
            {/* LEVEL A: Monospace Eyebrow (ABOVE HEADLINE) */}
            <div className="text-white/95 font-mono text-[11px] xs:text-[12px] sm:text-[14px] lg:text-[16px] font-normal tracking-[0.2em] uppercase mb-1.5 xs:mb-2 sm:mb-2.5 text-center lg:text-left select-none">
              {'{WE ARE NORTH UP}'}
            </div>

            {/* Headline: ORCHESTRATING BRAND GROWTH */}
            <h1 className="font-jaro text-[32px] xs:text-[38px] sm:text-[50px] md:text-[60px] lg:text-[66px] xl:text-[68px] leading-[0.92] text-white tracking-wider uppercase mb-2 xs:mb-2.5 sm:mb-3 lg:mb-3.5 select-none drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
              <span className="block">ORCHESTRATING</span>
              <span className="block">BRAND GROWTH</span>
              <span className="sr-only"> — Web Design Agency &amp; Brand Identity Studio in India</span>
            </h1>

            {/* LEVEL B: Studio Descriptor (BELOW HEADLINE) */}
            <div className="text-[#FF8738] font-mono text-[10px] xs:text-[11px] sm:text-[12px] lg:text-[13px] font-medium tracking-[0.16em] uppercase mb-2.5 xs:mb-3 sm:mb-4 lg:mb-5 text-center lg:text-left max-w-[420px] lg:max-w-none leading-relaxed select-none">
              CREATIVE DESIGN &amp; DEVELOPMENT STUDIO — INDIA
            </div>

            {/* Supporting Copy */}
            <p className="font-mono text-[11px] xs:text-[12px] sm:text-[14px] lg:text-[15px] font-medium sm:font-bold text-white/85 max-w-[340px] xs:max-w-[400px] sm:max-w-[480px] leading-relaxed mb-3 xs:mb-3.5 sm:mb-5 lg:mb-6 mx-auto lg:mx-0">
              We build bold brands, high-performance websites, and{' '}
              <br className="hidden sm:inline" />
              digital experiences for ambitious businesses across India and worldwide.
            </p>

            {/* 
              CTA Buttons:
              Mobile: Balanced Centered Arrangement
                Row 1: [ VIEW PROJECTS ] [ Get an Audit ] side-by-side
                Row 2: [ START PROJECT ↗ ] centered beneath
              Desktop: Left-aligned two-row composition
            */}
            <div className="flex flex-col items-center lg:items-start gap-2 sm:gap-2.5 w-full max-w-[420px] mx-auto lg:mx-0">
              {/* Row 1: VIEW PROJECTS + Get an Audit */}
              <div className="flex items-center justify-center lg:justify-start gap-2 sm:gap-3 w-full flex-wrap xs:flex-nowrap">
                <a 
                  href="#work"
                  data-cursor="hover"
                  className="px-3.5 xs:px-5 sm:px-6 py-2 sm:py-2.5 rounded-full bg-white text-black font-keania text-[11px] xs:text-[12px] sm:text-[14px] tracking-wider hover:bg-neutral-200 transition-all duration-200 shadow-md active:scale-95 text-center whitespace-nowrap min-h-[38px] sm:min-h-[42px] flex items-center justify-center"
                >
                  VIEW PROJECTS
                </a>

                <button 
                  type="button"
                  onClick={() => (onOpenAudit ? onOpenAudit() : onOpenContact('Get an Audit'))}
                  data-cursor="hover"
                  className="px-3 xs:px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#191818]/90 text-white border border-white/20 font-keania text-[11px] xs:text-[12px] sm:text-[14px] tracking-wider hover:border-white/50 hover:bg-[#272424] transition-all duration-200 shadow-md active:scale-95 text-center whitespace-nowrap min-h-[38px] sm:min-h-[42px] flex items-center justify-center"
                >
                  Get an Audit
                </button>
              </div>

              {/* Row 2: START PROJECT ↗ placed centrally beneath */}
              <div className="flex justify-center lg:justify-start w-full">
                <button 
                  type="button"
                  onClick={() => onOpenContact('Start Project')}
                  data-cursor="hover"
                  className="group flex items-center justify-center gap-2 px-5 sm:px-6 py-2 sm:py-2.5 rounded-full bg-gradient-to-r from-[#ff4500] to-[#ff7c00] text-white font-keania text-[11px] xs:text-[12px] sm:text-[14px] tracking-wider hover:brightness-110 transition-all duration-200 shadow-lg shadow-[#ff4500]/30 active:scale-95 min-h-[38px] sm:min-h-[42px]"
                >
                  <span>START PROJECT</span>
                  <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                </button>
              </div>
            </div>

          </div>

          {/* 
            GROUP B: Single Brand 3D Compass
            - Mobile (<lg): Positioned directly beneath the CTA group with intentional spacing (mt-2 xs:mt-3).
              Proportions preserved (aspect-[1024/776]). Overflow-hidden removed so no rectangular borders appear.
              Balanced bottom breathing room (mb-2 sm:mb-3) eliminates excessive orange space.
            - Desktop (lg+): Anchored to bottom right of hero container (bottom: 0), strictly locked to Figma Group 10.
          */}
          <div 
            className="pointer-events-none select-none z-10
              relative w-full max-w-[320px] xs:max-w-[360px] sm:max-w-[420px] aspect-[1024/776] mx-auto
              mt-2 xs:mt-3 sm:mt-4 mb-2 sm:mb-3
              lg:mt-0 lg:mb-0 lg:w-[58%] lg:h-[685px] lg:aspect-auto lg:max-w-none
              lg:absolute lg:right-0 lg:bottom-0
              xl:left-[562px] xl:right-auto xl:bottom-0 xl:w-[834px] xl:h-[685px]
              flex items-center justify-center flex-shrink-0"
          >
            <CompassCanvas />
          </div>

        </div>

        {/* Bottom edge padding (Desktop only) */}
        <div className="relative z-10 w-full pb-2 hidden lg:block" />

      </div>

    </section>
  )
}
