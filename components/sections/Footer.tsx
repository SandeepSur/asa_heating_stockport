"use client";

import Link from "next/link";
import { Flame, Mail, MapPin, Phone, Clock, ShieldCheck } from "lucide-react";
import { siteData } from "@/data/site";
import { ScrollReveal } from "@/components/ui/MotionPrimitives";

export function Footer() {
  const { business, services } = siteData;

  return (
    <footer className="relative bg-[#1E3A5F] text-white/85 pt-16 pb-28 md:pb-12 border-t border-white/10">
      <div aria-hidden="true" className="absolute inset-0 bg-noise pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal exitOnLeave={false}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* Column 1: Brand + Gas Safe badge */}
            <div className="lg:col-span-4 space-y-4">
              <Link href="/" className="inline-flex items-center gap-2.5">
                <span className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                  <Flame className="w-5 h-5 text-[#D63A2F]" aria-hidden="true" />
                </span>
                <span className="font-heading font-bold text-xl text-white">
                  {business.name}
                </span>
              </Link>

              <p className="text-sm text-white/75 leading-relaxed max-w-sm">
                Trusted Gas Safe registered boiler servicing, repairs, CP12
                landlord certificates and heating installations across Stockport
                and Greater Manchester.
              </p>

              <div className="inline-flex items-center gap-2.5 rounded-2xl bg-white/10 border border-white/15 px-4 py-2.5 text-xs font-semibold text-white">
                <ShieldCheck className="w-4 h-4 text-[#FF8A80]" aria-hidden="true" />
                Gas Safe Registered · Reg. #{business.gasSafeNumber}
              </div>
            </div>

            {/* Column 2: Services */}
            <div className="lg:col-span-3">
              <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-white mb-4">
                Services
              </h3>
              <ul className="space-y-2.5 text-sm">
                {services.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="text-white/75 hover:text-[#FF8A80] transition-colors"
                    >
                      {service.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Quick links */}
            <div className="lg:col-span-2">
              <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-white mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a href="#about" className="text-white/75 hover:text-[#FF8A80] transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#reviews" className="text-white/75 hover:text-[#FF8A80] transition-colors">
                    Reviews
                  </a>
                </li>
                <li>
                  <a href="#our-work" className="text-white/75 hover:text-[#FF8A80] transition-colors">
                    Our Work
                  </a>
                </li>
                <li>
                  <a href="#areas" className="text-white/75 hover:text-[#FF8A80] transition-colors">
                    Areas Covered
                  </a>
                </li>
                <li>
                  <a href="#quote-form" className="text-white/75 hover:text-[#FF8A80] transition-colors">
                    Contact &amp; Quote
                  </a>
                </li>
                <li>
                  <Link href="/privacy-policy" className="text-white/75 hover:text-[#FF8A80] transition-colors">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: Contact + Social */}
            <div className="lg:col-span-3 space-y-3.5 text-sm">
              <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-white mb-4">
                Contact
              </h3>

              <a
                href={business.phoneHref}
                className="flex items-center gap-2.5 text-white font-semibold hover:text-[#FF8A80] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#D63A2F] shrink-0" aria-hidden="true" />
                {business.phoneDisplay}
              </a>

              <a
                href={`mailto:${business.email}`}
                className="flex items-center gap-2.5 text-white/80 hover:text-[#FF8A80] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#D63A2F] shrink-0" aria-hidden="true" />
                {business.email}
              </a>

              <div className="flex items-start gap-2.5 text-white/75">
                <MapPin className="w-4 h-4 text-[#D63A2F] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{business.address}</span>
              </div>

              <div className="flex items-start gap-2.5 text-white/75">
                <Clock className="w-4 h-4 text-[#D63A2F] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{business.openingHoursDisplay}</span>
              </div>

              <div className="pt-2 flex items-center gap-2.5">
                <a
                  href="https://www.facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="ASA Heating on Facebook"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#D63A2F] flex items-center justify-center text-white transition-colors"
                >
                  <svg viewBox="0 0 24 24" width={16} height={16} className="w-4 h-4 fill-current" aria-hidden="true">
                    <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V5c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.7v3h2.6v8h3.2Z" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="ASA Heating on Instagram"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#D63A2F] flex items-center justify-center text-white transition-colors"
                >
                  <svg viewBox="0 0 24 24" width={16} height={16} className="w-4 h-4 fill-none stroke-current" strokeWidth="2" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
                  </svg>
                </a>
                <a
                  href={business.googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="ASA Heating on Google Business"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#D63A2F] flex items-center justify-center text-white transition-colors"
                >
                  <svg viewBox="0 0 24 24" width={16} height={16} className="w-4 h-4 fill-current" aria-hidden="true">
                    <path d="M12 11v3.6h5.1c-.2 1.3-1.5 3.8-5.1 3.8-3.1 0-5.6-2.5-5.6-5.6S8.9 7.2 12 7.2c1.7 0 2.9.7 3.6 1.4l2.5-2.4C16.5 4.7 14.4 3.8 12 3.8 7.5 3.8 3.8 7.5 3.8 12S7.5 20.2 12 20.2c4.7 0 7.9-3.3 7.9-8 0-.5-.1-.9-.1-1.2H12Z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/65">
          <p>
            © 2026 {business.legalName} · Gas Safe Reg. {business.gasSafeNumber} ·
            Company No. {business.companyNumber}
          </p>
          <p>Stockport &amp; Greater Manchester Heating Engineers</p>
        </div>
      </div>
    </footer>
  );
}
