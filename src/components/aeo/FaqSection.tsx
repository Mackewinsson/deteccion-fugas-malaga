import type { FaqItem } from "@/types/seo";

interface FaqSectionProps {
  faqs: FaqItem[];
}

export function FaqSection({ faqs }: FaqSectionProps) {
  if (faqs.length === 0) return null;

  return (
    <section aria-labelledby="faq-heading" className="min-w-0">
      <div className="grid gap-8 lg:grid-cols-12 items-start">
        <div className="lg:col-span-4 min-w-0">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--theme-accent)]">
            Resolución de dudas
          </p>
          <h2
            id="faq-heading"
            className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900"
          >
            Preguntas frecuentes
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Respuestas técnicas sobre precisión de diagnóstico, cobertura de aseguradoras y plazos de intervención en Málaga y Costa del Sol.
          </p>
          <a
            href="#presupuesto"
            className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-800 hover:border-[var(--theme-accent)] hover:text-[var(--theme-accent)] transition-colors"
          >
            Consultar tu caso concreto →
          </a>
        </div>

        <div className="lg:col-span-8 min-w-0 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-xs">
          {faqs.map((faq) => (
            <article key={faq.question} className="p-5 sm:p-6">
              <h3 className="text-base font-bold text-slate-900">{faq.question}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
