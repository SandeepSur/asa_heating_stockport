"use client";

import { useEffect, useState } from "react";
import { Phone, FileText } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { siteData } from "@/data/site";

export function MobileStickyBar() {
  const { business } = siteData;
  const [formInView, setFormInView] = useState(false);

  useEffect(() => {
    const formEl = document.getElementById("quote-form");
    if (!formEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setFormInView(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    observer.observe(formEl);
    return () => observer.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {!formInView && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-xl border-t border-[#0B1B2B]/12 px-4 py-3 shadow-[0_-10px_30px_rgba(11,27,43,0.12)]"
        >
          <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
            <a
              href={business.phoneHref}
              className="flex items-center justify-center gap-2 rounded-full bg-[#D9480F] text-white font-bold text-sm py-3.5 shadow-md active:scale-[0.98] transition-transform"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              Call Now
            </a>
            <a
              href="#quote-form"
              className="flex items-center justify-center gap-2 rounded-full bg-[#0B1B2B] text-white font-semibold text-sm py-3.5 active:scale-[0.98] transition-transform"
            >
              <FileText className="w-4 h-4 text-[#FF6B2C]" aria-hidden="true" />
              Get Quote
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
