import type { ComparisonTableData } from "@/types/seo";

interface ComparisonTableProps {
  table: ComparisonTableData;
}

export function ComparisonTable({ table }: ComparisonTableProps) {
  return (
    <section id="comparativa" className="min-w-0">
      <div
        tabIndex={0}
        role="region"
        aria-labelledby="comparison-table-caption"
        className="w-full max-w-full overflow-x-auto overscroll-x-contain rounded-2xl border border-slate-200 bg-white shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-accent)]"
      >
        <table className="min-w-full border-collapse text-left text-sm">
          <caption
            id="comparison-table-caption"
            className="border-b border-slate-200 bg-white px-5 py-4 text-left text-lg font-extrabold tracking-tight text-slate-900"
          >
            {table.caption}
          </caption>
          <thead className="bg-slate-100 text-xs font-bold uppercase tracking-wide text-slate-700 border-b border-slate-200">
            <tr>
              {table.headers.map((header) => (
                <th key={header} scope="col" className="px-5 py-3.5 font-bold whitespace-nowrap">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {table.rows.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className={
                  row.highlighted
                    ? "bg-sky-50/70 font-medium text-slate-900"
                    : "bg-white hover:bg-slate-50 text-slate-600 transition-colors"
                }
              >
                {row.cells.map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    className={`px-5 py-3.5 ${
                      cellIndex === 0 ? "font-semibold text-slate-900" : ""
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.footnote ? (
        <p className="mt-2.5 text-xs text-slate-600">{table.footnote}</p>
      ) : null}
    </section>
  );
}
