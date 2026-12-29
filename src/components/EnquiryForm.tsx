"use client";

import { useState, type FormEvent } from "react";
import { MessageCircle, Mail, CheckCircle2 } from "lucide-react";
import { SITE, buildWhatsAppUrl } from "@/data/site";

interface EnquiryFormProps {
  subjectTitle: string;
  submitLabel?: string;
  compact?: boolean;
}

export function EnquiryForm({
  subjectTitle,
  submitLabel = "Send Enquiry on WhatsApp",
  compact = false,
}: EnquiryFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [travelers, setTravelers] = useState("2");
  const [preferredDate, setPreferredDate] = useState("");
  const [notes, setNotes] = useState("");
  const [sent, setSent] = useState(false);

  const composeMessage = () => {
    const lines = [
      `Hello Since 41 Tours & Travels,`,
      `I would like to enquire about: ${subjectTitle}`,
      name.trim() ? `Name: ${name.trim()}` : null,
      phone.trim() ? `Phone: ${phone.trim()}` : null,
      travelers.trim() ? `Travellers / Applicants: ${travelers.trim()}` : null,
      preferredDate.trim() ? `Preferred Date / Departure: ${preferredDate.trim()}` : null,
      notes.trim() ? `Notes: ${notes.trim()}` : null,
    ].filter(Boolean);
    return lines.join("\n");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const url = buildWhatsAppUrl(composeMessage());
    setSent(true);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const mailtoUrl = `mailto:${SITE.email}?subject=${encodeURIComponent(
    `Enquiry: ${subjectTitle}`
  )}&body=${encodeURIComponent(composeMessage())}`;

  return (
    <form
      onSubmit={handleSubmit}
      className={`rounded-3xl bg-white border border-navy-900/10 shadow-[0_18px_45px_-22px_rgba(6,19,38,0.18)] ${
        compact ? "p-5 sm:p-6" : "p-6 sm:p-8"
      } space-y-4`}
    >
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-700">
          Direct WhatsApp Desk
        </p>
        <h3 className="font-display text-xl sm:text-2xl font-bold text-navy-900 mt-1">
          Enquire About {subjectTitle}
        </h3>
        <p className="text-sm text-muted mt-1">
          Submitting opens WhatsApp directly with your pre-filled enquiry for{" "}
          <span className="font-medium text-navy-900">{SITE.helpline}</span>.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label htmlFor={`name-${subjectTitle}`} className="block text-xs font-semibold text-navy-900 mb-1.5">
            Full Name *
          </label>
          <input
            id={`name-${subjectTitle}`}
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full rounded-xl border border-navy-900/15 bg-cream/70 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-gold-600 focus:outline-none focus:ring-2 focus:ring-gold-500/20"
          />
        </div>
        <div>
          <label htmlFor={`phone-${subjectTitle}`} className="block text-xs font-semibold text-navy-900 mb-1.5">
            Phone / WhatsApp Number *
          </label>
          <input
            id={`phone-${subjectTitle}`}
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g. 9876543210"
            className="w-full rounded-xl border border-navy-900/15 bg-cream/70 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-gold-600 focus:outline-none focus:ring-2 focus:ring-gold-500/20"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label htmlFor={`count-${subjectTitle}`} className="block text-xs font-semibold text-navy-900 mb-1.5">
            Travellers / Applicants
          </label>
          <input
            id={`count-${subjectTitle}`}
            type="number"
            min={1}
            max={50}
            value={travelers}
            onChange={(e) => setTravelers(e.target.value)}
            className="w-full rounded-xl border border-navy-900/15 bg-cream/70 px-3.5 py-2.5 text-sm text-ink focus:border-gold-600 focus:outline-none focus:ring-2 focus:ring-gold-500/20"
          />
        </div>
        <div>
          <label htmlFor={`date-${subjectTitle}`} className="block text-xs font-semibold text-navy-900 mb-1.5">
            Preferred Date / Month
          </label>
          <input
            id={`date-${subjectTitle}`}
            type="text"
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            placeholder="e.g. October 22"
            className="w-full rounded-xl border border-navy-900/15 bg-cream/70 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-gold-600 focus:outline-none focus:ring-2 focus:ring-gold-500/20"
          />
        </div>
      </div>

      <div>
        <label htmlFor={`notes-${subjectTitle}`} className="block text-xs font-semibold text-navy-900 mb-1.5">
          Message / Questions
        </label>
        <textarea
          id={`notes-${subjectTitle}`}
          rows={compact ? 2 : 3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Tell us your departure city, room preference, visa questions, or timing."
          className="w-full rounded-xl border border-navy-900/15 bg-cream/70 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-gold-600 focus:outline-none focus:ring-2 focus:ring-gold-500/20"
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
        <button
          type="submit"
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-navy-900 hover:bg-navy-800 text-white font-semibold text-sm px-5 py-3 transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-gold-400" />
          {submitLabel}
        </button>
        <a
          href={mailtoUrl}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-navy-900/15 hover:border-gold-600 text-navy-900 font-semibold text-sm px-5 py-3 transition-colors"
        >
          <Mail className="w-4 h-4 text-gold-700" />
          Email Desk
        </a>
      </div>

      {sent && (
        <p className="inline-flex items-center gap-2 text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3.5 py-2 w-full">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          WhatsApp opened with your enquiry details. If it didn&apos;t launch, call {SITE.helpline}.
        </p>
      )}
    </form>
  );
}
