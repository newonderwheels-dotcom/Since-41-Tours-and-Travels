import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Mail, Instagram, MessageCircle, Clock } from "lucide-react";
import { SITE, buildWhatsAppUrl } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <Image
                src="/images/since41-logo.png"
                alt="Since 41 Tours & Travels"
                width={170}
                height={64}
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-white/75 leading-relaxed max-w-xs">
              International &amp; domestic holidays, UAE / Dubai and Gulf visiting
              visas, Schengen &amp; Germany visa assistance, Germany Opportunity Card
              guidance, and flight bookings in Irinjalakuda, Kerala.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-2 text-xs font-medium text-white/90 hover:border-gold-400 hover:text-gold-300 transition-colors"
              >
                <Instagram className="w-4 h-4 text-gold-400" />
                {SITE.instagramHandle}
              </a>
              <a
                href={buildWhatsAppUrl("Hello Since 41 Tours & Travels, I have a general enquiry.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-gold-500 text-navy-950 hover:bg-gold-400 transition-colors"
                aria-label="Contact on WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-400 mb-4">
              Explore Services
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link href="/packages" className="hover:text-gold-300 transition-colors">
                  International Tour Packages
                </Link>
              </li>
              <li>
                <Link href="/domestic-tours" className="hover:text-gold-300 transition-colors">
                  Domestic Tour Categories
                </Link>
              </li>
              <li>
                <Link href="/visa-services" className="hover:text-gold-300 transition-colors">
                  Visiting Visa Services (UAE / Dubai &amp; Gulf)
                </Link>
              </li>
              <li>
                <Link href="/germany-opportunities" className="hover:text-gold-300 transition-colors">
                  Germany Opportunity Card &amp; Careers
                </Link>
              </li>
              <li>
                <Link href="/ticket-booking" className="hover:text-gold-300 transition-colors">
                  Flight, Train &amp; Bus Booking
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-gold-300 transition-colors">
                  About Since 41
                </Link>
              </li>
            </ul>
          </div>

          {/* Featured */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-400 mb-4">
              Featured Packages
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link href="/packages/malaysia-3n-4d" className="hover:text-gold-300 transition-colors">
                  Malaysia Package (3N / 4D)
                </Link>
              </li>
              <li>
                <Link href="/packages/thailand-4n-5d" className="hover:text-gold-300 transition-colors">
                  Thailand Package (4N / 5D)
                </Link>
              </li>
              <li>
                <Link href="/packages/lakshadweep-3n-4d" className="hover:text-gold-300 transition-colors">
                  Lakshadweep Package (3N / 4D)
                </Link>
              </li>
              <li>
                <Link
                  href="/germany-opportunities/germany-opportunity-visa-card"
                  className="hover:text-gold-300 transition-colors"
                >
                  Germany Opportunity Card
                </Link>
              </li>
              <li>
                <Link
                  href="/germany-opportunities/ausbildung-programme"
                  className="hover:text-gold-300 transition-colors"
                >
                  Ausbildung Programme
                </Link>
              </li>
              <li>
                <Link
                  href="/visa-services#uae-visit-visa"
                  className="hover:text-gold-300 transition-colors"
                >
                  UAE / Dubai Visit Visa
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-400 mb-4">
              Visit Our Office
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <span>
                  {SITE.address.line1}, {SITE.address.line2}, {SITE.address.line3},{" "}
                  {SITE.address.line4}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <div className="space-x-2">
                  <a href={`tel:${SITE.primaryPhone}`} className="hover:text-gold-300 transition-colors">
                    {SITE.primaryPhone}
                  </a>
                  <span className="text-white/40">/</span>
                  <a href={`tel:${SITE.secondaryPhone}`} className="hover:text-gold-300 transition-colors">
                    {SITE.secondaryPhone}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-gold-400 shrink-0" />
                <span>24×7 Helpline: {SITE.helpline}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold-400 shrink-0" />
                <a
                  href={`mailto:${SITE.email}`}
                  className="hover:text-gold-300 transition-colors break-all"
                >
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="gold-divider my-8 opacity-40" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-white/55">
          <p>
            © {year} {SITE.name}, Irinjalakuda, Kerala. All rights reserved.
          </p>
          <p className="max-w-xl md:text-right leading-relaxed">
            Disclaimer: Visa approvals, VFS appointments, overseas job placements, and
            immigration outcomes are strictly subject to individual eligibility and decisions
            by the relevant authorities. Package inclusions and live fares are confirmed upon enquiry.
          </p>
        </div>
      </div>
    </footer>
  );
}
