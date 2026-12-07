"use client";

import {
  motion,
  useScroll,
  useTransform,
  useInView,
  useMotionValue,
  useSpring,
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
  /** Lower intersection threshold for tall sections on mobile */
  amount?: number;
}

/**
 * Reliable bi-directional reveal wrapper powered by Framer Motion viewport detection:
 * - Visible by default before JS hydration & under prefers-reduced-motion.
 * - Entering from bottom: opacity 0 -> 1, y +40 (+30 mobile) -> 0, duration 0.7s.
 * - Leaving through top: opacity 1 -> 0, y 0 -> -40 (-30 mobile).
 * - Reverses smoothly when scrolling back up.
 * - Uses only GPU-friendly transform & opacity (no blur filter).
 */
export function ScrollReveal({
  children,
  className = "",
  staggerIndex = 0,
  exitOnLeave = true,
  amount = 0.2,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { mounted, isMobile } = useIsClientAndMobile();
  const effectiveAmount = isMobile ? Math.min(amount, 0.12) : amount;
  const isInView = useInView(ref, {
    once: false,
    amount: effectiveAmount,
  });
  const [hasEnteredOnce, setHasEnteredOnce] = useState(false);
  const [isAboveViewport, setIsAboveViewport] = useState(false);

  useEffect(() => {
    if (!mounted || prefersReduced) return;
    const el = ref.current;
    if (!el) return;

    const checkPosition = () => {
      const rect = el.getBoundingClientRect();
      // Element already visible on initial load or scrolled past above viewport
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
        setHasEnteredOnce(true);
      }
      setIsAboveViewport(rect.bottom <= 40 || rect.top < -20);
    };

    const rafId = requestAnimationFrame(checkPosition);
    window.addEventListener("scroll", checkPosition, { passive: true });
    window.addEventListener("resize", checkPosition, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", checkPosition);
      window.removeEventListener("resize", checkPosition);
    };
  }, [mounted, prefersReduced]);

  if (!mounted || prefersReduced) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  const distance = isMobile ? 30 : 40;
  const shouldShow = isInView || (!exitOnLeave && hasEnteredOnce);
  const hiddenY = isAboveViewport ? -distance : distance;

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={
        shouldShow
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: hiddenY }
      }
      transition={{
        duration: 0.7,
        delay: shouldShow ? staggerIndex * 0.08 : 0,
        ease: SMOOTH_EASE,
      }}
      style={{ willChange: "transform, opacity" }}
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
 * Defaults to visible before hydration & under prefers-reduced-motion.
 */
export function WordReveal({
  text,
  as: Tag = "h2",
  className = "",
  stagger = 0.045,
}: WordRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { mounted } = useIsClientAndMobile();
  const isInView = useInView(ref, { amount: 0.2, once: false });
  const [initiallyVisible, setInitiallyVisible] = useState(true);
  const words = text.split(" ");

  useEffect(() => {
    if (!mounted || prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setInitiallyVisible(rect.top < window.innerHeight && rect.bottom > 0);
  }, [mounted, prefersReduced]);

  if (!mounted || prefersReduced) {
    return (
      <div ref={ref}>
        <Tag className={className}>{text}</Tag>
      </div>
    );
  }

  const visible = isInView || initiallyVisible;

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
              animate={visible ? { y: "0%" } : { y: "105%" }}
              transition={{
                duration: 0.55,
                delay: visible ? idx * stagger : 0,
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
 * Hero headline letter-by-letter staggered rise on page load (never hides text before hydration).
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
                  initial={{ y: "100%" }}
                  animate={{ y: "0%" }}
                  transition={{
                    duration: 0.5,
                    delay: Math.min(0.55, idx * 0.013),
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
 * Safe image reveal: visible by default, softly scales & reveals via GPU transform/opacity
 * without leaving an opaque overlay stuck over images.
 */
export function ClipImageReveal({
  children,
  className = "",
}: ClipImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { mounted } = useIsClientAndMobile();
  const isInView = useInView(ref, { amount: 0.15, once: false });
  const [initiallyVisible, setInitiallyVisible] = useState(true);

  useEffect(() => {
    if (!mounted || prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setInitiallyVisible(rect.top < window.innerHeight && rect.bottom > 0);
  }, [mounted, prefersReduced]);

  if (!mounted || prefersReduced) {
    return (
      <div ref={ref} className={`relative overflow-hidden ${className}`}>
        {children}
      </div>
    );
  }

  const visible = isInView || initiallyVisible;

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        className="w-full h-full"
        initial={false}
        animate={visible ? { opacity: 1, scale: 1 } : { opacity: 0.15, scale: 1.05 }}
        transition={{ duration: 0.7, ease: SMOOTH_EASE }}
        style={{ willChange: "transform, opacity" }}
      >
        {children}
      </motion.div>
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
 * Interactive 3D tilt card (max 6 deg) with rotating conic gradient border option (desktop only).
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
 * Decorative vertical parallax layer (used on images/collages only, never text blocks).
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
