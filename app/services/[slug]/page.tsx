import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Phone, ShieldCheck } from "lucide-react";
import { siteData } from "@/data/site";
import { TopUtilityBar } from "@/components/sections/TopUtilityBar";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";

export function generateStaticParams() {
  return siteData.services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = siteData.services.find((s) => s.slug === slug);
  if (!service) return {};

  return {
    title: `${service.title} Stockport | ${siteData.business.name}`,
    description: service.description,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = siteData.services.find((s) => s.slug === slug);
  if (!service) notFound();

  const { business } = siteData;

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F2]">
      <TopUtilityBar />
      <Navbar />

      <main id="main-content" className="flex-1 py-12 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/#services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1B2B] hover:text-[#B83B08] mb-8"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to all services
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-white border border-[#0B1B2B]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#B83B08]">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                Gas Safe Registered #{business.gasSafeNumber}
              </div>

              <h1 className="font-heading font-bold text-[#0B1B2B] text-[clamp(2.2rem,4.5vw,3.75rem)] leading-[1.05] tracking-[-0.03em]">
                {service.title} in Stockport
              </h1>

              <p className="text-base sm:text-lg text-[#4A5568] leading-relaxed">
                {service.fullDescription}
              </p>

              <div className="rounded-[24px] bg-white border border-[#0B1B2B]/8 p-6 sm:p-7 space-y-4">
                <h2 className="font-heading font-bold text-lg text-[#0B1B2B]">
                  What&apos;s included
                </h2>
                <ul className="space-y-3">
                  {service.includes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm sm:text-base text-[#0B1B2B]"
                    >
                      <span className="w-6 h-6 rounded-full bg-[#FF6B2C]/15 flex items-center justify-center shrink-0 mt-0.5">
                        <Check
                          className="w-3.5 h-3.5 text-[#D9480F]"
                          aria-hidden="true"
                        />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="pt-3 border-t border-[#0B1B2B]/8 text-xs sm:text-sm font-semibold text-[#15803D]">
                  {service.warrantyNote}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
                <Link
                  href="/#quote-form"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D9480F] hover:bg-[#B83B08] text-white font-semibold text-base px-7 py-4 shadow-md transition-colors"
                >
                  Get a Free Quote
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href={business.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white border border-[#0B1B2B]/15 text-[#0B1B2B] font-semibold text-base px-7 py-4 hover:bg-[#0B1B2B] hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#D9480F]" aria-hidden="true" />
                  Call {business.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] rounded-[24px] overflow-hidden shadow-xl border border-white">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
