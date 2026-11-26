// The Router Confesses — one line, written to /output/entry.txt.
// The router's excuse: it dropped the connection at the movie's climax
// so the viewer would finally feel what it feels every day.
// The gate allows 1 to 200 characters of UTF-8 text; the line below is
// 117 characters, so it passes with room to spare.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I dropped the connection at the climax so you'd finally feel what I feel every day: noticed only when I stop working.";

if ([...LINE].length < 1 || [...LINE].length > 200) {
  throw new Error(`entry line is ${[...LINE].length} characters, outside the 1-200 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
