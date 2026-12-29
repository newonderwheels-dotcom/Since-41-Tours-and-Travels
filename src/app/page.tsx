import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Luggage,
  Clock,
  ShieldCheck,
  Plane,
  Briefcase,
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  CheckCircle2,
  Compass,
  Award,
  Headphones,
  Globe2,
  Star,
} from "lucide-react";
import { HeroVideoSection } from "@/components/HeroVideoSection";
import { INTERNATIONAL_PACKAGES, DOMESTIC_DESTINATIONS } from "@/data/packages";
import { VISA_SERVICES, TICKET_SERVICES, GULF_VISITING_VISA_NOTE } from "@/data/services";
import { GERMANY_OPPORTUNITIES, GERMANY_DISCLAIMER } from "@/data/germany";
import { SITE, buildWhatsAppUrl } from "@/data/site";

const WHY_CHOOSE_ITEMS = [
  {
    icon: Compass,
    title: "All-in-One Travel Desk",
    text: "International holidays, domestic tours, flights, trains, buses, visiting visas, and Germany career pathways from one trusted office in Irinjalakuda.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Guidance",
    text: "Honest timelines, verified checklists, and realistic expectations — no hidden surprises or exaggerated approval promises.",
  },
  {
    icon: Globe2,
    title: "Overseas Career Support",
    text: "Dedicated Germany Opportunity Card, Ausbildung, Au Pair, and employment pathway counselling with clear documentation guidance.",
  },
  {
    icon: Headphones,
    title: "24×7 WhatsApp Helpline",
    text: `Reach our support desk directly on ${SITE.helpline} for urgent booking changes, departure clarifications, and travel assistance.`,
  },
];

const TESTIMONIALS_PLACEHOLDER = [
  {
    quote:
      "Replace with verified customer review from Google or Instagram — highlighting smooth booking and responsive WhatsApp support.",
    name: "Verified Traveller Name",
    trip: "International Holiday · Placeholder",
  },
  {
    quote:
      "Replace with verified client feedback on visa documentation guidance, flight coordination, and transparent communication.",
    name: "Verified Client Name",
    trip: "Visa Assistance · Placeholder",
  },
  {
    quote:
      "Replace with verified client review from families or professionals assisted at our LF Square Building office in Irinjalakuda.",
    name: "Verified Guest Name",
    trip: "Flight & Ticket Booking · Placeholder",
  },
];

export default function HomePage() {
  return (
    <>
      {/* 1. Primary Video Hero Section */}
      <HeroVideoSection />

      {/* 2. Quick Trust & Secondary Brand Statement Strip */}
      <section className="bg-white border-b border-navy-900/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-700">
              {SITE.shortName} · Irinjalakuda
            </p>
            <h2 className="font-display text-2xl sm:text-[1.75rem] font-bold text-navy-900 mt-1 leading-tight">
              Your Journey Begins With Since 41.
            </h2>
          </div>
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <Link
              href="/packages"
              className="rounded-2xl bg-cream px-4 py-3.5 hover:bg-navy-900 hover:text-white transition-colors group"
            >
              <Compass className="w-5 h-5 text-gold-600 mb-1.5" />
              <p className="text-xs font-bold">Tour Packages</p>
              <p className="text-[11px] text-muted group-hover:text-white/70">Intl &amp; India</p>
            </Link>
            <Link
              href="/visa-services"
              className="rounded-2xl bg-cream px-4 py-3.5 hover:bg-navy-900 hover:text-white transition-colors group"
            >
              <ShieldCheck className="w-5 h-5 text-gold-600 mb-1.5" />
              <p className="text-xs font-bold">Visiting Visas</p>
              <p className="text-[11px] text-muted group-hover:text-white/70">UAE / Dubai &amp; Gulf</p>
            </Link>
            <Link
              href="/germany-opportunities"
              className="rounded-2xl bg-cream px-4 py-3.5 hover:bg-navy-900 hover:text-white transition-colors group"
            >
              <Briefcase className="w-5 h-5 text-gold-600 mb-1.5" />
              <p className="text-xs font-bold">Germany Careers</p>
              <p className="text-[11px] text-muted group-hover:text-white/70">10 Pathways</p>
            </Link>
            <Link
              href="/ticket-booking"
              className="rounded-2xl bg-cream px-4 py-3.5 hover:bg-navy-900 hover:text-white transition-colors group"
            >
              <Plane className="w-5 h-5 text-gold-600 mb-1.5" />
              <p className="text-xs font-bold">Tickets &amp; Hotels</p>
              <p className="text-[11px] text-muted group-hover:text-white/70">Air · Rail · Bus</p>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Featured International Tour Packages (Confirmed from @since41travels) */}
      <section className="py-16 sm:py-22 bg-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-700">
                Featured Departures · Confirmed Instagram Listings
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900 mt-2">
                Popular Tour Packages
              </h2>
              <p className="text-sm sm:text-base text-muted mt-2 max-w-2xl">
                Official departure dates, durations, baggage allowances, and starting tariffs
                from <span className="font-semibold text-navy-900">{SITE.instagramHandle}</span>.
                Confirm live seat availability and finalized inclusions on WhatsApp.
              </p>
            </div>
            <Link
              href="/packages"
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-gold-700 transition-colors shrink-0"
            >
              View All Packages
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {INTERNATIONAL_PACKAGES.map((pkg) => (
              <article
                key={pkg.slug}
                className="card-lift group flex flex-col overflow-hidden rounded-3xl bg-white border border-navy-900/10"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-navy-900">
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
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-white/80">
                        Starting from
                      </p>
                      <p className="font-display text-2xl font-bold leading-none mt-0.5">
                        {pkg.startingPrice}
                        <span className="font-sans text-xs font-medium text-white/80 ml-1">
                          / adult
                        </span>
                      </p>
                    </div>
                    <span className="rounded-full bg-navy-950/70 backdrop-blur-sm border border-white/15 px-3 py-1 text-xs font-medium">
                      {pkg.duration}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-2xl font-bold text-navy-900">
                    {pkg.name}
                  </h3>
                  <p className="text-sm text-muted mt-1.5 leading-relaxed">
                    {pkg.shortTagline}
                  </p>

                  <dl className="mt-4 pt-4 border-t border-navy-900/8 space-y-2 text-xs text-ink">
                    <div className="flex items-center justify-between gap-2">
                      <dt className="inline-flex items-center gap-1.5 text-muted">
                        <Calendar className="w-3.5 h-3.5 text-gold-600" />
                        Departures
                      </dt>
                      <dd className="font-semibold text-navy-900 text-right">
                        {pkg.departureDates.join(" / ")}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="inline-flex items-center gap-1.5 text-muted">
                        <Luggage className="w-3.5 h-3.5 text-gold-600" />
                        Luggage
                      </dt>
                      <dd className="font-semibold text-navy-900">{pkg.luggage}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="inline-flex items-center gap-1.5 text-muted">
                        <Clock className="w-3.5 h-3.5 text-gold-600" />
                        Duration
                      </dt>
                      <dd className="font-semibold text-navy-900">{pkg.duration}</dd>
                    </div>
                  </dl>

                  <div className="mt-6 pt-2 flex items-center gap-2.5 mt-auto">
                    <Link
                      href={`/packages/${pkg.slug}`}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-navy-900 hover:bg-navy-800 text-white text-xs font-semibold px-4 py-2.5 transition-colors"
                    >
                      View Details
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <a
                      href={buildWhatsAppUrl(
                        `Hello Since 41 Tours & Travels! I am interested in the ${pkg.name} (${pkg.duration}, departing ${pkg.departureDates.join(" / ")}, starting ${pkg.startingPrice} per adult). Please share live availability and complete details.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`WhatsApp enquiry for ${pkg.name}`}
                      className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-gold-500 hover:bg-gold-400 text-navy-950 transition-colors shrink-0"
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

      {/* 4. Featured International Destinations Strip */}
      <section className="py-16 sm:py-20 bg-navy-950 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">
                Global Horizons
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2">
                Featured International Destinations
              </h2>
            </div>
            <Link
              href="/visa-services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-gold-300 hover:text-gold-200 transition-colors"
            >
              Explore Visa &amp; Travel Desk
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {[
              {
                name: "UAE & Dubai",
                sub: "Visiting Visa & Holidays",
                img: "/images/destinations/dubai-uae.jpg",
                href: "/visa-services#uae-visit-visa",
              },
              {
                name: "Malaysia",
                sub: "3N / 4D · ₹48,900",
                img: "/images/destinations/malaysia.jpg",
                href: "/packages/malaysia-3n-4d",
              },
              {
                name: "Europe & Schengen",
                sub: "Visa & VFS Guidance",
                img: "/images/destinations/schengen-europe.jpg",
                href: "/visa-services",
              },
              {
                name: "Germany",
                sub: "Careers & Visa Card",
                img: "/images/destinations/germany-career.jpg",
                href: "/germany-opportunities",
              },
            ].map((dest) => (
              <Link
                key={dest.name}
                href={dest.href}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10"
              >
                <Image
                  src={dest.img}
                  alt={dest.name}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/25 to-transparent" />
                <div className="absolute bottom-3.5 left-4 right-4">
                  <p className="font-display text-lg sm:text-xl font-bold leading-tight">
                    {dest.name}
                  </p>
                  <p className="text-xs text-gold-300 mt-0.5">{dest.sub}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Germany Career & Opportunity Highlight */}
      <section className="py-16 sm:py-22 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-xl border border-navy-900/10">
              <Image
                src="/images/destinations/germany-career.jpg"
                alt="Frankfurt skyline at twilight representing Germany career and Opportunity Card pathways"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-300">
                  Dedicated Counselling Desk
                </p>
                <p className="font-display text-xl font-bold mt-0.5">
                  Explore Germany With Clarity
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-700">
              Overseas Careers &amp; Immigration Pathways
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900 leading-tight">
              Germany Career &amp; Opportunity Programmes
            </h2>
            <p className="text-sm sm:text-base text-muted leading-relaxed max-w-2xl">
              From the Germany Opportunity Visa Card (Chancenkarte) and Ausbildung to Au Pair
              and hospitality, warehouse, factory, and ITI technical pathways — get clear,
              honest documentation guidance tailored to your profile.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {GERMANY_OPPORTUNITIES.slice(0, 6).map((item) => (
                <Link
                  key={item.slug}
                  href={`/germany-opportunities/${item.slug}`}
                  className="flex items-center justify-between gap-2 rounded-xl border border-navy-900/10 bg-cream/70 hover:border-gold-600 hover:bg-white px-4 py-3 text-sm font-semibold text-navy-900 transition-colors"
                >
                  <span className="truncate">{item.title}</span>
                  <ArrowRight className="w-4 h-4 text-gold-600 shrink-0" />
                </Link>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/germany-opportunities"
                className="inline-flex items-center gap-2 rounded-full bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold px-6 py-3 transition-colors"
              >
                Explore All 10 Pathways
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={buildWhatsAppUrl(
                  "Hello Since 41 Tours & Travels! I would like counselling regarding Germany Career & Opportunity Card pathways."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-navy-900/20 hover:border-gold-600 text-navy-900 text-sm font-semibold px-6 py-3 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-gold-700" />
                Book Counselling on WhatsApp
              </a>
            </div>

            <p className="text-[11px] text-muted leading-relaxed border-l-2 border-gold-500 pl-3 pt-0.5">
              {GERMANY_DISCLAIMER}
            </p>
          </div>
        </div>
      </section>

      {/* 6. Visa & Immigration Preview + Ticket Booking Split */}
      <section className="py-16 sm:py-22 bg-cream border-t border-navy-900/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Visa Card */}
            <div className="lg:col-span-7 rounded-3xl bg-white border border-navy-900/10 p-6 sm:p-8 flex flex-col">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-700">
                Documentation &amp; Filing Desk
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900 mt-1.5">
                Visiting Visa &amp; Immigration Services
              </h2>
              <p className="text-sm text-muted mt-2 max-w-xl">
                Dedicated visiting visa assistance for UAE / Dubai, Oman, Bahrain, and other
                applicable Gulf countries, alongside Schengen, Germany, VFS appointment, and
                Opportunity Card guidance.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {VISA_SERVICES.map((visa) => (
                  <Link
                    key={visa.slug}
                    href={`/visa-services#${visa.slug}`}
                    className="flex items-start gap-2.5 rounded-2xl bg-cream/80 hover:bg-white hover:border-gold-500/60 px-4 py-3 border border-navy-900/6 transition-colors"
                  >
                    <CheckCircle2 className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-navy-900 leading-snug">
                        {visa.name}
                      </p>
                      <p className="text-[11px] text-muted">{visa.category}</p>
                    </div>
                  </Link>
                ))}
              </div>

              <div className="mt-6 pt-2 flex flex-wrap gap-3 mt-auto">
                <Link
                  href="/visa-services"
                  className="inline-flex items-center gap-2 rounded-full bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold px-6 py-3 transition-colors"
                >
                  View Document Checklists
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Ticket Booking Card */}
            <div className="lg:col-span-5 rounded-3xl bg-navy-900 text-white p-6 sm:p-8 flex flex-col relative overflow-hidden">
              <div
                className="pointer-events-none absolute -bottom-20 -right-20 h-60 w-60 rounded-full opacity-20 blur-3xl"
                style={{
                  background: "radial-gradient(circle, #e5b43b 0%, transparent 70%)",
                }}
                aria-hidden="true"
              />
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">
                Air · Rail · Road · Stay
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1.5">
                Flight, Train &amp; Bus Booking
              </h2>
              <p className="text-sm text-white/75 mt-2">
                Rapid fare checks and live itinerary support across domestic and international
                routes.
              </p>

              <ul className="mt-6 space-y-2.5 text-sm text-white/90 relative">
                {TICKET_SERVICES.map((svc) => (
                  <li
                    key={svc.id}
                    className="flex items-center gap-3 rounded-xl bg-white/6 border border-white/10 px-4 py-2.5"
                  >
                    <Plane className="w-4 h-4 text-gold-400 shrink-0" />
                    <span className="font-medium">{svc.name}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-2 flex flex-wrap gap-3 mt-auto relative">
                <Link
                  href="/ticket-booking"
                  className="inline-flex items-center gap-2 rounded-full bg-gold-500 hover:bg-gold-400 text-navy-950 text-sm font-semibold px-6 py-3 transition-colors"
                >
                  Open Booking Desk
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Domestic Tour Packages Preview */}
      <section className="py-16 sm:py-22 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-700">
                Customizable India Holidays
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900 mt-2">
                Domestic Tour Categories
              </h2>
              <p className="text-sm text-muted mt-1.5 max-w-2xl">
                Additional curated Indian holiday categories available for custom family,
                honeymoon, and group quotes. Final packages &amp; prices are shared on enquiry.
              </p>
            </div>
            <Link
              href="/domestic-tours"
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-gold-700 transition-colors shrink-0"
            >
              View All 9 Regions
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DOMESTIC_DESTINATIONS.slice(0, 4).map((dest) => (
              <Link
                key={dest.slug}
                href="/domestic-tours"
                className="card-lift group overflow-hidden rounded-3xl border border-navy-900/10 bg-cream"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={dest.image}
                    alt={dest.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-700">
                    {dest.region}
                  </p>
                  <h3 className="font-display text-xl font-bold text-navy-900 mt-1">
                    {dest.name}
                  </h3>
                  <p className="text-xs text-muted mt-1.5 line-clamp-2">{dest.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Why Choose Since 41 + Visiting Visa Banner */}
      <section className="py-16 sm:py-22 bg-navy-900 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">
              Trusted Local Guidance
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2">
              Why Choose Since 41 Tours &amp; Travels
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHY_CHOOSE_ITEMS.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 space-y-3"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gold-500/15 text-gold-400 border border-gold-400/25">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display text-xl font-bold">{title}</h3>
                <p className="text-sm text-white/75 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>

          {/* Visiting Visa Mini Banner */}
          <div className="mt-10 rounded-3xl border border-gold-400/25 bg-navy-950/70 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-400 inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                Core Service · Visiting Visa Desk
              </p>
              <h3 className="font-display text-2xl font-bold">
                UAE / Dubai &amp; Gulf Visiting Visa Assistance
              </h3>
              <p className="text-sm text-white/75 leading-relaxed">
                {GULF_VISITING_VISA_NOTE}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/visa-services"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold text-sm px-6 py-3 transition-colors"
              >
                Visiting Visa Details
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={buildWhatsAppUrl(
                  "Hello Since 41 Tours & Travels! I would like to enquire about UAE / Dubai or Gulf country visiting visa services."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 hover:bg-white/10 text-white font-semibold text-sm px-5 py-3 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-gold-400" />
                WhatsApp Desk
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Customer Testimonials (Clearly labeled editable slots — zero fabricated reviews) */}
      <section className="py-16 sm:py-20 bg-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-700 inline-flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5" />
                Client Stories
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900 mt-1.5">
                Customer Testimonials
              </h2>
              <p className="text-sm text-muted mt-1.5">
                Editable testimonial cards ready for verified Google &amp; Instagram guest reviews.
              </p>
            </div>
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-navy-900 hover:text-gold-700 inline-flex items-center gap-1.5"
            >
              See Updates on {SITE.instagramHandle}
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS_PLACEHOLDER.map((item) => (
              <div
                key={item.name}
                className="rounded-3xl bg-white border border-dashed border-navy-900/20 p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-gold-500 mb-4" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-gold-400 text-gold-500" />
                    ))}
                  </div>
                  <p className="text-sm text-ink/85 leading-relaxed italic">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-navy-900/8">
                  <p className="text-sm font-bold text-navy-900">{item.name}</p>
                  <p className="text-xs text-muted">{item.trip}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Contact & Irinjalakuda Location Band */}
      <section className="py-16 sm:py-22 bg-white border-t border-navy-900/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 rounded-3xl bg-navy-950 text-white p-7 sm:p-9 flex flex-col justify-between">
            <div className="space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">
                Visit or Reach Us 24×7
              </p>
              <h2 className="font-display text-3xl font-bold leading-tight">
                {SITE.name}
              </h2>

              <ul className="space-y-4 text-sm text-white/85 pt-2">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                  <span>
                    {SITE.address.line1}, {SITE.address.line2}, {SITE.address.line3},{" "}
                    {SITE.address.line4}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">
                      {SITE.primaryPhone} / {SITE.secondaryPhone}
                    </p>
                    <p className="text-xs text-gold-300 mt-0.5">
                      24×7 Helpline: {SITE.helpline}
                    </p>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-gold-400 shrink-0" />
                  <a
                    href={`mailto:${SITE.email}`}
                    className="hover:text-gold-300 transition-colors"
                  >
                    {SITE.email}
                  </a>
                </li>
              </ul>
            </div>

            <div className="pt-8 flex flex-col sm:flex-row gap-3">
              <a
                href={buildWhatsAppUrl(
                  "Hello Since 41 Tours & Travels! I would like to visit your Irinjalakuda office or speak with a travel advisor."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold text-sm px-5 py-3 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 hover:bg-white/10 text-white font-semibold text-sm px-5 py-3 transition-colors"
              >
                Contact Page
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 overflow-hidden rounded-3xl border border-navy-900/12 min-h-[320px] bg-cream shadow-sm">
            <iframe
              title="Since 41 Tours & Travels Location Map — LF Square Building, Tana, Irinjalakuda"
              src={SITE.mapsEmbedUrl}
              className="w-full h-full min-h-[320px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
