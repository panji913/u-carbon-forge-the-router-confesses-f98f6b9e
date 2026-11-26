// The Router Confesses — one line, written to /output/entry.txt.
// The router's excuse: it dropped the connection at the movie's climax
// so the viewer would finally feel what it feels every day.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I dropped the connection at the climax so you'd finally feel what I feel every day: noticed only when I stop working.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
