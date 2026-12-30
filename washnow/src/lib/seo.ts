import type { Metadata } from "next";
import { business } from "@/data/business";

export function pageMeta(path: string, title: string, description: string): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title, description, url: path, siteName: business.name, locale: "en_IN", type: "website",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "Wash Now doorstep car wash" }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
  };
}
