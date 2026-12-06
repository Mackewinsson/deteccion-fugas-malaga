"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  CALCULATOR_PREFILL_EVENT,
  type CalculatorPrefillDetail,
} from "@/components/aeo/InteractiveCalculator";
import { nicheConfig } from "@/config/niche.config";

const TRUST_GUARANTEES = [
  "Localización exacta sin picar suelos ni paredes (±5 cm)",
  "Informe técnico pericial válido para seguro del hogar y comunidad",
  "Atención urgente en 24 h con equipos calibrados en Málaga",
];

export function LeadCaptureCta() {
  const { monetization, areaServed } = nicheConfig;
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState(areaServed[0] ?? "Málaga");
  const [details, setDetails] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  useEffect(() => {
    function onPrefill(event: Event) {
      const customEvent = event as CustomEvent<CalculatorPrefillDetail>;
      if (!customEvent.detail) return;
      if (customEvent.detail.city) setCity(customEvent.detail.city);
      if (customEvent.detail.details) setDetails(customEvent.detail.details);
      setStatus("idle");
    }

    window.addEventListener(CALCULATOR_PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(CALCULATOR_PREFILL_EVENT, onPrefill);
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("sending");

    if (monetization.webhookUrl) {
      try {
        const res = await fetch(monetization.webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            phone,
            city,
            details,
            sourceUrl: typeof window !== "undefined" ? window.location.href : "",
            timestamp: new Date().toISOString(),
          }),
        });
        if (!res.ok) throw new Error("Webhook error");
        setStatus("sent");
        return;
      } catch {
        setStatus("error");
        return;
      }
    }

    // Fallback cero-backend: abre WhatsApp con los datos estructurados del lead
    const text = encodeURIComponent(
      `Hola, solicito detección de fuga sin obras en ${city}.\nNombre: ${name}\nTeléfono: ${phone}\nDetalles: ${details}`
    );
    window.open(`https://wa.me/${monetization.whatsappNumber}?text=${text}`, "_blank", "noopener");
    setStatus("sent");
  }

  return (
    <section
      id="presupuesto"
      aria-labelledby="lead-capture-heading"
      className="bg-slate-50 border-t border-slate-200 py-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12 items-start">
          <div className="lg:col-span-5 min-w-0">
            <span className="inline-flex items-center rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-sky-800">
              Diagnóstico hidráulico en 24 h
            </span>
            <h2
              id="lead-capture-heading"
              className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900"
            >
              {monetization.ctaTitle}
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
              {monetization.ctaSubtitle}
            </p>

            <ul className="mt-6 space-y-3">
              {TRUST_GUARANTEES.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-slate-700">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--theme-accent)]"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                Cobertura directa en Málaga y Costa del Sol
              </p>
              <div className="flex flex-wrap gap-2">
                {areaServed.map((area) => (
                  <span
                    key={area}
                    className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 shadow-2xs"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 min-w-0 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-lg">
            {status === "sent" ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-xl border border-sky-200 bg-sky-50 p-5 text-sm text-slate-900 font-medium flex flex-wrap items-center justify-between gap-3"
              >
                <span>
                  Solicitud recibida. Un técnico especialista en detección de fugas en {city} se pondrá en contacto contigo.
                </span>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="min-h-[44px] inline-flex items-center px-3 text-xs font-bold text-[var(--theme-accent)] underline underline-offset-2 hover:text-[var(--theme-accent-hover)] cursor-pointer"
                >
                  Enviar otra consulta
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                aria-labelledby="lead-capture-heading"
                className="grid gap-4 sm:grid-cols-2"
              >
                <div className="min-w-0">
                  <label
                    htmlFor="lead-name"
                    className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-1.5"
                  >
                    Nombre
                  </label>
                  <input
                    id="lead-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej. Carlos"
                    className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-[var(--theme-accent)] focus:outline-none focus:ring-2 focus:ring-sky-600/20"
                  />
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="lead-phone"
                    className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-1.5"
                  >
                    Teléfono / WhatsApp
                  </label>
                  <input
                    id="lead-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="600 000 000"
                    className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-[var(--theme-accent)] focus:outline-none focus:ring-2 focus:ring-sky-600/20"
                  />
                </div>

                <div className="min-w-0 sm:col-span-2">
                  <label
                    htmlFor="lead-city"
                    className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-1.5"
                  >
                    Municipio
                  </label>
                  <select
                    id="lead-city"
                    name="city"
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

                <div className="min-w-0 sm:col-span-2">
                  <label
                    htmlFor="lead-details"
                    className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-1.5"
                  >
                    Tipo de fuga, síntomas y urgencia
                  </label>
                  <input
                    id="lead-details"
                    name="details"
                    type="text"
                    required
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Ej. Piscina pierde 3 cm/día o el contador gira cerrado"
                    className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-[var(--theme-accent)] focus:outline-none focus:ring-2 focus:ring-sky-600/20"
                  />
                </div>

                <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-2">
                  <p className="text-xs text-slate-500">
                    Sin spam · Sin compromiso · Diagnóstico con geófono y termografía
                  </p>
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="min-h-[44px] w-full sm:w-auto shrink-0 rounded-xl bg-[var(--theme-accent)] px-6 py-2.5 text-sm font-bold text-white hover:bg-[var(--theme-accent-hover)] transition-colors cursor-pointer disabled:opacity-50 shadow-xs"
                  >
                    {status === "sending" ? "Enviando..." : monetization.ctaButtonText}
                  </button>
                </div>

                {status === "error" ? (
                  <p role="alert" className="sm:col-span-2 text-xs font-medium text-red-600">
                    Error al enviar. Inténtalo de nuevo o contáctanos por WhatsApp.
                  </p>
                ) : null}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
