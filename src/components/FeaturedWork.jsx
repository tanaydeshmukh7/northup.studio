import React, { useState, useRef } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, ArrowDown } from 'lucide-react'
import PosterModal from './PosterModal'
import FeaturedWorkCursor from './FeaturedWorkCursor'

export default function FeaturedWork({ onOpenContact, onNavigate }) {
  const sectionRef = useRef(null)
  const [posterModalOpen, setPosterModalOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState('ALL')
  const [hoveredId, setHoveredId] = useState(null)
  const shouldReduceMotion = useReducedMotion()
  const cardEase = [0.16, 1, 0.3, 1]

  const categories = [
    { id: 'ALL', label: 'ALL WORK' },
    { id: 'WEB', label: 'WEBDESIGN & DEV' },
    { id: 'BRAND', label: 'BRAND IDENTITY' },
    { id: 'POSTER', label: 'POSTER DESIGN' },
  ]

  // Authentic Northup Studio Project Data
  const projects = [
    {
      id: 'atelier',
      title: 'Atelier',
      categoryTag: 'Webdesign & development',
      category: 'WEB',
      image: '/assets/atelier.jpg',
      alt: 'Atelier Estates Digital Experience',
      type: 'featured-wide', // lg:col-span-8
      inquiry: 'Project Inquiry: Atelier',
      cursorText: 'VIEW PROJECT ↗',
      route: '/work/atelier-estates',
      liveUrl: 'https://atelier-estates-alpha.vercel.app/',
    },
    {
      id: 'posters',
      title: 'POSTER DESIGN',
      subtitle: 'COLLECTION',
      categoryTag: 'Poster design & art direction',
      category: 'POSTER',
      image: '/assets/posters.jpg',
      alt: 'Poster Design Collection Overview',
      type: 'featured-tall', // lg:col-span-4
      counter: '01 / 06',
      cursorText: 'VIEW PROJECT ↗',
      isPosterModal: true,
    },
    {
      id: 'aurelis',
      title: 'Aurelis',
      categoryTag: 'Brand identity & web development',
      category: 'BRAND',
      secondaryCategory: 'WEB',
      image: '/assets/aurelis.jpg',
      alt: 'Aurelis Dental Brand Identity & Platform',
      type: 'full-wide', // full 12 columns
      inquiry: 'Project Inquiry: Aurelis',
      cursorText: 'VIEW PROJECT ↗',
      route: '/work/arulis-dental-clinic',
      liveUrl: 'https://aurelis-dental.vercel.app/',
    },
    {
      id: 'cake-studio',
      title: 'Maison de Sucre',
      categoryTag: 'Web design & development',
      category: 'WEB',
      image: '/assets/cake-studio.jpg',
      alt: 'Maison de Sucre Artisan Cake Studio Platform',
      type: 'grid-3',
      inquiry: 'Project Inquiry: Maison de Sucre',
      cursorText: 'VIEW PROJECT ↗',
      route: '/work/maison-de-sucre',
      liveUrl: 'https://maison-de-sucre.vercel.app/',
    },
    {
      id: 'drop-cult',
      title: 'Drop Cult',
      categoryTag: 'Streetwear / Digital Experience',
      category: 'WEB',
      image: '/assets/drop-cult.jpg',
      alt: 'Drop Cult Digital Storefront & Lookbook',
      type: 'grid-3',
      inquiry: 'Project Inquiry: Drop Cult',
      cursorText: 'VIEW PROJECT ↗',
      route: '/work/drop-cult',
      liveUrl: 'https://drop-cult-zeta.vercel.app/',
    },
    {
      id: 'aurex',
      title: 'AUREX',
      categoryTag: 'Web design & development',
      category: 'WEB',
      image: '/assets/aurex.jpg',
      alt: 'AUREX Performance Club Digital Experience',
      type: 'grid-3',
      inquiry: 'Project Inquiry: AUREX',
      cursorText: 'VIEW PROJECT ↗',
      route: '/work/aurex-performance-club',
      liveUrl: 'https://aurex-gym.vercel.app/',
    },
  ]

  const matchesFilter = (project) => {
    if (activeFilter === 'ALL') return true
    if (activeFilter === 'WEB') return project.category === 'WEB' || project.secondaryCategory === 'WEB'
    if (activeFilter === 'BRAND') return project.category === 'BRAND' || project.secondaryCategory === 'BRAND'
    if (activeFilter === 'POSTER') return project.category === 'POSTER'
    return true
  }

  const handleCardClick = (project, e) => {
    if (project.route && onNavigate) {
      if (e) e.preventDefault()
      onNavigate(project.route)
    } else if (project.isPosterModal) {
      setPosterModalOpen(true)
    } else {
      onOpenContact(project.inquiry)
    }
  }

  return (
    <section id="work" ref={sectionRef} className="relative py-12 sm:py-20 px-2 sm:px-4 lg:px-6 max-w-[1400px] mx-auto scroll-mt-24 select-none">
      {/* Featured Work Glass Cursor */}
      <FeaturedWorkCursor containerRef={sectionRef} />
      
      {/* Section Header & Interactive Filter Bar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-12">
        <div className="flex items-center gap-3 sm:gap-4">
          <h2 className="font-hammer text-[38px] sm:text-[50px] lg:text-[62px] font-bold text-black tracking-tight leading-none overflow-hidden">
            <span className="sr-only">Featured Work</span>
            <span aria-hidden="true" className="inline-flex gap-x-2.5 sm:gap-x-3.5">
              <motion.span
                initial={shouldReduceMotion ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }}
                whileInView={{ y: '0%', opacity: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.75, ease: cardEase }}
                className="inline-block"
              >
                Featured
              </motion.span>
              <motion.span
                initial={shouldReduceMotion ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }}
                whileInView={{ y: '0%', opacity: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.75, delay: 0.1, ease: cardEase }}
                className="inline-block"
              >
                Work
              </motion.span>
            </span>
          </h2>
          <motion.div 
            initial={shouldReduceMotion ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-black/20 flex items-center justify-center text-black"
          >
            <ArrowDown className="w-4 h-4 sm:w-5 sm:h-5 text-black" />
          </motion.div>
        </div>

        {/* Category Filter Pills with animated letter-spacing indicator */}
        <div className="flex items-center gap-2 flex-wrap">
          {categories.map((cat, idx) => {
            const isActive = activeFilter === cat.id
            return (
              <motion.button
                key={cat.id}
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10, letterSpacing: '0.12em' }}
                whileInView={{ opacity: 1, y: 0, letterSpacing: '0.05em' }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                onClick={() => setActiveFilter(cat.id)}
                data-cursor="hover"
                className={`relative px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full font-mono text-[11px] sm:text-[13px] font-semibold uppercase transition-all duration-200 ${
                  isActive
                    ? 'text-white bg-black shadow-md'
                    : 'text-black/70 bg-black/5 hover:bg-black/10 hover:text-black border border-black/10'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activePill"
                    className="absolute inset-0 rounded-full bg-black -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {cat.label}
              </motion.button>
            )
          })}
        </div>
      </div>

      {/* Projects Showcase Container */}
      <div className="space-y-6 sm:space-y-8">
        
        {/* Row 1: Atelier (col-span-8) + Poster Design (col-span-4) */}
        {(matchesFilter(projects[0]) || matchesFilter(projects[1])) && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
            
            {/* Atelier Card */}
            {matchesFilter(projects[0]) && (
              <motion.div 
                layout
                initial={shouldReduceMotion ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 35, scale: 0.985 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.75, ease: cardEase }}
                onMouseEnter={() => setHoveredId('atelier')}
                onMouseLeave={() => setHoveredId(null)}
                data-featured-card="true"
                data-cursor-text="VIEW PROJECT ↗"
                className={`${
                  matchesFilter(projects[1]) ? 'lg:col-span-8' : 'lg:col-span-12'
                } relative rounded-3xl overflow-hidden bg-[#15100E] border border-white/[0.1] hover:border-[#FF4D0A]/50 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_rgba(0,0,0,0.95)] transition-all duration-500 group featured-project-card aspect-[16/11] lg:aspect-auto lg:h-[632px] shadow-xl block ${
                  hoveredId && hoveredId !== 'atelier' ? 'opacity-65 filter brightness-90' : 'opacity-100'
                }`}
              >
                {/* Full Card Case Study Overlay Link */}
                <a
                  href={projects[0].route}
                  onClick={(e) => handleCardClick(projects[0], e)}
                  aria-label="View Atelier Estates case study"
                  className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D0A] focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded-3xl"
                />

                <img 
                  src="/assets/atelier.jpg" 
                  alt="Atelier Estates architectural residences website design and showcase" 
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0908]/90 via-[#0B0908]/20 to-transparent pointer-events-none" />

                {/* Bottom Content Bar: Title & Badge on Left, Visit Site CTA on Right */}
                <div className="absolute bottom-6 sm:bottom-10 left-6 sm:left-10 right-6 sm:right-10 flex flex-wrap items-end justify-between gap-4 pointer-events-none z-20">
                  <div className="flex flex-col items-start gap-3 pointer-events-auto">
                    {/* Project Title Revealed with Clipping Mask */}
                    <div className="overflow-hidden">
                      <motion.h3 
                        initial={shouldReduceMotion ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }}
                        whileInView={{ y: '0%', opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.12, ease: cardEase }}
                        className="font-hammer text-[38px] sm:text-[50px] lg:text-[55px] text-[#F5F1ED] tracking-tight leading-none drop-shadow-md group-hover:translate-x-1 transition-transform duration-300"
                      >
                        Atelier
                      </motion.h3>
                    </div>

                    {/* Staggered Metadata Badge */}
                    <motion.div 
                      initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.24, ease: cardEase }}
                      className="px-5 py-2 rounded-full bg-[#15100E]/85 backdrop-blur-md border border-white/[0.15] text-[#F5F1ED] font-hammer text-[14px] sm:text-[18px] lg:text-[21px] tracking-wide"
                    >
                      Webdesign &amp; development
                    </motion.div>
                  </div>

                  <a
                    href={projects[0].liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    aria-label="Visit Atelier Estates live website (opens in new tab)"
                    className="pointer-events-auto inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#FF4D0A] hover:bg-[#ff6224] text-white font-mono text-[11px] sm:text-[13px] font-bold uppercase tracking-wider transition-all duration-200 shadow-lg hover:shadow-[0_0_20px_rgba(255,77,10,0.45)] hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span>Visit Site</span>
                    <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
                  </a>
                </div>

                {/* Hover top-right action badge */}
                <div className="absolute top-6 right-6 w-11 h-11 rounded-full bg-[#15100E]/80 backdrop-blur-md border border-white/[0.15] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none z-20">
                  <ArrowUpRight className="w-5 h-5 text-[#F5F1ED] group-hover:text-[#FF8738] transition-colors" />
                </div>
              </motion.div>
            )}

            {/* Poster Design Card */}
            {matchesFilter(projects[1]) && (
              <motion.div 
                layout
                initial={shouldReduceMotion ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 35, scale: 0.985 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.75, delay: shouldReduceMotion ? 0 : 0.1, ease: cardEase }}
                onMouseEnter={() => setHoveredId('posters')}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => handleCardClick(projects[1])}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    handleCardClick(projects[1])
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label="View Poster Design Collection"
                data-featured-card="true"
                data-cursor-text="VIEW PROJECT ↗"
                className={`${
                  matchesFilter(projects[0]) ? 'lg:col-span-4' : 'lg:col-span-12'
                } relative rounded-3xl overflow-hidden bg-[#15100E] border border-white/[0.1] hover:border-[#FF4D0A]/50 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_rgba(0,0,0,0.95)] transition-all duration-500 group featured-project-card cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D0A] focus-visible:ring-offset-2 focus-visible:ring-offset-black aspect-[3/4] lg:aspect-auto lg:h-[632px] shadow-xl ${
                  hoveredId && hoveredId !== 'posters' ? 'opacity-65 filter brightness-90' : 'opacity-100'
                }`}
              >
                <img 
                  src="/assets/posters.jpg" 
                  alt="Poster Design Collection exploring mythology and modern culture" 
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0908]/95 via-transparent to-transparent pointer-events-none" />

                {/* Top-right index counter */}
                <div className="absolute top-6 right-6 px-3 py-1 rounded-full bg-[#0B0908]/85 backdrop-blur-md border border-white/[0.15] text-[#FF8738] font-mono text-[13px] font-bold">
                  01 / 06
                </div>

                {/* Bottom Content Area */}
                <div className="absolute bottom-6 sm:bottom-8 left-6 sm:left-8 right-6 sm:right-8 flex items-end justify-between">
                  <div className="overflow-hidden">
                    <motion.h3 
                      initial={shouldReduceMotion ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }}
                      whileInView={{ y: '0%', opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, delay: 0.15, ease: cardEase }}
                      className="font-jaro text-[32px] sm:text-[42px] leading-tight text-[#F5F1ED] uppercase tracking-wider group-hover:translate-x-1 transition-transform duration-300"
                    >
                      POSTER<br />
                      <span className="text-[#FF8738]">DESIGN</span>
                    </motion.h3>
                  </div>

                  <div className="flex items-center gap-2 group/btn">
                    <span className="text-right font-mono text-[10px] sm:text-[11px] text-[#BDB4AE] leading-tight uppercase hidden sm:block">
                      EXPLORE<br />THE<br />COLLECTION
                    </span>
                    <div className="w-12 h-12 rounded-full border border-white/[0.2] group-hover/btn:border-[#FF4D0A] group-hover/btn:bg-[#FF4D0A] flex items-center justify-center transition-all duration-300 shadow-lg">
                      <ArrowUpRight className="w-5 h-5 text-[#F5F1ED] group-hover/btn:rotate-45 transition-transform" />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

          </div>
        )}

        {/* Row 2: Aurelis (Full Width) */}
        {matchesFilter(projects[2]) && (
          <motion.div 
            layout
            initial={shouldReduceMotion ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 40, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.8, ease: cardEase }}
            onMouseEnter={() => setHoveredId('aurelis')}
            onMouseLeave={() => setHoveredId(null)}
            data-featured-card="true"
            data-cursor-text="VIEW PROJECT ↗"
            className={`relative rounded-3xl overflow-hidden bg-[#15100E] border border-white/[0.1] hover:border-[#FF4D0A]/50 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_rgba(0,0,0,0.95)] transition-all duration-500 group featured-project-card aspect-[16/9] lg:aspect-auto lg:h-[632px] shadow-xl block ${
              hoveredId && hoveredId !== 'aurelis' ? 'opacity-65 filter brightness-90' : 'opacity-100'
            }`}
          >
            {/* Full Card Case Study Overlay Link */}
            <a
              href={projects[2].route}
              onClick={(e) => handleCardClick(projects[2], e)}
              aria-label="View Aurelis Dental Clinic case study"
              className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D0A] focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded-3xl"
            />

            <img 
              src="/assets/aurelis.jpg" 
              alt="Aurelis Dental Brand Identity & Web Development" 
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0908]/90 via-[#0B0908]/20 to-transparent pointer-events-none" />

            {/* Bottom Content Bar: Visit Site on bottom-left, Title & Badge on bottom-right */}
            <div className="absolute bottom-6 sm:bottom-10 left-6 sm:left-10 right-6 sm:right-10 flex flex-wrap-reverse sm:flex-row items-end justify-between gap-4 pointer-events-none z-20">
              <a
                href={projects[2].liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label="Visit Aurelis Dental Clinic live website (opens in new tab)"
                className="pointer-events-auto inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#FF4D0A] hover:bg-[#ff6224] text-white font-mono text-[11px] sm:text-[13px] font-bold uppercase tracking-wider transition-all duration-200 shadow-lg hover:shadow-[0_0_20px_rgba(255,77,10,0.45)] hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Visit Site</span>
                <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
              </a>

              <div className="flex flex-col items-end gap-3 text-right pointer-events-auto">
                {/* Project Title Revealed with Clipping Mask */}
                <div className="overflow-hidden">
                  <motion.h3 
                    initial={shouldReduceMotion ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }}
                    whileInView={{ y: '0%', opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.12, ease: cardEase }}
                    className="font-hammer text-[38px] sm:text-[50px] lg:text-[55px] text-[#F5F1ED] tracking-tight leading-none drop-shadow-md group-hover:-translate-x-1 transition-transform duration-300"
                  >
                    Aurelis
                  </motion.h3>
                </div>

                {/* Staggered Metadata Badge */}
                <motion.div 
                  initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.24, ease: cardEase }}
                  className="px-6 py-2.5 rounded-full bg-[#15100E]/85 backdrop-blur-md border border-white/[0.15] text-[#F5F1ED] font-hammer text-[14px] sm:text-[20px] lg:text-[24px] tracking-wide"
                >
                  Brand identity &amp; web development
                </motion.div>
              </div>
            </div>

            <div className="absolute top-6 right-6 w-11 h-11 rounded-full bg-[#15100E]/80 backdrop-blur-md border border-white/[0.15] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none z-20">
              <ArrowUpRight className="w-5 h-5 text-[#F5F1ED] group-hover:text-[#FF8738] transition-colors" />
            </div>
          </motion.div>
        )}

        {/* Row 3: 3-Card Grid (Cake Studio, Drop Cult, AUREX) */}
        {(matchesFilter(projects[3]) || matchesFilter(projects[4]) || matchesFilter(projects[5])) && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            
            {[projects[3], projects[4], projects[5]].map((card, cardIdx) => {
              if (!matchesFilter(card)) return null
              const isHovered = hoveredId === card.id
              return (
                <motion.div 
                  layout
                  key={card.id}
                  initial={shouldReduceMotion ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 35, scale: 0.985 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.75, delay: shouldReduceMotion ? 0 : cardIdx * 0.12, ease: cardEase }}
                  onMouseEnter={() => setHoveredId(card.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  data-featured-card="true"
                  data-cursor-text="VIEW PROJECT ↗"
                  className={`relative rounded-3xl overflow-hidden bg-[#15100E] border border-white/[0.1] hover:border-[#FF4D0A]/50 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_rgba(0,0,0,0.95)] transition-all duration-500 group featured-project-card aspect-[452/481] shadow-xl block ${
                    hoveredId && !isHovered ? 'opacity-65 filter brightness-90' : 'opacity-100'
                  }`}
                >
                  {/* Full Card Case Study Overlay Link */}
                  <a
                    href={card.route}
                    onClick={(e) => handleCardClick(card, e)}
                    aria-label={`View ${card.title} case study`}
                    className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D0A] focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded-3xl"
                  />

                  <img 
                    src={card.image} 
                    alt={card.alt} 
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0908]/90 via-transparent to-transparent pointer-events-none" />

                  {/* Bottom Content Bar: Title & Category on left, Visit Site CTA on right */}
                  <div className="absolute bottom-5 sm:bottom-6 left-5 sm:left-6 right-5 sm:right-6 flex flex-wrap items-end justify-between gap-2.5 pointer-events-none z-20">
                    <div className="flex flex-col items-start gap-1.5 pointer-events-auto">
                      {/* Project Title Revealed with Clipping Mask */}
                      <div className="overflow-hidden">
                        <motion.h4 
                          initial={shouldReduceMotion ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }}
                          whileInView={{ y: '0%', opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.65, delay: 0.1, ease: cardEase }}
                          className="font-hammer text-[18px] sm:text-[20px] text-[#F5F1ED] tracking-wide group-hover:translate-x-1 transition-transform duration-300"
                        >
                          {card.title}
                        </motion.h4>
                      </div>

                      {/* Staggered Metadata Tag */}
                      <motion.div 
                        initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.55, delay: 0.2, ease: cardEase }}
                        className="px-3.5 py-1.5 rounded-full bg-[#15100E]/85 backdrop-blur-md border border-white/[0.15] text-[#BDB4AE] font-mono text-[11px] sm:text-[12px]"
                      >
                        {card.categoryTag}
                      </motion.div>
                    </div>

                    <a
                      href={card.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Visit ${card.title} live website (opens in new tab)`}
                      className="pointer-events-auto inline-flex items-center gap-1.5 px-3.5 py-1.5 sm:py-2 rounded-full bg-[#FF4D0A] hover:bg-[#ff6224] text-white font-mono text-[11px] font-bold uppercase tracking-wider transition-all duration-200 shadow-md hover:shadow-[0_0_16px_rgba(255,77,10,0.45)] hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <span>Visit Site</span>
                      <ArrowUpRight className="w-3.5 h-3.5 flex-shrink-0" />
                    </a>
                  </div>

                  <div className="absolute top-5 right-5 w-10 h-10 rounded-full bg-[#15100E]/80 backdrop-blur-md border border-white/[0.15] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">
                    <ArrowUpRight className="w-4 h-4 text-[#F5F1ED]" />
                  </div>
                </motion.div>
              )
            })}

          </div>
        )}

      </div>

      {/* Poster Detail Lightbox Modal */}
      <PosterModal 
        isOpen={posterModalOpen} 
        onClose={() => setPosterModalOpen(false)} 
      />
    </section>
  )
}
