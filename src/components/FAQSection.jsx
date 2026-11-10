import React, { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Plus, ArrowUpRight } from 'lucide-react'

const faqItems = [
  {
    num: "01.",
    question: "Who owns the website, source code and brand assets after delivery?",
    answer: "Once the project is fully paid for, ownership of the agreed custom deliverables transfers to the client. We provide the source code, design files and relevant assets as outlined in the project agreement. Third-party tools, fonts and licensed assets remain subject to their respective licences."
  },
  {
    num: "02.",
    question: "How does your pricing and payment structure work?",
    answer: "Every project is scoped individually. We typically work with an upfront deposit to begin, milestone-based payments during development and a final payment before handover. The complete payment schedule is agreed upon before work starts."
  },
  {
    num: "03.",
    question: "How long does a typical project take?",
    answer: "Most website and brand identity projects take around 4–8 weeks, depending on scope, complexity, feedback and content availability. We establish a project timeline before starting."
  },
  {
    num: "04.",
    question: "How many revisions are included?",
    answer: "Each project includes agreed revision rounds at key design and development stages. Additional revisions or changes outside the approved scope can be quoted separately."
  },
  {
    num: "05.",
    question: "Will I be able to update and manage my website myself?",
    answer: "Yes. Where applicable, we can integrate a CMS or provide an appropriate admin interface so your team can manage content, images and other supported website information without editing code."
  },
  {
    num: "06.",
    question: "Who handles domain, hosting and ongoing maintenance?",
    answer: "We can help configure your domain, hosting and deployment. After launch, maintenance can be handled by your team or through a separate ongoing support arrangement with Northup Studio."
  },
  {
    num: "07.",
    question: "What happens if I need changes after the website goes live?",
    answer: "We offer post-launch support for agreed fixes and can discuss additional improvements, new features and ongoing development through a separate scope or maintenance plan."
  },
  {
    num: "08.",
    question: "Will my website be optimised for SEO, speed and mobile devices?",
    answer: "Yes. Our development process considers responsive layouts, technical SEO foundations, performance optimisation and accessibility. Search rankings and business results depend on several factors beyond website development, so we don't promise guaranteed rankings."
  },
  {
    num: "09.",
    question: "Can you work with my existing brand, website or business systems?",
    answer: "Absolutely. We can work with existing brand assets, websites, APIs and business tools. We'll first review your current setup and recommend whether to improve, integrate or rebuild specific parts."
  },
  {
    num: "10.",
    question: "What happens if the project scope changes after we begin?",
    answer: "We'll review the requested changes, explain their impact on cost and timeline, and get your approval before proceeding. No unexpected scope changes should be treated as automatically included."
  },
  {
    num: "11.",
    question: "Do you sign contracts or project agreements?",
    answer: "Yes. We define project scope, deliverables, timelines, payment milestones, revision terms and ownership arrangements in writing before work begins."
  },
  {
    num: "12.",
    question: "Do you provide support after project handover?",
    answer: "Yes. We provide a structured handover with the agreed files, access credentials and relevant documentation. Ongoing support and maintenance can be arranged separately."
  }
]

export default function FAQSection({ onOpenContact }) {
  const [openIndex, setOpenIndex] = useState(0) // First question open by default for immediate engagement
  const shouldReduceMotion = useReducedMotion()

  const toggleItem = (index) => {
    setOpenIndex(prev => prev === index ? null : index)
  }

  const easeCurve = [0.16, 1, 0.3, 1]

  return (
    <section
      id="faq"
      className="relative z-10 py-10 sm:py-16 lg:py-20 xl:py-24 px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 max-w-[1720px] 2xl:max-w-[1820px] mx-auto select-none"
      aria-label="Frequently Asked Questions"
    >
      {/* 
        Warm Architectural White Monograph Card 
        Seamlessly integrates with the BrandPromise monograph aesthetic directly above it.
      */}
      <div className="relative rounded-[24px] sm:rounded-[36px] xl:rounded-[44px] overflow-hidden bg-gradient-to-b from-[#FAF8F5] via-[#F8F5F0] to-[#F5F1EB] border border-[#E7E2D8] shadow-[0_24px_70px_rgba(0,0,0,0.45)] px-5 sm:px-10 lg:px-14 xl:px-20 py-10 sm:py-14 lg:py-18 xl:py-22">
        
        {/* Subtle architectural coordinates in corner */}
        <div 
          className="absolute top-4 sm:top-5 xl:top-7 right-5 sm:right-6 xl:right-9 font-mono text-[9px] sm:text-[10px] xl:text-[11px] text-[#8C827A] uppercase tracking-widest hidden sm:block select-none" 
          aria-hidden="true"
        >
          [ 12 DIRECT QUESTIONS ]
        </div>

        {/* Section Header */}
        <motion.div 
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, ease: easeCurve }}
          className="mb-8 sm:mb-12 xl:mb-16"
        >
          {/* Eyebrow with Animated Tracking */}
          <motion.div 
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10, letterSpacing: '0.28em' }}
            whileInView={{ opacity: 1, y: 0, letterSpacing: '0.22em' }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: easeCurve }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 xl:px-4 xl:py-2 rounded-full bg-black/[0.04] border border-black/[0.09] mb-4 sm:mb-5 font-mono text-[10px] sm:text-[11px] xl:text-[12px] font-semibold text-[#1F1D1A] uppercase"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF5500] animate-pulse" />
            <span>COMMON QUESTIONS</span>
          </motion.div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-8 xl:gap-12">
            {/* Heading with Line-by-Line Masked Typography Reveal */}
            <h2 
              id="faq-heading"
              className="font-hammer text-[clamp(2.1rem,4.5vw,3.8rem)] xl:text-[clamp(3.2rem,4.2vw,4.6rem)] leading-[1.04] tracking-tight uppercase text-[#0F0E0C] max-w-[760px] xl:max-w-[920px] 2xl:max-w-[1000px] overflow-hidden"
            >
              <span className="sr-only">Before we build something together.</span>
              <span aria-hidden="true" className="block overflow-hidden">
                <motion.span
                  initial={shouldReduceMotion ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }}
                  whileInView={{ y: '0%', opacity: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.75, ease: easeCurve }}
                  className="block"
                >
                  Before we build
                </motion.span>
              </span>
              <span aria-hidden="true" className="block overflow-hidden pt-0.5 sm:pt-1">
                <motion.span
                  initial={shouldReduceMotion ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }}
                  whileInView={{ y: '0%', opacity: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.75, delay: 0.12, ease: easeCurve }}
                  className="block text-[#FF5500]"
                >
                  something together.
                </motion.span>
              </span>
            </h2>

            <motion.p 
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.2, ease: easeCurve }}
              className="font-mono text-[13px] sm:text-[14px] xl:text-[16px] text-[#544E48] max-w-[380px] xl:max-w-[460px] leading-relaxed font-normal"
            >
              A few things worth knowing before we get started.
            </motion.p>
          </div>
        </motion.div>

        {/* Integrated Editorial Accordion Stack */}
        <div 
          role="region" 
          aria-label="Frequently Asked Questions" 
          className="space-y-3 sm:space-y-3.5 xl:space-y-4"
        >
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index

            return (
              <motion.div
                key={item.num}
                initial={shouldReduceMotion ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 25, scale: 0.99 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ 
                  duration: 0.6, 
                  delay: shouldReduceMotion ? 0 : Math.min(index * 0.05, 0.4), 
                  ease: easeCurve 
                }}
                className={`group relative rounded-2xl sm:rounded-3xl xl:rounded-[28px] border transition-all duration-300 overflow-hidden ${
                  isOpen 
                    ? 'bg-white border-[#FF5500]/50 shadow-[0_12px_36px_rgba(0,0,0,0.08)]' 
                    : 'bg-[#FBF9F6] border-[#E5DFD7] hover:border-[#FF5500]/40 hover:bg-white shadow-[0_4px_16px_rgba(0,0,0,0.03)]'
                }`}
              >
                {/* Active side indicator accent line */}
                <div 
                  className={`absolute top-0 bottom-0 left-0 w-1 bg-[#FF5500] transition-opacity duration-300 ${
                    isOpen ? 'opacity-100' : 'opacity-0'
                  }`}
                  aria-hidden="true"
                />

                <button
                  type="button"
                  id={`faq-btn-${index}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${index}`}
                  onClick={() => toggleItem(index)}
                  className="w-full text-left p-5 sm:p-7 md:p-8 xl:p-9 flex items-start sm:items-center justify-between gap-4 sm:gap-8 xl:gap-12 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#FF5500] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F5]"
                >
                  {/* Left: Number & Question */}
                  <div className="flex items-start sm:items-center gap-4 sm:gap-6 xl:gap-8 flex-1 min-w-0">
                    <span 
                      className={`font-mono text-[12px] sm:text-[14px] xl:text-[16px] font-bold tracking-wider pt-0.5 sm:pt-0 transition-colors duration-200 shrink-0 ${
                        isOpen ? 'text-[#FF5500]' : 'text-[#8C827A] group-hover:text-[#FF5500]'
                      }`}
                    >
                      {item.num}
                    </span>

                    {/* Question text with subtle upward entrance */}
                    <div className="overflow-hidden">
                      <motion.h3 
                        initial={shouldReduceMotion ? { y: 0, opacity: 1 } : { y: 12, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : 0.06 + index * 0.02, ease: easeCurve }}
                        className={`font-hammer text-[18px] sm:text-[22px] md:text-[25px] xl:text-[28px] leading-snug tracking-normal transition-colors duration-200 ${
                          isOpen ? 'text-[#0F0E0C]' : 'text-[#1F1D1A] group-hover:text-[#0F0E0C]'
                        }`}
                      >
                        {item.question}
                      </motion.h3>
                    </div>
                  </div>

                  {/* Right: Custom Animated Indicator */}
                  <div 
                    className={`shrink-0 w-9 h-9 sm:w-11 sm:h-11 xl:w-12 xl:h-12 rounded-full border flex items-center justify-center transition-all duration-300 ${
                      isOpen 
                        ? 'bg-[#FF5500] border-[#FF5500] text-white rotate-45 shadow-[0_0_16px_rgba(255,85,0,0.35)]' 
                        : 'bg-black/[0.04] border-black/10 text-[#0F0E0C] group-hover:border-[#FF5500]/40 group-hover:text-[#FF5500] rotate-0'
                    }`}
                    aria-hidden="true"
                  >
                    <Plus className="w-4 h-4 sm:w-5 sm:h-5 xl:w-6 xl:h-6 transition-transform duration-300" />
                  </div>
                </button>

                {/* Collapsible Answer Region with Smooth Height Interpolation */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${index}`}
                      role="region"
                      aria-labelledby={`faq-btn-${index}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ 
                        height: "auto", 
                        opacity: 1,
                        transition: {
                          height: { duration: 0.38, ease: easeCurve },
                          opacity: { duration: 0.28, delay: 0.08 }
                        }
                      }}
                      exit={{ 
                        height: 0, 
                        opacity: 0,
                        transition: {
                          height: { duration: 0.28, ease: [0.33, 1, 0.68, 1] },
                          opacity: { duration: 0.2 }
                        }
                      }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-7 md:px-8 xl:px-9 pb-6 sm:pb-8 xl:pb-9 pt-1">
                        <div className="pl-0 sm:pl-[42px] md:pl-[50px] xl:pl-[60px] border-l-2 border-[#FF5500]/30 ml-2 sm:ml-4">
                          <p className="font-mono text-[13.5px] sm:text-[15px] xl:text-[16.5px] leading-relaxed text-[#2B2724] font-normal pl-4">
                            {item.answer}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom Direct Studio Line */}
        <div className="mt-8 sm:mt-12 xl:mt-16 pt-6 sm:pt-8 xl:pt-10 border-t border-[#E5DFD7] flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[12px] sm:text-[13px] xl:text-[14px] text-[#544E48]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#FF5500]" />
            <span>Have a question not listed here?</span>
          </div>

          <button
            type="button"
            onClick={() => onOpenContact && onOpenContact('General Project Inquiry')}
            data-cursor="hover"
            className="group inline-flex items-center gap-1.5 text-[#0F0E0C] hover:text-[#FF5500] font-bold tracking-wider uppercase transition-colors"
          >
            <span>Ask us directly</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  )
}
