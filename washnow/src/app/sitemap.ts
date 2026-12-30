import type { MetadataRoute } from "next";
import { business } from "@/data/business";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/services", "/pricing", "/areas", "/about", "/contact", "/book", "/faq", "/privacy-policy", "/terms"]
    .map((p) => ({ url: `${business.url}${p || "/"}` }));
}
