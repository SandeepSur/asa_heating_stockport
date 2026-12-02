"use client";

import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { useEffect, useRef, type ReactNode, type MouseEvent } from "react";

export {
  ScrollReveal,
  WordReveal,
  LetterReveal,
  ClipImageReveal,
  SpotlightTiltCard,
  ParallaxDepth,
  useIsClientAndMobile,
} from "./ScrollReveal";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, className = "" }: RevealProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: "some" }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  decimals?: number;
  className?: string;
}

export function AnimatedCounter({
  target,
  suffix = "",
  decimals = 0,
  className = "",
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.25 });
  const prefersReduced = useReducedMotion();
  const motionVal = useMotionValue(target);
  const springVal = useSpring(motionVal, { stiffness: 70, damping: 20 });
  const hasHydratedRef = useRef(false);

  useEffect(() => {
    if (prefersReduced) {
      motionVal.set(target);
      return;
    }
    if (!hasHydratedRef.current) {
      hasHydratedRef.current = true;
      motionVal.set(0);
    }
    if (isInView) {
      motionVal.set(target);
    } else {
      motionVal.set(0);
    }
  }, [isInView, motionVal, target, prefersReduced]);

  useEffect(() => {
    const unsubscribe = springVal.on("change", (latest) => {
      if (!ref.current) return;
      const clamped = Math.max(0, Math.min(target, latest));
      const formatted =
        decimals > 0
          ? clamped.toFixed(decimals)
          : Math.round(clamped).toLocaleString("en-GB");
      ref.current.textContent = `${formatted}${suffix}`;
    });
    return () => unsubscribe();
  }, [springVal, suffix, decimals, target]);

  const initialDisplay =
    decimals > 0
      ? target.toFixed(decimals)
      : target.toLocaleString("en-GB");

  return (
    <span ref={ref} className={className}>
      {initialDisplay}
      {suffix}
    </span>
  );
}

interface MagneticWrapperProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

export function MagneticWrapper({
  children,
  className = "",
  strength = 0.24,
}: MagneticWrapperProps) {
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20 });
  const springY = useSpring(y, { stiffness: 260, damping: 20 });

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (prefersReduced) return;
    if (typeof window !== "undefined" && window.innerWidth < 768) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    x.set(offsetX * strength);
    y.set(offsetY * strength);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      style={prefersReduced ? undefined : { x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}
