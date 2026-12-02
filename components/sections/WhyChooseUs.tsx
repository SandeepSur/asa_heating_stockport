"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Award, Clock, Receipt, ShieldCheck, Star, Wrench } from "lucide-react";
import { siteData } from "@/data/site";
import {
  ScrollReveal,
  WordReveal,
  SpotlightTiltCard,
} from "@/components/ui/MotionPrimitives";
import { ParallaxWatermark } from "@/components/ui/HeatingGraphics";

function FeatureIcon({ name }: { name: string }) {
  const cls = "w-6 h-6 text-[#D63A2F]";
  switch (name) {
    case "clock":
      return <Clock className={cls} aria-hidden="true" />;
    case "receipt":
      return <Receipt className={cls} aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case "award":
      return <Award className={cls} aria-hidden="true" />;
    case "wrench":
      return <Wrench className={cls} aria-hidden="true" />;
    default:
      return <Star className={cls} aria-hidden="true" />;
  }
}

export function WhyChooseUs() {
  const { whyChooseUs } = siteData;
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#1E3A5F] via-[#152B47] to-[#0F233D] text-white py-20 sm:py-28">
      {/* Subtle grain texture */}
      <div aria-hidden="true" className="absolute inset-0 bg-noise pointer-events-none" />

      <ParallaxWatermark text="ASA HEATING" direction={-1} dark className="top-10" />

      {/* Slowly drifting warm red-orange gradient blob */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReduced
            ? undefined
            : {
                x: [0, 48, -32, 0],
                y: [0, -28, 22, 0],
                scale: [1, 1.08, 0.96, 1],
              }
        }
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -top-24 left-1/3 h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(214,58,47,0.28)_0%,rgba(214,58,47,0.06)_50%,transparent_72%)] blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal>
          <div className="max-w-3xl mb-12 sm:mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FF8A80] mb-3">
              THE ASA PROMISE
            </p>
            <WordReveal
              text={whyChooseUs.heading}
              as="h2"
              className="font-heading font-bold text-white text-[clamp(2.3rem,4.6vw,4.1rem)] leading-[1.04] tracking-[-0.03em]"
            />
            <p className="mt-4 text-base text-white/78 leading-relaxed max-w-2xl">
              {whyChooseUs.subheading}
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {whyChooseUs.items.map((item, idx) => (
            <ScrollReveal key={item.title} staggerIndex={idx % 3}>
              <SpotlightTiltCard maxTilt={5}>
                <div className="group relative h-full rounded-[24px] overflow-hidden bg-white/[0.07] backdrop-blur-md border border-white/14 p-6 sm:p-7 hover:bg-white/[0.11] hover:border-[#D63A2F]/45 transition-all duration-300">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 inset-x-0 h-1 bg-[#D63A2F] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  />
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-5 shadow-[0_0_24px_rgba(214,58,47,0.35)] group-hover:rotate-6 group-hover:scale-110 transition-transform duration-300">
                    <FeatureIcon name={item.icon} />
                  </div>
                  <h3 className="font-heading font-bold text-xl text-white tracking-tight mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-white/78 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </SpotlightTiltCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
