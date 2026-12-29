import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumbs?: Array<{ label: string; href?: string }>;
}

export function PageHeader({ eyebrow, title, subtitle, breadcrumbs }: PageHeaderProps) {
  return (
    <section className="relative bg-navy-950 text-white overflow-hidden">
      <div
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full opacity-20 blur-3xl"
        style={{
          background: "radial-gradient(circle, #e5b43b 0%, rgba(229,180,59,0) 70%)",
        }}
        aria-hidden="true"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14 sm:py-20 relative">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-white/65">
            <Link href="/" className="hover:text-gold-300 transition-colors">
              Home
            </Link>
            {breadcrumbs.map((crumb) => (
              <span key={crumb.label} className="inline-flex items-center gap-1.5">
                <ChevronRight className="w-3.5 h-3.5 text-white/40" />
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-gold-300 transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-gold-300 font-medium">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">
          {eyebrow}
        </p>
        <h1 className="font-display text-[clamp(2.1rem,4.5vw,3.6rem)] font-bold leading-[1.1] mt-3 max-w-3xl">
          {title}
        </h1>
        <p className="text-base sm:text-lg text-white/80 leading-relaxed mt-4 max-w-2xl">
          {subtitle}
        </p>
      </div>
      <div className="gold-divider opacity-50" />
    </section>
  );
}
