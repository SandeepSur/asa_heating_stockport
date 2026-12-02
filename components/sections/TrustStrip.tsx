"use client";

import { siteData } from "@/data/site";
import {
  AnimatedCounter,
  ScrollReveal,
} from "@/components/ui/MotionPrimitives";
import { ParallaxWatermark } from "@/components/ui/HeatingGraphics";

export function TrustStrip() {
  const { stats, accreditations } = siteData;

  return (
    <section
      aria-label="Trust statistics and boiler manufacturer accreditations"
      className="relative overflow-hidden py-12 sm:py-16 border-b border-[#1E3A5F]/10 bg-[#F7F5F2]"
    >
      <ParallaxWatermark text="STOCKPORT" direction={1} className="top-3" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 pb-10 border-b border-[#1E3A5F]/10">
            {stats.map((stat, idx) => (
              <ScrollReveal
                key={stat.label}
                staggerIndex={idx}
                className="flex flex-col items-center sm:items-start text-center sm:text-left"
              >
                <div className="font-heading font-bold text-3xl sm:text-4xl lg:text-[44px] tracking-tight text-[#1E3A5F]">
                  {stat.isStaticText ? (
                    <span>{stat.staticText}</span>
                  ) : (
                    <AnimatedCounter
                      target={stat.value}
                      suffix={stat.suffix}
                      decimals={stat.decimals ?? 0}
                    />
                  )}
                </div>
                <div className="text-sm font-medium text-[#4A5568] mt-1">
                  {stat.label}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </ScrollReveal>

        {/* Accreditation Infinite Marquee */}
        <ScrollReveal staggerIndex={1} className="pt-8 overflow-hidden relative">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.14em] text-[#4A5568] mb-5">
            Accredited &amp; experienced across leading boiler manufacturers
          </p>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-12 bottom-0 w-12 sm:w-24 bg-gradient-to-r from-[#F7F5F2] to-transparent z-10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-12 bottom-0 w-12 sm:w-24 bg-gradient-to-l from-[#F7F5F2] to-transparent z-10"
          />

          <div className="flex w-max animate-marquee gap-5 sm:gap-8">
            {[...accreditations, ...accreditations].map((brand, idx) => (
              <div
                key={`${brand.name}-${idx}`}
                className="flex items-center gap-3 rounded-full bg-white/95 backdrop-blur-md border border-[#1E3A5F]/12 px-5 py-2.5 shadow-xs shrink-0 hover:border-[#D63A2F]/45 transition-colors"
              >
                <span className="w-2 h-2 rounded-full bg-[#D63A2F]" aria-hidden="true" />
                <span className="font-heading font-bold text-sm sm:text-base tracking-tight text-[#1E3A5F]">
                  {brand.name}
                </span>
                <span className="text-[11px] font-medium text-[#4A5568] bg-[#F7F5F2] px-2 py-0.5 rounded-full">
                  {brand.tag}
                </span>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
