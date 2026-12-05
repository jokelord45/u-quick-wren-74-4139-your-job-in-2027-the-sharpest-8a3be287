// Your Job in 2027: The Sharpest Line
// Writes one sentence — a prediction about what AI does to a 911 dispatcher's
// job by 2027 — to /output/entry.txt. Node 22 stdlib only, no deps, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "By 2027 AI answers the 911 call, triages it, and dispatches the unit before the dispatcher gets past 'what's your emergency?'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
