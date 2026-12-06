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
  ...ZONES.map(buildZonePage),
];

export function getPageBySlug(slug: string): NichePageData | undefined {
  const normalized = slug.replace(/^\/+|\/+$/g, "");
  if (normalized === "") return homePageData;
  return nichePages.find((page) => page.slug === normalized);
}
