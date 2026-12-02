import { Check, Phone } from "lucide-react";
import { siteData } from "@/data/site";

export function TopUtilityBar() {
  const { business } = siteData;

  return (
    <div className="hidden md:block bg-[#1E3A5F] text-white/90 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-between text-xs font-medium tracking-wide">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-white">
            <Check className="w-3.5 h-3.5 text-[#D63A2F]" aria-hidden="true" />
            Gas Safe Registered #{business.gasSafeNumber}
          </span>
          <span className="text-white/30" aria-hidden="true">
            ·
          </span>
          <span className="text-white/75">{business.serviceAreaTitle}</span>
        </div>

        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-2 text-emerald-300">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#16A34A] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#16A34A]" />
            </span>
            Engineers available today
          </span>
          <span className="text-white/30" aria-hidden="true">
            ·
          </span>
          <a
            href={business.phoneHref}
            className="inline-flex items-center gap-1.5 text-white font-semibold hover:text-[#FF8A80] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D63A2F] rounded"
          >
            <Phone className="w-3.5 h-3.5 text-[#D63A2F]" aria-hidden="true" />
            {business.phoneDisplay}
          </a>
        </div>
      </div>
    </div>
  );
}
