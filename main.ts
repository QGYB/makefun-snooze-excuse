import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Five more minutes, and then everything becomes the problem of 6:35 me, who I've never met and owe nothing.";

const MAX_CODE_POINTS = 200;

// LF, VT, FF, CR, NEL, LINE SEPARATOR, PARAGRAPH SEPARATOR
const LINE_BREAK_CODE_POINTS = new Set([
  0x0a, 0x0b, 0x0c, 0x0d, 0x85, 0x2028, 0x2029,
]);

function validate(line: string): string {
  const chars = [...line];
  if (chars.length === 0) {
    throw new Error("Entry line is empty.");
  }
  if (chars.length > MAX_CODE_POINTS) {
    throw new Error(
      `Entry line is ${chars.length} code points; the limit is ${MAX_CODE_POINTS}.`,
    );
  }
  if (chars.some((ch) => LINE_BREAK_CODE_POINTS.has(ch.codePointAt(0)!))) {
    throw new Error("Entry line must not contain a line break.");
  }
  return line;
}

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const line = validate(LINE);
  mkdirSync(outputDir, { recursive: true });
  const target = join(outputDir, "entry.txt");
  writeFileSync(target, line, { encoding: "utf8" });
  console.log(`Wrote ${chars(line)} characters to ${target}`);
}

function chars(line: string): number {
  return [...line].length;
}

main();
