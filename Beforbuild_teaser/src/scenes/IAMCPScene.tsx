import { AbsoluteFill, Img, useCurrentFrame, useVideoConfig } from "remotion";
import { staticFile } from "remotion";
import { COLORS } from "../lib/constants";
import { fadeIn, slideUp, scaleIn } from "../lib/animations";

// Slide IA & MCP : les agents IA se connectent aux données projets.
export const IAMCPScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = fadeIn(frame, 3, 12);
  const titleY = slideUp(frame, 3, 30);
  const subOpacity = fadeIn(frame, 18, 15);
  const subY = slideUp(frame, 18, 20);

  const cardScale = scaleIn(frame, fps, 30);
  const cardOpacity = fadeIn(frame, 30, 15);

  const bullets = [
    "Ask questions in plain language, get answers with sources",
    "Documents are read, indexed and summarized automatically",
    "Your AI agents connect to project data via the MCP server",
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bg,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Img
        src={staticFile("plan-architecte.webp")}
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.03,
        }}
      />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          maxWidth: 1100,
          textAlign: "center",
          padding: "0 60px",
        }}
      >
        <div
          style={{
            fontSize: 64,
            fontWeight: 800,
            color: COLORS.text,
            lineHeight: 1.15,
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
          }}
        >
          An AI that knows{" "}
          <span style={{ color: COLORS.brand }}>your projects</span>
        </div>

        <div
          style={{
            fontSize: 28,
            color: COLORS.textSecondary,
            fontWeight: 400,
            marginTop: 16,
            opacity: subOpacity,
            transform: `translateY(${subY}px)`,
          }}
        >
          Ask your data in plain language. Get answers with sources.
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
            marginTop: 40,
            opacity: cardOpacity,
            transform: `scale(${cardScale})`,
            backgroundColor: COLORS.bgCard,
            border: `1px solid ${COLORS.border}`,
            borderRadius: 12,
            padding: "28px 40px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
          }}
        >
          {bullets.map((b, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 12,
                textAlign: "left",
              }}
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  backgroundColor: COLORS.brand,
                  marginTop: 8,
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontSize: 22,
                  color: COLORS.text,
                  fontWeight: 500,
                  lineHeight: 1.4,
                }}
              >
                {b}
              </span>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
