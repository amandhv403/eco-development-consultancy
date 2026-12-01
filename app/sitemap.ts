import type { MetadataRoute } from "next";
import { brand } from "@/lib/brand";
import { services } from "@/lib/services";
import { articles } from "@/lib/content";

const staticRoutes = [
  "",
  "/about",
  "/services",
  "/industries",
  "/land-property-development",
  "/farm-development",
  "/resort-homestay-development",
  "/master-planning-site-development",
  "/design-architecture-construction",
  "/renovation-business-transformation",
  "/branding-digital-marketing",
  "/revenue-business-performance",
  "/resort-hospitality-management",
  "/business-planning-consultancy",
  "/booking-reservation-management",
  "/projects",
  "/projects/inspiration-gallery",
  "/case-studies",
  "/before-after",
  "/why-choose-us",
  "/expertise",
  "/team-network",
  "/testimonials",
  "/knowledge-hub",
  "/faq",
  "/work-with-us",
  "/contact",
  "/photo-credits",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const base = brand.siteUrl.replace(/\/$/, "");
  return [
    ...staticRoutes.map((p) => ({
      url: `${base}${p}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: p === "" ? 1 : 0.8,
    })),
    ...services.map((s) => ({
      url: `${base}/services/${s.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...articles.map((a) => ({
      url: `${base}/knowledge-hub/${a.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
