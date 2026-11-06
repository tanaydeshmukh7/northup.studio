import React, { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Plus, ArrowUpRight } from 'lucide-react'

const faqItems = [
  {
    num: "01.",
    question: "How long does a typical project take?",
    answer: "Every project has a different scope. A typical website or brand project may take around 4–8 weeks, depending on complexity, deliverables and feedback cycles. We establish a realistic timeline before work begins."
  },
  {
    num: "02.",
    question: "Do you provide ongoing support after launch?",
    answer: "Yes, ongoing support and maintenance can be discussed depending on the project. This may include updates, technical assistance, performance improvements and continued development."
  },
  {
    num: "03.",
    question: "Who owns the final website and design files?",
    answer: "Ownership and handoff terms are agreed upon before the project begins. Once the agreed payments and deliverables are complete, we provide the agreed project files, assets and access. Third-party licences and tools remain subject to their respective terms."
  },
  {
    num: "04.",
    question: "Can you redesign or improve my existing website?",
    answer: "Absolutely. We can evaluate your existing website, identify opportunities for improvement and recommend a redesign, performance upgrade or technical enhancement based on your goals."
  },
  {
    num: "05.",
    question: "Do you work with startups and early-stage businesses?",
    answer: "Yes. We work with businesses at different stages. The project scope and approach are tailored to your requirements, priorities and available budget."
  },
  {
    num: "06.",
    question: "What happens after I submit an enquiry?",
    answer: "We review your enquiry, understand your requirements and get in touch to discuss the next steps. If the project is a good fit, we can define the scope, timeline and proposal."
  },
  {
    num: "07.",
    question: "Can you handle both design and development?",
    answer: "Yes. Northup combines brand identity, digital design and custom web engineering, allowing the visual direction and technical execution to work together."
  },
  {
    num: "08.",
    question: "How do we get started?",
    answer: "Start by submitting a project enquiry. Share your idea, goals and requirements. We will take it from there."
  }
]

export default function FAQSection({ onOpenContact }) {
  const [openIndex, setOpenIndex] = useState(0)
  const shouldReduceMotion = useReducedMotion()

  const easeCurve = [0.16, 1, 0.3, 1]

  const toggleItem = (index) => {
    setOpenIndex(prev => (prev === index ? null : index))
  }

  return (
    <section 
      id="faq" 
      className="relative z-10 py-10 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-10 max-w-[1400px] mx-auto select-none scroll-mt-24"
      aria-labelledby="faq-heading"
    >
      {/* 
        Warm White Architectural Canvas Card
        Seamlessly connects with Studio Promise above and provides razor-sharp contrast
        for deep charcoal typography, eliminating washed-out headings or abrupt dark blocks.
      */}
      <div className="relative rounded-[24px] sm:rounded-[36px] overflow-hidden bg-gradient-to-b from-[#FAF8F5] via-[#F8F5F0] to-[#F5F1EB] border border-[#E7E2D8] shadow-[0_24px_70px_rgba(0,0,0,0.45)] px-5 sm:px-10 lg:px-14 py-12 sm:py-16 lg:py-20 text-[#0F0E0C]">
        
        {/* Subtle architectural coordinates in corners */}
        <div 
          className="absolute top-4 sm:top-5 left-5 sm:left-6 font-mono text-[9px] sm:text-[10px] text-[#8C827A] uppercase tracking-widest hidden sm:block select-none" 
          aria-hidden="true"
        >
          [ COMMON QUESTIONS &times; Q&amp;A ]
        </div>
        <div 
          className="absolute top-4 sm:top-5 right-5 sm:right-6 font-mono text-[9px] sm:text-[10px] text-[#8C827A] uppercase tracking-widest hidden sm:block select-none" 
          aria-hidden="true"
        >
          [ 08 DIRECT QUESTIONS ]
        </div>

        {/* Section Header */}
        <motion.div 
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, ease: easeCurve }}
          className="mb-8 sm:mb-12"
        >
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-black/[0.04] border border-black/[0.09] mb-4 sm:mb-5 font-mono text-[10px] sm:text-[11px] font-semibold text-[#1F1D1A] uppercase tracking-[0.22em]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF5500] animate-pulse" />
            <span>COMMON QUESTIONS</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-8">
            <h2 
              id="faq-heading"
              className="font-hammer text-[clamp(2.1rem,4.5vw,3.8rem)] leading-[1.04] tracking-tight uppercase text-[#0F0E0C] max-w-[760px]"
            >
              Before we build <br className="hidden sm:inline" />
              <span className="text-[#FF5500]">something together.</span>
            </h2>

            <p className="font-mono text-[13px] sm:text-[14px] text-[#544E48] max-w-[380px] leading-relaxed font-normal">
              A few things worth knowing before we get started.
            </p>
          </div>
        </motion.div>

        {/* Integrated Editorial Accordion Stack */}
        <div 
          role="region" 
          aria-label="Frequently Asked Questions" 
          className="space-y-3 sm:space-y-3.5"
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
                className={`group relative rounded-2xl sm:rounded-3xl border transition-all duration-300 overflow-hidden ${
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
                  className="w-full text-left p-5 sm:p-7 md:p-8 flex items-start sm:items-center justify-between gap-4 sm:gap-8 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#FF5500] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F5]"
                >
                  {/* Left: Number & Question */}
                  <div className="flex items-start sm:items-center gap-4 sm:gap-6 flex-1 min-w-0">
                    <span 
                      className={`font-mono text-[12px] sm:text-[14px] font-bold tracking-wider pt-0.5 sm:pt-0 transition-colors duration-200 shrink-0 ${
                        isOpen ? 'text-[#FF5500]' : 'text-[#8C827A] group-hover:text-[#FF5500]'
                      }`}
                    >
                      {item.num}
                    </span>

                    <h3 
                      className={`font-hammer text-[18px] sm:text-[22px] md:text-[25px] leading-snug tracking-normal transition-colors duration-200 ${
                        isOpen ? 'text-[#0F0E0C]' : 'text-[#1F1D1A] group-hover:text-[#0F0E0C]'
                      }`}
                    >
                      {item.question}
                    </h3>
                  </div>

                  {/* Right: Custom Animated Indicator */}
                  <div 
                    className={`shrink-0 w-9 h-9 sm:w-11 sm:h-11 rounded-full border flex items-center justify-center transition-all duration-300 ${
                      isOpen 
                        ? 'bg-[#FF5500] border-[#FF5500] text-white rotate-45 shadow-[0_0_16px_rgba(255,85,0,0.35)]' 
                        : 'bg-black/[0.04] border-black/10 text-[#0F0E0C] group-hover:border-[#FF5500]/40 group-hover:text-[#FF5500] rotate-0'
                    }`}
                    aria-hidden="true"
                  >
                    <Plus className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300" />
                  </div>
                </button>

                {/* Collapsible Answer Region */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${index}`}
                      role="region"
                      aria-labelledby={`faq-btn-${index}`}
                      initial={shouldReduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                      animate={shouldReduceMotion ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.38, ease: easeCurve }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-7 md:px-8 pb-6 sm:pb-8 pt-1 sm:pt-2 border-t border-black/[0.06] mt-1">
                        <div className="sm:pl-10 lg:pl-12 max-w-[880px]">
                          <p className="font-mono text-[13px] sm:text-[14.5px] text-[#443F3A] leading-relaxed font-normal">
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

        {/* Footer Prompt Card */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2, ease: easeCurve }}
          className="mt-8 sm:mt-12 p-6 sm:p-8 rounded-2xl bg-[#FBF9F6] border border-[#E5DFD7] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-6"
        >
          <div>
            <h4 className="font-hammer text-[18px] sm:text-[20px] text-[#0F0E0C] tracking-wide mb-1">
              Have a question that isn't answered here?
            </h4>
            <p className="font-mono text-[12px] sm:text-[13px] text-[#544E48]">
              Share your project goals or specific requirements with our team directly.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenContact && onOpenContact('General Inquiry / Question')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FF5500] hover:bg-[#ff6a1f] text-white font-mono text-[11px] sm:text-[12px] font-bold tracking-wider uppercase transition-all duration-200 shadow-[0_4px_20px_rgba(255,85,0,0.35)] hover:shadow-[0_6px_28px_rgba(255,85,0,0.5)] shrink-0 active:scale-95 cursor-pointer"
          >
            <span>Ask a Question</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </motion.div>

      </div>
    </section>
  )
}
