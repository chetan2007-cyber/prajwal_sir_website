/**
 * Central site configuration and clearly marked client placeholders.
 * Never invent credentials, registrations, testimonials, or medical claims.
 */

export interface PlaceholderField {
  key: string;
  label: string;
  placeholder: string;
  status: "placeholder" | "provided";
}

export const SITE_CONFIG = {
  brandName: "[PLACEHOLDER: Practice / Practitioner Name]",
  practitionerName: "[PLACEHOLDER: FULL NAME]",
  serviceType:
    "[PLACEHOLDER: Service Discipline — e.g., Mental Health Therapy / Physiotherapy Rehab / Addiction Recovery]",
  qualifications: "[PLACEHOLDER: Qualifications & Degrees]",
  registrationNo: "[PLACEHOLDER: Registration / License Number]",
  languages: "[PLACEHOLDER: Languages Offered]",
  sessionLength: "[PLACEHOLDER: Session Length, e.g., 50 minutes]",
  sessionFees: "[PLACEHOLDER: Session Fee & Currency]",
  audience: "[PLACEHOLDER: Who He Helps, Age Group (18+), Country]",
  email: "[PLACEHOLDER: contact@example.com]",
  phone: "[PLACEHOLDER: +91-XXXXXXXXXX]",
  locationNote: "Online sessions only — quiet, private video consultations",
  photoStatus: "none yet" as const,
  logoStatus: "none yet" as const,
  minimumAge: 18,
  helpline: {
    name: "Tele-MANAS (India)",
    number: "14416",
    alternateNumber: "1-800-891-4416",
    note: "This practice is not an emergency or crisis service. If you are in immediate distress or danger, please contact local emergency services or call Tele-MANAS at 14416 (free, 24/7 across India).",
  },
} as const;

export const CLIENT_PLACEHOLDERS: PlaceholderField[] = [
  {
    key: "practitionerName",
    label: "Practitioner Full Name",
    placeholder: SITE_CONFIG.practitionerName,
    status: "placeholder",
  },
  {
    key: "serviceType",
    label: "Service Discipline",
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
    label: "Target Audience, Age Group & Country",
    placeholder: SITE_CONFIG.audience,
    status: "placeholder",
  },
  {
    key: "contact",
    label: "Practice Email & Phone",
    placeholder: `${SITE_CONFIG.email} · ${SITE_CONFIG.phone}`,
    status: "placeholder",
  },
  {
    key: "media",
    label: "Practitioner Photo & Logo",
    placeholder: "None yet — using serene typographic wordmark & botanical frame",
    status: "placeholder",
  },
];

export const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/how-it-works", label: "How Sessions Work" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
] as const;
