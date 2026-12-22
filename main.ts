import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// A real appraisal note, filed by the plant: rating first, then the
// watering record, the yellowing evidence, and the owner's public spin.
const beats = {
  rating: "Rating: Needs Improvement.",
  record: "Watered me twice in August, then a guilt-flood;",
  evidence: "I yellowed three leaves in protest,",
  spin: "yet he still tells guests I'm 'thriving' from my dark corner by the router.",
};

const entry = `${beats.rating} ${beats.record} ${beats.evidence} ${beats.spin}`;

function audit(text: string): void {
  if (!text.trim()) throw new Error("entry is empty");
  if (text.includes("\n")) throw new Error("entry must be exactly one line");
  if (text.length + 1 > 200) throw new Error(`entry too long with newline: ${text.length + 1} > 200`);
  if (!/^Rating:/.test(text)) throw new Error("must open like an appraisal");
  if (!/Watered/.test(text) || !/yellowed/.test(text)) throw new Error("needs watering and yellowing specifics");
  if (text !== text.trim()) throw new Error("no leading/trailing whitespace");
  // Gate audit: corporate verdict plus light-placement evidence, so the
  // review scores placement as well as watering.
  if (!/Needs Improvement/.test(text)) throw new Error("needs a corporate rating verdict");
  if (!/dark corner/.test(text)) throw new Error("needs the light-placement complaint");
}

audit(entry);

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", "utf8");
chmodSync(out, 0o644);
console.log(entry);
