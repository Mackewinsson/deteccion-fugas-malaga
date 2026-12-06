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

export function NichePageTemplate({ page }: NichePageTemplateProps) {
  const isHome = page.slug === "";
  const secondaryHref = page.showCalculator ? "#calculadora" : "#comparativa";
  const secondaryLabel = page.showCalculator
    ? "Calcular precio orientativo"
    : "Ver comparativa de precios";

  const relatedPages = (page.relatedSlugs ?? [])
    .map((slug) => getPageBySlug(slug))
    .filter((p): p is NichePageData => Boolean(p));

  const trustKpis = [
    { label: "Localización Sin Obras", value: "Margen de 5 cm en 1–3 h" },
    { label: "Geófono + Termografía + Gas Trazador", value: "Diagnóstico no destructivo" },
    { label: "Informe Válido para Aseguradoras", value: "Documentación técnica oficial" },
    { label: "Urgencias Málaga y Costa del Sol", value: "Atención local en 24 h" },
  ];

  return (
    <>
      <JsonLd page={page} />

      {isHome ? (
        <section className="relative overflow-hidden border-b border-[var(--theme-border)] bg-[#080D16]">
          <Image
            src="/images/hero.jpg"
            alt="Técnico especialista realizando detección de fuga de agua sin obras con geófono y termografía en Málaga"
            width={1344}
            height={768}
            priority
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#080D16]/95 via-[#080D16]/85 to-[#080D16]/65"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#080D16] via-transparent to-[#080D16]/50"
          />

          <div className="relative mx-auto w-full max-w-5xl px-4 py-12 sm:py-16 lg:py-20">
            <div className="max-w-3xl">
              {page.kicker ? (
                <p className="inline-flex items-center gap-2 rounded-full border border-[var(--theme-accent)]/40 bg-[#080D16]/80 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[var(--theme-accent)] backdrop-blur-sm">
                  {page.kicker}
                </p>
              ) : null}

              <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.12]">
                {page.h1}
              </h1>

              <p className="mt-3.5 text-sm sm:text-base text-slate-200 leading-relaxed">
                Por <span className="font-semibold text-white">{nicheConfig.author.name}</span> ·{" "}
                {nicheConfig.author.role}
              </p>

              <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3">
                <a
                  href="#presupuesto"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[var(--theme-accent)] px-6 py-3 text-sm font-extrabold text-[var(--theme-accent-text)] hover:bg-[var(--theme-accent-hover)] transition-colors shadow-lg"
                >
                  {nicheConfig.monetization.ctaButtonText}
                </a>
                <a
                  href={secondaryHref}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-white/25 bg-[#080D16]/75 px-6 py-3 text-sm font-bold text-white hover:border-[var(--theme-accent)] hover:bg-[#101928] transition-colors backdrop-blur-sm"
                >
                  {secondaryLabel}
                </a>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {trustKpis.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-white/15 bg-[#080D16]/80 px-4 py-3 backdrop-blur-md"
                >
                  <p className="text-xs font-bold text-[var(--theme-accent)]">{item.label}</p>
                  <p className="mt-0.5 text-xs text-slate-200 font-mono">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:py-10">
        {!isHome ? (
          <>
            <nav aria-label="Migas de pan" className="mb-4 text-xs text-[var(--theme-muted)]">
              <ol className="flex flex-wrap items-center gap-1.5">
                {page.breadcrumbs.map((crumb, index) => (
                  <li key={crumb.href} className="flex items-center gap-1.5">
                    {index > 0 ? <span className="opacity-50">/</span> : null}
                    <Link href={crumb.href} className="hover:text-[var(--theme-text)] transition-colors">
                      {crumb.label}
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>

            <header className="rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)]/80 px-5 py-6 sm:px-7">
              {page.kicker ? (
                <p className="inline-flex items-center rounded-full border border-[var(--theme-accent)]/30 bg-[var(--theme-accent)]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[var(--theme-accent)] mb-3">
                  {page.kicker}
                </p>
              ) : null}
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[var(--theme-text)] leading-tight">
                {page.h1}
              </h1>
              <p className="mt-2.5 text-xs text-[var(--theme-muted)]">
                Por <span className="font-semibold text-[var(--theme-text)]">{nicheConfig.author.name}</span> ·{" "}
                {nicheConfig.author.role}
              </p>
            </header>
          </>
        ) : null}

        <DirectAnswerBox
          directAnswer={page.directAnswer}
          keyMetricBadge={page.keyMetricBadge}
          dateModified={page.dateModified}
        />

        {page.comparisonTable ? <ComparisonTable table={page.comparisonTable} /> : null}

        {page.showCalculator ? <InteractiveCalculator /> : null}

        {page.sections?.map((sec) => (
          <section key={sec.heading} className="my-8 space-y-3">
            <h2 className="text-2xl font-bold text-[var(--theme-text)]">{sec.heading}</h2>
            {sec.paragraphs.map((p) => (
              <p key={p} className="text-base leading-relaxed text-[var(--theme-muted)]">
                {p}
              </p>
            ))}
            {sec.bullets ? (
              <ul className="list-disc pl-5 space-y-1.5 text-sm leading-relaxed text-[var(--theme-muted)] marker:text-[var(--theme-accent)]">
                {sec.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}

        {page.howTo ? (
          <HowToSteps title={page.howTo.title} steps={page.howTo.steps} />
        ) : null}

        <FaqSection faqs={page.faqs} />

        <LeadCaptureCta />

        {relatedPages.length > 0 ? (
          <section className="my-8 border-t border-[var(--theme-border)] pt-6">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--theme-muted)] mb-3">
              Lecturas relacionadas
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {relatedPages.map((rel) => (
                <li key={rel.slug}>
                  <Link
                    href={`/${rel.slug}/`}
                    className="block rounded-xl border border-[var(--theme-border)] bg-[var(--theme-surface)] p-4 text-sm font-semibold text-[var(--theme-text)] hover:border-[var(--theme-accent)] hover:bg-[var(--theme-surface-hover)] transition-colors"
                  >
                    {rel.h1}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </main>
    </>
  );
}
