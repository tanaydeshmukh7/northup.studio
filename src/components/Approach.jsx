import React, { useState, useEffect, useRef } from 'react'
import { 
  motion, 
  useReducedMotion, 
  useScroll, 
  useTransform, 
  useMotionValueEvent 
} from 'framer-motion'
import { 
  ArrowUpRight, 
  ChevronLeft, 
  ChevronRight 
} from 'lucide-react'
import ServiceModal from './ServiceModal'

export default function Approach({ onOpenContact, onNavigate }) {
  const shouldReduceMotion = useReducedMotion()

  // Active discipline card index (0 to 5)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isMobile, setIsMobile] = useState(false)

  // Cinematic Scroll Storytelling state & refs
  const storyContainerRef = useRef(null)
  const [activeStoryStage, setActiveStoryStage] = useState(1)

  const { scrollYProgress: storyScrollProgress } = useScroll({
    target: storyContainerRef,
    offset: ["start start", "end end"]
  })

  useMotionValueEvent(storyScrollProgress, "change", (latest) => {
    if (latest < 0.33) {
      setActiveStoryStage(1)
    } else if (latest < 0.66) {
      setActiveStoryStage(2)
    } else {
      setActiveStoryStage(3)
    }
  })

  // Stage 1: Active 0.0 -> 0.33 (peak around 0.12)
  const opacity1 = useTransform(storyScrollProgress, [0.0, 0.05, 0.25, 0.33], [0.3, 1, 1, 0])
  const y1 = useTransform(storyScrollProgress, [0.0, 0.05, 0.25, 0.33], [20, 0, 0, -20])

  // Stage 2: Active 0.33 -> 0.66 (peak around 0.48)
  const opacity2 = useTransform(storyScrollProgress, [0.33, 0.41, 0.58, 0.66], [0, 1, 1, 0])
  const y2 = useTransform(storyScrollProgress, [0.33, 0.41, 0.58, 0.66], [20, 0, 0, -20])

  // Stage 3: Active 0.66 -> 1.0 (peak around 0.82)
  const opacity3 = useTransform(storyScrollProgress, [0.66, 0.74, 0.90, 0.98], [0, 1, 1, 0])
  const y3 = useTransform(storyScrollProgress, [0.66, 0.74, 0.90, 0.98], [20, 0, 0, -20])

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

  // Cinematic Scroll Storytelling 3-Stage Narrative
  const storyStages = [
    {
      stage: "01",
      tag: "THE PROMISE",
      headlineLead: "YOUR BRAND'S ",
      headlineAccent: "NEXT ERA",
      headlineTrail: " STARTS HERE.",
      supporting: "You bring the vision. We bring the thinking, creativity and execution to make it real."
    },
    {
      stage: "02",
      tag: "THE APPROACH",
      headlineLead: "GOOD TASTE. ",
      headlineAccent: "SOLID STRATEGY.",
      headlineTrail: " ZERO SHORTCUTS.",
      supporting: "We believe great work comes from understanding the problem, challenging ordinary ideas and caring about every detail."
    },
    {
      stage: "03",
      tag: "THE OUTCOME",
      headlineLead: "NOT JUST MADE TO LOOK GOOD. ",
      headlineAccent: "BUILT TO WORK.",
      headlineTrail: "",
      supporting: "From distinctive identities to digital experiences and intelligent systems, we create things that move businesses forward."
    }
  ]

  // Three Sequential Information Cards (Revealed after Story Sequence)
  const infoCards = [
    {
      num: "01",
      tag: "[ 01 ] OUR APPROACH",
      titleLead: "Your vision.",
      titleAccent: "Our execution.",
      desc: "We take time to understand your business, audience and goals before creating a direction."
    },
    {
      num: "02",
      tag: "[ 02 ] HOW WE WORK",
      titleLead: "A clear process.",
      titleAccent: "From idea to launch.",
      desc: "Every project moves through thoughtful planning, creative execution and careful delivery."
    },
    {
      num: "03",
      tag: "[ 03 ] WHAT YOU GET",
      titleLead: "Work that",
      titleAccent: "keeps working.",
      desc: "We build brands, websites and digital systems designed to create lasting value."
    }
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
      <div className="relative rounded-[26px] sm:rounded-[34px] overflow-hidden bg-[#080808] border border-white/[0.06] shadow-[0_24px_60px_rgba(0,0,0,0.95)] text-[#F5F1ED] px-4 sm:px-8 lg:px-12 py-10 sm:py-16 lg:py-20">
        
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
            <div className="max-w-[740px]">
              <div className="flex items-center gap-2.5 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D0A]" />
                <span className="font-mono text-[#FF8738] text-[11px] sm:text-[12px] font-semibold tracking-[0.18em] uppercase">
                  CAPABILITIES / WHAT WE DO
                </span>
              </div>
              <h2 className="font-hammer text-[34px] sm:text-[46px] lg:text-[54px] text-[#F5F1ED] tracking-tight leading-[1.06]">
                Everything we create moves your business forward.
              </h2>
            </div>
            
            <div className="max-w-[420px] lg:pb-2">
              <p className="font-mono text-white/60 text-[13.5px] sm:text-[14px] leading-relaxed">
                Six disciplines. One creative-tech studio. From building your identity to developing digital experiences and intelligent systems.
              </p>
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
              className="relative w-full h-[470px] sm:h-[500px] flex items-center justify-center cursor-grab active:cursor-grabbing [perspective:1400px] select-none [transform-style:preserve-3d] touch-pan-y"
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
                    className={`absolute w-[290px] sm:w-[340px] lg:w-[375px] h-[410px] sm:h-[440px] rounded-2xl sm:rounded-[24px] p-6 sm:p-8 flex flex-col justify-between transition-colors duration-300 outline-none focus-visible:ring-1 focus-visible:ring-white/40 select-none ${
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
                        <span className={`font-hammer text-[54px] sm:text-[66px] lg:text-[76px] leading-none tracking-tighter transition-colors duration-300 ${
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

                    {/* Lower: Service Title & Concise Description */}
                    <div className="relative z-10">
                      <h3 className="font-hammer text-[24px] sm:text-[28px] lg:text-[30px] uppercase text-[#F5F1ED] tracking-wide leading-tight mb-2.5">
                        {service.title}
                      </h3>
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

        {/* 
          ========================================================================
          3. CINEMATIC SCROLL STORYTELLING SEQUENCE
          Three distinct stages pinned and progressing with scroll:
          Stage 01: YOUR BRAND'S NEXT ERA STARTS HERE.
          Stage 02: GOOD TASTE. SOLID STRATEGY. ZERO SHORTCUTS.
          Stage 03: NOT JUST MADE TO LOOK GOOD. BUILT TO WORK.
          ========================================================================
        */}
        {isMobile ? (
          /* Mobile Viewport: Natural, comfortable vertical editorial sequence */
          <div className="relative z-10 my-10 sm:my-14 space-y-14">
            {storyStages.map((stage) => (
              <motion.div
                key={stage.stage}
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col gap-3.5 pb-10 border-b border-white/[0.06] last:border-b-0"
              >
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D0A]" />
                  <span className="font-mono text-[#FF8738] text-[11px] font-semibold tracking-[0.2em] uppercase">
                    STAGE {stage.stage} — {stage.tag}
                  </span>
                </div>
                <h3 className="font-anton text-[clamp(2.4rem,8.5vw,3.8rem)] leading-[0.92] uppercase tracking-wide text-[#F5F1ED]">
                  {stage.headlineLead}
                  <span className="text-[#FF8738]">{stage.headlineAccent}</span>
                  {stage.headlineTrail}
                </h3>
                <p className="font-mono text-white/70 text-[13.5px] leading-relaxed max-w-[520px]">
                  {stage.supporting}
                </p>
              </motion.div>
            ))}
          </div>
        ) : (
          /* Desktop & Tablet: Pinned cinematic scroll track */
          <div ref={storyContainerRef} className="relative z-10 h-[260vh] -mx-4 sm:-mx-8 lg:-mx-12 px-4 sm:px-8 lg:px-12">
            <div className="sticky top-12 sm:top-16 lg:top-20 h-[80vh] min-h-[500px] flex flex-col justify-between py-6 sm:py-8 select-none">
              
              {/* Pinned Stage Header / Progress tracker */}
              <div className="flex items-center justify-between pb-5 border-b border-white/[0.06]">
                <div className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D0A]" />
                  <span className="font-mono text-[#FF8738] text-[11px] sm:text-[12px] font-semibold tracking-[0.22em] uppercase">
                    EDITORIAL STORY SEQUENCE
                  </span>
                </div>
                
                {/* Stage indicator badges */}
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    {[1, 2, 3].map((s) => (
                      <div
                        key={s}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          activeStoryStage === s 
                            ? 'w-8 bg-[#FF4D0A]' 
                            : 'w-2 bg-white/20'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-mono text-[11px] sm:text-[12px] text-white/60 tracking-wider">
                    0{activeStoryStage} / 03
                  </span>
                </div>
              </div>

              {/* Central Dynamic Stage Canvas */}
              <div className="relative w-full h-[380px] sm:h-[420px] flex items-center">
                
                {/* Stage 01 */}
                <motion.div
                  style={{ opacity: opacity1, y: y1, pointerEvents: activeStoryStage === 1 ? 'auto' : 'none' }}
                  className="absolute inset-x-0 flex flex-col justify-center"
                >
                  <div className="flex items-center gap-2 font-mono text-[#FF8738] text-[11px] sm:text-[12px] font-semibold tracking-[0.22em] uppercase mb-4">
                    <span className="w-4 h-px bg-[#FF4D0A]" />
                    <span>STAGE 01 — THE PROMISE</span>
                  </div>
                  <h3 className="font-anton text-[clamp(2.8rem,6.8vw,6.4rem)] leading-[0.92] uppercase tracking-wide text-[#F5F1ED] drop-shadow-sm mb-6 max-w-[1100px]">
                    YOUR BRAND'S <span className="text-[#FF8738]">NEXT ERA</span> STARTS HERE.
                  </h3>
                  <p className="font-mono text-white/70 text-[14px] sm:text-[16px] lg:text-[18px] leading-relaxed max-w-[640px]">
                    You bring the vision. We bring the thinking, creativity and execution to make it real.
                  </p>
                </motion.div>

                {/* Stage 02 */}
                <motion.div
                  style={{ opacity: opacity2, y: y2, pointerEvents: activeStoryStage === 2 ? 'auto' : 'none' }}
                  className="absolute inset-x-0 flex flex-col justify-center"
                >
                  <div className="flex items-center gap-2 font-mono text-[#FF8738] text-[11px] sm:text-[12px] font-semibold tracking-[0.22em] uppercase mb-4">
                    <span className="w-4 h-px bg-[#FF4D0A]" />
                    <span>STAGE 02 — THE APPROACH</span>
                  </div>
                  <h3 className="font-anton text-[clamp(2.8rem,6.8vw,6.4rem)] leading-[0.92] uppercase tracking-wide text-[#F5F1ED] drop-shadow-sm mb-6 max-w-[1100px]">
                    GOOD TASTE. <span className="text-[#FF8738]">SOLID STRATEGY.</span> ZERO SHORTCUTS.
                  </h3>
                  <p className="font-mono text-white/70 text-[14px] sm:text-[16px] lg:text-[18px] leading-relaxed max-w-[640px]">
                    We believe great work comes from understanding the problem, challenging ordinary ideas and caring about every detail.
                  </p>
                </motion.div>

                {/* Stage 03 */}
                <motion.div
                  style={{ opacity: opacity3, y: y3, pointerEvents: activeStoryStage === 3 ? 'auto' : 'none' }}
                  className="absolute inset-x-0 flex flex-col justify-center"
                >
                  <div className="flex items-center gap-2 font-mono text-[#FF8738] text-[11px] sm:text-[12px] font-semibold tracking-[0.22em] uppercase mb-4">
                    <span className="w-4 h-px bg-[#FF4D0A]" />
                    <span>STAGE 03 — THE OUTCOME</span>
                  </div>
                  <h3 className="font-anton text-[clamp(2.8rem,6.8vw,6.4rem)] leading-[0.92] uppercase tracking-wide text-[#F5F1ED] drop-shadow-sm mb-6 max-w-[1100px]">
                    NOT JUST MADE TO LOOK GOOD. <span className="text-[#FF8738]">BUILT TO WORK.</span>
                  </h3>
                  <p className="font-mono text-white/70 text-[14px] sm:text-[16px] lg:text-[18px] leading-relaxed max-w-[640px]">
                    From distinctive identities to digital experiences and intelligent systems, we create things that move businesses forward.
                  </p>
                </motion.div>

              </div>

              {/* Bottom Scroll Cue */}
              <div className="flex items-center justify-between pt-4 border-t border-white/[0.05] font-mono text-[11px] text-white/40">
                <span className="uppercase tracking-widest">SCROLL TO ADVANCE NARRATIVE</span>
                <span className="text-[#FF8738] uppercase tracking-wider">STAGE 0{activeStoryStage}</span>
              </div>

            </div>
          </div>
        )}

        {/* 
          ========================================================================
          4. Three Information Cards: Revealed after storytelling sequence
          01 — OUR APPROACH | 02 — HOW WE WORK | 03 — WHAT YOU GET
          ========================================================================
        */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mb-12 sm:mb-16">
          {infoCards.map((card, idx) => (
            <motion.div
              key={card.num}
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ 
                duration: 0.52, 
                delay: idx * 0.14, 
                ease: [0.22, 1, 0.36, 1] 
              }}
              className="relative rounded-2xl sm:rounded-3xl p-6 sm:p-8 bg-[#11100F] border border-white/[0.06] hover:border-white/15 shadow-xl flex flex-col justify-between transition-colors group"
            >
              <div>
                {/* Header Tag */}
                <div className="inline-block px-3 py-1 rounded-md bg-white/[0.04] text-[#FF8738] font-mono text-[11px] sm:text-[12px] tracking-wider mb-4 border border-white/[0.08]">
                  {card.tag}
                </div>

                {/* Headline */}
                <h3 className="font-hammer text-[24px] sm:text-[28px] lg:text-[30px] leading-tight text-white mb-2 uppercase">
                  {card.titleLead}<br />
                  <span className="text-[#FF8738]">{card.titleAccent}</span>
                </h3>

                {/* Refined Orange Separator */}
                <div className="w-8 h-px bg-[#FF4D0A] my-4" />

                {/* Description */}
                <p className="font-mono text-[12.5px] sm:text-[13.5px] text-white/70 leading-relaxed">
                  {card.desc}
                </p>
              </div>

              {/* Bottom Card Index */}
              <div className="pt-4 border-t border-white/[0.05] mt-6 flex items-center justify-between font-mono text-[11px] text-white/35">
                <span className="uppercase tracking-wider">NORTHUP STUDIO</span>
                <span className="font-bold text-[#FF8738]">{card.num} / 03</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 
          ========================================================================
          5. Inner Container: Team & Everyday Toolkit (Figma Rectangle 15)
          ========================================================================
        */}
        <div id="about" className="relative z-10 rounded-[22px] sm:rounded-[28px] p-5 sm:p-8 lg:p-10 bg-[#0D0C0B] border border-white/[0.06] shadow-2xl scroll-mt-28">
          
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
