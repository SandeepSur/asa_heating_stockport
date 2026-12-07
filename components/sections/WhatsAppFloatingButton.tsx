import { siteData } from "@/data/site";

export const WHATSAPP_QUOTE_MESSAGE =
  "Hi ASA Heating, I'd like to ask about a boiler quote in Stockport.";

export function getWhatsAppHref(whatsappNumber: string): string {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    WHATSAPP_QUOTE_MESSAGE
  )}`;
}

export function WhatsAppIcon({
  size = 20,
  className = "w-5 h-5 fill-current shrink-0",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.76 14.12c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.26-4.79-4.18-4.94-4.38-.14-.2-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.27-.29.58-.36.78-.36.2 0 .39.01.56.01.18 0 .42-.07.66.5.24.58.82 2 .89 2.14.07.14.12.31.02.5-.1.2-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.12.59.17.29.75 1.24 1.62 2.01 1.11.99 2.05 1.3 2.34 1.44.29.14.46.12.63-.07.17-.2.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.14.48.22.55.34.07.12.07.7-.17 1.38Z" />
    </svg>
  );
}

export function WhatsAppFloatingButton() {
  const { business } = siteData;

  return (
    <a
      href={getWhatsAppHref(business.whatsappNumber)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message ASA Heating on WhatsApp"
      className="hidden md:inline-flex fixed bottom-6 left-6 z-40 items-center gap-2.5 rounded-full bg-[#15803D] hover:bg-[#166534] text-white font-semibold text-sm pl-4 pr-5 py-3.5 shadow-[0_14px_30px_rgba(21,128,61,0.35)] hover:-translate-y-0.5 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
    >
      <WhatsAppIcon />
      <span>WhatsApp Us</span>
    </a>
  );
}
