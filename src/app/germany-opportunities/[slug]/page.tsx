import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ShieldAlert,
  CheckCircle2,
  MessageCircle,
  GraduationCap,
  Languages,
  Briefcase,
  UserCheck,
  Gift,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { EnquiryForm } from "@/components/EnquiryForm";
import { GERMANY_OPPORTUNITIES, GERMANY_DISCLAIMER } from "@/data/germany";
import { buildWhatsAppUrl } from "@/data/site";

export async function generateStaticParams() {
  return GERMANY_OPPORTUNITIES.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = GERMANY_OPPORTUNITIES.find((entry) => entry.slug === slug);
  if (!item) return { title: "Opportunity Not Found" };
  return {
    title: `${item.title} — Germany Opportunities`,
    description: `${item.shortSummary} Counselling & documentation guidance at Since 41 Tours & Travels, Irinjalakuda, Kerala.`,
  };
}

export default async function GermanyOpportunityDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = GERMANY_OPPORTUNITIES.find((entry) => entry.slug === slug);
  if (!item) {
    notFound();
  }

  const criteriaCards = [
    { icon: GraduationCap, label: "Qualifications", value: item.qualifications },
    { icon: Languages, label: "Language Requirements", value: item.languageRequirements },
    { icon: Briefcase, label: "Experience", value: item.experience },
    { icon: UserCheck, label: "Age Criteria", value: item.ageCriteria },
    { icon: Gift, label: "Benefits & Terms", value: item.benefits },
  ];

  const waHref = buildWhatsAppUrl(
    `Hello Since 41 Tours & Travels! I would like counselling and eligibility details for: ${item.title} (Germany Opportunities).`
  );

  return (
    <>
      <PageHeader
        eyebrow={`Germany Opportunities · ${item.group}`}
        title={item.title}
        subtitle={item.shortSummary}
        breadcrumbs={[
          { label: "Germany Opportunities", href: "/germany-opportunities" },
          { label: item.title },
        ]}
      />

      <section className="py-12 sm:py-16 bg-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-3xl bg-white border border-navy-900/10 p-6 sm:p-8 space-y-4">
              <h2 className="font-display text-2xl font-bold text-navy-900">
                Programme Overview
              </h2>
              <p className="text-sm sm:text-base text-muted leading-relaxed">{item.overview}</p>
            </div>

            <div className="rounded-3xl bg-white border border-navy-900/10 p-6 sm:p-8 space-y-4">
              <div>
                <h2 className="font-display text-2xl font-bold text-navy-900">
                  Eligibility &amp; Criteria Guide
                </h2>
                <p className="text-xs text-muted mt-1">
                  Specific criteria are only published where verified and otherwise confirmed
                  individually during counselling based on current official rules.
                </p>
              </div>
              <div className="space-y-3">
                {criteriaCards.map(({ icon: Icon, label, value }) => (
                  <div
                    key={label}
                    className="flex items-start gap-3 rounded-2xl bg-cream/80 border border-navy-900/6 p-4"
                  >
                    <Icon className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-navy-900">
                        {label}
                      </p>
                      <p className="text-sm text-muted mt-0.5 leading-relaxed">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-white border border-navy-900/10 p-6 sm:p-8 space-y-4">
              <h2 className="font-display text-2xl font-bold text-navy-900">
                Typical Documents to Prepare
              </h2>
              <ul className="space-y-2 text-sm text-ink/90">
                {item.keyDocuments.map((doc) => (
                  <li key={doc} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-navy-950 text-white border border-gold-400/30 p-5 flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
              <p className="text-xs text-white/85 leading-relaxed">{GERMANY_DISCLAIMER}</p>
            </div>

            <Link
              href="/germany-opportunities"
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-gold-700"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to All Germany Opportunities
            </Link>
          </div>

          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28 space-y-5">
              <div className="rounded-3xl bg-navy-950 text-white p-6 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-400">
                  Direct Counselling Desk
                </p>
                <p className="font-display text-2xl font-bold">{item.title}</p>
                <p className="text-xs text-white/75 leading-relaxed">
                  Share your qualification, language level, and experience with our Irinjalakuda
                  team on WhatsApp for clear next steps.
                </p>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold text-sm px-5 py-3 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Enquire on WhatsApp
                </a>
              </div>

              <EnquiryForm
                subjectTitle={item.title}
                submitLabel="Submit Counselling Enquiry"
                compact
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
