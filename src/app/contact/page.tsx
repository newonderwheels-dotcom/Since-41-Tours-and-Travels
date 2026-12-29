import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, Instagram, MessageCircle, ExternalLink } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { EnquiryForm } from "@/components/EnquiryForm";
import { SITE, buildWhatsAppUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Since 41 Tours & Travels at LF Square Building, Near Chungath Jewellery, Tana, Irinjalakuda, Kerala – 680121. Call 8891108066 / 8086174526 or WhatsApp 24×7.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get in Touch"
        title="Contact Since 41 Tours & Travels"
        subtitle="Visit our office in Tana, Irinjalakuda or reach our 24×7 helpline on WhatsApp for tour packages, visiting visas, flight bookings, and Germany Opportunity Card counselling."
        breadcrumbs={[{ label: "Contact Us" }]}
      />

      <section className="py-12 sm:py-16 bg-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Contact Details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl bg-navy-950 text-white p-7 sm:p-8 space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-400">
                    Head Office
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1">
                    {SITE.name}
                  </h2>
                </div>

                <ul className="space-y-4 text-sm text-white/85">
                  <li className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                    <div className="space-y-0.5">
                      <p className="font-semibold text-white">{SITE.address.line1},</p>
                      <p>{SITE.address.line2},</p>
                      <p>{SITE.address.line3},</p>
                      <p>{SITE.address.line4}.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white space-x-2">
                        <a href={`tel:${SITE.primaryPhone}`} className="hover:text-gold-300">
                          {SITE.primaryPhone}
                        </a>
                        <span className="text-white/40">/</span>
                        <a href={`tel:${SITE.secondaryPhone}`} className="hover:text-gold-300">
                          {SITE.secondaryPhone}
                        </a>
                      </p>
                      <p className="text-xs text-white/65 mt-0.5">Direct Office &amp; Enquiries</p>
                    </div>
                  </li>
                  <li className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-gold-400 shrink-0" />
                    <span>
                      <strong className="text-gold-300">24×7 Helpline:</strong>{" "}
                      <a href={`tel:${SITE.helpline}`} className="hover:underline">
                        {SITE.helpline}
                      </a>
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-gold-400 shrink-0" />
                    <a
                      href={`mailto:${SITE.email}`}
                      className="hover:text-gold-300 break-all transition-colors"
                    >
                      {SITE.email}
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Instagram className="w-5 h-5 text-gold-400 shrink-0" />
                    <a
                      href={SITE.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-gold-300 transition-colors"
                    >
                      {SITE.instagramHandle}
                    </a>
                  </li>
                </ul>

                <div className="pt-2 flex flex-col gap-2.5">
                  <a
                    href={buildWhatsAppUrl(
                      "Hello Since 41 Tours & Travels! I am reaching out from your Contact page."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold text-sm px-5 py-3 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Chat on WhatsApp ({SITE.helpline})
                  </a>
                  <a
                    href={SITE.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-white/20 hover:bg-white/10 text-white font-semibold text-sm px-5 py-2.5 transition-colors"
                  >
                    Open in Google Maps
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Enquiry Form */}
            <div className="lg:col-span-7">
              <EnquiryForm
                subjectTitle="General Travel, Visa, Flight or Service Enquiry"
                submitLabel="Send Enquiry on WhatsApp"
              />
            </div>
          </div>

          {/* Full Width Google Maps */}
          <div className="overflow-hidden rounded-3xl border border-navy-900/10 bg-white shadow-sm">
            <iframe
              title="Since 41 Tours & Travels Google Maps Location — Tana, Irinjalakuda, Kerala"
              src={SITE.mapsEmbedUrl}
              className="w-full h-[380px] sm:h-[430px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
