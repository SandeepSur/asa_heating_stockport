"use client";

import { ArrowRight, Phone } from "lucide-react";
import { siteData } from "@/data/site";
import {
  MagneticWrapper,
  ScrollReveal,
  WordReveal,
} from "@/components/ui/MotionPrimitives";
import { MorphingBlob } from "@/components/ui/HeatingGraphics";

export function FinalCtaSection() {
  const { business } = siteData;

  return (
    <section className="py-14 sm:py-20 bg-[#F7F5F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal exitOnLeave={false}>
          <div className="relative overflow-hidden rounded-[24px] sm:rounded-[32px] bg-[#1E3A5F] text-white p-8 sm:p-14 lg:p-16 text-center shadow-[0_24px_60px_rgba(30,58,95,0.26)]">
            <div aria-hidden="true" className="absolute inset-0 bg-noise pointer-events-none" />
            <MorphingBlob className="absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[320px] opacity-65" />

            <div className="relative z-10 max-w-2xl mx-auto space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FF8A80]">
                BOOK ONLINE OR BY PHONE
              </p>
              <WordReveal
                text="Ready to book your boiler service?"
                as="h2"
                className="font-heading font-bold text-white text-[clamp(2.2rem,4.5vw,3.9rem)] leading-[1.05] tracking-[-0.03em]"
              />
              <p className="text-base sm:text-lg text-white/82">
                Get a fixed upfront quote in 60 seconds or speak directly with
                our Stockport heating engineers today.
              </p>

              <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
                <MagneticWrapper>
                  <a
                    href="#quote-form"
                    className="btn-shine inline-flex items-center justify-center gap-2 rounded-full bg-[#D63A2F] hover:bg-[#B52E24] text-white font-semibold text-base px-8 py-4 shadow-[0_12px_30px_rgba(214,58,47,0.4)] transition-all w-full sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Get a Free Quote
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </MagneticWrapper>

                <MagneticWrapper strength={0.16}>
                  <a
                    href={business.phoneHref}
                    className="btn-shine inline-flex items-center justify-center gap-2.5 rounded-full bg-white/10 hover:bg-white text-white hover:text-[#1E3A5F] border border-white/25 font-semibold text-base px-7 py-4 transition-colors w-full sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <Phone className="w-4 h-4 text-[#FF8A80]" aria-hidden="true" />
                    Call {business.phoneDisplay}
                  </a>
                </MagneticWrapper>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
