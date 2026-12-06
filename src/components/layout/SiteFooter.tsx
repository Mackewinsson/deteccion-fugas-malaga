import Link from "next/link";
import { nicheConfig } from "@/config/niche.config";
import { nichePages } from "@/data/pages";

export function SiteFooter() {
  const whatsappHref = `https://wa.me/${nicheConfig.monetization.whatsappNumber}?text=${encodeURIComponent(
    "Hola, necesito localizar una fuga de agua sin obras en Málaga."
  )}`;

  const guidePages = nichePages.filter((p) => !p.slug.startsWith("zonas/"));
  const zonePages = nichePages.filter((p) => p.slug.startsWith("zonas/"));

  return (
    <>
      <footer className="mt-auto border-t border-slate-200 bg-slate-50 pt-12 pb-24 md:pb-10 text-sm text-slate-600">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="min-w-0">
              <p className="text-base font-extrabold tracking-tight text-slate-900">
                {nicheConfig.brandName}
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                {nicheConfig.description}
              </p>
              <p className="mt-3 inline-flex items-center rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-800">
                {nicheConfig.author.role}
              </p>
            </div>

            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
                Servicios y guías
              </p>
              <ul className="space-y-2 text-xs">
                {guidePages.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/${p.slug}/`}
                      className="text-slate-600 hover:text-[var(--theme-accent)] hover:underline underline-offset-2 transition-colors"
                    >
                      {p.h1}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
                Zonas en Málaga
              </p>
              <ul className="space-y-2 text-xs">
                {zonePages.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/${p.slug}/`}
                      className="text-slate-600 hover:text-[var(--theme-accent)] hover:underline underline-offset-2 transition-colors"
                    >
                      {p.h1}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
                Cobertura y urgencias
              </p>
              <p className="text-xs leading-relaxed text-slate-600">
                {nicheConfig.areaServed.join(" · ")}
              </p>
              <p className="mt-2.5 text-xs font-medium text-slate-700">
                Atención en 24 h · Geófono, termografía y gas trazador · Informe válido para seguros.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href="#presupuesto"
                  className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[var(--theme-accent)] px-3.5 py-2 text-xs font-bold text-white hover:bg-[var(--theme-accent-hover)] transition-colors"
                >
                  Pedir presupuesto
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-800 hover:border-[var(--theme-accent)] hover:text-[var(--theme-accent)] transition-colors"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-slate-200 pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-500">
            <p>© 2026 {nicheConfig.brandName}. Todos los derechos reservados.</p>
            <p>Diagnóstico hidráulico no destructivo · Málaga y Costa del Sol</p>
          </div>
        </div>
      </footer>

      <div
        role="region"
        aria-label="Acciones rápidas de presupuesto"
        className="fixed inset-x-0 bottom-0 z-40 md:hidden border-t border-slate-200 bg-white/95 backdrop-blur-md px-4 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-4px_20px_rgba(15,23,42,0.08)]"
      >
        <div className="mx-auto flex max-w-md items-center gap-2.5">
          <a
            href="#presupuesto"
            className="flex min-h-[44px] flex-1 items-center justify-center rounded-xl bg-[var(--theme-accent)] px-4 py-2 text-sm font-bold text-white hover:bg-[var(--theme-accent-hover)] transition-colors"
          >
            Pedir presupuesto
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-800 hover:border-[var(--theme-accent)] hover:text-[var(--theme-accent)] transition-colors whitespace-nowrap"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
