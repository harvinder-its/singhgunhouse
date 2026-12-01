import { whatsappLink } from "@/lib/site";

/** Floating WhatsApp chat button, bottom right. Sits above the mobile call bar on phones. */
export default function WhatsAppFloat() {
  return (
    <a
      className="wa-float"
      href={whatsappLink("Hello Singh Gun House, I have a question.")}
      target="_blank"
      rel="noopener"
      aria-label="Chat with Singh Gun House on WhatsApp"
    >
      <svg viewBox="0 0 32 32" aria-hidden="true" fill="currentColor">
        <path d="M16.04 3C8.86 3 3.02 8.82 3.02 15.98c0 2.29.6 4.53 1.75 6.5L3 29l6.7-1.75a13.02 13.02 0 0 0 6.34 1.62h.01C23.2 28.87 29 23.05 29 15.89 29 8.73 23.2 3 16.04 3Zm0 23.68h-.01a10.8 10.8 0 0 1-5.5-1.5l-.4-.24-3.98 1.04 1.06-3.87-.26-.4a10.7 10.7 0 0 1-1.65-5.73c0-5.95 4.85-10.78 10.8-10.78 5.93 0 10.75 4.8 10.75 10.7 0 5.95-4.84 10.78-10.8 10.78Zm5.92-8.07c-.32-.16-1.92-.95-2.22-1.05-.3-.11-.51-.16-.73.16-.21.32-.84 1.05-1.03 1.27-.19.21-.38.24-.7.08-.33-.16-1.37-.5-2.6-1.6-.96-.86-1.61-1.92-1.8-2.24-.19-.32-.02-.5.14-.66.15-.14.33-.38.49-.57.16-.19.22-.32.33-.54.1-.21.05-.4-.03-.56-.08-.16-.73-1.75-1-2.4-.26-.63-.53-.54-.73-.55h-.62c-.21 0-.56.08-.86.4-.3.32-1.13 1.1-1.13 2.69 0 1.58 1.16 3.12 1.32 3.33.16.22 2.28 3.47 5.52 4.86.77.33 1.37.53 1.84.68.77.25 1.47.21 2.03.13.62-.09 1.92-.78 2.19-1.54.27-.75.27-1.4.19-1.53-.08-.14-.3-.22-.62-.38Z" />
      </svg>
      <span className="wa-tip">Chat on WhatsApp</span>
    </a>
  );
}
