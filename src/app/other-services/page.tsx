import type { Metadata } from "next";
import { Landmark, FileCheck2, CreditCard, ArrowLeftRight, CheckCircle2, MessageCircle } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { OTHER_SERVICES } from "@/data/services";
import { SITE, buildWhatsAppUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "E-Seva, Govt Applications, Mini ATM & Money Transfer",
  description:
    "Everyday citizen, government portal, Mini ATM, and money transfer services available at Since 41 Tours & Travels, LF Square Building, Tana, Irinjalakuda.",
};

const ICON_MAP = {
  "e-seva": FileCheck2,
  "govt-applications": Landmark,
  "mini-atm": CreditCard,
  "money-transfer": ArrowLeftRight,
} as const;

export default function OtherServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Citizen & Financial Desk"
        title="E-Seva & Essential Services"
        subtitle="Convenient, accurate, walk-in digital and utility assistance at our Tana, Irinjalakuda office — alongside our full travel and immigration desk."
        breadcrumbs={[{ label: "Other Services" }]}
      />

      <section className="py-12 sm:py-16 bg-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {OTHER_SERVICES.map((svc) => {
              const Icon = ICON_MAP[svc.id as keyof typeof ICON_MAP] ?? FileCheck2;
              return (
                <article
                  key={svc.id}
                  className="card-lift rounded-3xl bg-white border border-navy-900/10 p-7 flex flex-col"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-900 text-gold-400 mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900">
                    {svc.name}
                  </h2>
                  <p className="text-sm font-semibold text-gold-700 mt-1">{svc.tagline}</p>
                  <p className="text-sm text-muted mt-3 leading-relaxed">{svc.description}</p>
                  <ul className="mt-5 pt-4 border-t border-navy-900/8 space-y-2 text-sm text-ink/85 flex-1">
                    {svc.examples.map((ex) => (
                      <li key={ex} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
                        <span>{ex}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Since 41 Tours & Travels! I would like to enquire about: ${svc.name}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold px-5 py-3 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-gold-400" />
                    Ask About {svc.name}
                  </a>
                </article>
              );
            })}
          </div>

          <div className="rounded-3xl bg-navy-950 text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-400">
                Walk-In Assistance
              </p>
              <h3 className="font-display text-2xl font-bold mt-1">
                Visit Our Office in Irinjalakuda
              </h3>
              <p className="text-sm text-white/75 mt-1">{SITE.address.full}</p>
            </div>
            <a
              href={SITE.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold text-sm px-6 py-3 shrink-0 transition-colors"
            >
              Get Google Maps Directions
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
