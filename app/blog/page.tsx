import type { Metadata } from "next";
import Link from "next/link";
import { cmsRoutes } from "@/app/lib/cms";

const blogRoute = cmsRoutes.find((route) => route.path === "/blog")!;

export const metadata: Metadata = {
  title: blogRoute.title,
  description: blogRoute.description,
  keywords: ["blog SEO", "rendimiento web", "Next.js", "optimizacion"],
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: blogRoute.title,
    description: blogRoute.description,
    url: "/blog",
    siteName: "Mi Sitio Optimizado",
    images: ["/images/seo-image.png"],
    type: "website",
  },
};

const posts = [
  {
    title: "Como mejorar el SEO tecnico en Next.js",
    description:
      "Meta tags, Open Graph y sitemaps ayudan a que los buscadores entiendan mejor tu sitio.",
  },
  {
    title: "Rendimiento web e imagenes optimizadas",
    description:
      "next/image reduce peso, evita saltos visuales y mejora la experiencia de carga.",
  },
  {
    title: "Sitemaps dinamicos desde datos",
    description:
      "Un sitemap generado desde datos evita olvidos cuando agregas nuevas rutas.",
  },
];

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-12 text-zinc-950">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
        <nav className="flex gap-4 text-sm font-medium text-emerald-700">
          <Link href="/">Home</Link>
          <Link href="/contacto">Contacto</Link>
        </nav>

        <header>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-emerald-700">
            Blog
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-tight">
            Blog de SEO y rendimiento
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-zinc-700">
            Guias practicas para optimizar posicionamiento, velocidad y
            estructura tecnica en aplicaciones Next.js.
          </p>
        </header>

        <section className="grid gap-4 md:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.title}
              className="rounded-md border border-zinc-200 bg-white p-5"
            >
              <h2 className="text-lg font-semibold">{post.title}</h2>
              <p className="mt-3 text-sm leading-6 text-zinc-700">
                {post.description}
              </p>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
