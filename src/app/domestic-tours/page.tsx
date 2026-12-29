import type { Metadata } from "next";
import Image from "next/image";
import { MessageCircle, Info, Users } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { DOMESTIC_DESTINATIONS } from "@/data/packages";
import { buildWhatsAppUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "Domestic Tour Packages",
  description:
    "Explore customizable India tour categories across Kerala, Kashmir, Himachal Pradesh, Rajasthan, Goa, Tamil Nadu, Karnataka, Northeast India, and bespoke destinations.",
};

export default function DomesticToursPage() {
  return (
    <>
      <PageHeader
        eyebrow="Discover Incredible India"
        title="Domestic Tour Packages"
        subtitle="Tailored family holidays, honeymoon escapes, college trips, and group tours across India's most loved destinations."
        breadcrumbs={[{ label: "Domestic Tours" }]}
      />

      <section className="py-12 sm:py-16 bg-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-8">
          <div className="rounded-2xl bg-white border border-gold-600/30 px-5 py-4 flex items-start gap-3 text-sm text-ink/85">
            <Info className="w-5 h-5 text-gold-700 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong className="text-navy-900">Customizable Website Categories:</strong> The
              destinations below are offered as custom holiday categories (not fixed Instagram
              departure posters). Actual packages, seasonal hotels, and live prices are shared on
              enquiry and can be updated anytime.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {DOMESTIC_DESTINATIONS.map((dest) => (
              <article
                key={dest.slug}
                className="card-lift group overflow-hidden rounded-3xl bg-white border border-navy-900/10 flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-navy-900">
                  <Image
                    src={dest.image}
                    alt={dest.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-navy-950/75 backdrop-blur-sm text-gold-300 border border-white/15 px-3 py-1 text-[11px] font-semibold">
                    {dest.region}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-700">
                    {dest.statusNote}
                  </p>
                  <h2 className="font-display text-2xl font-bold text-navy-900 mt-1">
                    {dest.name}
                  </h2>
                  <p className="text-sm text-muted mt-2 leading-relaxed flex-1">
                    {dest.description}
                  </p>
                  <p className="mt-4 pt-3 border-t border-navy-900/8 text-xs text-ink/80 inline-flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-gold-600" />
                    Ideal for: {dest.idealFor}
                  </p>

                  <a
                    href={buildWhatsAppUrl(
                      `Hello Since 41 Tours & Travels! I would like a customized domestic tour quotation for ${dest.name}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-full bg-navy-900 hover:bg-navy-800 text-white text-xs font-semibold px-4 py-3 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-gold-400" />
                    Get Custom Quote on WhatsApp
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
