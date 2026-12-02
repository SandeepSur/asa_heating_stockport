"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { siteData } from "@/data/site";
import {
  ScrollReveal,
  WordReveal,
  useIsClientAndMobile,
} from "@/components/ui/MotionPrimitives";
import {
  DecorativeRadiatorIllustration,
  ParallaxWatermark,
} from "@/components/ui/HeatingGraphics";

export function HowItWorks() {
  const { howItWorks } = siteData;
  const prefersReduced = useReducedMotion();
  const { mounted } = useIsClientAndMobile();
  const trackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 0.85", "end 0.5"],
  });

  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="relative overflow-hidden py-16 sm:py-24 bg-[#F7F5F2]">
      <ParallaxWatermark text="PROCESS" direction={1} className="top-6" />
      <DecorativeRadiatorIllustration className="hidden xl:block absolute top-12 left-8 w-44 h-28 opacity-65" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D63A2F] mb-3">
              {howItWorks.eyebrow}
            </p>
            <WordReveal
              text={howItWorks.heading}
              as="h2"
              className="font-heading font-bold text-[#1E3A5F] text-[clamp(2.3rem,4.6vw,4.1rem)] leading-[1.04] tracking-[-0.03em]"
            />
          </div>
        </ScrollReveal>

        <div ref={trackRef} className="relative">
          {/* Desktop horizontal scrubbed heating pipe connecting line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-[16%] right-[16%] h-0.5 bg-[#1E3A5F]/12 overflow-hidden"
          >
            <motion.div
              style={
                !mounted || prefersReduced
                  ? { transformOrigin: "left" }
                  : { scaleX: lineScaleX, transformOrigin: "left" }
              }
              className="h-full w-full bg-gradient-to-r from-[#1E3A5F] via-[#D63A2F] to-[#1E3A5F]"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10 relative">
            {howItWorks.steps.map((step, index) => (
              <ScrollReveal key={step.step} staggerIndex={index}>
                <div className="group relative flex lg:flex-col items-start lg:items-center lg:text-center gap-5 lg:gap-0 bg-white lg:bg-transparent rounded-[24px] p-6 lg:p-0 border border-[#1E3A5F]/10 lg:border-0 shadow-xs lg:shadow-none">
                  {index < howItWorks.steps.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="lg:hidden absolute left-[46px] top-[76px] bottom-[-32px] w-0.5 bg-[#D63A2F]/30"
                    />
                  )}

                  <div className="w-12 h-12 lg:w-22 lg:h-22 rounded-2xl lg:rounded-full bg-white border-2 border-[#D63A2F] shadow-[0_10px_28px_rgba(214,58,47,0.2)] flex items-center justify-center shrink-0 lg:mb-6 relative z-10 group-hover:scale-105 group-hover:-translate-y-1 transition-transform duration-300">
                    <span className="font-heading font-bold text-lg lg:text-2xl text-[#1E3A5F]">
                      {step.step}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-heading font-bold text-xl text-[#1E3A5F] tracking-tight mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed max-w-xs lg:mx-auto">
                      {step.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
