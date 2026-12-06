"use client";

import { useState } from "react";
import { nicheConfig } from "@/config/niche.config";

export const CALCULATOR_PREFILL_EVENT = "aeo:prefill-lead";

export interface CalculatorPrefillDetail {
  city: string;
  details: string;
}

export function InteractiveCalculator() {
  const { calculator, areaServed } = nicheConfig;
  const [units, setUnits] = useState<number>(calculator.defaultUnits);
  const [selectedId, setSelectedId] = useState<string>(calculator.options[0].id);
  const [city, setCity] = useState<string>(areaServed[0] ?? "Málaga");

  const activeOption =
    calculator.options.find((opt) => opt.id === selectedId) ?? calculator.options[0];

  const extraUnits = Math.max(0, units - 1);
  const minTotal = Math.round(activeOption.minPerUnit + extraUnits * activeOption.extraMinPerUnit);
  const maxTotal = Math.round(activeOption.maxPerUnit + extraUnits * activeOption.extraMaxPerUnit);
  const unitDisplay = units === 1 ? "1 circuito / zona" : `${units} circuitos / zonas`;

  function handlePrefill() {
    if (typeof window === "undefined") return;
    const detail: CalculatorPrefillDetail = {
      city,
      details: `${activeOption.label}, ${unitDisplay} (est. ${minTotal.toLocaleString("es-ES")}–${maxTotal.toLocaleString("es-ES")} €)`,
    };
    window.dispatchEvent(new CustomEvent<CalculatorPrefillDetail>(CALCULATOR_PREFILL_EVENT, { detail }));
  }

  return (
    <section
      id="calculadora"
      className="min-w-0 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 text-slate-900 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--theme-accent)]">
            Presupuesto orientativo inmediato
          </p>
          <h2 className="mt-1 text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
            {calculator.title}
          </h2>
        </div>
        <span className="rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-bold text-sky-800">
          Estimación instantánea
        </span>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="min-w-0">
          <label
            htmlFor="calc-option"
            className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-2"
          >
            Tipo de inmueble / fuga
          </label>
          <select
            id="calc-option"
            name="calcOption"
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm text-slate-900 focus:border-[var(--theme-accent)] focus:outline-none focus:ring-2 focus:ring-sky-600/20"
          >
            {calculator.options.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">{activeOption.notes}</p>
        </div>

        <div className="min-w-0">
          <label
            htmlFor="calc-units"
            className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-2"
          >
            Alcance: <span className="text-slate-900 text-sm font-extrabold">{unitDisplay}</span>
          </label>
          <div className="pt-2">
            <input
              id="calc-units"
              name="calcUnits"
              type="range"
              min={calculator.minUnits}
              max={calculator.maxUnits}
              step={1}
              value={units}
              onChange={(e) => setUnits(Number(e.target.value))}
              className="w-full h-2 accent-[var(--theme-accent)] cursor-pointer"
            />
          </div>
          <div className="flex justify-between text-xs font-medium text-slate-500 mt-2">
            <span>{calculator.minUnits} circuito</span>
            <span>{calculator.maxUnits} circuitos</span>
          </div>
        </div>

        <div className="min-w-0">
          <label
            htmlFor="calc-city"
            className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-2"
          >
            Municipio
          </label>
          <select
            id="calc-city"
            name="calcCity"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm text-slate-900 focus:border-[var(--theme-accent)] focus:outline-none focus:ring-2 focus:ring-sky-600/20"
          >
            {areaServed.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-xl border border-sky-200 bg-sky-50/70 p-4 sm:p-5">
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
            Rango orientativo en {city} ({unitDisplay})
          </p>
          <p className="text-2xl sm:text-3xl font-extrabold text-[var(--theme-accent)] mt-1">
            {minTotal.toLocaleString("es-ES")} € – {maxTotal.toLocaleString("es-ES")} €
          </p>
          <p className="text-xs text-slate-600 mt-1">
            IVA aparte · Incluye desplazamiento, inspección no destructiva y marcaje exacto
          </p>
        </div>
        <a
          href="#presupuesto"
          onClick={handlePrefill}
          className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[var(--theme-accent)] px-5 py-2.5 text-sm font-bold text-white hover:bg-[var(--theme-accent-hover)] transition-colors shrink-0 shadow-xs"
        >
          Pedir precio cerrado en {city}
        </a>
      </div>
    </section>
  );
}
