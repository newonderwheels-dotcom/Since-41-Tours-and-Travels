import type { Metadata } from "next";
import Image from "next/image";
import { ShieldAlert, CheckCircle2, MessageCircle, FileText } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { VISA_SERVICES } from "@/data/services";
import { buildWhatsAppUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "Visa & Immigration Services",
  description:
    "Professional documentation & application guidance for UAE, Oman, Bahrain visit visas, Schengen visa, Germany visa, VFS appointments, Opportunity Visa Card, and work visas.",
};

export default function VisaServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Global Mobility Desk"
        title="Visa & Immigration Services"
        subtitle="Thorough document verification, checklist preparation, and filing assistance for Gulf visit visas, Schengen & Germany pathways, and VFS appointments."
        breadcrumbs={[{ label: "Visa Services" }]}
      />

      <section className="py-12 sm:py-16 bg-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-8">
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {VISA_SERVICES.map((visa) => (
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
                  <h2 className="absolute bottom-4 left-5 right-5 font-display text-2xl font-bold text-white leading-tight">
                    {visa.name}
                  </h2>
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

                  <p className="text-[11px] text-muted italic mt-auto">{visa.processingNote}</p>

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
          </div>
        </div>
      </section>
    </>
  );
}
