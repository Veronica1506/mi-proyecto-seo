import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { siteUrl } from "@/app/lib/cms";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Mi Sitio Optimizado",
    template: "%s | Mi Sitio Optimizado",
  },
  description:
    "Aprende sobre optimizacion SEO y rendimiento en Next.js.",
  openGraph: {
    siteName: "Mi Sitio Optimizado",
    images: ["/images/seo-image.png"],
    locale: "es_PE",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
