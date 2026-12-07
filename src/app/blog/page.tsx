import type { Metadata } from "next";
import Link from "next/link";
import { LeadCaptureCta } from "@/components/aeo/LeadCaptureCta";
import { nicheConfig } from "@/config/niche.config";
import { nichePages } from "@/data/pages";
import { getCanonicalUrl } from "@/lib/seo";

const blogCanonical = getCanonicalUrl("blog");
const blogTitle = "Blog Técnico de Detección de Fugas en Málaga y Costa del Sol";
const blogDescription =
  "Guías prácticas sobre diagnóstico hidráulico sin obras en Málaga: facturas altas sin fuga visible, coberturas de seguro vs comunidad, prueba del cubo en piscinas y humedades.";

export const metadata: Metadata = {
  title: blogTitle,
  description: blogDescription,
  alternates: {
    canonical: blogCanonical,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: nicheConfig.locale,
    url: blogCanonical,
    siteName: nicheConfig.brandName,
    title: blogTitle,
    description: blogDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: blogTitle,
    description: blogDescription,
  },
};

export default function BlogIndexPage() {
  const blogPosts = nichePages.filter((page) => page.slug.startsWith("blog/"));

  return (
    <main className="w-full min-w-0">
      <header className="bg-slate-50 border-b border-slate-200 py-8 sm:py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <nav aria-label="Migas de pan" className="mb-4 text-xs font-medium text-slate-500">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/" className="hover:text-[var(--theme-accent)] transition-colors">
                  Inicio
                </Link>
              </li>
              <li className="flex items-center gap-1.5">
                <span aria-hidden="true" className="text-slate-400">
                  /
                </span>
                <span aria-current="page" className="text-slate-700 font-semibold">
                  Blog
                </span>
              </li>
            </ol>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-3xl min-w-0">
              <p className="inline-flex items-center rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-sky-800 mb-3">
                Blog Técnico · Diagnóstico Hidráulico
              </p>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
                Guías prácticas para detectar y reclamar fugas de agua en Málaga
              </h1>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                Protocolos de comprobación rápida, rangos de precios reales y criterios periciales para viviendas, piscinas y comunidades sin picar a ciegas.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="#presupuesto"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[var(--theme-accent)] px-5 py-2.5 text-sm font-bold text-white hover:bg-[var(--theme-accent-hover)] transition-colors shadow-xs"
              >
                {nicheConfig.monetization.ctaButtonText}
              </a>
              <Link
                href="/"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-800 hover:border-[var(--theme-accent)] hover:text-[var(--theme-accent)] transition-colors"
              >
                Ver tarifas y calculadora
              </Link>
            </div>
          </div>
        </div>
      </header>

      <section className="bg-white py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-2">
            {blogPosts.map((post) => (
              <article
                key={post.slug}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs hover:border-[var(--theme-accent)] transition-colors"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    {post.keyMetricBadge ? (
                      <span className="inline-flex items-center rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-bold text-sky-800">
                        {post.keyMetricBadge}
                      </span>
                    ) : null}
                    <time
                      dateTime={post.dateModified}
                      className="text-xs font-medium text-slate-500"
                    >
                      Actualizado {post.dateModified}
                    </time>
                  </div>

                  <h2 className="text-xl font-extrabold tracking-tight text-slate-900 leading-snug">
                    <Link
                      href={`/${post.slug}/`}
                      className="hover:text-[var(--theme-accent)] transition-colors"
                    >
                      {post.h1}
                    </Link>
                  </h2>

                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                    {post.directAnswer}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                  <Link
                    href={`/${post.slug}/`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--theme-accent)] hover:text-[var(--theme-accent-hover)] transition-colors"
                  >
                    Leer guía técnica
                    <span aria-hidden="true">→</span>
                  </Link>
                  <span className="text-xs font-medium text-slate-500">
                    {post.faqs.length} preguntas frecuentes
                  </span>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--theme-accent)]">
                Diagnóstico urgente en Málaga y Costa del Sol
              </p>
              <h2 className="mt-1 text-xl font-extrabold tracking-tight text-slate-900">
                ¿Necesitas confirmar una fuga hoy sin abrir paredes ni vaciar la piscina?
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Solicita orientación de presupuesto o compara tarifas por tipo de instalación en nuestra calculadora.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="#presupuesto"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[var(--theme-accent)] px-5 py-2.5 text-sm font-bold text-white hover:bg-[var(--theme-accent-hover)] transition-colors"
              >
                Pedir diagnóstico
              </a>
              <Link
                href="/"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-800 hover:border-[var(--theme-accent)] hover:text-[var(--theme-accent)] transition-colors"
              >
                Ir a inicio
              </Link>
            </div>
          </div>
        </div>
      </section>

      <LeadCaptureCta />
    </main>
  );
}
