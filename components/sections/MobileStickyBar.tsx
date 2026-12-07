"use client";

import { useEffect, useState } from "react";
import { Phone, FileText } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { siteData } from "@/data/site";
import { getWhatsAppHref, WhatsAppIcon } from "./WhatsAppFloatingButton";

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
          initial={false}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-xl border-t border-[#1E3A5F]/12 pl-3 pr-[76px] py-2.5 shadow-[0_-10px_30px_rgba(30,58,95,0.12)]"
        >
          <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
            <a
              href={business.phoneHref}
              className="flex items-center justify-center gap-1.5 rounded-full bg-[#D63A2F] text-white font-bold text-xs py-3 shadow-md active:scale-[0.98] transition-transform"
            >
              <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              Call
            </a>
            <a
              href={getWhatsAppHref(business.whatsappNumber)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Message ASA Heating on WhatsApp"
              className="flex items-center justify-center gap-1.5 rounded-full bg-[#15803D] text-white font-bold text-xs py-3 shadow-md active:scale-[0.98] transition-transform"
            >
              <WhatsAppIcon size={15} className="w-3.5 h-3.5 fill-current shrink-0" />
              WhatsApp
            </a>
            <a
              href="#quote-form"
              className="flex items-center justify-center gap-1.5 rounded-full bg-[#1E3A5F] text-white font-semibold text-xs py-3 active:scale-[0.98] transition-transform"
            >
              <FileText className="w-3.5 h-3.5 text-[#FF8A80] shrink-0" aria-hidden="true" />
              Quote
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
