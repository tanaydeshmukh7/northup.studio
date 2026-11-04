import React, { useState, useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { 
  ArrowUpRight, 
  ChevronLeft, 
  ChevronRight, 
  Fingerprint, 
  PenTool, 
  Code2, 
  Target, 
  Layers, 
  Cpu 
} from 'lucide-react'
import ServiceModal from './ServiceModal'

export default function Approach({ onOpenContact, onNavigate }) {
  const shouldReduceMotion = useReducedMotion()

  // Active discipline card index (0 to 5)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isMobile, setIsMobile] = useState(false)

  // Service Detail Modal state (preserved for backward compatibility)
  const [detailModalService, setDetailModalService] = useState(null)

  useEffect(() => {
    const checkViewport = () => {
      setIsMobile(window.innerWidth < 640)
    }
    checkViewport()
    window.addEventListener('resize', checkViewport)
    return () => window.removeEventListener('resize', checkViewport)
  }, [])

  const disciplines = [
    {
      id: "branding",
      index: "01",
      number: "01 / 06",
      title: "Branding",
      desc: "Distinctive identities, brand strategy, visual systems and guidelines.",
      icon: Fingerprint,
      slugRoute: "/services/brand-identity-design",
    },
    {
      id: "design",
      index: "02",
      number: "02 / 06",
      title: "Design",
      desc: "Digital visuals, creative campaigns, editorial design and visual communication.",
      icon: PenTool,
    },
    {
      id: "web-development",
      index: "03",
      number: "03 / 06",
      title: "Web Development",
      desc: "High-performance websites, interactive experiences, responsive interfaces and CMS solutions.",
      icon: Code2,
      slugRoute: "/services/web-design-development",
    },
    {
      id: "digital-marketing",
      index: "04",
      number: "04 / 06",
      title: "Digital Marketing",
      desc: "Digital campaigns, audience growth, social media strategy and online visibility.",
      icon: Target,
    },
    {
      id: "content-creation",
      index: "05",
      number: "05 / 06",
      title: "Content Creation",
      desc: "Creative content, visual storytelling, social media assets and campaign production.",
      icon: Layers,
    },
    {
      id: "ai-automation",
      index: "06",
      number: "06 / 06",
      title: "AI & Automation",
      desc: "Intelligent workflows, AI-powered agents, business automation and connected systems.",
      icon: Cpu,
    }
  ]

  // Calculate relative circular offset (-2, -1, 0, 1, 2, 3) around active card
  const getOffset = (index, current) => {
    let diff = index - current
    if (diff > 3) diff -= 6
    if (diff < -2) diff += 6
    return diff
  }

  const prevCard = () => {
    setActiveIndex((prev) => (prev - 1 + disciplines.length) % disciplines.length)
  }

  const nextCard = () => {
    setActiveIndex((prev) => (prev + 1) % disciplines.length)
  }

  // 3D overlapping perspective calculations
  const getCardStyle = (diff, mobile) => {
    if (mobile) {
      if (diff === 0) {
        return {
          x: '0%',
          scale: 1.0,
          rotateY: 0,
          rotateZ: 0,
          zIndex: 30,
          opacity: 1,
          filter: 'brightness(100%)',
          pointerEvents: 'auto',
        }
      }
      if (diff === 1) {
        return {
          x: '82%',
          scale: 0.9,
          rotateY: -8,
          rotateZ: 1,
          zIndex: 20,
          opacity: 0.35,
          filter: 'brightness(75%)',
          pointerEvents: 'auto',
        }
      }
      if (diff === -1) {
        return {
          x: '-82%',
          scale: 0.9,
          rotateY: 8,
          rotateZ: -1,
          zIndex: 20,
          opacity: 0.35,
          filter: 'brightness(75%)',
          pointerEvents: 'auto',
        }
      }
      return {
        x: diff > 0 ? '160%' : '-160%',
        scale: 0.75,
        rotateY: 0,
        rotateZ: 0,
        zIndex: 5,
        opacity: 0,
        filter: 'brightness(40%)',
        pointerEvents: 'none',
      }
    }

    // Desktop / Tablet 3D perspective
    switch (diff) {
      case 0:
        return {
          x: '0%',
          scale: 1.0,
          rotateY: 0,
          rotateZ: 0,
          zIndex: 30,
          opacity: 1,
          filter: 'brightness(100%)',
          pointerEvents: 'auto',
        }
      case 1:
        return {
          x: '72%',
          scale: 0.88,
          rotateY: -14,
          rotateZ: 2,
          zIndex: 20,
          opacity: 0.78,
          filter: 'brightness(82%)',
          pointerEvents: 'auto',
        }
      case -1:
        return {
          x: '-72%',
          scale: 0.88,
          rotateY: 14,
          rotateZ: -2,
          zIndex: 20,
          opacity: 0.78,
          filter: 'brightness(82%)',
          pointerEvents: 'auto',
        }
      case 2:
        return {
          x: '135%',
          scale: 0.76,
          rotateY: -22,
          rotateZ: 3.5,
          zIndex: 10,
          opacity: 0.45,
          filter: 'brightness(60%)',
          pointerEvents: 'auto',
        }
      case -2:
        return {
          x: '-135%',
          scale: 0.76,
          rotateY: 22,
          rotateZ: -3.5,
          zIndex: 10,
          opacity: 0.45,
          filter: 'brightness(60%)',
          pointerEvents: 'auto',
        }
      default:
        return {
          x: '185%',
          scale: 0.65,
          rotateY: -30,
          rotateZ: 5,
          zIndex: 5,
          opacity: 0,
          filter: 'brightness(40%)',
          pointerEvents: 'none',
        }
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
        Contains Capabilities Showcase, IDEAS INTO IMPACT, Process Cards, Team & Toolkit
        ========================================================================
      */}
      <div className="relative rounded-[26px] sm:rounded-[34px] overflow-hidden bg-[#0A0706] border border-white/10 shadow-[0_24px_65px_rgba(0,0,0,0.85)] text-white px-4 sm:px-8 lg:px-12 py-10 sm:py-16 lg:py-20">
        
        {/* Background Atmosphere Layer: Deep charcoal base, warm gradients & soft orange ambient light */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <img 
            src="/assets/bg.png" 
            alt="" 
            aria-hidden="true"
            className="w-full h-full object-cover object-center select-none opacity-30 mix-blend-screen"
            loading="lazy"
            decoding="async"
          />
          {/* Deep charcoal overlay maintaining text legibility while retaining warm amber atmosphere */}
          <div className="absolute inset-0 bg-[#0A0706]/90" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0706] via-[#0D0907]/60 to-[#0A0706]" />
          
          {/* Top ambient radial glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/3 w-[900px] lg:w-[1200px] h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(255,77,10,0.18)_0%,rgba(255,135,56,0.06)_45%,transparent_75%)] blur-[100px]" />
          
          {/* Center ambient glow behind active card */}
          <div className="absolute top-[35%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] lg:w-[900px] h-[450px] bg-[radial-gradient(circle_at_center,rgba(255,77,10,0.12)_0%,rgba(255,135,56,0.03)_50%,transparent_70%)] blur-[110px]" />
        </div>

        {/* Dramatic Layered Background Typography Watermark */}
        <div 
          aria-hidden="true" 
          className="absolute top-4 right-4 sm:right-10 pointer-events-none select-none opacity-[0.03] font-anton text-[clamp(4.5rem,14vw,13rem)] tracking-tight text-white uppercase leading-none overflow-hidden z-0"
        >
          SERVICES
        </div>

        {/* 
          ========================================================================
          1. Header: CAPABILITIES / WHAT WE DO + Editorial Headline & Narrative
          ========================================================================
        */}
        <motion.div 
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative z-10 mb-12 sm:mb-16"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-[760px]">
              <div className="flex items-center gap-2.5 mb-4">
                <span className="inline-block h-px w-8 bg-[#FF4D0A]" />
                <span className="font-mono text-[#FF8738] text-[11px] sm:text-[12px] font-bold tracking-widest uppercase">
                  CAPABILITIES / WHAT WE DO
                </span>
              </div>
              <h2 className="font-sans font-bold text-[34px] sm:text-[46px] lg:text-[56px] text-white tracking-tight leading-[1.08]">
                Everything we create moves your business forward.
              </h2>
            </div>
            
            <div className="max-w-[440px] lg:pb-2">
              <p className="font-mono text-white/75 text-[14px] sm:text-[15px] leading-relaxed">
                Six disciplines. One creative-tech studio. From building your identity to developing digital experiences and intelligent systems.
              </p>
            </div>
          </div>
        </motion.div>

        {/* 
          ========================================================================
          2. INTERACTIVE 3D CAPABILITIES SHOWCASE (Overlapping Perspective Carousel)
          Six horizontally arranged overlapping cards with active center focus,
          receding perspective on flanks, mouse/touch drag, and fluid spring transitions.
          ========================================================================
        */}
        <div className="relative z-10 mb-14 sm:mb-20">
          
          {/* Gestural 3D Stage Container */}
          <div className="relative w-full overflow-hidden py-6 sm:py-10">
            <motion.div
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(e, info) => {
                const threshold = 40
                if (info.offset.x < -threshold) {
                  nextCard()
                } else if (info.offset.x > threshold) {
                  prevCard()
                }
              }}
              className="relative w-full h-[450px] sm:h-[480px] flex items-center justify-center cursor-grab active:cursor-grabbing [perspective:1400px] select-none [transform-style:preserve-3d] touch-pan-y"
            >
              {disciplines.map((service, index) => {
                const offset = getOffset(index, activeIndex)
                const isCenter = offset === 0
                const style = getCardStyle(offset, isMobile)
                const IconComponent = service.icon

                return (
                  <motion.div
                    key={service.id}
                    animate={style}
                    transition={
                      shouldReduceMotion 
                        ? { duration: 0 } 
                        : { type: "spring", stiffness: 260, damping: 26 }
                    }
                    onClick={() => {
                      if (!isCenter) {
                        setActiveIndex(index)
                      } else {
                        onOpenContact && onOpenContact(`Service Inquiry: ${service.title}`)
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label={`${service.title} discipline. ${isCenter ? 'Active. Click to inquire.' : 'Click to select.'}`}
                    className={`absolute w-[290px] sm:w-[340px] lg:w-[370px] h-[390px] sm:h-[420px] rounded-2xl sm:rounded-[26px] p-6 sm:p-8 flex flex-col justify-between transition-colors duration-300 outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D0A] ${
                      isCenter
                        ? 'bg-[#15100E] border border-[#FF4D0A]/60 shadow-[0_24px_65px_rgba(0,0,0,0.9),0_0_35px_rgba(255,77,10,0.18)] cursor-pointer'
                        : 'bg-[#110C0A]/90 border border-white/[0.08] hover:border-white/20 shadow-[0_20px_45px_rgba(0,0,0,0.8)] cursor-pointer'
                    }`}
                  >
                    {/* Subtle ambient hover glow */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#FF4D0A]/[0.05] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-[inherit]" />

                    {/* Top Bar: Index + Directional Icon */}
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="font-mono text-[12px] sm:text-[13px] font-bold text-[#FF8738] tracking-widest">
                        {service.number}
                      </span>
                      <div className="text-white/40 group-hover:text-[#FF8738] transition-colors">
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </div>

                    {/* Center Icon & Graphic Accent */}
                    <div className="relative z-10 my-auto py-2">
                      <div 
                        className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                          isCenter 
                            ? 'bg-[#FF4D0A]/15 border border-[#FF4D0A]/40 text-[#FF8738] shadow-[0_0_20px_rgba(255,77,10,0.25)]' 
                            : 'bg-white/[0.04] border border-white/10 text-white/60'
                        }`}
                      >
                        <IconComponent className="w-6 h-6 sm:w-7 sm:h-7" strokeWidth={1.4} />
                      </div>
                      <div className="w-8 h-px bg-[#FF4D0A]/40 mt-4" />
                    </div>

                    {/* Title & Concise Description */}
                    <div className="relative z-10">
                      <h3 className="font-jaro text-[28px] sm:text-[32px] lg:text-[34px] uppercase tracking-wide text-white leading-tight mb-2">
                        {service.title}
                      </h3>
                      <p className="font-mono text-[13px] sm:text-[13.5px] text-white/75 leading-relaxed">
                        {service.desc}
                      </p>
                    </div>

                    {/* Bottom Status / Cue Bar */}
                    <div className="relative z-10 pt-3.5 border-t border-white/[0.08] mt-2 flex items-center justify-between font-mono text-[11px]">
                      {isCenter ? (
                        <>
                          <span className="text-[#FF8738] font-bold uppercase tracking-wider">
                            INQUIRE DISCIPLINE
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#FF8738]" />
                        </>
                      ) : (
                        <>
                          <span className="text-white/40 uppercase tracking-wider">
                            SELECT DISCIPLINE
                          </span>
                          <span className="text-white/40 font-bold">
                            0{index + 1}
                          </span>
                        </>
                      )}
                    </div>

                  </motion.div>
                )
              })}
            </motion.div>
          </div>

          {/* Interactive Navigation Controls & Progress Counter */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6 sm:mt-8 px-2 sm:px-6">
            
            {/* Left/Right Controls & Progress Dots */}
            <div className="flex items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={prevCard}
                aria-label="Previous discipline"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-white/10 bg-white/[0.03] hover:border-[#FF4D0A]/50 hover:bg-[#FF4D0A]/10 text-white flex items-center justify-center transition-all active:scale-95 outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D0A]"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Progress Indicator Pills */}
              <div className="flex items-center gap-1.5 sm:gap-2">
                {disciplines.map((d, i) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setActiveIndex(i)}
                    aria-label={`Go to discipline 0${i + 1} ${d.title}`}
                    className={`h-2 rounded-full transition-all duration-300 outline-none focus-visible:ring-1 focus-visible:ring-[#FF4D0A] ${
                      activeIndex === i 
                        ? 'w-8 bg-[#FF4D0A] shadow-[0_0_10px_#FF4D0A]' 
                        : 'w-2 bg-white/20 hover:bg-white/50'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={nextCard}
                aria-label="Next discipline"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-white/10 bg-white/[0.03] hover:border-[#FF4D0A]/50 hover:bg-[#FF4D0A]/10 text-white flex items-center justify-center transition-all active:scale-95 outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D0A]"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Counter Badge & Drag Instruction Hint */}
            <div className="flex items-center gap-4">
              <span className="font-mono text-[10px] sm:text-[11px] text-white/40 uppercase tracking-wider hidden sm:inline">
                Drag, swipe or click to navigate
              </span>
              <div className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 font-mono text-[12px] sm:text-[13px] text-white/80 font-bold">
                0{activeIndex + 1} / 06
              </div>
            </div>

          </div>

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
