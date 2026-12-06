import Link from "next/link";
import { nicheConfig } from "@/config/niche.config";
import { nichePages } from "@/data/pages";

export function SiteFooter() {
  const whatsappHref = `https://wa.me/${nicheConfig.monetization.whatsappNumber}?text=${encodeURIComponent(
    "Hola, necesito localizar una fuga de agua sin obras en Málaga."
  )}`;

  return (
    <>
      <footer className="mt-auto border-t border-[var(--theme-border)] bg-[var(--theme-surface)] pt-10 pb-24 md:py-10 text-xs text-[var(--theme-muted)]">
        <div className="mx-auto max-w-5xl px-4 pb-20 md:pb-0 grid gap-6 sm:grid-cols-2">
          <div>
            <p className="font-bold text-sm text-[var(--theme-text)]">{nicheConfig.brandName}</p>
            <p className="mt-1.5 leading-relaxed">{nicheConfig.description}</p>
            <p className="mt-2.5 text-[var(--theme-muted)]">
              Zonas cubiertas: {nicheConfig.areaServed.join(" · ")}
            </p>
          </div>
          <div>
            <p className="font-bold text-sm text-[var(--theme-text)] mb-2.5">Guías y comparativas</p>
            <ul className="space-y-1.5">
              {nichePages.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/${p.slug}/`}
                    className="hover:text-[var(--theme-accent)] underline-offset-2 hover:underline transition-colors"
                  >
                    {p.h1}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </footer>

      <div
        role="region"
        aria-label="Acciones rápidas de presupuesto"
        className="fixed inset-x-0 bottom-0 z-40 md:hidden border-t border-[var(--theme-border)] bg-[var(--theme-bg)]/95 backdrop-blur-xl px-4 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(0,0,0,0.45)]"
      >
        <div className="mx-auto flex max-w-md items-center gap-2.5">
          <a
            href="#presupuesto"
            className="flex min-h-[44px] flex-1 items-center justify-center rounded-xl bg-[var(--theme-accent)] px-4 py-2 text-sm font-extrabold text-[var(--theme-accent-text)] hover:bg-[var(--theme-accent-hover)] transition-colors"
          >
            Pedir presupuesto
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] items-center justify-center rounded-xl border border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] px-4 py-2 text-sm font-bold text-[var(--theme-text)] hover:border-[var(--theme-accent)] transition-colors whitespace-nowrap"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
