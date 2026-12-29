"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import { SITE, buildWhatsAppUrl } from "@/data/site";

const NAV_LINKS = [
  { href: "/packages", label: "Packages" },
  { href: "/domestic-tours", label: "Domestic" },
  { href: "/visa-services", label: "Visas" },
  { href: "/germany-opportunities", label: "Germany" },
  { href: "/ticket-booking", label: "Tickets" },
  { href: "/other-services", label: "E-Seva" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const waHref = buildWhatsAppUrl(
    "Hello Since 41 Tours & Travels, I would like to enquire about your travel, visa, or booking services."
  );

  return (
    <header className="sticky top-0 z-50 nav-glass border-b border-white/10 text-white">
      {/* Subtle top contact strip on desktop */}
      <div className="hidden lg:block bg-navy-950/80 border-b border-white/8 text-[12px] text-white/75">
        <div className="mx-auto max-w-7xl px-6 py-1.5 flex items-center justify-between">
          <p>
            LF Square Building, Near Chungath Jewellery, Tana, Irinjalakuda, Kerala – 680121
          </p>
          <div className="flex items-center gap-5">
            <a
              href={`tel:${SITE.primaryPhone}`}
              className="inline-flex items-center gap-1.5 hover:text-gold-400 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-gold-400" />
              24×7 Helpline: {SITE.helpline}
            </a>
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold-400 transition-colors"
            >
              {SITE.instagramHandle}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded-md"
          aria-label="Since 41 Tours & Travels Home"
        >
          <Image
            src="/images/since41-logo.png"
            alt="Since 41 Tours & Travels"
            width={150}
            height={56}
            priority
            className="h-9 sm:h-11 w-auto object-contain"
          />
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-1"
        >
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                  active
                    ? "text-gold-300 bg-white/10"
                    : "text-white/85 hover:text-white hover:bg-white/6"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden sm:flex items-center gap-3 shrink-0">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold text-sm px-4 py-2.5 transition-colors shadow-sm"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp Enquiry
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 text-white hover:bg-white/10 transition-colors"
          aria-expanded={open}
          aria-controls="mobile-nav-drawer"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div
          id="mobile-nav-drawer"
          className="xl:hidden border-t border-white/10 bg-navy-900/98 px-4 pt-3 pb-6 space-y-1.5"
        >
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  active
                    ? "bg-white/10 text-gold-300"
                    : "text-white/90 hover:bg-white/6"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="pt-3 mt-3 border-t border-white/10 flex flex-col gap-2.5">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 text-navy-950 font-semibold text-sm px-4 py-3"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Enquiry (24×7)
            </a>
            <a
              href={`tel:${SITE.primaryPhone}`}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-white/20 text-white text-sm font-medium px-4 py-2.5"
            >
              <Phone className="w-4 h-4 text-gold-400" />
              Call {SITE.primaryPhone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
