import React, { useState, useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowUpRight,
  ChevronDown,
  Layers,
  Compass,
  Check,
  Eye,
  ArrowRight,
  ShieldCheck,
  Gauge,
  Sparkles,
  Smartphone,
  MousePointer,
  HeartHandshake,
  Share2
} from 'lucide-react'
import Footer from '../components/Footer'

export default function DigitalExperiencesService({ onNavigate, onOpenContact, onOpenAudit }) {
  const shouldReduceMotion = useReducedMotion()
  const [openFaqIndex, setOpenFaqIndex] = useState(0)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  const capabilities = [
    {
      index: '01',
      title: 'End-to-End User Journey & Experience Architecture',
      tag: 'JOURNEY MAPPING',
      desc: 'We map the entire customer experience before designing individual screens. We analyze user intent, eliminate cognitive friction, and architect intuitive pathways that guide visitors naturally from first awareness to meaningful commercial consultation or conversion.',
      highlights: ['User journey & behavioral flow mapping', 'Frictionless conversion architecture', 'Information architecture hierarchies', 'Deep-linked decision pathways']
    },
    {
      index: '02',
      title: 'Digital Storytelling & Editorial Interface Design',
      tag: 'EDITORIAL NARRATIVE',
      desc: 'We treat digital interfaces as living monographs. Through deliberate narrative pacing, monumental typography, architectural grid systems, and curated imagery, we transform brand values into an emotional editorial story that sets you apart from competitors.',
      highlights: ['Editorial typographic scales', 'Narrative pacing & content sequencing', 'High-impact editorial art direction', 'Contextual proof & case study framing']
    },
    {
      index: '03',
      title: 'Multi-Touchpoint Sensory Brand Expression',
      tag: 'HOLISTIC BRAND TRANSLATION',
      desc: 'We translate the physical essence of your brand—whether it is the calm sanctuary of an aesthetic dental clinic or the artisanal aroma of a Parisian bakery—into evocative digital palettes, tactile motion, and harmonious interaction states.',
      highlights: ['Physical-to-digital atmospheric translation', 'Chromatic palette calibration', 'Custom tactile micro-interactions', 'Cohesive multi-device brand posture']
    },
    {
      index: '04',
      title: 'Responsive Ergonomics & Thumb-Zone Interface Design',
      tag: 'TOUCH-FIRST PRECISION',
      desc: 'We design interfaces for the realities of modern human touch. Every interactive element, navigation toggle, and consultation form is calibrated for natural one-handed mobile ergonomics while scaling majestically to 4K ultra-wide desktop monitors.',
      highlights: ['Mobile thumb-zone interaction patterns', 'Zero layout shifts across viewport transitions', 'High-contrast accessible touch targets', 'Fluid typographic clamp formulas']
    },
    {
      index: '05',
      title: 'High-Conversion Advisory & Consultation Intake Systems',
      tag: 'COMMERCIAL CONVERSION',
      desc: 'Beautiful design must deliver commercial results. We engineer streamlined inquiry modals, multi-step appointment scheduling flows, and customized consultation intake forms that respect user time and capture qualified commercial leads.',
      highlights: ['Interactive inquiry & audit modals', 'Multi-tier booking & consultation flows', 'Real-time form validation & feedback', 'Secure serverless lead routing (Resend & Supabase)']
    },
    {
      index: '06',
      title: 'Scalable Design Systems & Frictionless Handover',
      tag: 'DESIGN GOVERNANCE',
      desc: 'We build structured design component systems that empower your internal team to expand the digital experience smoothly. With clean Figma token hierarchies and reusable React components, your platform scales effortlessly over time.',
      highlights: ['Atomic UI component design systems', 'Reusable modular React components', 'Comprehensive Figma design tokens', '100% intellectual property & code handover']
    }
  ]

  const processPhases = [
    {
      phase: 'PHASE 01',
      title: 'Audience Research, Experience Strategy & Journey Mapping',
      duration: 'Week 1',
      desc: 'We immerse ourselves in your business model, customer psychology, and competitive positioning. We map the customer journey, identify drop-off risks, and define the experiential milestones that will turn visitors into long-term clients.',
      deliverables: ['Audience journey map', 'Information architecture sitemap', 'Conversion milestone framework', 'Experiential strategy brief']
    },
    {
      phase: 'PHASE 02',
      title: 'Editorial Wireframing & Interactive Prototyping',
      duration: 'Weeks 2–3',
      desc: 'We construct interactive Figma prototypes covering the complete user journey across mobile and desktop. We test visual pacing, typographic hierarchy, and consultation flows with your team, refining the user journey before engineering begins.',
      deliverables: ['Full-fidelity desktop & mobile Figma prototypes', 'Interactive click-through user flows', 'Design token library (typography & color)', 'Collaborative review & revision cycle']
    },
    {
      phase: 'PHASE 03',
      title: 'Frontend Engineering & Experience Integration',
      duration: 'Weeks 3–5',
      desc: 'Our engineers build the validated digital experience using React 18, Vite 6, and modern Tailwind CSS. We implement smooth kinetic transitions, accessible modal dialogues, serverless lead captures, and high-performance image delivery pipelines.',
      deliverables: ['Production React component codebase', 'Dynamic inquiry & consultation modals', 'Fluid responsive layout integration', 'Staging preview testing environment']
    },
    {
      phase: 'PHASE 04',
      title: 'Usability Validation, Core Web Vitals & Launch',
      duration: 'Week 5–6',
      desc: 'We conduct thorough cross-device usability testing, verify keyboard and screen reader accessibility, optimize Core Web Vitals, and launch on Vercel’s Edge Network with full code ownership and documentation delivered to your team.',
      deliverables: ['Cross-device usability QA pass', 'Lighthouse 95+ performance validation', 'Production edge launch & SSL setup', 'Complete code repository & asset transfer']
    }
  ]

  const portfolioProjects = [
    {
      slug: 'arulis-dental-clinic',
      route: '/work/arulis-dental-clinic',
      name: 'Arulis Dental Clinic',
      category: 'Aesthetic & Preventative Healthcare',
      desc: 'Translating a serene, architectural dental sanctuary in Koregaon Park into a tranquil, patient-first digital booking and advisory experience.',
      metric: 'Physical-to-Digital Sanctuary',
      bgImg: '/assets/aurelis.jpg'
    },
    {
      slug: 'maison-de-sucre',
      route: '/work/maison-de-sucre',
      name: 'Maison de Sucre',
      category: 'Artisanal Parisian Patisserie',
      desc: 'Editorial digital experience capturing French confectionery artistry, custom order consultations, and sensory visual storytelling.',
      metric: 'Artisanal Sensory Ordering Flow',
      bgImg: '/assets/cake-studio.jpg'
    },
    {
      slug: 'atelier-estates',
      route: '/work/atelier-estates',
      name: 'Atelier Estates',
      category: 'Luxury Architecture Advisory',
      desc: 'Monolithic digital monograph layout, spatial property narratives, and discrete private consultation pathways for ultra-high-net-worth clientele.',
      metric: 'Monographic Editorial Layout',
      bgImg: '/assets/atelier.jpg'
    }
  ]

  const faqs = [
    {
      q: 'How is Digital Experiences different from Web Design & Development at Northup Studio?',
      a: 'Web Design & Development focuses on building and coding high-performance websites with clean architecture and CMS capabilities. Digital Experiences takes a broader, journey-centric view: architecting end-to-end customer pathways, sensory brand translation across digital touchpoints, editorial narrative pacing, and ergonomic conversion flows that turn casual visitors into loyal clients.'
    },
    {
      q: 'How do you translate our physical brand atmosphere into a digital experience?',
      a: 'We analyze the tangible details that define your real-world presence—such as interior architecture, tactile materials, spatial lighting, and customer service tone. We then translate these physical characteristics into digital equivalents through calibrated color palettes, typography scale, purposeful motion transitions, and high-fidelity photography art direction.'
    },
    {
      q: 'How do you optimize digital experiences for mobile smartphone users?',
      a: 'Over 70% of digital brand interactions take place on mobile devices. We design with touch-first ergonomics: critical navigation controls and CTAs sit within comfortable thumb reach, typography scales fluidly without horizontal overflow, form inputs are streamlined for fast mobile entry, and pages load in under a second on cellular networks.'
    },
    {
      q: 'Can our digital experience connect with our existing booking or CRM tools?',
      a: 'Yes. We build modern, API-first frontend architectures that seamlessly integrate with your existing scheduling platforms, CRM systems, email marketing software, or serverless databases (such as Supabase, Resend, Calendly, or custom REST/GraphQL endpoints).'
    },
    {
      q: 'How long does a full digital experience design and development engagement take?',
      a: 'A typical digital experience project spans 4 to 6 weeks from initial journey mapping to production launch. We work in structured milestone sprints with weekly video reviews and interactive staging previews, ensuring complete transparency and alignment throughout.'
    },
    {
      q: 'Do we receive full ownership of the design assets and codebase?',
      a: 'Yes. Upon project completion and final payment, your organization receives complete intellectual property ownership, open Figma design system files, Git source code repositories, and deployment configurations without any recurring studio licensing fees.'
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
            <span className="text-[#FF8A3D] font-bold">DIGITAL EXPERIENCES</span>
          </nav>

          {/* Kicker Tag */}
          <div className="inline-block px-3 py-1 rounded-md bg-[#FF4D0A]/10 border border-[#FF4D0A]/30 text-[#FF8A3D] font-mono text-[11px] uppercase tracking-widest font-bold mb-6">
            [ END-TO-END USER JOURNEYS, INTERFACE DESIGN &amp; STORYTELLING ]
          </div>

          {/* Single Main H1 */}
          <h1 className="font-anton text-4xl sm:text-6xl lg:text-7xl uppercase tracking-tight text-white leading-[0.98] max-w-5xl mb-6">
            DIGITAL EXPERIENCES &amp; END-TO-END INTERFACE DESIGN IN INDIA
          </h1>

          {/* Lead Paragraph */}
          <p className="text-base sm:text-xl text-[#A6A09A] max-w-3xl leading-relaxed font-sans mb-8">
            Northup Studio is an independent digital experience design and interface engineering studio in India. We design and build coherent, end-to-end digital journeys that turn brand identity into meaningful customer interactions. Beyond standalone web pages, we architect digital ecosystems where editorial storytelling, intuitive interface ergonomics, sensory visual systems, and frictionless conversion pathways work together harmoniously. From high-touch consultation workflows to bespoke product ordering experiences, we craft digital flagships that command commercial respect, captivate audiences across India and worldwide, and drive measurable business engagement.
          </p>

          {/* Action Button Row */}
          <div className="flex flex-wrap items-center gap-3.5 font-mono text-xs font-bold uppercase tracking-wider">
            <button
              type="button"
              onClick={() => onOpenContact('Digital Experiences Inquiry')}
              data-cursor="hover"
              className="px-6 sm:px-8 py-3.5 rounded-xl bg-[#FF4D0A] hover:bg-[#ff6426] text-white transition-all shadow-[0_4px_24px_rgba(255,77,10,0.35)] flex items-center gap-2 cursor-pointer active:scale-95"
            >
              <span>COMMISSION AN EXPERIENCE</span>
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
              href="/services/creative-technology"
              onClick={(e) => { e.preventDefault(); onNavigate('/services/creative-technology'); }}
              data-cursor="hover"
              className="px-5 sm:px-7 py-3.5 rounded-xl bg-transparent hover:bg-white/5 border border-white/15 text-[#A6A09A] hover:text-white transition-all flex items-center gap-2"
            >
              <span>CREATIVE TECHNOLOGY &rarr;</span>
            </a>
          </div>

          {/* Key Value Proposition / Statistics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-12 pt-8 border-t border-white/10 font-mono text-xs text-[#A6A09A]">
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
              <div className="text-white text-lg sm:text-xl font-bold font-sans">End-to-End</div>
              <div className="text-[11px] tracking-wider uppercase text-[#FF8A3D] mt-1">Journey Architecture</div>
              <p className="text-[11px] text-[#A6A09A] mt-1.5 font-sans">Cohesive pathways from first impression to consultation.</p>
            </div>
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
              <div className="text-white text-lg sm:text-xl font-bold font-sans">Sensory Design</div>
              <div className="text-[11px] tracking-wider uppercase text-[#FF8A3D] mt-1">Brand Translation</div>
              <p className="text-[11px] text-[#A6A09A] mt-1.5 font-sans">Translating physical atmosphere into digital fidelity.</p>
            </div>
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
              <div className="text-white text-lg sm:text-xl font-bold font-sans">Touch Parity</div>
              <div className="text-[11px] tracking-wider uppercase text-[#FF8A3D] mt-1">Thumb-Zone Ergonomics</div>
              <p className="text-[11px] text-[#A6A09A] mt-1.5 font-sans">Engineered for comfortable one-handed mobile use.</p>
            </div>
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
              <div className="text-white text-lg sm:text-xl font-bold font-sans">Commercial Lead</div>
              <div className="text-[11px] tracking-wider uppercase text-[#FF8A3D] mt-1">Conversion Workflows</div>
              <p className="text-[11px] text-[#A6A09A] mt-1.5 font-sans">Streamlined intake forms that capture qualified clients.</p>
            </div>
          </div>

        </div>
      </section>

      {/* 
        ========================================================================
        2. EXPERIENCE CAPABILITIES GRID
        ========================================================================
      */}
      <section className="px-4 sm:px-8 lg:px-12 xl:px-16 py-16 sm:py-24 xl:py-32 border-b border-white/10 bg-[#0C0C0C]">
        <div className="max-w-[1500px] xl:max-w-[1680px] 2xl:max-w-[1760px] mx-auto">
          
          <div className="mb-12 sm:mb-16">
            <div className="inline-block px-3 py-1 rounded-md bg-[#FF4D0A]/10 border border-[#FF4D0A]/30 text-[#FF8A3D] font-mono text-[11px] uppercase tracking-widest font-bold mb-3">
              [ SYSTEMIC CAPABILITIES ]
            </div>
            <h2 className="font-anton text-3xl sm:text-5xl uppercase tracking-tight text-white mb-4">
              EXPERIENCE STRATEGY &amp; INTERFACE DESIGN
            </h2>
            <p className="text-[#A6A09A] text-sm sm:text-base max-w-2xl font-sans leading-relaxed">
              We design digital products that feel coherent at every touchpoint. From information architecture to micro-copy and interaction states, every layer serves human understanding and commercial conversion.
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
        3. EXPERIENCE STRATEGY VS STANDALONE WEB DESIGN
        ========================================================================
      */}
      <section className="px-4 sm:px-8 lg:px-12 xl:px-16 py-16 sm:py-24 xl:py-32 border-b border-white/10 bg-[#0E0E0E]">
        <div className="max-w-[1500px] xl:max-w-[1680px] 2xl:max-w-[1760px] mx-auto">
          
          <div className="mb-12">
            <div className="inline-block px-3 py-1 rounded-md bg-[#FF4D0A]/10 border border-[#FF4D0A]/30 text-[#FF8A3D] font-mono text-[11px] uppercase tracking-widest font-bold mb-3">
              [ STRATEGIC DISTINCTION ]
            </div>
            <h2 className="font-anton text-3xl sm:text-5xl uppercase tracking-tight text-white mb-4">
              WHY DIGITAL EXPERIENCES TRANSCEND BASIC WEBSITES
            </h2>
            <p className="text-[#A6A09A] text-sm sm:text-base max-w-2xl font-sans leading-relaxed">
              A standard website merely presents information. A digital experience orchestrates customer emotion, communicates category authority, and guides visitors to take decisive commercial action.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10">
              <Compass className="w-6 h-6 text-[#FF8A3D] mb-4" />
              <div className="text-white font-bold text-base mb-1 font-sans">Cognitive Journey Flow</div>
              <div className="text-[#FF8A3D] text-[11px] mb-3 uppercase">Intentional Architecture</div>
              <p className="font-sans text-xs text-[#A6A09A] leading-relaxed">
                Rather than cluttering navigation menus with endless links, we structure pages around user search intent and key decision moments, reducing friction and bounce rates.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10">
              <Sparkles className="w-6 h-6 text-[#FF8A3D] mb-4" />
              <div className="text-white font-bold text-base mb-1 font-sans">Sensory Brand Translation</div>
              <div className="text-[#FF8A3D] text-[11px] mb-3 uppercase">Emotional Resonance</div>
              <p className="font-sans text-xs text-[#A6A09A] leading-relaxed">
                Physical businesses possess lighting, aromas, tactile materials, and spatial warmth. We encode these sensory cues into typography, color science, and tactile motion.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10">
              <HeartHandshake className="w-6 h-6 text-[#FF8A3D] mb-4" />
              <div className="text-white font-bold text-base mb-1 font-sans">Frictionless Commercial Intake</div>
              <div className="text-[#FF8A3D] text-[11px] mb-3 uppercase">Respectful Conversion</div>
              <p className="font-sans text-xs text-[#A6A09A] leading-relaxed">
                We replace generic contact forms with intelligent, contextual consultation workflows that capture qualified customer requirements while respecting client privacy.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 
        ========================================================================
        4. EXPERIENCE DESIGN PROCESS (4 PHASES)
        ========================================================================
      */}
      <section className="px-4 sm:px-8 lg:px-12 xl:px-16 py-16 sm:py-24 xl:py-32 border-b border-white/10 bg-[#0C0C0C]">
        <div className="max-w-[1500px] xl:max-w-[1680px] 2xl:max-w-[1760px] mx-auto">
          
          <div className="mb-12 sm:mb-16">
            <div className="inline-block px-3 py-1 rounded-md bg-[#FF4D0A]/10 border border-[#FF4D0A]/30 text-[#FF8A3D] font-mono text-[11px] uppercase tracking-widest font-bold mb-3">
              [ STRUCTURED METHODOLOGY ]
            </div>
            <h2 className="font-anton text-3xl sm:text-5xl uppercase tracking-tight text-white mb-4">
              THE DIGITAL EXPERIENCE PROCESS
            </h2>
            <p className="text-[#A6A09A] text-sm sm:text-base max-w-2xl font-sans leading-relaxed">
              Every digital experience project follows a disciplined 4-phase methodology designed to eliminate surprises, ensure collaborative alignment, and produce measurable results.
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
                SELECTED DIGITAL EXPERIENCE CASE STUDIES
              </h2>
              <p className="text-[#A6A09A] text-sm sm:text-base max-w-xl font-sans leading-relaxed">
                Explore real case studies where Northup Studio designed complete digital journeys, physical-to-digital transitions, and sensory brand flagships.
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
                    alt={`${proj.name} digital experience by Northup Studio`}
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
              DIGITAL EXPERIENCES FAQS
            </h2>
            <p className="text-[#A6A09A] text-sm sm:text-base max-w-xl mx-auto font-sans leading-relaxed">
              Clear, transparent answers about our journey design methodology, sensory brand translation, mobile touch parity, and integration with business tools.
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
                    aria-controls={`faq-answer-dx-${idx}`}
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
                      id={`faq-answer-dx-${idx}`}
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
            [ ELEVATE YOUR CUSTOMER JOURNEY ]
          </div>
          <h2 className="font-anton text-3xl sm:text-5xl uppercase tracking-tight text-white mb-4">
            READY TO ARCHITECT AN UNFORGETTABLE EXPERIENCE?
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#A6A09A] max-w-xl mx-auto leading-relaxed mb-8">
            Tell us about your brand vision, customer touchpoints, and commercial goals. 
            We review every brief directly and respond within 24 hours.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 font-mono text-xs font-bold uppercase tracking-wider">
            <button
              type="button"
              onClick={() => onOpenContact('Digital Experiences Inquiry')}
              data-cursor="hover"
              className="px-8 py-4 rounded-xl bg-[#FF4D0A] hover:bg-[#ff6426] text-white transition-all shadow-[0_4px_30px_rgba(255,77,10,0.4)] flex items-center gap-2 cursor-pointer active:scale-95"
            >
              <span>COMMISSION AN EXPERIENCE</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <a
              href="/services/creative-technology"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/services/creative-technology')
              }}
              data-cursor="hover"
              className="px-6 py-4 rounded-xl bg-[#1D1D1D] hover:bg-[#252525] border border-white/15 text-white transition-all flex items-center gap-2"
            >
              <span>CREATIVE TECHNOLOGY &rarr;</span>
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
