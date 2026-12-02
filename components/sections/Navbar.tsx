"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Flame, Menu, Phone, X, ArrowRight, ShieldCheck } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { siteData } from "@/data/site";
import { MagneticWrapper } from "@/components/ui/MotionPrimitives";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { business, navLinks } = siteData;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/90 backdrop-blur-xl shadow-[0_8px_30px_rgba(30,58,95,0.09)] border-b border-[#1E3A5F]/10 py-2.5"
            : "bg-white/95 backdrop-blur-md border-b border-[#1E3A5F]/6 py-4"
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4"
        >
          <Link
            href="/"
            className="flex items-center gap-2.5 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D63A2F] rounded-lg"
          >
            <span
              className={`flex items-center justify-center rounded-xl bg-[#1E3A5F] text-white transition-all duration-300 ${
                scrolled ? "w-9 h-9" : "w-10 h-10"
              }`}
            >
              <Flame
                className="w-5 h-5 text-[#D63A2F] fill-[#D63A2F]/25 group-hover:scale-110 transition-transform"
                aria-hidden="true"
              />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-heading font-bold text-lg sm:text-xl tracking-tight text-[#1E3A5F]">
                {business.name}
              </span>
              <span className="text-[11px] font-medium text-[#4A5568] tracking-wide">
                Stockport · Gas Safe
              </span>
            </span>
          </Link>

          <ul className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-[#1E3A5F]/85 hover:text-[#1E3A5F] transition-colors py-1.5 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#D63A2F] hover:after:w-full after:transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D63A2F] rounded"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:flex items-center gap-4">
            <a
              href={business.phoneHref}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E3A5F] hover:text-[#D63A2F] transition-colors px-2.5 py-2 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D63A2F]"
            >
              <span className="w-8 h-8 rounded-full bg-[#1E3A5F]/8 flex items-center justify-center">
                <Phone className="w-4 h-4 text-[#D63A2F]" aria-hidden="true" />
              </span>
              <span>{business.phoneDisplay}</span>
            </a>

            <MagneticWrapper>
              <a
                href="#quote-form"
                className="btn-shine inline-flex items-center gap-2 rounded-full bg-[#D63A2F] hover:bg-[#B52E24] text-white font-semibold text-sm px-5 py-3 shadow-[0_8px_24px_rgba(214,58,47,0.3)] hover:shadow-[0_12px_28px_rgba(214,58,47,0.42)] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
              >
                Get a Free Quote
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </MagneticWrapper>
          </div>

          <div className="flex md:hidden items-center gap-2">
            <a
              href={business.phoneHref}
              aria-label={`Call ${business.name} on ${business.phoneDisplay}`}
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#D63A2F] text-white shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
            >
              <Phone className="w-5 h-5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white border border-[#1E3A5F]/15 text-[#1E3A5F] shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D63A2F]"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[70] bg-[#1E3A5F] text-white flex flex-col justify-between p-6 overflow-y-auto"
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <span className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                    <Flame className="w-5 h-5 text-[#D63A2F]" aria-hidden="true" />
                  </span>
                  <span className="font-heading font-bold text-xl">
                    {business.name}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D63A2F]"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <ul className="mt-6 space-y-2">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between py-3.5 px-4 rounded-2xl text-xl font-heading font-semibold text-white/95 hover:bg-white/10 transition-colors min-h-[52px]"
                    >
                      <span>{link.label}</span>
                      <ArrowRight
                        className="w-5 h-5 text-[#D63A2F]"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-8 space-y-3 border-t border-white/10">
              <div className="flex items-center gap-2 text-xs text-emerald-300 font-medium px-1">
                <ShieldCheck className="w-4 h-4 text-[#D63A2F]" aria-hidden="true" />
                Gas Safe Reg. #{business.gasSafeNumber} · Engineers available today
              </div>
              <a
                href={business.phoneHref}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2.5 w-full rounded-full bg-[#D63A2F] text-white font-semibold py-4 text-base shadow-lg"
              >
                <Phone className="w-5 h-5" aria-hidden="true" />
                Call {business.phoneDisplay}
              </a>
              <a
                href="#quote-form"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 w-full rounded-full bg-white text-[#1E3A5F] font-semibold py-4 text-base"
              >
                Get a Free Quote
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
