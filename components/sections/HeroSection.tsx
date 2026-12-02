"use client";

import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowRight,
  Flame,
  Phone,
  ShieldCheck,
  Star,
  CheckCircle2,
  Award,
} from "lucide-react";
import { useRef } from "react";
import { siteData } from "@/data/site";
import {
  AnimatedCounter,
  MagneticWrapper,
  LetterReveal,
  useIsClientAndMobile,
} from "@/components/ui/MotionPrimitives";
import { MorphingBlob } from "@/components/ui/HeatingGraphics";

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HeroSection() {
  const { hero, business } = siteData;
  const prefersReduced = useReducedMotion();
  const { mounted, isMobile } = useIsClientAndMobile();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Hero content fades + moves up as user scrolls away from hero
  const contentY = useTransform(scrollYProgress, [0, 1], [0, isMobile ? -30 : -72]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);
  // Photo moves slower than content on scroll (parallax)
  const imageParallaxY = useTransform(scrollYProgress, [0, 1], [0, 64]);

  const particles = [
    { top: "14%", left: "12%", size: "w-36 h-36", delay: 0, duration: 11 },
    { top: "55%", left: "38%", size: "w-28 h-28", delay: 1.4, duration: 14 },
    { top: "22%", left: "72%", size: "w-44 h-44", delay: 0.7, duration: 13 },
    { top: "68%", left: "82%", size: "w-24 h-24", delay: 2.1, duration: 10 },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#FFFFFF] pt-8 pb-20 sm:pt-12 sm:pb-24 lg:pt-14 lg:pb-28"
    >
      {/* Subtle morphing heat-shimmer glows */}
      <MorphingBlob className="absolute -top-28 right-[-8%] h-[520px] w-[520px]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 left-[-8%] h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(30,58,95,0.08)_0%,transparent_70%)] blur-2xl"
      />

      {/* Animated floating heat-shimmer particles (desktop only, disabled on reduced motion) */}
      {mounted && !prefersReduced && !isMobile && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {particles.map((p, idx) => (
            <motion.span
              key={idx}
              style={{ top: p.top, left: p.left }}
              animate={{
                y: [0, -26, 12, 0],
                x: [0, 18, -14, 0],
                opacity: [0.22, 0.45, 0.25, 0.22],
                scale: [1, 1.15, 0.94, 1],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className={`absolute ${p.size} rounded-full bg-[radial-gradient(circle,rgba(214,58,47,0.22)_0%,rgba(214,58,47,0.04)_55%,transparent_75%)] blur-2xl`}
            />
          ))}
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left column: scrubbed fade + move up as user scrolls away */}
          <motion.div
            style={
              !mounted || prefersReduced
                ? undefined
                : { y: contentY, opacity: contentOpacity, willChange: "transform, opacity" }
            }
            className="lg:col-span-7 space-y-6"
          >
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: SMOOTH_EASE }}
              className="inline-flex items-center gap-2 rounded-full bg-[#F8FAFC] border border-[#1E3A5F]/12 px-4 py-2 shadow-xs"
            >
              <span className="flex items-center gap-0.5 text-amber-500" aria-hidden="true">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
              </span>
              <span className="text-xs sm:text-sm font-semibold text-[#1E3A5F]">
                {hero.reviewBadge}
              </span>
            </motion.div>

            {/* Staggered letter-by-letter rise on load */}
            <LetterReveal
              text={hero.h1}
              className="font-heading font-bold text-[#1E3A5F] text-[clamp(2.35rem,5.2vw,4.5rem)] leading-[1.03] tracking-[-0.035em]"
            />

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: SMOOTH_EASE }}
              className="text-base sm:text-lg text-[#4A5568] leading-relaxed max-w-2xl"
            >
              {hero.subheading}
            </motion.p>

            {/* Primary & Secondary CTAs (square architectural style preserved + magnetic & shine sweep) */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: SMOOTH_EASE }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1"
            >
              <MagneticWrapper>
                <a
                  href="#quote-form"
                  className="btn-shine inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#D63A2F] hover:bg-[#B52E24] text-white font-semibold text-base px-7 py-4 shadow-[0_12px_30px_rgba(214,58,47,0.34)] hover:shadow-[0_16px_34px_rgba(214,58,47,0.45)] transition-all w-full sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
                >
                  {hero.primaryCta}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </MagneticWrapper>

              <MagneticWrapper strength={0.16}>
                <a
                  href={business.phoneHref}
                  className="btn-shine inline-flex items-center justify-center gap-2.5 rounded-lg bg-white hover:bg-[#1E3A5F] text-[#1E3A5F] hover:text-white border border-[#1E3A5F]/20 font-semibold text-base px-7 py-4 transition-colors shadow-xs w-full sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D63A2F]"
                >
                  <Phone className="w-4 h-4 text-[#D63A2F]" aria-hidden="true" />
                  {hero.secondaryCtaPrefix} {business.phoneDisplay}
                </a>
              </MagneticWrapper>
            </motion.div>

            {/* Trust row under CTAs */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: SMOOTH_EASE }}
              className="pt-4 border-t border-[#1E3A5F]/10 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-x-6 gap-y-3"
            >
              <div className="inline-flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="w-8 h-8 rounded-lg bg-[#1E3A5F] flex items-center justify-center shrink-0"
                >
                  <svg viewBox="0 0 24 24" width={20} height={20} className="w-5 h-5" fill="none">
                    <path d="M12 3L21 19H3L12 3Z" fill="#FACC15" />
                    <path
                      d="M12 9.5C12 9.5 14 11.7 14 13.5C14 14.6 13.1 15.5 12 15.5C10.9 15.5 10 14.6 10 13.5C10 11.7 12 9.5 12 9.5Z"
                      fill="#1E3A5F"
                    />
                  </svg>
                </span>
                <div className="leading-tight">
                  <div className="text-xs font-bold text-[#1E3A5F]">
                    Gas Safe Register
                  </div>
                  <div className="text-[11px] text-[#4A5568]">
                    Reg. #{business.gasSafeNumber}
                  </div>
                </div>
              </div>

              <div className="inline-flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-white border border-[#1E3A5F]/14 flex items-center justify-center shrink-0">
                  <Award className="w-4 h-4 text-[#1E3A5F]" aria-hidden="true" />
                </span>
                <div className="leading-tight">
                  <div className="text-xs font-bold text-[#1E3A5F]">
                    Trusted Trader
                  </div>
                  <div className="text-[11px] text-[#4A5568]">
                    Vetted &amp; approved
                  </div>
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E3A5F]">
                <ShieldCheck
                  className="w-4 h-4 text-[#15803D] shrink-0"
                  aria-hidden="true"
                />
                Fully insured
              </div>

              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E3A5F]">
                <CheckCircle2
                  className="w-4 h-4 text-[#D63A2F] shrink-0"
                  aria-hidden="true"
                />
                12-month guarantee on repairs
              </div>
            </motion.div>
          </motion.div>

          {/* Right column: Ken Burns + parallax hero photo + 2 looping floating glass cards */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.14, ease: SMOOTH_EASE }}
            style={
              !mounted || prefersReduced || isMobile
                ? undefined
                : { y: imageParallaxY, willChange: "transform" }
            }
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-[24px] overflow-hidden shadow-[0_24px_60px_rgba(30,58,95,0.2)] border border-white/80 bg-[#1E3A5F] aspect-[4/5] sm:aspect-[4/4.5]">
              <div className="absolute inset-0 hero-ken-burns">
                <Image
                  src={hero.image}
                  alt={hero.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover object-top"
                />
              </div>
              {/* Navy gradient tint + heat shimmer overlay */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-tr from-[#1E3A5F]/65 via-[#1E3A5F]/15 to-[#D63A2F]/18"
              />
            </div>

            {/* Floating Glass Card 1: Same-day emergency call-outs (looping float) */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 1, y: [0, -7, 0] }
              }
              transition={{
                opacity: { duration: 0.55, delay: 0.35 },
                y: { duration: 4.4, repeat: Infinity, ease: "easeInOut", delay: 0.5 },
              }}
              className="mt-4 sm:mt-0 sm:absolute sm:bottom-5 sm:-left-6 lg:-left-10 max-w-xs rounded-[24px] bg-white/85 backdrop-blur-xl border border-white/80 p-4 shadow-[0_16px_40px_rgba(30,58,95,0.18)]"
            >
              <div className="flex items-start gap-3">
                <span className="w-9 h-9 rounded-xl bg-[#D63A2F]/12 flex items-center justify-center shrink-0">
                  <Flame className="w-5 h-5 text-[#D63A2F]" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#D63A2F]">
                    Same-Day Response
                  </p>
                  <p className="text-sm font-semibold text-[#1E3A5F] leading-snug mt-0.5">
                    {hero.emergencyCardText}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Floating Glass Card 2: Animated boiler counter (looping float) */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: -14 }}
              animate={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 1, y: [0, 7, 0] }
              }
              transition={{
                opacity: { duration: 0.55, delay: 0.45 },
                y: { duration: 5.0, repeat: Infinity, ease: "easeInOut", delay: 0.8 },
              }}
              className="hidden sm:flex absolute top-5 -right-3 lg:-right-6 rounded-[24px] bg-[#1E3A5F]/88 backdrop-blur-xl border border-white/20 text-white px-4 py-3 shadow-[0_14px_34px_rgba(30,58,95,0.3)] items-center gap-3"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#16A34A] shrink-0" aria-hidden="true" />
              <div>
                <div className="font-heading font-bold text-lg leading-none text-white">
                  <AnimatedCounter
                    target={hero.counterValue}
                    suffix={hero.counterSuffix}
                  />
                </div>
                <div className="text-[11px] text-white/80 mt-1">
                  {hero.counterLabel}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Animated scroll-down mouse indicator */}
        <div className="hidden md:flex justify-center mt-10">
          <a
            href="#quote-form"
            aria-label="Scroll down to quote form"
            className="group inline-flex flex-col items-center gap-2 text-[#1E3A5F]/65 hover:text-[#D63A2F] transition-colors"
          >
            <span className="w-6 h-10 rounded-full border-2 border-current flex justify-center pt-2">
              <motion.span
                animate={
                  prefersReduced
                    ? undefined
                    : { y: [0, 10, 0], opacity: [1, 0.35, 1] }
                }
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                className="w-1.5 h-2 rounded-full bg-[#D63A2F]"
              />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
