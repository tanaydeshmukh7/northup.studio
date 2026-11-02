import React from 'react'

export default function Ticker({ onOpenContact }) {
  const services = [
    {
      id: "branding",
      index: "01",
      title: "Branding",
      tag: "IDENTITY & STRATEGY",
      highlighted: true,
    },
    {
      id: "design",
      index: "02",
      title: "Design",
      tag: "UI/UX & ART DIRECTION",
      highlighted: false,
    },
    {
      id: "websites",
      index: "03",
      title: "Websites",
      tag: "CUSTOM ARCHITECTURE",
      highlighted: true,
    },
    {
      id: "landing-pages",
      index: "04",
      title: "Landing Pages",
      tag: "HIGH CONVERSION",
      highlighted: false,
    },
    {
      id: "ecommerce",
      index: "05",
      title: "E-commerce",
      tag: "COMMERCE PLATFORMS",
      highlighted: false,
    },
    {
      id: "saas",
      index: "06",
      title: "SaaS",
      tag: "CLOUD APPLICATIONS",
      highlighted: false,
    },
    {
      id: "whatsapp-bots",
      index: "07",
      title: "WhatsApp Bots",
      tag: "CONVERSATIONAL CRM",
      highlighted: false,
    },
    {
      id: "digital-marketing",
      index: "08",
      title: "Digital Marketing",
      tag: "PERFORMANCE GROWTH",
      highlighted: false,
    },
    {
      id: "ai-automation",
      index: "09",
      title: "AI & Automation",
      tag: "INTELLIGENT SYSTEMS",
      highlighted: true,
    },
    {
      id: "web-security",
      index: "10",
      title: "Web Security",
      tag: "HARDENED PROTOCOLS",
      highlighted: false,
    },
    {
      id: "content",
      index: "11",
      title: "Content",
      tag: "EDITORIAL & COPY",
      highlighted: false,
    },
  ]

  const handleServiceClick = (service) => {
    if (typeof onOpenContact === 'function') {
      onOpenContact(`Project Inquiry: ${service.title}`)
    }
  }

  // Renders a single track sequence containing all 11 services and geometric separators
  const renderTrackItems = (prefix, isAriaHidden = false) => (
    <div
      key={prefix}
      className="flex items-center flex-nowrap"
      aria-hidden={isAriaHidden}
    >
      {services.map((service, idx) => (
        <React.Fragment key={`${prefix}-${service.id}`}>
          {/* Service Interactive Item */}
          <button
            type="button"
            tabIndex={isAriaHidden ? -1 : 0}
            onClick={() => handleServiceClick(service)}
            aria-label={`${service.title} - ${service.tag}. Click to inquire.`}
            className="group/item relative flex items-baseline gap-2.5 sm:gap-3.5 px-2.5 sm:px-5 py-2 transition-all duration-300 ease-out cursor-pointer hover:scale-[1.02] text-left select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D0A] rounded-sm flex-shrink-0"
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
              className={`font-hammer text-[22px] sm:text-[30px] lg:text-[36px] font-bold tracking-tight leading-none whitespace-nowrap transition-colors duration-300 ${
                service.highlighted ? 'text-[#FF4D0A]' : 'text-[#0B0908]'
              } group-hover/item:text-[#FF4D0A]`}
            >
              {service.title}
            </span>

            {/* Interactive directional cue on hover */}
            <span
              className="font-mono text-[13px] sm:text-[16px] text-[#FF4D0A] opacity-0 -translate-x-1 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all duration-200 self-center hidden sm:inline-block"
              aria-hidden="true"
            >
              ↗
            </span>
          </button>

          {/* Bespoke Geometric Architectural Separator */}
          <div
            className="flex items-center px-2 sm:px-5 select-none opacity-60 flex-shrink-0"
            aria-hidden="true"
          >
            <span className="font-mono text-[#FF4D0A] font-bold text-[12px] sm:text-[15px] tracking-widest">
              //
            </span>
          </div>
        </React.Fragment>
      ))}
    </div>
  )

  return (
    <section
      id="capabilities"
      aria-label="Northup Studio Capabilities & Services"
      className="relative bg-white pt-8 sm:pt-12 lg:pt-14 pb-8 sm:pb-12 lg:pb-14 overflow-hidden select-none border-b border-black/[0.06]"
    >
      {/* Editorial Header Bar */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 mb-4 sm:mb-6">
        {/* Top Meta Row */}
        <div className="flex items-center justify-between gap-4 mb-2 sm:mb-3">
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

        {/* Section Title & Narrative Row */}
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2.5 sm:gap-6">
          <h3 className="font-mono text-[26px] xs:text-[30px] sm:text-[36px] lg:text-[40px] font-bold text-[#0B0908] tracking-tight leading-none">
            <span className="text-[#FF4D0A]">{'{'}</span>
            <span>Moving forward</span>
            <span className="text-[#FF4D0A]">{'}'}</span>
          </h3>
          <p className="font-mono text-[11px] sm:text-[13px] text-[#706863] max-w-[480px] leading-relaxed">
            Engineered for ambitious brands ready to scale through identity, web architecture, and intelligent automation.
          </p>
        </div>
      </div>

      {/* Architectural Marquee Stage framed with hairline borders */}
      <div className="relative w-full border-y border-black/[0.08] bg-[#FAF8F5]/70 py-3 sm:py-4">
        {/* Edge Gradient Fades for elegant boundary blending */}
        <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-28 bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-28 bg-gradient-to-l from-white via-white/80 to-transparent z-10 pointer-events-none" />

        {/* Infinite Looping Track Container */}
        <div
          className="relative w-full overflow-hidden no-scrollbar motion-reduce:overflow-x-auto motion-reduce:w-full group"
          aria-label="Continuously scrolling services ticker. Hover to pause or click any discipline to inquire."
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

      {/* Editorial Bottom Meta Strip */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 mt-3 sm:mt-4 flex items-center justify-between text-[#8A827C] font-mono text-[10px] sm:text-[11px]">
        <div className="flex items-center gap-2">
          <span className="hidden xs:inline">INTERACTIVE MOTION</span>
          <span className="hidden xs:inline text-[#FF4D0A] font-bold">//</span>
          <span>HOVER TO PAUSE &amp; EXPLORE</span>
        </div>
        <div className="flex items-center gap-1.5 text-[#FF4D0A] font-semibold">
          <span>11 CORE DISCIPLINES</span>
          <span>→</span>
        </div>
      </div>
    </section>
  )
}
