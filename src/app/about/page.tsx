import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, ShieldCheck, Globe2, Headphones, MessageCircle } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { SITE, buildWhatsAppUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Since 41 Tours & Travels in Irinjalakuda, Kerala — your trusted partner for tour packages, UAE / Dubai & Gulf visiting visas, flight bookings, and Germany opportunity guidance.",
};

const PILLARS = [
  {
    icon: Compass,
    title: "Curated Holiday Planning",
    desc: "International group departures and tailored domestic India holidays designed with clear pricing and honest communication.",
  },
  {
    icon: ShieldCheck,
    title: "Visa & Documentation Care",
    desc: "Careful document screening and guidance across Gulf visit visas, Schengen visas, Germany visas, and VFS appointment readiness.",
  },
  {
    icon: Globe2,
    title: "Overseas Opportunities",
    desc: "Structured information and counselling on Germany Opportunity Card, Ausbildung, Au Pair, and sector pathways with transparent disclaimers.",
  },
  {
    icon: Headphones,
    title: "Customer-First Support",
    desc: `Accessible in person at Tana, Irinjalakuda and via our 24×7 WhatsApp helpline (${SITE.helpline}).`,
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Who We Are"
        title="About Since 41 Tours & Travels"
        subtitle="A modern travel, tourism, visiting visa assistance, and Germany overseas opportunity brand proudly rooted in Irinjalakuda, Kerala."
        breadcrumbs={[{ label: "About Us" }]}
      />

      <section className="py-14 sm:py-20 bg-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="relative aspect-[9/16] overflow-hidden rounded-3xl border border-navy-900/10 shadow-lg">
                <Image
                  src="/images/hero-poster.webp"
                  alt="Since 41 Tours & Travels storefront exterior in Irinjalakuda at twilight"
                  fill
                  sizes="(max-width: 1024px) 50vw, 21vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[9/16] overflow-hidden rounded-3xl border border-navy-900/10 shadow-lg mt-8">
                <Image
                  src="/images/office-reception.webp"
                  alt="Since 41 Tours & Travels interior reception desk in Irinjalakuda"
                  fill
                  sizes="(max-width: 1024px) 50vw, 21vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-700">
                LF Square Building · Tana, Irinjalakuda
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900 leading-tight">
                Tours, Visiting Visas, Flights &amp; Germany Opportunities — All Under One Roof.
              </h2>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                Since 41 Tours &amp; Travels serves families, students, working professionals, and
                global travellers across Irinjalakuda, Thrissur, and Kerala. Whether you are
                booking an upcoming Malaysia, Thailand, or Lakshadweep holiday, organizing a UAE /
                Dubai, Oman, Bahrain, or Schengen visiting visa file, reserving flights and trains,
                or exploring Germany Opportunity Card and career pathways — our desk brings clarity,
                warmth, and responsiveness to every step.
              </p>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                We believe trustworthy travel guidance starts with honest information. That is why
                we never exaggerate visa approvals, never fabricate missing package inclusions, and
                keep WhatsApp as a direct, always-accessible line to our team.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={buildWhatsAppUrl(
                    "Hello Since 41 Tours & Travels! I would like to connect with your Irinjalakuda team."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold text-sm px-6 py-3 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Connect on WhatsApp
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-navy-900 hover:bg-navy-800 text-white font-semibold text-sm px-6 py-3 transition-colors"
                >
                  Visit Our Office
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PILLARS.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="rounded-3xl bg-white border border-navy-900/10 p-6 space-y-3"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-navy-900 text-gold-400">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display text-xl font-bold text-navy-900">{title}</h3>
                <p className="text-sm text-muted leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
