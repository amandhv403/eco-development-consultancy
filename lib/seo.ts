import type { Metadata } from "next";
import { brand } from "./brand";

export function buildMetadata(opts: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = `${brand.siteUrl}${opts.path}`;
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: opts.path },
    openGraph: {
      title: `${opts.title} | ${brand.name}`,
      description: opts.description,
      url,
      siteName: brand.name,
      locale: brand.locale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${opts.title} | ${brand.name}`,
      description: opts.description,
    },
  };
}
