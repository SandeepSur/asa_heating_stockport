"use client";

import { Phone, ArrowRight } from "lucide-react";
import { siteData } from "@/data/site";
import {
  ScrollReveal,
  WordReveal,
  MagneticWrapper,
} from "@/components/ui/MotionPrimitives";
import { MorphingBlob } from "@/components/ui/HeatingGraphics";

export function EmergencyCtaBand() {
  const { business } = siteData;

  return (
    <section
      aria-label="Emergency boiler call-out"
      className="relative overflow-hidden bg-gradient-to-r from-[#D63A2F] via-[#BF2D23] to-[#9B2219] text-white py-14 sm:py-16"
    >
      <div aria-hidden="true" className="absolute inset-0 bg-noise pointer-events-none" />
      <MorphingBlob className="absolute -right-20 -top-24 w-80 h-80 opacity-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <ScrollReveal>
          <div>
            <WordReveal
              text="No heating or hot water?"
              as="h2"
              className="font-heading font-bold text-white text-[clamp(2rem,4vw,3.15rem)] leading-[1.06] tracking-[-0.03em]"
            />
            <p className="text-base sm:text-lg text-white/95 mt-2">
              Our Gas Safe engineers are on call across Stockport today.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal staggerIndex={1}>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
            <MagneticWrapper>
              <a
                href={business.phoneHref}
                className="btn-shine inline-flex items-center justify-center gap-2.5 rounded-full bg-white hover:bg-[#1E3A5F] text-[#1E3A5F] hover:text-white font-bold text-base px-7 py-4 shadow-[0_14px_30px_rgba(30,58,95,0.24)] transition-colors w-full sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Phone className="w-5 h-5 text-[#D63A2F]" aria-hidden="true" />
                Call Now: {business.phoneDisplay}
              </a>
            </MagneticWrapper>

            <MagneticWrapper strength={0.16}>
              <a
                href="#quote-form"
                className="btn-shine inline-flex items-center justify-center gap-2 rounded-full bg-[#1E3A5F]/40 hover:bg-[#1E3A5F] text-white border border-white/35 font-semibold text-base px-6 py-4 transition-colors w-full sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Request a Callback
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </MagneticWrapper>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
