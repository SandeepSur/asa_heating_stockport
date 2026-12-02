"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteData } from "@/data/site";
import {
  ScrollReveal,
  WordReveal,
  ClipImageReveal,
  SpotlightTiltCard,
} from "@/components/ui/MotionPrimitives";
import {
  AnimatedServiceIcon,
  DecorativeBoilerIllustration,
  MorphingBlob,
  ParallaxWatermark,
} from "@/components/ui/HeatingGraphics";

export function ServicesBento() {
  const { services } = siteData;

  return (
    <section
      id="services"
      className="relative overflow-hidden py-16 sm:py-24 bg-[#F7F5F2]"
    >
      <ParallaxWatermark text="HEATING" direction={-1} className="top-8" />
      <MorphingBlob className="absolute -bottom-32 -left-24 w-[460px] h-[460px]" />
      <DecorativeBoilerIllustration className="hidden xl:block absolute top-10 right-8 w-36 h-44 opacity-70" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-14">
            <div className="max-w-3xl">
              <ScrollReveal staggerIndex={0}>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D63A2F] mb-3">
                  WHAT WE DO
                </p>
              </ScrollReveal>
              <WordReveal
                text="Heating services you can rely on"
                as="h2"
                className="font-heading font-bold text-[#1E3A5F] text-[clamp(2.4rem,4.9vw,4.25rem)] leading-[1.03] tracking-[-0.035em]"
              />
            </div>
            <ScrollReveal staggerIndex={1}>
              <p className="text-sm sm:text-base text-[#4A5568] max-w-md">
                Fixed upfront quotes, Gas Safe registered engineers, and clean,
                tidy workmanship across every Stockport postcode.
              </p>
            </ScrollReveal>
          </div>
        </ScrollReveal>

        {/* Bento grid: 2 large featured (col-span-2 each on 4-col desktop) + 4 smaller (col-span-1 each) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {services.map((service, index) => {
            const isFeatured = Boolean(service.featured);
            const isHighlight = Boolean(service.highlight);

            return (
              <ScrollReveal
                key={service.slug}
                staggerIndex={index % 4}
                className={isFeatured ? "md:col-span-2" : "col-span-1"}
              >
                <SpotlightTiltCard featuredBorder={isFeatured} maxTilt={6}>
                  <Link
                    href={`/services/${service.slug}`}
                    className={`group relative flex flex-col justify-between h-full rounded-[24px] overflow-hidden border transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_rgba(30,58,95,0.14)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D63A2F] ${
                      isHighlight
                        ? "bg-gradient-to-br from-[#D63A2F] to-[#A92920] text-white border-[#D63A2F]/50 shadow-[0_18px_40px_rgba(214,58,47,0.3)]"
                        : "bg-white text-[#1E3A5F] border-[#1E3A5F]/10 shadow-xs"
                    }`}
                  >
                    {/* Red line draws across top on hover */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute top-0 inset-x-0 h-1 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] z-20 ${
                        isHighlight ? "bg-white" : "bg-[#D63A2F]"
                      }`}
                    />

                    {isFeatured ? (
                      <div className="grid grid-cols-1 sm:grid-cols-12 h-full">
                        <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                          <div>
                            <div className="flex items-center justify-between gap-3 mb-5">
                              <span className="w-12 h-12 rounded-2xl bg-[#D63A2F]/12 flex items-center justify-center group-hover:rotate-6 group-hover:scale-110 transition-transform duration-300">
                                <AnimatedServiceIcon icon={service.icon} />
                              </span>
                              {service.badge && (
                                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#1E3A5F]/8 text-[#1E3A5F]">
                                  {service.badge}
                                </span>
                              )}
                            </div>

                            <h3 className="font-heading font-bold text-2xl sm:text-[26px] tracking-tight text-[#1E3A5F] mb-2.5">
                              {service.title}
                            </h3>
                            <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed">
                              {service.description}
                            </p>
                          </div>

                          <div className="flex items-center justify-between pt-3 border-t border-[#1E3A5F]/10">
                            {service.priceLabel && (
                              <span className="text-sm font-bold text-[#1E3A5F]">
                                {service.priceLabel}
                              </span>
                            )}
                            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D63A2F] group-hover:gap-2.5 transition-all">
                              Learn more
                              <ArrowRight className="w-4 h-4" aria-hidden="true" />
                            </span>
                          </div>
                        </div>

                        <div className="sm:col-span-5 relative min-h-[200px] sm:min-h-full overflow-hidden bg-[#1E3A5F]/5">
                          <ClipImageReveal className="w-full h-full" panelColor="#D63A2F">
                            <Image
                              src={service.image}
                              alt={service.imageAlt}
                              fill
                              sizes="(max-width: 640px) 100vw, 260px"
                              className="object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          </ClipImageReveal>
                        </div>
                      </div>
                    ) : (
                      <div className="relative p-6 sm:p-7 flex flex-col justify-between h-full gap-6">
                        {!isHighlight && (
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-[0.07] transition-opacity duration-500"
                          >
                            <Image
                              src={service.image}
                              alt=""
                              fill
                              sizes="320px"
                              className="object-cover"
                            />
                          </div>
                        )}

                        <div className="relative z-10">
                          <div className="flex items-center justify-between gap-2 mb-5">
                            <span
                              className={`w-11 h-11 rounded-2xl flex items-center justify-center group-hover:rotate-6 group-hover:scale-110 transition-transform duration-300 ${
                                isHighlight ? "bg-white/20" : "bg-[#D63A2F]/12"
                              }`}
                            >
                              <AnimatedServiceIcon
                                icon={service.icon}
                                highlight={isHighlight}
                              />
                            </span>
                            {(service.priceLabel || service.badge) && (
                              <span
                                className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${
                                  isHighlight
                                    ? "bg-white/20 text-white"
                                    : "bg-[#F7F5F2] text-[#1E3A5F]"
                                }`}
                              >
                                {service.badge || service.priceLabel}
                              </span>
                            )}
                          </div>

                          <h3
                            className={`font-heading font-bold text-xl tracking-tight mb-2 ${
                              isHighlight ? "text-white" : "text-[#1E3A5F]"
                            }`}
                          >
                            {service.title}
                          </h3>
                          <p
                            className={`text-sm leading-relaxed ${
                              isHighlight ? "text-white/95" : "text-[#4A5568]"
                            }`}
                          >
                            {service.description}
                          </p>
                        </div>

                        <div className="relative z-10 pt-2">
                          <span
                            className={`inline-flex items-center gap-1.5 text-sm font-semibold group-hover:gap-2.5 transition-all ${
                              isHighlight ? "text-white" : "text-[#D63A2F]"
                            }`}
                          >
                            Learn more
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </span>
                        </div>
                      </div>
                    )}
                  </Link>
                </SpotlightTiltCard>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
