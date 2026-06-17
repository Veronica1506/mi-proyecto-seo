import type { MetadataRoute } from "next";
import { absoluteUrl, getSitemapRoutes } from "@/app/lib/cms";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes = await getSitemapRoutes();

  return routes.map((route) => ({
    url: absoluteUrl(route.path),
    lastModified: route.updatedAt,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
