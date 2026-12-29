import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Luggage, Clock, MessageCircle, Info } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { INTERNATIONAL_PACKAGES, DOMESTIC_DESTINATIONS } from "@/data/packages";
import { SITE, buildWhatsAppUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "Tour Packages",
  description:
    "Explore confirmed international tour packages (Malaysia, Thailand, Lakshadweep) and customizable domestic Indian holiday categories from Since 41 Tours & Travels.",
};

export default function PackagesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Curated Holidays"
        title="International & Domestic Tour Packages"
        subtitle="Browse confirmed departure listings featured on @since41travels alongside customizable India holiday categories crafted around your schedule and budget."
        breadcrumbs={[{ label: "Tour Packages" }]}
      />

      {/* Confirmed International Departures */}
      <section className="py-16 sm:py-20 bg-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-700">
                Confirmed Instagram Poster Listings
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900 mt-1.5">
                International &amp; Island Departures
              </h2>
            </div>
            <div className="inline-flex items-start gap-2 rounded-2xl bg-white border border-navy-900/10 px-4 py-2.5 text-xs text-muted max-w-md">
              <Info className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
              <span>
                Dates, duration, baggage, and starting tariffs match {SITE.instagramHandle}. Exact
                hotel names, flight schedules &amp; inclusions are confirmed prior to booking.
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {INTERNATIONAL_PACKAGES.map((pkg) => (
              <article
                key={pkg.slug}
                className="card-lift group flex flex-col overflow-hidden rounded-3xl bg-white border border-navy-900/10"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={pkg.image}
                    alt={pkg.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-navy-950/15 to-transparent" />
                  <span className="absolute top-4 left-4 rounded-full bg-gold-500 text-navy-950 text-[11px] font-bold uppercase tracking-wider px-3 py-1">
                    {pkg.country}
                  </span>
                  <div className="absolute bottom-4 left-4 right-4 text-white flex items-end justify-between">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-white/80">
                        Starting from
                      </p>
                      <p className="font-display text-2xl font-bold leading-none">
                        {pkg.startingPrice}
                        <span className="font-sans text-xs font-medium text-white/80 ml-1">
                          {pkg.priceUnit}
                        </span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-2xl font-bold text-navy-900">
                    {pkg.name}
                  </h3>
                  <p className="text-sm text-muted mt-1.5 leading-relaxed">
                    {pkg.shortTagline}
                  </p>

                  <dl className="mt-4 pt-4 border-t border-navy-900/8 space-y-2 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <dt className="inline-flex items-center gap-1.5 text-muted">
                        <Calendar className="w-3.5 h-3.5 text-gold-600" />
                        Departure Dates
                      </dt>
                      <dd className="font-semibold text-navy-900 text-right">
                        {pkg.departureDates.join(" / ")}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="inline-flex items-center gap-1.5 text-muted">
                        <Clock className="w-3.5 h-3.5 text-gold-600" />
                        Duration
                      </dt>
                      <dd className="font-semibold text-navy-900">{pkg.duration}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="inline-flex items-center gap-1.5 text-muted">
                        <Luggage className="w-3.5 h-3.5 text-gold-600" />
                        Luggage
                      </dt>
                      <dd className="font-semibold text-navy-900">{pkg.luggage}</dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex items-center gap-2.5 mt-auto">
                    <Link
                      href={`/packages/${pkg.slug}`}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-navy-900 hover:bg-navy-800 text-white text-xs font-semibold px-4 py-2.5 transition-colors"
                    >
                      Package Details
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <a
                      href={buildWhatsAppUrl(
                        `Hello Since 41 Tours & Travels! I would like to book or enquire about the ${pkg.name} (${pkg.duration}, departing ${pkg.departureDates.join(" / ")}, starting ${pkg.startingPrice} per adult).`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-gold-500 hover:bg-gold-400 text-navy-950 transition-colors shrink-0"
                      aria-label={`Enquire on WhatsApp about ${pkg.name}`}
                    >
                      <MessageCircle className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Domestic Categories Preview */}
      <section className="py-16 sm:py-20 bg-white border-t border-navy-900/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-700">
                Additional Website Categories
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900 mt-1.5">
                Domestic India Tour Categories
              </h2>
              <p className="text-sm text-muted mt-1.5 max-w-2xl">
                These categories are customizable holiday options — actual packages and pricing can
                be updated as confirmed departures are launched.
              </p>
            </div>
            <Link
              href="/domestic-tours"
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-gold-700 shrink-0"
            >
              Explore All Domestic Tours
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {DOMESTIC_DESTINATIONS.slice(0, 6).map((dest) => (
              <div
                key={dest.slug}
                className="card-lift overflow-hidden rounded-3xl border border-navy-900/10 bg-cream flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={dest.image}
                    alt={dest.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-700">
                    {dest.region} · {dest.statusNote}
                  </p>
                  <h3 className="font-display text-xl font-bold text-navy-900 mt-1">
                    {dest.name}
                  </h3>
                  <p className="text-xs text-muted mt-1.5 leading-relaxed flex-1">
                    {dest.description}
                  </p>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Since 41 Tours & Travels! I would like a custom quote for ${dest.name}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 hover:text-gold-700"
                  >
                    Request Quote on WhatsApp
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
