export interface VisaService {
  slug: string;
  name: string;
  category: "Visit Visa" | "European & Schengen" | "Career & Work";
  image: string;
  imageAlt: string;
  summary: string;
  documents: string[];
  processingNote: string;
}

export interface TicketService {
  id: string;
  name: string;
  description: string;
  highlights: string[];
}

export interface DealSlot {
  id: string;
  title: string;
  route: string;
  status: "Confirm Live Availability" | "Editable Promo Slot";
  note: string;
}

export interface OtherService {
  id: string;
  name: string;
  tagline: string;
  description: string;
  examples: string[];
}

export const VISA_SERVICES: VisaService[] = [
  {
    slug: "uae-visit-visa",
    name: "UAE Visit Visa",
    category: "Visit Visa",
    image: "/images/destinations/dubai-uae.jpg",
    imageAlt: "Dubai skyline and Burj Khalifa glowing at twilight in the UAE",
    summary:
      "End-to-end documentation review and application submission guidance for short-stay tourist and family visit travel to Dubai, Abu Dhabi, and the UAE.",
    documents: [
      "Valid Passport (minimum 6 months validity recommended)",
      "Recent white-background passport-size photograph",
      "Confirmed or tentative travel plan / contact details",
      "Additional supporting documents if requested by UAE authorities",
    ],
    processingNote:
      "Visa issuance, duration, and processing timelines are determined solely by UAE immigration authorities.",
  },
  {
    slug: "oman-visit-visa",
    name: "Oman Visit Visa",
    category: "Visit Visa",
    image: "/images/destinations/dubai-uae.jpg",
    imageAlt: "Gulf skyline representing Oman visit visa assistance",
    summary:
      "Structured assistance with Oman visit visa documentation, form verification, and travel readiness for family visits and tourism.",
    documents: [
      "Valid Passport with sufficient remaining validity",
      "Passport-size digital photograph",
      "Onward/return travel intention and accommodation details",
      "Any sponsor or additional ID documents as applicable",
    ],
    processingNote:
      "Processing and approval outcomes are subject to Royal Oman Police eVisa authority decisions.",
  },
  {
    slug: "bahrain-visit-visa",
    name: "Bahrain Visit Visa",
    category: "Visit Visa",
    image: "/images/destinations/dubai-uae.jpg",
    imageAlt: "Modern Middle East skyline representing Bahrain visit visa assistance",
    summary:
      "Guided application support for Bahrain visit visas with careful document screening to minimize avoidable application errors.",
    documents: [
      "Passport bio-page clear scan (minimum validity required)",
      "Recent digital photograph",
      "Travel itinerary and accommodation/host contact details",
      "Supporting financial or employment proof if requested",
    ],
    processingNote:
      "All Bahrain visa approvals remain at the sole discretion of the Kingdom of Bahrain authorities.",
  },
  {
    slug: "schengen-visa",
    name: "Schengen Visa",
    category: "European & Schengen",
    image: "/images/destinations/schengen-europe.jpg",
    imageAlt: "Classic European riverside old town bridge illuminated at dusk",
    summary:
      "Comprehensive checklist preparation, cover-letter structuring, travel itinerary alignment, and submission guidance for Schengen tourist and business visits.",
    documents: [
      "Valid Passport with at least two blank pages",
      "Completed Schengen visa application form & photos",
      "Travel medical insurance meeting Schengen coverage criteria",
      "Financial statements, employment/leave proof & accommodation plan",
    ],
    processingNote:
      "Approval, validity, and entry permissions are decided exclusively by the respective embassy or consulate.",
  },
  {
    slug: "germany-visa-assistance",
    name: "Germany Visa Assistance",
    category: "European & Schengen",
    image: "/images/destinations/germany-career.jpg",
    imageAlt: "Frankfurt am Main modern skyline and river bridge at twilight in Germany",
    summary:
      "Dedicated documentation support for Germany short-stay, family visit, study, Ausbildung, and employment-related visa file preparation.",
    documents: [
      "Valid Passport & biometric-specification photographs",
      "Visa-category-specific application form & motivation letter",
      "Educational, language, or invitation records (as applicable)",
      "Proof of financial means / blocked account or sponsor docs when required",
    ],
    processingNote:
      "Decisions and wait times depend strictly on the German Embassy/Consulate and applicable immigration law.",
  },
  {
    slug: "vfs-appointment-booking",
    name: "VFS Appointment Booking Assistance",
    category: "European & Schengen",
    image: "/images/destinations/schengen-europe.jpg",
    imageAlt: "European cityscape representing VFS visa appointment assistance",
    summary:
      "Practical assistance preparing profiles, monitoring official appointment slot releases, and organizing biometric submission packets for VFS centres.",
    documents: [
      "Passport details matching the intended visa application",
      "Completed visa reference / application number",
      "Preferred VFS submission centre and travel timeframe",
      "Contact email & mobile number for official appointment alerts",
    ],
    processingNote:
      "Slot availability is controlled exclusively by official visa centres and embassies; we cannot guarantee specific dates.",
  },
  {
    slug: "opportunity-visa-card-guidance",
    name: "Opportunity Visa Card Guidance",
    category: "Career & Work",
    image: "/images/destinations/germany-career.jpg",
    imageAlt: "Frankfurt cityscape representing Germany Opportunity Card Chancenkarte guidance",
    summary:
      "Step-by-step orientation on Germany Opportunity Card (Chancenkarte) eligibility assessment, document compilation, language certificates, and filing workflow.",
    documents: [
      "Recognized degree or vocational qualification certificates",
      "Language proficiency certificates (German / English as required)",
      "Updated CV, work experience letters & passport",
      "Proof of livelihood / financial readiness per official rules",
    ],
    processingNote:
      "Points eligibility, qualification recognition, and visa grants are strictly governed by German immigration authorities.",
  },
  {
    slug: "work-visa-assistance",
    name: "Work Visa Assistance",
    category: "Career & Work",
    image: "/images/destinations/germany-career.jpg",
    imageAlt: "European business skyline representing overseas work visa assistance",
    summary:
      "Structured documentation guidance and application checklist preparation for candidates pursuing verified international employment visa pathways.",
    documents: [
      "Valid Passport & academic/trade qualification certificates",
      "Signed employer contract or approval letter (where required)",
      "Work experience letters & updated CV",
      "Medical, PCC, or embassy-specific supporting records",
    ],
    processingNote:
      "Employment offers, work permits, and visa approvals are never guaranteed and depend on eligibility and authorities.",
  },
];

export const TICKET_SERVICES: TicketService[] = [
  {
    id: "domestic-flights",
    name: "Domestic Flight Tickets",
    description:
      "Competitive fare comparisons and rapid booking assistance across major Indian routes departing Cochin, Calicut, Trivandrum, and nationwide hubs.",
    highlights: ["One-way, round-trip & multi-city", "Web check-in & seat support", "Instant WhatsApp fare quote"],
  },
  {
    id: "international-flights",
    name: "International Flight Tickets",
    description:
      "Global airfare planning for Gulf, Southeast Asia, Europe, Germany, and long-haul connections with transparent baggage and transit guidance.",
    highlights: ["GCC, Asia & Europe corridors", "Baggage & layover clarity", "Date-change assistance"],
  },
  {
    id: "charter-flights",
    name: "Special Charter Flights",
    description:
      "Enquiry desk for seasonal special charter flights and group air seat allocations when officially released by airlines or operators.",
    highlights: ["Seasonal departure tracking", "Group & family coordination", "Live availability verification"],
  },
  {
    id: "train-tickets",
    name: "Train Ticket Booking",
    description:
      "Convenient railway reservation assistance for individual, family, and group journeys across Kerala and all-India rail networks.",
    highlights: ["Route & class guidance", "Tatkal & return planning", "Confirmed e-ticket delivery"],
  },
  {
    id: "bus-tickets",
    name: "Bus Ticket Booking",
    description:
      "Reliable AC sleeper, semi-sleeper, and interstate coach bookings linking Irinjalakuda and Thrissur with major South Indian cities.",
    highlights: ["Boarding-point coordination", "Overnight & weekend routes", "Quick WhatsApp booking"],
  },
  {
    id: "hotel-booking",
    name: "Hotel Booking",
    description:
      "Verified domestic and international hotel stays suited to solo travelers, families, honeymooners, and corporate trips.",
    highlights: ["Budget to luxury categories", "Family & group room blocks", "Check-in & policy clarity"],
  },
];

/**
 * Editable promotional section for airline deals & flight updates.
 * Intentionally contains NO expired schedules or fabricated prices.
 */
export const EDITABLE_DEAL_SLOTS: DealSlot[] = [
  {
    id: "deal-gulf",
    title: "GCC & Middle East Fare Alerts",
    route: "Kochi (COK) ↔ UAE / Oman / Bahrain / Saudi Sectors",
    status: "Confirm Live Availability",
    note: "Editable promotional slot — update with current airline promo fares and valid travel dates before publishing.",
  },
  {
    id: "deal-sea",
    title: "Southeast Asia Holiday Sectors",
    route: "Kochi (COK) ↔ Kuala Lumpur / Bangkok / Phuket",
    status: "Editable Promo Slot",
    note: "Contact our desk for live airfares aligned with upcoming Malaysia & Thailand tour departures.",
  },
  {
    id: "deal-europe",
    title: "Europe & Germany Student / Work Connections",
    route: "Kochi (COK) ↔ Frankfurt / Munich / Major Schengen Hubs",
    status: "Confirm Live Availability",
    note: "Ask about extra student or migrant baggage options offered directly by participating carriers.",
  },
];

export const OTHER_SERVICES: OtherService[] = [
  {
    id: "e-seva",
    name: "E-Seva Services",
    tagline: "Fast, accurate digital citizen assistance in Irinjalakuda.",
    description:
      "Walk into our LF Square Building office for reliable day-to-day e-Seva assistance, document scanning, online form filing, and print support.",
    examples: [
      "Passport & document-related online forms",
      "PAN, utility bills & digital certificate assistance",
      "Scanning, resizing & compliant document uploads",
    ],
  },
  {
    id: "govt-applications",
    name: "Online Government Applications",
    tagline: "Guided submission for central & state online portals.",
    description:
      "Careful data entry and verification help for public online applications so applicants avoid typographical rejections and missed deadlines.",
    examples: [
      "PSC / exam / scholarship portal assistance",
      "Birth, income, nativity & basic certificate applications",
      "Vehicle / insurance / renewal portal support",
    ],
  },
  {
    id: "mini-atm",
    name: "Mini ATM Services",
    tagline: "Convenient neighborhood cash & banking utility access.",
    description:
      "Quick, secure Mini ATM and assisted banking transactions right at Tana, Irinjalakuda for residents and travelers.",
    examples: [
      "Assisted cash withdrawal support",
      "Balance enquiry services",
      "Everyday banking convenience",
    ],
  },
  {
    id: "money-transfer",
    name: "Money Transfer Services",
    tagline: "Safe and prompt remittance assistance.",
    description:
      "Reliable domestic money transfer services with transparent receipts and helpful front-desk guidance for families and working professionals.",
    examples: [
      "Assisted domestic bank transfers",
      "Clear transaction confirmation slips",
      "Friendly local desk support",
    ],
  },
];
