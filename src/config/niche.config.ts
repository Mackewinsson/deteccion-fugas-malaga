export interface CalculatorOption {
  id: string;
  label: string;
  minPerUnit: number;
  maxPerUnit: number;
  extraMinPerUnit: number;
  extraMaxPerUnit: number;
  notes: string;
}

const siteUrl = (
  process.env.SITE_URL || "https://fugasmalaga.com"
).replace(/\/+$/, "");

export const nicheConfig = {
  brandName: "DetecciónFugas Málaga",
  domain: siteUrl,
  language: "es",
  locale: "es_ES",
  tagline: "Localización exacta de fugas de agua sin obras en Málaga y Costa del Sol",
  description:
    "Guía técnica y precios reales para detectar fugas de agua sin picar en Málaga y Costa del Sol mediante geófono, termografía y gas trazador en viviendas, piscinas y comunidades.",
  author: {
    name: "Equipo Técnico DetecciónFugas Málaga",
    role: "Especialistas en diagnóstico hidráulico no destructivo",
    url: `${siteUrl}/`,
  },
  areaServed: [
    "Málaga",
    "Marbella",
    "Estepona",
    "Mijas",
    "Fuengirola",
    "Benalmádena",
    "Torremolinos",
    "Nerja",
    "Vélez-Málaga",
  ],
  monetization: {
    mode: "lead-gen" as "lead-gen" | "affiliate",
    /** Pon aquí tu webhook de n8n / Formspree / Make (o usa LEAD_WEBHOOK_URL en Coolify) */
    webhookUrl: process.env.LEAD_WEBHOOK_URL || "",
    /** Número sin '+' para fallback o botón directo de WhatsApp (o WHATSAPP_NUMBER en Coolify) */
    whatsappNumber: process.env.WHATSAPP_NUMBER || "34600000000",
    ctaTitle: "Solicita localización de fuga sin obras",
    ctaSubtitle:
      "Conectamos tu aviso con técnicos locales con geófono, cámara térmica y gas trazador. Atención urgente en 24 h e informe válido para seguros.",
    ctaButtonText: "Solicitar diagnóstico urgente",
  },
  calculator: {
    title: "Calculadora orientativa de detección de fuga sin obras",
    unitLabel: "circuito(s) / zona(s)",
    minUnits: 1,
    maxUnits: 4,
    defaultUnits: 1,
    options: [
      {
        id: "vivienda-bajante",
        label: "Vivienda o bajante (agua fría/caliente, baño, calefacción)",
        minPerUnit: 180,
        maxPerUnit: 320,
        extraMinPerUnit: 55,
        extraMaxPerUnit: 85,
        notes:
          "Geófono electroacústico, termografía infrarroja y prueba de estanqueidad sin romper alicatados.",
      },
      {
        id: "piscina",
        label: "Piscina privada (skimmers, impulsión, sumidero o vaso)",
        minPerUnit: 250,
        maxPerUnit: 450,
        extraMinPerUnit: 65,
        extraMaxPerUnit: 95,
        notes:
          "Pruebas de presión por circuito, gas trazador, geófono subacuático y cámara endoscópica.",
      },
      {
        id: "jardin-riego",
        label: "Jardín, riego o acometida exterior enterrada",
        minPerUnit: 220,
        maxPerUnit: 390,
        extraMinPerUnit: 60,
        extraMaxPerUnit: 90,
        notes:
          "Localización bajo césped, tierra o solera con gas trazador hidrógeno/nitrógeno y geófono.",
      },
      {
        id: "comunidad",
        label: "Comunidad de propietarios (montantes, garaje, aljibe)",
        minPerUnit: 320,
        maxPerUnit: 620,
        extraMinPerUnit: 90,
        extraMaxPerUnit: 140,
        notes:
          "Correlador acústico, gas trazador e informe técnico detallado para aseguradora o administrador.",
      },
    ] satisfies CalculatorOption[],
  },
  navLinks: [
    { label: "Precios Málaga", href: "/precios/cuanto-cuesta-detectar-fuga-agua-malaga/" },
    { label: "Piscinas", href: "/servicios/deteccion-fugas-piscinas-sin-obras/" },
    { label: "Geófono vs Gas", href: "/tecnologias/geofono-vs-termografia-vs-gas-trazador/" },
    { label: "Informe Seguro", href: "/guias/informe-fuga-agua-seguro-hogar/" },
    { label: "Marbella", href: "/zonas/marbella/" },
    { label: "Blog", href: "/blog/" },
  ],
};
