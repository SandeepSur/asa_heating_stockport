import { siteData } from "@/data/site";
import { TopUtilityBar } from "@/components/sections/TopUtilityBar";
import { Navbar } from "@/components/sections/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { QuickQuoteForm } from "@/components/sections/QuickQuoteForm";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { ServicesBento } from "@/components/sections/ServicesBento";
import { AboutSection } from "@/components/sections/AboutSection";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { OurWorkGallery } from "@/components/sections/OurWorkGallery";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { EmergencyCtaBand } from "@/components/sections/EmergencyCtaBand";
import { AreasSection } from "@/components/sections/AreasSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { Footer } from "@/components/sections/Footer";
import { MobileStickyBar } from "@/components/sections/MobileStickyBar";
import { WhatsAppFloatingButton } from "@/components/sections/WhatsAppFloatingButton";
import { PipeDivider } from "@/components/ui/HeatingGraphics";

export default function HomePage() {
  const { business, areas, faqs } = siteData;

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["HVACBusiness", "LocalBusiness"],
    name: business.name,
    legalName: business.legalName,
    url: business.siteUrl,
    telephone: business.phoneDisplay,
    email: business.email,
    image: `${business.siteUrl}/images/hero-engineer.jpg`,
    priceRange: "££",
    address: {
      "@type": "PostalAddress",
      streetAddress: "148 Buxton Road",
      addressLocality: "Stockport",
      addressRegion: "Greater Manchester",
      postalCode: "SK2 6EY",
      addressCountry: "GB",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 53.4083,
      longitude: -2.1494,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "07:30",
        closes: "20:00",
      },
    ],
    areaServed: areas.locations.map((place) => ({
      "@type": "City",
      name: place,
    })),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: business.googleRating,
      reviewCount: business.googleReviewCount,
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />

      {/* 1. Top Utility Bar */}
      <TopUtilityBar />

      {/* 2. Sticky Navigation */}
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* 3. Hero Section */}
        <HeroSection />

        {/* 4. Quick Quote Form (overlaps bottom of hero) */}
        <QuickQuoteForm />

        {/* 5. Trust Strip / Stats Bar */}
        <TrustStrip />

        {/* 6. Services Bento Grid */}
        <ServicesBento />

        <PipeDivider variant="light-to-white" />

        {/* 7. About Us */}
        <AboutSection />

        <PipeDivider variant="white-to-light" flip />

        {/* 8. Why Choose Us (dark navy + grain) */}
        <WhyChooseUs />

        {/* 9. How It Works */}
        <HowItWorks />

        <PipeDivider variant="light-to-white" />

        {/* 10. Our Work / Gallery + Before/After + Lightbox */}
        <OurWorkGallery />

        <PipeDivider variant="white-to-light" flip />

        {/* 11. Testimonials */}
        <TestimonialsSection />

        {/* 12. Emergency CTA Band */}
        <EmergencyCtaBand />

        {/* 13. Areas We Cover */}
        <AreasSection />

        <PipeDivider variant="white-to-light" />

        {/* 14. FAQ */}
        <FaqSection />

        {/* 15. Final CTA Section */}
        <FinalCtaSection />
      </main>

      {/* 16. Footer */}
      <Footer />

      {/* 17. Mobile Sticky Action Bar + Desktop Floating WhatsApp */}
      <MobileStickyBar />
      <WhatsAppFloatingButton />
    </>
  );
}
