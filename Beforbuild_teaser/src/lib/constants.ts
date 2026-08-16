export const COLORS = {
  bg: "#FFFFFF",
  bgSoft: "#F8F9FA",
  bgCard: "#FFFFFF",
  border: "#E5E7EB",
  borderLight: "#F0F0F0",
  text: "#111111",
  textSecondary: "#6B7280",
  textMuted: "#9CA3AF",
  brand: "#178459",
  brandDark: "#14694c",
  brandLight: "#e8f9f2",
  brandBg: "#F0FBF6",
};

export const FPS = 30;

// Voix off par scène (durées mesurées en frames @30fps, arrondies au sup).
export const VOICE_DURATION_FRAMES = {
  hook: 208, // 6.92s
  bilan: 304, // 10.12s
  contrats: 251, // 8.36s
  planning: 218, // 7.24s
  documents: 215, // 7.15s
  commercial: 233, // 7.76s
  ia: 189, // 6.27s
  cta: 115, // 3.81s
} as const;

// Marge de respiration après la voix (frames).
const PAD = 60; // 2s
const PAD_MODULE = 50; // marge sur les slides modules

// Durée de chaque scène (logo muet + voix + marge).
export const SCENE_DURATIONS = {
  logo: 60, // 2s muet
  hook: VOICE_DURATION_FRAMES.hook + PAD,
  bilan: VOICE_DURATION_FRAMES.bilan + PAD_MODULE,
  contrats: VOICE_DURATION_FRAMES.contrats + PAD_MODULE,
  planning: VOICE_DURATION_FRAMES.planning + PAD_MODULE,
  documents: VOICE_DURATION_FRAMES.documents + PAD_MODULE,
  commercial: VOICE_DURATION_FRAMES.commercial + PAD_MODULE,
  ia: VOICE_DURATION_FRAMES.ia + PAD,
  cta: VOICE_DURATION_FRAMES.cta + PAD,
} as const;

export const MODULE_SCENES = ["bilan", "contrats", "planning", "documents", "commercial"] as const;

// Durée totale de la scène modules = somme des 5 modules.
export const MODULES_TOTAL = MODULE_SCENES.reduce(
  (sum, m) => sum + SCENE_DURATIONS[m],
  0,
);

// Durée d'un slide module = moitié de la scène.
export const MODULE_SLIDE_DURATION = (mod: (typeof MODULE_SCENES)[number]) =>
  Math.floor(SCENE_DURATIONS[mod] / 2);

export const MODULES = [
  {
    key: "bilan",
    name: "Financials",
    subtitle: "Financial tracking & simulations",
    subtitle2: "Standardized profit plan & real-time cash flow",
  },
  {
    key: "contrats",
    name: "Contracts",
    subtitle: "Contract management & signatures",
    subtitle2: "Amendments, service orders & e-signatures",
  },
  {
    key: "planning",
    name: "Planning",
    subtitle: "Gantt planning & milestones",
    subtitle2: "Critical path & proactive alerts",
  },
  {
    key: "documents",
    name: "Documents",
    subtitle: "Smart document management & AI",
    subtitle2: "Automatic OCR & AI indexing",
  },
  {
    key: "commercial",
    name: "Sales",
    subtitle: "CRM & VEFA reservations",
    subtitle2: "Dynamic price grid & buyer pipeline",
  },
] as const;
