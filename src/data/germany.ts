export interface GermanyOpportunity {
  slug: string;
  title: string;
  group: "Visa & Study Pathways" | "Hospitality & Service" | "Industrial & Technical";
  shortSummary: string;
  overview: string;
  qualifications: string;
  languageRequirements: string;
  experience: string;
  ageCriteria: string;
  benefits: string;
  keyDocuments: string[];
}

export const GERMANY_DISCLAIMER =
  "Important Disclaimer: Job placement, employer selection, visa issuance, Opportunity Card eligibility, and immigration decisions are not guaranteed. All applications are strictly subject to individual eligibility criteria, verified documentation, employer requirements, and approvals by the relevant German and Indian authorities.";

export const GERMANY_OPPORTUNITIES: GermanyOpportunity[] = [
  {
    slug: "germany-opportunity-visa-card",
    title: "Germany Opportunity Visa Card",
    group: "Visa & Study Pathways",
    shortSummary:
      "Guided profile assessment and documentation planning for Germany's Chancenkarte job-seeker pathway.",
    overview:
      "Germany's Opportunity Card (Chancenkarte) is designed for qualified third-country nationals who meet official recognition or points criteria to enter Germany and look for suitable employment. Our team helps organize your paperwork and clarify official requirements.",
    qualifications: "Recognized university degree or vocational training — confirm exact eligibility during counselling.",
    languageRequirements: "German or English proficiency certificate as required under official points rules (to be verified per profile).",
    experience: "Relevant professional experience may contribute to points assessment — confirm individually.",
    ageCriteria: "To be verified against current official German points criteria.",
    benefits: "Information on permitted stay duration and work rules is shared based on current official Embassy guidelines.",
    keyDocuments: ["Academic/vocational certificates", "Language certificate", "Updated German-format CV", "Passport & financial proof guidance"],
  },
  {
    slug: "au-pair-programme",
    title: "Au Pair Programme",
    group: "Visa & Study Pathways",
    shortSummary:
      "Structured information and visa-file guidance for cultural exchange placements with German host families.",
    overview:
      "The Au Pair pathway enables young adults to experience German culture and improve language skills while living with a host family. Since 41 assists with eligibility orientation and visa document preparation.",
    qualifications: "Basic secondary schooling / cultural exchange eligibility — confirmed during counselling.",
    languageRequirements: "Basic German language knowledge (confirm required official level prior to application).",
    experience: "Prior childcare or community experience is helpful — confirm host family expectations.",
    ageCriteria: "Subject to official German Au Pair visa age rules (confirm current guidelines with our desk).",
    benefits: "Cultural immersion, language practice, and host-family terms subject to official contract verification.",
    keyDocuments: ["Passport", "Motivation letter", "Language certificate", "Signed Au Pair agreement (when selected)"],
  },
  {
    slug: "ausbildung-programme",
    title: "Ausbildung Programme",
    group: "Visa & Study Pathways",
    shortSummary:
      "Dual vocational training pathway guidance combining practical German workplace experience with classroom study.",
    overview:
      "Ausbildung is Germany's structured dual vocational training system across sectors such as healthcare, hospitality, IT, logistics, and trades. We assist applicants in understanding documentation, recognition, and visa filing steps.",
    qualifications: "High school completion or equivalent recognized by the target employer / school — confirm per trade.",
    languageRequirements: "German language proficiency required by the training provider (exact CEFR level confirmed per programme).",
    experience: "Generally open to freshers or career entrants; trade-specific prerequisites confirmed individually.",
    ageCriteria: "Varies by employer and visa category — confirm during counselling.",
    benefits: "Stipend and training terms depend solely on the specific employer training contract.",
    keyDocuments: ["School certificates & transcripts", "German language certificate", "Europass/German CV", "Training contract (upon selection)"],
  },
  {
    slug: "warehouse-jobs",
    title: "Warehouse Jobs",
    group: "Industrial & Technical",
    shortSummary:
      "Enquiry and documentation readiness guidance for logistics and warehouse support roles in Germany.",
    overview:
      "Information and profile-preparation desk for candidates interested in logistics, packing, inventory, and warehouse operations in Germany when verified openings become available.",
    qualifications: "To be confirmed per verified employer requirement.",
    languageRequirements: "To be confirmed based on role and employer requirements.",
    experience: "Prior warehouse, logistics, or forklift experience may be preferred depending on role — confirm on enquiry.",
    ageCriteria: "Subject to employer and immigration eligibility criteria.",
    benefits: "Contract terms, working hours, and compensation are strictly as stated in verified employer offers.",
    keyDocuments: ["Passport", "Updated CV", "Relevant work experience proof", "Trade/forklift licenses if applicable"],
  },
  {
    slug: "restaurant-jobs",
    title: "Restaurant Jobs",
    group: "Hospitality & Service",
    shortSummary:
      "Guidance for kitchen support, culinary, and front-of-house restaurant career pathways in Germany.",
    overview:
      "Connect with our Irinjalakuda counselling desk to explore document readiness for verified restaurant and culinary roles across Germany.",
    qualifications: "Hospitality diploma or relevant trade background where required — confirm per role.",
    languageRequirements: "Language expectations vary by kitchen vs. guest-facing roles (confirm during counselling).",
    experience: "To be verified against specific employer specifications.",
    ageCriteria: "Subject to applicable visa and employer guidelines.",
    benefits: "All salary, accommodation, and leave terms are governed strictly by the final signed employment contract.",
    keyDocuments: ["Passport", "Updated CV", "Hospitality/culinary certificates", "Experience letters"],
  },
  {
    slug: "hospitality-jobs",
    title: "Hospitality Jobs",
    group: "Hospitality & Service",
    shortSummary:
      "Profile guidance for hotel operations, guest service, and tourism careers in Germany.",
    overview:
      "Support for hospitality graduates and experienced hotel professionals seeking clarity on German documentation, qualification recognition, and visa pathways.",
    qualifications: "Hotel management / hospitality qualifications or equivalent where required — confirm per listing.",
    languageRequirements: "German/English proficiency requirements confirmed according to the specific employer.",
    experience: "To be confirmed during profile review.",
    ageCriteria: "Subject to applicable immigration and employer criteria.",
    benefits: "Contract terms provided solely by hiring employers upon formal selection.",
    keyDocuments: ["Passport", "Hospitality qualification certificates", "Work experience records", "Language proof if available"],
  },
  {
    slug: "waiter-jobs",
    title: "Waiter Jobs",
    group: "Hospitality & Service",
    shortSummary:
      "Enquiry page for dining service and food-and-beverage attendant opportunities in Germany.",
    overview:
      "Guidance on preparing your CV, experience verification, and German visa file for dining service and restaurant waiter openings when available.",
    qualifications: "To be confirmed per verified employer requirement.",
    languageRequirements: "Guest-facing German communication level confirmed per employer.",
    experience: "F&B service experience typically reviewed individually — confirm on enquiry.",
    ageCriteria: "Subject to employer and visa guidelines.",
    benefits: "Terms and conditions depend strictly on the verified employment offer.",
    keyDocuments: ["Passport", "Updated CV", "Service experience letters", "Hospitality/language certificates if held"],
  },
  {
    slug: "housekeeping-jobs",
    title: "Housekeeping Jobs",
    group: "Hospitality & Service",
    shortSummary:
      "Information and documentation guidance for hotel and facility housekeeping roles in Germany.",
    overview:
      "Reach our desk to understand basic eligibility requirements, verified documentation, and realistic timelines for housekeeping pathways.",
    qualifications: "To be confirmed per specific employer criteria.",
    languageRequirements: "Confirmed based on workplace and visa requirements.",
    experience: "Prior hotel or facility housekeeping experience reviewed during counselling.",
    ageCriteria: "Subject to official visa and employer criteria.",
    benefits: "Working conditions and remuneration strictly per verified contract.",
    keyDocuments: ["Passport", "Updated CV", "Relevant work reference letters", "Identity documents"],
  },
  {
    slug: "factory-jobs",
    title: "Factory Jobs",
    group: "Industrial & Technical",
    shortSummary:
      "Counselling and document checklist support for production and manufacturing sector opportunities.",
    overview:
      "Profile review and documentation readiness for candidates exploring German manufacturing, assembly, and industrial production openings when available.",
    qualifications: "Relevant schooling, technical, or vocational credentials confirmed per role.",
    languageRequirements: "Language requirements verified individually against job & visa category.",
    experience: "To be confirmed per verified employer requirement.",
    ageCriteria: "Subject to employer and German immigration criteria.",
    benefits: "Verified strictly through official employer offer letters.",
    keyDocuments: ["Passport", "Educational/technical certificates", "Updated CV", "Experience letters"],
  },
  {
    slug: "mechanical-iti-opportunities",
    title: "Mechanical & ITI-related Opportunities",
    group: "Industrial & Technical",
    shortSummary:
      "Guidance for ITI diploma holders, technicians, and mechanical trade professionals targeting Germany.",
    overview:
      "Dedicated guidance for skilled mechanical, electrical, welding, automotive, and ITI-certified professionals seeking clarity on German credential recognition and visa options.",
    qualifications: "ITI, Diploma, or Mechanical Engineering credentials — recognition criteria verified per profile.",
    languageRequirements: "German language level confirmed based on visa route and employer criteria.",
    experience: "Documented trade experience assessed during counselling.",
    ageCriteria: "Subject to applicable visa route and employer criteria.",
    benefits: "Final compensation and relocation terms are confirmed exclusively in verified employer contracts.",
    keyDocuments: ["ITI / Diploma / Degree certificates", "Detailed work experience letters", "Passport & CV", "Language certificate (if available)"],
  },
];
