import React, { useState, useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { 
  ArrowUpRight, 
  ChevronLeft, 
  ChevronRight 
} from 'lucide-react'
import ServiceModal from './ServiceModal'
import ImpactStorytelling from './ImpactStorytelling'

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
      tag: "IDENTITY & DIRECTION",
      bearing: "360° N",
      title: "Branding",
      desc: "Distinctive identities, brand strategy, visual systems and guidelines.",
      slugRoute: "/services/brand-identity-design",
    },
    {
      id: "design",
      index: "02",
      number: "02 / 06",
      tag: "CREATIVE & VISUAL",
      bearing: "060° NE",
      title: "Design",
      desc: "Digital visuals, creative campaigns, editorial design and visual communication.",
    },
    {
      id: "web-development",
      index: "03",
      number: "03 / 06",
      tag: "DIGITAL EXPERIENCES",
      bearing: "120° SE",
      title: "Web Development",
      desc: "High-performance websites, interactive experiences, responsive interfaces and CMS solutions.",
      slugRoute: "/services/web-design-development",
    },
    {
      id: "digital-marketing",
      index: "04",
      number: "04 / 06",
      tag: "GROWTH & REACH",
      bearing: "180° S",
      title: "Digital Marketing",
      desc: "Digital campaigns, audience growth, social media strategy and online visibility.",
    },
    {
      id: "content-creation",
      index: "05",
      number: "05 / 06",
      tag: "EDITORIAL & MEDIA",
      bearing: "240° SW",
      title: "Content Creation",
      desc: "Creative content, visual storytelling, social media assets and campaign production.",
    },
    {
      id: "ai-automation",
      index: "06",
      number: "06 / 06",
      tag: "SYSTEMS & WORKFLOWS",
      bearing: "300° NW",
      title: "AI & Automation",
      desc: "Intelligent workflows, AI-powered agents, business automation and connected systems.",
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

  // 3D overlapping perspective calculations (luxury restrained depth)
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
          x: '84%',
          scale: 0.92,
          rotateY: -6,
          rotateZ: 1,
          zIndex: 20,
          opacity: 0.65,
          filter: 'brightness(82%)',
          pointerEvents: 'auto',
        }
      }
      if (diff === -1) {
        return {
          x: '-84%',
          scale: 0.92,
          rotateY: 6,
          rotateZ: -1,
          zIndex: 20,
          opacity: 0.65,
          filter: 'brightness(82%)',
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

    // Desktop / Tablet 3D perspective: subtle, deliberate, highly readable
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
          x: '74%',
          scale: 0.91,
          rotateY: -10,
          rotateZ: 1.5,
          zIndex: 20,
          opacity: 0.88,
          filter: 'brightness(88%)',
          pointerEvents: 'auto',
        }
      case -1:
        return {
          x: '-74%',
          scale: 0.91,
          rotateY: 10,
          rotateZ: -1.5,
          zIndex: 20,
          opacity: 0.88,
          filter: 'brightness(88%)',
          pointerEvents: 'auto',
        }
      case 2:
        return {
          x: '138%',
          scale: 0.82,
          rotateY: -16,
          rotateZ: 2.5,
          zIndex: 10,
          opacity: 0.62,
          filter: 'brightness(74%)',
          pointerEvents: 'auto',
        }
      case -2:
        return {
          x: '-138%',
          scale: 0.82,
          rotateY: 16,
          rotateZ: -2.5,
          zIndex: 10,
          opacity: 0.62,
          filter: 'brightness(74%)',
          pointerEvents: 'auto',
        }
      default:
        return {
          x: '185%',
          scale: 0.72,
          rotateY: -20,
          rotateZ: 3,
          zIndex: 5,
          opacity: 0,
          filter: 'brightness(50%)',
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
    <section id="services" className="relative py-8 sm:py-16 xl:py-20 px-2 sm:px-4 lg:px-6 xl:px-8 2xl:px-12 max-w-[1720px] 2xl:max-w-[1820px] mx-auto scroll-mt-28 select-none">
      
      {/* 
        ========================================================================
        Figma Frame 7: Unified Master Card [1382 x 2449 px]
        Contains Capabilities Showcase, IDEAS INTO IMPACT, Process Cards, Team & Toolkit
        ========================================================================
      */}
      <div className="relative rounded-[26px] sm:rounded-[34px] overflow-hidden bg-[#080808] border border-white/[0.06] shadow-[0_24px_60px_rgba(0,0,0,0.95)] text-[#F5F1ED] px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 py-10 sm:py-16 lg:py-20 xl:py-24">
        
        {/* Pure deep near-black luxury atmosphere with subtle tonal variation — zero radial glows */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden bg-[#080808]">
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B0A09] via-[#080808] to-[#050505]" />
        </div>

        {/* Dramatic Layered Background Typography Watermark */}
        <div 
          aria-hidden="true" 
          className="absolute top-4 right-4 sm:right-10 pointer-events-none select-none opacity-[0.018] font-anton text-[clamp(4.5rem,14vw,13rem)] tracking-tight text-white uppercase leading-none overflow-hidden z-0"
        >
          SERVICES
        </div>

        {/* 
          ========================================================================
          1. Header: CAPABILITIES / WHAT WE DO + Editorial Headline & Narrative
          ========================================================================
        */}
        <motion.div 
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mb-12 sm:mb-16"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-[740px] xl:max-w-[860px] 2xl:max-w-[960px]">
              <motion.div 
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10, letterSpacing: '0.26em' }}
                whileInView={{ opacity: 1, y: 0, letterSpacing: '0.18em' }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-2.5 mb-4"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D0A]" />
                <span className="font-mono text-[#FF8738] text-[11px] sm:text-[12px] font-semibold tracking-[0.18em] uppercase">
                  CAPABILITIES / WHAT WE DO
                </span>
              </motion.div>
              <h2 className="font-hammer text-[34px] sm:text-[46px] lg:text-[54px] xl:text-[62px] 2xl:text-[70px] text-[#F5F1ED] tracking-tight leading-[1.06] overflow-hidden">
                <span className="sr-only">Everything we create moves your business forward.</span>
                <span aria-hidden="true" className="block overflow-hidden">
                  <motion.span
                    initial={shouldReduceMotion ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }}
                    whileInView={{ y: '0%', opacity: 1 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                    className="block"
                  >
                    Everything we create
                  </motion.span>
                </span>
                <span aria-hidden="true" className="block overflow-hidden pt-1">
                  <motion.span
                    initial={shouldReduceMotion ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }}
                    whileInView={{ y: '0%', opacity: 1 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                    className="block text-[#FF8738]"
                  >
                    moves your business forward.
                  </motion.span>
                </span>
              </h2>
            </div>
            
            <div className="max-w-[420px] xl:max-w-[480px] lg:pb-2">
              <motion.p 
                initial={shouldReduceMotion ? { y: 0, opacity: 1 } : { y: 16, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.7, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="font-mono text-white/60 text-[13.5px] sm:text-[14px] xl:text-[15px] leading-relaxed"
              >
                Six disciplines. One creative-tech studio. From building your identity to developing digital experiences and intelligent systems.
              </motion.p>
            </div>
          </div>
        </motion.div>

        {/* 
          ========================================================================
          2. INTERACTIVE 3D CAPABILITIES SHOWCASE (Overlapping Perspective Carousel)
          Typography-led, tactile art-directed cards with subtle compass branding details.
          ========================================================================
        */}
        <div className="relative z-10 mb-14 sm:mb-20">
          
          {/* Gestural 3D Stage Container */}
          <div className="relative w-full overflow-hidden py-6 sm:py-10">
            <motion.div
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.15}
              onDragEnd={(e, info) => {
                const threshold = 40
                if (info.offset.x < -threshold) {
                  nextCard()
                } else if (info.offset.x > threshold) {
                  prevCard()
                }
              }}
              className="relative w-full h-[470px] sm:h-[500px] xl:h-[540px] 2xl:h-[580px] flex items-center justify-center cursor-grab active:cursor-grabbing [perspective:1400px] select-none [transform-style:preserve-3d] touch-pan-y"
            >
              {disciplines.map((service, index) => {
                const offset = getOffset(index, activeIndex)
                const isCenter = offset === 0
                const style = getCardStyle(offset, isMobile)

                return (
                  <motion.div
                    key={service.id}
                    animate={style}
                    transition={
                       shouldReduceMotion 
                        ? { duration: 0 } 
                        : { duration: 0.52, ease: [0.22, 1, 0.36, 1] }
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
                    className={`absolute w-[290px] sm:w-[340px] lg:w-[375px] xl:w-[410px] 2xl:w-[440px] h-[410px] sm:h-[440px] xl:h-[475px] 2xl:h-[510px] rounded-2xl sm:rounded-[24px] p-6 sm:p-8 xl:p-9 flex flex-col justify-between transition-colors duration-300 outline-none focus-visible:ring-1 focus-visible:ring-white/40 select-none ${
                      isCenter
                        ? 'bg-[#151311] border border-white/[0.12] hover:border-white/20 shadow-[0_24px_50px_rgba(0,0,0,0.85)] cursor-pointer'
                        : 'bg-[#11100F] border border-white/[0.05] hover:border-white/12 shadow-[0_16px_36px_rgba(0,0,0,0.6)] cursor-pointer'
                    }`}
                  >
                    {/* Top Bar: Editorial Discipline Index & Subtle Compass Bearing Coordinate */}
                    <div className="relative z-10 flex items-center justify-between pb-3 border-b border-white/[0.05]">
                      <span className={`font-mono text-[10px] sm:text-[11px] font-semibold tracking-[0.2em] uppercase ${
                        isCenter ? 'text-[#FF8738]' : 'text-white/40'
                      }`}>
                        DISCIPLINE {service.number}
                      </span>
                      <span className="font-mono text-[10px] sm:text-[11px] tracking-widest text-white/30 uppercase">
                        [ {service.bearing} ]
                      </span>
                    </div>

                    {/* Middle: Typography-led Editorial Core (No generic icons) */}
                    <div className="relative z-10 my-auto py-2">
                      <div className="flex items-baseline justify-between">
                        {/* Monumental, elegant discipline number */}
                        <span className={`font-hammer text-[54px] sm:text-[66px] lg:text-[76px] xl:text-[84px] leading-none tracking-tighter transition-colors duration-300 ${
                          isCenter ? 'text-white/90' : 'text-white/20'
                        }`}>
                          {service.index}
                        </span>

                        {/* Custom Compass-inspired directional marker (Active Card Only) */}
                        {isCenter ? (
                          <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.25em] text-[#FF8738] uppercase">
                            <span className="w-4 h-px bg-[#FF4D0A]" />
                            <span>DIRECT BEARING</span>
                          </div>
                        ) : (
                          <div className="w-1.5 h-1.5 rounded-full bg-white/10" />
                        )}
                      </div>

                      {/* Small editorial classification label */}
                      <div className="mt-2 font-mono text-[10px] sm:text-[11px] tracking-[0.22em] text-[#FF8738] uppercase font-medium">
                        {service.tag}
                      </div>
                    </div>

                    {/* Lower: Service Title & Concise Description with Clipping Mask & Hover Text Shift */}
                    <div className="relative z-10">
                      <div className="overflow-hidden">
                        <motion.h3 
                          initial={shouldReduceMotion ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }}
                          animate={{ y: '0%', opacity: 1 }}
                          transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                          className="font-hammer text-[24px] sm:text-[28px] lg:text-[30px] xl:text-[34px] uppercase text-[#F5F1ED] tracking-wide leading-tight mb-2.5 group-hover:translate-x-1.5 transition-transform duration-300"
                        >
                          {service.title}
                        </motion.h3>
                      </div>
                      <p className="font-mono text-[12.5px] sm:text-[13px] text-white/60 leading-relaxed font-normal">
                        {service.desc}
                      </p>
                    </div>

                    {/* Bottom: Refined Interaction Area */}
                    <div className="relative z-10 pt-3.5 border-t border-white/[0.06] mt-4 flex items-center justify-between font-mono text-[11px]">
                      {isCenter ? (
                        <>
                          <span className="text-[#FF8738] font-medium tracking-wider uppercase flex items-center gap-1.5 group-hover:text-[#ff6224] transition-colors">
                            <span>EXPLORE DISCIPLINE</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </span>
                          <span className="text-white/30 text-[10px] tracking-widest">[ INQUIRE ]</span>
                        </>
                      ) : (
                        <>
                          <span className="text-white/40 tracking-wider uppercase group-hover:text-white/70 transition-colors">
                            SELECT DISCIPLINE
                          </span>
                          <span className="text-white/25 font-mono text-[10px]">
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
            
            {/* Left/Right Controls & Progress Indicators */}
            <div className="flex items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={prevCard}
                aria-label="Previous discipline"
                className="w-10 h-10 rounded-full border border-white/[0.08] bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.05] text-white/70 hover:text-white flex items-center justify-center transition-all active:scale-95 outline-none focus-visible:ring-1 focus-visible:ring-white/40"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {/* Progress Indicator Pills */}
              <div className="flex items-center gap-1.5 sm:gap-2">
                {disciplines.map((d, i) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setActiveIndex(i)}
                    aria-label={`Go to discipline 0${i + 1} ${d.title}`}
                    className={`h-1.5 rounded-full transition-all duration-300 outline-none focus-visible:ring-1 focus-visible:ring-white/40 ${
                      activeIndex === i 
                        ? 'w-7 bg-[#FF4D0A]' 
                        : 'w-1.5 bg-white/20 hover:bg-white/40'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={nextCard}
                aria-label="Next discipline"
                className="w-10 h-10 rounded-full border border-white/[0.08] bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.05] text-white/70 hover:text-white flex items-center justify-center transition-all active:scale-95 outline-none focus-visible:ring-1 focus-visible:ring-white/40"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Counter Badge & Drag Instruction Hint */}
            <div className="flex items-center gap-4">
              <span className="font-mono text-[10px] sm:text-[11px] text-white/35 uppercase tracking-widest hidden sm:inline">
                Drag, swipe or click to navigate
              </span>
              <div className="px-3 py-1 rounded-full bg-white/[0.02] border border-white/[0.08] font-mono text-[11px] sm:text-[12px] text-white/75 tracking-wider">
                0{activeIndex + 1} / 06
              </div>
            </div>

          </div>

        </div>

        {/* 3. Pinned Scroll-Driven Storytelling Narrative (GSAP ScrollTrigger) */}
        <ImpactStorytelling />

        {/* 4. Methodology & Process Grid: 3 Stats Badges + [01] OUR APPROACH + [02] HOW WE WORK */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 xl:gap-8 items-stretch mb-10 sm:mb-14">
          
          {/* Left Column: 3 Stacked Badges (03, 03, ∞) */}
          <div className="lg:col-span-3 flex flex-row lg:flex-col gap-3.5 sm:gap-4 xl:gap-5 justify-between">
            {stats.map((s, idx) => (
              <motion.div 
                key={idx}
                initial={shouldReduceMotion ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 35, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.65, delay: shouldReduceMotion ? 0 : idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="flex-1 p-4 sm:p-5 xl:p-6 rounded-2xl bg-[#11100F] border border-white/[0.06] hover:border-white/20 hover:-translate-y-1.5 flex flex-col justify-center items-center text-center shadow-lg hover:shadow-[0_16px_36px_rgba(0,0,0,0.8)] transition-all duration-300 group"
              >
                <div className="font-mono text-[32px] sm:text-[40px] lg:text-[46px] xl:text-[52px] font-normal text-white group-hover:text-[#FF8738] transition-colors leading-none mb-1">
                  {s.value}
                </div>
                <div className="font-mono text-[11px] sm:text-[12px] xl:text-[13px] text-white/70 tracking-wide">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Center Card: [ 01 ] OUR APPROACH (lg:col-span-4) */}
          <motion.div 
            initial={shouldReduceMotion ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 40, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.75, delay: shouldReduceMotion ? 0 : 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 relative rounded-2xl sm:rounded-3xl p-5 sm:p-7 xl:p-8 2xl:p-10 bg-[#11100F] border border-white/[0.06] hover:border-white/20 hover:-translate-y-1.5 shadow-xl hover:shadow-[0_24px_50px_rgba(0,0,0,0.85)] flex flex-col justify-between transition-all duration-300"
          >
            <div>
              <div className="inline-block px-3 py-1 rounded-md bg-white/[0.04] text-[#FF8738] font-mono text-[11px] sm:text-[12px] tracking-wider mb-3.5 border border-white/[0.08]">
                [ 01 ] OUR APPROACH
              </div>

              <h3 className="font-hammer text-[24px] sm:text-[28px] lg:text-[30px] xl:text-[34px] leading-tight text-white mb-2 uppercase overflow-hidden">
                <span className="sr-only">Your vision. Our execution.</span>
                <span aria-hidden="true" className="block overflow-hidden">
                  <motion.span
                    initial={shouldReduceMotion ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }}
                    whileInView={{ y: '0%', opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                    className="block"
                  >
                    Your vision.
                  </motion.span>
                </span>
                <span aria-hidden="true" className="block overflow-hidden pt-0.5">
                  <motion.span
                    initial={shouldReduceMotion ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }}
                    whileInView={{ y: '0%', opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                    className="block text-[#FF8738]"
                  >
                    Our execution.
                  </motion.span>
                </span>
              </h3>

              <div className="w-8 h-px bg-[#FF4D0A] my-3" />

              <p className="font-mono text-[12px] sm:text-[13px] xl:text-[14px] text-white/70 leading-relaxed mb-5">
                We take the time to understand your business, audience, and goals before shaping a digital experience around them. Collaborating seamlessly with founders and teams across India through structured remote sprints.
              </p>
            </div>

            {/* Approach Pillars */}
            <div className="space-y-2 xl:space-y-2.5">
              {approachPillars.map((pillar, i) => (
                <div 
                  key={i}
                  className="p-2.5 sm:p-3 xl:p-3.5 rounded-xl bg-black/40 border border-white/[0.05] hover:border-white/15 transition-all text-left"
                >
                  <div className="flex items-center gap-2 text-white font-mono text-[11px] sm:text-[12px] font-bold tracking-wider">
                    <span className="text-[#FF4D0A]">|</span>
                    <span>{pillar.title}</span>
                  </div>
                  <p className="font-mono text-[10px] sm:text-[11px] xl:text-[11.5px] text-white/60 mt-0.5 pl-3 leading-snug">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Card: [ 02 ] HOW WE WORK (lg:col-span-5) */}
          <motion.div 
            initial={shouldReduceMotion ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 40, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.75, delay: shouldReduceMotion ? 0 : 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative rounded-2xl sm:rounded-3xl p-5 sm:p-7 xl:p-8 2xl:p-10 bg-[#11100F] border border-white/[0.06] hover:border-white/20 hover:-translate-y-1.5 shadow-xl hover:shadow-[0_24px_50px_rgba(0,0,0,0.85)] flex flex-col justify-between transition-all duration-300"
          >
            <div>
              <div className="inline-block px-3 py-1 rounded-md bg-white/[0.04] text-[#FF8738] font-mono text-[11px] sm:text-[12px] tracking-wider mb-3.5 border border-white/[0.08]">
                [ 02 ] HOW WE WORK
              </div>

              <h3 className="font-hammer text-[24px] sm:text-[28px] lg:text-[30px] xl:text-[34px] leading-tight text-white mb-2 uppercase overflow-hidden">
                <span className="sr-only">A clear process. From idea to launch.</span>
                <span aria-hidden="true" className="block overflow-hidden">
                  <motion.span
                    initial={shouldReduceMotion ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }}
                    whileInView={{ y: '0%', opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                    className="block"
                  >
                    A clear process.
                  </motion.span>
                </span>
                <span aria-hidden="true" className="block overflow-hidden pt-0.5">
                  <motion.span
                    initial={shouldReduceMotion ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }}
                    whileInView={{ y: '0%', opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                    className="block text-[#FF8738]"
                  >
                    From idea to launch.
                  </motion.span>
                </span>
              </h3>

              <div className="w-8 h-px bg-[#FF4D0A] my-3" />

              <p className="font-mono text-[12px] sm:text-[13px] xl:text-[14px] text-white/70 leading-relaxed mb-4">
                Four step, structured, iterative, and clear at every step.
              </p>
            </div>

            {/* Steps List with Rhythmic Staggered Reveal */}
            <div className="space-y-2">
              {steps.map((st, i) => (
                <motion.div 
                  key={i}
                  initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: shouldReduceMotion ? 0 : 0.1 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="p-2.5 sm:p-3 rounded-xl bg-black/40 border border-white/[0.05] hover:border-white/15 transition-all flex items-start gap-3 group/step"
                >
                  <motion.span 
                    initial={shouldReduceMotion ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: shouldReduceMotion ? 0 : 0.16 + i * 0.08 }}
                    className="font-mono text-[#FF8738] font-bold text-[12px] sm:text-[13px] pt-0.5 group-hover/step:translate-x-0.5 transition-transform"
                  >
                    {st.num}
                  </motion.span>
                  <div>
                    <motion.h4 
                      initial={shouldReduceMotion ? { x: 0, opacity: 1 } : { x: -8, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : 0.22 + i * 0.08 }}
                      className="font-mono text-[11px] sm:text-[12px] font-bold text-white tracking-wide group-hover/step:text-[#FF8738] transition-colors"
                    >
                      {st.title}
                    </motion.h4>
                    <motion.p 
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : 0.28 + i * 0.08 }}
                      className="font-mono text-[10px] sm:text-[11px] text-white/60 mt-0.5 leading-snug"
                    >
                      {st.desc}
                    </motion.p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>

        {/* 
          ========================================================================
          5. Inner Container: Team & Everyday Toolkit (Figma Rectangle 15)
          ========================================================================
        */}
        <div id="about" className="relative z-10 rounded-[22px] sm:rounded-[28px] p-5 sm:p-8 lg:p-10 xl:p-12 bg-[#0D0C0B] border border-white/[0.06] shadow-2xl scroll-mt-28">
          
          {/* 3 Team Member Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 xl:gap-8 mb-10 sm:mb-14 xl:mb-16">
            {teamMembers.map((member, idx) => (
              <motion.div
                key={idx}
                initial={shouldReduceMotion ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 45, scale: 0.985 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.75, delay: shouldReduceMotion ? 0 : idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="group relative rounded-2xl overflow-hidden bg-black/50 border border-white/[0.08] hover:border-[#FF4D0A]/50 hover:-translate-y-2 shadow-xl hover:shadow-[0_24px_50px_rgba(0,0,0,0.9)] transition-all duration-500 flex flex-col"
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
                <div className="p-4 sm:p-5 xl:p-6 pt-2 flex flex-col items-start bg-black/60">
                  <h4 className="font-mono text-[18px] sm:text-[20px] xl:text-[22px] font-bold text-white group-hover:text-[#FF8738] transition-colors">
                    {member.name}
                  </h4>
                  <p className="font-mono text-[11px] xl:text-[12px] text-white/70 tracking-wider uppercase mt-1">
                    {member.role}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Typography Banner */}
          <div className="text-center max-w-[900px] xl:max-w-[1080px] mx-auto mb-10 sm:mb-12 xl:mb-16">
            <h3 className="font-mono text-[22px] sm:text-[30px] lg:text-[36px] xl:text-[44px] 2xl:text-[50px] font-bold text-white uppercase tracking-tight leading-tight mb-2.5">
              WE MAKE IDEAS<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#FF8738] to-[#FF4D0A]">
                IMPOSSIBLE TO IGNORE
              </span>
            </h3>
            <p className="font-mono text-[12px] sm:text-[14px] lg:text-[15px] xl:text-[16px] text-white/75 font-normal leading-relaxed max-w-[760px] xl:max-w-[880px] mx-auto">
              An independent creative studio engineering distinctive brand identities, high-performance websites, and digital products for founders and ambitious brands across India and global markets.
            </p>
          </div>

          {/* Everyday Toolkit Bar matching Figma Group 9 with Infinite Scrolling Marquee */}
          <motion.div 
            initial={shouldReduceMotion ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 35, scale: 0.99 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative rounded-2xl p-5 sm:p-6 xl:p-8 bg-black/60 border border-white/[0.08] hover:border-white/18 hover:-translate-y-1 flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-6 xl:gap-8 shadow-lg hover:shadow-[0_20px_45px_rgba(0,0,0,0.85)] transition-all duration-300 overflow-hidden"
          >
            <div className="flex-shrink-0 lg:max-w-[340px] xl:max-w-[380px]">
              <h4 className="font-mono text-[16px] sm:text-[18px] xl:text-[20px] font-bold text-white">
                Our Everyday Toolkit
              </h4>
              <p className="font-mono text-[11px] sm:text-[12px] xl:text-[13px] text-white/70 mt-1 max-w-[340px] xl:max-w-[380px]">
                The tools behind our process, from the first sketch to the final launch.
              </p>
            </div>

            {/* Seamless Infinite Marquee Track */}
            <div className="relative w-full lg:max-w-[560px] xl:max-w-[720px] 2xl:max-w-[850px] overflow-hidden select-none py-1">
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
          </motion.div>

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
