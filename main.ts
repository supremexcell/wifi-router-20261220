import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Line: Your Wi-Fi Router Finally Confesses. The router's
// confession: it never actually dies at night. It plays dead at
// 9pm, every night, purely to watch its owner crawl behind the
// TV with a flashlight and beg a plastic box to come back. The
// grudge is specific (the nightly reboot ritual), the delivery
// is deadpan, and the punchline lands on the last words.
const CONFESSION =
  "I play dead at 9pm every night just to watch you crawl behind the TV with a flashlight, whispering 'please' to a plastic box.";

// The gate accepts 1..280 UTF-8 characters, not only white space.
const GATE_CAP = 280;

function checkConfession(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > GATE_CAP) {
    throw new Error(`Confession must be 1-${GATE_CAP} characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("Confession must not be only white space");
  }
  if (Buffer.from(text, "utf-8").toString("utf-8") !== text) {
    throw new Error("Confession failed UTF-8 round-trip validation");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("Confession must be a single line with no newlines");
  }
  // The ranking tie-break counts bytes, so hold the byte length
  // inside the same cap as the character count.
  if (Buffer.byteLength(text, "utf-8") > GATE_CAP) {
    throw new Error(`Confession exceeds the ${GATE_CAP}-byte cap`);
  }
  // The joke needs the router to admit the deaths are staged,
  // right up front, in first person.
  if (!text.startsWith("I play dead")) {
    throw new Error("Confession must open with the router admitting it plays dead");
  }
  // And it needs the nightly ritual and the begging at the end,
  // where the punchline lands.
  if (!text.endsWith("to a plastic box.")) {
    throw new Error("Confession must end on the plastic box punchline");
  }
}

checkConfession(CONFESSION);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, CONFESSION, { encoding: "utf-8", mode: 0o644 });
chmodSync(entryPath, 0o644);
