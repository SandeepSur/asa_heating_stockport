import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { siteData } from "@/data/site";
import { MotionProvider } from "@/components/MotionProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-inter-tight",
  display: "swap",
  preload: true,
});

export const viewport: Viewport = {
  themeColor: "#0B1B2B",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteData.business.siteUrl),
  title:
    "Boiler Service & Repair Stockport | Gas Safe Engineers | ASA Heating",
  description:
    "Gas Safe registered heating engineers in Stockport. Boiler servicing, repairs, landlord gas safety certificates & same-day call-outs. Get a free quote today.",
  keywords: [
    "Boiler service Stockport",
    "Boiler repair Stockport",
    "Gas Safe engineer Stockport",
    "Landlord gas safety certificate CP12 Stockport",
    "Emergency heating engineer Stockport",
    "ASA Heating",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: siteData.business.siteUrl,
    siteName: siteData.business.name,
    title:
      "Boiler Service & Repair Stockport | Gas Safe Engineers | ASA Heating",
    description:
      "Gas Safe registered heating engineers in Stockport. Boiler servicing, repairs, landlord gas safety certificates & same-day call-outs. Get a free quote today.",
    images: [
      {
        url: "/images/hero-engineer.jpg",
        width: 1200,
        height: 900,
        alt: "ASA Heating Gas Safe registered boiler engineer in Stockport",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Boiler Service & Repair Stockport | Gas Safe Engineers | ASA Heating",
    description:
      "Gas Safe registered heating engineers in Stockport. Same-day call-outs, fixed upfront prices, no hidden fees.",
    images: ["/images/hero-engineer.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      className={`${inter.variable} ${interTight.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F7F5F2] text-[#4A5568] selection:bg-[#FF6B2C]/20 selection:text-[#0B1B2B]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-[#0B1B2B] focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg focus:outline-2 focus:outline-offset-2 focus:outline-[#FF6B2C]"
        >
          Skip to main content
        </a>
        <MotionProvider>{children}</MotionProvider>
        <Script
          src="https://widgets.leadconnectorhq.com/loader.js"
          data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js"
          data-widget-id="6b125588b4ceae5272eaf6b8"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
