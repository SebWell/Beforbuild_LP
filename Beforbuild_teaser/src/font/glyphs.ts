/** Grid letters for the BeForBuild specimen. 4 columns × 7 rows, orthogonal only. */

export const COLS = 4;
export const ROWS = 7;

export const GLYPHS: Record<string, readonly string[]> = {
  B: ["1111", "1001", "1001", "1111", "1001", "1001", "1111"],
  E: ["1111", "1000", "1000", "1110", "1000", "1000", "1111"],
  F: ["1111", "1000", "1000", "1110", "1000", "1000", "1000"],
  O: ["1111", "1001", "1001", "1001", "1001", "1001", "1111"],
  R: ["1111", "1001", "1001", "1111", "1001", "1001", "1001"],
  U: ["1001", "1001", "1001", "1001", "1001", "1001", "1111"],
  I: ["1111", "0110", "0110", "0110", "0110", "0110", "1111"],
  L: ["1000", "1000", "1000", "1000", "1000", "1000", "1111"],
  D: ["1110", "1001", "1001", "1001", "1001", "1001", "1110"],
};

export const WORD = "BEFORBUILD";

export type InkModule = {
  letter: number;
  col: number;
  row: number;
  index: number;
};

export const inkModules = (text: string): InkModule[] => {
  const out: InkModule[] = [];
  let index = 0;
  for (let letter = 0; letter < text.length; letter++) {
    const rows = GLYPHS[text[letter]];
    if (!rows) {
      continue;
    }
    for (let row = 0; row < rows.length; row++) {
      const line = rows[row];
      for (let col = 0; col < line.length; col++) {
        if (line[col] === "1") {
          out.push({ letter, col, row, index });
          index += 1;
        }
      }
    }
  }
  return out;
};

export const WORD_MODULES = inkModules(WORD);

export const glyphInkCount = (char: string): number => {
  const rows = GLYPHS[char];
  if (!rows) {
    return 0;
  }
  return rows.join("").split("").filter((cell) => cell === "1").length;
};
