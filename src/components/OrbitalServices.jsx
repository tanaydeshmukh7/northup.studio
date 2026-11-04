import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { 
  Fingerprint, 
  PenTool, 
  Code2, 
  Target, 
  Layers, 
  Cpu, 
  ArrowUpRight, 
  CheckCircle2, 
  ChevronLeft, 
  ChevronRight, 
  Play, 
  Pause,
  Compass as CompassIcon,
  Sparkles
} from 'lucide-react'

/**
 * Six Core Disciplines per Northup Studio Specification
 */
const disciplines = [
  {
    id: "branding",
    index: "01",
    name: "Branding",
    bearing: "000° N",
    icon: Fingerprint,
    tag: "IDENTITY & VOICE",
    desc: "We build distinctive brand identities that give businesses a recognisable voice, personality and direction.",
    deliverables: [
      "Visual Identity Systems",
      "Brand Guidelines & Rules",
      "Bespoke Typography & Logos",
      "Art Direction & Asset Suites"
    ],
    timeline: "2-3 Weeks",
    slugRoute: "/services/brand-identity-design",
    specs: {
      id: "branding",
      index: "01",
      title: "Brand Identity",
      tag: "IDENTITY & VOICE",
      desc: "We build distinctive brand identities that give businesses a recognisable voice, personality and direction.",
      fullDesc: "We craft cohesive, high-impact brand identities that cut through market noise. From foundational brand strategy and narrative to bespoke typography, iconography, color systems, and comprehensive brand guidelines, we ensure every touchpoint feels distinct and unforgettable.",
      deliverables: [
        "Visual Identity Systems",
        "Logo & Iconography Suite",
        "Brand Style Guides & Rules",
        "Typography Curation"
      ],
      timeline: "2-3 Weeks",
      slugRoute: "/services/brand-identity-design",
      outcomes: "Enduring visual authority, unified brand language across digital and print touchpoints."
    }
  },
  {
    id: "design",
    index: "02",
    name: "Design",
    bearing: "060° NE",
    icon: PenTool,
    tag: "VISUAL SYSTEMS",
    desc: "From digital visuals to creative campaigns, we turn ideas into thoughtful visual experiences.",
    deliverables: [
      "Creative & Art Direction",
      "Editorial & Poster Design",
      "Marketing & Social Collateral",
      "Design Systems & Brand Graphics"
    ],
    timeline: "1-2 Weeks",
    slugRoute: null,
    specs: {
      id: "design",
      index: "02",
      title: "Design",
      tag: "VISUAL SYSTEMS",
      desc: "From digital visuals to creative campaigns, we turn ideas into thoughtful visual experiences.",
      fullDesc: "Visually arresting print and digital collaterals that bridge contemporary brutalist typography with refined studio craft. From promotional poster series and album artwork to social campaign packs and merchandise design.",
      deliverables: [
        "Poster & Cover Art",
        "Social Campaign Assets",
        "Editorial Layouts",
        "Merchandise & Print Design"
      ],
      timeline: "1-2 Weeks",
      outcomes: "Scroll-stopping visual assets, gallery-grade artwork, and print-ready production files."
    }
  },
  {
    id: "web",
    index: "03",
    name: "Web",
    bearing: "120° SE",
    icon: Code2,
    tag: "DIGITAL EXPERIENCES",
    desc: "We design and develop high-performance websites and digital experiences that turn visitors into customers.",
    deliverables: [
      "Custom React & Next.js Sites",
      "Kinetic Motion & Interactive 3D",
      "High-Conversion Landing Architecture",
      "Performance & SEO Optimization"
    ],
    timeline: "3-5 Weeks",
    slugRoute: "/services/web-design-development",
    specs: {
      id: "web",
      index: "03",
      title: "Web",
      tag: "DIGITAL EXPERIENCES",
      desc: "We design and develop high-performance websites and digital experiences that turn visitors into customers.",
      fullDesc: "Modern digital flagships engineered with React, Next.js, and Three.js. We blend cutting-edge creative interaction, smooth kinetic motion, and responsive performance with robust headless architecture to create unforgettable digital destinations.",
      deliverables: [
        "Custom React/Next.js Sites",
        "Motion & 3D Web Design",
        "Headless CMS Integration",
        "Performance & SEO Tuning"
      ],
      timeline: "3-5 Weeks",
      slugRoute: "/services/web-design-development",
      outcomes: "Lightning-fast performance, award-winning aesthetics, and seamless user conversion flows."
    }
  },
  {
    id: "digital-marketing",
    index: "04",
    name: "Digital Marketing",
    bearing: "180° S",
    icon: Target,
    tag: "STRATEGY & GROWTH",
    desc: "We help brands reach the right audience through strategic digital campaigns and meaningful online presence.",
    deliverables: [
      "Performance Marketing Strategy",
      "Targeted Audience Acquisition",
      "Campaign Creative Direction",
      "Analytics & Conversion Tracking"
    ],
    timeline: "Ongoing / Sprints",
    slugRoute: null,
    specs: {
      id: "digital-marketing",
      index: "04",
      title: "Digital Marketing",
      tag: "STRATEGY & GROWTH",
      desc: "We help brands reach the right audience through strategic digital campaigns and meaningful online presence.",
      fullDesc: "Targeted, conversion-focused marketing campaigns that combine persuasive editorial narrative, dynamic micro-interactions, and targeted audience segmentation. Engineered to maximize return on ad spend and launch new products with momentum.",
      deliverables: [
        "Product Launch Campaigns",
        "Multi-Channel Growth Strategy",
        "High-Conversion Funnels",
        "Analytics & Attribution"
      ],
      timeline: "Ongoing / Sprints",
      outcomes: "Targeted audience acquisition, reduced CAC, and measurable brand visibility."
    }
  },
  {
    id: "content",
    index: "05",
    name: "Content",
    bearing: "240° SW",
    icon: Layers,
    tag: "EDITORIAL & STORY",
    desc: "We create purposeful content that captures attention, communicates your story and builds audience connection.",
    deliverables: [
      "Brand Narrative & Storytelling",
      "Editorial Copywriting & Messaging",
      "Social & Campaign Content Suites",
      "Content Architecture & Curation"
    ],
    timeline: "1-3 Weeks",
    slugRoute: null,
    specs: {
      id: "content",
      index: "05",
      title: "Content",
      tag: "EDITORIAL & STORY",
      desc: "We create purposeful content that captures attention, communicates your story and builds audience connection.",
      fullDesc: "Purposeful content production that combines editorial precision with brand voice authenticity. From high-impact brand narrative guides to campaign copywriting, social storytelling packs, and thought leadership articles.",
      deliverables: [
        "Brand Narrative Architecture",
        "Website & Campaign Copy",
        "Editorial Storytelling",
        "Social Content Suites"
      ],
      timeline: "1-3 Weeks",
      outcomes: "Authentic audience engagement, higher retention, and a coherent brand narrative across all channels."
    }
  },
  {
    id: "ai-automation",
    index: "06",
    name: "AI & Automation",
    bearing: "300° NW",
    icon: Cpu,
    tag: "INTELLIGENT SYSTEMS",
    desc: "We build intelligent AI-powered systems that automate repetitive work, streamline operations and help businesses work smarter.",
    deliverables: [
      "AI Workflow & Task Automation",
      "Custom GPT & LLM Integrations",
      "Operational Bottleneck Removal",
      "Data & API Pipeline Automation"
    ],
    timeline: "2-4 Weeks",
    slugRoute: null,
    specs: {
      id: "ai-automation",
      index: "06",
      title: "AI & Automation",
      tag: "INTELLIGENT SYSTEMS",
      desc: "We build intelligent AI-powered systems that automate repetitive work, streamline operations and help businesses work smarter.",
      fullDesc: "Intelligent automation architectures tailored for modern scaling businesses. We build custom LLM tools, automated client intake pipelines, CRM integrations, and generative asset workflows that eliminate repetitive manual labor.",
      deliverables: [
        "Internal Workflow Automation",
        "Custom LLM Agents & Tools",
        "Automated CRM & Client Pipelines",
        "Cloud API Integrations"
      ],
      timeline: "2-4 Weeks",
      outcomes: "Eliminated manual bottlenecks, 10x faster operational throughput, and intelligent business workflows."
    }
  }
]

// 60-degree increments starting from top (North = 270deg in standard CSS coordinate system)
const CARD_ANGLES = [270, 330, 30, 90, 150, 210]

export default function OrbitalServices({ onOpenContact, onNavigate, onOpenSpecs }) {
  const shouldReduceMotion = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const containerRef = useRef(null)

  const activeDiscipline = disciplines[activeIndex]

  // Handlers for cycling through disciplines
  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? disciplines.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev === disciplines.length - 1 ? 0 : prev + 1))
  }

  // Keyboard navigation support: Arrow Left/Right to cycle, Space/Enter handled on cards
  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      handlePrev()
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      handleNext()
    }
  }

  // Animation running state
  const isOrbitRunning = !isPaused && !isHovered && !shouldReduceMotion

  return (
    <div 
      ref={containerRef}
      onKeyDown={handleKeyDown}
      className="relative z-10 w-full mb-10 select-none"
    >
      {/* 
        ========================================================================
        1. Section Introduction
        ========================================================================
      */}
      <div className="max-w-[1100px] mb-8 sm:mb-12">
        <div className="inline-flex items-center gap-2 font-mono text-[#FF8738] text-[11px] sm:text-[12px] font-bold tracking-widest uppercase mb-3.5 px-3.5 py-1.5 rounded-full bg-[#FF4D0A]/10 border border-[#FF4D0A]/20">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D0A] animate-pulse" />
          <span>OUR DISCIPLINES</span>
        </div>
        
        <h2 className="font-sans font-bold text-[32px] sm:text-[46px] lg:text-[56px] text-white tracking-tight leading-[1.08] mb-3">
          Six disciplines. <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white/90 to-[#FF8738]">One direction.</span>
        </h2>
        
        <p className="font-mono text-white/75 text-[13px] sm:text-[15px] lg:text-[16px] max-w-[760px] leading-relaxed">
          Different disciplines. One shared purpose — helping ambitious businesses move forward.
        </p>
      </div>

      {/* 
        ========================================================================
        2. DESKTOP & TABLET: Interactive Orbital System (>= 768px)
        ========================================================================
      */}
      <div className="hidden md:flex flex-col items-center justify-center relative w-full pt-4 pb-8 overflow-visible">
        
        {/* Orbital System Canvas Stage */}
        <div 
          className="relative w-[540px] h-[540px] lg:w-[680px] lg:h-[680px] flex items-center justify-center"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Subtle Outer Compass Measurement Ring */}
          <div className="absolute inset-0 rounded-full border border-white/[0.04] pointer-events-none" />
          <div className="absolute inset-6 lg:inset-8 rounded-full border border-dashed border-white/[0.06] pointer-events-none" />

          {/* Compass Cardinal Marks */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 font-mono text-[10px] font-bold text-[#FF8738]/70 tracking-widest pointer-events-none">
            N · 000°
          </div>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 font-mono text-[10px] font-bold text-white/30 tracking-widest pointer-events-none">
            S · 180°
          </div>
          <div className="absolute top-1/2 right-2 -translate-y-1/2 font-mono text-[10px] font-bold text-white/30 tracking-widest pointer-events-none">
            E · 090°
          </div>
          <div className="absolute top-1/2 left-2 -translate-y-1/2 font-mono text-[10px] font-bold text-white/30 tracking-widest pointer-events-none">
            W · 270°
          </div>

          {/* Crosshairs */}
          <div className="absolute top-1/2 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-white/[0.08] to-transparent pointer-events-none" />
          <div className="absolute left-1/2 top-8 bottom-8 w-[1px] bg-gradient-to-b from-transparent via-white/[0.08] to-transparent pointer-events-none" />

          {/* 
            CENTRE: Northup Studio Brand Compass Core
          */}
          <div className="relative z-10 w-[140px] h-[140px] lg:w-[170px] lg:h-[170px] rounded-full flex items-center justify-center pointer-events-none select-none">
            {/* Concentric rings */}
            <div className="absolute inset-0 rounded-full border border-white/10 shadow-[0_0_40px_rgba(255,77,10,0.15)]" />
            <div className="absolute inset-3 rounded-full border border-[#FF4D0A]/20" />
            
            {/* Warm fiery radial backlight */}
            <div className="absolute inset-2 rounded-full bg-gradient-radial from-[#FF4D0A]/30 via-[#FF4D0A]/10 to-transparent blur-xl" />

            {/* Authentic Northup Studio Compass Emblem */}
            <img 
              src="/assets/hero-compass-figma.png" 
              alt="Northup Studio Brand Compass"
              className="relative z-10 w-[95px] lg:w-[115px] h-auto object-contain drop-shadow-[0_12px_28px_rgba(0,0,0,0.85)] filter brightness-105"
              loading="eager"
              decoding="async"
            />

            {/* Coordinate Ring Label */}
            <div className="absolute -bottom-6 font-mono text-[9px] uppercase tracking-wider text-white/40 whitespace-nowrap">
              NORTHUP · 18°31'N 73°51'E
            </div>
          </div>

          {/* 
            ORBIT: Rotating circular track containing the 6 service cards
          */}
          <div 
            className="absolute inset-0 rounded-full pointer-events-none"
            style={{
              animation: shouldReduceMotion ? 'none' : 'orbital-spin 64s linear infinite',
              animationPlayState: isOrbitRunning ? 'running' : 'paused'
            }}
          >
            {/* The primary visible orbital line */}
            <div className="absolute inset-0 rounded-full border border-white/[0.12]" />

            {/* Travelling orange comet highlight along the circular orbit line */}
            {!shouldReduceMotion && (
              <div 
                className="absolute top-1/2 left-1/2 w-3 h-3 -ml-1.5 -mt-1.5 rounded-full bg-[#FF4D0A] shadow-[0_0_12px_#FF4D0A,0_0_24px_#FF8738]"
                style={{
                  transform: 'rotate(0deg) translate(215px) rotate(0deg)',
                }}
              />
            )}

            {/* The Six Orbital Cards */}
            {disciplines.map((discipline, idx) => {
              const isSelected = activeIndex === idx
              const angleDeg = CARD_ANGLES[idx]
              const IconComponent = discipline.icon

              return (
                <div 
                  key={discipline.id}
                  className="absolute top-1/2 left-1/2 w-0 h-0 pointer-events-auto"
                  style={{
                    // Responsive radius: 215px on tablet (md), 268px on desktop (lg)
                    transform: `rotate(${angleDeg}deg) translate(var(--orbit-radius, 268px)) rotate(${-angleDeg}deg)`
                  }}
                >
                  {/* Counter-rotation wrapper ensures text remains 100% horizontal at all times */}
                  <div
                    style={{
                      animation: shouldReduceMotion ? 'none' : 'orbital-counter-spin 64s linear infinite',
                      animationPlayState: isOrbitRunning ? 'running' : 'paused'
                    }}
                  >
                    {/* Subtle independent floating movement */}
                    <div 
                      className={`transition-transform duration-300 ${isSelected ? 'scale-105 lg:scale-110 z-30' : 'hover:scale-105 z-20'}`}
                      style={{
                        animation: shouldReduceMotion ? 'none' : `card-float-${idx} 4.${idx + 2}s ease-in-out infinite ${idx * 0.6}s`
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault()
                            setActiveIndex(idx)
                          }
                        }}
                        aria-pressed={isSelected}
                        aria-label={`Discipline ${discipline.index}: ${discipline.name}`}
                        className={`group relative -translate-x-1/2 -translate-y-1/2 w-[145px] lg:w-[172px] p-3 lg:p-3.5 rounded-xl text-left transition-all duration-300 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D0A] border ${
                          isSelected
                            ? 'bg-[#18110E] border-[#FF4D0A] shadow-[0_0_30px_rgba(255,77,10,0.35)]'
                            : 'bg-[#120D0A]/95 backdrop-blur-md border-white/10 hover:border-[#FF4D0A]/50 hover:bg-[#150F0D]'
                        }`}
                      >
                        {/* Top Accent Strip on Active */}
                        {isSelected && (
                          <div className="absolute top-0 left-3 right-3 h-[2px] bg-gradient-to-r from-transparent via-[#FF4D0A] to-transparent" />
                        )}

                        {/* Card Header: Icon & Index Number */}
                        <div className="flex items-center justify-between mb-2">
                          <div className={`w-7 h-7 lg:w-8 lg:h-8 rounded-lg flex items-center justify-center transition-colors ${
                            isSelected 
                              ? 'bg-[#FF4D0A] text-white shadow-[0_0_12px_rgba(255,77,10,0.5)]' 
                              : 'bg-white/5 border border-white/10 text-[#FF8738] group-hover:text-white group-hover:bg-[#FF4D0A]/20'
                          }`}>
                            <IconComponent className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                          </div>

                          <span className={`font-mono text-[11px] lg:text-[12px] font-bold ${
                            isSelected ? 'text-[#FF8738]' : 'text-white/50 group-hover:text-[#FF8738]'
                          }`}>
                            {discipline.index}
                          </span>
                        </div>

                        {/* Service Title */}
                        <div className="font-jaro text-[18px] lg:text-[21px] uppercase tracking-wide text-white leading-tight mb-0.5">
                          {discipline.name}
                        </div>

                        {/* Bearing indicator */}
                        <div className="flex items-center justify-between font-mono text-[9px] lg:text-[10px] text-white/40">
                          <span>{discipline.bearing}</span>
                          {isSelected && (
                            <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D0A] animate-ping" />
                          )}
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Floating Subtle Directional Motif Badges */}
          <div className="absolute top-8 right-8 font-mono text-[10px] text-white/35 flex items-center gap-1.5 pointer-events-none">
            <CompassIcon className="w-3.5 h-3.5 text-[#FF8738]" />
            <span>ORBIT: 360° HARMONIC</span>
          </div>

          <div className="absolute bottom-8 left-8 font-mono text-[10px] text-white/35 flex items-center gap-1.5 pointer-events-none">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D0A]" />
            <span>ACTIVE: {activeDiscipline.bearing}</span>
          </div>
        </div>

      </div>

      {/* 
        ========================================================================
        3. MOBILE: Touch-Native Orbital Compass Showcase (< 768px)
        Thoughtfully adapted for 390px viewports without horizontal clipping
        ========================================================================
      */}
      <div className="block md:hidden relative w-full mb-6">
        
        {/* Compact Compass Hub */}
        <div className="relative w-full py-4 flex flex-col items-center justify-center">
          
          {/* Compass Circle Stage */}
          <div className="relative w-[280px] h-[280px] flex items-center justify-center">
            
            {/* Orbital Rings */}
            <div className="absolute inset-0 rounded-full border border-white/[0.08]" />
            <div className="absolute inset-6 rounded-full border border-dashed border-white/[0.06]" />

            {/* Center Compass Emblem */}
            <div className="relative z-10 w-[100px] h-[100px] rounded-full flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-white/10 shadow-[0_0_25px_rgba(255,77,10,0.2)]" />
              <div className="absolute inset-1 rounded-full bg-gradient-radial from-[#FF4D0A]/25 via-transparent to-transparent blur-md" />
              <img 
                src="/assets/hero-compass-figma.png" 
                alt="Northup Studio Brand Compass"
                className="relative z-10 w-[72px] h-auto object-contain filter brightness-105 drop-shadow-[0_8px_20px_rgba(0,0,0,0.9)]"
                loading="eager"
              />
            </div>

            {/* 6 Circular Satellite Discipline Nodes */}
            {disciplines.map((discipline, idx) => {
              const isSelected = activeIndex === idx
              const angleDeg = CARD_ANGLES[idx]
              const IconComponent = discipline.icon

              return (
                <div
                  key={discipline.id}
                  className="absolute top-1/2 left-1/2 w-0 h-0"
                  style={{
                    transform: `rotate(${angleDeg}deg) translate(114px) rotate(${-angleDeg}deg)`
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-pressed={isSelected}
                    aria-label={`Select ${discipline.name}`}
                    className={`relative -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full flex flex-col items-center justify-center transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D0A] ${
                      isSelected
                        ? 'bg-[#FF4D0A] text-white shadow-[0_0_20px_rgba(255,77,10,0.6)] scale-110 border-2 border-white'
                        : 'bg-[#15100E] border border-white/20 text-white/70 active:scale-95'
                    }`}
                  >
                    <IconComponent className="w-4 h-4" />
                    <span className="font-mono text-[8px] font-bold leading-none mt-0.5">
                      {discipline.index}
                    </span>
                  </button>
                </div>
              )
            })}
          </div>

          <div className="font-mono text-[10px] text-white/50 tracking-wider uppercase mt-2 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D0A]" />
            <span>Tap satellite node or use controls below</span>
          </div>

        </div>

      </div>

      {/* 
        ========================================================================
        4. DEDICATED ACTIVE DISCIPLINE INFORMATION AREA
        Presents the active service details, exact copy, deliverables, and CTA
        ========================================================================
      */}
      <div className="relative rounded-2xl sm:rounded-3xl p-5 sm:p-7 lg:p-9 bg-[#120D0A]/95 backdrop-blur-md border border-white/[0.12] shadow-[0_16px_50px_rgba(0,0,0,0.7)]">
        
        {/* Top Control Bar: Active indicator [ 01 / 06 ], Controls, and Prev/Next */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-5 border-b border-white/[0.08]">
          
          {/* Active discipline indicator */}
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-[12px] sm:text-[13px] font-bold text-[#FF8738] px-3 py-1 rounded-full bg-[#FF4D0A]/15 border border-[#FF4D0A]/30">
              {activeDiscipline.index} / 06
            </span>
            <span className="font-mono text-[11px] sm:text-[12px] uppercase text-white/50 tracking-wider">
              {activeDiscipline.tag}
            </span>
          </div>

          {/* Interactive Discipline Quick-Selector Pills (01 - 06) */}
          <div className="hidden sm:flex items-center gap-1.5">
            {disciplines.map((d, i) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setActiveIndex(i)}
                aria-label={`Switch to discipline ${d.index} ${d.name}`}
                className={`w-7 h-7 rounded-lg font-mono text-[11px] font-bold transition-all ${
                  activeIndex === i
                    ? 'bg-[#FF4D0A] text-white shadow-sm'
                    : 'bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/[0.06]'
                }`}
              >
                {d.index}
              </button>
            ))}
          </div>

          {/* Navigation Controls & Orbit Pause/Resume */}
          <div className="flex items-center gap-2">
            
            {/* Orbit Pause / Play Toggle (Desktop/Tablet) */}
            <button
              type="button"
              onClick={() => setIsPaused(prev => !prev)}
              aria-label={isPaused ? "Resume orbital rotation" : "Pause orbital rotation"}
              title={isPaused ? "Resume Orbit" : "Pause Orbit"}
              className="hidden md:inline-flex items-center gap-1.5 py-1.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white font-mono text-[11px] transition-colors"
            >
              {isPaused ? (
                <>
                  <Play className="w-3 h-3 text-[#FF4D0A]" />
                  <span>Resume Orbit</span>
                </>
              ) : (
                <>
                  <Pause className="w-3 h-3 text-[#FF8738]" />
                  <span>Pause Orbit</span>
                </>
              )}
            </button>

            {/* Prev / Next buttons */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous discipline"
                className="w-8 h-8 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white flex items-center justify-center transition-colors active:scale-95"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next discipline"
                className="w-8 h-8 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white flex items-center justify-center transition-colors active:scale-95"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

        {/* Dynamic Service Details with Smooth Animated Transition */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeDiscipline.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start"
          >
            {/* Left Column (lg:col-span-8): Title, Exact Description, Deliverables */}
            <div className="lg:col-span-8">
              
              <div className="flex items-center gap-3 mb-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#FF4D0A]/15 border border-[#FF4D0A]/30 text-[#FF4D0A] flex items-center justify-center flex-shrink-0">
                  {React.createElement(activeDiscipline.icon, { className: "w-5 h-5" })}
                </div>
                <div>
                  <h3 className="font-jaro text-[28px] sm:text-[38px] lg:text-[44px] uppercase tracking-wide text-white leading-none">
                    {activeDiscipline.name}
                  </h3>
                  <span className="font-mono text-[10px] sm:text-[11px] text-[#FF8738] tracking-widest uppercase">
                    BEARING {activeDiscipline.bearing}
                  </span>
                </div>
              </div>

              {/* Exact Required Copy */}
              <p className="font-mono text-[13px] sm:text-[15px] text-white/90 leading-relaxed mb-5 mt-3 max-w-[720px]">
                {activeDiscipline.desc}
              </p>

              {/* Key Deliverables Grid */}
              <div className="pt-4 border-t border-white/[0.08]">
                <div className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-[#FF8738] font-bold mb-3 flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Key Capabilities &amp; Deliverables:</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeDiscipline.deliverables.map((item, dIdx) => (
                    <div 
                      key={dIdx} 
                      className="p-2.5 rounded-xl bg-black/40 border border-white/[0.06] flex items-center gap-2.5 text-white/85 font-mono text-[11px] sm:text-[12px]"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#FF4D0A] flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Column (lg:col-span-4): Studio Timing & Direct Action CTAs */}
            <div className="lg:col-span-4 flex flex-col justify-between h-full bg-black/50 border border-white/[0.08] rounded-2xl p-5 lg:p-6">
              
              <div className="mb-5">
                <div className="font-mono text-[10px] uppercase tracking-wider text-white/50 mb-1">
                  Estimated Timeline
                </div>
                <div className="font-mono text-[16px] sm:text-[18px] font-bold text-white mb-3">
                  {activeDiscipline.timeline}
                </div>
                
                <div className="w-8 h-0.5 bg-[#FF4D0A] mb-3" />
                
                <p className="font-mono text-[11px] text-white/60 leading-relaxed">
                  Collaborative remote sprints engineered for high precision, continuous feedback, and rapid market launch.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5">
                {/* Primary Start a Project Button */}
                <button
                  type="button"
                  onClick={() => onOpenContact(`Service Inquiry: ${activeDiscipline.name}`)}
                  data-cursor="hover"
                  className="w-full py-3 px-4 rounded-xl font-mono text-[12px] font-bold uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 bg-[#FF4D0A] hover:bg-[#ff6224] text-white shadow-[0_8px_24px_rgba(255,77,10,0.35)] active:scale-95"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                {/* Secondary Guide or Specs Button */}
                {activeDiscipline.slugRoute ? (
                  <a
                    href={activeDiscipline.slugRoute}
                    onClick={(e) => {
                      if (onNavigate) {
                        e.preventDefault()
                        onNavigate(activeDiscipline.slugRoute)
                      }
                    }}
                    data-cursor="hover"
                    aria-label={`Read complete ${activeDiscipline.name} specifications`}
                    className="w-full py-2.5 px-4 rounded-xl font-mono text-[11px] font-bold uppercase tracking-wider text-center text-[#FF8738] hover:text-white bg-[#FF4D0A]/10 hover:bg-[#FF4D0A]/20 border border-[#FF4D0A]/30 flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>Read {activeDiscipline.name} Guide</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      if (onOpenSpecs) {
                        onOpenSpecs(activeDiscipline.specs)
                      }
                    }}
                    data-cursor="hover"
                    className="w-full py-2.5 px-4 rounded-xl font-mono text-[11px] font-medium uppercase tracking-wider text-center text-white/70 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                  >
                    View Quick Specs
                  </button>
                )}
              </div>

            </div>
          </motion.div>
        </AnimatePresence>

      </div>

      {/* 
        ========================================================================
        Scoped CSS Styles for Keyframes and Floating Motions
        ========================================================================
      */}
      <style>{`
        :root {
          --orbit-radius: 215px;
        }
        @media (min-width: 1024px) {
          :root {
            --orbit-radius: 268px;
          }
        }

        @keyframes orbital-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes orbital-counter-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }

        @keyframes card-float-0 { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-4px); } }
        @keyframes card-float-1 { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-5px); } }
        @keyframes card-float-2 { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-3.5px); } }
        @keyframes card-float-3 { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-4.5px); } }
        @keyframes card-float-4 { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-3.8px); } }
        @keyframes card-float-5 { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-4.8px); } }
      `}</style>
    </div>
  )
}
