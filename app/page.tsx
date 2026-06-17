import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import DynamicFeature from "@/components/DynamicFeature";

export const metadata: Metadata = {
  title: "Mi Sitio Optimizado - Home",
  description:
    "Aprende sobre optimizacion SEO y rendimiento en Next.js.",
  keywords: ["Next.js", "SEO", "optimizacion web"],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Mi Sitio Optimizado",
    description:
      "Descubre tecnicas avanzadas para mejorar tu web con Next.js.",
    url: "/",
    siteName: "Mi Sitio Optimizado",
    images: ["/images/seo-image.png"],
    type: "website",
  },
};

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-12 text-zinc-950">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10">
        <nav className="flex gap-4 text-sm font-medium text-emerald-700">
          <Link href="/blog">Blog</Link>
          <Link href="/contacto">Contacto</Link>
        </nav>

        <section className="grid items-center gap-8 md:grid-cols-[1fr_420px]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-emerald-700">
              Laboratorio SEO
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">
              Bienvenido a mi pagina optimizada
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-700">
              Aprende como mejorar el rendimiento y SEO en Next.js usando meta
              tags, sitemap dinamico, imagenes optimizadas, lazy loading y
              fuentes web optimizadas.
            </p>
          </div>

          <Image
            src="/images/seo-image.png"
            width={800}
            height={400}
            alt="Ejemplo de imagen optimizada"
            priority
            className="h-auto w-full rounded-md border border-zinc-200 bg-white object-cover shadow-sm"
          />
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          {[
            "Meta tags dinamicos para buscadores y redes sociales.",
            "Sitemap XML disponible para indexacion eficiente.",
            "Imagenes y fuentes optimizadas con herramientas nativas.",
          ].map((item) => (
            <div
              key={item}
              className="rounded-md border border-zinc-200 bg-white p-5 text-sm leading-6 text-zinc-700"
            >
              {item}
            </div>
          ))}
        </section>

        <DynamicFeature />
      </div>
    </main>
  );
}
