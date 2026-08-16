import { AbsoluteFill, Img, staticFile } from "remotion";
import { COLORS } from "../lib/constants";

// Bandeau LinkedIn BeForBuild — 1584×396 (ratio 4:1).
// Rendu prévu en 2× (--scale=2) puis downscale Lanczos → PNG net.

type BannerLang = "fr" | "en";

type BannerCopy = {
  modules: readonly string[];
  headlineLine1: string;
  headlineLine2Before: string;
  headlineAccent: string;
  cta: string;
  projectName: string;
  projectMeta: string;
  status: string;
  moduleCards: readonly { name: string; hint: string }[];
  activityTitle: string;
  moduleCol: string;
  statusCol: string;
  rows: readonly { label: string; module: string; status: string; ok: boolean }[];
};

const COPY: Record<BannerLang, BannerCopy> = {
  fr: {
    modules: ["Bilan", "Contrats", "Planning", "Documents", "Commercial"],
    headlineLine1: "Le logiciel promoteur",
    headlineLine2Before: "immobilier ",
    headlineAccent: "assisté par IA",
    cta: "Demander une démo",
    projectName: "Résidence Les Oliviers",
    projectMeta: "Projet · Lyon 3e",
    status: "En cours",
    moduleCards: [
      { name: "Bilan", hint: "Suivi" },
      { name: "Contrats", hint: "Signatures" },
      { name: "Planning", hint: "Jalons" },
      { name: "Documents", hint: "OCR" },
      { name: "Commercial", hint: "CRM" },
    ],
    activityTitle: "Activité récente",
    moduleCol: "Module",
    statusCol: "Statut",
    rows: [
      { label: "Permis de construire déposé", module: "Planning", status: "Fait", ok: true },
      { label: "CCTP Lot Gros œuvre indexé", module: "Documents", status: "OCR", ok: true },
      { label: "Réservation lot A12 à signer", module: "Contrats", status: "À faire", ok: false },
    ],
  },
  en: {
    modules: ["Profit plan", "Contracts", "Planning", "Documents", "Sales"],
    headlineLine1: "Property development",
    headlineLine2Before: "software ",
    headlineAccent: "powered by AI",
    cta: "Book a demo",
    projectName: "Les Oliviers Residence",
    projectMeta: "Project · Lyon 3rd",
    status: "In progress",
    moduleCards: [
      { name: "Profit plan", hint: "Tracking" },
      { name: "Contracts", hint: "Signatures" },
      { name: "Planning", hint: "Milestones" },
      { name: "Documents", hint: "OCR" },
      { name: "Sales", hint: "CRM" },
    ],
    activityTitle: "Recent activity",
    moduleCol: "Module",
    statusCol: "Status",
    rows: [
      { label: "Building permit filed", module: "Planning", status: "Done", ok: true },
      { label: "Structural works specs indexed", module: "Documents", status: "OCR", ok: true },
      { label: "Unit A12 reservation to sign", module: "Contracts", status: "To do", ok: false },
    ],
  },
};

const SHARP_TEXT: React.CSSProperties = {
  WebkitFontSmoothing: "antialiased",
  MozOsxFontSmoothing: "grayscale",
  textRendering: "geometricPrecision",
};

const Window: React.FC<{ copy: BannerCopy }> = ({ copy }) => (
  <div
    style={{
      width: 520,
      background: COLORS.bgCard,
      border: "1px solid #d0d7dd",
      borderRadius: 8,
      overflow: "hidden",
      // Ombre plus courte = moins de soft-blur perçu après compression LinkedIn
      boxShadow: "0 8px 20px rgba(20,70,60,0.12)",
      ...SHARP_TEXT,
    }}
  >
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 5,
        padding: "6px 10px",
        background: "#f5f7f9",
        borderBottom: `1px solid ${COLORS.border}`,
      }}
    >
      <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#f97373" }} />
      <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#f5c044" }} />
      <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#5ecb8a" }} />
      <span
        style={{
          marginLeft: 8,
          background: "#fff",
          border: `1px solid ${COLORS.border}`,
          borderRadius: 4,
          padding: "2px 8px",
          fontSize: 10,
          fontWeight: 500,
          color: COLORS.textMuted,
        }}
      >
        app.beforbuild.com
      </span>
    </div>

    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "10px 12px 8px",
      }}
    >
      <div>
        <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.text, letterSpacing: "-0.01em" }}>
          {copy.projectName}
        </div>
        <div style={{ fontSize: 10, color: COLORS.textMuted, marginTop: 2 }}>{copy.projectMeta}</div>
      </div>
      <span
        style={{
          fontSize: 10,
          fontWeight: 700,
          color: COLORS.brand,
          background: `${COLORS.brand}14`,
          padding: "4px 9px",
          borderRadius: 100,
        }}
      >
        {copy.status}
      </span>
    </div>

    <div style={{ display: "flex", gap: 5, padding: "0 10px 8px" }}>
      {copy.moduleCards.map((m) => {
        const active = m.name === "Planning";
        return (
          <div
            key={m.name}
            style={{
              flex: 1,
              border: `1px solid ${active ? COLORS.brand : COLORS.border}`,
              borderRadius: 6,
              padding: "7px 4px",
              textAlign: "center",
              background: active ? `${COLORS.brand}0A` : COLORS.bgCard,
            }}
          >
            <div
              style={{
                fontSize: 10,
                fontWeight: 700,
                color: active ? COLORS.brand : COLORS.text,
                lineHeight: 1.15,
              }}
            >
              {m.name}
            </div>
            <div style={{ fontSize: 9, color: COLORS.textMuted, marginTop: 2 }}>{m.hint}</div>
          </div>
        );
      })}
    </div>

    <div
      style={{
        margin: "0 10px 10px",
        border: `1px solid ${COLORS.border}`,
        borderRadius: 6,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          display: "flex",
          padding: "6px 9px",
          fontSize: 9,
          fontWeight: 600,
          color: COLORS.textMuted,
          background: COLORS.bgSoft,
          borderBottom: `1px solid ${COLORS.border}`,
        }}
      >
        <span style={{ flex: 2.2 }}>{copy.activityTitle}</span>
        <span style={{ flex: 1, textAlign: "right" }}>{copy.moduleCol}</span>
        <span style={{ flex: 0.9, textAlign: "center" }}>{copy.statusCol}</span>
      </div>
      {copy.rows.map((row) => (
        <div
          key={row.label}
          style={{
            display: "flex",
            alignItems: "center",
            padding: "6px 9px",
            borderTop: `1px solid ${COLORS.borderLight}`,
            fontSize: 11,
          }}
        >
          <span style={{ flex: 2.2, fontWeight: 600, color: COLORS.text }}>{row.label}</span>
          <span style={{ flex: 1, textAlign: "right", fontSize: 10, color: COLORS.textSecondary }}>
            {row.module}
          </span>
          <span
            style={{
              flex: 0.9,
              textAlign: "center",
              fontSize: 9,
              fontWeight: 700,
              padding: "3px 0",
              borderRadius: 100,
              color: row.ok ? COLORS.brand : COLORS.textSecondary,
              background: row.ok ? `${COLORS.brand}15` : COLORS.bgSoft,
            }}
          >
            {row.status}
          </span>
        </div>
      ))}
    </div>
  </div>
);

const LinkedInBannerBase: React.FC<{ lang: BannerLang }> = ({ lang }) => {
  const copy = COPY[lang];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bg,
        overflow: "hidden",
        ...SHARP_TEXT,
      }}
    >
      {/* Halo sans transform translate (évite le soft subpixel) */}
      <div
        style={{
          position: "absolute",
          top: -252,
          left: 342,
          width: 900,
          height: 900,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(23,132,89,0.06) 0%, rgba(23,132,89,0) 65%)",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          height: "100%",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: 28,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 12,
            flexShrink: 0,
          }}
        >
          <Img
            src={staticFile("logo-beforbuild.png")}
            style={{
              height: 40,
              width: "auto",
              objectFit: "contain",
              objectPosition: "left",
              imageRendering: "auto",
            }}
          />

          <div
            style={{
              fontSize: 28,
              fontWeight: 800,
              color: COLORS.text,
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              maxWidth: 420,
            }}
          >
            {copy.headlineLine1}
            <br />
            {copy.headlineLine2Before}
            <span style={{ color: COLORS.brand }}>{copy.headlineAccent}</span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
            {copy.modules.map((name) => (
              <span
                key={name}
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: COLORS.textSecondary,
                  background: COLORS.bgSoft,
                  border: `1px solid ${COLORS.border}`,
                  borderRadius: 4,
                  padding: "4px 8px",
                }}
              >
                {name}
              </span>
            ))}
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", marginTop: 2 }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                background: COLORS.brand,
                color: "#fff",
                padding: "10px 16px",
                borderRadius: 6,
                fontSize: 14,
                fontWeight: 700,
              }}
            >
              {copy.cta}
            </span>
          </div>
        </div>

        <div style={{ flexShrink: 0 }}>
          <Window copy={copy} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Bandeau LinkedIn FR · out/linkedin-banner-fr.png */
export const LinkedInBanner: React.FC = () => <LinkedInBannerBase lang="fr" />;

/** Bandeau LinkedIn EN · out/linkedin-banner-en.png */
export const LinkedInBannerEn: React.FC = () => <LinkedInBannerBase lang="en" />;
