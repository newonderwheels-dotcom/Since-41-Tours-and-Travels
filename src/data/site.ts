export const SITE = {
  name: "Since 41 Tours & Travels",
  shortName: "Since 41",
  tagline: "Your Journey, Our Commitment.",
  secondaryTagline: "Explore the World. Discover Opportunities. Travel With Confidence.",
  url: "https://since41travels.com",
  instagram: "https://www.instagram.com/since41travels/",
  instagramHandle: "@since41travels",
  email: "since41travels@gmail.com",
  primaryPhone: "8891108066",
  secondaryPhone: "8086174526",
  helpline: "8891108066",
  whatsappNumber: "918891108066",
  address: {
    line1: "LF Square Building",
    line2: "Near Chungath Jewellery",
    line3: "Tana, Irinjalakuda",
    line4: "Kerala – 680121",
    full: "LF Square Building, Near Chungath Jewellery, Tana, Irinjalakuda, Kerala – 680121",
  },
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=LF%20Square%20Building%20Tana%20Irinjalakuda%20Kerala%20680121&t=&z=16&ie=UTF8&iwloc=&output=embed",
  mapsDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=LF+Square+Building+Near+Chungath+Jewellery+Tana+Irinjalakuda+Kerala+680121",
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE.whatsappNumber}?text=${encoded}`;
}
