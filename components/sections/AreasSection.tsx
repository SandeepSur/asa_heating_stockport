"use client";

import { MapPin } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { siteData } from "@/data/site";
import {
  ScrollReveal,
  WordReveal,
} from "@/components/ui/MotionPrimitives";
import { ParallaxWatermark } from "@/components/ui/HeatingGraphics";

export function AreasSection() {
  const { areas } = siteData;
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="areas"
      className="relative overflow-hidden py-16 sm:py-24 bg-white"
    >
      <ParallaxWatermark text="GREATER MANCHESTER" direction={-1} className="top-8" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <ScrollReveal amount={0.1} className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D63A2F] mb-3">
                LOCAL COVERAGE
              </p>
              <WordReveal
                text={areas.heading}
                as="h2"
                className="font-heading font-bold text-[#1E3A5F] text-[clamp(2.2rem,4.2vw,3.75rem)] leading-[1.05] tracking-[-0.03em]"
              />
              <p className="mt-4 text-base text-[#4A5568] leading-relaxed">
                {areas.subheading}
              </p>
            </div>

            <ul
              aria-label="Areas covered by ASA Heating"
              className="flex flex-wrap gap-2.5 pt-1"
            >
              {areas.locations.map((place) => (
                <li
                  key={place}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F5F2] border border-[#1E3A5F]/12 px-4 py-2 text-sm font-medium text-[#1E3A5F] hover:border-[#D63A2F]/55 hover:bg-white transition-colors"
                >
                  <MapPin
                    className="w-3.5 h-3.5 text-[#D63A2F] shrink-0"
                    aria-hidden="true"
                  />
                  {place}
                </li>
              ))}
            </ul>

            <p className="text-xs sm:text-sm text-[#4A5568]">
              Just outside these areas? Give us a quick call — we regularly
              travel across South Manchester and East Cheshire for boiler
              installs and servicing.
            </p>
          </ScrollReveal>

          <ScrollReveal amount={0.1} staggerIndex={1} className="lg:col-span-6">
            <div className="relative rounded-[24px] overflow-hidden border border-[#1E3A5F]/12 shadow-[0_20px_50px_rgba(30,58,95,0.12)] bg-[#F7F5F2] h-[340px] sm:h-[420px]">
              <iframe
                title="ASA Heating coverage map centred on Stockport, Greater Manchester"
                src={areas.googleMapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0 grayscale-[15%] contrast-[1.03]"
              />
              <motion.div
                animate={prefersReduced ? undefined : { y: [0, -5, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-[#1E3A5F]/90 backdrop-blur-md text-white px-4 py-2 text-xs font-semibold flex items-center gap-2 shadow-lg border border-white/15"
              >
                <span className="w-2 h-2 rounded-full bg-[#16A34A]" aria-hidden="true" />
                Based in Stockport · SK1–SK8
              </motion.div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
