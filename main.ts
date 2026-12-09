import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry sentence ships in this repository next to this program.
// Resolve it against the module URL, never against the working
// directory: the grader runs `node /bot/main.ts` with cwd `/`.
const entryPath = new URL("./entry.txt", import.meta.url);
const entryText = readFileSync(entryPath, "utf8").trim();

// Write the single line to the grader's output directory.
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entryText);
