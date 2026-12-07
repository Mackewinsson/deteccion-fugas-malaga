import type { NichePageData } from "@/types/seo";

const AREA_SERVED_ALL = [
  "Málaga",
  "Marbella",
  "Estepona",
  "Mijas",
  "Fuengirola",
  "Benalmádena",
  "Torremolinos",
  "Nerja",
  "Vélez-Málaga",
];

export const homePageData: NichePageData = {
  slug: "",
  title: "Detección de Fugas de Agua sin Obras en Málaga: Precios 2026",
  metaDescription:
    "Precios reales para detectar fugas de agua sin picar en Málaga y Costa del Sol. Geófono, termografía y gas trazador en viviendas, piscinas y comunidades + calculadora.",
  kicker: "Diagnóstico Hidráulico No Destructivo · Málaga y Costa del Sol",
  h1: "Detección de fugas de agua sin obras en Málaga: precios reales y tecnologías",
  keyMetricBadge: "180 € – 480 € · Localización en 1–3 h",
  directAnswer:
    "Detectar una fuga de agua sin obras en Málaga cuesta entre 180 € y 480 € (IVA aparte), según el inmueble y la tecnología: desde 180–320 € en vivienda o bajante con geófono y termografía, 220–390 € en jardín o acometida con gas trazador, y 250–450 € en piscinas privadas. El diagnóstico localiza el punto exacto con un margen de 5 cm en 1–3 horas sin picar.",
  datePublished: "2026-12-06",
  dateModified: "2026-12-06",
  breadcrumbs: [{ label: "Inicio", href: "/" }],
  showCalculator: true,
  serviceOffer: {
    name: "Detección de fugas de agua sin obras en Málaga",
    description:
      "Localización exacta de fugas ocultas mediante geófono electroacústico, termografía infrarroja, gas trazador y pruebas de estanqueidad en viviendas, piscinas y comunidades.",
    lowPrice: 180,
    highPrice: 620,
    priceCurrency: "EUR",
    unitText: "servicio",
    areaServed: AREA_SERVED_ALL,
  },
  comparisonTable: {
    caption: "Precios orientativos de detección de fugas sin obras en Málaga (2026)",
    headers: [
      "Tipo de instalación",
      "Precio medio",
      "Tecnología principal",
      "Tiempo de diagnóstico",
      "¿Requiere picar?",
    ],
    rows: [
      {
        cells: [
          "Vivienda / Baño / Calefacción",
          "180 – 320 €",
          "Geófono + Termografía",
          "1 – 2 horas",
          "No (marcaje exacto)",
        ],
        highlighted: true,
      },
      {
        cells: [
          "Piscina privada (circuitos y vaso)",
          "250 – 450 €",
          "Presión + Gas trazador + Geófono",
          "2 – 3 horas",
          "No (sin vaciar)",
        ],
        highlighted: true,
      },
      {
        cells: [
          "Jardín / Riego / Acometida exterior",
          "220 – 390 €",
          "Gas trazador + Geófono",
          "1,5 – 3 horas",
          "No",
        ],
      },
      {
        cells: [
          "Comunidad / Montantes / Garaje",
          "320 – 620 €",
          "Correlador + Gas trazador + Cámara",
          "2 – 4 horas",
          "No",
        ],
      },
    ],
    footnote:
      "Precios orientativos IVA aparte en Málaga capital y Costa del Sol. Incluyen desplazamiento estándar y marcaje del punto de rotura.",
  },
  sections: [
    {
      heading: "¿Por qué localizar una fuga con geófono antes de llamar a un albañil?",
      paragraphs: [
        "Un fontanero convencional sin instrumentación electrónica suele buscar la humedad abriendo catas en paredes o suelos hasta dar con el poro. En Málaga, levantar y reponer un baño de gres porcelánico o una solera de terraza por una cata mal ubicada cuesta entre 650 € y 2.200 € adicionales en albañilería.",
        "La detección electrónica no destructiva combina tres sensores complementarios (acústico, térmico y gas trazador) para acotar la pérdida en un radio inferior a 5–10 cm. Así, la reparación posterior se limita a abrir una única baldosa o un tramo mínimo de jardín.",
      ],
      bullets: [
        "Contador que gira con todos los grifos cerrados: suele indicar fuga en red de presión o acometida.",
        "Caldera que pierde presión a diario: apunta a microfuga en circuito de calefacción o suelo radiante.",
        "Descenso de más de 2 cm/día en piscina fuera de evaporación normal: fuga en skimmers, impulsión o vaso.",
        "Humedad capilar persistente o factura disparada de EMASA / Acosol: base válida para solicitar bonificación tras reparar.",
      ],
    },
    {
      heading: "Cobertura urgente en Málaga capital y toda la Costa del Sol",
      paragraphs: [
        "Los avisos urgentes en viviendas habitadas, locales comerciales y comunidades se atienden habitualmente en el mismo día o en menos de 24 horas en Málaga, Torremolinos, Benalmádena, Fuengirola, Mijas, Marbella, Estepona, Nerja y Vélez-Málaga.",
      ],
    },
  ],
  howTo: {
    title: "Qué hacer paso a paso si sospechas una fuga de agua oculta",
    totalTimeIso: "PT2H",
    steps: [
      {
        name: "Haz la prueba del contador durante 2 horas",
        text: "Cierra todos los grifos, lavadoras y llaves de llenado de cisternas o piscina. Fotografía los litros del contador y vuelve a comprobarlo tras 2 horas sin consumo.",
        duration: "PT120M",
      },
      {
        name: "Aísla por llaves de paso",
        text: "Cierra primero la llave general interior, luego la de agua caliente o caldera y por último el riego exterior para saber qué circuito provoca el giro del contador.",
        duration: "PT15M",
      },
      {
        name: "Solicita diagnóstico con geófono, termografía o gas trazador",
        text: "Un técnico especialista presuriza cada tramo por separado y marca exactamente la baldosa o punto de tierra donde intervenir sin demoliciones innecesarias.",
        duration: "PT2H",
      },
      {
        name: "Pide informe técnico para seguro y compañía de agua",
        text: "Conserva el informe con fotografías térmicas y factura de reparación para reclamar la cobertura de localización al seguro del hogar y la devolución por fuga oculta.",
        duration: "PT30M",
      },
    ],
  },
  faqs: [
    {
      question: "¿Cuánto cobra un fontanero o técnico por detectar una fuga de agua en Málaga?",
      answer:
        "La localización sin obras cuesta entre 180 € y 320 € en una vivienda habitual, entre 220 € y 390 € en jardín o acometida exterior, y entre 250 € y 450 € en piscinas privadas. El precio exacto depende del número de circuitos a comprobar y de si se necesita gas trazador o informe pericial para el seguro.",
    },
    {
      question: "¿Cuánto cuesta un geófono para detectar fugas de agua?",
      answer:
        "Un geófono profesional con filtro digital de frecuencias cuesta entre 3.500 € y 14.000 € (equipos como SebaKMT, Gutermann o Fuji Tecom). Por ello resulta mucho más rentable contratar una inspección puntual (180–320 €) que comprar equipos domésticos baratos que no discriminan ruido ambiental.",
    },
    {
      question: "¿Se garantiza localizar el punto exacto sin romper nada?",
      answer:
        "Sí, durante la fase de detección no se pica ni se levanta el suelo. Las técnicas acústicas, térmicas y de gas trazador marcan la ubicación exacta de la fuga con una precisión habitual de 5 a 15 cm para abrir solo el punto de reparación.",
    },
    {
      question: "¿Cubre el seguro del hogar la detección de la fuga?",
      answer:
        "La gran mayoría de pólizas multirriesgo de hogar y comunidades cubren los gastos de búsqueda y localización de fugas ocultas (normalmente hasta 300–1.500 € por siniestro), siempre que exista un daño o rotura en tubería privativa y se aporte informe técnico.",
    },
  ],
  relatedSlugs: [
    "precios/cuanto-cuesta-detectar-fuga-agua-malaga",
    "servicios/deteccion-fugas-piscinas-sin-obras",
    "tecnologias/geofono-vs-termografia-vs-gas-trazador",
    "guias/informe-fuga-agua-seguro-hogar",
  ],
};

interface ZoneConfig {
  slug: string;
  city: string;
  subtitleAreas: string;
  waterUtility: string;
  localContext: string;
  priceRange: string;
  lowPrice: number;
  highPrice: number;
  directAnswer: string;
}

const ZONES: ZoneConfig[] = [
  {
    slug: "marbella",
    city: "Marbella",
    subtitleAreas: "Puerto Banús, Nueva Andalucía, San Pedro Alcántara y Elviria",
    waterUtility: "Hidralia",
    localContext:
      "villas con piscinas desbordantes, suelos radiantes hidráulicos, riego automático en parcelas grandes y tuberías de cobre o multicapa bajo mármol travertino",
    priceRange: "200 € – 520 €",
    lowPrice: 200,
    highPrice: 520,
    directAnswer:
      "Detectar una fuga de agua sin obras en Marbella cuesta entre 200 € y 520 € (IVA aparte): 200–340 € en viviendas o suelos radiantes, 240–420 € en jardines y acometidas, y 270–490 € en piscinas privadas de Nueva Andalucía, Puerto Banús o Elviria. La inspección con geófono, termografía y gas trazador evita levantar mármol o tarima.",
  },
  {
    slug: "estepona",
    city: "Estepona",
    subtitleAreas: "Cancelada, Nueva Milla de Oro, Valle Romano y Casco Urbano",
    waterUtility: "Hidralia",
    localContext:
      "residenciales de nueva construcción, chalets con piscina en Cancelada y redes enterradas sometidas a presión elevada en la Nueva Milla de Oro",
    priceRange: "190 € – 490 €",
    lowPrice: 190,
    highPrice: 490,
    directAnswer:
      "El precio de detectar una fuga de agua sin picar en Estepona oscila entre 190 € y 490 € según el tipo de red: 190–330 € en pisos o adosados con termografía y geófono, 230–400 € en tuberías enterradas de jardín y 260–460 € en piscinas de la Nueva Milla de Oro o Cancelada, con respuesta urgente en menos de 24 h.",
  },
  {
    slug: "mijas",
    city: "Mijas",
    subtitleAreas: "Mijas Costa, Las Lagunas, La Cala de Mijas y Mijas Pueblo",
    waterUtility: "Acosol / Hidralia",
    localContext:
      "urbanizaciones en ladera con alta presión hidráulica, piscinas comunitarias y viviendas unifamiliares en La Cala de Mijas y Calahonda",
    priceRange: "185 € – 480 €",
    lowPrice: 185,
    highPrice: 480,
    directAnswer:
      "Localizar una fuga de agua sin obras en Mijas cuesta entre 185 € y 480 €: desde 185–320 € en viviendas de Las Lagunas o La Cala mediante geófono y cámara térmica, 225–390 € en acometidas de chalets en Mijas Pueblo y 255–455 € en piscinas de Mijas Costa. El informe técnico facilita tramitar reclamaciones por exceso de consumo.",
  },
  {
    slug: "fuengirola",
    city: "Fuengirola",
    subtitleAreas: "Los Boliches, Torreblanca, Carvajal y Centro",
    waterUtility: "Gestagua",
    localContext:
      "edificios de apartamentos con bajantes antiguas de fibrocemento o PVC, montantes comunitarios en Los Boliches y terrazas sobre locales comerciales",
    priceRange: "180 € – 470 €",
    lowPrice: 180,
    highPrice: 470,
    directAnswer:
      "Detectar una fuga de agua sin picar en Fuengirola cuesta entre 180 € y 470 € (IVA aparte): 180–315 € en pisos, baños y terrazas de Los Boliches o Torreblanca, 250–445 € en piscinas y 320–600 € en bajantes y montantes de comunidades de propietarios. En 1–3 horas se marca el punto exacto sin dañar el alicatado.",
  },
  {
    slug: "benalmadena",
    city: "Benalmádena",
    subtitleAreas: "Arroyo de la Miel, Benalmádena Costa, Torrequebrada y Pueblo",
    waterUtility: "Emabesa",
    localContext:
      "complejos residenciales en desnivel en Torrequebrada, piscinas sobre garajes y viviendas en Arroyo de la Miel con filtraciones hacia vecinos inferiores",
    priceRange: "180 € – 480 €",
    lowPrice: 180,
    highPrice: 480,
    directAnswer:
      "En Benalmádena, localizar una fuga de agua sin obras cuesta entre 180 € y 480 €: 180–320 € en viviendas de Arroyo de la Miel, 220–390 € en redes exteriores y 250–455 € en piscinas de Torrequebrada o Benalmádena Costa. Combinamos termografía, trazadores fluorescentes y geófono para emitir informe válido para aseguradoras y Emabesa.",
  },
  {
    slug: "nerja",
    city: "Nerja",
    subtitleAreas: "Burriana, Capistrano, Maro y Fuente del Badén",
    waterUtility: "Aguas de Narixa",
    localContext:
      "villas turísticas con piscina en Capistrano y Fuente del Badén, tuberías exteriores en terreno calizo y bajantes en casas tradicionales del centro",
    priceRange: "195 € – 510 €",
    lowPrice: 195,
    highPrice: 510,
    directAnswer:
      "Detectar una fuga de agua sin obras en Nerja cuesta entre 195 € y 510 € incluyendo desplazamiento a la Axarquía oriental: 195–335 € en vivienda interior, 235–410 € en parcelas o acometidas de Capistrano y Maro, y 265–480 € en piscinas turísticas mediante pruebas neumáticas y gas trazador sin necesidad de vaciar el vaso.",
  },
  {
    slug: "velez-malaga",
    city: "Vélez-Málaga",
    subtitleAreas: "Torre del Mar, Caleta de Vélez, Chilches y Almayate",
    waterUtility: "Aqualia",
    localContext:
      "pisos de playa en Torre del Mar, chalets con riego y piscina en Chilches o Caleta de Vélez y fincas con acometidas largas de polietileno",
    priceRange: "185 € – 490 €",
    lowPrice: 185,
    highPrice: 490,
    directAnswer:
      "Localizar una fuga de agua sin picar en Vélez-Málaga y Torre del Mar cuesta entre 185 € y 490 €: 185–325 € en viviendas y bajantes, 225–395 € en acometidas largas de fincas o jardines en Chilches y Almayate con gas trazador, y 255–460 € en piscinas privadas. El diagnóstico acota la avería en el mismo día.",
  },
];

function buildZonePage(zone: ZoneConfig): NichePageData {
  return {
    slug: `zonas/${zone.slug}`,
    title: `Detección de Fugas de Agua en ${zone.city} sin Obras: Precios 2026`,
    metaDescription: `Precios y servicio de localización de fugas de agua sin picar en ${zone.city} (${zone.subtitleAreas}). Geófono, termografía y gas trazador en viviendas y piscinas.`,
    kicker: `Cobertura Local Urgente · ${zone.city} y Costa del Sol`,
    h1: `Detección de fugas de agua sin obras en ${zone.city}: precios y diagnóstico`,
    keyMetricBadge: `${zone.priceRange} en ${zone.city} · 24 h`,
    directAnswer: zone.directAnswer,
    datePublished: "2026-12-06",
    dateModified: "2026-12-06",
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: zone.city, href: `/zonas/${zone.slug}/` },
    ],
    showCalculator: true,
    serviceOffer: {
      name: `Detección de fugas de agua sin obras en ${zone.city}`,
      description: `Localización no destructiva con geófono, termografía y gas trazador en ${zone.city} (${zone.subtitleAreas}).`,
      lowPrice: zone.lowPrice,
      highPrice: zone.highPrice,
      priceCurrency: "EUR",
      unitText: "servicio",
      areaServed: [zone.city, "Málaga"],
    },
    comparisonTable: {
      caption: `Tarifas orientativas de localización de fugas sin obras en ${zone.city}`,
      headers: [
        "Escenario en " + zone.city,
        "Precio orientativo",
        "Equipos empleados",
        "Tiempo estimado",
      ],
      rows: [
        {
          cells: [
            "Vivienda / Baño / Suelo radiante",
            `${zone.lowPrice} – ${zone.lowPrice + 140} €`,
            "Geófono + Termografía FLIR",
            "1 – 2 horas",
          ],
          highlighted: true,
        },
        {
          cells: [
            "Piscina privada (skimmers / impulsión)",
            `${zone.lowPrice + 70} – ${zone.highPrice - 30} €`,
            "Presión + Gas trazador + Geófono",
            "2 – 3 horas",
          ],
          highlighted: true,
        },
        {
          cells: [
            "Jardín / Acometida enterrada",
            `${zone.lowPrice + 40} – ${zone.lowPrice + 200} €`,
            "Gas trazador + Geófono exterior",
            "1,5 – 3 horas",
          ],
        },
        {
          cells: [
            "Comunidad / Bajante / Garaje",
            `320 – 620 €`,
            "Correlador + Trazador + Endoscopia",
            "2 – 4 horas",
          ],
        },
      ],
      footnote: `Precios orientativos en ${zone.city} (${zone.subtitleAreas}), IVA aparte.`,
    },
    sections: [
      {
        heading: `Averías frecuentes atendidas en ${zone.city}`,
        paragraphs: [
          `En ${zone.city} y núcleos como ${zone.subtitleAreas}, la mayoría de avisos corresponden a ${zone.localContext}. La combinación de presiones altas en red y dilataciones térmicas provoca poros ocultos que no afloran en superficie hasta semanas después.`,
          `Emitir un informe técnico tras la localización es especialmente útil para presentar reclamaciones de daños por agua ante el seguro o solicitar revisión de factura por fuga oculta ante ${zone.waterUtility}.`,
        ],
      },
    ],
    howTo: {
      title: `Protocolo de inspección sin obras en ${zone.city}`,
      totalTimeIso: "PT2H",
      steps: [
        {
          name: "Sectorización de circuitos y lectura de contador",
          text: `Aislamos el circuito afectado (agua fría, ACS, calefacción, riego o piscina) en tu inmueble de ${zone.city} sin cortar innecesariamente toda la finca.`,
          duration: "PT20M",
        },
        {
          name: "Barrido termográfico y escucha acústica",
          text: "Rastreamos paredes, soleras y suelos radiantes con cámara infrarroja y geófono digital para detectar anomalías de temperatura o vibración.",
          duration: "PT45M",
        },
        {
          name: "Inyección de gas trazador y marcaje exacto",
          text: "Cuando la fuga es silenciosa o en tubería de polietileno/PVC enterrada, introducimos gas trazador inocuo para señalar el punto exacto con margen de 5 cm.",
          duration: "PT45M",
        },
      ],
    },
    faqs: [
      {
        question: `¿Cuánto tarda en acudir un técnico de fugas en ${zone.city}?`,
        answer: `Para avisos en ${zone.city} (${zone.subtitleAreas}) el tiempo habitual de respuesta es de menos de 24 horas, con atención prioritaria en el mismo día cuando existe corte de agua o filtración activa hacia un vecino.`,
      },
      {
        question: `¿Sirve el informe técnico para ${zone.waterUtility} y mi seguro de hogar?`,
        answer: `Sí. Se entrega parte técnico con fotografías térmicas, método de detección, croquis del punto exacto de fuga y datos de presión para adjuntar a tu compañía aseguradora o solicitar regularización por fuga oculta en ${zone.waterUtility}.`,
      },
      {
        question: `¿Hay que vaciar la piscina para detectar la fuga en ${zone.city}?`,
        answer:
          "No. Las pruebas de estanqueidad en skimmers, impulsión y limpiafondos, así como la inyección de gas trazador y la inspección subacuática, se realizan con el vaso lleno para mantener la presión hidrostática real.",
      },
    ],
    relatedSlugs: [
      "precios/cuanto-cuesta-detectar-fuga-agua-malaga",
      "servicios/deteccion-fugas-piscinas-sin-obras",
      "guias/informe-fuga-agua-seguro-hogar",
    ],
  };
}

export const nichePages: NichePageData[] = [
  {
    slug: "precios/cuanto-cuesta-detectar-fuga-agua-malaga",
    title: "Cuánto Cuesta Detectar una Fuga de Agua en Málaga (Tarifas 2026)",
    metaDescription:
      "Desglose de precios reales para localizar fugas de agua sin obras en Málaga: tarifas de geófono, gas trazador, piscinas, urgencias 24 h e informe pericial.",
    kicker: "Tarifas Verificadas · Málaga y Costa del Sol",
    h1: "¿Cuánto cuesta detectar una fuga de agua sin obras en Málaga en 2026?",
    keyMetricBadge: "180 € – 620 € · Sin romper suelo",
    directAnswer:
      "El precio de detectar una fuga de agua sin picar en Málaga oscila entre 180 € y 620 € según la complejidad de la red: vivienda interior (180–320 €), acometida o riego enterrado (220–390 €), piscina privada (250–450 €) y comunidades de propietarios (320–620 €). Las urgencias nocturnas o festivas añaden un suplemento de 60–120 €, mientras que el informe para el seguro suele costar 45–90 €.",
    datePublished: "2026-12-06",
    dateModified: "2026-12-06",
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "Precios Málaga", href: "/precios/cuanto-cuesta-detectar-fuga-agua-malaga/" },
    ],
    showCalculator: true,
    serviceOffer: {
      name: "Tarifa de detección de fugas de agua en Málaga",
      description:
        "Servicio profesional de localización hidráulica no destructiva para viviendas, piscinas, parcelas y comunidades en la provincia de Málaga.",
      lowPrice: 180,
      highPrice: 620,
      priceCurrency: "EUR",
      unitText: "servicio",
      areaServed: AREA_SERVED_ALL,
    },
    comparisonTable: {
      caption: "Desglose de precios por tipo de servicio y suplementos habituales en Málaga",
      headers: ["Concepto / Servicio", "Rango de precio", "Qué incluye", "Cuándo aplica"],
      rows: [
        {
          cells: [
            "Detección estándar en vivienda",
            "180 – 320 €",
            "Desplazamiento, geófono, termografía y marcaje",
            "Baños, cocinas, bajantes o calefacción",
          ],
          highlighted: true,
        },
        {
          cells: [
            "Detección en acometida o jardín",
            "220 – 390 €",
            "Gas trazador + geófono exterior en parcela",
            "Tubería enterrada tras el contador",
          ],
        },
        {
          cells: [
            "Detección completa en piscina",
            "250 – 450 €",
            "Pruebas de presión, gas trazador y geófono",
            "Pérdida > 1,5–2 cm/día en vaso o tuberías",
          ],
          highlighted: true,
        },
        {
          cells: [
            "Informe técnico para seguro / EMASA",
            "45 – 90 €",
            "Memoria fotográfica, croquis y diagnóstico",
            "Reclamación a póliza o bonificación de agua",
          ],
        },
        {
          cells: [
            "Suplemento urgencia noche / festivo",
            "+60 – 120 €",
            "Desplazamiento prioritario fuera de horario",
            "Roturas activas con daños a terceros",
          ],
        },
      ],
      footnote: "Importes orientativos sin IVA. Si la red es compleja (> 3 circuitos), puede incrementarse por tiempo de prueba.",
    },
    sections: [
      {
        heading: "¿Por qué varía el presupuesto entre un caso y otro?",
        paragraphs: [
          "No es lo mismo escuchar una fuga de agua fría a 4 bares bajo una baldosa de cocina (donde el geófono la capta en 30 minutos) que localizar un poro de 1 litro/hora en una tubería de polietileno enterrada a 80 cm en un jardín con ruido de tráfico.",
          "Los tres factores que determinan el precio final son: el número de circuitos independientes a presurizar, el material y profundidad de la tubería (el plástico atenúa el sonido y requiere gas trazador), y la necesidad de emitir un informe pericial formal.",
        ],
      },
      {
        heading: "¿El precio de la detección incluye la reparación posterior?",
        paragraphs: [
          "Habitualmente se facturan por separado: la localización garantiza encontrar el punto exacto sin destrozar la vivienda, mientras que la reparación (abrir una baldosa, sustituir el manguito o cambiar la pieza) suele presupuestarse aparte entre 120 € y 380 € según accesibilidad.",
        ],
      },
    ],
    howTo: {
      title: "Cómo pedir un presupuesto cerrado sin sorpresas",
      totalTimeIso: "PT15M",
      steps: [
        {
          name: "Indica el síntoma principal",
          text: "Confirma si gira el contador estando cerrado, si baja la presión de la caldera o si hay mancha de humedad continua.",
          duration: "PT5M",
        },
        {
          name: "Especifica el tipo de inmueble y municipio",
          text: "Detalla si se trata de un piso, chalet con jardín, piscina o comunidad en Málaga o Costa del Sol.",
          duration: "PT5M",
        },
        {
          name: "Confirma si necesitas informe para aseguradora",
          text: "Avisarlo antes de la visita permite al técnico documentar presiones y termografías desde el primer minuto.",
          duration: "PT5M",
        },
      ],
    },
    faqs: [
      {
        question: "¿Qué pasa si finalmente no se detecta ninguna fuga en la instalación?",
        answer:
          "El técnico cobra únicamente la tarifa de inspección y pruebas de estanqueidad realizadas, y entrega un certificado confirmando que las tuberías a presión son estancas (útil cuando el origen es una junta de ducha o condensación).",
      },
      {
        question: "¿Es más barato que llamar a un fontanero tradicional?",
        answer:
          "Cuando la fuga está oculta, sí: un fontanero sin equipos acústicos o térmicos puede tardar horas picando paredes o suelos a ciegas, multiplicando el coste posterior de albañilería y azulejos.",
      },
    ],
    relatedSlugs: [
      "tecnologias/geofono-vs-termografia-vs-gas-trazador",
      "servicios/deteccion-fugas-piscinas-sin-obras",
      "guias/informe-fuga-agua-seguro-hogar",
    ],
  },
  {
    slug: "servicios/deteccion-fugas-piscinas-sin-obras",
    title: "Detección de Fugas en Piscinas sin Obras en Málaga: Precios 2026",
    metaDescription:
      "Cómo detectar una fuga en tu piscina sin vaciar el vaso ni picar la playa en Málaga y Costa del Sol. Precios de pruebas de presión, gas trazador y geófono.",
    kicker: "Servicio Especializado · Piscinas Privadas y Comunitarias",
    h1: "Detección de fugas en piscinas sin obras en Málaga: precios y método",
    keyMetricBadge: "250 € – 450 € · Sin vaciar la piscina",
    directAnswer:
      "Detectar una fuga en una piscina sin vaciar ni picar el vaso cuesta en Málaga entre 250 € y 450 € para circuitos estándar de skimmers, impulsión y sumidero, y hasta 550–650 € si incluye revisión de focos, coronación y gresite con buceo o endoscopia. Mediante pruebas de presión neumática, gas trazador y geófono subacuático se acota la pérdida de agua en menos de 3 horas.",
    datePublished: "2026-12-06",
    dateModified: "2026-12-06",
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "Fugas en Piscinas", href: "/servicios/deteccion-fugas-piscinas-sin-obras/" },
    ],
    showCalculator: true,
    serviceOffer: {
      name: "Detección de fugas en piscinas sin obras en Málaga",
      description:
        "Localización de pérdidas de agua en skimmers, tuberías de impulsión, limpiafondos, sumidero, focos y vaso sin vaciar ni romper el pavimento perimetral.",
      lowPrice: 250,
      highPrice: 650,
      priceCurrency: "EUR",
      unitText: "piscina",
      areaServed: AREA_SERVED_ALL,
    },
    comparisonTable: {
      caption: "Diagnóstico de fugas en piscinas: origen más frecuente y método de detección",
      headers: [
        "Elemento de la piscina",
        "Frecuencia de avería",
        "Prueba específica",
        "¿Hay que picar para detectar?",
      ],
      rows: [
        {
          cells: [
            "Tuberías de skimmers / impulsión / limpiafondos",
            "Muy alta (~60 %)",
            "Presión neumática + Gas trazador + Geófono",
            "No",
          ],
          highlighted: true,
        },
        {
          cells: [
            "Pasamuros de focos LED o boquillas",
            "Media (~20 %)",
            "Test de tinta fluorescente + Buceo técnico",
            "No",
          ],
        },
        {
          cells: [
            "Válvula selectora / depuradora",
            "Media (~10 %)",
            "Inspección visual de desagüe y juntas",
            "No",
          ],
        },
        {
          cells: [
            "Grieta estructural en vaso o sumidero",
            "Baja (~10 %)",
            "Prueba de nivel + Geófono subacuático + Tinte",
            "No",
          ],
        },
      ],
      footnote: "En el 80 % de piscinas en Málaga y Marbella la fuga está en un codo o unión de PVC enterrado bajo la playa.",
    },
    sections: [
      {
        heading: "¿Evaporación de verano en Málaga o fuga real?",
        paragraphs: [
          "Con el calor y el terral o viento de poniente en Málaga, una piscina descubierta pierde de forma natural entre 3 y 6 mm de lámina de agua al día por evaporación. Cuando el descenso supera 1,5–2 cm cada 24 horas o se acelera con la bomba encendida, existe una fuga mecánica o estructural.",
          "Antes de contratar una detección profesional puedes realizar el test del cubo durante 24 horas: si el nivel exterior baja claramente más que el agua dentro del cubo, hay pérdida.",
        ],
      },
      {
        heading: "Ventajas de localizar antes de levantar la playa de la piscina",
        paragraphs: [
          "Las tuberías de PVC flexible o rígido alrededor del vaso suelen fallar por asentamientos del terreno junto a los codos de los skimmers o boquillas. Con gas trazador y geófono se marca la baldosa exacta del solárium donde está la rotura, evitando levantar todo el perímetro.",
        ],
      },
    ],
    howTo: {
      title: "Cómo confirmar una fuga en tu piscina antes de la visita técnica",
      totalTimeIso: "PT24H",
      steps: [
        {
          name: "Realiza la prueba del cubo de 24 horas",
          text: "Coloca un cubo lleno hasta 3 cm del borde sobre el primer escalón de la piscina, marca ambos niveles con cinta y compara al día siguiente.",
          duration: "PT24H",
        },
        {
          name: "Comprueba si pierde más con filtración encendida o parada",
          text: "Si baja más rápido con la depuradora en marcha, la fuga suele estar en el circuito de impulsión o en la válvula selectora hacia desagüe.",
          duration: "PT24H",
        },
        {
          name: "Solicita prueba de estanqueidad por circuitos",
          text: "El técnico tapona skimmers, fondo e impulsión uno a uno desde la caseta y mide caída de presión para aislar el tubo exacto.",
          duration: "PT2H",
        },
      ],
    },
    faqs: [
      {
        question: "¿Cuánto cuesta detectar una fuga en una piscina sin obras en Málaga?",
        answer:
          "El diagnóstico completo de circuitos y vaso en una piscina privada de Málaga o Costa del Sol cuesta entre 250 € y 450 € en la mayoría de casos, o hasta 550–650 € en piscinas grandes, desbordantes o con inspección subacuática adicional.",
      },
      {
        question: "¿Es necesario vaciar la piscina antes de que vaya el técnico?",
        answer:
          "No, nunca vacíes la piscina salvo indicación expresa. El peso del agua mantiene estable el vaso y permite realizar pruebas de nivel, presión y tintas trazadoras con total fiabilidad.",
      },
    ],
    relatedSlugs: [
      "precios/cuanto-cuesta-detectar-fuga-agua-malaga",
      "tecnologias/geofono-vs-termografia-vs-gas-trazador",
      "zonas/marbella",
    ],
  },
  {
    slug: "tecnologias/geofono-vs-termografia-vs-gas-trazador",
    title: "Geófono vs Termografía vs Gas Trazador: Comparativa Técnica",
    metaDescription:
      "Diferencias reales entre geófono, cámara termográfica y gas trazador para localizar fugas de agua sin obras. Precios, precisión y cuándo usar cada equipo.",
    kicker: "Comparativa Tecnológica · Precisión y Costes",
    h1: "Geófono vs termografía vs gas trazador: qué tecnología detecta cada fuga",
    keyMetricBadge: "Margen de 5–15 cm · Precisión > 95 %",
    directAnswer:
      "Un servicio profesional con geófono electroacústico cuesta 180–300 €, la termografía infrarroja 160–260 € y el gas trazador (hidrógeno/nitrógeno) 240–420 €, mientras que un equipo profesional nuevo vale entre 3.500 € y 14.000 €. La termografía detecta humedad y agua caliente superficial; el geófono capta fugas a presión en tubería rígida; y el gas trazador localiza microfugas en plástico, jardín y piscinas.",
    datePublished: "2026-12-06",
    dateModified: "2026-12-06",
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "Geófono vs Termografía vs Gas", href: "/tecnologias/geofono-vs-termografia-vs-gas-trazador/" },
    ],
    showCalculator: false,
    serviceOffer: {
      name: "Localización multitécnica de fugas en Málaga",
      description:
        "Inspección combinada con geófono digital, cámara termográfica de alta resolución y gas trazador homologado.",
      lowPrice: 180,
      highPrice: 420,
      priceCurrency: "EUR",
      unitText: "servicio",
      areaServed: AREA_SERVED_ALL,
    },
    comparisonTable: {
      caption: "Comparativa técnica de tecnologías de detección de fugas sin obras",
      headers: [
        "Tecnología",
        "Coste del servicio",
        "Mejor uso",
        "Limitación principal",
        "Precisión",
      ],
      rows: [
        {
          cells: [
            "Geófono electroacústico",
            "180 – 300 €",
            "Tubería rígida a presión (cobre/hierro) bajo suelo",
            "Pierde eficacia en PVC, tierra blanda o goteo sin presión",
            "± 10 cm",
          ],
          highlighted: true,
        },
        {
          cells: [
            "Termografía infrarroja",
            "160 – 260 €",
            "Agua caliente (ACS), suelo radiante, manchas ocultas",
            "No ve tuberías frías enterradas a > 15 cm",
            "± 15 cm",
          ],
        },
        {
          cells: [
            "Gas trazador (95 % N2 + 5 % H2)",
            "240 – 420 €",
            "Microfugas en PVC/PEX, jardines y piscinas",
            "Exige vaciar el tramo y presurizar con gas",
            "± 5 cm",
          ],
          highlighted: true,
        },
        {
          cells: [
            "Cámara endoscópica TV",
            "160 – 290 €",
            "Bajantes, desagües y arquetas sin presión",
            "Solo para conducciones de diámetro >= 32 mm",
            "Visual directa",
          ],
        },
      ],
      footnote: "Las empresas especializadas en Málaga suelen combinar 2 o 3 técnicas en la misma visita.",
    },
    sections: [
      {
        heading: "¿Por qué ninguna tecnología única sirve para todas las fugas?",
        paragraphs: [
          "El error más frecuente al contratar una detección barata es acudir solo con cámara térmica o solo con un estetoscopio acústico básico. Si la fuga está en una tubería fría de polietileno en un jardín o bajo una piscina, la cámara térmica no verá diferencia de temperatura y el PVC amortiguará el sonido.",
          "Combinar geófono de alta sensibilidad con inyección de gas trazador permite resolver prácticamente el 98 % de los casos sin necesidad de hacer catas exploratorias.",
        ],
      },
    ],
    howTo: {
      title: "Orden técnico recomendado para diagnosticar sin fallos",
      totalTimeIso: "PT2H",
      steps: [
        {
          name: "1. Termografía rápida y higrómetro de superficie",
          text: "Descarta humedades por condensación, identifica recorridos de agua caliente y acota la zona de humedad activa.",
          duration: "PT25M",
        },
        {
          name: "2. Escucha con geófono bajo presión de red",
          text: "Filtra frecuencias externas y localiza el punto de máxima amplitud sonora sobre la línea de tubería.",
          duration: "PT40M",
        },
        {
          name: "3. Confirmación con gas trazador en microfugas",
          text: "Se introduce mezcla de nitrógeno e hidrógeno al 5 % y se barre con detector electrónico hasta señalar la junta exacta.",
          duration: "PT45M",
        },
      ],
    },
    faqs: [
      {
        question: "¿Es peligroso o tóxico el gas trazador dentro de casa?",
        answer:
          "No. Se utiliza una mezcla certificada de 95 % nitrógeno y 5 % hidrógeno (norma ISO 10156), que es incolora, inodora, no tóxica y no inflamable a esa concentración.",
      },
      {
        question: "¿Qué diferencia hay entre geófono y correlador acústico?",
        answer:
          "El geófono escucha punto a punto sobre el suelo; el correlador coloca dos sensores en los extremos de una tubería larga (típico en comunidades o urbanizaciones) y calcula la fuga por el retraso de la onda sonora.",
      },
    ],
    relatedSlugs: [
      "precios/cuanto-cuesta-detectar-fuga-agua-malaga",
      "servicios/deteccion-fugas-piscinas-sin-obras",
      "guias/informe-fuga-agua-seguro-hogar",
    ],
  },
  {
    slug: "guias/informe-fuga-agua-seguro-hogar",
    title: "Informe de Fuga de Agua para Seguro del Hogar y EMASA / Acosol",
    metaDescription:
      "Cuánto cuesta y qué debe incluir el informe técnico de localización de fuga para que tu seguro del hogar pague la detección y para reclamar facturas de agua.",
    kicker: "Guía Práctica · Seguros y Reclamación de Factura",
    h1: "Informe técnico de fuga de agua para el seguro del hogar y compañías de agua",
    keyMetricBadge: "45 € – 90 € extra · Válido para pólizas",
    directAnswer:
      "Un informe técnico de localización de fuga para el seguro cuesta entre 45 € y 90 € adicionales al diagnóstico (180–450 € en total con la detección). La mayoría de pólizas multirriesgo cubren la búsqueda y localización de la fuga hasta 300–1.500 € si la avería es en conducción privativa oculta y está documentada con termografía, lecturas de presión y croquis del punto exacto.",
    datePublished: "2026-12-06",
    dateModified: "2026-12-06",
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "Informe para Seguro", href: "/guias/informe-fuga-agua-seguro-hogar/" },
    ],
    showCalculator: false,
    serviceOffer: {
      name: "Informe técnico de detección de fugas para aseguradoras",
      description:
        "Emisión de informe fotográfico, térmico y manométrico válido para tramitación de siniestros de agua en pólizas de hogar, comunidades y compañías suministradoras.",
      lowPrice: 225,
      highPrice: 410,
      priceCurrency: "EUR",
      unitText: "servicio + informe",
      areaServed: AREA_SERVED_ALL,
    },
    comparisonTable: {
      caption: "Qué cubre habitualmente el seguro del hogar y qué exige para aprobar el pago",
      headers: [
        "Partida del siniestro",
        "¿Suele cubrirlo la póliza?",
        "Límite habitual",
        "Requisito documental",
      ],
      rows: [
        {
          cells: [
            "Localización electrónica de la fuga",
            "Sí (en conducción oculta privativa)",
            "300 – 1.500 €",
            "Informe técnico + factura desglosada",
          ],
          highlighted: true,
        },
        {
          cells: [
            "Reparación del tramo de tubería roto",
            "Sí (salvo corrosión generalizada)",
            "Según capital continente",
            "Foto de la tubería dañada descubierta",
          ],
        },
        {
          cells: [
            "Daños estéticos (azulejos / pintura)",
            "Sí (si consta garantía estética)",
            "600 – 3.000 €",
            "Presupuesto y fotos antes/después",
          ],
        },
        {
          cells: [
            "Exceso de agua en factura (EMASA / Hidralia / Acosol)",
            "Rara vez en póliza básica",
            "Bonificación en compañía agua",
            "Informe de fuga oculta + factura reparación",
          ],
        },
      ],
      footnote: "Verifica las condiciones particulares de tu póliza antes de autorizar obras por tu cuenta.",
    },
    sections: [
      {
        heading: "5 datos obligatorios en un informe técnico para que el perito no lo rechace",
        paragraphs: [
          "Muchas aseguradoras rechazan el reembolso cuando el cliente presenta una factura genérica de 'fontanería'. Para que el tramitador acepte la partida de búsqueda y localización sin obras, el documento debe demostrar que la fuga era oculta y se utilizaron medios técnicos homologados.",
        ],
        bullets: [
          "Dirección completa del inmueble, fecha, número de póliza (si se conoce) y datos del técnico.",
          "Descripción del circuito afectado (agua fría, ACS, calefacción, bajante o acometida).",
          "Pruebas realizadas y equipos empleados (modelo de cámara térmica, geófono o gas trazador).",
          "Fotografías termográficas, manométricas o del marcaje sobre el pavimento.",
          "Croquis o indicación exacta de ubicación para acotar la apertura y reposición.",
        ],
      },
      {
        heading: "Bonificación por fuga oculta en EMASA, Hidralia, Acosol y Aqualia",
        paragraphs: [
          "Si la fuga tras el contador ha disparado tu recibo de agua en Málaga o la Costa del Sol, la mayoría de ordenanzas municipales contemplan reducciones o refacturaciones por fuga oculta involuntaria. Debes presentar solicitud dentro del plazo reglamentario aportando el informe de localización, fotografías de la avería y la factura de reparación emitida por fontanero autorizado.",
        ],
      },
    ],
    howTo: {
      title: "Cómo tramitar el parte con tu seguro y compañía de agua",
      totalTimeIso: "PT1H",
      steps: [
        {
          name: "Comunica el siniestro antes de tapar la tubería",
          text: "Abre el parte en tu aseguradora indicando 'fuga de agua oculta' y solicita autorización para localización no destructiva.",
          duration: "PT15M",
        },
        {
          name: "Aporta el informe técnico de detección + fotos de la rotura",
          text: "Una vez descubierta la tubería en el punto marcado, fotografía el poro o junta abierta antes y después de sustituirla.",
          duration: "PT20M",
        },
        {
          name: "Presenta solicitud de refacturación si hubo consumo excesivo",
          text: "Adjunta la lectura actual del contador estabilizado junto al informe y la factura de reparación ante tu empresa de aguas.",
          duration: "PT25M",
        },
      ],
    },
    faqs: [
      {
        question: "¿Puedo contratar un técnico externo si la compañía de seguros tarda días?",
        answer:
          "Depende de tu póliza, pero en urgencias con daños activos suele admitirse la libre elección o el reembolso si llamas antes a asistencia para dejar constancia del parte y presentas informe y factura desglosada.",
      },
      {
        question: "¿Cubre el seguro del hogar la localización de fugas en una piscina?",
        answer:
          "Solo si la póliza incluye expresamente instalaciones exteriores o piscinas y cubre conducción de agua subterránea; en pólizas estándar suele quedar excluido el vaso de la piscina.",
      },
    ],
    relatedSlugs: [
      "precios/cuanto-cuesta-detectar-fuga-agua-malaga",
      "tecnologias/geofono-vs-termografia-vs-gas-trazador",
      "zonas/marbella",
    ],
  },
  {
    slug: "blog/factura-agua-alta-sin-fuga-visible-que-hacer",
    title: "Factura de Agua Alta sin Fuga Visible en Málaga: Cómo Localizarla en 2 Horas",
    metaDescription:
      "Qué hacer si sube la factura de EMASA, Acosol o Hidralia sin manchas de humedad en Málaga. Prueba del contador en 2 horas, causas habituales y precios de detección.",
    kicker: "Blog Técnico · Consumo Oculto",
    h1: "Factura de agua muy alta sin fuga visible en Málaga: cómo localizarla en 2 horas",
    keyMetricBadge: "180 € – 390 € · Prueba 2 h",
    directAnswer:
      "Si tu factura de EMASA, Acosol o Hidralia se ha disparado sin manchas visibles, el 70 % de los casos se debe a una cisterna que pierde o una fuga enterrada tras el contador. Con la prueba del contador de 2 horas confirmas si hay pérdida activa. Localizar el punto exacto con geófono o gas trazador cuesta entre 180 € y 390 € con margen de 5 cm.",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "Blog", href: "/blog/" },
      {
        label: "Factura de agua alta sin fuga visible",
        href: "/blog/factura-agua-alta-sin-fuga-visible-que-hacer/",
      },
    ],
    showCalculator: true,
    serviceOffer: {
      name: "Diagnóstico de consumo excesivo y fuga oculta en Málaga",
      description:
        "Localización electrónica de fugas tras el contador en viviendas, jardines y acometidas enterradas con informe válido para bonificación en compañía de aguas.",
      lowPrice: 180,
      highPrice: 390,
      priceCurrency: "EUR",
      unitText: "servicio",
      areaServed: AREA_SERVED_ALL,
    },
    sections: [
      {
        heading: "Por qué sube la factura sin ver agua en el suelo ni en paredes",
        paragraphs: [
          "En viviendas unifamiliares, adosados y bajos de Málaga y la Costa del Sol, una tubería de polietileno enterrada bajo el jardín o la solera puede perder entre 40 y 150 litros por hora filtrándose directamente al subsuelo calizo sin aflorar a la superficie.",
          "Antes de asumir una rotura bajo tierra, conviene descartar tres fugas silenciosas dentro de casa que suman entre 15 m³ y 45 m³ extra en un trimestre sin dejar mancha.",
        ],
        bullets: [
          "Cisterna empotrada o de pie con mecanismo desgastado: un hilo continuo en el inodoro desperdicia 200–600 litros/día.",
          "Válvula de seguridad de termo eléctrico o acumulador goteando hacia el desagüe.",
          "Electrovalvula de riego automático o llenador automático de piscina bloqueado en apertura parcial.",
          "Acometida privada entre el contador de fachada y la entrada de la vivienda.",
        ],
      },
      {
        heading: "La prueba del contador de 2 horas: cómo leer litros reales",
        paragraphs: [
          "Todos los contadores domésticos de EMASA, Acosol, Hidralia y Aqualia muestran metros cúbicos en negro y litros o fracciones en rojo (rueda dentada o dígito rojo). Con un consumo cero real dentro del inmueble, ese indicador rojo debe permanecer completamente inmóvil.",
          "Si en 120 minutos con todas las llaves de aparatos cerradas el contador avanza aunque sea 2 litros, existe una fuga activa después del contador y la responsabilidad del consumo recae inicialmente sobre el titular.",
        ],
        bullets: [
          "Cierra la llave de paso general interior de la vivienda: si el contador sigue girando, la fuga está en el tramo exterior o jardín.",
          "Si el contador se detiene al cerrar la llave interior, la pérdida está dentro de la casa (cisterna, agua fría o ACS).",
          "Anota las cifras exactas y haz foto con fecha y hora para acreditar el problema ante el técnico y la compañía de aguas.",
        ],
      },
      {
        heading: "Precios y tecnologías para localizar el punto sin abrir zanjas",
        paragraphs: [
          "Cuando la pérdida se produce bajo pavimento exterior, césped o solera de hormigón, abrir zanjas a ciegas supone entre 700 € y 2.400 € en demolición y reposición. Con gas trazador (mezcla inocua de nitrógeno e hidrógeno al 5 %) y geófono electroacústico se acota el punto exacto en 1,5–3 horas.",
          "Una vez localizada y reparada la tubería, puedes solicitar bonificación por fuga oculta en EMASA, Acosol o Hidralia presentando el informe de detección, fotos de la rotura y la factura del fontanero.",
        ],
        bullets: [
          "Vivienda o circuito interior con geófono y termografía: 180 – 320 €.",
          "Acometida exterior o jardín enterrado con gas trazador: 220 – 390 €.",
          "Informe técnico específico para refacturación en empresa de aguas: 45 – 90 €.",
        ],
      },
    ],
    howTo: {
      title: "Protocolo en 2 horas ante una factura de agua disparada",
      totalTimeIso: "PT2H",
      steps: [
        {
          name: "Cierra grifos, riego y llenado de piscina",
          text: "Asegúrate de que lavadora, lavavajillas, ósmosis inversa y riego automático estén desconectados durante la comprobación.",
          duration: "PT10M",
        },
        {
          name: "Fotografía el contador y espera 2 horas",
          text: "Registra los dígitos negros y rojos de litros. Al cabo de 120 minutos sin uso, comprueba si el indicador rojo ha avanzado.",
          duration: "PT120M",
        },
        {
          name: "Sectoriza cerrando la llave general interior",
          text: "Si sigue girando tras cerrar la entrada a la vivienda, el poro está en la acometida enterrada o jardín y requiere gas trazador.",
          duration: "PT15M",
        },
      ],
    },
    faqs: [
      {
        question: "¿EMASA o Acosol devuelven el dinero de una factura alta por fuga oculta?",
        answer:
          "La mayoría de ordenanzas municipales en Málaga y Costa del Sol contemplan una bonificación o refacturación parcial si acreditas que la fuga era oculta y no visible, aportando informe técnico, fotos de la avería descubierta y factura oficial de reparación dentro del plazo habitual de 15 a 30 días.",
      },
      {
        question: "¿Cuántos litros pierde una fuga pequeña que dispara el recibo?",
        answer:
          "Un poro de apenas 0,5 litros por minuto equivale a 720 litros al día y más de 64 m³ en un trimestre, lo que multiplica la factura al saltar a los tramos tarifarios más altos de consumo y saneamiento.",
      },
      {
        question: "¿Se puede localizar una fuga enterrada sin romper el jardín o la entrada?",
        answer:
          "Sí. Inyectando gas trazador en la conducción presurizada y rastreando la superficie con detector de hidrógeno, el técnico marca el punto exacto con un margen de 5–10 cm sin excavar de más.",
      },
    ],
    relatedSlugs: [
      "precios/cuanto-cuesta-detectar-fuga-agua-malaga",
      "guias/informe-fuga-agua-seguro-hogar",
      "tecnologias/geofono-vs-termografia-vs-gas-trazador",
    ],
  },
  {
    slug: "blog/quien-paga-deteccion-fuga-agua-seguro-o-comunidad",
    title: "¿Quién Paga la Detección de una Fuga de Agua: Seguro del Hogar o Comunidad?",
    metaDescription:
      "Descubre cuándo paga la búsqueda y localización de una fuga tu seguro del hogar, la comunidad de propietarios o el inquilino en Málaga y qué exige el perito.",
    kicker: "Blog Técnico · Seguros y Comunidades",
    h1: "¿Quién paga la detección de una fuga de agua: seguro del hogar o comunidad?",
    keyMetricBadge: "300 € – 1.500 € · Cobertura póliza",
    directAnswer:
      "La detección de una fuga de agua oculta la paga el seguro del hogar (habitualmente entre 300 € y 1.500 € de límite) si afecta a una tubería privativa tras la llave de paso de la vivienda, o la comunidad de propietarios cuando la rotura está en un montante, bajante comunitaria o acometida general. El diagnóstico sin obras (180–320 €) tarda 1–2 horas e incluye informe pericial.",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "Blog", href: "/blog/" },
      {
        label: "¿Quién paga la detección: seguro o comunidad?",
        href: "/blog/quien-paga-deteccion-fuga-agua-seguro-o-comunidad/",
      },
    ],
    comparisonTable: {
      caption: "Responsable habitual del coste de localización y reparación según el origen de la fuga",
      headers: [
        "Ubicación de la fuga",
        "Quién paga la detección",
        "Límite habitual",
        "Documentación necesaria",
      ],
      rows: [
        {
          cells: [
            "Tubería privativa interior (tras llave de paso)",
            "Seguro del hogar (garantía localización)",
            "300 – 1.500 €",
            "Informe técnico + factura desglosada",
          ],
          highlighted: true,
        },
        {
          cells: [
            "Montante general, bajante comunitaria o cubierta",
            "Seguro de la comunidad / Comunidad",
            "Según póliza multirriesgo edificio",
            "Acta de localización + fotos de elemento común",
          ],
          highlighted: true,
        },
        {
          cells: [
            "Derivación entre contador centralizado y vivienda",
            "Depende de estatutos (suele ser privativa)",
            "180 – 390 €",
            "Trazado de acometida + prueba manométrica",
          ],
        },
        {
          cells: [
            "Junta de silicona, lechada o condensación",
            "Propietario (mantenimiento, excluido)",
            "No cubierto por póliza",
            "Certificado de estanqueidad de tuberías",
          ],
        },
      ],
      footnote:
        "Las coberturas dependen de las condiciones particulares de cada póliza y de los estatutos de la comunidad.",
    },
    sections: [
      {
        heading: "La regla de la llave de paso: privativa frente a comunitaria",
        paragraphs: [
          "En los edificios de pisos de Málaga, la frontera legal y pericial habitual entre lo comunitario y lo privativo se sitúa en el ramal individual a partir de la llave de paso general de la vivienda (o desde la salida del contador individual cuando discurre en exclusiva hacia ese piso).",
          "Si la fuga está en una tubería general ascendente (montante), una bajante vertical compartida, el colector del garaje o un patio comunitario, el responsable de localizar y reparar es la comunidad de propietarios y su aseguradora multirriesgo.",
        ],
        bullets: [
          "Revisa si la humedad aparece incluso con la llave de paso de tu vivienda cerrada durante 12 horas.",
          "Comprueba si afecta solo al uso de tu baño o coincide con descargas de pisos superiores.",
          "En urbanizaciones con jardines o piscinas comunitarias, las redes de riego generales suelen ser comunitarias.",
        ],
      },
      {
        heading: "Qué cubre la garantía de búsqueda y localización en tu póliza",
        paragraphs: [
          "Casi todas las pólizas de hogar con cobertura de daños por agua incluyen la partida de 'localización y reparación de fugas ocultas' con un sublímite que oscila entre 300 € y 1.500 €. Cuando el perito tarda 4 o 5 días y la pérdida daña al vecino inferior, la mayoría de compañías aceptan el reembolso de un especialista externo urgente.",
        ],
        bullets: [
          "Llama primero a tu aseguradora para abrir el número de siniestro antes de iniciar trabajos.",
          "Exige factura desglosada diferenciando 'detección electrónica no destructiva' de 'albañilería o fontanería'.",
          "Asegúrate de que el informe incluya termografías, lectura de presión y punto exacto marcado.",
        ],
      },
      {
        heading: "Qué pasa si la póliza rechaza el siniestro o es mantenimiento",
        paragraphs: [
          "Los seguros excluyen habitualmente humedades por condensación, juntas de plato de ducha deterioradas, falta de mantenimiento o corrosión generalizada de tuberías de hierro antiguas. Aun así, un certificado de estanqueidad (180–240 €) evita discusiones entre vecinos y confirma por escrito que las tuberías a presión no pierden.",
          "Si el piso está alquilado, la localización y reparación estructural de tuberías empotradas corresponde al propietario (art. 21 de la LAU), salvo negligencia demostrada del inquilino.",
        ],
      },
    ],
    howTo: {
      title: "Cómo evitar que el seguro rechace el reembolso de la detección",
      totalTimeIso: "PT45M",
      steps: [
        {
          name: "Abre parte de siniestro y anota la referencia",
          text: "Comunica el daño por agua a tu seguro o al administrador de fincas antes de picar ni cerrar el paso definitivo.",
          duration: "PT15M",
        },
        {
          name: "Solicita diagnóstico con informe pericial fotográfico",
          text: "Pide al técnico especialista que documente presiones manométricas, termografía y trazado del circuito afectado.",
          duration: "PT15M",
        },
        {
          name: "Fotografía la tubería rota antes de cubrirla",
          text: "Cuando el fontanero abra la baldosa marcada, toma fotos claras del poro o junta fallida junto al tramo sustituido.",
          duration: "PT15M",
        },
      ],
    },
    faqs: [
      {
        question: "¿Puedo elegir yo a la empresa de detección si el seguro envía un fontanero sin geófono?",
        answer:
          "Si la compañía envía un operario que pretende picar el baño entero a ciegas, puedes solicitar por escrito localización sin obras o utilizar libre elección/reembolso según las condiciones de tu póliza.",
      },
      {
        question: "¿Quién paga si la fuga afecta al techo del vecino pero viene de mi baño?",
        answer:
          "Si el origen está en una tubería privativa tuya, responde tu seguro del hogar (por daños por agua y responsabilidad civil). Si viene de una bajante común, responde el seguro de la comunidad.",
      },
      {
        question: "¿El seguro de la comunidad cubre fugas en garajes o aljibes?",
        answer:
          "Sí, siempre que la conducción pertenezca a la red común del edificio y no sea una anomalía por falta de conservación manifiesta excluida en póliza.",
      },
    ],
    relatedSlugs: [
      "guias/informe-fuga-agua-seguro-hogar",
      "precios/cuanto-cuesta-detectar-fuga-agua-malaga",
      "zonas/fuengirola",
    ],
  },
  {
    slug: "blog/como-detectar-fuga-piscina-perdiendo-agua-malaga",
    title: "Mi Piscina Pierde Agua en Málaga: Prueba del Cubo y Detección sin Vaciar",
    metaDescription:
      "Aprende a hacer la prueba del cubo en tu piscina en Málaga para diferenciar evaporación de fuga real, localizar si pierde por skimmers o vaso y precios sin vaciar.",
    kicker: "Blog Técnico · Piscinas Costa del Sol",
    h1: "Mi piscina pierde agua en Málaga: prueba del cubo y detección sin vaciar",
    keyMetricBadge: "250 € – 450 € · Sin vaciar el vaso",
    directAnswer:
      "En Málaga, una piscina pierde entre 0,4 cm y 0,7 cm diarios por evaporación en verano; si baja más de 1,5–2 cm cada 24 horas existe una fuga real. La prueba del cubo de 24 horas confirma la pérdida antes de intervenir. La detección electrónica sin vaciar el vaso cuesta entre 250 € y 450 € y dura 2–3 horas.",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "Blog", href: "/blog/" },
      {
        label: "Fuga en piscina: prueba del cubo y detección",
        href: "/blog/como-detectar-fuga-piscina-perdiendo-agua-malaga/",
      },
    ],
    showCalculator: true,
    serviceOffer: {
      name: "Detección de fugas en piscinas sin vaciar en Málaga",
      description:
        "Diagnóstico de pérdida de agua en piscinas mediante pruebas de presión por circuito, gas trazador, geófono subacuático y cámara endoscópica.",
      lowPrice: 250,
      highPrice: 450,
      priceCurrency: "EUR",
      unitText: "servicio",
      areaServed: AREA_SERVED_ALL,
    },
    comparisonTable: {
      caption: "Diagnóstico rápido según dónde se detiene el nivel del agua en la piscina",
      headers: [
        "Dónde para de bajar el nivel",
        "Zona probable de la fuga",
        "Prueba recomendada",
        "¿Hay que vaciar?",
      ],
      rows: [
        {
          cells: [
            "Justo debajo de la boca de los skimmers",
            "Garganta del skimmer o tubería de aspiración",
            "Presión en línea de skimmers + tinte",
            "No",
          ],
          highlighted: true,
        },
        {
          cells: [
            "A la altura de las boquillas de impulsión",
            "Colector de retorno o pasamuros de boquilla",
            "Taponado + gas trazador bajo playa",
            "No",
          ],
        },
        {
          cells: [
            "A la altura de los focos LED / halógenos",
            "Prensaestopas o tubo corrugado del nicho",
            "Inspección subacuática + sellado en nicho",
            "No",
          ],
        },
        {
          cells: [
            "Sigue bajando por debajo de focos hacia el fondo",
            "Tubería de sumidero de fondo o fisura en vaso",
            "Presión en sumidero + geófono subacuático",
            "Solo si requiere obra mayor en vaso",
          ],
          highlighted: true,
        },
      ],
      footnote:
        "Cierra el llenado automático antes de observar el punto de estabilización del nivel.",
    },
    sections: [
      {
        heading: "Cómo hacer correctamente la prueba del cubo en 24 horas",
        paragraphs: [
          "Con el viento de terral o poniente y las temperaturas de la Costa del Sol, una lámina de agua de 8 × 4 metros puede evaporar entre 150 y 280 litros diarios de forma natural. Para no confundirlo con una rotura, llena un cubo de plástico de 10–15 litros y apóyalo en el primer o segundo peldaño de la piscina.",
          "Iguala el nivel interior del cubo con el nivel de la piscina, marca ambos con cinta aislante y desconecta el llenador automático. Repite dos mediciones de 24 horas: una con la depuradora funcionando en ciclo normal y otra con la depuradora totalmente apagada.",
        ],
        bullets: [
          "Si el nivel de la piscina baja igual que el del cubo: solo es evaporación.",
          "Si la piscina baja > 1 cm más que el cubo con la bomba encendida: la fuga suele estar en impulsión o válvula selectora.",
          "Si baja más que el cubo incluso con la depuradora parada: fallo en aspiración, skimmers, foco o vaso.",
        ],
      },
      {
        heading: "Por qué no debes vaciar la piscina si sospechas una fuga",
        paragraphs: [
          "Vaciar un vaso en Málaga cuesta entre 150 € y 400 € en agua y químicos nuevos, pero el riesgo mayor es estructural: en parcelas con nivel freático o terreno arcilloso expansivo, dejar el vaso vacío puede provocar levantamientos o nuevas fisuras en el hormigón gunitado.",
          "Además, las pruebas de presión, el trazado con tinte fluoresceína y el geófono subacuático necesitan el vaso lleno para trabajar con precisión milimétrica.",
        ],
      },
      {
        heading: "Qué incluye una detección profesional sin obras en piscina",
        paragraphs: [
          "El técnico aísla mediante tapones neumáticos cada circuito independiente (skimmers, limpiafondos, impulsión y sumidero de fondo) y los somete a prueba de estanqueidad con aire y manómetro calibrado. Si un circuito pierde presión, se introduce gas trazador para localizar bajo el gresite o la playa el punto exacto donde excavar.",
        ],
        bullets: [
          "Prueba de presión en los 3–4 circuitos hidráulicos y revisión de válvula selectora.",
          "Localización puntual con gas trazador bajo terraza o césped en un radio de ±10 cm.",
          "Inspección con cámara endoscópica y geófono subacuático en boquillas, focos y sumidero.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Cuánta pérdida en centímetros al día indica fuga segura en Málaga?",
        answer:
          "En meses cálidos, hasta 0,5–0,7 cm/día entra dentro de la evaporación habitual. A partir de 1,5 cm diarios o más de 1 cm de diferencia respecto a la prueba del cubo existe pérdida anormal.",
      },
      {
        question: "¿Cuánto cuesta detectar una fuga de piscina en Marbella, Mijas o Estepona?",
        answer:
          "La tarifa habitual oscila entre 250 € y 450 € según el número de circuitos (skimmers, desbordante, climatización o spa integrado), incluyendo pruebas de presión y localización sin vaciar.",
      },
      {
        question: "¿Puede perder agua por la válvula selectora hacia el desagüe?",
        answer:
          "Sí, es una de las averías más baratas de resolver: si la junta estrella de la válvula de 6 vías está pasada, envía agua al alcantarillado mientras filtra. Se comprueba viendo caudal en el visor o tubo de desagüe en modo filtración.",
      },
    ],
    relatedSlugs: [
      "servicios/deteccion-fugas-piscinas-sin-obras",
      "zonas/marbella",
      "zonas/mijas",
    ],
  },
  {
    slug: "blog/mancha-humedad-pared-suelo-radiante-o-tuberia",
    title: "Mancha de Humedad en Pared o Suelo: Distinguir Condensación de Fuga",
    metaDescription:
      "Cómo saber si una mancha de humedad en pared o suelo en Málaga es condensación, filtración exterior o fuga en tubería o suelo radiante sin picar.",
    kicker: "Blog Técnico · Diagnóstico de Humedades",
    h1: "Mancha de humedad en pared o suelo: cómo distinguir condensación de fuga de tubería",
    keyMetricBadge: "180 € – 320 € · Termografía IR",
    directAnswer:
      "Una fuga en tubería o suelo radiante provoca manchas localizadas, bajadas de presión en caldera de 0,5 a 1 bar en 24 horas y avance continuo del cerco en centímetros, mientras que la condensación aparece en puentes térmicos fríos sin consumo en el contador. El diagnóstico con termografía y geófono cuesta entre 180 € y 320 € y localiza el fallo en 1–2 horas.",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "Blog", href: "/blog/" },
      {
        label: "Condensación vs fuga de tubería o suelo radiante",
        href: "/blog/mancha-humedad-pared-suelo-radiante-o-tuberia/",
      },
    ],
    showCalculator: true,
    serviceOffer: {
      name: "Diagnóstico termográfico de humedades y suelo radiante en Málaga",
      description:
        "Diferenciación instrumental entre condensación, capilaridad y fuga en tuberías o suelo radiante mediante cámara térmica FLIR, higrómetro y geófono.",
      lowPrice: 180,
      highPrice: 320,
      priceCurrency: "EUR",
      unitText: "servicio",
      areaServed: AREA_SERVED_ALL,
    },
    comparisonTable: {
      caption: "Señales clave para diferenciar el origen real de una mancha de humedad",
      headers: [
        "Tipo de humedad",
        "Dónde aparece",
        "Contador / Caldera",
        "Prueba decisiva sin picar",
      ],
      rows: [
        {
          cells: [
            "Fuga en tubería de agua fría / ACS",
            "Junto a baño, cocina o paso de patinillo",
            "El contador avanza con grifos cerrados",
            "Geófono acústico + gas trazador",
          ],
          highlighted: true,
        },
        {
          cells: [
            "Fuga en calefacción o suelo radiante",
            "Cerco templado bajo tarima o gres",
            "La caldera cae 0,5–1 bar cada 12–48 h",
            "Termografía infrarroja de serpentín + presión",
          ],
          highlighted: true,
        },
        {
          cells: [
            "Condensación ambiental",
            "Esquinas exteriores, detrás de armarios, ventanas",
            "Contador y caldera estables al 100 %",
            "Termografía de puente térmico + higrómetro",
          ],
        },
        {
          cells: [
            "Capilaridad del terreno",
            "Rodapiés en plantas bajas (hasta 80–120 cm)",
            "Contador estable; salitre en pintura",
            "Medición dieléctrica de gradiente de humedad",
          ],
        },
      ],
      footnote:
        "Confirmar el origen antes de picar evita obras inútiles de 500–1.800 € cuando el problema es ventilación o junta.",
    },
    sections: [
      {
        heading: "La prueba de presión en caldera: el chivato del suelo radiante",
        paragraphs: [
          "Si tienes calefacción por radiadores o suelo radiante y observas una zona del suelo anormalmente húmeda o un rodapié abombado, revisa el manómetro de la caldera en frío. En una instalación estanca, la aguja debe mantenerse fija entre 1,2 y 1,5 bares.",
          "Si necesitas rellenar el circuito con la llave inferior cada pocos días porque cae por debajo de 0,8 bares, existe una fuga en el circuito cerrado de calefacción (que no mueve el contador de agua de la calle, pero sí pierde presión interna).",
        ],
        bullets: [
          "Anota la presión exacta a la misma hora durante 48 horas con la calefacción apagada.",
          "Si baja con la caldera encendida pero se frena en frío, suele haber microfuga que dilata al calentar.",
          "La cámara termográfica dibuja cada bucle del suelo radiante y revela el halo térmico donde escapa el agua caliente.",
        ],
      },
      {
        heading: "Cómo distinguir condensación o ducha mal sellada sin abrir pared",
        paragraphs: [
          "En zonas costeras de Málaga, Marbella o Estepona la humedad relativa supera con frecuencia el 75 %, generando moho negro en esquinas frías de dormitorios y detrás de cabeceros. A diferencia de una rotura hidráulica, la condensación no tiene foco puntual húmedo profundo, desaparece al ventilar y no altera las presiones.",
          "Otro falso positivo muy común ocurre tras la pared de la ducha: las juntas de silicona o lechada abiertas dejan pasar agua solo cuando alguien se ducha. Una prueba con cámara térmica y tinte en las esquinas del plato permite confirmarlo en 30 minutos sin romper un solo azulejo.",
        ],
      },
      {
        heading: "Cuánto cuesta el diagnóstico termográfico y qué incluye",
        paragraphs: [
          "Una inspección completa con termografía infrarroja de alta resolución, higrómetro sin contacto, prueba de estanqueidad y geófono cuesta entre 180 € y 320 € en vivienda estándar.",
          "El informe resultante sirve tanto para saber exactamente qué baldosa levantar en caso de fuga como para acreditar ante el seguro o el propietario si el origen es una filtración comunitaria o condensación.",
        ],
        bullets: [
          "Localización precisa de serpentines de suelo radiante antes de atornillar o reparar.",
          "Detección de fugas en bajantes mediante endoscopio y contraste térmico.",
          "Certificado técnico de estanqueidad si las conducciones a presión están intactas.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿La cámara térmica ve el agua a través de azulejos o suelo de madera?",
        answer:
          "No ve literalmente a través del material, pero detecta diferencias superficiales de temperatura de hasta 0,05 °C causadas por el agua fría o caliente filtrada o por el enfriamiento por evaporación, revelando la silueta exacta de la mancha oculta.",
      },
      {
        question: "¿Por qué la humedad sube por el rodapié si no hay tuberías en esa pared?",
        answer:
          "El agua bajo la solería o bajo una tarima flotante se desplaza horizontalmente por la capa de mortero nivelador hasta encontrar el tabique más próximo, ascendiendo por capilaridad hasta 30–60 cm.",
      },
      {
        question: "¿Puede una fuga en el vecino provocar humedad sin que mi contador gire?",
        answer:
          "Sí. Si tu contador y tu caldera mantienen lecturas totalmente estables durante 12–24 horas, el aporte de agua procede de otra vivienda, una bajante comunitaria o una filtración de fachada/cubierta.",
      },
    ],
    relatedSlugs: [
      "tecnologias/geofono-vs-termografia-vs-gas-trazador",
      "precios/cuanto-cuesta-detectar-fuga-agua-malaga",
      "guias/informe-fuga-agua-seguro-hogar",
    ],
  },
  {
    slug: "blog/como-detectar-fuga-agua-en-pared-o-suelo-sin-romper",
    title: "Cómo Detectar una Fuga de Agua en Pared o Suelo sin Romper (2026)",
    metaDescription:
      "Guía técnica para detectar una fuga de agua en pared, piso o tubería sin romper azulejos en Málaga: termografía IR, geófono acústico, mapeo de humedad y precios.",
    kicker: "Blog Técnico · Localización No Destructiva",
    h1: "Cómo detectar una fuga de agua en pared, piso o tubería sin romper",
    keyMetricBadge: "180 € – 320 € · Precisión ±5–10 cm",
    directAnswer:
      "Para detectar una fuga de agua en pared, piso o tubería sin romper azulejos ni suelos, los técnicos combinan cámara termográfica infrarroja, geófono electroacústico y mapeo dieléctrico de humedad. Esta inspección no destructiva acota la rotura exacta en un radio de 5 a 10 cm en 1–2 horas, con un coste medio en Málaga de 180 € a 320 € (IVA aparte), evitando catas ciegas de albañilería.",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "Blog", href: "/blog/" },
      {
        label: "Detectar fuga en pared o suelo sin romper",
        href: "/blog/como-detectar-fuga-agua-en-pared-o-suelo-sin-romper/",
      },
    ],
    showCalculator: true,
    serviceOffer: {
      name: "Detección de fugas en pared o suelo sin romper en Málaga",
      description:
        "Localización electrónica de fugas en tuberías empotradas y bajo suelo mediante termografía infrarroja, geófono acústico y medidor dieléctrico de humedad.",
      lowPrice: 180,
      highPrice: 320,
      priceCurrency: "EUR",
      unitText: "servicio",
      areaServed: AREA_SERVED_ALL,
    },
    howTo: {
      title: "Cómo detectar una fuga de agua en pared o piso paso a paso sin picar",
      totalTimeIso: "PT2H",
      steps: [
        {
          name: "Aísla la red con la prueba de contador y llaves de paso",
          text: "Cierra todos los grifos y verifica si el contador avanza durante 1–2 horas. Luego cierra la llave general de agua caliente o caldera para confirmar si la pérdida está en agua fría, ACS o calefacción.",
          duration: "PT30M",
        },
        {
          name: "Realiza mapeo dieléctrico de humedad superficial sin taladrar",
          text: "Con un higrómetro de bola o inductivo se recorre la pared y el rodapié para trazar las curvas de máxima saturación, diferenciando el punto de origen frente a la humedad desplazada por gravedad.",
          duration: "PT20M",
        },
        {
          name: "Escanea con cámara termográfica infrarroja el recorrido de la tubería",
          text: "La termografía revela el trazado exacto de los tubos de agua fría, caliente o suelo radiante bajo azulejos, mármol o tarima y muestra la mancha térmica donde se dispersa el agua.",
          duration: "PT30M",
        },
        {
          name: "Afina el punto de corte con geófono electroacústico o gas trazador",
          text: "Sobre la zona sospechosa se apoya el sensor acústico con filtro de frecuencias para localizar el pico sonoro de la fuga en ±5–10 cm (o se inyecta gas trazador si el poro es silencioso).",
          duration: "PT40M",
        },
      ],
    },
    sections: [
      {
        heading: "Por qué la mancha visible casi nunca está encima de la tubería rota",
        paragraphs: [
          "Uno de los errores más costosos al buscar una fuga en pared o piso es picar justo donde aparece la pintura desconchada o la junta negra. En viviendas de Málaga con solería sobre capa de arena o mortero, el agua se desliza varios metros por el forjado hasta aflorar en el rodapié más bajo o en el techo del vecino.",
          "Abrir catas a ojo suele destruir entre 4 y 12 baldosas de gres o porcelánico descatalogado. La inspección instrumental invierte el proceso: primero se localiza el conducto y la anomalía, y después el fontanero levanta una única baldosa o realiza un corte limpio en el tabique.",
        ],
        bullets: [
          "La humedad capilar en un pasillo puede proceder de un manguetón o latiguillo del baño contiguo.",
          "El suelo radiante o las tuberías de ACS pierden calor de forma radial al fugarse bajo la tarima.",
          "Una junta de silicona abierta en la ducha simula una rotura de tubería sin mover el contador.",
        ],
      },
      {
        heading: "Termografía, geófono y mapeo dieléctrico: qué detecta cada equipo",
        paragraphs: [
          "Ningún sensor por sí solo resuelve el 100 % de las fugas empotradas en pared o suelo. La cámara termográfica FLIR es imbatible para ver tuberías de agua caliente, calefacción y acumulaciones de humedad tras azulejos, pero en un tubo de agua fría a temperatura ambiente puede ofrecer poco contraste.",
          "Ahí entra el geófono electroacústico de suelo y varilla de contacto: amplifica la vibración de alta frecuencia que produce el agua al escapar bajo presión (1,5–4 bares) y filtra el ruido del tráfico o ascensores. Como complemento, el medidor dieléctrico sin puntas mide la humedad interna hasta 4 cm de profundidad sin rayar el revestimiento.",
        ],
        bullets: [
          "Termografía infrarroja: localiza circuitos ocultos y mapas térmicos de humedad sin contacto.",
          "Geófono acústico profesional: ubica fugas en tuberías a presión de cobre, multicapa o polietileno.",
          "Mapeo dieléctrico de humedad: delimita el perímetro real afectado antes de secar o abrir.",
        ],
      },
      {
        heading: "Qué pasa si la fuga está en un desagüe o bajante sin presión",
        paragraphs: [
          "Las tuberías de desagüe de ducha, lavabo o bajantes comunitarios trabajan por gravedad, no bajo presión continua. Por eso no hacen girar el contador y apenas generan señal sonora en el geófono.",
          "Para detectar una fuga en tubería de PVC o desagüe empotrado sin romper el piso, se emplea inspección con cámara endoscópica por el bote sifónico, trazadores fluorescentes UV por tramos y pruebas de estanqueidad con obturadores hinchables en cada ramal.",
        ],
      },
      {
        heading: "Coste en Málaga frente a abrir catas tradicionales",
        paragraphs: [
          "El diagnóstico completo en una vivienda de Málaga o la Costa del Sol cuesta entre 180 € y 320 € (IVA aparte) según el número de circuitos y baños a revisar. Incluye el marcaje preciso sobre la pared o baldosa y, si se solicita, informe técnico con termografías para el seguro del hogar.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Cómo detectar una fuga de agua en la pared sin romper azulejos?",
        answer:
          "Combinando medidor dieléctrico de humedad, cámara termográfica infrarroja y geófono acústico de contacto. El técnico escanea el alicatado sin perforarlo, dibuja el recorrido del tubo y marca con cinta la única pieza que debe levantarse para reparar.",
      },
      {
        question: "¿Cómo saber si hay una fuga de agua en el piso si no veo charcos?",
        answer:
          "Vigila si el contador avanza con todos los grifos cerrados, si notas baldosas o tarima más templadas de lo normal, olor a humedad en rodapiés o bajadas de presión en la caldera cada 24–48 horas.",
      },
      {
        question: "¿El geófono sirve para tuberías de plástico (multicapa o PEX) en pared o suelo?",
        answer:
          "Sí, aunque las tuberías plásticas atenúan más el sonido que el cobre o el hierro. Cuando el caudal fugado es muy pequeño o la tubería va muy profunda, se refuerza el geófono con gas trazador para mantener la precisión en ±5–10 cm.",
      },
      {
        question: "¿El seguro del hogar cubre la localización sin romper?",
        answer:
          "La mayoría de pólizas multirriesgo cubren los gastos de búsqueda y localización de fugas en tuberías privativas (normalmente entre 300 € y 1.500 € de límite), siempre que exista rotura demostrada y factura con informe técnico.",
      },
    ],
    relatedSlugs: [
      "tecnologias/geofono-vs-termografia-vs-gas-trazador",
      "blog/mancha-humedad-pared-suelo-radiante-o-tuberia",
      "precios/cuanto-cuesta-detectar-fuga-agua-malaga",
    ],
  },
  {
    slug: "blog/como-detectar-fuga-agua-subterranea-bajo-tierra",
    title: "Cómo Detectar una Fuga de Agua Subterránea Bajo Tierra y Precio (2026)",
    metaDescription:
      "Cómo detectar una fuga de agua subterránea bajo tierra, hormigón o jardín sin excavar: gas trazador, correlador acústico y cuánto cobran por detectarla en Málaga.",
    kicker: "Blog Técnico · Redes Enterradas y Acometidas",
    h1: "Cómo detectar una fuga de agua subterránea bajo tierra y cuánto cuesta el geófono",
    keyMetricBadge: "220 € – 390 € · Gas trazador + Correlador",
    directAnswer:
      "Detectar una fuga de agua subterránea bajo tierra, hormigón o jardín sin excavar zanjas se realiza inyectando gas trazador (95 % nitrógeno y 5 % hidrógeno) junto con geófono y correlador acústico. El servicio cuesta entre 220 € y 390 € en parcela privada en Málaga (320–620 € en redes comunitarias), localizando el punto exacto bajo solera o césped en 1,5–3 horas sin obras previas.",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "Blog", href: "/blog/" },
      {
        label: "Detectar fuga de agua subterránea bajo tierra",
        href: "/blog/como-detectar-fuga-agua-subterranea-bajo-tierra/",
      },
    ],
    showCalculator: true,
    serviceOffer: {
      name: "Detección de fugas subterráneas bajo tierra y hormigón en Málaga",
      description:
        "Localización de roturas en acometidas enterradas, jardines, garajes y redes contra incendios mediante gas trazador hidrógeno-nitrógeno, correlador y geófono de suelo.",
      lowPrice: 220,
      highPrice: 620,
      priceCurrency: "EUR",
      unitText: "servicio",
      areaServed: AREA_SERVED_ALL,
    },
    comparisonTable: {
      caption: "Tecnologías y precios para localizar fugas subterráneas bajo tierra, jardín o solera",
      headers: [
        "Escenario subterráneo",
        "Tecnología recomendada",
        "Precio orientativo",
        "Precisión habitual",
      ],
      rows: [
        {
          cells: [
            "Acometida o riego en jardín / tierra / césped",
            "Gas trazador (H₂/N₂) + detector olfateador",
            "220 – 390 €",
            "±10 – 15 cm",
          ],
          highlighted: true,
        },
        {
          cells: [
            "Tubería bajo hormigón impreso o rampa de garaje",
            "Gas trazador + geófono campana de suelo",
            "240 – 420 €",
            "±10 – 20 cm",
          ],
          highlighted: true,
        },
        {
          cells: [
            "Tramo largo en urbanización o red comunitaria (> 30 m)",
            "Correlador acústico multipunto + geófono",
            "320 – 620 €",
            "±15 – 30 cm",
          ],
        },
        {
          cells: [
            "Trazado de tubería sin planos antes de excavar",
            "Sonda transmisora + localizador electromagnético",
            "Incluido / +60–110 €",
            "Eje exacto y profundidad",
          ],
        },
      ],
      footnote:
        "Precios orientativos IVA aparte en Málaga y Costa del Sol. El punto exacto se marca con spray biodegradable antes de abrir una cata única.",
    },
    sections: [
      {
        heading: "Por qué el geófono solo no basta bajo tierra o césped blando",
        paragraphs: [
          "Muchas personas buscan cuánto cuesta un geófono o piden pasar un micrófono de suelo por todo el jardín. En superficies rígidas como hormigón o asfalto el geófono capta bien el silbido de una acometida rota; sin embargo, en tierra suelta, grava, césped regado o tuberías de polietileno a más de 80 cm de profundidad, el terreno absorbe las frecuencias acústicas.",
          "Por eso, en fugas subterráneas bajo tierra el protocolo profesional combina geófono de suelo con gas trazador y, en tramos largos entre arquetas, correlador acústico digital. Así no se abre una zanja de 15 metros a ciegas en el jardín o en la entrada del garaje.",
        ],
        bullets: [
          "Gas trazador (95 % N₂ + 5 % H₂): inocuo, no inflamable y más ligero que el aire; atraviesa tierra, grava y juntas de hormigón hasta la superficie justo sobre el poro.",
          "Correlador acústico: coloca dos sensores en bocas o llaves distantes (hasta 150–200 m) y calcula por retardo de onda la distancia exacta al punto de rotura.",
          "Localizador de tuberías: cuando la parcela no tiene planos de obra, traza primero el recorrido y la profundidad real del tubo.",
        ],
      },
      {
        heading: "Cuánto cobran por detectar una fuga de agua subterránea y qué influye en el precio",
        paragraphs: [
          "En Málaga y la Costa del Sol, la tarifa habitual para localizar una fuga subterránea en chalet, jardín o acometida exterior oscila entre 220 € y 390 € (IVA aparte). Si se trata de una comunidad de propietarios con red general de incendios, viales extensos o múltiples montantes, el servicio se sitúa entre 320 € y 620 €.",
          "El importe final depende de tres factores concretos: la longitud del tramo sin planos entre el contador y la vivienda, si el suelo es tierra/césped o solera continua de hormigón armado, y el número de botellas de gas trazador necesarias para purgar y presurizar la conducción.",
        ],
      },
      {
        heading: "Señales de una fuga bajo tierra antes de que hunda el pavimento",
        paragraphs: [
          "Una fuga enterrada rara vez forma un charco inmediato: el agua suele filtrarse hacia capas drenantes o arquetas cercanas durante semanas hasta que llega el recibo de EMASA, Acosol o Hidralia multiplicado por tres.",
        ],
        bullets: [
          "Contador en arqueta exterior girando de forma constante con la llave general interior de la casa cerrada.",
          "Zonas de césped anormalmente verdes o encharcadas sin haber encendido el riego automático.",
          "Pérdida de presión en el grupo de presión o aljibe de la finca y socavones bajo adoquines o entrada de coches.",
        ],
      },
      {
        heading: "Qué hacer con el informe tras localizar y reparar la acometida",
        paragraphs: [
          "Tras marcar el punto en el jardín o pavimento y realizar la reparación puntual, el informe técnico de localización más las fotos de la tubería reparada permiten tramitar la reclamación al seguro del hogar (si cubre conducción subterránea exterior según póliza) y solicitar la bonificación por fuga oculta ante la empresa suministradora municipal.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Cuánto cobran por detectar una fuga de agua bajo tierra en Málaga?",
        answer:
          "Entre 220 € y 390 € en jardines, acometidas de chalets y patios privados (IVA aparte), y entre 320 € y 620 € en redes subterráneas comunitarias o tramos largos con correlador acústico.",
      },
      {
        question: "¿Cuánto cuesta un geófono para detectar fugas de agua vs contratar un técnico?",
        answer:
          "Un geófono profesional calibrado cuesta entre 3.500 € y 14.000 €, mientras que los micrófonos económicos de internet no aíslan el ruido subterráneo ni traen gas trazador. Contratar una detección puntual (220–390 €) es más rápido, preciso y económico.",
      },
      {
        question: "¿El gas trazador funciona debajo de hormigón impreso o adoquines?",
        answer:
          "Sí. El hidrógeno al 5 % es la molécula más pequeña y ligera, capaz de ascender a través de tierra compactada, zahorra, juntas de adoquín o microfisuras del hormigón en pocos minutos hasta ser captado por el sensor en superficie.",
      },
      {
        question: "¿Qué profundidad máxima alcanza la detección subterránea sin excavar?",
        answer:
          "El geófono y el gas trazador trabajan con alta fiabilidad en redes enterradas hasta 1,5–2,5 metros de profundidad, cubriendo prácticamente todas las acometidas domésticas, riegos y redes contra incendios.",
      },
    ],
    relatedSlugs: [
      "precios/cuanto-cuesta-detectar-fuga-agua-malaga",
      "tecnologias/geofono-vs-termografia-vs-gas-trazador",
      "blog/factura-agua-alta-sin-fuga-visible-que-hacer",
    ],
  },
  {
    slug: "blog/fuga-agua-piscina-de-obra-fibra-o-liner-tinta-vs-geofono",
    title: "Fuga en Piscina de Obra, Fibra o Liner: Tinta vs Presión y Geófono",
    metaDescription:
      "Cómo detectar una fuga de agua en piscina de obra, fibra o liner sin vaciar en Málaga: cuándo usar tinta fluoresceína, prueba de presión y geófono subacuático.",
    kicker: "Blog Técnico · Diagnóstico de Piscinas",
    h1: "Fuga en piscina de obra, fibra o liner: tinta vs prueba de presión y geófono",
    keyMetricBadge: "250 € – 450 € · Sin vaciar el vaso",
    directAnswer:
      "En piscinas de obra, fibra o liner, la tinta fluoresceína solo confirma fugas superficiales en skimmers, focos o grietas visibles, mientras que las tuberías enterradas exigen prueba de presión con manómetro y geófono subacuático o gas trazador. El diagnóstico completo sin vaciar el vaso cuesta entre 250 € y 450 € en Málaga y evita reparaciones fallidas o daños estructurales por vaciado.",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    breadcrumbs: [
      { label: "Inicio", href: "/" },
      { label: "Blog", href: "/blog/" },
      {
        label: "Fuga en piscina de obra, fibra o liner",
        href: "/blog/fuga-agua-piscina-de-obra-fibra-o-liner-tinta-vs-geofono/",
      },
    ],
    showCalculator: true,
    serviceOffer: {
      name: "Detección de fugas en piscinas de obra, fibra y liner en Málaga",
      description:
        "Diagnóstico integral de pérdidas de agua en vasos de hormigón/gresite, poliéster (fibra) y lámina armada (liner) mediante prueba de presión, tinte, geófono subacuático y gas trazador.",
      lowPrice: 250,
      highPrice: 450,
      priceCurrency: "EUR",
      unitText: "servicio",
      areaServed: AREA_SERVED_ALL,
    },
    comparisonTable: {
      caption: "Comparativa de métodos de detección según el tipo de piscina y zona afectada",
      headers: [
        "Método de detección",
        "Piscina de obra / gresite",
        "Piscina de fibra / poliéster",
        "Piscina de liner / lámina armada",
        "Qué detecta con precisión",
      ],
      rows: [
        {
          cells: [
            "Tinta para fugas (fluoresceína)",
            "Muy útil en juntas, skimmers y focos",
            "Útil en pasamuros y fisuras visibles",
            "Útil en soldaduras, esquinas y bridas",
            "Solo fugas accesibles en el vaso",
          ],
        },
        {
          cells: [
            "Prueba de presión en tuberías",
            "Obligatoria (3–4 circuitos)",
            "Obligatoria (atención a codos rígidos)",
            "Obligatoria (sellado de bridas)",
            "Confirma qué tubería enterrada pierde",
          ],
          highlighted: true,
        },
        {
          cells: [
            "Geófono subacuático + gas trazador",
            "Precisión ±10 cm bajo playa/gresite",
            "Localiza bajo casco sin perforar",
            "Localiza tras lámina sin rasgar",
            "Punto exacto en tubería o sumidero",
          ],
          highlighted: true,
        },
        {
          cells: [
            "Escáner eléctrico / detección de poros",
            "No aplica (superficie mineral)",
            "Complementario en gelcoat",
            "Muy eficaz para microporos ocultos",
            "Cortes milimétricos en liner o PVC",
          ],
        },
      ],
      footnote:
        "Todas las pruebas profesionales se realizan con la piscina llena para evitar flotación en vasos de fibra o desprendimiento del liner.",
    },
    sections: [
      {
        heading: "Qué sirve y qué no con la tinta para detectar fugas en piscina",
        paragraphs: [
          "El kit de tinta fluoresceína (rojo fenol o colorante denso) es útil como comprobación visual rápida cuando ya sospechas de un punto concreto: la boca del skimmer, el prensaestopas de un foco LED, una boquilla de impulsión o una grieta visible en el gresite. Con la depuradora totalmente apagada y el agua en calma, se suelta una gota a 2–3 cm del elemento sospechoso para ver si la corriente la absorbe.",
          "Sin embargo, la tinta tiene un límite claro: no puede localizar una tubería enterrada a 3 metros del vaso bajo la terraza ni detectar microporos repartidos en un liner envejecido. Echar tinta a ciegas por todo el vaso solo tiñe el agua y hace perder tiempo si la rotura está en el colector de retorno o en el tubo de aspiración.",
        ],
      },
      {
        heading: "Piscina de obra, fibra o liner: dónde suele romper cada una",
        paragraphs: [
          "Aunque la pérdida de nivel sea idéntica, el patrón de averías cambia radicalmente según el material constructivo del vaso en Málaga y la Costa del Sol:",
        ],
        bullets: [
          "Piscina de obra (hormigón gunitado + gresite): las fugas más frecuentes aparecen en las juntas entre la carcasa de plástico del skimmer y el hormigón, en el tubo corrugado de los focos, en la válvula selectora o en los tubos enterrados bajo la coronación por asentamiento del terreno.",
          "Piscina de fibra / poliéster: el casco suele ser estanco salvo golpes o deformaciones, pero sufre mucho en los pasamuros de boquillas, skimmers y en el acoplamiento entre el PVC flexible/rígido y la pared de fibra por vibración o empuje de la tierra.",
          "Piscina de liner o lámina armada: las pérdidas se concentran en pequeños cortes en escalones, bridas mal apretadas alrededor de focos/skimmers y soldaduras fatigadas por exceso de cloro o cambios de temperatura.",
        ],
      },
      {
        heading: "Cómo trabajan juntos la prueba de presión, el geófono subacuático y el gas trazador",
        paragraphs: [
          "Para dar con el problema en una sola visita sin vaciar el agua, el técnico sigue un protocolo escalonado. Primero tapona desde dentro del vaso cada línea hidráulica (skimmers, limpiafondos, impulsión y sumidero de fondo) y presuriza con aire y manómetro calibrado para comprobar qué circuito cae.",
          "Si uno de los circuitos pierde presión, se inyecta gas trazador o se recorre la playa y el interior del vaso con geófono subacuático e hidrófono. De este modo se marca la baldosa exacta del solárium donde cortar o la brida exacta del vaso que hay que sellar con masilla subacuática.",
        ],
      },
      {
        heading: "Por qué nunca debes vaciar una piscina de fibra o liner para buscar la fuga",
        paragraphs: [
          "Vaciar una piscina de obra en terreno arcilloso puede agrietar el hormigón, pero en una piscina de fibra o liner el riesgo es inmediato: sin la contrapresión de los 30.000–50.000 litros de agua, el vaso de poliéster puede abombarse o levantarse del hueco y la lámina de liner se encoge y despega de las paredes.",
          "Realizar el diagnóstico con la piscina llena (250 € – 450 € en Málaga y Costa del Sol) protege la estructura y permite reparar muchas juntas y fisuras incluso bajo el agua sin coste de rellenado.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Cómo detectar una fuga de agua en piscina de obra con tinta?",
        answer:
          "Apaga la depuradora 30 minutos para que el agua quede inmóvil, ponte gafas de buceo y suelta pequeñas gotas de tinta a 2 cm de las juntas de skimmers, boquillas, focos y grietas del gresite. Si la tinta entra hacia la pared, ahí hay un punto de succión.",
      },
      {
        question: "¿Cómo detectar una fuga en piscina de fibra sin sacarla ni vaciarla?",
        answer:
          "Mediante taponado de tuberías desde el interior para probar cada circuito a presión, inspección subacuática de las juntas de goma en pasamuros y gas trazador bajo la playa si la rotura está en el tramo enterrado.",
      },
      {
        question: "¿Cómo encontrar un pinchazo o fuga en piscina de liner?",
        answer:
          "Primero se revisan las bridas de skimmers, focos y escaleras con tinta o prueba de presión en conductos; si la tubería es estanca, se emplea escáner eléctrico de porosidad subacuático para localizar cortes milimétricos en el PVC sin vaciar.",
      },
      {
        question: "¿Cuándo compensa llamar a un especialista con geófono y gas trazador?",
        answer:
          "Siempre que la piscina baje más de 1–1,5 cm al día respecto a la prueba del cubo, hayas revisado la válvula selectora y el tinte en skimmers no muestre succión clara. Así evitas levantar la playa entera buscando el tubo roto.",
      },
    ],
    relatedSlugs: [
      "servicios/deteccion-fugas-piscinas-sin-obras",
      "blog/como-detectar-fuga-piscina-perdiendo-agua-malaga",
      "zonas/marbella",
    ],
  },
  ...ZONES.map(buildZonePage),
];

export function getPageBySlug(slug: string): NichePageData | undefined {
  const normalized = slug.replace(/^\/+|\/+$/g, "");
  if (normalized === "") return homePageData;
  return nichePages.find((page) => page.slug === normalized);
}
