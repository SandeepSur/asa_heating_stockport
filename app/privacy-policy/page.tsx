import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { siteData } from "@/data/site";
import { TopUtilityBar } from "@/components/sections/TopUtilityBar";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";

export const metadata = {
  title: `Privacy Policy | ${siteData.business.name}`,
};

export default function PrivacyPolicyPage() {
  const { business } = siteData;

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F2]">
      <TopUtilityBar />
      <Navbar />
      <main id="main-content" className="flex-1 py-14 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1B2B] hover:text-[#B83B08]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to homepage
          </Link>

          <h1 className="font-heading font-bold text-3xl sm:text-4xl text-[#0B1B2B]">
            Privacy Policy
          </h1>

          <div className="rounded-[24px] bg-white border border-[#0B1B2B]/8 p-6 sm:p-8 space-y-4 text-sm sm:text-base text-[#4A5568] leading-relaxed">
            <p>
              {business.legalName} respects your privacy and handles personal
              information in accordance with UK GDPR and the Data Protection Act
              2018.
            </p>
            <h2 className="font-heading font-bold text-lg text-[#0B1B2B] pt-2">
              Information we collect
            </h2>
            <p>
              When you submit a quote request on our website, we collect your
              name, phone number, address, postcode, requested service and optional
              preferred appointment date solely so an engineer can respond with
              your quote and arrange your visit.
            </p>
            <h2 className="font-heading font-bold text-lg text-[#0B1B2B] pt-2">
              How to contact us
            </h2>
            <p>
              For any data enquiries or removal requests, please email{" "}
              <a
                href={`mailto:${business.email}`}
                className="text-[#B83B08] font-semibold underline"
              >
                {business.email}
              </a>{" "}
              or call{" "}
              <a
                href={business.phoneHref}
                className="text-[#B83B08] font-semibold underline"
              >
                {business.phoneDisplay}
              </a>
              .
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
