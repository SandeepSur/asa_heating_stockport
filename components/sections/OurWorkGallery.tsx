"use client";

import {
  useState,
  useRef,
  useEffect,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Expand,
  MoveHorizontal,
  X,
} from "lucide-react";
import { siteData, type ProjectItem } from "@/data/site";
import {
  ScrollReveal,
  WordReveal,
  ClipImageReveal,
} from "@/components/ui/MotionPrimitives";
import { ParallaxWatermark } from "@/components/ui/HeatingGraphics";

const CATEGORIES = [
  "All",
  "Boiler Installs",
  "Repairs",
  "Servicing",
  "Radiators",
] as const;

function BeforeAfterSlider() {
  const { beforeAfter } = siteData.gallery;
  const [position, setPosition] = useState(52);
  const [userInteracted, setUserInteracted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const isInView = useInView(containerRef, { amount: 0.35, once: true });
  const prefersReduced = useReducedMotion();

  // Gentle animated demonstration sweep when slider first enters view
  useEffect(() => {
    if (!isInView || userInteracted || prefersReduced) return;
    const t1 = setTimeout(() => setPosition(68), 250);
    const t2 = setTimeout(() => setPosition(38), 850);
    const t3 = setTimeout(() => setPosition(52), 1450);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [isInView, userInteracted, prefersReduced]);

  function updateFromClientX(clientX: number) {
    if (!containerRef.current) return;
    setUserInteracted(true);
    const rect = containerRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(5, Math.min(95, pct)));
  }

  function handleKeyDown(e: ReactKeyboardEvent<HTMLDivElement>) {
    setUserInteracted(true);
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPosition((p) => Math.max(5, p - 4));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPosition((p) => Math.min(95, p + 4));
    }
  }

  return (
    <div className="rounded-[24px] bg-[#F7F5F2] border border-[#1E3A5F]/10 p-5 sm:p-7 mb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-5">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#D63A2F]">
            Before &amp; After Transformation
          </span>
          <h3 className="font-heading font-bold text-xl sm:text-2xl text-[#1E3A5F] mt-1">
            {beforeAfter.title}
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-[#4A5568] max-w-md">
          {beforeAfter.subtitle}
        </p>
      </div>

      <div
        ref={containerRef}
        onPointerDown={(e) => {
          draggingRef.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (!draggingRef.current) return;
          updateFromClientX(e.clientX);
        }}
        onPointerUp={() => {
          draggingRef.current = false;
        }}
        onPointerCancel={() => {
          draggingRef.current = false;
        }}
        className="relative w-full h-[320px] sm:h-[420px] rounded-[24px] overflow-hidden select-none touch-none cursor-ew-resize bg-[#1E3A5F]"
      >
        {/* After image */}
        <Image
          src={beforeAfter.afterImage}
          alt={beforeAfter.afterAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 1180px"
          className="object-cover object-center pointer-events-none"
        />
        <span className="absolute top-4 right-4 z-10 rounded-full bg-[#1E3A5F]/90 backdrop-blur-md text-white text-xs font-bold px-3.5 py-1.5">
          After · New Combi
        </span>

        {/* Before image */}
        <div
          style={{
            clipPath: `inset(0 ${100 - position}% 0 0)`,
            transition: userInteracted ? undefined : "clip-path 0.55s cubic-bezier(0.22,1,0.36,1)",
          }}
          className="absolute inset-0"
        >
          <Image
            src={beforeAfter.beforeImage}
            alt={beforeAfter.beforeAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 1180px"
            className="object-cover object-center pointer-events-none"
          />
          <span className="absolute top-4 left-4 z-10 rounded-full bg-white/90 backdrop-blur-md text-[#1E3A5F] text-xs font-bold px-3.5 py-1.5 shadow-sm">
            Before · Old Boiler
          </span>
        </div>

        {/* Divider line & draggable handle */}
        <div
          role="slider"
          tabIndex={0}
          aria-label="Compare before and after boiler installation"
          aria-valuemin={5}
          aria-valuemax={95}
          aria-valuenow={Math.round(position)}
          onKeyDown={handleKeyDown}
          style={{
            left: `${position}%`,
            transition: userInteracted ? undefined : "left 0.55s cubic-bezier(0.22,1,0.36,1)",
          }}
          className="absolute top-0 bottom-0 -translate-x-1/2 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.4)] z-20 focus:outline-none group"
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-[#D63A2F] text-white shadow-xl border-2 border-white flex items-center justify-center group-focus-visible:ring-4 group-focus-visible:ring-[#1E3A5F]">
            <MoveHorizontal className="w-5 h-5" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function OurWorkGallery() {
  const { gallery } = siteData;
  const [activeTab, setActiveTab] =
    useState<(typeof CATEGORIES)[number]>("All");
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [lightboxProject, setLightboxProject] = useState<ProjectItem | null>(
    null
  );

  const filteredProjects =
    activeTab === "All"
      ? gallery.projects
      : gallery.projects.filter((p) => p.category === activeTab);

  const visibleProjects =
    showAllProjects || activeTab !== "All"
      ? filteredProjects
      : filteredProjects.slice(0, 8);

  useEffect(() => {
    if (!lightboxProject) return;
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxProject(null);
      } else if (e.key === "ArrowRight") {
        const idx = filteredProjects.findIndex(
          (p) => p.id === lightboxProject.id
        );
        const next = filteredProjects[(idx + 1) % filteredProjects.length];
        if (next) setLightboxProject(next);
      } else if (e.key === "ArrowLeft") {
        const idx = filteredProjects.findIndex(
          (p) => p.id === lightboxProject.id
        );
        const prev =
          filteredProjects[
            (idx - 1 + filteredProjects.length) % filteredProjects.length
          ];
        if (prev) setLightboxProject(prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxProject, filteredProjects]);

  function stepLightbox(dir: 1 | -1) {
    if (!lightboxProject) return;
    const idx = filteredProjects.findIndex((p) => p.id === lightboxProject.id);
    const target =
      filteredProjects[
        (idx + dir + filteredProjects.length) % filteredProjects.length
      ];
    if (target) setLightboxProject(target);
  }

  return (
    <section
      id="our-work"
      className="relative overflow-hidden py-16 sm:py-24 bg-white"
    >
      <ParallaxWatermark text="WORKMANSHIP" direction={-1} className="top-8" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D63A2F] mb-3">
                {gallery.eyebrow}
              </p>
              <WordReveal
                text={gallery.heading}
                as="h2"
                className="font-heading font-bold text-[#1E3A5F] text-[clamp(2.3rem,4.6vw,4.1rem)] leading-[1.04] tracking-[-0.03em]"
              />
            </div>

            <div
              role="tablist"
              aria-label="Filter recent heating jobs by category"
              className="flex flex-wrap gap-2"
            >
              {CATEGORIES.map((category) => {
                const selected = activeTab === category;
                return (
                  <button
                    key={category}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    onClick={() => setActiveTab(category)}
                    className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D63A2F] ${
                      selected
                        ? "bg-[#1E3A5F] text-white shadow-sm"
                        : "bg-[#F7F5F2] text-[#1E3A5F] hover:bg-[#1E3A5F]/10"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal staggerIndex={1}>
          <BeforeAfterSlider />
        </ScrollReveal>

        <div className="columns-1 sm:columns-2 lg:columns-4 gap-5 space-y-5">
          {visibleProjects.map((project, idx) => {
            const aspectCls =
              project.aspect === "tall"
                ? "aspect-[4/5]"
                : project.aspect === "wide"
                ? "aspect-[4/3]"
                : "aspect-square";

            return (
              <ScrollReveal
                key={project.id}
                staggerIndex={idx % 4}
                className="break-inside-avoid"
              >
                <button
                  type="button"
                  onClick={() => setLightboxProject(project)}
                  aria-label={`Inspect ${project.title} in ${project.area}`}
                  className={`group relative w-full ${aspectCls} rounded-[24px] overflow-hidden bg-[#F7F5F2] shadow-xs hover:shadow-[0_20px_44px_rgba(30,58,95,0.18)] transition-all duration-300 text-left block cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D63A2F]`}
                >
                  <ClipImageReveal className="w-full h-full" panelColor="#D63A2F">
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </ClipImageReveal>

                  <div className="absolute inset-0 bg-gradient-to-t from-[#1E3A5F]/90 via-[#1E3A5F]/20 to-transparent opacity-90 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5 z-20">
                    <div className="flex justify-end">
                      <span className="w-9 h-9 rounded-full bg-white/90 text-[#1E3A5F] flex items-center justify-center shadow-sm">
                        <Expand className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>
                    <div>
                      <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#FF8A80] mb-1">
                        {project.category}
                      </span>
                      <p className="font-heading font-bold text-base text-white leading-snug">
                        {project.title} · {project.area}
                      </p>
                    </div>
                  </div>
                </button>
              </ScrollReveal>
            );
          })}
        </div>

        <ScrollReveal className="mt-10 text-center">
          <button
            type="button"
            onClick={() => {
              setActiveTab("All");
              setShowAllProjects((prev) => !prev);
              if (!showAllProjects && filteredProjects[0]) {
                setLightboxProject(filteredProjects[0]);
              }
            }}
            className="btn-shine inline-flex items-center gap-2 rounded-full bg-[#F7F5F2] hover:bg-[#1E3A5F] text-[#1E3A5F] hover:text-white border border-[#1E3A5F]/15 font-semibold text-sm px-6 py-3.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D63A2F]"
          >
            View all projects
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </ScrollReveal>
      </div>

      <AnimatePresence>
        {lightboxProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${lightboxProject.title} project details`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-[#1E3A5F]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={() => setLightboxProject(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full rounded-[24px] bg-white overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxProject(null)}
                aria-label="Close project lightbox"
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#1E3A5F]/85 hover:bg-[#1E3A5F] text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              <div className="relative aspect-[16/10] w-full bg-[#1E3A5F]">
                <Image
                  src={lightboxProject.image}
                  alt={lightboxProject.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 768px"
                  className="object-cover"
                />
              </div>

              <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#D63A2F]">
                    {lightboxProject.category} · {lightboxProject.area}
                  </span>
                  <h3 className="font-heading font-bold text-xl text-[#1E3A5F] mt-1">
                    {lightboxProject.title}
                  </h3>
                  <p className="text-sm text-[#4A5568] mt-1">
                    {lightboxProject.summary}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => stepLightbox(-1)}
                    aria-label="Previous project"
                    className="w-10 h-10 rounded-full border border-[#1E3A5F]/15 hover:bg-[#F7F5F2] flex items-center justify-center text-[#1E3A5F] cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepLightbox(1)}
                    aria-label="Next project"
                    className="w-10 h-10 rounded-full border border-[#1E3A5F]/15 hover:bg-[#F7F5F2] flex items-center justify-center text-[#1E3A5F] cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
