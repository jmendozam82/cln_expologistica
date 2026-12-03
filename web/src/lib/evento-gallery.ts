export type EventAlbumCategory = "aprender" | "conectar" | "compartir";

export interface EventPhoto {
  id: string;
  category: EventAlbumCategory;
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface EventPillarInfo {
  id: EventAlbumCategory;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  accentClass: string;
  pillClass: string;
  reelUrl: string;
  reelPoster: string;
}

/**
 * URL del video resumen oficial del evento (alojado en nilogistic.com o YouTube/Vimeo).
 */
export const EVENT_RECAP_VIDEO_URL =
  "https://nilogistic.com/wp-content/uploads/2026/12/Video-Oficial-Expo-CLN-2026.mp4";

export const EVENT_RECAP_POSTER = "/evento/aprender/aprender-08.webp";

export const HERO_REEL_PREVIEW_PHOTOS = [
  "/evento/aprender/aprender-08.webp",
  "/evento/conectar/conectar-13.webp",
  "/evento/compartir/compartir-01.webp",
  "/evento/compartir/compartir-20.webp",
];

export const EVENT_PILLARS: EventPillarInfo[] = [
  {
    id: "aprender",
    badge: "Pilar 01 · Aprender",
    title: "Conocimiento de Alto Nivel",
    subtitle: "Conferencias magistrales, casos prácticos y Foro Ejecutivo de IA.",
    description:
      "Líderes nacionales e internacionales compartieron visión estratégica, analítica avanzada, automatización y tendencias reales para transformar la cadena de suministro.",
    accentClass: "from-sky-400 to-cln-500",
    pillClass: "bg-sky-500/15 text-sky-300 border-sky-400/30",
    reelUrl: "https://nilogistic.com/wp-content/uploads/2026/12/Reels-CLN1.mp4",
    reelPoster: "/evento/aprender/aprender-01.webp",
  },
  {
    id: "conectar",
    badge: "Pilar 02 · Conectar",
    title: "Alianzas y Ecosistema Empresarial",
    subtitle: "Zona de sponsors, exhibición comercial y networking estratégico.",
    description:
      "Empresas proveedoras, ejecutivos de operaciones y tomadores de decisión conectaron cara a cara para impulsar soluciones reales en la industria logística.",
    accentClass: "from-orange-400 to-amber-500",
    pillClass: "bg-orange-500/15 text-orange-300 border-orange-400/30",
    reelUrl: "https://nilogistic.com/wp-content/uploads/2026/12/Reels-CLN2.mp4",
    reelPoster: "/evento/conectar/conectar-03.webp",
  },
  {
    id: "compartir",
    badge: "Pilar 03 · Compartir",
    title: "Comunidad, Dinámicas y Celebración",
    subtitle: "Trivias interactivas, premios en vivo y espíritu #SoyCLN.",
    description:
      "Cerramos una jornada inolvidable celebrando el crecimiento del gremio logístico con dinámicas en tiempo real, rifas, camaradería y visión hacia 2027.",
    accentClass: "from-emerald-400 to-teal-500",
    pillClass: "bg-emerald-500/15 text-emerald-300 border-emerald-400/30",
    reelUrl: "https://nilogistic.com/wp-content/uploads/2026/12/Reels-CLN3.mp4",
    reelPoster: "/evento/compartir/compartir-01.webp",
  },
];

export const GALLERY_PHOTOS: EventPhoto[] = [
  // APRENDER (13)
  { id: "aprender-01", category: "aprender", src: "/evento/aprender/aprender-01.webp", width: 1067, height: 1600, alt: "Aprender · Ponencia en EXPO LOGÍSTICA CLN 2026 (1)" },
  { id: "aprender-02", category: "aprender", src: "/evento/aprender/aprender-02.webp", width: 1067, height: 1600, alt: "Aprender · Exposición de tendencias Supply Chain (2)" },
  { id: "aprender-03", category: "aprender", src: "/evento/aprender/aprender-03.webp", width: 1067, height: 1600, alt: "Aprender · Speaker en escenario principal (3)" },
  { id: "aprender-04", category: "aprender", src: "/evento/aprender/aprender-04.webp", width: 1067, height: 1600, alt: "Aprender · Conferencia magistral CLN 2026 (4)" },
  { id: "aprender-05", category: "aprender", src: "/evento/aprender/aprender-05.webp", width: 1600, height: 1067, alt: "Aprender · Sesión en salón Mombacho (5)" },
  { id: "aprender-06", category: "aprender", src: "/evento/aprender/aprender-06.webp", width: 1067, height: 1600, alt: "Aprender · Speaker compartiendo visión logística (6)" },
  { id: "aprender-07", category: "aprender", src: "/evento/aprender/aprender-07.webp", width: 1600, height: 1067, alt: "Aprender · Auditorio atento durante las sesiones (7)" },
  { id: "aprender-08", category: "aprender", src: "/evento/aprender/aprender-08.webp", width: 1600, height: 1067, alt: "Aprender · Escenario principal EXPO LOGÍSTICA CLN 2026 (8)" },
  { id: "aprender-09", category: "aprender", src: "/evento/aprender/aprender-09.webp", width: 1067, height: 1600, alt: "Aprender · Presentación técnica en tarima (9)" },
  { id: "aprender-10", category: "aprender", src: "/evento/aprender/aprender-10.webp", width: 1067, height: 1600, alt: "Aprender · Intervención de especialista en logística (10)" },
  { id: "aprender-11", category: "aprender", src: "/evento/aprender/aprender-11.webp", width: 1067, height: 1600, alt: "Aprender · Conversatorio con expertos (11)" },
  { id: "aprender-12", category: "aprender", src: "/evento/aprender/aprender-12.webp", width: 1600, height: 1067, alt: "Aprender · Panel y diálogo con expertos (12)" },
  { id: "aprender-13", category: "aprender", src: "/evento/aprender/aprender-13.webp", width: 1067, height: 1600, alt: "Aprender · Sesión académica CLN 2026 (13)" },

  // CONECTAR (19)
  { id: "conectar-01", category: "conectar", src: "/evento/conectar/conectar-01.webp", width: 1600, height: 1067, alt: "Conectar · Networking empresarial en EXPO LOGÍSTICA (1)" },
  { id: "conectar-02", category: "conectar", src: "/evento/conectar/conectar-02.webp", width: 1600, height: 1067, alt: "Conectar · Encuentro en zona comercial (2)" },
  { id: "conectar-03", category: "conectar", src: "/evento/conectar/conectar-03.webp", width: 1067, height: 1600, alt: "Conectar · Conversación entre líderes logísticos (3)" },
  { id: "conectar-04", category: "conectar", src: "/evento/conectar/conectar-04.webp", width: 1600, height: 1067, alt: "Conectar · Exhibición y stands de soluciones (4)" },
  { id: "conectar-05", category: "conectar", src: "/evento/conectar/conectar-05.webp", width: 1600, height: 1067, alt: "Conectar · Interacción con patrocinadores (5)" },
  { id: "conectar-06", category: "conectar", src: "/evento/conectar/conectar-06.webp", width: 1600, height: 1067, alt: "Conectar · Conexiones comerciales CLN 2026 (6)" },
  { id: "conectar-07", category: "conectar", src: "/evento/conectar/conectar-07.webp", width: 1067, height: 1600, alt: "Conectar · Atención en stands empresariales (7)" },
  { id: "conectar-08", category: "conectar", src: "/evento/conectar/conectar-08.webp", width: 1600, height: 1067, alt: "Conectar · Encuentro entre líderes y sponsors (8)" },
  { id: "conectar-09", category: "conectar", src: "/evento/conectar/conectar-09.webp", width: 1600, height: 1067, alt: "Conectar · Visitantes en sala de exhibición (9)" },
  { id: "conectar-10", category: "conectar", src: "/evento/conectar/conectar-10.webp", width: 1600, height: 1067, alt: "Conectar · Zona comercial y stands de soluciones (10)" },
  { id: "conectar-11", category: "conectar", src: "/evento/conectar/conectar-11.webp", width: 1600, height: 1067, alt: "Conectar · Interacción entre profesionales del sector (11)" },
  { id: "conectar-12", category: "conectar", src: "/evento/conectar/conectar-12.webp", width: 1067, height: 1600, alt: "Conectar · Conversación en zona de stands (12)" },
  { id: "conectar-13", category: "conectar", src: "/evento/conectar/conectar-13.webp", width: 1600, height: 1067, alt: "Conectar · Coffee break y networking ejecutivo (13)" },
  { id: "conectar-14", category: "conectar", src: "/evento/conectar/conectar-14.webp", width: 1600, height: 1067, alt: "Conectar · Alianzas estratégicas CLN 2026 (14)" },
  { id: "conectar-15", category: "conectar", src: "/evento/conectar/conectar-15.webp", width: 1600, height: 1067, alt: "Conectar · Visitantes recorriendo stands patrocinadores (15)" },
  { id: "conectar-16", category: "conectar", src: "/evento/conectar/conectar-16.webp", width: 1600, height: 1067, alt: "Conectar · Espacio de vinculación comercial (16)" },
  { id: "conectar-17", category: "conectar", src: "/evento/conectar/conectar-17.webp", width: 1067, height: 1600, alt: "Conectar · Retrato de asistentes conectando en sala (17)" },
  { id: "conectar-18", category: "conectar", src: "/evento/conectar/conectar-18.webp", width: 1600, height: 1067, alt: "Conectar · Ecosistema logístico nicaragüense reunido (18)" },
  { id: "conectar-19", category: "conectar", src: "/evento/conectar/conectar-19.webp", width: 1600, height: 1067, alt: "Conectar · Intercambio de experiencias entre empresas (19)" },

  // COMPARTIR (20)
  { id: "compartir-01", category: "compartir", src: "/evento/compartir/compartir-01.webp", width: 1600, height: 1067, alt: "Compartir · Experiencia y comunidad #SoyCLN (1)" },
  { id: "compartir-02", category: "compartir", src: "/evento/compartir/compartir-02.webp", width: 1600, height: 1067, alt: "Compartir · Momentos vividos junto a la comunidad CLN (2)" },
  { id: "compartir-03", category: "compartir", src: "/evento/compartir/compartir-03.webp", width: 1600, height: 1067, alt: "Compartir · Participación del público en dinámicas (3)" },
  { id: "compartir-04", category: "compartir", src: "/evento/compartir/compartir-04.webp", width: 1600, height: 1067, alt: "Compartir · Reconocimiento y celebración en escenario (4)" },
  { id: "compartir-05", category: "compartir", src: "/evento/compartir/compartir-05.webp", width: 1600, height: 1067, alt: "Compartir · Energía de la jornada EXPO LOGÍSTICA (5)" },
  { id: "compartir-06", category: "compartir", src: "/evento/compartir/compartir-06.webp", width: 1600, height: 1067, alt: "Compartir · Camaradería entre asistentes y organizadores (6)" },
  { id: "compartir-07", category: "compartir", src: "/evento/compartir/compartir-07.webp", width: 1600, height: 1067, alt: "Compartir · Entrega de premios y reconocimientos (7)" },
  { id: "compartir-08", category: "compartir", src: "/evento/compartir/compartir-08.webp", width: 1600, height: 1067, alt: "Compartir · Equipos compartiendo aprendizajes (8)" },
  { id: "compartir-09", category: "compartir", src: "/evento/compartir/compartir-09.webp", width: 1600, height: 1067, alt: "Compartir · Sonrisas de la comunidad logística (9)" },
  { id: "compartir-10", category: "compartir", src: "/evento/compartir/compartir-10.webp", width: 1600, height: 1067, alt: "Compartir · Actividades interactivas en salón (10)" },
  { id: "compartir-11", category: "compartir", src: "/evento/compartir/compartir-11.webp", width: 1600, height: 1067, alt: "Compartir · Ganadores y premiación en vivo (11)" },
  { id: "compartir-12", category: "compartir", src: "/evento/compartir/compartir-12.webp", width: 1600, height: 1067, alt: "Compartir · Celebración de cierre EXPO LOGÍSTICA (12)" },
  { id: "compartir-13", category: "compartir", src: "/evento/compartir/compartir-13.webp", width: 1600, height: 1067, alt: "Compartir · Comunidad reunida en Managua (13)" },
  { id: "compartir-14", category: "compartir", src: "/evento/compartir/compartir-14.webp", width: 1600, height: 1067, alt: "Compartir · Brillo y entusiasmo de los participantes (14)" },
  { id: "compartir-15", category: "compartir", src: "/evento/compartir/compartir-15.webp", width: 1600, height: 1067, alt: "Compartir · Fotografías grupales del evento (15)" },
  { id: "compartir-16", category: "compartir", src: "/evento/compartir/compartir-16.webp", width: 1600, height: 1067, alt: "Compartir · Dinámica y rifas con el público (16)" },
  { id: "compartir-17", category: "compartir", src: "/evento/compartir/compartir-17.webp", width: 1600, height: 1067, alt: "Compartir · Recuerdo especial de EXPO LOGÍSTICA 2026 (17)" },
  { id: "compartir-18", category: "compartir", src: "/evento/compartir/compartir-18.webp", width: 1600, height: 1067, alt: "Compartir · Detalles y momentos finales de la tarde (18)" },
  { id: "compartir-19", category: "compartir", src: "/evento/compartir/compartir-19.webp", width: 1600, height: 1067, alt: "Compartir · Cóctel y convivencia empresarial (19)" },
  { id: "compartir-20", category: "compartir", src: "/evento/compartir/compartir-20.webp", width: 1600, height: 1067, alt: "Compartir · Cierre oficial de EXPO LOGÍSTICA · CLN · 2026 (20)" },
];
