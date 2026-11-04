import React, { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, RotateCcw, Sparkles } from 'lucide-react'
import ServiceModal from './ServiceModal'

export default function Approach({ onOpenContact, onNavigate }) {
  const shouldReduceMotion = useReducedMotion()

  // Track which card is currently flipped on user interaction (null = none)
  const [flippedCards, setFlippedCards] = useState({})

  // Toggle card flip state on click or keypress
  const toggleFlip = (id) => {
    setFlippedCards(prev => ({
      ...prev,
      [id]: !prev[id]
    }))
  }

  // Service Detail Modal state (preserved for backward compatibility)
  const [detailModalService, setDetailModalService] = useState(null)

  const disciplines = [
    {
      id: "branding",
      index: "01",
      number: "01 / 06",
      tag: "IDENTITY & DIRECTION",
      title: "Branding",
      desc: "We build distinctive brand identities that give businesses a recognisable voice, personality and direction.",
      colSpan: "lg:col-span-7",
      minHeight: "min-h-[480px] sm:min-h-[500px]",
      outcomes: [
        "Visual identity systems & usage architecture",
        "Primary & secondary logotype suites (vector & SVG)",
        "Editorial brand guidelines & typography curation",
        "Production-ready digital & print master assets"
      ]
    },
    {
      id: "design",
      index: "02",
      number: "02 / 06",
      tag: "CREATIVE & ART DIRECTION",
      title: "Design",
      desc: "From digital visuals to creative campaigns, we turn ideas into thoughtful visual experiences.",
      colSpan: "lg:col-span-5",
      minHeight: "min-h-[480px] sm:min-h-[500px]",
      outcomes: [
        "Digital visual communication & campaign art direction",
        "Editorial poster layouts, collaterals & merchandise",
        "Kinetic motion graphic assets for digital channels",
        "Comprehensive design tokens & visual components"
      ]
    },
    {
      id: "web-development",
      index: "03",
      number: "03 / 06",
      tag: "DIGITAL EXPERIENCES",
      title: "Web Development",
      desc: "We design and develop high-performance websites and digital experiences that turn visitors into customers.",
      colSpan: "lg:col-span-7",
      minHeight: "min-h-[480px] sm:min-h-[500px]",
      outcomes: [
        "Custom React, Next.js & Three.js digital platforms",
        "Sub-second speed & Core Web Vitals performance tuning",
        "Headless CMS architecture & turnkey client editing",
        "Responsive kinetic motion & interactive web design"
      ]
    },
    {
      id: "digital-marketing",
      index: "04",
      number: "04 / 06",
      tag: "GROWTH & REACH",
      title: "Digital Marketing",
      desc: "We help brands reach the right audience through strategic digital campaigns and meaningful online presence.",
      colSpan: "lg:col-span-5",
      minHeight: "min-h-[480px] sm:min-h-[500px]",
      outcomes: [
        "Audience targeting & multi-channel campaign strategy",
        "Search engine visibility (SEO) & domain compounding",
        "Conversion funnel optimization & friction reduction",
        "Attribution modeling & weekly performance analytics"
      ]
    },
    {
      id: "content-creation",
      index: "05",
      number: "05 / 06",
      tag: "STORY & MEDIA",
      title: "Content Creation",
      desc: "We create purposeful content that captures attention, communicates your story and builds audience connection.",
      colSpan: "lg:col-span-6",
      minHeight: "min-h-[480px] sm:min-h-[500px]",
      outcomes: [
        "Brand narrative, editorial copywriting & positioning",
        "High-impact photography & visual campaign packs",
        "Multi-platform social video & motion storytelling",
        "Production-ready digital asset libraries"
      ]
    },
    {
      id: "ai-automation",
      index: "06",
      number: "06 / 06",
      tag: "SYSTEMS & INTELLIGENCE",
      title: "AI & Automation",
      desc: "We build intelligent AI-powered systems that automate repetitive work, streamline operations and help businesses work smarter.",
      colSpan: "lg:col-span-6",
      minHeight: "min-h-[480px] sm:min-h-[500px]",
      outcomes: [
        "Custom process automation & repetitive work elimination",
        "Intelligent AI agent workflows & internal copilots",
        "Third-party API, webhook & CRM synchronization",
        "Real-time operational data pipelines & dashboards"
      ]
    }
  ]

  // Render bespoke visual graphics for each discipline
  const renderVisual = (id) => {
    switch (id) {
      case 'branding':
        return (
          <div className="relative w-full h-[180px] sm:h-[210px] rounded-xl overflow-hidden bg-black/40 border border-white/[0.06] p-4 flex items-center justify-center select-none group-hover:border-[#FF4D0A]/30 transition-colors">
            {/* Identity Geometry Grid */}
            <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="branding-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                  <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#branding-grid)" />
            </svg>
            
            {/* Monogram Construction Mark */}
            <div className="relative flex items-center justify-center">
              {/* Outer guide circle */}
              <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full border border-dashed border-[#FF4D0A]/40 flex items-center justify-center animate-[spin_40s_linear_infinite]" />
              {/* Secondary angle axis */}
              <div className="absolute w-40 h-px bg-white/20 rotate-45" />
              <div className="absolute w-40 h-px bg-white/20 -rotate-45" />
              
              {/* Central Geometric Emblem */}
              <div className="absolute w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br from-[#1C1310] to-[#0A0706] border border-[#FF4D0A]/60 flex items-center justify-center shadow-[0_0_30px_rgba(255,77,10,0.2)] group-hover:scale-105 transition-transform duration-500">
                <span className="font-anton text-[32px] sm:text-[38px] text-[#F5F1ED] tracking-wider">
                  N<span className="text-[#FF4D0A]">/</span>S
                </span>
              </div>
            </div>

            {/* Corner Caliper Labels */}
            <div className="absolute top-2.5 left-3 font-mono text-[9px] uppercase tracking-widest text-white/40">
              AXIS // 45.00°
            </div>
            <div className="absolute bottom-2.5 right-3 font-mono text-[9px] uppercase tracking-widest text-[#FF8738]">
              GRID // SYSTEM-01
            </div>
          </div>
        )

      case 'design':
        return (
          <div className="relative w-full h-[180px] sm:h-[210px] rounded-xl overflow-hidden bg-black/40 border border-white/[0.06] p-4 flex flex-col justify-between select-none group-hover:border-[#FF4D0A]/30 transition-colors">
            {/* Typographic Poster Layout Form */}
            <div className="flex items-start justify-between">
              <span className="font-mono text-[10px] text-white/40 tracking-widest uppercase">
                FORM // SCALE
              </span>
              <span className="w-2 h-2 rounded-full bg-[#FF4D0A]" />
            </div>

            <div className="relative z-10 my-auto text-left">
              <div className="font-anton text-[36px] sm:text-[44px] leading-[0.88] text-white/90 uppercase tracking-tight">
                TYPE<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#FF8738] to-[#FF4D0A]">
                  &amp; CRAFT
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-white/[0.08] font-mono text-[9px] text-white/50 tracking-wider">
              <span>EDITORIAL 02</span>
              <span>100% VECTOR</span>
            </div>
          </div>
        )

      case 'web-development':
        return (
          <div className="relative w-full h-[180px] sm:h-[210px] rounded-xl overflow-hidden bg-black/50 border border-white/[0.08] p-3.5 flex flex-col justify-between select-none group-hover:border-[#FF4D0A]/30 transition-colors">
            {/* Dark Studio Browser Chrome */}
            <div className="flex items-center justify-between pb-2.5 border-b border-white/[0.08]">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]/80" />
              </div>
              <div className="px-3 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.06] font-mono text-[10px] text-white/60">
                northup.studio/engine
              </div>
              <div className="w-2 h-2 rounded-full bg-[#27C93F] animate-pulse" />
            </div>

            {/* Code / Visual Blueprint Simulation */}
            <div className="font-mono text-[11px] sm:text-[11.5px] leading-relaxed text-left text-white/70 py-1 space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-[#FF8738]">const</span>
                <span className="text-white">experience</span>
                <span className="text-white/40">=</span>
                <span className="text-[#FF4D0A]">new</span>
                <span className="text-white">FlagshipEngine()</span>
              </div>
              <div className="flex items-center gap-2 pl-3 text-white/50">
                <span>await experience.render3D({'{'} fps: 60 {'}'})</span>
              </div>
              <div className="flex items-center gap-2 text-white/40 text-[10px]">
                <span className="text-[#27C93F]">✓</span> Core Web Vitals: 100/100 · 0ms CLS
              </div>
            </div>

            {/* Viewport Meta Bar */}
            <div className="flex items-center justify-between pt-2 border-t border-white/[0.06] font-mono text-[9px] text-[#FF8738]">
              <span>REACT 18 · THREE.JS · TAILWIND</span>
              <span>DEPLOYED ↗</span>
            </div>
          </div>
        )

      case 'digital-marketing':
        return (
          <div className="relative w-full h-[180px] sm:h-[210px] rounded-xl overflow-hidden bg-black/40 border border-white/[0.06] p-4 flex flex-col justify-between select-none group-hover:border-[#FF4D0A]/30 transition-colors">
            {/* Signal Sweep & Growth Reticle */}
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] text-white/40 tracking-widest uppercase">
                RADAR // COMPOUNDING
              </span>
              <span className="font-mono text-[10px] text-[#27C93F] font-bold">
                +280% ROAS
              </span>
            </div>

            {/* Dynamic Sweep Visualization */}
            <div className="relative flex items-center justify-center my-auto">
              <div className="w-24 h-24 rounded-full border border-white/10 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full border border-[#FF4D0A]/30 flex items-center justify-center">
                  <div className="w-8 h-8 rounded-full bg-[#FF4D0A]/20 flex items-center justify-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#FF4D0A]" />
                  </div>
                </div>
              </div>
              {/* Crosshair lines */}
              <div className="absolute w-32 h-px bg-white/10" />
              <div className="absolute h-32 w-px bg-white/10" />
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-white/[0.08] font-mono text-[9px] text-white/50 tracking-wider">
              <span>SEO · PERFORMANCE ADS</span>
              <span>MEASURED</span>
            </div>
          </div>
        )

      case 'content-creation':
        return (
          <div className="relative w-full h-[180px] sm:h-[210px] rounded-xl overflow-hidden bg-black/40 border border-white/[0.06] p-4 flex flex-col justify-between select-none group-hover:border-[#FF4D0A]/30 transition-colors">
            {/* Cinematic Film Frame Marks */}
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] text-white/40 tracking-widest uppercase">
                CINEMATIC // 16:9
              </span>
              <span className="font-mono text-[10px] text-[#FF8738]">
                24 FPS
              </span>
            </div>

            {/* Layered Media Plates */}
            <div className="relative w-full h-16 my-auto flex items-center justify-center">
              <div className="absolute w-44 h-12 rounded-lg bg-white/[0.03] border border-white/10 -rotate-3" />
              <div className="absolute w-48 h-14 rounded-lg bg-white/[0.04] border border-white/15 rotate-1" />
              <div className="relative z-10 px-4 py-2 rounded-lg bg-[#15100E] border border-[#FF4D0A]/40 shadow-lg flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-[#FF4D0A] animate-ping" />
                <span className="font-mono text-[11px] text-[#F5F1ED] font-bold uppercase tracking-wider">
                  STORY IN MOTION
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-white/[0.08] font-mono text-[9px] text-white/50 tracking-wider">
              <span>COPY · PHOTO · VIDEO</span>
              <span>CURATED</span>
            </div>
          </div>
        )

      case 'ai-automation':
        return (
          <div className="relative w-full h-[180px] sm:h-[210px] rounded-xl overflow-hidden bg-black/40 border border-white/[0.06] p-4 flex flex-col justify-between select-none group-hover:border-[#FF4D0A]/30 transition-colors">
            {/* Neural Workflow Graph */}
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] text-white/40 tracking-widest uppercase">
                WORKFLOW // AGENTS
              </span>
              <div className="flex items-center gap-1.5 font-mono text-[9px] text-[#27C93F]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#27C93F]" />
                PIPELINE ACTIVE
              </div>
            </div>

            {/* Connected Nodes Visual */}
            <div className="relative flex items-center justify-between px-6 my-auto">
              <div className="w-9 h-9 rounded-xl bg-white/[0.05] border border-white/15 flex items-center justify-center font-mono text-[10px] text-white">
                IN
              </div>
              <div className="flex-1 h-px bg-gradient-to-r from-white/20 via-[#FF4D0A] to-white/20 relative">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#FF4D0A] shadow-[0_0_10px_#FF4D0A]" />
              </div>
              <div className="w-12 h-12 rounded-xl bg-[#1C120E] border border-[#FF4D0A]/60 flex items-center justify-center font-mono text-[10px] text-[#FF8738] font-bold shadow-lg">
                AI
              </div>
              <div className="flex-1 h-px bg-gradient-to-r from-white/20 via-[#FF4D0A] to-white/20 relative">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#FF4D0A] shadow-[0_0_10px_#FF4D0A]" />
              </div>
              <div className="w-9 h-9 rounded-xl bg-white/[0.05] border border-white/15 flex items-center justify-center font-mono text-[10px] text-white">
                OUT
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-white/[0.08] font-mono text-[9px] text-white/50 tracking-wider">
              <span>ZERO MANUAL BOTTLENECKS</span>
              <span>10X VELOCITY</span>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  const stats = [
    { value: "03", label: "Creative minds" },
    { value: "03", label: "Shared Vision" },
    { value: "∞", label: "Ideas to Explore" },
  ]

  const approachPillars = [
    { title: "RESEARCH & INSIGHTS", desc: "Understanding market dynamics and audience behavior." },
    { title: "DESIGN & IDENTITY", desc: "Distinctive visual systems that build lasting brand equity." },
    { title: "BUILD WITH PURPOSE", desc: "Engineered for speed, conversion, and effortless scale." }
  ]

  const steps = [
    { num: "01", title: "UNDERSTAND", desc: "Discover your business, audience, and requirements." },
    { num: "02", title: "PLAN", desc: "Define architecture, visual style, and roadmap." },
    { num: "03", title: "CREATE", desc: "Design and build, refining with your feedback." },
    { num: "04", title: "DELIVER", desc: "Launch the final asset and prepare for scale." },
  ]

  const teamMembers = [
    {
      name: "Tanay Deshmukh",
      role: "Design & Technical",
      image: "/assets/tanay.png",
      tag: "Design & Technical",
    },
    {
      name: "Vikranth Dixit",
      role: "Social Media & creative",
      image: "/assets/vikranth.png",
      tag: "Creative",
    },
    {
      name: "TANMAY SHORI",
      role: "Social Media & creative",
      image: "/assets/tanmay.png",
      tag: "Creative",
    },
  ]

  const toolkit = [
    { name: "Figma", icon: "/assets/icon-figma.png" },
    { name: "Canva", icon: "/assets/icon-canva.png" },
    { name: "Affinity", icon: "/assets/icon-affinity.png" },
    { name: "Python", icon: "/assets/icon-python.png" },
    { name: "Next.js", icon: "/assets/icon-next.png" },
    { name: "Node.js", icon: "/assets/icon-node.png" },
    { name: "TypeScript", icon: "/assets/icon-ts.png" },
    { name: "Vite", icon: "/assets/icon-vite.png" },
  ]

  return (
    <section id="services" className="relative py-8 sm:py-16 px-2 sm:px-4 lg:px-6 max-w-[1400px] mx-auto scroll-mt-28 select-none">
      
      {/* 
        ========================================================================
        Figma Frame 7: Unified Master Card [1382 x 2449 px]
        Contains Services & Capabilities, IDEAS INTO IMPACT, Process Cards, Team & Toolkit
        ========================================================================
      */}
      <div className="relative rounded-[26px] sm:rounded-[34px] overflow-hidden bg-[#0A0706] border border-white/10 shadow-[0_24px_65px_rgba(0,0,0,0.85)] text-white px-5 sm:px-10 lg:px-14 py-10 sm:py-16 lg:py-20">
        
        {/* Background Atmosphere Layer: Deep charcoal base, warm gradients & soft orange ambient light */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <img 
            src="/assets/bg.png" 
            alt="" 
            aria-hidden="true"
            className="w-full h-full object-cover object-center select-none opacity-35 mix-blend-screen"
            loading="lazy"
            decoding="async"
          />
          {/* Deep charcoal overlay maintaining text legibility while retaining warm amber atmosphere */}
          <div className="absolute inset-0 bg-[#0A0706]/90" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0706] via-[#0D0907]/60 to-[#0A0706]" />
          
          {/* Top ambient radial glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/3 w-[900px] lg:w-[1200px] h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(255,77,10,0.18)_0%,rgba(255,135,56,0.06)_45%,transparent_75%)] blur-[100px]" />
          
          {/* Center ambient glow behind the service cards */}
          <div className="absolute top-[38%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] lg:w-[900px] h-[500px] bg-[radial-gradient(circle_at_center,rgba(255,77,10,0.08)_0%,transparent_70%)] blur-[120px]" />
        </div>

        {/* Dramatic Layered Background Typography Watermark */}
        <div 
          aria-hidden="true" 
          className="absolute top-4 right-4 sm:right-10 pointer-events-none select-none opacity-[0.03] font-anton text-[clamp(4.5rem,14vw,13rem)] tracking-tight text-white uppercase leading-none overflow-hidden z-0"
        >
          SERVICES
        </div>

        {/* 1. Header: [ SERVICES & EXPERTISE ] + Six disciplines. One direction. */}
        <motion.div 
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative z-10 max-w-[960px] mb-10 sm:mb-16"
        >
          <div className="flex items-center gap-2.5 mb-4">
            <span className="inline-block h-px w-8 bg-[#FF4D0A]" />
            <span className="font-mono text-[#FF8738] text-[11px] sm:text-[12px] font-bold tracking-widest uppercase">
              SERVICES &amp; EXPERTISE
            </span>
          </div>

          <h2 className="font-sans font-bold text-[34px] sm:text-[46px] lg:text-[56px] text-white tracking-tight leading-[1.08] mb-4">
            Six disciplines. One direction.
          </h2>
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="font-mono text-white/75 text-[14px] sm:text-[15px] lg:text-[16px] max-w-[650px] leading-relaxed">
              Different disciplines. One shared purpose — helping ambitious businesses move forward.
            </p>
            
            <div className="inline-flex items-center gap-2 font-mono text-[11px] sm:text-[12px] text-[#FF8738]/80 bg-[#FF4D0A]/10 border border-[#FF4D0A]/20 px-3 py-1.5 rounded-full self-start sm:self-auto">
              <Sparkles className="w-3.5 h-3.5 text-[#FF8738]" />
              <span>Tap or hover to inspect deliverables</span>
            </div>
          </div>
        </motion.div>

        {/* 
          ========================================================================
          2. THE SIX CORE DISCIPLINES SHOWCASE (Art-Directed Editorial Composition)
          Varied card proportions (7+5, 7+5, 6+6) with bespoke visual graphics and 
          tactile 3D flip card interaction (Front: Artwork & Narrative / Back: Tangible Deliverables).
          ========================================================================
        */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch mb-14 sm:mb-24">
          {disciplines.map((service, index) => {
            const isFlipped = Boolean(flippedCards[service.id])

            return (
              <div
                key={service.id}
                className={`${service.colSpan} ${service.minHeight} relative [perspective:1400px] select-none`}
              >
                <div
                  onClick={() => toggleFlip(service.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      toggleFlip(service.id)
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-expanded={isFlipped}
                  aria-label={`${service.title} discipline card. Click to flip and inspect deliverables.`}
                  data-cursor="hover"
                  className={`group relative w-full h-full rounded-2xl sm:rounded-[26px] cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D0A] transition-transform duration-[750ms] [transform-style:preserve-3d] ${
                    isFlipped ? '[transform:rotateY(180deg)]' : ''
                  }`}
                  style={{
                    transitionTimingFunction: 'cubic-bezier(0.76, 0, 0.24, 1)'
                  }}
                >
                  {/* 
                    --------------------------------------------------------------
                    FRONT FACE: Bespoke Visual Artwork + Typography + Short Narrative
                    --------------------------------------------------------------
                  */}
                  <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] rounded-[inherit] bg-[#120D0A]/85 backdrop-blur-md border border-white/[0.08] group-hover:border-[#FF4D0A]/50 p-6 sm:p-8 lg:p-9 flex flex-col justify-between shadow-[0_24px_50px_rgba(0,0,0,0.85)] group-hover:shadow-[0_28px_60px_rgba(255,77,10,0.14)] transition-all duration-300">
                    
                    {/* Top Header Bar */}
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-[12px] sm:text-[13px] font-bold text-[#FF8738] tracking-widest">
                          {service.number}
                        </span>
                        <span className="w-1 h-1 rounded-full bg-white/20" />
                        <span className="font-mono text-[10px] sm:text-[11px] font-medium tracking-wider uppercase text-white/50">
                          {service.tag}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 font-mono text-[11px] text-white/40 group-hover:text-[#FF8738] transition-colors">
                        <span className="hidden sm:inline">WHAT WE DELIVER</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </div>

                    {/* Bespoke Visual Graphic Area */}
                    <div className="my-auto py-2">
                      {renderVisual(service.id)}
                    </div>

                    {/* Title & Short Description */}
                    <div className="pt-4 border-t border-white/[0.06]">
                      <h3 className="font-jaro text-[30px] sm:text-[34px] lg:text-[38px] uppercase tracking-wide text-white leading-[1.05] mb-2.5">
                        {service.title}
                      </h3>
                      <p className="font-mono text-[13px] sm:text-[14px] text-white/70 group-hover:text-white/85 leading-relaxed transition-colors duration-200">
                        {service.desc}
                      </p>
                    </div>

                  </div>

                  {/* 
                    --------------------------------------------------------------
                    BACK FACE (THE REVEAL): Tangible Outcomes & Direct Consultation Action
                    --------------------------------------------------------------
                  */}
                  <div 
                    className="absolute inset-0 w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-[inherit] bg-[#17100D] border border-[#FF4D0A]/60 p-6 sm:p-8 lg:p-9 flex flex-col justify-between shadow-[0_30px_70px_rgba(0,0,0,0.95)]"
                  >
                    {/* Back Header */}
                    <div className="flex items-center justify-between gap-3 pb-3 border-b border-white/[0.08]">
                      <div>
                        <span className="font-mono text-[11px] text-[#FF8738] font-bold tracking-widest uppercase">
                          {service.title} // DELIVERABLES
                        </span>
                        <h4 className="font-jaro text-[22px] sm:text-[24px] uppercase text-white tracking-wide mt-0.5">
                          What We Deliver
                        </h4>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          toggleFlip(service.id)
                        }}
                        aria-label="Flip back to front"
                        className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white/60 hover:text-white transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Clean Outcomes with Hairline Dividers */}
                    <div className="my-auto py-3 space-y-0 divide-y divide-white/[0.08]">
                      {service.outcomes.map((item, oIdx) => (
                        <div 
                          key={oIdx} 
                          className="py-3 flex items-start gap-3 text-left font-mono text-[12px] sm:text-[13px] text-white/85"
                        >
                          <span className="text-[#FF4D0A] font-bold text-[14px] leading-none pt-0.5">
                            0{oIdx + 1}
                          </span>
                          <span className="leading-snug">{item}</span>
                        </div>
                      ))}
                    </div>

                    {/* Back Direct Consultation Prompt */}
                    <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          onOpenContact && onOpenContact(`Service Inquiry: ${service.title}`)
                        }}
                        className="inline-flex items-center gap-2 font-mono text-[11px] sm:text-[12px] font-bold uppercase tracking-wider text-[#FF8738] hover:text-white transition-colors group/btn"
                      >
                        <span>Start project inquiry</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                      </button>

                      <span className="font-mono text-[10px] text-white/40 uppercase">
                        TAP TO FLIP BACK
                      </span>
                    </div>

                  </div>

                </div>
              </div>
            )
          })}
        </div>

        {/* 3. Monumental Typography Artwork: IDEAS INTO IMPACT */}
        <div className="relative z-10 my-4 sm:my-8 select-none overflow-hidden">
          <h2 className="font-anton text-[clamp(3.6rem,8.8vw,8rem)] leading-[0.88] uppercase tracking-wide text-white drop-shadow-[0_8px_45px_rgba(0,0,0,0.95)]">
            IDEAS<br />
            INTO IMPACT
          </h2>
        </div>

        {/* 4. Methodology & Process Grid: 3 Stats Badges + [01] OUR APPROACH + [02] HOW WE WORK */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch mb-10 sm:mb-14">
          
          {/* Left Column: 3 Stacked Badges (03, 03, ∞) */}
          <div className="lg:col-span-3 flex flex-row lg:flex-col gap-3.5 sm:gap-4 justify-between">
            {stats.map((s, idx) => (
              <div 
                key={idx}
                className="flex-1 p-4 sm:p-5 rounded-2xl bg-[#15100E]/90 backdrop-blur-md border border-white/[0.1] hover:border-[#FF4D0A]/40 flex flex-col justify-center items-center text-center shadow-lg transition-colors group"
              >
                <div className="font-mono text-[32px] sm:text-[40px] lg:text-[46px] font-normal text-white group-hover:text-[#FF8738] transition-colors leading-none mb-1">
                  {s.value}
                </div>
                <div className="font-mono text-[11px] sm:text-[12px] text-white/70 tracking-wide">
                  {s.label}
                </div>
              </div>
            ))}
          </div>

          {/* Center Card: [ 01 ] OUR APPROACH (lg:col-span-4) */}
          <div className="lg:col-span-4 relative rounded-2xl sm:rounded-3xl p-5 sm:p-7 bg-[#15100E]/90 backdrop-blur-md border border-white/[0.1] hover:border-[#FF4D0A]/40 shadow-xl flex flex-col justify-between transition-colors">
            <div>
              <div className="inline-block px-3 py-1 rounded-md bg-[#FF4D0A]/15 text-[#FF8738] font-mono text-[11px] sm:text-[12px] tracking-wider mb-3.5 border border-[#FF4D0A]/25">
                [ 01 ] OUR APPROACH
              </div>

              <h3 className="font-jaro text-[26px] sm:text-[32px] leading-tight text-white mb-2">
                Your vision.<br />
                <span className="text-[#FF8738]">Our execution.</span>
              </h3>

              <div className="w-10 h-0.5 bg-[#FF4D0A] my-3 rounded-full" />

              <p className="font-mono text-[12px] sm:text-[13px] text-white/75 leading-relaxed mb-5">
                We take the time to understand your business, audience, and goals before shaping a digital experience around them. Collaborating seamlessly with founders and teams across India through structured remote sprints.
              </p>
            </div>

            {/* Approach Pillars */}
            <div className="space-y-2">
              {approachPillars.map((pillar, i) => (
                <div 
                  key={i}
                  className="p-2.5 sm:p-3 rounded-xl bg-black/40 border border-white/[0.06] hover:border-[#FF4D0A]/30 transition-all text-left"
                >
                  <div className="flex items-center gap-2 text-white font-mono text-[11px] sm:text-[12px] font-bold tracking-wider">
                    <span className="text-[#FF4D0A]">|</span>
                    <span>{pillar.title}</span>
                  </div>
                  <p className="font-mono text-[10px] sm:text-[11px] text-white/60 mt-0.5 pl-3 leading-snug">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Card: [ 02 ] HOW WE WORK (lg:col-span-5) */}
          <div className="lg:col-span-5 relative rounded-2xl sm:rounded-3xl p-5 sm:p-7 bg-[#15100E]/90 backdrop-blur-md border border-white/[0.1] hover:border-[#FF4D0A]/40 shadow-xl flex flex-col justify-between transition-colors">
            <div>
              <div className="inline-block px-3 py-1 rounded-md bg-[#FF4D0A]/15 text-[#FF8738] font-mono text-[11px] sm:text-[12px] tracking-wider mb-3.5 border border-[#FF4D0A]/25">
                [ 02 ] HOW WE WORK
              </div>

              <h3 className="font-jaro text-[26px] sm:text-[32px] leading-tight text-white mb-2">
                A clear process.<br />
                <span className="text-[#FF8738]">From idea to launch.</span>
              </h3>

              <div className="w-10 h-0.5 bg-[#FF4D0A] my-3 rounded-full" />

              <p className="font-mono text-[12px] sm:text-[13px] text-white/75 leading-relaxed mb-4">
                Four step, structured, iterative, and clear at every step.
              </p>
            </div>

            {/* Steps List */}
            <div className="space-y-2">
              {steps.map((st, i) => (
                <div 
                  key={i}
                  className="p-2.5 sm:p-3 rounded-xl bg-black/40 border border-white/[0.06] hover:border-[#FF4D0A]/30 transition-all flex items-start gap-3"
                >
                  <span className="font-mono text-[#FF8738] font-bold text-[12px] sm:text-[13px] pt-0.5">
                    {st.num}
                  </span>
                  <div>
                    <h4 className="font-mono text-[11px] sm:text-[12px] font-bold text-white tracking-wide">
                      {st.title}
                    </h4>
                    <p className="font-mono text-[10px] sm:text-[11px] text-white/60 mt-0.5 leading-snug">
                      {st.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* 
          ========================================================================
          5. Inner Container: Team & Everyday Toolkit (Figma Rectangle 15)
          ========================================================================
        */}
        <div id="about" className="relative z-10 rounded-[22px] sm:rounded-[28px] p-5 sm:p-8 lg:p-10 bg-[#120D0A]/90 backdrop-blur-md border border-white/10 shadow-2xl scroll-mt-28">
          
          {/* 3 Team Member Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mb-10 sm:mb-12">
            {teamMembers.map((member, idx) => (
              <div
                key={idx}
                className="group relative rounded-2xl overflow-hidden bg-black/50 border border-white/[0.08] hover:border-[#FF4D0A]/40 shadow-xl transition-all duration-300 flex flex-col"
              >
                {/* Portrait with glowing orange ambiance */}
                <div className="relative aspect-[4/5] overflow-hidden bg-black">
                  <img 
                    src={member.image} 
                    alt={`${member.name} - ${member.role} at Northup Studio`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90" />
                  
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/[0.12] text-[11px] font-mono text-[#FF8738]">
                    {member.tag}
                  </div>
                </div>

                {/* Info Bottom */}
                <div className="p-4 sm:p-5 pt-2 flex flex-col items-start bg-black/60">
                  <h4 className="font-mono text-[18px] sm:text-[20px] font-bold text-white group-hover:text-[#FF8738] transition-colors">
                    {member.name}
                  </h4>
                  <p className="font-mono text-[11px] text-white/70 tracking-wider uppercase mt-1">
                    {member.role}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Typography Banner */}
          <div className="text-center max-w-[900px] mx-auto mb-10 sm:mb-12">
            <h3 className="font-mono text-[22px] sm:text-[30px] lg:text-[36px] font-bold text-white uppercase tracking-tight leading-tight mb-2.5">
              WE MAKE IDEAS<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#FF8738] to-[#FF4D0A]">
                IMPOSSIBLE TO IGNORE
              </span>
            </h3>
            <p className="font-mono text-[12px] sm:text-[14px] lg:text-[15px] text-white/75 font-normal leading-relaxed max-w-[760px] mx-auto">
              An independent creative studio engineering distinctive brand identities, high-performance websites, and digital products for founders and ambitious brands across India and global markets.
            </p>
          </div>

          {/* Everyday Toolkit Bar matching Figma Group 9 with Infinite Scrolling Marquee */}
          <div className="relative rounded-2xl p-5 sm:p-6 bg-black/60 border border-white/[0.08] flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-6 shadow-lg overflow-hidden">
            <div className="flex-shrink-0 lg:max-w-[340px]">
              <h4 className="font-mono text-[16px] sm:text-[18px] font-bold text-white">
                Our Everyday Toolkit
              </h4>
              <p className="font-mono text-[11px] sm:text-[12px] text-white/70 mt-1 max-w-[340px]">
                The tools behind our process, from the first sketch to the final launch.
              </p>
            </div>

            {/* Seamless Infinite Marquee Track */}
            <div className="relative w-full lg:max-w-[560px] xl:max-w-[650px] overflow-hidden select-none py-1">
              {/* Subtle edge fades to blend icons into the dark container */}
              <div className="absolute left-0 top-0 bottom-0 w-8 sm:w-12 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-10 pointer-events-none" />
              <div className="absolute right-0 top-0 bottom-0 w-8 sm:w-12 bg-gradient-to-l from-black/80 via-black/40 to-transparent z-10 pointer-events-none" />

              {/* Looping track */}
              <div 
                className="flex w-max items-center animate-[marquee_20s_linear_infinite] motion-reduce:animate-none hover:[animation-play-state:paused]"
                data-cursor="hover"
              >
                {/* Track A */}
                <div className="flex items-center gap-3 pr-3">
                  {toolkit.map((tool, idx) => (
                    <div 
                      key={`a-${idx}`}
                      title={tool.name}
                      className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-white/[0.05] border border-white/[0.1] hover:border-[#FF4D0A]/50 hover:bg-[#FF4D0A]/15 flex items-center justify-center p-2.5 transition-all duration-200 cursor-default group flex-shrink-0"
                    >
                      <img 
                        src={tool.icon} 
                        alt={`${tool.name} design and development tool`} 
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain filter group-hover:brightness-110 transition-all"
                      />
                    </div>
                  ))}
                </div>

                {/* Track B (Duplicated sequence for seamless infinite loop) */}
                <div className="flex items-center gap-3 pr-3" aria-hidden="true">
                  {toolkit.map((tool, idx) => (
                    <div 
                      key={`b-${idx}`}
                      title={tool.name}
                      className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-white/[0.05] border border-white/[0.1] hover:border-[#FF4D0A]/50 hover:bg-[#FF4D0A]/15 flex items-center justify-center p-2.5 transition-all duration-200 cursor-default group flex-shrink-0"
                    >
                      <img 
                        src={tool.icon} 
                        alt={`${tool.name} design and development tool`} 
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain filter group-hover:brightness-110 transition-all"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Comprehensive Service Deep-Dive Specification Modal */}
      <ServiceModal
        isOpen={Boolean(detailModalService)}
        onClose={() => setDetailModalService(null)}
        service={detailModalService}
        onInquire={onOpenContact}
        onNavigate={onNavigate}
      />

    </section>
  )
}
