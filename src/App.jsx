import React, { useState, useEffect, useRef } from 'react'
import Lenis from 'lenis'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Ticker from './components/Ticker'
import FeaturedWork from './components/FeaturedWork'
import Approach from './components/Approach'
import BrandPromise from './components/BrandPromise'
import FAQSection from './components/FAQSection'
import CTASection from './components/CTASection'
import Footer from './components/Footer'
import ContactModal from './components/ContactModal'
import AuditModal from './components/AuditModal'
import PrivacyModal from './components/PrivacyModal'
import CustomCursor from './components/CustomCursor'
import SEO from './components/SEO'
import ArulisCaseStudy from './pages/ArulisCaseStudy'
import AtelierCaseStudy from './pages/AtelierCaseStudy'
import MaisonCaseStudy from './pages/MaisonCaseStudy'
import AurexCaseStudy from './pages/AurexCaseStudy'
import DropCultCaseStudy from './pages/DropCultCaseStudy'
import WebDesignService from './pages/WebDesignService'
import BrandIdentityService from './pages/BrandIdentityService'
import CreativeTechnologyService from './pages/CreativeTechnologyService'
import DigitalExperiencesService from './pages/DigitalExperiencesService'
import AdminView from './components/admin/AdminView'


export default function App({ initialRoute = '' } = {}) {
  const [contactModalOpen, setContactModalOpen] = useState(false)
  const [auditModalOpen, setAuditModalOpen] = useState(false)
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false)
  const [contactSubject, setContactSubject] = useState('Project Inquiry')
  const [currentRoute, setCurrentRoute] = useState(() => {
    if (initialRoute) return initialRoute
    if (typeof window !== 'undefined') {
      // Check for path or hash-based routing fallback
      const path = window.location.pathname.replace(/\/$/, '') || '/'
      if (path === '/work/arulis-dental-clinic') return path
      if (path === '/work/atelier-estates') return path
      if (path === '/work/maison-de-sucre') return path
      if (path === '/work/aurex-performance-club') return path
      if (path === '/work/drop-cult') return path
      if (path === '/services/web-design-development') return path
      if (path === '/services/brand-identity-design') return path
      if (path === '/services/creative-technology') return path
      if (path === '/services/digital-experiences') return path
      if (path === '/admin') return path
      if (window.location.hash.includes('work/arulis-dental-clinic')) return '/work/arulis-dental-clinic'
      if (window.location.hash.includes('work/atelier-estates')) return '/work/atelier-estates'
      if (window.location.hash.includes('work/maison-de-sucre')) return '/work/maison-de-sucre'
      if (window.location.hash.includes('work/aurex-performance-club')) return '/work/aurex-performance-club'
      if (window.location.hash.includes('work/drop-cult')) return '/work/drop-cult'
      if (window.location.hash.includes('services/web-design-development')) return '/services/web-design-development'
      if (window.location.hash.includes('services/brand-identity-design')) return '/services/brand-identity-design'
      if (window.location.hash.includes('services/creative-technology')) return '/services/creative-technology'
      if (window.location.hash.includes('services/digital-experiences')) return '/services/digital-experiences'
      if (window.location.hash.includes('admin')) return '/admin'
      return path
    }
    return '/'
  })
  
  const lenisRef = useRef(null)
  const lastTrackedRouteRef = useRef(currentRoute)

  // Push SPA route changes to GTM dataLayer (skipping initial mount so GTM All Pages handles initial page_view)
  useEffect(() => {
    if (typeof window === 'undefined') return
    if (lastTrackedRouteRef.current === currentRoute) return
    lastTrackedRouteRef.current = currentRoute

    window.dataLayer = window.dataLayer || []
    window.dataLayer.push({
      event: 'spa_page_view',
      page_path: window.location.pathname + window.location.search,
      page_location: window.location.href,
      page_title: document.title,
    })
  }, [currentRoute])

  // Initialize smooth inertia scrolling with Lenis
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.25,
      orientation: 'vertical',
      gestureOrientation: 'vertical',
    })
    lenisRef.current = lenis

    let animationFrameId
    function raf(time) {
      lenis.raf(time)
      animationFrameId = requestAnimationFrame(raf)
    }
    animationFrameId = requestAnimationFrame(raf)

    // Smooth navigation for all in-page hash links (when on homepage)
    const handleAnchorClick = (e) => {
      const anchor = e.target.closest('a[href^="#"], a[href^="/#"]')
      if (!anchor) return
      let href = anchor.getAttribute('href')
      if (href && href.startsWith("/#")) {
        href = href.substring(1)
      }
      if (href === '#audit') {
        e.preventDefault()
        setAuditModalOpen(true)
        return
      }
      if (href === '#' || !href) {
        e.preventDefault()
        lenis.scrollTo(0, { duration: 1.2 })
        return
      }
      const targetElement = document.querySelector(href)
      if (targetElement) {
        e.preventDefault()
        lenis.scrollTo(targetElement, { offset: -96, duration: 1.2 })
      }
    }

    document.addEventListener('click', handleAnchorClick)

    return () => {
      cancelAnimationFrame(animationFrameId)
      document.removeEventListener('click', handleAnchorClick)
      lenis.destroy()
    }
  }, [])

  // Listen to browser Back / Forward buttons (popstate)
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname.replace(/\/$/, '') || '/'
      let nextRoute = path
      if (window.location.hash.includes('work/arulis-dental-clinic')) {
        nextRoute = '/work/arulis-dental-clinic'
      } else if (window.location.hash.includes('work/atelier-estates')) {
        nextRoute = '/work/atelier-estates'
      } else if (window.location.hash.includes('work/maison-de-sucre')) {
        nextRoute = '/work/maison-de-sucre'
      } else if (window.location.hash.includes('work/aurex-performance-club')) {
        nextRoute = '/work/aurex-performance-club'
      } else if (window.location.hash.includes('work/drop-cult')) {
        nextRoute = '/work/drop-cult'
      } else if (window.location.hash.includes('services/web-design-development')) {
        nextRoute = '/services/web-design-development'
      } else if (window.location.hash.includes('services/brand-identity-design')) {
        nextRoute = '/services/brand-identity-design'
      } else if (window.location.hash.includes('services/creative-technology')) {
        nextRoute = '/services/creative-technology'
      } else if (window.location.hash.includes('services/digital-experiences')) {
        nextRoute = '/services/digital-experiences'
      }
      setCurrentRoute(nextRoute)

      if (window.location.hash && nextRoute === '/') {
        setTimeout(() => {
          const target = document.querySelector(window.location.hash)
          if (target && lenisRef.current) {
            lenisRef.current.scrollTo(target, { offset: -96, duration: 1.2 })
          }
        }, 80)
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' })
        if (lenisRef.current) {
          lenisRef.current.scrollTo(0, { immediate: true })
        }
      }
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  // Pause Lenis and lock document scroll when any modal is open to prevent background scrolling
  useEffect(() => {
    const isModalOpen = contactModalOpen || auditModalOpen || privacyModalOpen
    const isAdmin = currentRoute === '/admin' || currentRoute.startsWith('/admin')

    if (isModalOpen || isAdmin) {
      if (lenisRef.current) lenisRef.current.stop()
      if (isModalOpen) {
        document.body.style.overflow = 'hidden'
        document.documentElement.style.overflow = 'hidden'
      }
    } else {
      document.body.style.overflow = ''
      document.documentElement.style.overflow = ''
      if (lenisRef.current) {
        lenisRef.current.start()
      }
    }

    return () => {
      document.body.style.overflow = ''
      document.documentElement.style.overflow = ''
    }
  }, [contactModalOpen, auditModalOpen, privacyModalOpen, currentRoute])

  // Central Navigation Handler
  const handleNavigate = (to) => {
    if (typeof window === 'undefined') return

    // Hash navigation (e.g. "/#work" or "#work")
    if (to.startsWith('/#') || to.startsWith('#')) {
      const hash = to.replace(/^\//, '')
      if (currentRoute !== '/') {
        window.history.pushState(null, '', '/' + hash)
        setCurrentRoute('/')
        setTimeout(() => {
          const target = document.querySelector(hash)
          if (target && lenisRef.current) {
            lenisRef.current.scrollTo(target, { offset: -96, duration: 1.2 })
          } else if (target) {
            target.scrollIntoView({ behavior: 'smooth' })
          }
        }, 120)
      } else {
        window.history.pushState(null, '', hash)
        const target = document.querySelector(hash)
        if (target && lenisRef.current) {
          lenisRef.current.scrollTo(target, { offset: -96, duration: 1.2 })
        }
      }
      return
    }

    // Direct path navigation (e.g. "/work/arulis-dental-clinic" or "/")
    const normalized = to.replace(/\/$/, '') || '/'
    window.history.pushState(null, '', normalized)
    setCurrentRoute(normalized)

    window.scrollTo({ top: 0, behavior: 'instant' })
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true })
    }
  }

  const handleOpenAudit = () => {
    setAuditModalOpen(true)
  }

  const handleOpenContact = (subject = 'Project Inquiry') => {
    if (subject === 'Get an Audit' || subject?.toLowerCase().includes('audit')) {
      setAuditModalOpen(true)
      return
    }
    setContactSubject(subject)
    setContactModalOpen(true)
  }

  const isArulisCaseStudy = 
    currentRoute === '/work/arulis-dental-clinic' || 
    currentRoute.startsWith('/work/arulis-dental-clinic')

  const isAtelierCaseStudy = 
    currentRoute === '/work/atelier-estates' || 
    currentRoute.startsWith('/work/atelier-estates')

  const isMaisonCaseStudy = 
    currentRoute === '/work/maison-de-sucre' || 
    currentRoute.startsWith('/work/maison-de-sucre')

  const isAurexCaseStudy = 
    currentRoute === '/work/aurex-performance-club' || 
    currentRoute.startsWith('/work/aurex-performance-club')

  const isDropCultCaseStudy = 
    currentRoute === '/work/drop-cult' || 
    currentRoute.startsWith('/work/drop-cult')

  const isWebDesignService = 
    currentRoute === '/services/web-design-development' || 
    currentRoute.startsWith('/services/web-design-development')

  const isBrandIdentityService = 
    currentRoute === '/services/brand-identity-design' || 
    currentRoute.startsWith('/services/brand-identity-design')

  const isCreativeTechService = 
    currentRoute === '/services/creative-technology' || 
    currentRoute.startsWith('/services/creative-technology')

  const isDigitalExpService = 
    currentRoute === '/services/digital-experiences' || 
    currentRoute.startsWith('/services/digital-experiences')

  const isAdminRoute = 
    currentRoute === '/admin' || 
    currentRoute.startsWith('/admin')

  return (
    <div className="relative min-h-screen bg-white text-black selection:bg-[#FF4D0A] selection:text-white">
      {/* Desktop Custom Cursor */}
      <SEO route={currentRoute} />
      {!isAdminRoute && <CustomCursor />}

      {/* Fixed Viewport Floating Navbar (Persistent across public website) */}
      {!isAdminRoute && (
        <Navbar 
          onOpenContact={handleOpenContact} 
          onNavigate={handleNavigate}
          currentRoute={currentRoute}
        />
      )}

      {/* Cinematic Brand Introduction Entrance Overlay (Stage 1) on Homepage */}


      {/* Conditional Rendering between Admin, Dedicated Case Studies, and Homepage */}
      {isAdminRoute ? (
        <main className="w-full">
          <AdminView onNavigate={handleNavigate} />
        </main>
      ) : isArulisCaseStudy ? (
        <main className="w-full">
          <ArulisCaseStudy 
            onNavigate={handleNavigate}
            onOpenContact={handleOpenContact}
          />
        </main>
      ) : isAtelierCaseStudy ? (
        <main className="w-full">
          <AtelierCaseStudy 
            onNavigate={handleNavigate}
            onOpenContact={handleOpenContact}
          />
        </main>
      ) : isMaisonCaseStudy ? (
        <main className="w-full">
          <MaisonCaseStudy 
            onNavigate={handleNavigate}
            onOpenContact={handleOpenContact}
          />
        </main>
      ) : isAurexCaseStudy ? (
        <main className="w-full">
          <AurexCaseStudy 
            onNavigate={handleNavigate}
            onOpenContact={handleOpenContact}
          />
        </main>
      ) : isDropCultCaseStudy ? (
        <main className="w-full">
          <DropCultCaseStudy 
            onNavigate={handleNavigate}
            onOpenContact={handleOpenContact}
          />
        </main>
      ) : isWebDesignService ? (
        <main className="w-full">
          <WebDesignService 
            onNavigate={handleNavigate}
            onOpenContact={handleOpenContact}
            onOpenAudit={handleOpenAudit}
          />
        </main>
      ) : isBrandIdentityService ? (
        <main className="w-full">
          <BrandIdentityService 
            onNavigate={handleNavigate}
            onOpenContact={handleOpenContact}
            onOpenAudit={handleOpenAudit}
          />
        </main>
      ) : isCreativeTechService ? (
        <main className="w-full">
          <CreativeTechnologyService 
            onNavigate={handleNavigate}
            onOpenContact={handleOpenContact}
            onOpenAudit={handleOpenAudit}
          />
        </main>
      ) : isDigitalExpService ? (
        <main className="w-full">
          <DigitalExperiencesService 
            onNavigate={handleNavigate}
            onOpenContact={handleOpenContact}
            onOpenAudit={handleOpenAudit}
          />
        </main>
      ) : (
        <>
          {/* Main Content Sections */}
          <main className="w-full">
            {/* Hero Section */}
            <Hero onOpenContact={handleOpenContact} onOpenAudit={handleOpenAudit} />

            {/* Ticker / Moving Forward Section */}
            <Ticker onOpenContact={handleOpenContact} onNavigate={handleNavigate} />

            {/* Featured Work Grid with Interactive Filters & Case Study Routing */}
            <FeaturedWork 
              onOpenContact={handleOpenContact} 
              onNavigate={handleNavigate}
            />

            {/* Unified Frame 7: Services, IDEAS INTO IMPACT, Methodology, Team & Everyday Toolkit */}
            <Approach onOpenContact={handleOpenContact} onNavigate={handleNavigate} />

            {/* Brand Promise Statement */}
            <BrandPromise />

            {/* Editorial FAQ Section */}
            <FAQSection onOpenContact={handleOpenContact} />

            {/* Let's Make It Happen CTA */}
            <CTASection onOpenContact={handleOpenContact} />
          </main>

          {/* Homepage Footer */}
          <Footer 
            onOpenContact={handleOpenContact} 
            onOpenPrivacy={() => setPrivacyModalOpen(true)}
            onNavigate={handleNavigate}
          />
        </>
      )}

      {/* Interactive Contact / Audit Modal */}
      <ContactModal 
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
        initialSubject={contactSubject}
        onOpenPrivacy={() => setPrivacyModalOpen(true)}
      />

      {/* Production Audit Request Modal */}
      <AuditModal 
        isOpen={auditModalOpen}
        onClose={() => setAuditModalOpen(false)}
      />

      {/* Production Privacy Policy Modal */}
      <PrivacyModal
        isOpen={privacyModalOpen}
        onClose={() => setPrivacyModalOpen(false)}
      />
    </div>
  )
}
