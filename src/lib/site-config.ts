/**
 * Central site configuration and clearly marked client placeholders.
 * Warm, non-doctor, nature-grounded tone — never inventing credentials,
 * statistics, testimonials, or promises of cure.
 */

export interface PlaceholderField {
  key: string;
  label: string;
  placeholder: string;
  status: "placeholder" | "provided";
}

export const SITE_CONFIG = {
  brandName: "[PLACEHOLDER: Sanctuary / Guide Name]",
  practitionerName: "[PLACEHOLDER: FULL NAME]",
  serviceType:
    "[PLACEHOLDER: Offering — e.g., Mindful Coaching / Personal Guidance / Recovery Support / Holistic Practice]",
  qualifications: "[PLACEHOLDER: Background, Training & Certifications]",
  registrationNo: "[PLACEHOLDER: Registration / Membership ID (if applicable)]",
  languages: "[PLACEHOLDER: Languages Spoken]",
  sessionLength: "[PLACEHOLDER: Session Length, e.g., 50 minutes]",
  sessionFees: "[PLACEHOLDER: Session Fee & Currency]",
  audience: "[PLACEHOLDER: Who He Supports, Age Group (18+), Country]",
  email: "[PLACEHOLDER: hello@example.com]",
  phone: "[PLACEHOLDER: +91-XXXXXXXXXX]",
  locationNote: "Online sessions only — calm, private video conversations",
  photoStatus: "none yet" as const,
  logoStatus: "none yet" as const,
  minimumAge: 18,
  helpline: {
    name: "Tele-MANAS (India)",
    number: "14416",
    alternateNumber: "1-800-891-4416",
    note: "This space is not an emergency or crisis service. If you are in immediate distress or danger, please reach out to local emergency services or call Tele-MANAS at 14416 (free, 24/7 across India).",
  },
} as const;

export const CLIENT_PLACEHOLDERS: PlaceholderField[] = [
  {
    key: "practitionerName",
    label: "Full Name",
    placeholder: SITE_CONFIG.practitionerName,
    status: "placeholder",
  },
  {
    key: "serviceType",
    label: "Service / Focus",
    placeholder: SITE_CONFIG.serviceType,
    status: "placeholder",
  },
  {
    key: "qualifications",
    label: "Qualifications & Registration No.",
    placeholder: `${SITE_CONFIG.qualifications} / ${SITE_CONFIG.registrationNo}`,
    status: "placeholder",
  },
  {
    key: "sessions",
    label: "Languages, Session Length & Fees",
    placeholder: `${SITE_CONFIG.languages} · ${SITE_CONFIG.sessionLength} · ${SITE_CONFIG.sessionFees}`,
    status: "placeholder",
  },
  {
    key: "audience",
    label: "Audience, Age Group & Country",
    placeholder: SITE_CONFIG.audience,
    status: "placeholder",
  },
  {
    key: "contact",
    label: "Contact Email & Phone",
    placeholder: `${SITE_CONFIG.email} · ${SITE_CONFIG.phone}`,
    status: "placeholder",
  },
  {
    key: "media",
    label: "Photo & Logo",
    placeholder: "None yet — serene typographic wordmark & botanical framing",
    status: "placeholder",
  },
];

export const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Sessions" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
] as const;
