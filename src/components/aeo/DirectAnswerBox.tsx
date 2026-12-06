interface DirectAnswerBoxProps {
  directAnswer: string;
  keyMetricBadge?: string;
  dateModified: string;
}

export function DirectAnswerBox({
  directAnswer,
  keyMetricBadge,
  dateModified,
}: DirectAnswerBoxProps) {
  return (
    <aside
      aria-label="Respuesta rápida"
      data-aeo="direct-answer"
      className="border-l-4 border-l-[var(--theme-accent)] bg-slate-50 border border-slate-200 rounded-r-2xl p-6 shadow-2xs"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--theme-accent)]">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[var(--theme-accent)]" />
          Respuesta directa · Datos verificados
        </span>
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
          {keyMetricBadge ? (
            <span className="rounded-md border border-sky-200 bg-white px-2.5 py-1 font-bold text-[var(--theme-accent)] shadow-2xs">
              {keyMetricBadge}
            </span>
          ) : null}
          <time dateTime={dateModified} className="text-slate-500 font-medium">
            Act. {dateModified}
          </time>
        </div>
      </div>
      <p className="text-base leading-relaxed text-slate-900 font-medium">
        {directAnswer}
      </p>
    </aside>
  );
}
