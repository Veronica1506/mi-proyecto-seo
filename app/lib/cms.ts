export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://mi-sitio.com";

export type CmsRoute = {
  path: string;
  title: string;
  description: string;
  changeFrequency: "weekly" | "monthly";
  priority: number;
  updatedAt: string;
};

export const cmsRoutes: CmsRoute[] = [
  {
    path: "/",
    title: "Mi Sitio Optimizado - Home",
    description: "Aprende sobre optimizacion SEO y rendimiento en Next.js.",
    changeFrequency: "weekly",
    priority: 1,
    updatedAt: "2026-06-17",
  },
  {
    path: "/blog",
    title: "Blog de SEO y Rendimiento",
    description:
      "Articulos sobre optimizacion SEO, rendimiento web y buenas practicas con Next.js.",
    changeFrequency: "weekly",
    priority: 0.9,
    updatedAt: "2026-06-17",
  },
  {
    path: "/contacto",
    title: "Contacto para Consultoria SEO",
    description:
      "Comunicate para recibir ayuda con auditorias SEO, optimizacion web y sitemaps dinamicos.",
    changeFrequency: "monthly",
    priority: 0.8,
    updatedAt: "2026-06-17",
  },
];

export function absoluteUrl(path: string) {
  return `${siteUrl}${path}`;
}

export async function getSitemapRoutes() {
  return cmsRoutes;
}
