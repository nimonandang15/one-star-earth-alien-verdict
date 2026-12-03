import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-star review of planet Earth, filed by a disappointed alien tourist.
// Two sentences, 190 characters, deadpan throughout: one concrete grievance
// (the airport security queue) and a verdict a real review site would print.
const ENTRY =
  "One star: airport security made me remove all four shoes, then kept my tentacles in a tray for three hours while my luggage orbited the carousel alone. Would not recommend to my home planet.";

// The grader sandbox provides /output. ENTRY_OUTPUT_DIR exists only so the
// write logic can be exercised locally against a scratch directory; it
// defaults to /output and the program reads nothing outside this repository.
const outputDir = process.env.ENTRY_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
