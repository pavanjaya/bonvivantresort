import { WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { RESERVATIONS } from "@/lib/stay";

const MESSAGE = "Hello Bon Vivant, I have a question about a stay.";

// Floating chat button on every page. It is a plain link to WhatsApp, so no
// third-party script is loaded. Hidden until a phone number is set.
export default function WhatsAppButton() {
  if (!RESERVATIONS.phone) return null;
  const number = RESERVATIONS.phone.replace(/\D/g, "");

  return (
    <a
      href={`https://wa.me/${number}?text=${encodeURIComponent(MESSAGE)}`}
      target="_blank"
      rel="noopener"
      aria-label="Chat with us on WhatsApp"
      title="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-30 flex h-13 w-13 items-center justify-center rounded-full border border-white/30 bg-[#084b39] text-[#fff5da] shadow-lg shadow-black/25 transition-transform hover:scale-105"
    >
      <WhatsappLogo size={28} aria-hidden="true" />
    </a>
  );
}
