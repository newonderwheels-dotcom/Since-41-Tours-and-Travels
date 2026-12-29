"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/site";

export function FloatingWhatsApp() {
  const href = buildWhatsAppUrl(
    "Hello Since 41 Tours & Travels, I need assistance via your 24×7 WhatsApp helpline."
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Since 41 Tours & Travels on WhatsApp 24x7"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] hover:bg-[#1fb85a] text-navy-950 font-semibold text-sm px-4 py-3 shadow-[0_10px_28px_-6px_rgba(37,211,102,0.65)] transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-gold-400"
    >
      <MessageCircle className="w-5 h-5 fill-navy-950/15" />
      <span className="hidden sm:inline">WhatsApp 24×7</span>
    </a>
  );
}
