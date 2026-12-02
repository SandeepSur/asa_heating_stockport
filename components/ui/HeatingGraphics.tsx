"use client";

import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useIsClientAndMobile } from "./ScrollReveal";

/**
 * Animated SVG heating pipe divider that draws itself on scroll.
 */
export function PipeDivider({
  variant = "light-to-white",
  flip = false,
}: {
  variant?: "light-to-white" | "white-to-light" | "light-to-navy" | "navy-to-light";
  flip?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { mounted } = useIsClientAndMobile();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.92", "end 0.35"],
  });

  const pathLength = useTransform(scrollYProgress, [0, 1], [0.05, 1]);

  const bgTop =
    variant === "light-to-white" || variant === "light-to-navy"
      ? "bg-[#F7F5F2]"
      : variant === "navy-to-light"
      ? "bg-[#1E3A5F]"
      : "bg-white";

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`relative w-full h-14 sm:h-20 overflow-hidden select-none ${bgTop}`}
    >
      <svg
        viewBox="0 0 1440 80"
        width={1440}
        height={80}
        preserveAspectRatio="none"
        className={`w-full h-full ${flip ? "scale-x-[-1]" : ""}`}
      >
        {/* Soft background pipe guide */}
        <path
          d="M0,40 C240,12 420,68 720,40 C1020,12 1200,68 1440,40"
          fill="none"
          stroke={variant === "navy-to-light" ? "rgba(255,255,255,0.12)" : "rgba(30,58,95,0.12)"}
          strokeWidth="2.5"
        />
        {/* Animated scrubbed heating pipe path */}
        <motion.path
          d="M0,40 C240,12 420,68 720,40 C1020,12 1200,68 1440,40"
          fill="none"
          stroke="url(#pipeGradient)"
          strokeWidth="3"
          strokeLinecap="round"
          style={
            !mounted || prefersReduced
              ? undefined
              : { pathLength }
          }
        />
        <defs>
          <linearGradient id="pipeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1E3A5F" />
            <stop offset="50%" stopColor="#D63A2F" />
            <stop offset="100%" stopColor="#1E3A5F" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

/**
 * Large faint outlined watermark moving horizontally with scroll parallax.
 */
export function ParallaxWatermark({
  text,
  direction = 1,
  dark = false,
  className = "",
}: {
  text: string;
  direction?: 1 | -1;
  dark?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { mounted, isMobile } = useIsClientAndMobile();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const x = useTransform(
    scrollYProgress,
    [0, 1],
    [direction * -120, direction * 120]
  );

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden absolute inset-x-0 flex justify-center ${className}`}
    >
      <motion.span
        style={!mounted || prefersReduced || isMobile ? undefined : { x }}
        className={`font-heading font-extrabold uppercase tracking-[0.06em] whitespace-nowrap text-[clamp(4.5rem,14vw,11.5rem)] leading-none ${
          dark ? "watermark-outline-dark" : "watermark-outline"
        }`}
      >
        {text}
      </motion.span>
    </div>
  );
}

/**
 * Animated line-art service icons (flickering flame, rising thermometer, turning spanner, self-drawing shield).
 */
export function AnimatedServiceIcon({
  icon,
  highlight = false,
}: {
  icon: "flame" | "wrench" | "shield-check" | "sparkles" | "thermometer" | "siren";
  highlight?: boolean;
}) {
  const prefersReduced = useReducedMotion();
  const stroke = highlight ? "#FFFFFF" : "#D63A2F";
  const accent = highlight ? "#FFFFFF" : "#1E3A5F";

  if (icon === "flame") {
    return (
      <motion.svg
        viewBox="0 0 24 24"
        width={24}
        height={24}
        className="w-6 h-6"
        fill="none"
        stroke={stroke}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        animate={
          prefersReduced
            ? undefined
            : { scale: [1, 1.08, 0.97, 1.05, 1], rotate: [0, -3, 2, -1, 0] }
        }
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <path d="M12 2.8c2.6 3.1 5.2 5.9 5.2 9.8a5.2 5.2 0 1 1-10.4 0c0-2.1.8-4 2.2-5.7.2 1.4 1.1 2.3 2.1 2.7-.3-2.5.1-4.8.9-6.8Z" />
        <path d="M12 13.5c1.1 1.1 1.6 2 1.6 3a1.6 1.6 0 1 1-3.2 0c0-1 .5-1.9 1.6-3Z" stroke={accent} />
      </motion.svg>
    );
  }

  if (icon === "wrench") {
    return (
      <motion.svg
        viewBox="0 0 24 24"
        width={24}
        height={24}
        className="w-6 h-6"
        fill="none"
        stroke={stroke}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        animate={prefersReduced ? undefined : { rotate: [0, -14, 10, -8, 0] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
      >
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z" />
      </motion.svg>
    );
  }

  if (icon === "shield-check") {
    return (
      <svg
        viewBox="0 0 24 24"
        width={24}
        height={24}
        className="w-6 h-6"
        fill="none"
        stroke={stroke}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
        <motion.path
          d="m9 12 2 2 4-4"
          stroke={accent}
          initial={prefersReduced ? undefined : { pathLength: 0.2 }}
          whileInView={prefersReduced ? undefined : { pathLength: 1 }}
          viewport={{ once: false, amount: 0.4 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
    );
  }

  if (icon === "thermometer") {
    return (
      <svg
        viewBox="0 0 24 24"
        width={24}
        height={24}
        className="w-6 h-6"
        fill="none"
        stroke={stroke}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M14 14.76V3.5a2 2 0 0 0-4 0v11.26a4.5 4.5 0 1 0 4 0Z" />
        <motion.line
          x1="12"
          y1="17"
          x2="12"
          y2="8"
          stroke={accent}
          animate={prefersReduced ? undefined : { y2: [13, 7, 13] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        />
        <circle cx="12" cy="17.5" r="1.5" fill={stroke} stroke="none" />
      </svg>
    );
  }

  if (icon === "siren") {
    return (
      <motion.svg
        viewBox="0 0 24 24"
        width={24}
        height={24}
        className="w-6 h-6"
        fill="none"
        stroke={stroke}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        animate={prefersReduced ? undefined : { scale: [1, 1.08, 1] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <path d="M7 18v-6a5 5 0 0 1 10 0v6" />
        <path d="M5 21h14" />
        <path d="M12 3v2M4.5 7.5l1.5 1.5M19.5 7.5 18 9" />
      </motion.svg>
    );
  }

  return (
    <motion.svg
      viewBox="0 0 24 24"
      width={24}
      height={24}
      className="w-6 h-6"
      fill="none"
      stroke={stroke}
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      animate={prefersReduced ? undefined : { rotate: [0, 8, -8, 0], scale: [1, 1.07, 1] }}
      transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
    >
      <path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" />
      <path d="M19 17v4M17 19h4" stroke={accent} />
    </motion.svg>
  );
}

/**
 * Decorative line-art heating illustrations (boiler, radiator, pipework) in #1E3A5F and #D63A2F.
 */
export function DecorativeBoilerIllustration({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 220"
      width={180}
      height={220}
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <rect x="34" y="18" width="112" height="148" rx="16" stroke="#1E3A5F" strokeWidth="2.5" strokeOpacity="0.22" />
      <rect x="48" y="34" width="84" height="58" rx="8" stroke="#1E3A5F" strokeWidth="1.8" strokeOpacity="0.18" />
      <circle cx="90" cy="63" r="14" stroke="#D63A2F" strokeWidth="2" strokeOpacity="0.35" />
      <path d="M90 54c2.4 2.6 4 4.8 4 7.4a4 4 0 1 1-8 0c0-2.6 1.6-4.8 4-7.4Z" stroke="#D63A2F" strokeWidth="1.8" strokeOpacity="0.5" />
      <rect x="52" y="112" width="44" height="24" rx="5" stroke="#1E3A5F" strokeWidth="1.8" strokeOpacity="0.2" />
      <circle cx="118" cy="124" r="9" stroke="#D63A2F" strokeWidth="2" strokeOpacity="0.3" />
      {/* Copper pipe drops */}
      <path d="M58 166v36M78 166v44M102 166v44M122 166v36" stroke="#1E3A5F" strokeWidth="2.4" strokeOpacity="0.2" strokeLinecap="round" />
      <circle cx="78" cy="186" r="5" stroke="#D63A2F" strokeWidth="2" strokeOpacity="0.4" />
    </svg>
  );
}

export function DecorativeRadiatorIllustration({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 140"
      width={220}
      height={140}
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <rect x="20" y="24" width="180" height="84" rx="12" stroke="#1E3A5F" strokeWidth="2.2" strokeOpacity="0.2" />
      {[42, 66, 90, 114, 138, 162, 186].map((x) => (
        <line
          key={x}
          x1={x}
          y1="34"
          x2={x}
          y2="98"
          stroke="#1E3A5F"
          strokeWidth="2"
          strokeOpacity="0.18"
          strokeLinecap="round"
        />
      ))}
      <path d="M36 108v20M184 108v20" stroke="#D63A2F" strokeWidth="2.4" strokeOpacity="0.35" strokeLinecap="round" />
      <circle cx="36" cy="116" r="5" stroke="#D63A2F" strokeWidth="2" strokeOpacity="0.45" />
    </svg>
  );
}

/**
 * Morphing navy-to-red abstract gradient blob for section depth.
 */
export function MorphingBlob({ className = "" }: { className?: string }) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      animate={
        prefersReduced
          ? undefined
          : {
              scale: [1, 1.09, 0.95, 1],
              rotate: [0, 18, -12, 0],
              borderRadius: [
                "42% 58% 64% 36% / 44% 38% 62% 56%",
                "58% 42% 46% 54% / 56% 58% 42% 44%",
                "38% 62% 54% 46% / 48% 36% 64% 52%",
                "42% 58% 64% 36% / 44% 38% 62% 56%",
              ],
            }
      }
      transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      className={`pointer-events-none blur-3xl bg-gradient-to-br from-[#1E3A5F]/20 via-[#D63A2F]/18 to-[#1E3A5F]/10 ${className}`}
    />
  );
}

/**
 * Desktop-only custom cursor: red dot + larger navy/red ring expanding over links and buttons.
 */
export function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hoverInteractive, setHoverInteractive] = useState(false);
  const [coords, setCoords] = useState({ x: -100, y: -100 });

  useEffect(() => {
    if (prefersReduced) return;
    const fine = window.matchMedia("(pointer: fine) and (min-width: 1024px)");
    const check = () => setEnabled(fine.matches);
    check();
    fine.addEventListener("change", check);
    return () => fine.removeEventListener("change", check);
  }, [prefersReduced]);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: globalThis.MouseEvent) => {
      setCoords({ x: e.clientX, y: e.clientY });
      setVisible(true);
      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest("a, button, input, select, textarea, [role='button'], [role='slider']")
      );
      setHoverInteractive(isInteractive);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled]);

  if (!enabled || !visible) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999]">
      <motion.div
        animate={{
          x: coords.x - 4,
          y: coords.y - 4,
          scale: hoverInteractive ? 0.8 : 1,
        }}
        transition={{ type: "spring", stiffness: 900, damping: 42, mass: 0.15 }}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-[#D63A2F]"
      />
      <motion.div
        animate={{
          x: coords.x - 18,
          y: coords.y - 18,
          scale: hoverInteractive ? 1.55 : 1,
          borderColor: hoverInteractive ? "rgba(214,58,47,0.75)" : "rgba(30,58,95,0.45)",
          backgroundColor: hoverInteractive ? "rgba(214,58,47,0.08)" : "rgba(30,58,95,0)",
        }}
        transition={{ type: "spring", stiffness: 360, damping: 28, mass: 0.35 }}
        className="fixed top-0 left-0 w-9 h-9 rounded-full border-[1.5px]"
      />
    </div>
  );
}
