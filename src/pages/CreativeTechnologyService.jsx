import React, { useState, useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowUpRight,
  ChevronDown,
  Layers,
  Cpu,
  Zap,
  Globe,
  Gauge,
  Code2,
  Box,
  Compass,
  Check,
  Eye,
  ArrowRight,
  ShieldCheck,
  Terminal,
  Sparkles
} from 'lucide-react'
import Footer from '../components/Footer'

export default function CreativeTechnologyService({ onNavigate, onOpenContact, onOpenAudit }) {
  const shouldReduceMotion = useReducedMotion()
  const [openFaqIndex, setOpenFaqIndex] = useState(0)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  const capabilities = [
    {
      index: '01',
      title: 'Interactive 3D & WebGL Browser Environments',
      tag: 'REAL-TIME 3D GRAPHICS',
      desc: 'We create immersive 3D scenes rendered natively in the browser using Three.js and React Three Fiber. From spatial product showcases to interactive geometric models with dynamic lighting and camera controls, our 3D pipelines load fast and run smoothly on desktop and mobile.',
      highlights: ['Three.js & React Three Fiber (R3F)', 'Custom GLTF/GLB asset optimization', 'Procedural lighting & directional shadows', 'Pointer & gyroscope tracking controls']
    },
    {
      index: '02',
      title: 'Kinetic Motion Architecture & Micro-Interactions',
      tag: 'PURPOSEFUL CHOREOGRAPHY',
      desc: 'We choreograph purposeful motion that guides user attention and builds emotional resonance. Using GSAP timeline sequencing and Framer Motion spring physics, we build fluid scroll-driven transformations, kinetic typography, and tactile cursor interactions.',
      highlights: ['GSAP timeline sequencing', 'Framer Motion spring physics', 'Lenis inertia smooth scrolling', 'Reduced-motion accessibility compliance']
    },
    {
      index: '03',
      title: 'Creative Frontend Engineering & Bespoke Shaders',
      tag: 'BESPOKE CODE ARCHITECTURE',
      desc: 'We reject cookie-cutter templates. Every layout, interaction threshold, and visual effect is engineered from clean code using React 18, Vite 6, and modern Tailwind CSS. We craft custom shader effects, distortion passes, and procedural canvas animations.',
      highlights: ['React 18 & Vite 6 build pipelines', 'Custom GLSL shaders & canvas filters', 'Tree-shaken modular components', 'Zero third-party library bloat']
    },
    {
      index: '04',
      title: 'Interactive Storytelling & Spatial Material Studies',
      tag: 'EDITORIAL CRAFT & TACTILITY',
      desc: 'We translate tactile physical materials—such as raw concrete, brushed limestone, smoked glass, and oiled wood—into interactive digital representations. Users explore spatial layers, architectural details, and product textures through responsive viewports.',
      highlights: ['Multi-layer material inspection', 'High-fidelity texture mapping', 'Dual-viewport spatial comparisons', 'Editorial typography choreography']
    },
    {
      index: '05',
      title: 'Cross-Device Performance & Touch Parity',
      tag: 'RESPONSIVE ERGONOMICS',
      desc: 'True creative technology must perform effortlessly everywhere. We rigorously calibrate every 3D scene and kinetic animation across mobile touchscreens and desktop viewports, ensuring thumb-zone accessibility and consistent frame rates down to 360px mobile viewports.',
      highlights: ['Mobile thumb-zone ergonomics', 'Sub-second First Contentful Paint', 'Adaptive LOD & asset compression', 'Zero cumulative layout shift (CLS)']
    },
    {
      index: '06',
      title: 'Technical SEO, Edge Prerendering & Accessibility',
      tag: 'SEARCH & STANDARDS',
      desc: 'Creative engineering never comes at the expense of search discoverability. We prerender static HTML routes with valid Schema.org structured data, semantic HTML5 hierarchies, and automated meta tags so your creative flagship is easily indexed and understood by search engines and AI discovery systems.',
      highlights: ['Static SSR HTML prerendering', 'Valid Schema.org JSON-LD integration', 'Accessible semantic HTML5 markup', 'Optimized edge network delivery']
    }
  ]

  const processPhases = [
    {
      phase: 'PHASE 01',
      title: 'Creative Immersion & Technical Feasibility',
      duration: 'Week 1',
      desc: 'We explore your brand narrative, visual references, and interaction objectives. We evaluate technical constraints, prototype early WebGL canvas concepts, and determine the optimal 3D geometry and motion pipeline before building full layouts.',
      deliverables: ['Interaction architecture brief', 'WebGL & canvas feasibility tests', 'Asset poly-count & texture budget', 'Motion moodboard & timing guide']
    },
    {
      phase: 'PHASE 02',
      title: 'Interactive Prototyping & Motion Choreography',
      duration: 'Weeks 2–3',
      desc: 'We build working interactive prototypes to test real-time physics, camera easing curves, and typographic transitions. You can interact with the live 3D models and kinetic components in private staging environments rather than reviewing static pictures.',
      deliverables: ['Live interactive 3D staging prototype', 'GSAP animation timeline specifications', 'Figma visual system & component tokens', 'Client feedback & refinement review']
    },
    {
      phase: 'PHASE 03',
      title: 'Production Engineering & Shader Optimization',
      duration: 'Weeks 3–5',
      desc: 'Our creative technologists translate prototypes into production React code. We optimize 3D meshes, compress WebP textures, tune GLSL shaders, configure Lenis smooth scrolling, and implement strict Core Web Vitals protections.',
      deliverables: ['Production React & Three.js code', 'Optimized GLTF/GLB 3D assets', 'Touch-responsive mobile layouts', 'Complete form & API integrations']
    },
    {
      phase: 'PHASE 04',
      title: 'Cross-Device Performance QA & Edge Launch',
      duration: 'Week 5–6',
      desc: 'We test the project across iOS Safari, Android Chrome, and desktop browsers, verifying 60fps rendering, touch responsiveness, and Schema.org validation before deploying globally to Vercel’s Edge Network.',
      deliverables: ['Lighthouse 95+ performance audit', 'Cross-browser 60fps verification pass', 'Production Edge Network deployment', 'Full source code ownership handover']
    }
  ]

  const portfolioProjects = [
    {
      slug: 'atelier-estates',
      route: '/work/atelier-estates',
      name: 'Atelier Estates',
      category: 'Luxury Architecture Advisory',
      desc: 'Editorial web architecture, multi-layer physical material studies, and responsive dual-viewport digital advisory experience.',
      metric: 'Tactile Material Studies',
      bgImg: '/assets/atelier.jpg'
    },
    {
      slug: 'aurex-performance-club',
      route: '/work/aurex-performance-club',
      name: 'AUREX Performance Club',
      category: 'Athletic Conditioning & Apparel',
      desc: 'Brutalist dark aesthetics, kinetic typography choreography, and high-intensity digital storefront engineering.',
      metric: 'Kinetic Typography Choreography',
      bgImg: '/assets/aurex.jpg'
    },
    {
      slug: 'drop-cult',
      route: '/work/drop-cult',
      name: 'Drop Cult',
      category: 'Streetwear Apparel & Lookbook',
      desc: 'Underground streetwear digital experience featuring limited edition drop mechanics, 35mm film grain aesthetic treatments, and editorial metadata stamping.',
      metric: 'Interactive Drop Architecture',
      bgImg: '/assets/drop-cult.jpg'
    }
  ]

  const faqs = [
    {
      q: 'What is the difference between web development and creative technology at Northup Studio?',
      a: 'Web development focuses on structural frontend engineering, responsive page layouts, CMS integration, and technical SEO. Creative technology sits at the intersection of creative art direction and engineering, introducing interactive 3D WebGL environments, custom Three.js shaders, GSAP kinetic motion choreographies, and hardware-accelerated visual experiments that transform standard websites into memorable interactive digital flagships.'
    },
    {
      q: 'Will 3D WebGL and kinetic motion slow down my website or harm Core Web Vitals?',
      a: 'No. We engineer all 3D assets and motion pipelines with strict performance budgets. We use low-draw-call geometry, compressed Draco GLTF/GLB models, lazy-loading with React Suspense, responsive texture sizing, and GPU-accelerated CSS transforms. By separating canvas rendering from the document layout flow, we maintain sub-second load times and zero layout shifts (CLS).'
    },
    {
      q: 'What 3D and creative coding frameworks do you use?',
      a: 'Our creative engineering stack centers on Three.js and React Three Fiber (@react-three/fiber, @react-three/drei) for browser 3D graphics, paired with GSAP (GreenSock) and Framer Motion for kinetic animation timelines. We build with React 18, Vite 6, and Tailwind CSS, accompanied by Lenis for silky inertia scrolling.'
    },
    {
      q: 'Do your interactive 3D experiences work smoothly on mobile smartphones?',
      a: 'Yes. Every 3D scene and kinetic interaction is engineered with mobile touchscreens as a primary consideration. We optimize polycounts, reduce shader complexity on mobile GPUs, adapt camera focal distances for vertical screens, and replace mouse hover states with thumb-friendly tap and swipe gestures.'
    },
    {
      q: 'Can our internal marketing team update content on a creative technology website?',
      a: 'Yes. We decouple interactive 3D canvases and visual layers from editorial copy. Your team can update text, project case studies, and photography through headless CMS platforms (such as Sanity, Strapi, or Supabase Content Tables) without touching the underlying 3D code or shader logic.'
    },
    {
      q: 'Who owns the 3D models, shader code, and repository after completion?',
      a: 'You own 100% of the custom source code, 3D assets, shader pipelines, and production repositories upon final payment settlement. We deliver complete Git repositories, design files, and deployment credentials with zero recurring vendor licensing fees.'
    }
  ]

  return (
    <article className="w-full bg-[#0C0C0C] text-[#F5F1EB] selection:bg-[#FF4D0A] selection:text-white pt-[calc(5.5rem+env(safe-area-inset-top,0px))] sm:pt-28 lg:pt-32 font-sans">
      
      {/* 
        ========================================================================
        1. BREADCRUMBS & HERO SECTION
        ========================================================================
      */}
      <section className="relative px-4 sm:px-8 lg:px-12 xl:px-16 pt-6 pb-16 sm:pb-24 xl:pb-32 border-b border-white/10 overflow-hidden">
        {/* Ambient Warm Atmosphere Glow */}
        <div 
          className="absolute -top-32 right-1/4 w-[500px] h-[500px] bg-[#FF4D0A]/10 blur-[150px] rounded-full pointer-events-none" 
          aria-hidden="true" 
        />
        
        <div className="max-w-[1500px] xl:max-w-[1680px] 2xl:max-w-[1760px] mx-auto">
          
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumbs" className="mb-6 font-mono text-[11px] sm:text-xs text-[#A6A09A] tracking-wider uppercase flex items-center gap-2 flex-wrap">
            <a 
              href="/" 
              onClick={(e) => { e.preventDefault(); onNavigate('/'); }}
              className="hover:text-white transition-colors"
            >
              HOME
            </a>
            <span className="text-white/30">/</span>
            <a 
              href="/#services" 
              onClick={(e) => { e.preventDefault(); onNavigate('/#services'); }}
              className="hover:text-white transition-colors"
            >
              SERVICES
            </a>
            <span className="text-white/30">/</span>
            <span className="text-[#FF8A3D] font-bold">CREATIVE TECHNOLOGY</span>
          </nav>

          {/* Kicker Tag */}
          <div className="inline-block px-3 py-1 rounded-md bg-[#FF4D0A]/10 border border-[#FF4D0A]/30 text-[#FF8A3D] font-mono text-[11px] uppercase tracking-widest font-bold mb-6">
            [ CREATIVE CODING, 3D WEBGL &amp; KINETIC INTERACTIONS ]
          </div>

          {/* Single Main H1 */}
          <h1 className="font-anton text-4xl sm:text-6xl lg:text-7xl uppercase tracking-tight text-white leading-[0.98] max-w-5xl mb-6">
            CREATIVE TECHNOLOGY &amp; INTERACTIVE WEB ENGINEERING IN INDIA
          </h1>

          {/* Lead Paragraph */}
          <p className="text-base sm:text-xl text-[#A6A09A] max-w-3xl leading-relaxed font-sans mb-8">
            Northup Studio is an independent creative technology and interactive web engineering studio in India. We bridge the gap between creative art direction and advanced frontend engineering, developing interactive 3D WebGL experiences, real-time Three.js environments, and kinetic motion systems for ambitious brands worldwide. Our creative engineers write bespoke, hardware-accelerated code that brings spatial geometry, fluid interaction physics, and editorial storytelling to life directly in the browser—delivering 60fps performance without compromising accessibility, mobile responsiveness, or Core Web Vitals.
          </p>

          {/* Action Button Row */}
          <div className="flex flex-wrap items-center gap-3.5 font-mono text-xs font-bold uppercase tracking-wider">
            <button
              type="button"
              onClick={() => onOpenContact('Creative Technology Inquiry')}
              data-cursor="hover"
              className="px-6 sm:px-8 py-3.5 rounded-xl bg-[#FF4D0A] hover:bg-[#ff6426] text-white transition-all shadow-[0_4px_24px_rgba(255,77,10,0.35)] flex items-center gap-2 cursor-pointer active:scale-95"
            >
              <span>COMMISSION CREATIVE TECH</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            {onOpenAudit && (
              <button
                type="button"
                onClick={onOpenAudit}
                data-cursor="hover"
                className="px-5 sm:px-7 py-3.5 rounded-xl bg-[#1D1D1D] hover:bg-[#252525] border border-white/15 text-white transition-all flex items-center gap-2 cursor-pointer"
              >
                <Gauge className="w-4 h-4 text-[#FF8A3D]" />
                <span>REQUEST SITE AUDIT</span>
              </button>
            )}

            <a
              href="/services/web-design-development"
              onClick={(e) => { e.preventDefault(); onNavigate('/services/web-design-development'); }}
              data-cursor="hover"
              className="px-5 sm:px-7 py-3.5 rounded-xl bg-transparent hover:bg-white/5 border border-white/15 text-[#A6A09A] hover:text-white transition-all flex items-center gap-2"
            >
              <span>WEB DESIGN &amp; DEV &rarr;</span>
            </a>
          </div>

          {/* Key Value Proposition / Statistics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-12 pt-8 border-t border-white/10 font-mono text-xs text-[#A6A09A]">
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
              <div className="text-white text-lg sm:text-xl font-bold font-sans">60 FPS</div>
              <div className="text-[11px] tracking-wider uppercase text-[#FF8A3D] mt-1">GPU Acceleration</div>
              <p className="text-[11px] text-[#A6A09A] mt-1.5 font-sans">Hardware-accelerated WebGL and Three.js pipelines.</p>
            </div>
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
              <div className="text-white text-lg sm:text-xl font-bold font-sans">100% Bespoke</div>
              <div className="text-[11px] tracking-wider uppercase text-[#FF8A3D] mt-1">Clean Engineering</div>
              <p className="text-[11px] text-[#A6A09A] mt-1.5 font-sans">Handwritten code without bloated third-party templates.</p>
            </div>
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
              <div className="text-white text-lg sm:text-xl font-bold font-sans">Touch Parity</div>
              <div className="text-[11px] tracking-wider uppercase text-[#FF8A3D] mt-1">Cross-Device Physics</div>
              <p className="text-[11px] text-[#A6A09A] mt-1.5 font-sans">Responsive physics tested down to 360px viewports.</p>
            </div>
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
              <div className="text-white text-lg sm:text-xl font-bold font-sans">Direct Access</div>
              <div className="text-[11px] tracking-wider uppercase text-[#FF8A3D] mt-1">Senior Technologists</div>
              <p className="text-[11px] text-[#A6A09A] mt-1.5 font-sans">Collaborate directly with lead creative engineers.</p>
            </div>
          </div>

        </div>
      </section>

      {/* 
        ========================================================================
        2. CAPABILITIES GRID (WHAT WE CREATE)
        ========================================================================
      */}
      <section className="px-4 sm:px-8 lg:px-12 xl:px-16 py-16 sm:py-24 xl:py-32 border-b border-white/10 bg-[#0C0C0C]">
        <div className="max-w-[1500px] xl:max-w-[1680px] 2xl:max-w-[1760px] mx-auto">
          
          <div className="mb-12 sm:mb-16">
            <div className="inline-block px-3 py-1 rounded-md bg-[#FF4D0A]/10 border border-[#FF4D0A]/30 text-[#FF8A3D] font-mono text-[11px] uppercase tracking-widest font-bold mb-3">
              [ VERIFIED ENGINEERING CAPABILITIES ]
            </div>
            <h2 className="font-anton text-3xl sm:text-5xl uppercase tracking-tight text-white mb-4">
              WHAT WE ENGINEER IN THE BROWSER
            </h2>
            <p className="text-[#A6A09A] text-sm sm:text-base max-w-2xl font-sans leading-relaxed">
              We build interactive digital flagships that make brands unforgettable. Every interaction is engineered for tactile feedback, optical elegance, and rock-solid performance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((cap) => (
              <div
                key={cap.index}
                className="group relative p-6 sm:p-8 rounded-2xl bg-[#141414] border border-white/10 hover:border-[#FF4D0A]/50 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-2xl font-bold text-[#FF4D0A]">
                      {cap.index}
                    </span>
                    <span className="font-mono text-[10px] tracking-widest uppercase px-2.5 py-1 rounded-md bg-white/5 text-[#A6A09A] border border-white/10">
                      {cap.tag}
                    </span>
                  </div>

                  <h3 className="font-sans font-bold text-lg sm:text-xl text-white mb-3 leading-snug group-hover:text-[#FF8A3D] transition-colors">
                    {cap.title}
                  </h3>

                  <p className="font-sans text-xs sm:text-sm text-[#A6A09A] leading-relaxed mb-6">
                    {cap.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <div className="font-mono text-[10px] uppercase text-[#A6A09A] tracking-wider mb-2.5">
                    CORE DELIVERABLES
                  </div>
                  <ul className="space-y-1.5 font-sans text-xs text-white/80">
                    {cap.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#FF4D0A] flex-shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 
        ========================================================================
        3. TECHNOLOGY & IMPLEMENTATION STACK
        ========================================================================
      */}
      <section className="px-4 sm:px-8 lg:px-12 xl:px-16 py-16 sm:py-24 xl:py-32 border-b border-white/10 bg-[#0E0E0E]">
        <div className="max-w-[1500px] xl:max-w-[1680px] 2xl:max-w-[1760px] mx-auto">
          
          <div className="mb-12">
            <div className="inline-block px-3 py-1 rounded-md bg-[#FF4D0A]/10 border border-[#FF4D0A]/30 text-[#FF8A3D] font-mono text-[11px] uppercase tracking-widest font-bold mb-3">
              [ TOOLKIT &amp; STACK ]
            </div>
            <h2 className="font-anton text-3xl sm:text-5xl uppercase tracking-tight text-white mb-4">
              PROVEN CREATIVE TECHNOLOGY STACK
            </h2>
            <p className="text-[#A6A09A] text-sm sm:text-base max-w-2xl font-sans leading-relaxed">
              We leverage modern, production-hardened web standards. Each tool in our engineering pipeline is selected for maximum rendering fidelity, developer velocity, and long-term stability.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 font-mono text-xs">
            <div className="p-5 rounded-xl bg-white/[0.03] border border-white/10">
              <Box className="w-5 h-5 text-[#FF8A3D] mb-3" />
              <div className="text-white font-bold text-sm mb-1">Three.js &amp; R3F</div>
              <div className="text-[#FF8A3D] text-[11px] mb-2 uppercase">Real-Time 3D Engine</div>
              <p className="font-sans text-xs text-[#A6A09A] leading-relaxed">
                Declarative 3D scene graphing with React Three Fiber, GLTF asset pipelines, procedural camera easing, and custom material lighting.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-white/[0.03] border border-white/10">
              <Zap className="w-5 h-5 text-[#FF8A3D] mb-3" />
              <div className="text-white font-bold text-sm mb-1">GSAP &amp; Framer Motion</div>
              <div className="text-[#FF8A3D] text-[11px] mb-2 uppercase">Kinetic Motion Suite</div>
              <p className="font-sans text-xs text-[#A6A09A] leading-relaxed">
                Complex timeline coordination, spring physics, scroll-linked canvas scrubbing, and buttery layout orchestration.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-white/[0.03] border border-white/10">
              <Code2 className="w-5 h-5 text-[#FF8A3D] mb-3" />
              <div className="text-white font-bold text-sm mb-1">React 18 &amp; Vite 6</div>
              <div className="text-[#FF8A3D] text-[11px] mb-2 uppercase">Frontend Framework</div>
              <p className="font-sans text-xs text-[#A6A09A] leading-relaxed">
                Modern component architecture, instant hot-reloading during development, and tree-shaken static production bundles.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-white/[0.03] border border-white/10">
              <Globe className="w-5 h-5 text-[#FF8A3D] mb-3" />
              <div className="text-white font-bold text-sm mb-1">Lenis Smooth Scroll</div>
              <div className="text-[#FF8A3D] text-[11px] mb-2 uppercase">Inertia Physics</div>
              <p className="font-sans text-xs text-[#A6A09A] leading-relaxed">
                Luxurious, momentum-preserved scrolling that keeps touch devices and desktop precision mice perfectly synchronised.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 
        ========================================================================
        4. CREATIVE ENGINEERING PROCESS (4 PHASES)
        ========================================================================
      */}
      <section className="px-4 sm:px-8 lg:px-12 xl:px-16 py-16 sm:py-24 xl:py-32 border-b border-white/10 bg-[#0C0C0C]">
        <div className="max-w-[1500px] xl:max-w-[1680px] 2xl:max-w-[1760px] mx-auto">
          
          <div className="mb-12 sm:mb-16">
            <div className="inline-block px-3 py-1 rounded-md bg-[#FF4D0A]/10 border border-[#FF4D0A]/30 text-[#FF8A3D] font-mono text-[11px] uppercase tracking-widest font-bold mb-3">
              [ STRUCTURED METHODOLOGY ]
            </div>
            <h2 className="font-anton text-3xl sm:text-5xl uppercase tracking-tight text-white mb-4">
              THE CREATIVE ENGINEERING PROCESS
            </h2>
            <p className="text-[#A6A09A] text-sm sm:text-base max-w-2xl font-sans leading-relaxed">
              We eliminate uncertainty from creative technology. Our structured 4-phase delivery model tests feasibility early, prototypes in code, and validates performance before launch.
            </p>
          </div>

          <div className="space-y-6">
            {processPhases.map((phase, idx) => (
              <div
                key={idx}
                className="p-6 sm:p-8 rounded-2xl bg-[#141414] border border-white/10 hover:border-white/20 transition-all duration-300"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  
                  <div className="lg:col-span-3">
                    <span className="font-mono text-xs font-bold text-[#FF4D0A] tracking-wider uppercase block mb-1">
                      {phase.phase}
                    </span>
                    <span className="font-mono text-xs text-[#A6A09A] tracking-wider">
                      {phase.duration}
                    </span>
                  </div>

                  <div className="lg:col-span-5">
                    <h3 className="font-sans font-bold text-lg sm:text-xl text-white mb-3">
                      {phase.title}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-[#A6A09A] leading-relaxed">
                      {phase.desc}
                    </p>
                  </div>

                  <div className="lg:col-span-4 bg-white/[0.02] p-4 rounded-xl border border-white/5">
                    <div className="font-mono text-[10px] uppercase text-[#FF8A3D] tracking-wider mb-2 font-bold">
                      KEY DELIVERABLES
                    </div>
                    <ul className="space-y-1.5 font-sans text-xs text-white/80">
                      {phase.deliverables.map((item, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-[#FF4D0A] flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 
        ========================================================================
        5. SELECTED WORK (EVIDENCE & DEMONSTRATIONS)
        ========================================================================
      */}
      <section className="px-4 sm:px-8 lg:px-12 xl:px-16 py-16 sm:py-24 xl:py-32 border-b border-white/10 bg-[#0E0E0E]">
        <div className="max-w-[1500px] xl:max-w-[1680px] 2xl:max-w-[1760px] mx-auto">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 sm:mb-16">
            <div>
              <div className="inline-block px-3 py-1 rounded-md bg-[#FF4D0A]/10 border border-[#FF4D0A]/30 text-[#FF8A3D] font-mono text-[11px] uppercase tracking-widest font-bold mb-3">
                [ DEMONSTRATED EVIDENCE ]
              </div>
              <h2 className="font-anton text-3xl sm:text-5xl uppercase tracking-tight text-white mb-4">
                SELECTED CREATIVE TECHNOLOGY WORK
              </h2>
              <p className="text-[#A6A09A] text-sm sm:text-base max-w-xl font-sans leading-relaxed">
                Inspect real projects where Northup Studio engineered custom interactions, material studies, and kinetic layouts.
              </p>
            </div>

            <a
              href="/#work"
              onClick={(e) => { e.preventDefault(); onNavigate('/#work'); }}
              data-cursor="hover"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase text-[#FF8A3D] hover:text-white transition-colors"
            >
              <span>VIEW ALL CASE STUDIES &rarr;</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {portfolioProjects.map((proj) => (
              <a
                key={proj.slug}
                href={proj.route}
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate(proj.route)
                }}
                data-cursor="hover"
                className="group block relative rounded-2xl overflow-hidden bg-[#141414] border border-white/10 hover:border-[#FF4D0A]/50 transition-all duration-300"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#1D1D1D]">
                  <img
                    src={proj.bgImg}
                    alt={`${proj.name} showcase by Northup Studio`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent opacity-80" />
                  <span className="absolute top-3 right-3 font-mono text-[10px] uppercase px-2.5 py-1 rounded-md bg-black/70 backdrop-blur-md border border-white/15 text-white/90">
                    {proj.metric}
                  </span>
                </div>

                <div className="p-6">
                  <div className="font-mono text-[10px] uppercase text-[#FF8A3D] tracking-wider mb-1">
                    {proj.category}
                  </div>
                  <h3 className="font-sans font-bold text-lg sm:text-xl text-white mb-2 group-hover:text-[#FF8A3D] transition-colors flex items-center justify-between">
                    <span>{proj.name}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all" />
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-[#A6A09A] leading-relaxed">
                    {proj.desc}
                  </p>
                </div>
              </a>
            ))}
          </div>

        </div>
      </section>

      {/* 
        ========================================================================
        6. FREQUENTLY ASKED QUESTIONS (ACCORDION)
        ========================================================================
      */}
      <section className="px-4 sm:px-8 lg:px-12 xl:px-16 py-16 sm:py-24 xl:py-32 border-b border-white/10 bg-[#0C0C0C]">
        <div className="max-w-4xl xl:max-w-5xl 2xl:max-w-6xl mx-auto">
          
          <div className="text-center mb-12 sm:mb-16">
            <div className="inline-block px-3 py-1 rounded-md bg-[#FF4D0A]/10 border border-[#FF4D0A]/30 text-[#FF8A3D] font-mono text-[11px] uppercase tracking-widest font-bold mb-3">
              [ CLARITY &amp; ANSWERS ]
            </div>
            <h2 className="font-anton text-3xl sm:text-5xl uppercase tracking-tight text-white mb-4">
              CREATIVE TECHNOLOGY FAQS
            </h2>
            <p className="text-[#A6A09A] text-sm sm:text-base max-w-xl mx-auto font-sans leading-relaxed">
              Clear, transparent answers about our 3D pipelines, motion performance, mobile responsiveness, and intellectual property ownership.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx
              return (
                <div
                  key={idx}
                  className="rounded-xl border border-white/10 bg-[#141414] overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    data-cursor="hover"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-ct-${idx}`}
                    className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D0A]"
                  >
                    <span className="font-sans font-bold text-sm sm:text-base text-white">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#FF8A3D] flex-shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div 
                      id={`faq-answer-ct-${idx}`}
                      className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-[#A6A09A] font-sans leading-relaxed border-t border-white/5"
                    >
                      {faq.a}
                    </div>
                  )}
                </div>
              )
            })}
          </div>

        </div>
      </section>

      {/* 
        ========================================================================
        7. CONVERSION BANNER & CROSS-SERVICE LINKS
        ========================================================================
      */}
      <section className="px-4 sm:px-8 lg:px-12 xl:px-16 py-16 sm:py-24 xl:py-32 bg-[#0E0E0E] text-center relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-radial-gradient from-[#FF4D0A]/10 to-transparent pointer-events-none" 
          aria-hidden="true" 
        />
        
        <div className="max-w-3xl xl:max-w-4xl 2xl:max-w-5xl mx-auto relative z-10">
          <div className="inline-block px-3 py-1 rounded-md bg-[#FF4D0A]/10 border border-[#FF4D0A]/30 text-[#FF8A3D] font-mono text-[11px] uppercase tracking-widest font-bold mb-4">
            [ BRING YOUR CONCEPT TO LIFE ]
          </div>
          <h2 className="font-anton text-3xl sm:text-5xl uppercase tracking-tight text-white mb-4">
            READY TO ENGINEER A DIGITAL FLAGSHIP?
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#A6A09A] max-w-xl mx-auto leading-relaxed mb-8">
            Tell us about your brand vision, interactive ambitions, and target launch timeline. 
            We review every brief directly and respond within 24 hours.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 font-mono text-xs font-bold uppercase tracking-wider">
            <button
              type="button"
              onClick={() => onOpenContact('Creative Technology Inquiry')}
              data-cursor="hover"
              className="px-8 py-4 rounded-xl bg-[#FF4D0A] hover:bg-[#ff6426] text-white transition-all shadow-[0_4px_30px_rgba(255,77,10,0.4)] flex items-center gap-2 cursor-pointer active:scale-95"
            >
              <span>COMMISSION CREATIVE TECH</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <a
              href="/services/digital-experiences"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/services/digital-experiences')
              }}
              data-cursor="hover"
              className="px-6 py-4 rounded-xl bg-[#1D1D1D] hover:bg-[#252525] border border-white/15 text-white transition-all flex items-center gap-2"
            >
              <span>DIGITAL EXPERIENCES &rarr;</span>
            </a>

            <a
              href="/services/web-design-development"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/services/web-design-development')
              }}
              data-cursor="hover"
              className="px-6 py-4 rounded-xl bg-transparent hover:bg-white/5 border border-white/15 text-[#A6A09A] hover:text-white transition-all flex items-center gap-2"
            >
              <span>WEB DESIGN &amp; DEV &rarr;</span>
            </a>
          </div>

        </div>
      </section>

      {/* Shared Persistent Footer */}
      <Footer onOpenContact={onOpenContact} onNavigate={onNavigate} />

    </article>
  )
}
