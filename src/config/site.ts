/**
 * Central business configuration.
 *
 * Every value below is read from environment variables first, falling back to
 * the literals shown here. Replace the literals / set the env vars before
 * going live — components hide contact details that are left empty.
 *
 * Env vars:
 *   NEXT_PUBLIC_SITE_URL          e.g. https://example.com
 *   NEXT_PUBLIC_COMPANY_NAME
 *   NEXT_PUBLIC_COMPANY_LEGAL_NAME
 *   NEXT_PUBLIC_PHONE             international format, e.g. +1416…
 *   NEXT_PUBLIC_WHATSAPP          digits only, e.g. 88017…
 *   NEXT_PUBLIC_EMAIL
 *   NEXT_PUBLIC_OFFICE_BD         multiline address, \n separated
 *   NEXT_PUBLIC_OFFICE_CA         multiline address, \n separated
 *   NEXT_PUBLIC_HOURS             e.g. "Sat–Thu 09:00–19:00 (BST)"
 *   QUOTE_API_URL                 FastAPI endpoint, e.g. http://localhost:8000
 *   QUOTE_API_KEY                 shared secret sent to the API (server-side only)
 */

const env = (key: string, fallback = "") =>
  (typeof process !== "undefined" && process.env[key]) || fallback;

export const site = {
  name: env("NEXT_PUBLIC_COMPANY_NAME", "Balaka Express"),
  legalName: env("NEXT_PUBLIC_COMPANY_LEGAL_NAME", "Balaka Express"),
  url: env("NEXT_PUBLIC_SITE_URL", "http://localhost:3000").replace(/\/$/, ""),
  tagline: "Courier, Cargo, Tours & Travels",

  // Contact details as published on the Balaka Express Facebook page.
  phone: env("NEXT_PUBLIC_PHONE", "416-474-1613"),
  whatsapp: env("NEXT_PUBLIC_WHATSAPP", "14164741613"),
  phoneBangladesh: "01975-166123",
  dialBangladesh: "+8801975166123",
  email: env("NEXT_PUBLIC_EMAIL", "info@balaka.ca"),

  owner: {
    /** Leave empty until confirmed: the page then shows "Owner" only. */
    name: "",
    phone: "437-425-2874",
    dial: "+14374252874",
    photo: "/images/owner.webp",
  },

  /** Last general cargo rate posted publicly (Toronto to Dhaka, CAD per kg). */
  rate: "$17",

  offices: {
    canada: env("NEXT_PUBLIC_OFFICE_CA", "60 Danforth Road\nScarborough, ON M1L 3W4"),
    bangladesh: env(
      "NEXT_PUBLIC_OFFICE_BD",
      "GP KA 93/1 Kuril, Kazibari Jamme Masjid Road\nVatara, Dhaka 1229",
    ),
  },
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=60+Danforth+Road+Scarborough+ON",
  hours: env("NEXT_PUBLIC_HOURS"),

  social: {
    facebook: env("NEXT_PUBLIC_SOCIAL_FB", "https://www.facebook.com/p/Balaka-Express-61592206542164/"),
    instagram: env("NEXT_PUBLIC_SOCIAL_IG"),
    linkedin: env("NEXT_PUBLIC_SOCIAL_LI"),
  },

  /** Form backend — see src/app/api/quote/route.ts */
  api: {
    quoteUrl: env("QUOTE_API_URL"),
    apiKey: env("QUOTE_API_KEY"),
  },
} as const;

export const hasPhone = site.phone.length > 0;
export const hasWhatsapp = site.whatsapp.length > 0;
export const hasEmail = site.email.length > 0;

export const telLink = () =>
  site.phone ? `tel:+1${site.phone.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "")}` : null;

export const whatsappHref = (message?: string) => {
  if (!site.whatsapp) return null;
  const base = `https://wa.me/${site.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
};

export const mailLink = (subject?: string) => {
  if (!site.email) return null;
  const q = subject ? `?subject=${encodeURIComponent(subject)}` : "";
  return `mailto:${site.email}${q}`;
};

export const navLinks = [
  { href: "/shipping-routes", label: "Routes" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/about", label: "About Us" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
] as const;

export const serviceLinks = [
  {
    href: "/services/air-cargo",
    label: "Air Cargo",
    blurb: "Toronto and Dhaka, by plane",
  },
  {
    href: "/services/sea-cargo",
    label: "Sea Cargo",
    blurb: "Large and heavy cargo",
  },
  {
    href: "/services/parcel-courier",
    label: "Parcels & Documents",
    blurb: "Gifts, papers, electronics",
  },
  {
    href: "/urgent-shipping",
    label: "Urgent Shipping",
    blurb: "Parcels with a deadline",
  },
] as const;
