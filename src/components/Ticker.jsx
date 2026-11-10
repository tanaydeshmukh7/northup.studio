import React, { useState, useRef, useEffect, useMemo } from 'react'
import { motion, useScroll, useTransform, useReducedMotion, AnimatePresence } from 'framer-motion'

export default function Ticker({ onOpenContact, onNavigate }) {
  const sectionRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  // Track pointer for desktop floating project image preview
  const [activePreview, setActivePreview] = useState(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [isTouchDevice, setIsTouchDevice] = useState(false)

  // Detect touch devices to ensure hover previews never trigger on mobile/tablets
  useEffect(() => {
    if (typeof window === 'undefined') return
    const checkTouch = () => {
      setIsTouchDevice(
        'ontouchstart' in window ||
        navigator.maxTouchPoints > 0 ||
        window.matchMedia('(hover: none)').matches
      )
    }
    checkTouch()
    window.addEventListener('resize', checkTouch, { passive: true })
    return () => window.removeEventListener('resize', checkTouch)
  }, [])

  // Section scroll progress for the razor-thin Northup orange progress line
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 85%', 'end 15%'],
  })
  const progressScaleX = useTransform(scrollYProgress, [0, 1], [0, 1])

  // Studio Services with authentic Northup project mappings
  const services = useMemo(() => [
    {
      id: 'web-design-dev',
      index: '01',
      title: 'Web Design & Development',
      tag: 'CUSTOM ARCHITECTURE',
      highlighted: true,
      preview: {
        title: 'Arulis Dental Clinic',
        category: 'WEB PLATFORM & UI',
        image: '/assets/arulis/aurelis-desktop-ui.png',
      },
    },
    {
      id: 'brand-identity',
      index: '02',
      title: 'Brand Identity',
      tag: 'VISUAL SYSTEMS & STRATEGY',
      highlighted: false,
      preview: {
        title: 'Atelier Estates',
        category: 'IDENTITY ARCHITECTURE',
        image: '/assets/atelier.jpg',
      },
    },
    {
      id: 'ai-automation',
      index: '03',
      title: 'AI & Automation',
      tag: 'INTELLIGENT WORKFLOWS',
      highlighted: true,
      preview: {
        title: 'Aurex Performance Club',
        category: 'KINETIC DIGITAL SYSTEM',
        image: '/assets/aurex.jpg',
      },
    },
    {
      id: 'digital-marketing',
      index: '04',
      title: 'Digital Marketing',
      tag: 'GROWTH & CAMPAIGNS',
      highlighted: false,
      preview: {
        title: 'Drop Cult',
        category: 'CAMPAIGNS & DROP ENGINE',
        image: '/assets/drop-cult.jpg',
      },
    },
    {
      id: 'content-creation',
      index: '05',
      title: 'Content Creation',
      tag: 'EDITORIAL & VISUAL ART',
      highlighted: false,
      preview: {
        title: 'Poster Design Collection',
        category: 'EDITORIAL ARTWORK',
        image: '/assets/posters.jpg',
      },
    },
    {
      id: 'web-security',
      index: '06',
      title: 'Web Security',
      tag: 'HARDENED INFRASTRUCTURE',
      highlighted: false,
      // No synthetic image invented per specification
      preview: null,
    },
  ], [])

  // Handle service click -> open pre-populated contact modal
  const handleServiceClick = (service) => {
    if (typeof onOpenContact === 'function') {
      onOpenContact(`Project Inquiry: ${service.title}`)
    }
  }

  // Pointer move handler for cursor tracking preview on desktop
  const handleMarqueeMouseMove = (e) => {
    if (isTouchDevice) return
    setMousePos({ x: e.clientX, y: e.clientY })
  }

  // Clamped floating preview coordinates
  const previewPosition = useMemo(() => {
    if (typeof window === 'undefined') return { left: 0, top: 0 }
    const cardWidth = 240
    const cardHeight = 150
    let left = mousePos.x + 20
    let top = mousePos.y - cardHeight - 16

    // Prevent horizontal overflow
    if (left + cardWidth > window.innerWidth - 20) {
      left = mousePos.x - cardWidth - 20
    }
    if (left < 20) {
      left = 20
    }

    // Flip below cursor if too close to viewport top
    if (top < 20) {
      top = mousePos.y + 24
    }

    return { left, top }
  }, [mousePos])

  // Renders a single track sequence containing all 6 core services and bespoke separators
  const renderTrackItems = (prefix, isAriaHidden = false) => (
    <div
      key={prefix}
      className="flex items-center flex-nowrap"
      aria-hidden={isAriaHidden}
    >
      {services.map((service) => (
        <React.Fragment key={`${prefix}-${service.id}`}>
          {/* Interactive Service Item */}
          <button
            type="button"
            tabIndex={isAriaHidden ? -1 : 0}
            onClick={() => handleServiceClick(service)}
            onMouseEnter={() => {
              if (!isTouchDevice) {
                setActivePreview(service.preview)
              }
            }}
            onMouseLeave={() => {
              if (!isTouchDevice) {
                setActivePreview(null)
              }
            }}
            aria-label={`${service.title} - ${service.tag}. Click to inquire.`}
            className="group/item relative flex items-baseline gap-2.5 sm:gap-3.5 px-3 sm:px-6 py-2 transition-all duration-300 ease-out cursor-pointer hover:scale-[1.02] text-left select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D0A] rounded-sm flex-shrink-0"
          >
            {/* Monospace Index + Metadata Tag */}
            <span className="flex flex-col items-start leading-none self-center">
              <span className="font-mono text-[10px] sm:text-[11px] font-bold tracking-widest text-[#FF4D0A]">
                {service.index}
              </span>
              <span className="font-mono text-[8px] sm:text-[9px] uppercase tracking-wider text-[#706863] hidden md:inline-block mt-0.5">
                {service.tag}
              </span>
            </span>

            {/* Service Name */}
            <span
              className={`font-hammer text-[22px] sm:text-[30px] lg:text-[36px] xl:text-[42px] font-bold tracking-tight leading-none whitespace-nowrap transition-colors duration-300 ${
                service.highlighted ? 'text-[#FF4D0A]' : 'text-[#0B0908]'
              } group-hover/item:text-[#FF4D0A]`}
            >
              {service.title}
            </span>

            {/* Directional arrow cue revealed on hover */}
            <span
              className="font-mono text-[13px] sm:text-[16px] text-[#FF4D0A] opacity-0 -translate-x-1 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all duration-200 self-center hidden sm:inline-block"
              aria-hidden="true"
            >
              ↗
            </span>
          </button>

          {/* Bespoke Geometric Architectural Separator */}
          <div
            className="flex items-center px-3 sm:px-6 select-none opacity-60 flex-shrink-0"
            aria-hidden="true"
          >
            <span className="font-mono text-[#FF4D0A] font-bold text-[13px] sm:text-[16px] tracking-widest">
              //
            </span>
          </div>
        </React.Fragment>
      ))}
    </div>
  )

  return (
    <section
      ref={sectionRef}
      id="capabilities"
      aria-label="Northup Studio Capabilities & Services"
      className="relative bg-white pt-10 sm:pt-14 lg:pt-16 xl:pt-20 pb-10 sm:pb-14 lg:pb-16 xl:pb-20 overflow-hidden select-none border-b border-black/[0.06]"
    >
      {/* Scroll-Triggered Editorial Header Reveal */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-[1720px] 2xl:max-w-[1820px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 mb-5 sm:mb-7 xl:mb-9"
      >
        {/* Top Meta Row */}
        <div className="flex items-center justify-between gap-4 mb-2.5 sm:mb-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-[2px] bg-[#FF4D0A] inline-block flex-shrink-0" />
            <span className="font-mono text-[10px] sm:text-[12px] uppercase tracking-[0.22em] font-semibold text-[#706863]">
              01 // STUDIO CAPABILITIES &amp; SCOPE
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-3 font-mono text-[11px] text-[#706863] tracking-wider uppercase">
            <span>MULTI-DISCIPLINARY STUDIO</span>
            <span className="text-[#FF4D0A] font-bold">//</span>
            <span>DEPLOYED NATIONWIDE</span>
          </div>
        </div>

        {/* Section Title & Supporting Narrative */}
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2.5 sm:gap-6">
          <div className="font-mono text-[26px] xs:text-[30px] sm:text-[36px] lg:text-[42px] xl:text-[48px] font-bold text-[#0B0908] tracking-tight leading-none">
            <span className="text-[#FF4D0A]">{'{'}</span>
            <span>Moving forward</span>
            <span className="text-[#FF4D0A]">{'}'}</span>
          </div>
          <p className="font-mono text-[11px] sm:text-[13px] xl:text-[14px] text-[#706863] max-w-[480px] xl:max-w-[560px] leading-relaxed">
            Multi-disciplinary creative direction, web architecture, and brand systems engineered to scale ambitious businesses across India.
          </p>
        </div>
      </motion.div>

      {/* Razor-Thin Northup Orange Scroll Progress Line */}
      <div
        className="relative w-full h-[2px] bg-black/[0.06] overflow-hidden"
        aria-hidden="true"
      >
        <motion.div
          style={{
            scaleX: shouldReduceMotion ? 1 : progressScaleX,
            transformOrigin: 'left',
          }}
          className="h-full w-full bg-gradient-to-r from-[#FF4D0A] via-[#FF8738] to-[#FF4D0A]"
        />
      </div>

      {/* Architectural Marquee Stage framed with hairline borders */}
      <div className="relative w-full border-b border-black/[0.08] bg-[#FAF8F5]/70 py-4 sm:py-5">
        {/* Edge Gradient Fades for seamless boundary blending */}
        <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-28 bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-28 bg-gradient-to-l from-white via-white/80 to-transparent z-10 pointer-events-none" />

        {/* Infinite Looping Track Container */}
        <div
          onMouseMove={handleMarqueeMouseMove}
          onMouseLeave={() => {
            if (!isTouchDevice) setActivePreview(null)
          }}
          className="relative w-full overflow-hidden no-scrollbar motion-reduce:overflow-x-auto motion-reduce:w-full group"
          aria-label="Continuously scrolling services ticker. Hover to pause, preview real projects, or click any discipline to inquire."
        >
          {/*
            Mathematically exact 1:1 seamless loop:
            Track A (width W) + Track B (width W) = 2W.
            Translate from 0% to -50% shifts exactly -W, seamlessly matching Track B to Track A's origin with ZERO visual jump.
          */}
          <div className="flex w-max items-center animate-[marquee_34s_linear_infinite] motion-reduce:animate-none hover:[animation-play-state:paused] focus-within:[animation-play-state:paused] cursor-default">
            {/* Track A: Primary Interactive Content */}
            {renderTrackItems('track-a', false)}

            {/* Track B: Duplicated Loop Sequence for Seamless 100% Continuity */}
            {renderTrackItems('track-b', true)}
          </div>
        </div>
      </div>

      {/* Bottom Row: Magnetic CTA & Editorial Status Strip */}
      <div className="max-w-[1720px] 2xl:max-w-[1820px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 mt-6 sm:mt-8 xl:mt-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Understated Magnetic CTA */}
        <MagneticServicesCTA onNavigate={onNavigate} isTouchDevice={isTouchDevice} />

        {/* Micro-editorial status metadata */}
        <div className="flex items-center gap-3 text-[#8A827C] font-mono text-[10px] sm:text-[11px] tracking-wide">
          <span className="hidden md:inline">INTERACTIVE MOTION</span>
          <span className="hidden md:inline text-[#FF4D0A] font-bold">//</span>
          <span className="hidden xs:inline">HOVER SERVICE FOR PROJECT PREVIEW</span>
          <span className="hidden xs:inline text-[#FF4D0A] font-bold">//</span>
          <span className="text-[#FF4D0A] font-bold">6 CORE DISCIPLINES</span>
        </div>
      </div>

      {/*
        Interactive Floating Project Image Preview (Desktop Only)
        Fixed positioning attached to viewport guarantees ZERO clipping by parent overflow-hidden containers.
      */}
      <AnimatePresence>
        {!isTouchDevice && activePreview && activePreview.image && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 4 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'fixed',
              left: previewPosition.left,
              top: previewPosition.top,
              pointerEvents: 'none',
              zIndex: 60,
            }}
            className="w-[230px] rounded-xl overflow-hidden bg-[#0B0908] p-1.5 shadow-[0_20px_45px_rgba(0,0,0,0.35)] border border-white/20 select-none hidden md:block"
          >
            <div className="relative w-full h-[135px] rounded-lg overflow-hidden bg-black/60">
              <img
                src={activePreview.image}
                alt={activePreview.title}
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-black/75 backdrop-blur-md border border-white/10 text-[9px] font-mono text-[#FF8738] font-bold uppercase tracking-wider">
                {activePreview.category}
              </div>
              <div className="absolute bottom-2 left-2.5 right-2.5 text-white font-hammer text-[13px] font-bold tracking-tight truncate">
                {activePreview.title}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

/**
 * Premium Understated Magnetic CTA Component
 * Features subtle, restrained magnetic response on desktop and touch-friendly fallback on mobile.
 */
function MagneticServicesCTA({ onNavigate, isTouchDevice }) {
  const buttonRef = useRef(null)
  const [magneticPos, setMagneticPos] = useState({ x: 0, y: 0 })
  const shouldReduceMotion = useReducedMotion()

  const handleMouseMove = (e) => {
    if (isTouchDevice || shouldReduceMotion || !buttonRef.current) return
    const rect = buttonRef.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    // Restrained, premium magnetic pull (max ~6px)
    const pullX = (e.clientX - centerX) * 0.16
    const pullY = (e.clientY - centerY) * 0.16
    setMagneticPos({ x: pullX, y: pullY })
  }

  const handleMouseLeave = () => {
    setMagneticPos({ x: 0, y: 0 })
  }

  const handleClick = (e) => {
    e.preventDefault()
    if (typeof onNavigate === 'function') {
      onNavigate('/services/web-design-development')
    } else if (typeof window !== 'undefined') {
      window.location.href = '/services/web-design-development'
    }
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      <a
        ref={buttonRef}
        href="/services/web-design-development"
        onClick={handleClick}
        style={{
          transform: `translate3d(${magneticPos.x}px, ${magneticPos.y}px, 0)`,
          transition: magneticPos.x === 0 && magneticPos.y === 0
            ? 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)'
            : 'transform 0.08s linear',
        }}
        data-cursor="hover"
        aria-label="Explore Our Services - View web design and development offerings"
        className="group relative inline-flex items-center gap-2.5 px-6 sm:px-7 py-2.5 sm:py-3 rounded-full border border-black/25 bg-white hover:border-[#FF4D0A] hover:bg-[#FF4D0A] text-[#0B0908] hover:text-white transition-all duration-300 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D0A]"
      >
        <span className="font-mono text-[11px] sm:text-[12px] font-bold tracking-[0.18em] uppercase">
          EXPLORE OUR SERVICES
        </span>
        <span
          className="font-mono text-[13px] sm:text-[15px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-[#FF4D0A] group-hover:text-white font-bold"
          aria-hidden="true"
        >
          ↗
        </span>
      </a>
    </div>
  )
}
