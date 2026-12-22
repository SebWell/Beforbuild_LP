import { interpolate } from "remotion";
import { COLORS } from "../lib/constants";
import { COLS, ROWS, inkModules } from "./glyphs";

type GridWordProps = {
  text: string;
  cell: number;
  gap: number;
  frame: number;
  startFrame: number;
  stagger: number;
  ink?: string;
  shade?: number;
  grid?: number;
  explode?: number;
  showCursor?: boolean;
};

const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

export const wordWidth = (text: string, cell: number, gap: number): number =>
  text.length * COLS * cell + Math.max(0, text.length - 1) * gap;

export const wordHeight = (cell: number): number => ROWS * cell;

export const GridWord: React.FC<GridWordProps> = ({
  text,
  cell,
  gap,
  frame,
  startFrame,
  stagger,
  ink = COLORS.text,
  shade = 0,
  grid = 0,
  explode = 0,
  showCursor = false,
}) => {
  const modules = inkModules(text);
  const width = wordWidth(text, cell, gap);
  const height = wordHeight(cell);
  const letterW = COLS * cell;

  let cursor: (typeof modules)[number] | null = null;
  if (showCursor) {
    for (let i = modules.length - 1; i >= 0; i--) {
      const local = frame - startFrame - modules[i].index * stagger;
      if (local >= 0 && local < 7) {
        cursor = modules[i];
        break;
      }
    }
  }

  return (
    <div style={{ position: "relative", width, height }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          width,
          top: 2 * cell,
          height: 3 * cell,
          backgroundColor: COLORS.brand,
          opacity: shade * 0.22,
        }}
      />
      {text.split("").map((char, letter) => {
        const x = letter * (letterW + gap);
        return (
          <div
            key={`${char}-${letter}`}
            style={{
              position: "absolute",
              left: x,
              top: 0,
              width: letterW,
              height,
              opacity: grid,
              backgroundImage: `linear-gradient(to right, ${COLORS.border} 1px, transparent 1px), linear-gradient(to bottom, ${COLORS.border} 1px, transparent 1px)`,
              backgroundSize: `${cell}px ${cell}px`,
              borderRight: `1px solid ${COLORS.border}`,
              borderBottom: `1px solid ${COLORS.border}`,
            }}
          />
        );
      })}
      {modules.map((mod) => {
        const local = frame - startFrame - mod.index * stagger;
        const opacity = interpolate(local, [0, 3], [0, 1], clamp);
        const dy = interpolate(local, [0, 3], [5, 0], clamp);
        const lift = (mod.row - 3) * explode * 5;
        const x = mod.letter * (letterW + gap) + mod.col * cell;
        return (
          <div
            key={mod.index}
            style={{
              position: "absolute",
              left: x - 0.5,
              top: mod.row * cell - 0.5 + dy + lift,
              width: cell + 1,
              height: cell + 1,
              backgroundColor: ink,
              opacity,
            }}
          />
        );
      })}
      {cursor ? (
        <div
          style={{
            position: "absolute",
            left: cursor.letter * (letterW + gap) + cursor.col * cell - 3,
            top: cursor.row * cell - 3 + (cursor.row - 3) * explode * 5,
            width: cell + 6,
            height: cell + 6,
            border: `2px solid ${COLORS.brand}`,
            boxSizing: "border-box",
          }}
        />
      ) : null}
    </div>
  );
};
