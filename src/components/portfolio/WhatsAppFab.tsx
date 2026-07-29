import { MessageCircle } from "lucide-react";

export function WhatsAppFab() {
  return (
    <a
      href="https://wa.me/919637782385"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-40 group inline-flex items-center gap-2 rounded-full bg-accent text-accent-foreground pl-3 pr-4 py-3 shadow-xl shadow-black/40 hover:scale-[1.03] active:scale-95 transition"
    >
      <MessageCircle className="h-5 w-5" strokeWidth={2} />
      <span className="hidden md:inline text-sm font-medium">WhatsApp</span>
    </a>
  );
}
