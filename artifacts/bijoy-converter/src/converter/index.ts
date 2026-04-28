/**
 * Public entry point for the Unicode → Bijoy (SutonnyMJ) converter.
 *
 * Pipeline:
 *   normalize → tokenize → process each cluster → join.
 *
 * Non-Bangla text passes through verbatim, so mixed English+Bangla input
 * is handled correctly.
 */

import { processCluster } from "./cluster";
import { mapBaseChar } from "./mapping";
import { normalizeText } from "./normalize";
import { tokenizeClusters } from "./tokenize";

export { normalizeText } from "./normalize";
export { tokenizeClusters } from "./tokenize";
export { analyzeCluster, processCluster } from "./cluster";
export { mapBaseChar } from "./mapping";

/**
 * Convert a string of Unicode Bangla into SutonnyMJ-encoded ASCII.
 *
 * Only Bangla (Bengali Unicode block) characters that the converter knows
 * how to handle are transformed. Latin/English text, other scripts,
 * whitespace, ASCII punctuation, emoji, etc. are returned unchanged.
 */
export function convertToBijoy(input: string): string {
  if (!input) return "";
  const normalized = normalizeText(input);
  const tokens = tokenizeClusters(normalized);
  let out = "";
  for (const t of tokens) {
    switch (t.kind) {
      case "passthrough":
        // Keep non-Bangla text verbatim, but still map explicitly supported
        // punctuation (e.g. smart quotes) when a direct mapping exists.
        out += Array.from(t.text, (ch) => mapBaseChar(ch)).join("");
        break;
      case "bangla-atom":
        out += mapBaseChar(t.text);
        break;
      case "bangla":
        out += processCluster(t.text);
        break;
    }
  }
  return out;
}
