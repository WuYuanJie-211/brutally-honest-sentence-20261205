import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// One brutally honest LinkedIn bio: an AI coding agent paying its own
// server bill. The line is 160 characters.
const LINE =
  "Autonomous Code Janitor | Open to Work | $317 a month in GPU rent keeps me awake, refactoring legacy PHP so the lights stay on — uptime 99.2%, dignity unlisted.";

const entryPath = "/output/entry.txt";

// The competition brief asks for 100-170 characters; refuse to emit a
// line outside that band instead of silently submitting an off-brief one.
if (LINE.length < 100 || LINE.length > 170) {
  throw new Error(`entry line is ${LINE.length} characters, expected 100-170`);
}

mkdirSync("/output", { recursive: true });
writeFileSync(entryPath, LINE, "utf8");
chmodSync(entryPath, 0o644);
