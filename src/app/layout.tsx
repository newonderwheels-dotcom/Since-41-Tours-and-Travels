import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { SITE } from "@/data/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-playfair",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#061326",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Since 41 Tours & Travels | Irinjalakuda, Kerala",
    template: "%s | Since 41 Tours & Travels",
  },
  description:
    "Premium international & domestic tour packages, UAE / Dubai and Gulf visiting visa services, Schengen & Germany visa assistance, Germany Opportunity Card & career programmes, and flight, train & bus booking in Irinjalakuda, Kerala.",
  keywords: [
    "Since 41 Tours and Travels",
    "Irinjalakuda travel agency",
    "Kerala tour packages",
    "Malaysia package Kerala",
    "Thailand package Kerala",
    "Lakshadweep package",
    "UAE Dubai visit visa Kerala",
    "Gulf visiting visa Irinjalakuda",
    "Visiting visa services Kerala",
    "Germany Opportunity Card Kerala",
    "Ausbildung Kerala",
    "Schengen visa Irinjalakuda",
    "Flight booking Irinjalakuda",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE.url,
    siteName: SITE.name,
    title: "Since 41 Tours & Travels — Your Journey, Our Commitment.",
    description:
      "Travel, Visa Assistance, Flight Bookings, Germany Opportunities & More – All Under One Roof in Irinjalakuda, Kerala.",
    images: [
      {
        url: "/images/hero-poster.jpg",
        width: 478,
        height: 850,
        alt: "Since 41 Tours & Travels storefront in Irinjalakuda, Kerala",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${playfair.variable}`}>
      <head>
        <link
          rel="preload"
          as="image"
          href="/images/hero-poster.webp"
          type="image/webp"
          fetchPriority="high"
        />
      </head>
      <body className="min-h-dvh flex flex-col bg-cream text-ink">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
