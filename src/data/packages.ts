export interface InternationalPackage {
  slug: string;
  name: string;
  country: string;
  shortTagline: string;
  image: string;
  imageAlt: string;
  duration: string;
  departureDates: string[];
  luggage: string;
  startingPrice: string;
  priceUnit: string;
  overview: string;
  highlightsConfirmed: string[];
  inclusionsPlaceholder: string[];
  flightInfoPlaceholder: string;
  accommodationPlaceholder: string;
  itineraryPlaceholder: Array<{
    day: string;
    title: string;
    notes: string;
  }>;
  sourceNote: string;
}

export interface DomesticDestination {
  slug: string;
  name: string;
  region: string;
  image: string;
  imageAlt: string;
  description: string;
  idealFor: string;
  statusNote: string;
}

/**
 * Confirmed international packages extracted from @since41travels Instagram posters.
 * Missing inclusions, hotel names, flight schedules, and day-wise itineraries are
 * intentionally left as editable confirmation placeholders — never fabricated.
 */
export const INTERNATIONAL_PACKAGES: InternationalPackage[] = [
  {
    slug: "malaysia-3n-4d",
    name: "Malaysia Package",
    country: "Malaysia",
    shortTagline: "Iconic skylines, vibrant culture & curated city escapes.",
    image: "/images/destinations/malaysia.jpg",
    imageAlt: "Petronas Twin Towers illuminated at twilight in Kuala Lumpur, Malaysia",
    duration: "3 Nights / 4 Days",
    departureDates: ["September 17", "October 22"],
    luggage: "20 KG + 7 KG",
    startingPrice: "₹48,900",
    priceUnit: "per adult",
    overview:
      "A short-haul international getaway featuring confirmed departure dates listed on the official Since 41 Tours & Travels Instagram announcement. Reach our Irinjalakuda desk on WhatsApp to verify live seat availability, exact itinerary, and accommodation options.",
    highlightsConfirmed: [
      "Confirmed Duration: 3 Nights / 4 Days",
      "Departure Dates Listed: September 17 / October 22",
      "Baggage Allowance Shown: 20 KG Check-in + 7 KG Cabin",
      "Starting Tariff Shown: ₹48,900 per adult",
    ],
    inclusionsPlaceholder: [
      "Exact flight, hotel, meal, and sightseeing inclusions to be confirmed by our team prior to booking.",
      "Visa fee applicability & travel insurance details available on enquiry.",
      "Custom add-ons (room upgrades, transfers, extra baggage) can be quoted on request.",
    ],
    flightInfoPlaceholder:
      "Departure airport, airline, and exact flight timings will be shared upon enquiry based on selected departure date.",
    accommodationPlaceholder:
      "Verified hotel category and property name will be confirmed in your official booking quotation.",
    itineraryPlaceholder: [
      {
        day: "Day 1",
        title: "Arrival & Hotel Check-in (Details to be confirmed)",
        notes: "Request the latest confirmed Day 1 schedule from our travel desk.",
      },
      {
        day: "Day 2",
        title: "Full-Day Sightseeing (Details to be confirmed)",
        notes: "Editable placeholder — confirmed attractions & meal plan shared on quotation.",
      },
      {
        day: "Day 3",
        title: "Excursion / Leisure Day (Details to be confirmed)",
        notes: "Editable placeholder — optional tours or shopping slots confirmed prior to departure.",
      },
      {
        day: "Day 4",
        title: "Check-out & Return Departure (Details to be confirmed)",
        notes: "Airport transfer timing and return flight details issued with final travel voucher.",
      },
    ],
    sourceNote:
      "Departure dates, duration, baggage allowance, and starting price reflect the official @since41travels Instagram poster.",
  },
  {
    slug: "thailand-4n-5d",
    name: "Thailand Package",
    country: "Thailand",
    shortTagline: "Turquoise coastlines, warm hospitality & unforgettable islands.",
    image: "/images/destinations/thailand.jpg",
    imageAlt: "Traditional longtail boat floating in turquoise waters by limestone cliffs in Thailand",
    duration: "4 Nights / 5 Days",
    departureDates: ["October 01", "November 27"],
    luggage: "20 KG + 7 KG",
    startingPrice: "₹59,900",
    priceUnit: "per adult",
    overview:
      "A 5-day Thailand holiday promoted on Since 41 Tours & Travels' official Instagram feed. Connect with our team to check live departure seats, confirm the exact city/island routing, and receive the finalized hotel & inclusion sheet.",
    highlightsConfirmed: [
      "Confirmed Duration: 4 Nights / 5 Days",
      "Departure Dates Listed: October 01 / November 27",
      "Baggage Allowance Shown: 20 KG Check-in + 7 KG Cabin",
      "Starting Tariff Shown: ₹59,900 per adult",
    ],
    inclusionsPlaceholder: [
      "Finalized flight, hotel, meal, and island-tour inclusions will be confirmed directly on WhatsApp.",
      "Entry rules / visa-on-arrival or e-visa guidance provided at the time of booking.",
      "Optional upgrades for families, honeymooners, and groups available on request.",
    ],
    flightInfoPlaceholder:
      "Airline carrier, sector, and flight timings are confirmed during live seat lock for October 01 or November 27.",
    accommodationPlaceholder:
      "Specific hotel properties and room sharing categories will be issued with the official package confirmation.",
    itineraryPlaceholder: [
      {
        day: "Day 1",
        title: "Arrival & Transfer (Details to be confirmed)",
        notes: "Editable placeholder — confirm exact arrival city & check-in schedule with Since 41.",
      },
      {
        day: "Day 2",
        title: "Guided Sightseeing (Details to be confirmed)",
        notes: "Editable placeholder — exact tour stops and meal inclusions provided in quote.",
      },
      {
        day: "Day 3",
        title: "Featured Excursion (Details to be confirmed)",
        notes: "Editable placeholder — island/activity routing verified before booking.",
      },
      {
        day: "Day 4",
        title: "City Exploration / Leisure (Details to be confirmed)",
        notes: "Editable placeholder — optional experiences shared on enquiry.",
      },
      {
        day: "Day 5",
        title: "Check-out & Return Flight (Details to be confirmed)",
        notes: "Return transfer and flight reporting schedule issued in final voucher.",
      },
    ],
    sourceNote:
      "Departure dates, duration, baggage allowance, and starting price reflect the official @since41travels Instagram poster.",
  },
  {
    slug: "lakshadweep-3n-4d",
    name: "Lakshadweep Package",
    country: "Lakshadweep, India",
    shortTagline: "Pristine coral lagoons, crystal waters & serene island horizons.",
    image: "/images/destinations/lakshadweep.jpg",
    imageAlt: "Crystal clear turquoise coral lagoon and white sandbar island in Lakshadweep",
    duration: "3 Nights / 4 Days",
    departureDates: ["November 28", "December 17"],
    luggage: "15 KG + 7 KG",
    startingPrice: "₹39,000",
    priceUnit: "per adult",
    overview:
      "Experience India's most breathtaking coral archipelago with our 3 Nights / 4 Days Lakshadweep departure announced on Instagram. Because island permits and limited seats apply, please confirm real-time availability and exact inclusions with our team.",
    highlightsConfirmed: [
      "Confirmed Duration: 3 Nights / 4 Days",
      "Departure Dates Listed: November 28 / December 17",
      "Baggage Allowance Shown: 15 KG Check-in + 7 KG Cabin",
      "Starting Tariff Shown: ₹39,000 per adult",
    ],
    inclusionsPlaceholder: [
      "Exact flight/boat transfers, permit handling, stay, and meal inclusions will be confirmed at enquiry.",
      "Water sports and island-hopping add-ons depend on weather and seasonal operations.",
      "Please carry valid government ID for mandatory Lakshadweep entry permits.",
    ],
    flightInfoPlaceholder:
      "Cochin–Agatti flight or vessel details and reporting times are shared upon booking confirmation.",
    accommodationPlaceholder:
      "Resort / beach cottage property names and room categories are confirmed in your written quotation.",
    itineraryPlaceholder: [
      {
        day: "Day 1",
        title: "Island Arrival & Orientation (Details to be confirmed)",
        notes: "Editable placeholder — confirm exact arrival transfer & lunch schedule.",
      },
      {
        day: "Day 2",
        title: "Lagoon & Island Excursion (Details to be confirmed)",
        notes: "Editable placeholder — exact island visits & activity plan issued on booking.",
      },
      {
        day: "Day 3",
        title: "Coastal Leisure / Optional Activities (Details to be confirmed)",
        notes: "Editable placeholder — snorkeling/kayaking or relaxation as per final package sheet.",
      },
      {
        day: "Day 4",
        title: "Check-out & Return Journey (Details to be confirmed)",
        notes: "Return transfer schedule confirmed 48 hours before departure.",
      },
    ],
    sourceNote:
      "Departure dates, duration, baggage allowance, and starting price reflect the official @since41travels Instagram poster.",
  },
];

/**
 * Additional domestic tourism categories (not confirmed Instagram package listings).
 * Businesses can add finalized pricing and itineraries as they are launched.
 */
export const DOMESTIC_DESTINATIONS: DomesticDestination[] = [
  {
    slug: "kerala-tours",
    name: "Kerala Tours",
    region: "South India",
    image: "/images/destinations/kerala.jpg",
    imageAlt: "Traditional wooden houseboat cruising calm Kerala backwaters at golden hour",
    description:
      "Customized backwater houseboats, misty Munnar hills, Wayanad retreats, and heritage coastal circuits across God's Own Country.",
    idealFor: "Families, Honeymooners & Weekend Trips",
    statusNote: "Custom quote on enquiry",
  },
  {
    slug: "kashmir-tours",
    name: "Kashmir Tours",
    region: "North India",
    image: "/images/destinations/kashmir.jpg",
    imageAlt: "Traditional shikara boat on mirror-like Dal Lake with snow-capped Himalayan mountains in Kashmir",
    description:
      "Scenic Srinagar stays, Gulmarg snow meadows, Pahalgam valleys, and serene Dal Lake shikara experiences tailored to your season.",
    idealFor: "Couples, Families & Group Departures",
    statusNote: "Custom quote on enquiry",
  },
  {
    slug: "himachal-pradesh",
    name: "Himachal Pradesh",
    region: "North India",
    image: "/images/destinations/himachal.jpg",
    imageAlt: "Snow-capped Himalayan peaks and pine valley landscape in Manali, Himachal Pradesh",
    description:
      "Mountain escapes across Shimla, Manali, Kullu, Kasol, and Dharamshala with private transfers and curated sightseeing.",
    idealFor: "Friends, Couples & Adventure Seekers",
    statusNote: "Custom quote on enquiry",
  },
  {
    slug: "rajasthan",
    name: "Rajasthan",
    region: "West India",
    image: "/images/destinations/rajasthan.jpg",
    imageAlt: "Warm sandstone royal palace facade at golden hour in Jaipur, Rajasthan",
    description:
      "Royal heritage circuits linking Jaipur, Udaipur, Jodhpur, and Jaisalmer desert experiences with comfortable hospitality.",
    idealFor: "Heritage Lovers & Family Tours",
    statusNote: "Custom quote on enquiry",
  },
  {
    slug: "goa",
    name: "Goa",
    region: "West India",
    image: "/images/destinations/goa.jpg",
    imageAlt: "Serene palm-lined golden beach coast at sunset in Goa",
    description:
      "North & South Goa beach holidays, sunset cruises, boutique stays, and group celebration itineraries tailored to your budget.",
    idealFor: "Friends, Couples & Corporate Groups",
    statusNote: "Custom quote on enquiry",
  },
  {
    slug: "tamil-nadu",
    name: "Tamil Nadu",
    region: "South India",
    image: "/images/destinations/tamil-nadu.jpg",
    imageAlt: "Historic colorful South Indian temple gopuram at sunrise in Tamil Nadu",
    description:
      "Ooty & Kodaikanal hill stations, Madurai–Rameswaram–Kanyakumari temple circuits, and relaxing coastal getaways.",
    idealFor: "Pilgrimage, Families & Hill Retreats",
    statusNote: "Custom quote on enquiry",
  },
  {
    slug: "karnataka",
    name: "Karnataka",
    region: "South India",
    image: "/images/destinations/karnataka.jpg",
    imageAlt: "Misty green coffee plantation hills in Coorg, Karnataka",
    description:
      "Coffee estate stays in Coorg & Chikmagalur, Mysore palace tours, Hampi heritage trails, and Gokarna coastal escapes.",
    idealFor: "Nature Lovers & Short Road Trips",
    statusNote: "Custom quote on enquiry",
  },
  {
    slug: "northeast-india",
    name: "Northeast India",
    region: "East India",
    image: "/images/destinations/northeast-india.jpg",
    imageAlt: "Tawang Monastery overlooking misty Himalayan mountains in Arunachal Pradesh, Northeast India",
    description:
      "Unexplored wonders across Meghalaya, Sikkim, Darjeeling, Assam, and Arunachal Pradesh planned with reliable local partners.",
    idealFor: "Explorers & Offbeat Holiday Planners",
    statusNote: "Custom quote on enquiry",
  },
  {
    slug: "custom-india-tours",
    name: "Other Customized Destinations",
    region: "Pan-India",
    image: "/images/destinations/lakshadweep.jpg",
    imageAlt: "Scenic tropical Indian island lagoon and coastline for bespoke holidays",
    description:
      "Planning Andaman, Varanasi, Leh-Ladakh, Golden Triangle, college IVs, or pilgrimage groups? We craft bespoke domestic tours end to end.",
    idealFor: "Custom Groups, Students & Corporates",
    statusNote: "Tailored itinerary on request",
  },
];
