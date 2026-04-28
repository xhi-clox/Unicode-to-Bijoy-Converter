/**
 * Stage 1 — Normalization.
 *
 *  - Apply Unicode NFC normalization (this composes ো from ে+া etc.).
 *  - Strip zero-width joiners / non-joiners and the BOM (these often
 *    sneak in from web copies and break cluster boundaries).
 *  - Preserve all whitespace, punctuation, and non-Bangla characters.
 */

const STRIP_CHARS = new Set<string>([
  "\uFEFF", // BOM
  "\u200B", // zero-width space
  "\u200C", // zero-width non-joiner
  "\u200D", // zero-width joiner
]);

export function normalizeText(input: string): string {
  if (!input) return "";

  // 1. NFC normalization composes characters (like য়)
  let normalized = input.normalize("NFC");

  // 2. Fix potential decomposition issues that NFC might miss or 
  // that are common in copy-pasted text.
  normalized = normalized
    .replace(/\u09AF\u09BC/g, "\u09DF") // য + ় -> য়
    .replace(/\u09A1\u09BC/g, "\u09DC") // ড + ় -> ড়
    .replace(/\u09A2\u09BC/g, "\u09DD") // ঢ + ় -> ঢ়
    .replace(/\u09B0\u09BC/g, "\u09DC"); // র + ় -> ড় (sometimes used incorrectly)

  let out = "";
  for (const ch of normalized) {
    if (!STRIP_CHARS.has(ch)) {
      out += ch;
    }
  }
  return out;
}
