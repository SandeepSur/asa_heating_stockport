"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { siteData } from "@/data/site";
import {
  ScrollReveal,
  WordReveal,
} from "@/components/ui/MotionPrimitives";
import {
  DecorativeBoilerIllustration,
  ParallaxWatermark,
} from "@/components/ui/HeatingGraphics";

export function FaqSection() {
  const { faqs } = siteData;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative overflow-hidden py-16 sm:py-24 bg-[#F7F5F2]"
    >
      <ParallaxWatermark text="ANSWERS" direction={1} className="top-8" />
      <DecorativeBoilerIllustration className="hidden xl:block absolute bottom-10 left-8 w-32 h-40 opacity-60" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-10 sm:mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D63A2F] mb-3">
              HELPFUL ANSWERS
            </p>
            <WordReveal
              text="Frequently asked questions"
              as="h2"
              className="font-heading font-bold text-[#1E3A5F] text-[clamp(2.2rem,4.4vw,3.9rem)] leading-[1.04] tracking-[-0.03em]"
            />
          </div>
        </ScrollReveal>

        <div className="space-y-3.5">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;

            return (
              <ScrollReveal key={faq.question} staggerIndex={idx % 4}>
                <div
                  className={`rounded-[24px] bg-white border transition-colors ${
                    isOpen
                      ? "border-[#D63A2F]/50 shadow-[0_12px_30px_rgba(30,58,95,0.08)]"
                      : "border-[#1E3A5F]/10"
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 text-left px-6 py-5 font-heading font-bold text-base sm:text-lg text-[#1E3A5F] cursor-pointer rounded-[24px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D63A2F]"
                    >
                      <span>{faq.question}</span>
                      <span
                        className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? "bg-[#D63A2F] text-white"
                            : "bg-[#F7F5F2] text-[#1E3A5F]"
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <Plus className="w-4 h-4" aria-hidden="true" />
                        )}
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-0 text-sm sm:text-base text-[#4A5568] leading-relaxed">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
