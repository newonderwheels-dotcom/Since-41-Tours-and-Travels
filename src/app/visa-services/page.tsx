import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldAlert,
  CheckCircle2,
  MessageCircle,
  FileText,
  Globe2,
  ArrowRight,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { VISA_SERVICES, GULF_VISITING_VISA_NOTE } from "@/data/services";
import { buildWhatsAppUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "Visiting Visa & Immigration Services",
  description:
    "Visiting visa services for UAE / Dubai, Oman, Bahrain & other Gulf countries, plus Schengen visa, Germany visa, VFS appointment booking, Opportunity Card & work visa guidance.",
};

const GROUPS = [
  {
    key: "Visiting Visa" as const,
    heading: "Visiting Visa Services — UAE / Dubai & Gulf",
    subheading:
      "Primary visiting visa documentation and filing assistance for tourist and family visits.",
  },
  {
    key: "European & Schengen" as const,
    heading: "European, Schengen & Germany Visa Assistance",
    subheading:
      "Checklist review, itinerary structuring, and VFS appointment readiness support.",
  },
  {
    key: "Career & Work" as const,
    heading: "Germany Opportunity Card & Work Visa Guidance",
    subheading:
      "Eligibility orientation and document preparation for qualified overseas pathways.",
  },
];

export default function VisaServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Visiting Visas & Global Mobility"
        title="Visiting Visa & Immigration Services"
        subtitle="Dedicated visiting visa support for UAE / Dubai, Oman, Bahrain & applicable Gulf countries, alongside Schengen, Germany, VFS appointment, and Opportunity Card guidance."
        breadcrumbs={[{ label: "Visiting Visa Services" }]}
      />

      <section className="py-12 sm:py-16 bg-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-12">
          <div className="rounded-2xl bg-navy-950 text-white border border-gold-400/30 px-5 py-4 flex items-start gap-3 text-sm">
            <ShieldAlert className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
            <p className="text-white/85 leading-relaxed">
              <strong className="text-gold-300">Important Notice:</strong> Since 41 Tours &amp;
              Travels provides documentation review, guidance, and application assistance only. We{" "}
              <span className="underline decoration-gold-400/60">do not guarantee</span> visa
              approvals, specific VFS appointment dates, or government processing outcomes. All
              decisions rest solely with the relevant embassies and immigration authorities.
            </p>
          </div>

          {GROUPS.map((group) => {
            const items = VISA_SERVICES.filter((visa) => visa.category === group.key);
            return (
              <div key={group.key} className="space-y-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-700">
                      {group.key}
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900 mt-1">
                      {group.heading}
                    </h2>
                    <p className="text-sm text-muted mt-1 max-w-2xl">{group.subheading}</p>
                  </div>

                  {group.key === "Career & Work" && (
                    <Link
                      href="/germany-opportunities"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-gold-700 shrink-0"
                    >
                      Explore Germany Programmes
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                  {items.map((visa) => (
                    <article
                      key={visa.slug}
                      id={visa.slug}
                      className="overflow-hidden rounded-3xl bg-white border border-navy-900/10 shadow-sm flex flex-col"
                    >
                      <div className="relative h-48 w-full overflow-hidden bg-navy-900">
                        <Image
                          src={visa.image}
                          alt={visa.imageAlt}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/25 to-transparent" />
                        <span className="absolute top-4 left-4 rounded-full bg-gold-500 text-navy-950 text-[11px] font-bold uppercase tracking-wider px-3 py-1">
                          {visa.category}
                        </span>
                        <h3 className="absolute bottom-4 left-5 right-5 font-display text-2xl font-bold text-white leading-tight">
                          {visa.name}
                        </h3>
                      </div>

                      <div className="p-6 flex-1 flex flex-col space-y-4">
                        <p className="text-sm text-muted leading-relaxed">{visa.summary}</p>

                        <div className="rounded-2xl bg-cream/80 border border-navy-900/6 p-4 space-y-2.5">
                          <p className="text-xs font-bold uppercase tracking-wider text-navy-900 inline-flex items-center gap-1.5">
                            <FileText className="w-3.5 h-3.5 text-gold-600" />
                            General Required Documents
                          </p>
                          <ul className="space-y-1.5 text-xs text-ink/85">
                            {visa.documents.map((doc) => (
                              <li key={doc} className="flex items-start gap-2">
                                <CheckCircle2 className="w-3.5 h-3.5 text-gold-600 shrink-0 mt-0.5" />
                                <span>{doc}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <p className="text-[11px] text-muted italic mt-auto">
                          {visa.processingNote}
                        </p>

                        <a
                          href={buildWhatsAppUrl(
                            `Hello Since 41 Tours & Travels! I would like assistance and the updated document checklist for: ${visa.name}.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold px-5 py-3 transition-colors"
                        >
                          <MessageCircle className="w-4 h-4 text-gold-400" />
                          Enquire on WhatsApp ({visa.name})
                        </a>
                      </div>
                    </article>
                  ))}

                  {group.key === "Visiting Visa" && (
                    <article className="overflow-hidden rounded-3xl bg-navy-900 text-white border border-gold-400/25 shadow-sm flex flex-col justify-between p-7">
                      <div className="space-y-4">
                        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-500/15 text-gold-400 border border-gold-400/30">
                          <Globe2 className="w-6 h-6" />
                        </div>
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-400">
                          Enquiry Desk · Gulf Countries
                        </p>
                        <h3 className="font-display text-2xl font-bold">
                          Other Gulf Country Visiting Visas
                        </h3>
                        <p className="text-sm text-white/80 leading-relaxed">
                          {GULF_VISITING_VISA_NOTE}
                        </p>
                        <p className="text-xs text-white/60 leading-relaxed border-t border-white/10 pt-3">
                          Availability, documentation checklists, and official fees vary by
                          destination country and are confirmed live on enquiry — no unverified
                          packages or prices are listed here.
                        </p>
                      </div>

                      <a
                        href={buildWhatsAppUrl(
                          "Hello Since 41 Tours & Travels! I would like to enquire about visiting visa availability for a Gulf country."
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 hover:bg-gold-400 text-navy-950 text-sm font-semibold px-5 py-3 transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Ask About Gulf Visiting Visas
                      </a>
                    </article>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
