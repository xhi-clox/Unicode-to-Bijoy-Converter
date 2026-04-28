/**
 * Stage 2 — Tokenization into grapheme-like clusters.
 *
 * The tokenizer's job is to decide what gets converted vs. what passes
 * through verbatim. The rule is strict:
 *
 *   - A character is processed ONLY if it lives in the Bengali Unicode
 *     block (U+0980–U+09FF) AND is one of the categories we know how to
 *     handle (consonant, independent vowel, kar, hasant, nukta, modifier,
 *     digit, or Bangla punctuation).
 *
 *   - Everything else — Latin/English letters, Devanagari (Hindi),
 *     Arabic, CJK, emoji, whitespace, ASCII punctuation, even unmapped
 *     code points inside the Bengali block — is kept verbatim.
 *
 * Token kinds:
 *
 *   1. "bangla"      — a full grapheme cluster
 *                        base (consonant or independent vowel)
 *                        + optional nukta
 *                        + zero or more (hasant + consonant + nukta?)
 *                        + zero or more vowel signs (kar / compound kar)
 *                        + zero or more modifiers (ং, ঃ, ঁ)
 *
 *   2. "bangla-atom" — a single standalone Bangla code point that maps
 *                       1:1 (digit, danda, or a stray modifier/kar with no base).
 *
 *   3. "passthrough" — any run of non-Bangla / unrecognized characters.
 */

import {
  ALL_KARS,
  BANGLA_PUNCTUATION,
  CONSONANTS,
  DIGITS,
  HASANT,
  INDEPENDENT_VOWELS,
  MODIFIERS,
  NUKTA,
} from "./constants";

export type Token =
  | { kind: "bangla"; text: string }
  | { kind: "bangla-atom"; text: string }
  | { kind: "passthrough"; text: string };

const RA = "\u09B0";

function isBaseStart(ch: string): boolean {
  return CONSONANTS.has(ch) || INDEPENDENT_VOWELS.has(ch);
}

function isStandaloneAtom(ch: string): boolean {
  return (
    Object.prototype.hasOwnProperty.call(DIGITS, ch) ||
    Object.prototype.hasOwnProperty.call(BANGLA_PUNCTUATION, ch)
  );
}

function isStrayCombiner(ch: string): boolean {
  return ch === HASANT || ch === NUKTA || ALL_KARS.has(ch) || MODIFIERS.has(ch);
}

function isConvertibleBangla(ch: string): boolean {
  return isBaseStart(ch) || isStandaloneAtom(ch) || isStrayCombiner(ch);
}

/**
 * Consume a full Bangla cluster starting at index i in text.
 * Returns the consumed substring and the new index.
 */
function consumeCluster(text: string, start: number): { token: string; nextIndex: number } {
  let i = start;
  const len = text.length;

  // 1. Base character (consonant or independent vowel)
  if (i >= len || !isBaseStart(text[i])) {
    return { token: "", nextIndex: start };
  }
  i++; // base consumed

  // 2. Optional nukta after base
  if (i < len && text[i] === NUKTA) {
    i++;
  }

  // 3. Zero or more (hasant + consonant + optional nukta) OR reph (র + হসন্ত)
  while (i < len) {
    // Case A: regular hasant + consonant
    if (text[i] === HASANT && i + 1 < len && CONSONANTS.has(text[i + 1])) {
      i += 2; // hasant + consonant
      if (i < len && text[i] === NUKTA) {
        i++;
      }
      continue;
    }
    // Case B: reph (র + হসন্ত) – this is part of the same cluster
    if (text[i] === RA && i + 1 < len && text[i + 1] === HASANT) {
      i += 2; // র + ্
      // After reph, there must be a consonant (or another reph? no, only one reph)
      if (i < len && CONSONANTS.has(text[i])) {
        i++; // consonant
        if (i < len && text[i] === NUKTA) {
          i++;
        }
      } else {
        // malformed, but we break to avoid infinite loop
        break;
      }
      continue;
    }
    // No more conjuncts
    break;
  }

  // 4. Vowel signs (kars) – may be multiple but usually one
  while (i < len && ALL_KARS.has(text[i])) {
    i++;
  }

  // 5. Trailing hasant (e.g., at end of word)
  if (i < len && text[i] === HASANT) {
    i++;
  }

  // 6. Modifiers (ং, ঃ, ঁ)
  while (i < len && MODIFIERS.has(text[i])) {
    i++;
  }

  return { token: text.slice(start, i), nextIndex: i };
}

export function tokenizeClusters(text: string): Token[] {
  const tokens: Token[] = [];
  const n = text.length;
  let i = 0;
  let buffer = "";

  const flushBuffer = () => {
    if (buffer.length > 0) {
      tokens.push({ kind: "passthrough", text: buffer });
      buffer = "";
    }
  };

  while (i < n) {
    const ch = text[i];

    if (!isConvertibleBangla(ch)) {
      buffer += ch;
      i++;
      continue;
    }

    flushBuffer();

    if (isBaseStart(ch)) {
      const { token, nextIndex } = consumeCluster(text, i);
      if (token) {
        tokens.push({ kind: "bangla", text: token });
        i = nextIndex;
        continue;
      }
    }

    // Standalone atom (digit / danda / stray combiner)
    tokens.push({ kind: "bangla-atom", text: ch });
    i++;
  }

  flushBuffer();
  return tokens;
}
