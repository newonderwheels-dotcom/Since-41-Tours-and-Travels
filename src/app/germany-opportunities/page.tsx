import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldAlert, Briefcase, MessageCircle } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { GERMANY_OPPORTUNITIES, GERMANY_DISCLAIMER } from "@/data/germany";
import { buildWhatsAppUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "Germany Career & Opportunities",
  description:
    "Explore Germany Opportunity Visa Card, Au Pair, Ausbildung, hospitality, warehouse, restaurant, waiter, housekeeping, factory, and mechanical/ITI pathway guidance at Since 41 Tours & Travels.",
};

const GROUPS = [
  "Visa & Study Pathways",
  "Hospitality & Service",
  "Industrial & Technical",
] as const;

export default function GermanyOpportunitiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Overseas Career Counselling"
        title="Germany Career & Opportunity Programmes"
        subtitle="Clear eligibility orientation and documentation support across Germany's Opportunity Card, Au Pair, Ausbildung, and skilled/sector-specific career pathways."
        breadcrumbs={[{ label: "Germany Opportunities" }]}
      />

      <section className="py-12 sm:py-16 bg-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-12">
          {/* Top Highlight Banner + Mandatory Disclaimer */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-5 relative aspect-[4/3] lg:aspect-auto min-h-[240px] rounded-3xl overflow-hidden border border-navy-900/10">
              <Image
                src="/images/destinations/germany-career.jpg"
                alt="Frankfurt skyline at twilight representing career opportunities in Germany"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-navy-950/15 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-300">
                  10 Dedicated Pathways
                </p>
                <p className="font-display text-2xl font-bold mt-1">
                  Transparent Documentation Guidance
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-3xl bg-navy-950 text-white p-6 sm:p-8 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 text-gold-400 text-xs font-semibold uppercase tracking-[0.16em]">
                  <ShieldAlert className="w-4 h-4" />
                  Important Legal Disclaimer
                </div>
                <p className="text-sm sm:text-base text-white/85 leading-relaxed">
                  {GERMANY_DISCLAIMER}
                </p>
                <p className="text-xs text-white/65 leading-relaxed">
                  Qualifications, language levels, experience, age rules, and contract benefits are
                  displayed only where verified or confirmed individually during your counselling
                  session.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl(
                    "Hello Since 41 Tours & Travels! I would like to book a counselling session for Germany career opportunities."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold text-sm px-6 py-3 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Book Germany Counselling
                </a>
              </div>
            </div>
          </div>

          {/* Opportunity Groups */}
          {GROUPS.map((group) => {
            const items = GERMANY_OPPORTUNITIES.filter((item) => item.group === group);
            return (
              <div key={group} className="space-y-5">
                <div className="flex items-center gap-2.5">
                  <Briefcase className="w-5 h-5 text-gold-600" />
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900">
                    {group}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {items.map((item) => (
                    <article
                      key={item.slug}
                      className="card-lift rounded-3xl bg-white border border-navy-900/10 p-6 flex flex-col"
                    >
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-700">
                        {item.group}
                      </span>
                      <h3 className="font-display text-xl font-bold text-navy-900 mt-1.5">
                        {item.title}
                      </h3>
                      <p className="text-sm text-muted mt-2 leading-relaxed flex-1">
                        {item.shortSummary}
                      </p>

                      <div className="mt-5 pt-4 border-t border-navy-900/8 flex items-center gap-2.5">
                        <Link
                          href={`/germany-opportunities/${item.slug}`}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-navy-900 hover:bg-navy-800 text-white text-xs font-semibold px-4 py-2.5 transition-colors"
                        >
                          View Details &amp; Enquire
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                        <a
                          href={buildWhatsAppUrl(
                            `Hello Since 41 Tours & Travels! I would like to enquire about: ${item.title} (Germany Opportunities).`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`WhatsApp enquiry for ${item.title}`}
                          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-gold-500 hover:bg-gold-400 text-navy-950 transition-colors shrink-0"
                        >
                          <MessageCircle className="w-4 h-4" />
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
