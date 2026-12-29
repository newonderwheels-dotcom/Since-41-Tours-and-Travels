import type { Metadata } from "next";
import { Plane, Train, Bus, Hotel, CheckCircle2, MessageCircle, Info } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { EnquiryForm } from "@/components/EnquiryForm";
import { TICKET_SERVICES, EDITABLE_DEAL_SLOTS } from "@/data/services";
import { buildWhatsAppUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "Flight, Train, Bus & Hotel Booking",
  description:
    "Book domestic & international flights, inquire about special charter flights, train tickets, bus tickets, and verified hotels with Since 41 Tours & Travels in Irinjalakuda.",
};

const ICON_MAP = {
  "domestic-flights": Plane,
  "international-flights": Plane,
  "charter-flights": Plane,
  "train-tickets": Train,
  "bus-tickets": Bus,
  "hotel-booking": Hotel,
} as const;

export default function TicketBookingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Air · Rail · Road · Stay"
        title="Flight, Train & Bus Booking"
        subtitle="Rapid ticket quotations, baggage clarity, and responsive travel support for domestic and international routes from Irinjalakuda's trusted booking desk."
        breadcrumbs={[{ label: "Ticket Booking" }]}
      />

      <section className="py-12 sm:py-16 bg-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TICKET_SERVICES.map((svc) => {
              const Icon = ICON_MAP[svc.id as keyof typeof ICON_MAP] ?? Plane;
              return (
                <article
                  key={svc.id}
                  className="card-lift rounded-3xl bg-white border border-navy-900/10 p-6 flex flex-col"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-navy-900 text-gold-400 mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-navy-900">{svc.name}</h2>
                  <p className="text-sm text-muted mt-2 leading-relaxed">{svc.description}</p>
                  <ul className="mt-4 pt-4 border-t border-navy-900/8 space-y-1.5 text-xs text-ink/85 flex-1">
                    {svc.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-gold-600 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Since 41 Tours & Travels! I would like a live fare quote for: ${svc.name}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-full bg-navy-900 hover:bg-navy-800 text-white text-xs font-semibold px-4 py-3 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-gold-400" />
                    Check Live Fare on WhatsApp
                  </a>
                </article>
              );
            })}
          </div>

          {/* Editable Promotional Airline Deal Section (no expired schedules shown!) */}
          <div className="rounded-3xl bg-navy-950 text-white p-6 sm:p-9 space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">
                  Editable Promotional Announcements
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1.5">
                  Airline Deals &amp; Flight Schedule Updates
                </h2>
              </div>
              <div className="inline-flex items-start gap-2 rounded-2xl bg-white/8 border border-white/15 px-4 py-2.5 text-xs text-white/80 max-w-sm">
                <Info className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <span>
                  We never display expired flight schedules as available. Always verify current
                  seat inventory &amp; fare rules on WhatsApp.
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {EDITABLE_DEAL_SLOTS.map((slot) => (
                <div
                  key={slot.id}
                  className="rounded-2xl border border-dashed border-gold-400/40 bg-white/5 p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <span className="inline-block rounded-full bg-gold-500/20 text-gold-300 border border-gold-400/30 text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1">
                      {slot.status}
                    </span>
                    <h3 className="font-display text-xl font-bold mt-3">{slot.title}</h3>
                    <p className="text-xs font-semibold text-gold-300 mt-1">{slot.route}</p>
                    <p className="text-xs text-white/70 mt-2 leading-relaxed">{slot.note}</p>
                  </div>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Since 41 Tours & Travels! Please share the latest available fares and schedule for ${slot.route}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold text-xs px-4 py-2.5 transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    Ask Live Schedule
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div className="max-w-3xl mx-auto">
            <EnquiryForm
              subjectTitle="Flight / Train / Bus / Hotel Booking"
              submitLabel="Request Ticket Quote on WhatsApp"
            />
          </div>
        </div>
      </section>
    </>
  );
}
