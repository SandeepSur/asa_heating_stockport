"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Star } from "lucide-react";
import { siteData } from "@/data/site";
import {
  ScrollReveal,
  WordReveal,
  AnimatedCounter,
  MagneticWrapper,
} from "@/components/ui/MotionPrimitives";
import { ParallaxWatermark } from "@/components/ui/HeatingGraphics";

function GoogleGIcon() {
  return (
    <svg viewBox="0 0 24 24" width={16} height={16} className="w-4 h-4 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.1.74-2.51 1.18-4.22 1.18-3.24 0-5.99-2.19-6.97-5.13H1.03v3.14C3.05 21.19 7.21 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.03 14.04c-.25-.74-.39-1.54-.39-2.36 0-.82.14-1.62.39-2.36V6.18H1.03C.37 7.5 0 8.99 0 11.68s.37 4.18 1.03 5.5l4-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.79 0 3.4.62 4.67 1.83l3.5-3.5C18.07 1.19 15.3 0 12 0 7.21 0 3.05 2.81 1.03 6.82l4 3.14c.98-2.94 3.73-5.21 6.97-5.21Z"
      />
    </svg>
  );
}

export function TestimonialsSection() {
  const { testimonials, business } = siteData;
  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const interval = setInterval(() => {
      const el = trackRef.current;
      if (!el) return;
      const step = 340;
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 20) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: step, behavior: "smooth" });
      }
    }, 4500);

    return () => clearInterval(interval);
  }, [paused]);

  function scrollByAmount(dir: -1 | 1) {
    trackRef.current?.scrollBy({ left: dir * 350, behavior: "smooth" });
  }

  return (
    <section
      id="reviews"
      className="relative py-16 sm:py-24 bg-[#F7F5F2] overflow-hidden"
    >
      <ParallaxWatermark text="REVIEWS" direction={1} className="top-8" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D63A2F] mb-3">
                VERIFIED LOCAL REVIEWS
              </p>
              <WordReveal
                text={testimonials.heading}
                as="h2"
                className="font-heading font-bold text-[#1E3A5F] text-[clamp(2.3rem,4.6vw,4.1rem)] leading-[1.04] tracking-[-0.03em]"
              />
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByAmount(-1)}
                aria-label="Scroll reviews left"
                className="w-11 h-11 rounded-full bg-white border border-[#1E3A5F]/15 hover:bg-[#1E3A5F] hover:text-white text-[#1E3A5F] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollByAmount(1)}
                aria-label="Scroll reviews right"
                className="w-11 h-11 rounded-full bg-white border border-[#1E3A5F]/15 hover:bg-[#1E3A5F] hover:text-white text-[#1E3A5F] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <ScrollReveal amount={0.1} className="lg:col-span-4">
            <div className="h-full rounded-[24px] bg-[#1E3A5F] text-white p-7 sm:p-8 flex flex-col justify-between shadow-[0_20px_50px_rgba(30,58,95,0.2)]">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold mb-6">
                  <GoogleGIcon />
                  Google Customer Rating
                </div>

                <div className="flex items-baseline gap-3">
                  <span className="font-heading font-bold text-6xl tracking-tight text-white">
                    <AnimatedCounter
                      target={Number(business.googleRating)}
                      decimals={1}
                    />
                  </span>
                  <span className="text-sm text-white/70">/ 5.0</span>
                </div>

                <div
                  className="flex items-center gap-1 mt-3"
                  aria-label="5 out of 5 stars"
                >
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-amber-400 text-amber-400"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <p className="text-sm text-white/80 mt-3">
                  Based on{" "}
                  <strong className="text-white">
                    <AnimatedCounter target={business.googleReviewCount} /> Google reviews
                  </strong>{" "}
                  from homeowners and landlords across Stockport.
                </p>
              </div>

              <MagneticWrapper className="mt-8 w-full">
                <a
                  href={business.googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shine inline-flex w-full items-center justify-center gap-2 rounded-full bg-white text-[#1E3A5F] hover:bg-[#D63A2F] hover:text-white font-semibold text-sm px-5 py-3.5 transition-colors"
                >
                  Read all reviews
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </MagneticWrapper>
            </div>
          </ScrollReveal>

          <ScrollReveal amount={0.1} staggerIndex={1} className="lg:col-span-8">
            <div
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onFocus={() => setPaused(true)}
              onBlur={() => setPaused(false)}
              className="h-full"
            >
              <div
                ref={trackRef}
                className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden h-full"
              >
                {testimonials.reviews.map((rev) => (
                  <article
                    key={rev.id}
                    className="snap-start shrink-0 w-[86%] sm:w-[330px] rounded-[24px] bg-white border border-[#1E3A5F]/10 p-6 flex flex-col justify-between shadow-xs hover:shadow-[0_16px_36px_rgba(30,58,95,0.1)] transition-shadow"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <div className="flex items-center gap-0.5" aria-label={`${rev.rating} stars`}>
                          {[...Array(rev.rating)].map((_, i) => (
                            <Star
                              key={i}
                              className="w-4 h-4 fill-amber-400 text-amber-400"
                              aria-hidden="true"
                            />
                          ))}
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-xs text-[#4A5568]">
                          <GoogleGIcon />
                          {rev.date}
                        </span>
                      </div>

                      <p className="text-sm sm:text-[15px] text-[#1E3A5F] leading-relaxed">
                        &ldquo;{rev.quote}&rdquo;
                      </p>
                    </div>

                    <div className="pt-5 mt-5 border-t border-[#1E3A5F]/10 flex items-center justify-between gap-2">
                      <div>
                        <div className="font-heading font-bold text-sm text-[#1E3A5F]">
                          {rev.name}, {rev.area}
                        </div>
                        <div className="text-xs text-[#4A5568]">
                          {rev.service}
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
