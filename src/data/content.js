/**
 * Contenido de la landing en un solo lugar.
 * Editar textos, precios u horarios acá no obliga a tocar ningún componente.
 */

/* ---------------- imágenes (Unsplash) ---------------- */
export const IMAGES = {
  hero: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2000&auto=format&fit=crop",
  strength: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1400&auto=format&fit=crop",
  combat: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?q=80&w=1400&auto=format&fit=crop",
  hyper: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=1400&auto=format&fit=crop",
  engine: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1400&auto=format&fit=crop",
  olympic: "https://images.unsplash.com/photo-1517964603305-11c0f6f66012?q=80&w=1400&auto=format&fit=crop",
  recovery: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1400&auto=format&fit=crop",
};

/* ---------------- navegación ---------------- */
export const NAV_LINKS = [
  { href: "#disciplinas", label: "Disciplinas" },
  { href: "#membresias", label: "Membresías" },
  { href: "#contacto", label: "Contacto" },
];

/* ---------------- banda de datos ---------------- */
export const BAND_STATS = [
  { k: "05:00 – 23:00", v: "Piso abierto, los 7 días" },
  { k: "1 : 6", v: "Coach por atleta en bloque" },
  { k: "4 + 12", v: "Plataformas y racks" },
  { k: "12 SEM", v: "Duración de cada bloque" },
];

/* ---------------- disciplinas ---------------- */
export const DISCIPLINES = [
  {
    id: "strength",
    name: "Strength & Power",
    family: "barra",
    img: IMAGES.strength,
    tempo: "TEMPO 2-1-X-1",
    load: "85–95% 1RM",
    copy: "Sentadilla, press y peso muerto en bloques de 12 semanas. Cargas medidas, no estimadas.",
    slots: "06:00 · 12:30 · 19:00",
  },
  {
    id: "combat",
    name: "Combat Lab",
    family: "combate",
    img: IMAGES.combat,
    tempo: "12 × 3:00 / 0:45",
    load: "BOXEO · MUAY THAI",
    copy: "Técnica al saco, trabajo de manoplas y sparring controlado con casco. Se entra por nivel.",
    slots: "07:00 · 18:00 · 20:30",
  },
  {
    id: "hyper",
    name: "Hypertrophy",
    family: "barra",
    img: IMAGES.hyper,
    tempo: "TEMPO 3-1-2-0",
    load: "8–12 REPS",
    copy: "Volumen dirigido por grupo muscular. Cada serie se anota; el progreso se audita cada mes.",
    slots: "TODO EL DÍA",
  },
  {
    id: "engine",
    name: "Engine Room",
    family: "motor",
    img: IMAGES.engine,
    tempo: "40:00 Z2 / 8×2:00 VO₂",
    load: "REMO · ASSAULT · CINTA",
    copy: "Trabajo aeróbico con pulsómetro. Sabés en qué zona estás en cada minuto de la sesión.",
    slots: "05:30 · 13:00 · 21:00",
  },
  {
    id: "olympic",
    name: "Barbell Sport",
    family: "barra",
    img: IMAGES.olympic,
    tempo: "ARRANQUE · ENVIÓN",
    load: "TÉCNICA PRIMERO",
    copy: "Levantamiento olímpico con plataformas dedicadas y video en cada serie pesada.",
    slots: "11:00 · 19:30",
  },
  {
    id: "recovery",
    name: "Recovery Block",
    family: "motor",
    img: IMAGES.recovery,
    tempo: "45:00",
    load: "MOVILIDAD · CONTRASTE",
    copy: "Movilidad guiada, respiración y ducha de contraste. Es parte del plan, no un extra.",
    slots: "10:00 · 17:00",
  },
];

export const DISCIPLINE_FILTERS = [
  { id: "todo", label: "Todo" },
  { id: "barra", label: "Barra" },
  { id: "combate", label: "Combate" },
  { id: "motor", label: "Motor" },
];

/** Patrón asimétrico: el ancho alterna 7/5 y 5/7 fila por fila, sin huecos. */
export const GRID_SPANS = ["k-w7", "k-w5", "k-w5", "k-w7", "k-w7", "k-w5"];

/* ---------------- membresías ---------------- */
export const PLANS = [
  {
    id: "floor",
    name: "The Floor",
    tag: "ACCESO LIBRE",
    monthly: 62000,
    yearly: 51000,
    line: "Para quien ya sabe entrenar y quiere el equipamiento y el horario completo.",
    perks: [
      "Acceso 05:00–23:00, todos los días",
      "4 plataformas y 12 racks",
      "Programación mensual escrita",
      "Evaluación de fuerza cada 12 semanas",
      "Sala de recuperación y contraste",
    ],
    cta: "Empezar en The Floor",
  },
  {
    id: "circle",
    name: "The Circle",
    tag: "CUPO LIMITADO · 40",
    flag: "24 LUGARES",
    monthly: 118000,
    yearly: 98000,
    line: "Coaching directo, plan individual y prioridad de horario. Se abre por lista de espera.",
    perks: [
      "Todo lo de The Floor",
      "Coach asignado y plan individual",
      "4 sesiones 1-a-1 por mes",
      "Análisis de video en levantamientos pesados",
      "Reserva prioritaria en Combat Lab",
      "Chequeo de composición corporal mensual",
    ],
    cta: "Pedir lugar en The Circle",
  },
];

/* ---------------- contacto y horarios ---------------- */
export const CONTACT = {
  street: "Av. Colón 1840, Alto Alberdi",
  city: "Córdoba, Argentina",
  phone: "+54 351 555 0142",
  phoneHref: "tel:+543515550142",
  email: "PISO@KRONOSSTRENGTH.COM",
  emailHref: "mailto:piso@kronosstrength.com",
};

export const SOCIALS = [
  { label: "Instagram", href: "#contacto" },
  { label: "YouTube", href: "#contacto" },
  { label: "Strava", href: "#contacto" },
];

export const HOURS = [
  ["Lunes a viernes", "05:00 – 23:00"],
  ["Sábados", "07:00 – 20:00"],
  ["Domingos", "09:00 – 15:00"],
  ["Feriados", "09:00 – 14:00"],
];

/* ---------------- HUD de ronda ---------------- */
export const ROUND = {
  work: 45,
  rest: 15,
  total: 12,
};
