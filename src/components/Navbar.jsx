import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Menu, X } from 'lucide-react'

export default function Navbar({ onOpenContact, onNavigate, currentRoute = "/" }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const shouldReduceMotion = useReducedMotion()
  const navRef = useRef(null)

  // Track window scroll to subtly adjust backdrop blur and border when scrolling over content
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on Escape key or click outside
  useEffect(() => {
    if (!mobileMenuOpen) return

    const handleKey = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false)
    }

    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setMobileMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKey)
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [mobileMenuOpen])

  // Navigation helper for logo and links
  const handleLinkClick = (e, target) => {
    if (currentRoute && currentRoute !== '/') {
      e.preventDefault()
      if (onNavigate) {
        onNavigate(target)
      }
    }
  }

  const handleLogoClick = (e) => {
    e.preventDefault()
    if (onNavigate) {
      onNavigate('/')
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <motion.header 
      ref={navRef}
      initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
      className="fixed top-0 left-0 right-0 w-full z-50 flex justify-center px-3 sm:px-6 xl:px-8 2xl:px-12 pt-[calc(0.625rem+env(safe-area-inset-top,0px))] sm:pt-4 select-none pointer-events-none"
    >
      <nav className={`pointer-events-auto relative w-full max-w-[1680px] 2xl:max-w-[1780px] h-[54px] sm:h-[72px] xl:h-[76px] 2xl:h-[80px] rounded-full px-4 sm:px-8 xl:px-10 2xl:px-12 flex items-center justify-between transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#181414]/95 backdrop-blur-xl border border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.65)]' 
          : 'bg-[#272424]/90 backdrop-blur-md border border-white/10 shadow-[0_4px_24px_rgba(0,0,0,0.5)]'
      }`}>
        
        {/* Left: Northup Studio Brand Logo (Enlarged & Clearly Legible) */}
        <a 
          href="/" 
          onClick={handleLogoClick}
          data-cursor="hover"
          className="flex items-center gap-2 transition-opacity duration-200 hover:opacity-90 flex-shrink-0 py-1"
        >
          <img 
            src="/assets/logo.png" 
            alt="Northup Studio logo" 
            className="h-8 sm:h-10 lg:h-11 xl:h-12 w-auto object-contain transition-all"
          />
        </a>

        {/* Center: Desktop Nav Links (Keania One 22px) */}
        <div className="hidden md:flex items-center gap-8 lg:gap-12 xl:gap-16 2xl:gap-20">
          <a 
            href="/#work" 
            onClick={(e) => handleLinkClick(e, '/#work')}
            data-cursor="hover"
            className="font-keania text-[18px] lg:text-[21px] xl:text-[22px] 2xl:text-[23px] text-white hover:text-[#ff7c00] tracking-wider transition-colors duration-200 uppercase"
          >
            WORK
          </a>
          <a 
            href="/#services" 
            onClick={(e) => handleLinkClick(e, '/#services')}
            data-cursor="hover"
            className="font-keania text-[18px] lg:text-[21px] xl:text-[22px] 2xl:text-[23px] text-white hover:text-[#ff7c00] tracking-wider transition-colors duration-200 uppercase"
          >
            SERVICES
          </a>
          <a 
            href="/#about" 
            onClick={(e) => handleLinkClick(e, '/#about')}
            data-cursor="hover"
            className="font-keania text-[18px] lg:text-[21px] xl:text-[22px] 2xl:text-[23px] text-white hover:text-[#ff7c00] tracking-wider transition-colors duration-200 uppercase"
          >
            ABOUT US
          </a>
        </div>

        {/* Right: Language Pill + Start Project Button */}
        <div className="hidden sm:flex items-center gap-3 xl:gap-4">
          {/* Language Selector Pill */}
          <div className="flex items-center gap-2 px-3.5 py-1.5 xl:px-4 xl:py-2 rounded-full bg-[#1c1818] border border-white/15 text-white font-keania text-[13px] xl:text-[14px] tracking-wider">
            <img 
              src="/favicon-32x32.png" 
              alt="" 
            aria-hidden="true" 
              className="w-4 h-4 object-contain"
            />
            <span>ENG</span>
          </div>

          {/* White Start Project Button with double arrow >> */}
          <button 
            type="button"
            onClick={() => onOpenContact('Start Project')}
            data-cursor="hover"
            className="flex items-center gap-1.5 px-5 py-2 xl:px-6 xl:py-2.5 2xl:px-7 2xl:py-2.5 rounded-full bg-white text-black font-keania text-[13px] xl:text-[14px] tracking-wider hover:bg-[#ff7c00] hover:text-white transition-all duration-300 shadow-md active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7c00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#181414]"
          >
            <span>Start Project</span>
            <span className="font-mono text-xs font-bold leading-none tracking-tighter">»</span>
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenContact('Start Project')}
            className="px-3.5 py-1.5 rounded-full bg-white text-black font-keania text-[12px] tracking-wider hover:bg-[#ff7c00] hover:text-white active:scale-95 shadow-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7c00]"
          >
            Start Project
          </button>
          <button 
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white focus:outline-none transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu (Positioned relative to navbar pill, scrolls naturally) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="pointer-events-auto sm:hidden absolute top-[calc(100%+8px)] left-3 right-3 bg-[#1c1818]/95 backdrop-blur-2xl border border-white/15 rounded-2xl p-6 shadow-2xl flex flex-col gap-4 z-50"
          >
            <a 
              href="/#work" 
              onClick={(e) => { setMobileMenuOpen(false); handleLinkClick(e, '/#work'); }}
              className="font-keania text-[20px] text-white hover:text-[#ff7c00] tracking-wider py-1"
            >
              WORK
            </a>
            <a 
              href="/#services" 
              onClick={(e) => { setMobileMenuOpen(false); handleLinkClick(e, '/#services'); }}
              className="font-keania text-[20px] text-white hover:text-[#ff7c00] tracking-wider py-1"
            >
              SERVICES
            </a>
            <a 
              href="/#about" 
              onClick={(e) => { setMobileMenuOpen(false); handleLinkClick(e, '/#about'); }}
              className="font-keania text-[20px] text-white hover:text-[#ff7c00] tracking-wider py-1"
            >
              ABOUT US
            </a>
            <hr className="border-white/10 my-1" />
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-2 text-white/80 font-keania text-sm">
                <img src="/favicon-32x32.png" alt="" aria-hidden="true" className="w-4 h-4 object-contain" />
                <span>ENG</span>
              </div>
              <button 
                type="button"
                onClick={() => { setMobileMenuOpen(false); onOpenContact('Start Project'); }}
                className="px-4 py-2 rounded-full bg-white text-black font-keania text-sm active:scale-95 transition-all duration-200 hover:bg-[#ff7c00] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7c00]"
              >
                Start Project »
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
