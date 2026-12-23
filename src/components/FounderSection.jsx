import React, { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion, useInView } from 'framer-motion'

const EXPERTISE_AREAS = [
  { code: '01', label: 'Creative Direction' },
  { code: '02', label: 'Visual Design' },
  { code: '03', label: 'Digital Development' },
]

// Subtle inline SVG grain pattern for editorial print depth
const NOISE_TEXTURE_URI =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")"

export default function FounderSection({ onOpenContact }) {
  const sectionRef = useRef(null)
  const portraitRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const isInView = useInView(sectionRef, { once: true, amount: 0.12 })
  const easeCurve = [0.16, 1, 0.3, 1]

  // Gentle scroll-linked parallax for the founder portrait
  const { scrollYProgress } = useScroll({
    target: portraitRef,
    offset: ['start end', 'end start'],
  })

  const portraitY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [-18, 18]
  )

  const handleContactClick = () => {
    if (onOpenContact) {
      onOpenContact('Project Inquiry: Founder Section')
    } else if (typeof document !== 'undefined') {
      const footer = document.querySelector('footer')
      footer?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const show = shouldReduceMotion || isInView

  return (
    <div
      ref={sectionRef}
      className="relative pb-12 sm:pb-16 lg:pb-20 mb-10 sm:mb-14 xl:mb-16 border-b border-white/[0.06]"
    >
      {/* Background Atmosphere: Delicate Grid Lines, Noise Texture, Atmospheric Glow & Oversized Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -inset-5 sm:-inset-8 lg:-inset-10 xl:-inset-12 overflow-hidden rounded-[22px] sm:rounded-[28px]"
      >
        {/* Architectural 1px Swiss grid with radial fade */}
        <div
          className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:44px_44px] sm:bg-[size:56px_56px]"
          style={{
            maskImage:
              'radial-gradient(ellipse 85% 75% at 62% 45%, #000 30%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 85% 75% at 62% 45%, #000 30%, transparent 100%)',
          }}
        />

        {/* Subtle tactile film grain */}
        <div
          className="absolute inset-0 opacity-[0.032] mix-blend-overlay"
          style={{ backgroundImage: NOISE_TEXTURE_URI }}
        />

        {/* Restrained atmospheric orange gradient wash */}
        <div
          className="absolute -top-20 right-[-8%] w-[520px] sm:w-[680px] h-[520px] sm:h-[680px] opacity-80"
          style={{
            background:
              'radial-gradient(circle at center, rgba(255, 77, 10, 0.13) 0%, rgba(255, 135, 56, 0.04) 42%, transparent 72%)',
          }}
        />

        {/* Oversized low-opacity decorative typography */}
        <div className="absolute bottom-6 sm:bottom-10 left-4 sm:left-8 font-anton text-[clamp(4.5rem,13vw,11.5rem)] leading-[0.85] tracking-tight text-white/[0.022] uppercase whitespace-nowrap">
          FOUNDER
        </div>
      </div>

      {/* Top Editorial Registration Bar */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
        animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
        transition={{ duration: 0.6, ease: easeCurve }}
        className="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-6 sm:pb-8 mb-8 sm:mb-10 lg:mb-12 border-b border-white/[0.06]"
      >
        <div className="flex items-center gap-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D0A] shadow-[0_0_8px_rgba(255,77,10,0.85)]" />
          <span className="font-mono text-[11px] sm:text-[12px] font-semibold tracking-[0.22em] text-[#FF8738] uppercase">
            THE MIND BEHIND NORTHUP
          </span>
        </div>

        <div className="hidden sm:flex items-center gap-4 font-mono text-[10px] tracking-[0.2em] text-white/35 uppercase">
          <span>[ 01 // LEADERSHIP ]</span>
          <span className="text-white/15">•</span>
          <span>DESIGN &amp; ENGINEERING</span>
        </div>
      </motion.div>

      {/* Main Asymmetrical Two-Column Editorial Grid */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 lg:gap-12 xl:gap-16 items-center">
        {/* LEFT COLUMN: Typography, Philosophy, Expertise & CTA */}
        <div className="md:col-span-7 flex flex-col items-start">
          {/* Founder Name & Role Eyebrow */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.6, delay: shouldReduceMotion ? 0 : 0.05, ease: easeCurve }}
            className="flex items-center gap-3 mb-4 sm:mb-5"
          >
            <span className="w-6 h-px bg-[#FF4D0A]/80" />
            <span className="font-mono text-[11px] sm:text-[12px] tracking-[0.18em] text-white/60 uppercase">
              Tanay Deshmukh — Founder
            </span>
          </motion.div>

          {/* Main Heading with Masked Line-by-Line Reveal */}
          <h3 className="font-hammer text-[34px] sm:text-[44px] md:text-[38px] lg:text-[48px] xl:text-[58px] 2xl:text-[66px] leading-[1.02] tracking-tight text-[#F5F1ED] mb-6 sm:mb-7">
            <span className="sr-only">Creativity meets technical precision.</span>
            <span aria-hidden="true" className="block overflow-hidden">
              <motion.span
                initial={shouldReduceMotion ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }}
                animate={show ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0 }}
                transition={{ duration: 0.75, delay: shouldReduceMotion ? 0 : 0.1, ease: easeCurve }}
                className="block"
              >
                Creativity meets
              </motion.span>
            </span>
            <span aria-hidden="true" className="block overflow-hidden pt-1">
              <motion.span
                initial={shouldReduceMotion ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }}
                animate={show ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0 }}
                transition={{ duration: 0.75, delay: shouldReduceMotion ? 0 : 0.2, ease: easeCurve }}
                className="block text-transparent bg-clip-text bg-gradient-to-r from-[#F5F1ED] via-[#FF8738] to-[#FF4D0A]"
              >
                technical precision.
              </motion.span>
            </span>
          </h3>

          {/* Supporting Philosophy Paragraph */}
          <motion.p
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.7, delay: shouldReduceMotion ? 0 : 0.26, ease: easeCurve }}
            className="font-mono text-[13px] sm:text-[14px] lg:text-[15px] xl:text-[16px] text-white/70 leading-[1.75] max-w-[560px] mb-7 sm:mb-8"
          >
            Building meaningful digital experiences through design, technology and an obsession with details. Turning ambitious ideas into identities, visuals and digital experiences.
          </motion.p>

          {/* Three Small Expertise Indicators with Hover Interactions */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.65, delay: shouldReduceMotion ? 0 : 0.32, ease: easeCurve }}
            className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-8 sm:mb-10"
          >
            {EXPERTISE_AREAS.map((item) => (
              <div
                key={item.code}
                className="group/pill relative inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-white/[0.025] border border-white/[0.09] hover:border-[#FF4D0A]/50 hover:bg-[#FF4D0A]/[0.08] hover:-translate-y-0.5 transition-all duration-300 cursor-default"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-white/30 group-hover/pill:bg-[#FF4D0A] group-hover/pill:shadow-[0_0_8px_rgba(255,77,10,0.9)] transition-all duration-300" />
                <span className="font-mono text-[10px] text-[#FF8738]/70 group-hover/pill:text-[#FF8738] tracking-wider transition-colors">
                  {item.code}
                </span>
                <span className="font-mono text-[11px] sm:text-[12px] text-white/80 group-hover/pill:text-white tracking-wide transition-colors">
                  {item.label}
                </span>
              </div>
            ))}
          </motion.div>

          {/* Subtle Editorial Text Link CTA */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.6, delay: shouldReduceMotion ? 0 : 0.4, ease: easeCurve }}
          >
            <button
              type="button"
              onClick={handleContactClick}
              data-cursor="hover"
              className="group relative inline-flex items-center gap-3 py-2 font-mono text-[12px] sm:text-[13px] font-bold tracking-[0.2em] text-[#F5F1ED] hover:text-[#FF8738] uppercase transition-colors duration-300 cursor-pointer"
            >
              <span>LET&apos;S CREATE SOMETHING</span>
              <span
                aria-hidden="true"
                className="inline-block text-[#FF4D0A] transition-transform duration-300 group-hover:translate-x-1.5"
              >
                →
              </span>
              <span className="absolute left-0 bottom-0 h-px w-full bg-white/20 origin-left transition-colors duration-300 group-hover:bg-[#FF4D0A]" />
            </button>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: Prominent Editorial Founder Portrait */}
        <div className="md:col-span-5 relative flex justify-center md:justify-end">
          <motion.div
            ref={portraitRef}
            initial={shouldReduceMotion ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 28, scale: 0.985 }}
            animate={show ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 28, scale: 0.985 }}
            transition={{ duration: 0.8, delay: shouldReduceMotion ? 0 : 0.14, ease: easeCurve }}
            className="relative w-full max-w-[400px] md:max-w-none lg:max-w-[460px] xl:max-w-[490px]"
          >
            {/* Animated Subtle Orange Ambient Glow Behind Portrait */}
            <motion.div
              aria-hidden="true"
              animate={
                shouldReduceMotion
                  ? undefined
                  : {
                      scale: [1, 1.06, 1],
                      opacity: [0.55, 0.82, 0.55],
                      x: [0, 8, -4, 0],
                      y: [0, -6, 6, 0],
                    }
              }
              transition={
                shouldReduceMotion
                  ? undefined
                  : {
                      duration: 10,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }
              }
              className="pointer-events-none absolute -inset-5 sm:-inset-8 rounded-full blur-3xl"
              style={{
                background:
                  'radial-gradient(circle at 55% 45%, rgba(255, 77, 10, 0.28) 0%, rgba(255, 135, 56, 0.12) 45%, transparent 74%)',
              }}
            />

            {/* Minimal Vertical Decorative Line & Graphic Detail (Left Outer Edge on Desktop) */}
            <div
              aria-hidden="true"
              className="hidden sm:flex flex-col items-center gap-3 absolute -left-5 lg:-left-7 top-6 bottom-6 pointer-events-none select-none"
            >
              <span className="w-1.5 h-1.5 rounded-full border border-[#FF4D0A]/80" />
              <span className="w-px flex-1 bg-gradient-to-b from-[#FF4D0A]/70 via-white/15 to-transparent" />
              <span
                className="font-mono text-[9px] tracking-[0.26em] text-white/35 uppercase"
                style={{ writingMode: 'vertical-rl' }}
              >
                NORTHUP // 01
              </span>
            </div>

            {/* Editorial Portrait Frame (Clean rounded corners, restrained hairline border) */}
            <div className="group relative aspect-[4/5] w-full rounded-[20px] sm:rounded-[24px] overflow-hidden bg-[#090807] border border-white/[0.11] shadow-[0_28px_70px_rgba(0,0,0,0.85)]">
              {/* Parallax Image Wrapper */}
              <motion.div
                style={{ y: portraitY }}
                className="relative w-full h-full scale-[1.08] will-change-transform"
              >
                <img
                  src="/assets/tanay.png"
                  alt="Tanay Deshmukh - Founder at Northup Studio"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top contrast-[1.04] saturate-[0.94] group-hover:saturate-[1.04] transition-[filter,transform] duration-700"
                />
              </motion.div>

              {/* Editorial Tonal Vignette & Subtle Specular Rim */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080706] via-[#080706]/15 to-transparent opacity-95" />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/45 to-transparent" />

              {/* Subtle Corner Registration Ticks */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-3.5 right-3.5 w-3 h-3 border-t border-r border-white/25"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3.5 right-3.5 w-3 h-3 border-b border-r border-[#FF4D0A]/45"
              />

              {/* Floating Location Indicator: BASED IN INDIA */}
              <div className="absolute top-4 left-4 sm:top-5 sm:left-5 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/65 backdrop-blur-md border border-white/[0.14]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D0A] shadow-[0_0_8px_#FF4D0A]" />
                <span className="font-mono text-[10px] sm:text-[11px] font-medium tracking-[0.18em] text-white/90 uppercase whitespace-nowrap">
                  BASED IN INDIA
                </span>
              </div>

              {/* Integrated Minimal Editorial Caption */}
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 flex items-end justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.18em] text-[#FF8738] uppercase mb-1">
                    Founder &amp; Creative Lead
                  </p>
                  <h4 className="font-mono text-[18px] sm:text-[21px] xl:text-[23px] font-bold text-[#F5F1ED] leading-tight">
                    Tanay Deshmukh
                  </h4>
                </div>

                <span className="font-mono text-[10px] tracking-[0.2em] text-white/40 uppercase pb-1 whitespace-nowrap shrink-0">
                  [ 01 ]
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
