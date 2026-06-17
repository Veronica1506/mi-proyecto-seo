import type { Metadata } from "next";
import Link from "next/link";
import { cmsRoutes } from "@/app/lib/cms";

const contactRoute = cmsRoutes.find((route) => route.path === "/contacto")!;

export const metadata: Metadata = {
  title: contactRoute.title,
  description: contactRoute.description,
  keywords: ["contacto SEO", "consultoria SEO", "auditoria web", "Next.js"],
  alternates: {
    canonical: "/contacto",
  },
  openGraph: {
    title: contactRoute.title,
    description: contactRoute.description,
    url: "/contacto",
    siteName: "Mi Sitio Optimizado",
    images: ["/images/seo-image.png"],
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-12 text-zinc-950">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-8">
        <nav className="flex gap-4 text-sm font-medium text-emerald-700">
          <Link href="/">Home</Link>
          <Link href="/blog">Blog</Link>
        </nav>

        <header>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-emerald-700">
            Contacto
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-tight">
            Contacto para consultoria SEO
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-zinc-700">
            Solicita una revision de metadata, sitemap, rendimiento de imagenes
            y configuracion SEO de tu proyecto Next.js.
          </p>
        </header>

        <section className="rounded-md border border-zinc-200 bg-white p-6">
          <dl className="grid gap-5 sm:grid-cols-2">
            <div>
              <dt className="text-sm font-semibold text-zinc-500">Email</dt>
              <dd className="mt-1 text-lg font-medium">
                contacto@mi-sitio.com
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-zinc-500">
                Servicio
              </dt>
              <dd className="mt-1 text-lg font-medium">
                Optimizacion SEO y rendimiento web
              </dd>
            </div>
          </dl>
        </section>
      </div>
    </main>
  );
}
