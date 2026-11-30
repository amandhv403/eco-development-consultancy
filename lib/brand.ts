/**
 * CENTRAL BRAND CONFIGURATION
 * ---------------------------------------------------------------
 * Change the brand name, tagline, contact details and social links
 * here. Everything on the website reads from this file.
 * Leave a value as "" and it is simply hidden on the website.
 */

const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "";

export const brand = {
  /** Working name — replace once the final brand is chosen. */
  name: "Brand Name",
  /** Short mark used in the logo badge (1–2 letters). */
  monogram: "B",
  tagline: "Development & Management Consultancy",
  description:
    "Professional development, hospitality, tourism, property and business management consultancy — helping landowners, farm owners, homestay owners and resort and hotel owners move from vision to a market-ready, professionally managed business.",

  /** Public address of the site (used for sitemap + canonical links). */
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL || vercelUrl || "http://localhost:3000",

  country: "Bangladesh",
  locale: "en_BD",

  /** Optional logo file placed in /public (e.g. "/logo.svg"). Empty = use monogram badge. */
  logoSrc: "",

  /** Official contact details — NOT supplied yet. Fill in to show them site-wide. */
  contact: {
    email: "",
    phone: "",
    whatsapp: "", // international format, digits only, e.g. 8801XXXXXXXXX
    address: "",
    city: "",
    hours: "",
  },

  /** Social profile URLs — leave "" to hide. */
  social: {
    facebook: "",
    instagram: "",
    linkedin: "",
    youtube: "",
  },
};

export type Brand = typeof brand;
