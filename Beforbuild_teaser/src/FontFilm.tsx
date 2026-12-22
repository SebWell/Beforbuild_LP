import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { COLORS } from "./lib/constants";
import { COLS, ROWS, GLYPHS, WORD, WORD_MODULES, glyphInkCount } from "./font/glyphs";
import { GridWord } from "./font/GridWord";

const { fontFamily } = loadFont("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const FONT_FILM_DURATION = 720;

const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const fadeWindow = (frame: number, enter: number, exit: number): number => {
  const fade = 14;
  const inn =
    enter <= 0 ? 1 : interpolate(frame, [enter, enter + fade], [0, 1], clamp);
  const out = interpolate(frame, [exit - fade, exit], [1, 0], clamp);
  return inn * out;
};

const pad = (n: number): string => (n < 10 ? `0${n}` : `${n}`);

const timecode = (frame: number, fps: number): string => {
  const seconds = Math.floor(frame / fps);
  const f = frame % fps;
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `TC 00:${pad(m)}:${pad(s)}:${pad(f)}`;
};

const plateOf = (
  frame: number,
): { id: string; name: string; caption: string } => {
  if (frame < 250) {
    return {
      id: "01",
      name: "SPÉCIMEN",
      caption: "UNE MARQUE CONSTRUITE SUR UNE GRILLE",
    };
  }
  if (frame < 430) {
    return {
      id: "02",
      name: "CONSTRUCTION",
      caption: "UN MODULE À LA FOIS",
    };
  }
  if (frame < 590) {
    return {
      id: "03",
      name: "MODULES",
      caption: "CINQ MÉTIERS · UNE PLATEFORME",
    };
  }
  return { id: "04", name: "COLOPHON", caption: "BEFORBUILD.COM" };
};

const MODULES: ReadonlyArray<{ name: string; desc: string }> = [
  { name: "Bilan", desc: "Trésorerie et simulations" },
  { name: "Contrats", desc: "Signature électronique" },
  { name: "Planning", desc: "Gantt et jalons" },
  { name: "Documents", desc: "Lecture automatique" },
  { name: "Commercial", desc: "Réservations VEFA" },
];

const Label: React.FC<{ children: React.ReactNode; color?: string }> = ({
  children,
  color = COLORS.textSecondary,
}) => (
  <div
    style={{
      fontSize: 15,
      fontWeight: 500,
      letterSpacing: "0.18em",
      textTransform: "uppercase",
      color,
    }}
  >
    {children}
  </div>
);

const Chrome: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const plate = plateOf(frame);
  const opacity = interpolate(frame, [0, 12], [0, 1], clamp);
  return (
    <div style={{ opacity, fontFamily }}>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 4,
          backgroundColor: COLORS.brandLight,
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${(frame / FONT_FILM_DURATION) * 100}%`,
            backgroundColor: COLORS.brand,
          }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          top: 22,
          left: 56,
          right: 56,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 28,
              height: 28,
              backgroundColor: COLORS.brand,
              color: "#FFFFFF",
              fontWeight: 700,
              fontSize: 16,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            B
          </div>
          <Label color={COLORS.text}>BeForBuild</Label>
        </div>
        <Label>{plate.name}</Label>
      </div>
      <div
        style={{
          position: "absolute",
          top: 68,
          left: 56,
          right: 56,
          height: 1,
          backgroundColor: COLORS.border,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 68,
          left: 56,
          right: 56,
          height: 1,
          backgroundColor: COLORS.border,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 26,
          left: 56,
          right: 56,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Label>{`PL. ${plate.id}/04`}</Label>
        <Label>{plate.caption}</Label>
        <Label>{timecode(frame, fps)}</Label>
      </div>
    </div>
  );
};

const Stage: React.FC<{
  frame: number;
  enter: number;
  exit: number;
  children: React.ReactNode;
}> = ({ frame, enter, exit, children }) => (
  <AbsoluteFill style={{ opacity: fadeWindow(frame, enter, exit) }}>
    {children}
  </AbsoluteFill>
);

const Specimen: React.FC<{ frame: number }> = ({ frame }) => {
  const grid = interpolate(frame, [6, 22, 190, 220], [0, 0.85, 0.85, 0.12], clamp);
  const shade = interpolate(frame, [175, 210], [0, 1], clamp);
  const caption = interpolate(frame, [168, 186], [0, 1], clamp);

  return (
    <AbsoluteFill
      style={{
        padding: "96px 64px 108px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 40,
      }}
    >
      <GridWord
        text={WORD}
        cell={36}
        gap={18}
        frame={frame}
        startFrame={20}
        stagger={1.15}
        shade={shade}
        grid={grid}
        showCursor
      />
      <div style={{ opacity: caption, textAlign: "center" }}>
        <div
          style={{
            fontSize: 22,
            fontWeight: 500,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: COLORS.text,
          }}
        >
          Aucune courbe. Aucune diagonale.
        </div>
        <div
          style={{
            marginTop: 12,
            fontSize: 16,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: COLORS.textSecondary,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {`${WORD_MODULES.length} modules · grille ${COLS} × ${ROWS}`}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Construction: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const local = frame - 236;
  const cell = 48;
  const inkTotal = glyphInkCount("B");
  const placed = Math.min(
    inkTotal,
    Math.max(0, Math.floor((local - 12) / 4) + (local >= 12 ? 1 : 0)),
  );
  const rows = GLYPHS.B;
  const plateIn = spring({
    frame: local,
    fps,
    config: { damping: 18, stiffness: 90, mass: 0.7 },
  });

  return (
    <AbsoluteFill
      style={{
        padding: "100px 72px 108px",
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 72,
      }}
    >
      <div style={{ opacity: plateIn, transform: `translateY(${(1 - plateIn) * 16}px)` }}>
        <div
          style={{
            width: cell * 10,
            height: cell * 9,
            backgroundColor: "#171717",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)",
              backgroundSize: `${cell}px ${cell}px`,
            }}
          />
          {rows.map((line, row) =>
            line.split("").map((bit, col) => {
              const before = rows
                .slice(0, row)
                .reduce(
                  (sum, r) => sum + r.split("").filter((c) => c === "1").length,
                  0,
                );
              const inkIndex =
                before + line.slice(0, col).split("").filter((c) => c === "1").length;
              const isInk = bit === "1";
              const appear = isInk
                ? interpolate(local - 12 - inkIndex * 4, [0, 4], [0, 1], clamp)
                : 0;
              return (
                <div
                  key={`${row}-${col}`}
                  style={{
                    position: "absolute",
                    left: (3 + col) * cell,
                    top: (1 + row) * cell,
                    width: cell,
                    height: cell,
                    backgroundColor: "#FFFFFF",
                    opacity: appear,
                  }}
                />
              );
            }),
          )}
          <div
            style={{
              position: "absolute",
              left: 16,
              bottom: 12,
              color: "rgba(255,255,255,0.62)",
              fontSize: 13,
              letterSpacing: "0.16em",
            }}
          >
            BEFORBUILD / B
          </div>
        </div>
        <div
          style={{
            marginTop: 12,
            width: cell * 10,
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <Label>Fig. 02</Label>
          <Label>Lettre B</Label>
        </div>
      </div>
      <div style={{ width: 280, display: "flex", flexDirection: "column", gap: 26 }}>
        <Fact local={local} at={8} kicker="Grille" value="4 × 7" />
        <Fact local={local} at={28} kicker="Encre" value={`${placed} / ${inkTotal}`} accent />
        <Fact local={local} at={48} kicker="Vides" value={`${COLS * ROWS - inkTotal}`} />
        <Fact local={local} at={68} kicker="Règle" value="Aucune courbe." small />
      </div>
    </AbsoluteFill>
  );
};

const Fact: React.FC<{
  local: number;
  at: number;
  kicker: string;
  value: string;
  accent?: boolean;
  small?: boolean;
}> = ({ local, at, kicker, value, accent = false, small = false }) => {
  const opacity = interpolate(local, [at, at + 10], [0, 1], clamp);
  const y = interpolate(local, [at, at + 10], [10, 0], clamp);
  return (
    <div style={{ opacity, transform: `translateY(${y}px)` }}>
      <Label>{kicker}</Label>
      <div
        style={{
          marginTop: 4,
          fontSize: small ? 26 : 48,
          fontWeight: 600,
          letterSpacing: "-0.03em",
          color: accent ? COLORS.brand : COLORS.text,
          fontVariantNumeric: "tabular-nums",
          lineHeight: 1.1,
        }}
      >
        {value}
      </div>
    </div>
  );
};

const ModulesPlate: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const local = frame - 416;
  const rule = interpolate(local, [6, 22], [0, 1], clamp);

  return (
    <AbsoluteFill
      style={{
        padding: "108px 140px 120px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      <div style={{ width: 1400, margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 16,
          }}
        >
          <Label>Fig. 03</Label>
          <Label>5 modules</Label>
        </div>
        <div
          style={{
            height: 1,
            backgroundColor: COLORS.text,
            transform: `scaleX(${rule})`,
            transformOrigin: "left center",
            marginBottom: 22,
          }}
        />
        {MODULES.map((mod, i) => {
          const p = spring({
            frame: local - 12 - i * 7,
            fps,
            config: { damping: 16, stiffness: 110, mass: 0.6 },
          });
          return (
            <div
              key={mod.name}
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: 28,
                height: 88,
                opacity: p,
                transform: `translateY(${(1 - p) * 14}px)`,
              }}
            >
              <div
                style={{
                  width: 52,
                  fontSize: 18,
                  fontWeight: 600,
                  letterSpacing: "0.12em",
                  color: COLORS.brand,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {pad(i + 1)}
              </div>
              <div
                style={{
                  width: 260,
                  fontSize: 34,
                  fontWeight: 600,
                  color: COLORS.text,
                }}
              >
                {mod.name}
              </div>
              <div style={{ flex: 1, height: 8, backgroundColor: COLORS.brandLight }}>
                <div
                  style={{
                    width: `${p * 100}%`,
                    height: "100%",
                    backgroundColor: COLORS.brand,
                  }}
                />
              </div>
              <div style={{ width: 400, fontSize: 22, color: COLORS.textSecondary }}>
                {mod.desc}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const Colophon: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const local = frame - 576;
  const logo = spring({
    frame: local - 4,
    fps,
    config: { damping: 14, stiffness: 100, mass: 0.6 },
  });
  const tag = interpolate(local, [16, 30], [0, 1], clamp);
  const sub = interpolate(local, [26, 40], [0, 1], clamp);
  const url = interpolate(local, [36, 50], [0, 1], clamp);
  const line = interpolate(local, [36, 52], [0, 1], clamp);

  return (
    <AbsoluteFill
      style={{
        padding: "96px 64px 108px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 26,
      }}
    >
      <div style={{ opacity: logo, transform: `scale(${0.94 + logo * 0.06})` }}>
        <Img src={staticFile("logo-beforbuild.png")} style={{ height: 48 }} />
      </div>
      <GridWord
        text={WORD}
        cell={28}
        gap={14}
        frame={frame}
        startFrame={-400}
        stagger={0}
        shade={1}
        grid={0}
      />
      <div style={{ textAlign: "center" }}>
        <div
          style={{
            opacity: tag,
            fontSize: 30,
            fontWeight: 500,
            color: COLORS.text,
            letterSpacing: "-0.02em",
          }}
        >
          Le logiciel promoteur immobilier assisté par agents IA
        </div>
        <div
          style={{
            opacity: sub,
            marginTop: 10,
            fontSize: 20,
            color: COLORS.textSecondary,
          }}
        >
          5 modules métier, une seule plateforme, vos agents IA en renfort.
        </div>
      </div>
      <div style={{ opacity: url, textAlign: "center" }}>
        <div
          style={{
            width: 96,
            height: 3,
            margin: "0 auto 12px",
            backgroundColor: COLORS.brand,
            transform: `scaleX(${line})`,
          }}
        />
        <div
          style={{
            fontSize: 20,
            fontWeight: 600,
            letterSpacing: "0.14em",
            color: COLORS.brand,
          }}
        >
          beforbuild.com
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const FontFilm: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, fontFamily, color: COLORS.text }}>
      <Stage frame={frame} enter={0} exit={258}>
        <Specimen frame={frame} />
      </Stage>
      <Stage frame={frame} enter={244} exit={444}>
        <Construction frame={frame} fps={fps} />
      </Stage>
      <Stage frame={frame} enter={430} exit={604}>
        <ModulesPlate frame={frame} fps={fps} />
      </Stage>
      <Stage frame={frame} enter={590} exit={900}>
        <Colophon frame={frame} fps={fps} />
      </Stage>
      <Chrome frame={frame} fps={fps} />
    </AbsoluteFill>
  );
};
