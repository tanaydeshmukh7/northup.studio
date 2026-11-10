import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function CTASection({ onOpenContact }) {
  const shouldReduceMotion = useReducedMotion()
  const easeCurve = [0.16, 1, 0.3, 1]

  return (
    <section className="relative py-16 sm:py-28 xl:py-36 px-4 sm:px-8 xl:px-12 text-center bg-white select-none overflow-hidden">
      
      {/* Background warm subtle ambient radial light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] xl:w-[800px] h-[350px] xl:h-[450px] bg-gradient-radial from-[#FF4D0A]/10 via-transparent to-transparent blur-[90px] xl:blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-[1000px] xl:max-w-[1240px] 2xl:max-w-[1360px] mx-auto flex flex-col items-center">
        
        {/* Label: {WE ARE SERIOUS} with Animated Tracking & Opacity */}
        <motion.div 
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10, letterSpacing: '0.28em' }}
          whileInView={{ opacity: 1, y: 0, letterSpacing: '0.18em' }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, ease: easeCurve }}
          className="font-mono text-[14px] sm:text-[16px] lg:text-[18px] xl:text-[20px] text-black/80 font-bold uppercase mb-3 xl:mb-4 flex items-center gap-2"
        >
          <span>{'{WE ARE SERIOUS}'}</span>
        </motion.div>

        {/* Headline: LET’S MAKE IT HAPPEN with Cinematic Staggered Line & Word Reveal */}
        <h2 className="font-hammer text-[46px] sm:text-[68px] lg:text-[88px] xl:text-[104px] 2xl:text-[118px] font-bold text-black uppercase tracking-tight leading-[0.95] mb-8 xl:mb-10 overflow-hidden">
          <span className="sr-only">LET’S MAKE IT HAPPEN</span>
          
          {/* Line 1: LET'S MAKE */}
          <span aria-hidden="true" className="block overflow-hidden">
            <span className="inline-flex gap-x-3 sm:gap-x-4 xl:gap-x-6">
              <motion.span
                initial={shouldReduceMotion ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }}
                whileInView={{ y: '0%', opacity: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.75, delay: 0.1, ease: easeCurve }}
                className="inline-block"
              >
                LET’S
              </motion.span>
              <motion.span
                initial={shouldReduceMotion ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }}
                whileInView={{ y: '0%', opacity: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.75, delay: 0.18, ease: easeCurve }}
                className="inline-block"
              >
                MAKE
              </motion.span>
            </span>
          </span>

          {/* Line 2: IT HAPPEN */}
          <span aria-hidden="true" className="block overflow-hidden pt-1 sm:pt-2 xl:pt-3">
            <span className="inline-flex gap-x-3 sm:gap-x-4 xl:gap-x-6">
              <motion.span
                initial={shouldReduceMotion ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }}
                whileInView={{ y: '0%', opacity: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.75, delay: 0.26, ease: easeCurve }}
                className="inline-block text-[#FF4D0A]"
              >
                IT
              </motion.span>
              <motion.span
                initial={shouldReduceMotion ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }}
                whileInView={{ y: '0%', opacity: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.75, delay: 0.34, ease: easeCurve }}
                className="inline-block text-black"
              >
                HAPPEN
              </motion.span>
            </span>
          </span>
        </h2>

        {/* REACH OUT Solid Black Pill Button with Magnetic Hover Feel & Staggered Entrance */}
        <motion.button 
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, delay: 0.44, ease: easeCurve }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => onOpenContact('General Project Inquiry')}
          data-cursor="hover"
          className="group relative px-9 xl:px-12 py-3.5 sm:py-4 xl:py-5 rounded-full bg-black hover:bg-neutral-900 text-white font-mono text-[14px] sm:text-[16px] xl:text-[18px] font-bold tracking-widest uppercase transition-all duration-300 shadow-xl hover:shadow-[0_10px_30px_rgba(0,0,0,0.35)] flex items-center gap-2.5 xl:gap-3 border border-black cursor-pointer"
        >
          <span className="inline-block group-hover:tracking-[0.16em] transition-all duration-200">REACH OUT</span>
          <ArrowRight className="w-4 h-4 xl:w-5 xl:h-5 text-white group-hover:translate-x-1.5 transition-transform duration-200" />
        </motion.button>

      </div>
    </section>
  )
}
