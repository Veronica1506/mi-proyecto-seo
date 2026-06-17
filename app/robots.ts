import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/app/lib/cms";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: absoluteUrl("/api/sitemap"),
  };
}
