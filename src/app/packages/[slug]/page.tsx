import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Calendar,
  Clock,
  Luggage,
  Plane,
  Hotel,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  ArrowLeft,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { EnquiryForm } from "@/components/EnquiryForm";
import { INTERNATIONAL_PACKAGES } from "@/data/packages";
import { buildWhatsAppUrl } from "@/data/site";

export async function generateStaticParams() {
  return INTERNATIONAL_PACKAGES.map((pkg) => ({ slug: pkg.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pkg = INTERNATIONAL_PACKAGES.find((item) => item.slug === slug);
  if (!pkg) return { title: "Package Not Found" };
  return {
    title: `${pkg.name} (${pkg.duration})`,
    description: `${pkg.name} from Since 41 Tours & Travels. Departure dates: ${pkg.departureDates.join(", ")}. Starting ${pkg.startingPrice} ${pkg.priceUnit}. Luggage: ${pkg.luggage}.`,
  };
}

export default async function PackageDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pkg = INTERNATIONAL_PACKAGES.find((item) => item.slug === slug);
  if (!pkg) {
    notFound();
  }

  const waHref = buildWhatsAppUrl(
    `Hello Since 41 Tours & Travels! I would like to book / confirm live availability for the ${pkg.name} (${pkg.duration}, departing ${pkg.departureDates.join(" / ")}, luggage ${pkg.luggage}, starting ${pkg.startingPrice} ${pkg.priceUnit}). Please share the confirmed inclusions, flight timings, hotel details, and day-wise itinerary.`
  );

  return (
    <>
      <PageHeader
        eyebrow={`${pkg.country} · Confirmed Instagram Departure`}
        title={pkg.name}
        subtitle={pkg.shortTagline}
        breadcrumbs={[
          { label: "Tour Packages", href: "/packages" },
          { label: pkg.name },
        ]}
      />

      <section className="py-12 sm:py-16 bg-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Left Content Column */}
          <div className="lg:col-span-7 space-y-7">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-navy-900/10 shadow-lg bg-navy-900">
              <Image
                src={pkg.image}
                alt={pkg.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>

            {/* Key Confirmed Facts Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              <div className="rounded-2xl bg-white border border-navy-900/10 p-4">
                <p className="text-[11px] text-muted uppercase tracking-wider">Starting Price</p>
                <p className="font-display text-2xl font-bold text-navy-900 mt-1">
                  {pkg.startingPrice}
                </p>
                <p className="text-[11px] text-gold-700 font-medium">{pkg.priceUnit}</p>
              </div>
              <div className="rounded-2xl bg-white border border-navy-900/10 p-4">
                <p className="text-[11px] text-muted uppercase tracking-wider inline-flex items-center gap-1">
                  <Clock className="w-3 h-3 text-gold-600" /> Duration
                </p>
                <p className="text-sm font-bold text-navy-900 mt-2">{pkg.duration}</p>
              </div>
              <div className="rounded-2xl bg-white border border-navy-900/10 p-4">
                <p className="text-[11px] text-muted uppercase tracking-wider inline-flex items-center gap-1">
                  <Luggage className="w-3 h-3 text-gold-600" /> Luggage
                </p>
                <p className="text-sm font-bold text-navy-900 mt-2">{pkg.luggage}</p>
              </div>
              <div className="rounded-2xl bg-white border border-navy-900/10 p-4">
                <p className="text-[11px] text-muted uppercase tracking-wider inline-flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-gold-600" /> Departures
                </p>
                <p className="text-xs font-bold text-navy-900 mt-2 leading-snug">
                  {pkg.departureDates.join(" / ")}
                </p>
              </div>
            </div>

            {/* Overview */}
            <div className="rounded-3xl bg-white border border-navy-900/10 p-6 sm:p-7 space-y-4">
              <h2 className="font-display text-2xl font-bold text-navy-900">
                Package Overview
              </h2>
              <p className="text-sm sm:text-base text-muted leading-relaxed">{pkg.overview}</p>
              <div className="pt-2 space-y-2">
                {pkg.highlightsConfirmed.map((line) => (
                  <p key={line} className="flex items-start gap-2.5 text-sm text-ink">
                    <CheckCircle2 className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
                    <span>{line}</span>
                  </p>
                ))}
              </div>
              <p className="text-xs text-muted border-t border-navy-900/8 pt-3">
                {pkg.sourceNote}
              </p>
            </div>

            {/* Editable Confirmation Placeholders (No fabricated inclusions/hotels!) */}
            <div className="rounded-3xl bg-white border border-dashed border-gold-600/60 p-6 sm:p-7 space-y-5">
              <div className="flex items-start gap-2.5">
                <AlertCircle className="w-5 h-5 text-gold-700 shrink-0 mt-0.5" />
                <div>
                  <h2 className="font-display text-2xl font-bold text-navy-900">
                    Inclusions, Flight &amp; Stay Details
                  </h2>
                  <p className="text-xs text-muted mt-1">
                    Editable confirmation section — we never fabricate missing hotel names, flight
                    numbers, or package inclusions. Confirm finalized sheet directly with our desk.
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-navy-900">
                  Available Inclusions (To Be Confirmed)
                </h3>
                <ul className="space-y-2 text-sm text-muted">
                  {pkg.inclusionsPlaceholder.map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-gold-500 mt-2 shrink-0" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-2xl bg-cream p-4">
                  <p className="text-xs font-bold text-navy-900 inline-flex items-center gap-1.5 mb-1.5">
                    <Plane className="w-4 h-4 text-gold-600" />
                    Flight Information
                  </p>
                  <p className="text-xs text-muted leading-relaxed">
                    {pkg.flightInfoPlaceholder}
                  </p>
                </div>
                <div className="rounded-2xl bg-cream p-4">
                  <p className="text-xs font-bold text-navy-900 inline-flex items-center gap-1.5 mb-1.5">
                    <Hotel className="w-4 h-4 text-gold-600" />
                    Accommodation Details
                  </p>
                  <p className="text-xs text-muted leading-relaxed">
                    {pkg.accommodationPlaceholder}
                  </p>
                </div>
              </div>
            </div>

            {/* Itinerary Placeholder */}
            <div className="rounded-3xl bg-white border border-navy-900/10 p-6 sm:p-7 space-y-4">
              <div>
                <h2 className="font-display text-2xl font-bold text-navy-900">
                  Itinerary Outline
                </h2>
                <p className="text-xs text-muted mt-1">
                  Editable placeholder itinerary — exact sightseeing schedule and meal plan are
                  issued upon booking confirmation.
                </p>
              </div>
              <ol className="space-y-3">
                {pkg.itineraryPlaceholder.map((step) => (
                  <li
                    key={step.day}
                    className="rounded-2xl bg-cream/80 border border-navy-900/6 px-4 py-3.5"
                  >
                    <p className="text-[11px] font-bold uppercase tracking-wider text-gold-700">
                      {step.day}
                    </p>
                    <p className="text-sm font-bold text-navy-900 mt-0.5">{step.title}</p>
                    <p className="text-xs text-muted mt-1">{step.notes}</p>
                  </li>
                ))}
              </ol>
            </div>

            <Link
              href="/packages"
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-gold-700"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to All Packages
            </Link>
          </div>

          {/* Right Sticky Booking & WhatsApp Column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28 space-y-5">
              <div className="rounded-3xl bg-navy-950 text-white p-6 space-y-4">
                <p className="text-xs uppercase tracking-[0.16em] text-gold-400 font-semibold">
                  Instant Booking Desk
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-4xl font-bold">{pkg.startingPrice}</span>
                  <span className="text-sm text-white/75">{pkg.priceUnit}</span>
                </div>
                <p className="text-xs text-white/75">
                  Confirmed dates listed: {pkg.departureDates.join(" / ")}. Contact us to check
                  real-time seat availability before planning travel.
                </p>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold text-sm px-5 py-3.5 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Book on WhatsApp ({pkg.name})
                </a>
              </div>

              <EnquiryForm
                subjectTitle={`${pkg.name} (${pkg.duration})`}
                submitLabel="Send Booking Enquiry"
                compact
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
