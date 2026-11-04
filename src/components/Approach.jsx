import React, { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { 
  ArrowUpRight, 
  CheckCircle2, 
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

  // Service Detail Modal state
  const [detailModalService, setDetailModalService] = useState(null)

  const servicesList = [
    {
      id: "branding",
      index: "01",
      title: "Branding",
      group: "BRAND & DESIGN",
      tag: "IDENTITY & DIRECTION",
      icon: Fingerprint,
      iconMotion: "group-hover:scale-110",
      desc: "We build distinctive brand identities that give businesses a recognisable voice, personality and direction.",
      fullDesc: "We craft cohesive, high-impact brand identities that cut through market noise. From foundational brand strategy and narrative to bespoke typography, iconography, color systems, and comprehensive brand guidelines, we ensure every touchpoint feels distinct and unforgettable.",
      deliverables: [
        "Visual Identity Systems",
        "Logo Suite & Iconography",
        "Brand Guidelines & Rules",
        "Typography & Color Systems"
      ],
      timeline: "2-3 Weeks",
      slugRoute: "/services/brand-identity-design",
      outcomes: "Enduring visual authority, unified brand language across digital and print touchpoints."
    },
    {
      id: "design",
      index: "02",
      title: "Design",
      group: "BRAND & DESIGN",
      tag: "CREATIVE & VISUAL",
      icon: PenTool,
      iconMotion: "group-hover:-rotate-12 group-hover:scale-110",
      desc: "From digital visuals to creative campaigns, we turn ideas into thoughtful visual experiences.",
      fullDesc: "Visually arresting digital and print collaterals that bridge contemporary design with refined studio craft. From promotional campaign visuals and editorial layouts to social asset suites and merchandise design.",
      deliverables: [
        "Creative Campaign Visuals",
        "Editorial & Poster Design",
        "Social Asset Systems",
        "Marketing Collateral"
      ],
      timeline: "1-2 Weeks",
      outcomes: "Scroll-stopping visual assets, gallery-grade artwork, and production-ready design systems."
    },
    {
      id: "web-development",
      index: "03",
      title: "Web Development",
      group: "WEB & DIGITAL",
      tag: "PLATFORMS & SITES",
      icon: Code2,
      iconMotion: "group-hover:scale-110 group-hover:text-[#FF8738]",
      desc: "We design and develop high-performance websites and digital experiences that turn visitors into customers.",
      fullDesc: "Modern digital flagships engineered with React, Next.js, and Three.js. We blend cutting-edge creative interaction, smooth kinetic motion, and responsive performance with robust headless architecture to create unforgettable digital destinations.",
      deliverables: [
        "Custom React & Next.js Sites",
        "Motion & Interactive Design",
        "Headless Architecture & CMS",
        "Speed & Core Web Vitals SEO"
      ],
      timeline: "3-5 Weeks",
      slugRoute: "/services/web-design-development",
      outcomes: "Lightning-fast performance, award-winning aesthetics, and seamless user conversion flows."
    },
    {
      id: "digital-marketing",
      index: "04",
      title: "Digital Marketing",
      group: "WEB & DIGITAL",
      tag: "GROWTH & REACH",
      icon: Target,
      iconMotion: "group-hover:rotate-45 group-hover:scale-110",
      desc: "We help brands reach the right audience through strategic digital campaigns and meaningful online presence.",
      fullDesc: "Data-informed digital campaigns that connect ambitious brands with their highest-value audience. We combine search engine visibility, paid media strategy, funnel conversion optimization, and brand narrative to drive compounding growth.",
      deliverables: [
        "Targeted Campaign Strategy",
        "Search Engine Optimization",
        "Conversion Funnel Tuning",
        "Analytics & Attribution"
      ],
      timeline: "Ongoing / Sprints",
      outcomes: "Predictable customer acquisition, improved ROAS, and authoritative search visibility."
    },
    {
      id: "content-creation",
      index: "05",
      title: "Content Creation",
      group: "BRAND & DESIGN",
      tag: "STORY & MEDIA",
      icon: Layers,
      iconMotion: "group-hover:-translate-y-1 group-hover:scale-110",
      desc: "We create purposeful content that captures attention, communicates your story and builds audience connection.",
      fullDesc: "Strategic content assets crafted to articulate brand positioning and drive genuine engagement. From narrative editorial copy and brand messaging to dynamic social video collaterals and multi-platform media assets.",
      deliverables: [
        "Brand Messaging & Copy",
        "Editorial & Social Media Assets",
        "Product Storytelling Content",
        "Campaign Content Toolkits"
      ],
      timeline: "1-3 Weeks",
      outcomes: "Cohesive brand storytelling, deeper audience loyalty, and multi-channel asset readiness."
    },
    {
      id: "ai-automation",
      index: "06",
      title: "AI & Automation",
      group: "WEB & DIGITAL",
      tag: "SYSTEMS & AGENTS",
      icon: Cpu,
      iconMotion: "group-hover:scale-110 group-hover:rotate-6",
      desc: "We build intelligent AI-powered systems that automate repetitive work, streamline operations and help businesses work smarter.",
      fullDesc: "Bespoke automation workflows and generative AI integrations that eliminate operational friction. We connect your digital ecosystem, build intelligent internal tooling, and automate client interactions with precision.",
      deliverables: [
        "Custom Workflow Automations",
        "Intelligent AI Agents & Tools",
        "API & Webhook Integrations",
        "Operational Dashboards"
      ],
      timeline: "2-4 Weeks",
      outcomes: "Eliminated operational bottlenecks, 10x faster response cycles, and scalable automated infrastructure."
    }
  ]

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
    <section id="services" className="relative py-8 sm:py-12 px-2 sm:px-4 lg:px-6 max-w-[1400px] mx-auto scroll-mt-24 select-none">
      
      {/* 
        ========================================================================
        Figma Frame 7: Unified Master Card [1382 x 2449 px]
        Contains Services & Capabilities, IDEAS INTO IMPACT, Process Cards, Team & Toolkit
        ========================================================================
      */}
      <div className="relative rounded-[26px] sm:rounded-[32px] overflow-hidden bg-[#0A0706] border border-white/10 shadow-[0_24px_65px_rgba(0,0,0,0.85)] text-white px-4 sm:px-8 lg:px-14 py-8 sm:py-12 lg:py-16">
        
        {/* Background Atmosphere Layer: Deep charcoal base, warm gradients & soft orange ambient light */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <img 
            src="/assets/bg.png" 
            alt="" 
            aria-hidden="true"
            className="w-full h-full object-cover object-center select-none opacity-40 mix-blend-screen"
            loading="lazy"
            decoding="async"
          />
          {/* Deep charcoal overlay maintaining text legibility while retaining warm amber atmosphere */}
          <div className="absolute inset-0 bg-[#0A0706]/90" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0706] via-[#0D0907]/60 to-[#0A0706]" />
          
          {/* Top ambient radial glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/3 w-[900px] lg:w-[1200px] h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(255,77,10,0.18)_0%,rgba(255,135,56,0.06)_45%,transparent_75%)] blur-[100px]" />
          
          {/* Center ambient glow behind the service cards */}
          <div className="absolute top-[38%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] lg:w-[900px] h-[500px] bg-[radial-gradient(circle_at_center,rgba(255,77,10,0.08)_0%,transparent_70%)] blur-[120px]" />
        </div>

        {/* Dramatic Layered Background Typography Watermark */}
        <div 
          aria-hidden="true" 
          className="absolute top-4 right-4 sm:right-10 pointer-events-none select-none opacity-[0.03] font-anton text-[clamp(4.5rem,14vw,13rem)] tracking-tight text-white uppercase leading-none overflow-hidden z-0"
        >
          SERVICES
        </div>

        {/* 1. Header: [ SERVICES & EXPERTISE ] + Six disciplines. One direction. */}
        <motion.div 
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative z-10 max-w-[1100px] mb-8 sm:mb-12"
        >
          <div className="inline-block font-mono text-[#FF8738] text-[11px] sm:text-[12px] font-bold tracking-widest uppercase mb-3 px-3 py-1 rounded-md bg-[#FF4D0A]/10 border border-[#FF4D0A]/20">
            SERVICES &amp; EXPERTISE
          </div>
          <h2 className="font-sans font-bold text-[32px] sm:text-[44px] lg:text-[54px] text-white tracking-tight leading-tight mb-3">
            Six disciplines. One direction.
          </h2>
          <p className="font-mono text-white/80 text-[13px] sm:text-[15px] lg:text-[16px] max-w-[780px] leading-relaxed">
            Different disciplines. One shared purpose — helping ambitious businesses move forward.
          </p>
        </motion.div>

        {/* 
          ========================================================================
          2. THE SIX CORE DISCIPLINES SHOWCASE (3x2 Desktop, 2x3 Tablet, 1x6 Mobile)
          Clean 6-card layout with always-visible descriptions and refined motion.
          ========================================================================
        */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 items-stretch mb-10 sm:mb-16">
          {servicesList.map((service, index) => {
            const IconComponent = service.icon

            return (
              <motion.div
                key={service.id}
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                whileHover={shouldReduceMotion ? {} : { y: -6, transition: { duration: 0.25, ease: "easeOut" } }}
                transition={{ duration: 0.4, delay: index * 0.06, ease: "easeOut" }}
                className="group relative rounded-2xl sm:rounded-3xl p-6 sm:p-7 bg-[#120D0A]/90 backdrop-blur-md border border-white/[0.08] hover:border-[#FF4D0A]/60 shadow-lg hover:shadow-[0_16px_40px_rgba(255,77,10,0.14)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Card Header: Index Pill, Category Tag & Distinctive Icon */}
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[12px] sm:text-[13px] font-bold text-[#FF8738] px-2.5 py-0.5 rounded-md bg-[#FF4D0A]/10 border border-[#FF4D0A]/20">
                        {service.index}
                      </span>
                      <span className="font-mono text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase text-white/50 px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.06]">
                        {service.tag}
                      </span>
                    </div>

                    {/* Service Icon with Distinctive Micro-Interaction */}
                    <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 group-hover:border-[#FF4D0A]/50 group-hover:bg-[#FF4D0A]/15 flex items-center justify-center transition-all duration-300 text-[#FF8738] group-hover:text-white shadow-inner">
                      <IconComponent className={`w-5 h-5 transition-transform duration-300 ${service.iconMotion}`} />
                    </div>
                  </div>

                  {/* Service Title */}
                  <h3 className="font-jaro text-[26px] sm:text-[28px] uppercase tracking-wide text-white group-hover:text-white transition-colors leading-tight mb-3">
                    {service.title}
                  </h3>

                  {/* Always-Visible Description */}
                  <p className="font-mono text-[13px] sm:text-[13.5px] text-white/75 leading-relaxed mb-5">
                    {service.desc}
                  </p>

                  {/* Key Capabilities / Deliverables Pills */}
                  <div className="space-y-1.5 mb-6">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#FF8738] font-bold mb-1.5">
                      Key Deliverables:
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {service.deliverables.map((item, dIdx) => (
                        <span 
                          key={dIdx}
                          className="font-mono text-[10px] sm:text-[11px] text-white/70 bg-white/[0.03] border border-white/[0.08] px-2.5 py-1 rounded-md flex items-center gap-1.5"
                        >
                          <span className="w-1 h-1 rounded-full bg-[#FF4D0A]" />
                          <span>{item}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="pt-4 border-t border-white/[0.08] flex items-center gap-2 mt-auto">
                  <button
                    type="button"
                    onClick={() => onOpenContact(`Service Inquiry: ${service.title}`)}
                    data-cursor="hover"
                    aria-label={`Start a project with Northup Studio for ${service.title}`}
                    className="flex-1 py-2.5 px-3 rounded-xl font-mono text-[11px] sm:text-[12px] font-bold uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-1.5 bg-[#FF4D0A] hover:bg-[#ff6224] text-white shadow-md active:scale-95"
                  >
                    <span>Start a Project</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  {service.slugRoute ? (
                    <a
                      href={service.slugRoute}
                      onClick={(e) => {
                        if (onNavigate) {
                          e.preventDefault()
                          onNavigate(service.slugRoute)
                        }
                      }}
                      data-cursor="hover"
                      title="View complete specifications and case studies"
                      aria-label={`View complete ${service.title} service guide and specifications`}
                      className="py-2.5 px-3 rounded-xl font-mono text-[11px] sm:text-[12px] font-medium uppercase tracking-wider transition-colors duration-200 bg-white/5 hover:bg-white/10 text-[#FF8A3D] hover:text-white border border-[#FF8A3D]/30 inline-flex items-center gap-1"
                    >
                      <span>Guide</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setDetailModalService(service)}
                      data-cursor="hover"
                      title="View complete specifications and turnaround"
                      aria-label={`View detailed specifications for ${service.title}`}
                      className="py-2.5 px-3 rounded-xl font-mono text-[11px] sm:text-[12px] font-medium uppercase tracking-wider transition-colors duration-200 bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10"
                    >
                      <span>Specs</span>
                    </button>
                  )}
                </div>
              </motion.div>
            )
          })}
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
