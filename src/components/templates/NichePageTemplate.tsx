import Image from "next/image";
import Link from "next/link";
import { ComparisonTable } from "@/components/aeo/ComparisonTable";
import { DirectAnswerBox } from "@/components/aeo/DirectAnswerBox";
import { FaqSection } from "@/components/aeo/FaqSection";
import { HowToSteps } from "@/components/aeo/HowToSteps";
import { InteractiveCalculator } from "@/components/aeo/InteractiveCalculator";
import { JsonLd } from "@/components/aeo/JsonLd";
import { LeadCaptureCta } from "@/components/aeo/LeadCaptureCta";
import { nicheConfig } from "@/config/niche.config";
import { getPageBySlug } from "@/data/pages";
import type { NichePageData } from "@/types/seo";

interface NichePageTemplateProps {
  page: NichePageData;
}

const HERO_GUARANTEES = [
  "Sin romper suelos ni paredes",
  "Informe pericial aseguradoras",
  "Precisión ±5 cm garantizada",
];

const TRUST_KPIS = [
  { label: "Localización Sin Obras", value: "Margen de ±5 cm en 1–3 h" },
  { label: "Tecnología No Destructiva", value: "Geófono · Termografía · Gas" },
  { label: "Informe para Aseguradoras", value: "Documentación técnica oficial" },
  { label: "Urgencias Costa del Sol", value: "Atención local en 24 h" },
];

export function NichePageTemplate({ page }: NichePageTemplateProps) {
  const isHome = page.slug === "";
  const secondaryHref = page.showCalculator ? "#calculadora" : "#comparativa";
  const secondaryLabel = page.showCalculator
    ? "Calcular precio orientativo"
    : "Ver comparativa de precios";

  const relatedPages = (page.relatedSlugs ?? [])
    .map((slug) => getPageBySlug(slug))
    .filter((p): p is NichePageData => Boolean(p));

  const hasProcessOrFaq = Boolean(page.howTo) || page.faqs.length > 0;
  const hasCalcOrTable = Boolean(page.showCalculator) || Boolean(page.comparisonTable);

  return (
    <>
      <JsonLd page={page} />

      <main className="w-full min-w-0">
        {isHome ? (
          <>
            <section className="bg-gradient-to-b from-sky-50/60 via-white to-white border-b border-slate-200">
              <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 lg:py-16">
                <div className="grid gap-8 lg:grid-cols-12 lg:gap-12 items-center">
                  <div className="lg:col-span-7 min-w-0">
                    {page.kicker ? (
                      <p className="inline-flex items-center rounded-full border border-sky-200 bg-sky-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sky-800">
                        {page.kicker}
                      </p>
                    ) : null}

                    <h1 className="mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-slate-900 leading-[1.12]">
                      {page.h1}
                    </h1>

                    <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
                      {nicheConfig.tagline}. Diagnóstico instrumental con equipos calibrados para viviendas, piscinas y comunidades.
                    </p>

                    <p className="mt-2.5 text-xs sm:text-sm text-slate-600">
                      Por <span className="font-semibold text-slate-900">{nicheConfig.author.name}</span> ·{" "}
                      {nicheConfig.author.role}
                    </p>

                    <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3">
                      <a
                        href="#presupuesto"
                        className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[var(--theme-accent)] px-6 py-3 text-sm font-bold text-white hover:bg-[var(--theme-accent-hover)] transition-colors shadow-sm"
                      >
                        {nicheConfig.monetization.ctaButtonText}
                      </a>
                      <a
                        href={secondaryHref}
                        className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-800 hover:border-[var(--theme-accent)] hover:text-[var(--theme-accent)] transition-colors"
                      >
                        {secondaryLabel}
                      </a>
                    </div>

                    <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2.5 text-xs sm:text-sm font-semibold text-slate-700">
                      {HERO_GUARANTEES.map((item) => (
                        <li key={item} className="inline-flex items-center gap-1.5">
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                            className="h-4 w-4 shrink-0 text-[var(--theme-accent)]"
                          >
                            <path
                              fillRule="evenodd"
                              d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
                              clipRule="evenodd"
                            />
                          </svg>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-5 min-w-0">
                    <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-xl bg-slate-100">
                      <Image
                        src="/images/hero.jpg"
                        alt="Técnico especialista realizando detección de fuga de agua sin obras con geófono y termografía en Málaga"
                        width={1344}
                        height={768}
                        priority
                        fetchPriority="high"
                        className="block w-full h-auto aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/3] object-cover object-center"
                      />
                      <div className="absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4 rounded-xl border border-slate-200 bg-white/95 p-3.5 shadow-lg backdrop-blur">
                        <div className="flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--theme-accent)]">
                              Diagnóstico certificado sin obras
                            </p>
                            <p className="truncate text-sm font-extrabold text-slate-900">
                              {page.keyMetricBadge || "Geófono + Termografía + Gas Trazador"}
                            </p>
                          </div>
                          <span
                            aria-hidden="true"
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-[var(--theme-accent)] border border-sky-200"
                          >
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="h-5 w-5"
                            >
                              <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7Z" />
                            </svg>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section aria-label="Indicadores de servicio" className="bg-white border-b border-slate-200 py-6">
              <div className="mx-auto max-w-6xl px-4 sm:px-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {TRUST_KPIS.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5"
                    >
                      <p className="text-xs font-bold uppercase tracking-wide text-[var(--theme-accent)]">
                        {item.label}
                      </p>
                      <p className="mt-1 text-sm font-bold text-slate-900">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        ) : (
          <header className="bg-slate-50 border-b border-slate-200 py-8 sm:py-12">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <nav aria-label="Migas de pan" className="mb-4 text-xs font-medium text-slate-500">
                <ol className="flex flex-wrap items-center gap-1.5">
                  {page.breadcrumbs.map((crumb, index) => (
                    <li key={crumb.href} className="flex items-center gap-1.5">
                      {index > 0 ? <span aria-hidden="true" className="text-slate-400">/</span> : null}
                      <Link
                        href={crumb.href}
                        className="hover:text-[var(--theme-accent)] transition-colors"
                      >
                        {crumb.label}
                      </Link>
                    </li>
                  ))}
                </ol>
              </nav>

              <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
                <div className="max-w-3xl min-w-0">
                  {page.kicker ? (
                    <p className="inline-flex items-center rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-sky-800 mb-3">
                      {page.kicker}
                    </p>
                  ) : null}
                  <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
                    {page.h1}
                  </h1>
                  <p className="mt-3 text-xs sm:text-sm text-slate-600">
                    Por <span className="font-semibold text-slate-900">{nicheConfig.author.name}</span> ·{" "}
                    {nicheConfig.author.role}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <a
                    href="#presupuesto"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[var(--theme-accent)] px-5 py-2.5 text-sm font-bold text-white hover:bg-[var(--theme-accent-hover)] transition-colors shadow-xs"
                  >
                    {nicheConfig.monetization.ctaButtonText}
                  </a>
                  <a
                    href={secondaryHref}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-800 hover:border-[var(--theme-accent)] hover:text-[var(--theme-accent)] transition-colors"
                  >
                    {secondaryLabel}
                  </a>
                </div>
              </div>
            </div>
          </header>
        )}

        <section className="bg-white py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
            <DirectAnswerBox
              directAnswer={page.directAnswer}
              keyMetricBadge={page.keyMetricBadge}
              dateModified={page.dateModified}
            />

            {page.sections && page.sections.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-2">
                {page.sections.map((sec, index) => (
                  <article
                    key={sec.heading}
                    className="min-w-0 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs flex flex-col"
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <span
                        aria-hidden="true"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-sky-200 bg-sky-50 text-xs font-extrabold text-[var(--theme-accent)]"
                      >
                        0{index + 1}
                      </span>
                      <h2 className="text-xl font-extrabold tracking-tight text-slate-900 leading-snug pt-0.5">
                        {sec.heading}
                      </h2>
                    </div>

                    <div className="space-y-3 text-sm sm:text-base leading-relaxed text-slate-600">
                      {sec.paragraphs.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>

                    {sec.bullets && sec.bullets.length > 0 ? (
                      <ul className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-sm leading-relaxed text-slate-700">
                        {sec.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2">
                            <svg
                              aria-hidden="true"
                              viewBox="0 0 20 20"
                              fill="currentColor"
                              className="mt-1 h-4 w-4 shrink-0 text-[var(--theme-accent)]"
                            >
                              <path
                                fillRule="evenodd"
                                d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </article>
                ))}
              </div>
            ) : null}
          </div>
        </section>

        {hasCalcOrTable ? (
          <section className="bg-slate-50 border-y border-slate-200 py-12">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
              {page.showCalculator ? <InteractiveCalculator /> : null}
              {page.comparisonTable ? <ComparisonTable table={page.comparisonTable} /> : null}
            </div>
          </section>
        ) : null}

        {hasProcessOrFaq ? (
          <section className="bg-white py-12">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-12">
              {page.howTo ? (
                <HowToSteps title={page.howTo.title} steps={page.howTo.steps} />
              ) : null}
              <FaqSection faqs={page.faqs} />
            </div>
          </section>
        ) : null}

        <LeadCaptureCta />

        {relatedPages.length > 0 ? (
          <section className="bg-white border-t border-slate-200 py-10">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4">
                Lecturas y servicios relacionados
              </h2>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {relatedPages.map((rel) => (
                  <li key={rel.slug}>
                    <Link
                      href={`/${rel.slug}/`}
                      className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-sm font-bold text-slate-900 hover:border-[var(--theme-accent)] hover:bg-sky-50/50 hover:text-[var(--theme-accent)] transition-colors"
                    >
                      <span>{rel.h1}</span>
                      <span aria-hidden="true" className="mt-2 text-xs font-semibold text-[var(--theme-accent)]">
                        Ver guía técnica →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}
      </main>
    </>
  );
}
