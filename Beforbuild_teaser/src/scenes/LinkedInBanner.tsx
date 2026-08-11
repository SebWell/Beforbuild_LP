import { AbsoluteFill, Img, staticFile } from "remotion";

// Bandeau LinkedIn BeForBuild — 1584×396 (ratio 4:1).
// Fond dégradé brand, logo + tagline à gauche, aperçu mockup à droite.
export const LinkedInBanner: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(120deg, #0d3d2c 0%, #14694c 45%, #178459 75%, #1f9c6d 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 72px",
        overflow: "hidden",
      }}
    >
      {/* Texture plan d'architecte en filigrane */}
      <Img
        src={staticFile("plan-architecte.webp")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.06,
        }}
      />

      {/* Côté gauche : logo + tagline */}
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          gap: 22,
          maxWidth: 620,
        }}
      >
        <Img
          src={staticFile("logo-beforbuild.webp")}
          style={{ height: 74, objectFit: "contain", objectPosition: "left" }}
        />

        <div
          style={{
            fontSize: 44,
            fontWeight: 800,
            color: "#FFFFFF",
            lineHeight: 1.25,
            letterSpacing: "-0.02em",
          }}
        >
          Property development software,
          <br />
          <span style={{ color: "#9ef0cd" }}>with AI agents built in</span>
        </div>

        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            fontSize: 20,
            color: "rgba(255,255,255,0.92)",
            fontWeight: 500,
          }}
        >
          <span
            style={{
              display: "inline-block",
              padding: "8px 20px",
              borderRadius: 100,
              background: "#FFFFFF",
              color: "#14694c",
              fontWeight: 700,
              fontSize: 18,
            }}
          >
            beforbuild.com
          </span>
          <span style={{ color: "rgba(255,255,255,0.75)", fontSize: 18 }}>
            Bilan · Contrats · Planning · Documents · Commercial
          </span>
        </div>
      </div>

      {/* Côté droit : aperçu produit (vignettes modules) */}
      <div
        style={{
          position: "relative",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 14,
          width: 560,
        }}
      >
        {[
          { icon: "💶", label: "Bilan", sub: "Profit plan & cash flow" },
          { icon: "📄", label: "Contrats", sub: "Contracts & e-signatures" },
          { icon: "📅", label: "Planning", sub: "Gantt & critical path" },
          { icon: "🗂️", label: "Documents", sub: "OCR & AI search" },
        ].map((c) => (
          <div
            key={c.label}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              background: "rgba(255,255,255,0.10)",
              border: "1px solid rgba(255,255,255,0.22)",
              borderRadius: 12,
              padding: "14px 16px",
            }}
          >
            <span style={{ fontSize: 26 }}>{c.icon}</span>
            <div>
              <div style={{ fontSize: 20, fontWeight: 700, color: "#FFFFFF" }}>
                {c.label}
              </div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,0.78)" }}>
                {c.sub}
              </div>
            </div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
