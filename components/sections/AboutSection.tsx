"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, ShieldCheck } from "lucide-react";
import { siteData } from "@/data/site";
import {
  ScrollReveal,
  WordReveal,
  ClipImageReveal,
  ParallaxDepth,
  MagneticWrapper,
} from "@/components/ui/MotionPrimitives";
import {
  DecorativeRadiatorIllustration,
  ParallaxWatermark,
} from "@/components/ui/HeatingGraphics";

export function AboutSection() {
  const { about, business } = siteData;
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="about"
      className="relative overflow-hidden py-16 sm:py-24 bg-white"
    >
      <ParallaxWatermark text="GAS SAFE" direction={1} className="top-8" />
      <DecorativeRadiatorIllustration className="hidden xl:block absolute bottom-8 right-10 w-52 h-32 opacity-75" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Collage of 3 rounded images with multi-speed parallax + floating glass badges */}
          <ScrollReveal amount={0.1} className="lg:col-span-6 relative">
            <div className="grid grid-cols-12 gap-4 items-stretch">
              <div className="col-span-7 space-y-4">
                <ParallaxDepth offset={22}>
                  <ClipImageReveal
                    className="relative aspect-[4/3] rounded-[24px] shadow-md"
                    panelColor="#1E3A5F"
                  >
                    <Image
                      src={about.images[0].src}
                      alt={about.images[0].alt}
                      fill
                      sizes="(max-width: 1024px) 60vw, 340px"
                      className="object-cover"
                    />
                  </ClipImageReveal>
                </ParallaxDepth>

                <ParallaxDepth offset={-18}>
                  <ClipImageReveal
                    className="relative aspect-[4/3] rounded-[24px] shadow-md"
                    panelColor="#D63A2F"
                  >
                    <Image
                      src={about.images[2].src}
                      alt={about.images[2].alt}
                      fill
                      sizes="(max-width: 1024px) 60vw, 340px"
                      className="object-cover"
                    />
                  </ClipImageReveal>
                </ParallaxDepth>
              </div>

              <div className="col-span-5 pt-8">
                <ParallaxDepth offset={-28} className="h-full">
                  <ClipImageReveal
                    className="relative h-full min-h-[260px] rounded-[24px] shadow-lg"
                    panelColor="#1E3A5F"
                  >
                    <Image
                      src={about.images[1].src}
                      alt={about.images[1].alt}
                      fill
                      sizes="(max-width: 1024px) 40vw, 240px"
                      className="object-cover"
                    />
                  </ClipImageReveal>
                </ParallaxDepth>
              </div>
            </div>

            {/* Floating glassmorphism badge 1 */}
            <motion.div
              animate={prefersReduced ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="mt-4 sm:mt-0 sm:absolute sm:-bottom-4 sm:left-6 rounded-full bg-[#1E3A5F]/92 backdrop-blur-xl text-white px-5 py-3 shadow-[0_16px_36px_rgba(30,58,95,0.26)] inline-flex items-center gap-2.5 border border-white/15"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#D63A2F]" aria-hidden="true" />
              <span className="text-sm font-semibold tracking-tight">
                {about.badgeText}
              </span>
            </motion.div>

            {/* Floating glassmorphism badge 2 */}
            <motion.div
              animate={prefersReduced ? undefined : { y: [0, 6, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
              className="hidden sm:inline-flex absolute -top-3 right-4 rounded-full bg-white/85 backdrop-blur-xl text-[#1E3A5F] px-4 py-2 shadow-[0_14px_30px_rgba(30,58,95,0.16)] items-center gap-2 border border-white/80 text-xs font-bold"
            >
              <ShieldCheck className="w-4 h-4 text-[#D63A2F]" aria-hidden="true" />
              Gas Safe Registered
            </motion.div>
          </ScrollReveal>

          {/* Right: Story, checklist, founder signature & CTA */}
          <ScrollReveal amount={0.1} staggerIndex={1} className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D63A2F] mb-3">
                {about.eyebrow}
              </p>
              <WordReveal
                text={about.heading}
                as="h2"
                className="font-heading font-bold text-[#1E3A5F] text-[clamp(2.2rem,4.2vw,3.75rem)] leading-[1.05] tracking-[-0.03em]"
              />
            </div>

            <div className="space-y-4 text-base text-[#4A5568] leading-relaxed">
              {about.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {about.checklist.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-sm font-semibold text-[#1E3A5F]"
                >
                  <span className="w-6 h-6 rounded-full bg-[#D63A2F]/14 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 text-[#D63A2F]" aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-[#1E3A5F]/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-[#D63A2F]/45 shrink-0">
                  <Image
                    src={about.founderAvatar}
                    alt={`${business.founderName}, ${business.founderRole} at ${business.name}`}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="font-heading font-bold text-lg text-[#1E3A5F] italic tracking-tight">
                    {business.founderName}, Founder
                  </div>
                  <div className="text-xs text-[#4A5568]">
                    {business.founderRole} · Gas Safe #{business.gasSafeNumber}
                  </div>
                </div>
              </div>

              <MagneticWrapper>
                <a
                  href="#quote-form"
                  className="btn-shine inline-flex items-center gap-2 rounded-full bg-[#1E3A5F] hover:bg-[#142945] text-white text-sm font-semibold px-6 py-3 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D63A2F]"
                >
                  {about.ctaLabel}
                  <ArrowRight className="w-4 h-4 text-[#D63A2F]" aria-hidden="true" />
                </a>
              </MagneticWrapper>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
