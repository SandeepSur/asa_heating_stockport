"use client";

import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useInView,
  useMotionValue,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";
import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type MouseEvent,
} from "react";

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function useIsClientAndMobile() {
  const [state, setState] = useState({ mounted: false, isMobile: false });

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setState({ mounted: true, isMobile: mq.matches });
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return state;
}

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  staggerIndex?: number;
  exitOnLeave?: boolean;
  /** Keep visible initially when already at very top of page */
  skipInitialHide?: boolean;
}

/**
 * Reusable bi-directional, scroll-scrubbed reveal wrapper.
 * - Entering from bottom: opacity 0 -> 1, y +60/+30 -> 0, blur 8px -> 0
 * - Leaving through top: opacity 1 -> 0, y 0 -> -60/-30
 * - Reverses smoothly when scrolling back up.
 * - Defaults to visible before hydration & under prefers-reduced-motion.
 */
export function ScrollReveal({
  children,
  className = "",
  staggerIndex = 0,
  exitOnLeave = true,
  skipInitialHide = false,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { mounted, isMobile } = useIsClientAndMobile();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.35,
  });

  const enterStart = Math.min(0.18, staggerIndex * 0.035);
  const enterEnd = Math.min(0.42, 0.24 + staggerIndex * 0.045);
  const exitStart = 0.76;
  const exitEnd = 0.98;
  const distance = isMobile ? 30 : 60;

  const opacity = useTransform(
    smoothProgress,
    exitOnLeave
      ? [enterStart, enterEnd, exitStart, exitEnd]
      : [enterStart, enterEnd, 1],
    exitOnLeave
      ? [skipInitialHide ? 1 : 0, 1, 1, 0]
      : [skipInitialHide ? 1 : 0, 1, 1]
  );

  const y = useTransform(
    smoothProgress,
    exitOnLeave
      ? [enterStart, enterEnd, exitStart, exitEnd]
      : [enterStart, enterEnd, 1],
    exitOnLeave
      ? [skipInitialHide ? 0 : distance, 0, 0, -distance]
      : [skipInitialHide ? 0 : distance, 0, 0]
  );

  const blurVal = useTransform(
    smoothProgress,
    exitOnLeave
      ? [enterStart, enterEnd, exitStart, exitEnd]
      : [enterStart, enterEnd, 1],
    exitOnLeave
      ? [skipInitialHide ? "blur(0px)" : "blur(8px)", "blur(0px)", "blur(0px)", "blur(4px)"]
      : [skipInitialHide ? "blur(0px)" : "blur(8px)", "blur(0px)", "blur(0px)"]
  );

  if (!mounted || prefersReduced) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      style={{
        opacity,
        y,
        filter: isMobile ? undefined : blurVal,
        willChange: "transform, opacity",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface WordRevealProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  stagger?: number;
}

/**
 * Word-by-word masked vertical slide reveal tied bi-directionally to viewport visibility.
 */
export function WordReveal({
  text,
  as: Tag = "h2",
  className = "",
  stagger = 0.045,
}: WordRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { amount: 0.15, once: false });
  const prefersReduced = useReducedMotion();
  const { mounted } = useIsClientAndMobile();
  const words = text.split(" ");

  if (!mounted || prefersReduced) {
    return (
      <div ref={ref}>
        <Tag className={className}>{text}</Tag>
      </div>
    );
  }

  return (
    <div ref={ref}>
      <Tag className={className} aria-label={text}>
        {words.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            aria-hidden="true"
            className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]"
          >
            <motion.span
              className="inline-block"
              initial={false}
              animate={isInView ? { y: "0%", opacity: 1 } : { y: "105%", opacity: 0 }}
              transition={{
                duration: 0.52,
                delay: isInView ? idx * stagger : 0,
                ease: SMOOTH_EASE,
              }}
            >
              {word}
              {idx < words.length - 1 ? "\u00A0" : ""}
            </motion.span>
          </span>
        ))}
      </Tag>
    </div>
  );
}

interface LetterRevealProps {
  text: string;
  className?: string;
}

/**
 * Hero headline letter-by-letter staggered rise on page load.
 */
export function LetterReveal({ text, className = "" }: LetterRevealProps) {
  const prefersReduced = useReducedMotion();
  const { mounted } = useIsClientAndMobile();
  const words = text.split(" ");

  if (!mounted || prefersReduced) {
    return <h1 className={className}>{text}</h1>;
  }

  let charCounter = 0;

  return (
    <h1 className={className} aria-label={text}>
      {words.map((word, wIdx) => (
        <span
          key={`${word}-${wIdx}`}
          aria-hidden="true"
          className="inline-block whitespace-nowrap"
        >
          {Array.from(word).map((char, cIdx) => {
            const idx = charCounter++;
            return (
              <span
                key={`${char}-${cIdx}`}
                className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]"
              >
                <motion.span
                  className="inline-block"
                  initial={{ y: "105%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.48,
                    delay: Math.min(0.65, idx * 0.015),
                    ease: SMOOTH_EASE,
                  }}
                >
                  {char}
                </motion.span>
              </span>
            );
          })}
          {wIdx < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </h1>
  );
}

interface ClipImageRevealProps {
  children: ReactNode;
  className?: string;
  panelColor?: string;
}

/**
 * Red/navy wipe panel followed by clip-path image reveal on scroll.
 */
export function ClipImageReveal({
  children,
  className = "",
  panelColor = "#D63A2F",
}: ClipImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { amount: 0.2, once: false });
  const prefersReduced = useReducedMotion();
  const { mounted } = useIsClientAndMobile();

  if (!mounted || prefersReduced) {
    return (
      <div ref={ref} className={`relative overflow-hidden ${className}`}>
        {children}
      </div>
    );
  }

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        className="w-full h-full"
        initial={false}
        animate={
          isInView
            ? { clipPath: "inset(0% 0% 0% 0%)", scale: 1 }
            : { clipPath: "inset(0% 100% 0% 0%)", scale: 1.05 }
        }
        transition={{ duration: 0.72, ease: SMOOTH_EASE }}
      >
        {children}
      </motion.div>

      <motion.div
        aria-hidden="true"
        style={{ backgroundColor: panelColor }}
        className="pointer-events-none absolute inset-0 z-10"
        initial={false}
        animate={isInView ? { x: "102%" } : { x: "0%" }}
        transition={{ duration: 0.68, ease: SMOOTH_EASE }}
      />
    </div>
  );
}

interface SpotlightTiltCardProps {
  children: ReactNode;
  className?: string;
  featuredBorder?: boolean;
  maxTilt?: number;
}

/**
 * Interactive 3D tilt card (max 6 deg) with rotating conic gradient border option.
 */
export function SpotlightTiltCard({
  children,
  className = "",
  featuredBorder = false,
  maxTilt = 6,
}: SpotlightTiltCardProps) {
  const prefersReduced = useReducedMotion();
  const { mounted, isMobile } = useIsClientAndMobile();
  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const springX = useSpring(rotX, { stiffness: 260, damping: 24 });
  const springY = useSpring(rotY, { stiffness: 260, damping: 24 });

  const disabled = !mounted || prefersReduced || isMobile;

  function onMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (disabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotX.set(-py * maxTilt * 2);
    rotY.set(px * maxTilt * 2);
  }

  function onMouseLeave() {
    rotX.set(0);
    rotY.set(0);
  }

  return (
    <motion.div
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={
        disabled
          ? undefined
          : {
              rotateX: springX,
              rotateY: springY,
              transformPerspective: 900,
              willChange: "transform",
            }
      }
      className={`relative h-full ${featuredBorder ? "p-[1.5px] rounded-[24px] featured-conic-border" : ""} ${className}`}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxDepthProps {
  children: ReactNode;
  offset?: number;
  className?: string;
}

/**
 * Smooth vertical parallax depth layer tied to scroll progress.
 */
export function ParallaxDepth({
  children,
  offset = 32,
  className = "",
}: ParallaxDepthProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { mounted, isMobile } = useIsClientAndMobile();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y: MotionValue<number> = useTransform(
    scrollYProgress,
    [0, 1],
    [offset, -offset]
  );

  if (!mounted || prefersReduced || isMobile) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div ref={ref} style={{ y, willChange: "transform" }} className={className}>
      {children}
    </motion.div>
  );
}
