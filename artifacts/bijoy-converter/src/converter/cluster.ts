/**
 * Stage 3 + 4 + 5 — Cluster analysis, reordering, and conjunct mapping.
 *
 * Given a single Bangla cluster string, produce its SutonnyMJ ASCII form.
 *
 * The pipeline inside processCluster:
 *   1. Split the cluster into:
 *        consonantPart   — base + (hasant + consonant)*, but reph (র্) is removed
 *        vowelSigns      — pre / post / compound kars
 *        modifiers       — ং / ঃ / ঁ
 *   2. Decompose ো / ৌ into ে + (া | ৗ).
 *   3. Detect reph (র্) anywhere in the cluster (leading or after base).
 *   4. Encode the consonant cluster:
 *        - Try to match a precomposed conjunct from the lookup table.
 *        - Fall back to base + hasant + base ... using the bare hasant glyph.
 *        - Apply ya-phala, ra-phala, ba-phala, ma-phala at the end.
 *   5. Concatenate in visual order:
 *        [pre-kar] + [encoded consonants] + [reph] + [post-kar] + [modifiers]
 */

import {
  ALL_KARS,
  COMPOUND_KARS,
  HASANT,
  INDEPENDENT_VOWELS,
  MODIFIERS,
  NUKTA,
  POST_KARS,
  PRE_KARS,
  isConsonant,
} from "./constants";
import { matchConjunct } from "./conjuncts";
import {
  BASE_MAP,
  RA_PHALA_MARK,
  BA_PHALA_MARK,
  MA_PHALA_MARK,
  HASANT_MARK,
  REPH_MARK,
  YA_PHALA_MARK,
  SPECIAL_VOWEL_MAP,
  mapBaseChar,
} from "./mapping";

/** Letters that are reordered to the LEFT of the consonant cluster. */
const PRE_KAR_ASCII: Record<string, string> = {
  "\u09BF": BASE_MAP["\u09BF"], // ি → w
  "\u09C7": BASE_MAP["\u09C7"], // ে → †
  "\u09C8": BASE_MAP["\u09C8"], // ৈ → ˆ
  "\u09CB": "‡", // ো (pre-part) → ‡ (now fixed via decomposition)
};

const RA = "\u09B0"; // র
const YA = "\u09AF"; // য
const BA = "\u09AC"; // ব
const MA = "\u09AE"; // ম
const LA = "\u09B2"; // ল

interface ClusterParts {
  consonants: string[];        // Sequence of consonants (reph removed)
  preKar: string;              // Pre-base kar (ে,ৈ, etc.)
  postKar: string;             // Post-base kar (া,ী,ু,ূ,ৃ,ৗ)
  modifiers: string[];         // Trailing modifiers
  hasReph: boolean;            // Whether reph applies to the next consonant
  trailingHasant: boolean;     // Visible halant at end
}

/**
 * Analyze a cluster, removing any reph (র্) and returning clean consonant list.
 */
export function analyzeCluster(cluster: string): ClusterParts {
  let work = cluster;
  let hasReph = false;

  // First check for leading reph (র্ at position 0)
  if (
    work.length >= 2 &&
    work[0] === RA &&
    work[1] === HASANT
  ) {
    hasReph = true;
    work = work.slice(2);
  }

  // Now scan the rest for any other র্ (should be attached to a following consonant)
  // We'll parse characters and build consonant list, removing reph pairs.
  const consonants: string[] = [];
  const modifiers: string[] = [];
  let preKar = "";
  let postKar = "";
  let trailingHasant = false;

  let i = 0;
  const len = work.length;

  // Helper to read a consonant (with optional nukta)
  const readConsonant = (idx: number): { cons: string; nextIdx: number } => {
    let cons = work[idx];
    let next = idx + 1;
    if (next < len && work[next] === NUKTA) {
      cons += work[next];
      next++;
    }
    return { cons, nextIdx: next };
  };

  // Base consonant
  if (i < len && (isConsonant(work[i]) || INDEPENDENT_VOWELS.has(work[i]))) {
    const { cons, nextIdx } = readConsonant(i);
    consonants.push(cons);
    i = nextIdx;
  }

  // Process remaining characters: hasant+consonant or reph
  while (i < len) {
    const ch = work[i];

    // Regular hasant + consonant
    if (ch === HASANT && i + 1 < len && isConsonant(work[i + 1])) {
      i++; // skip hasant
      const { cons, nextIdx } = readConsonant(i);
      consonants.push(cons);
      i = nextIdx;
      continue;
    }

    // Reph: র + হসন্ত (followed by a consonant)
    if (ch === RA && i + 1 < len && work[i + 1] === HASANT) {
      hasReph = true;
      i += 2; // skip র্
      // After reph, there must be a consonant
      if (i < len && isConsonant(work[i])) {
        const { cons, nextIdx } = readConsonant(i);
        consonants.push(cons);
        i = nextIdx;
      }
      continue;
    }

    // Vowel signs
    if (ALL_KARS.has(ch)) {
      if (COMPOUND_KARS[ch]) {
        // In SutonnyMJ, ো is commonly represented by the dedicated pre-form glyph.
        // Keep it as a single pre-kar so output stays compatible with legacy Bijoy text.
        if (ch === "\u09CB") {
          preKar = "\u09CB";
          postKar = "\u09BE";
        } else {
          const [pre, post] = COMPOUND_KARS[ch];
          preKar = pre;
          postKar = post;
        }
      } else if (PRE_KARS.has(ch)) {
        preKar = ch;
      } else if (POST_KARS.has(ch)) {
        postKar = ch;
      }
      i++;
      continue;
    }

    // Modifiers
    if (MODIFIERS.has(ch)) {
      modifiers.push(ch);
      i++;
      continue;
    }

    // Trailing hasant
    if (ch === HASANT) {
      trailingHasant = true;
      i++;
      continue;
    }

    // Unknown character – break out (should not happen in valid cluster)
    break;
  }

  return {
    consonants,
    preKar,
    postKar,
    modifiers,
    hasReph,
    trailingHasant,
  };
}

/**
 * Encode the consonant chain with conjunct lookup and phala rules.
 */
function encodeConsonants(consonants: string[]): string {
  if (consonants.length === 0) return "";
  if (consonants.length === 1) {
    return mapBaseChar(consonants[0]);
  }

  const unicodeForm = consonants.join(HASANT);
  let out = "";
  let pos = 0;

  while (pos < unicodeForm.length) {
    const m = matchConjunct(unicodeForm, pos);
    if (m) {
      out += m.ascii;
      pos += m.length;
      continue;
    }

    const ch = unicodeForm[pos];
    if (ch === HASANT) {
      const next = unicodeForm[pos + 1];
      const isTail = (pos + 2 >= unicodeForm.length);

      if (isTail && next === YA) {
        out += YA_PHALA_MARK;
        pos += 2;
        continue;
      }
      if (isTail && next === RA) {
        out += RA_PHALA_MARK;
        pos += 2;
        continue;
      }
      if (isTail && next === BA) {
        out += BA_PHALA_MARK;
        pos += 2;
        continue;
      }
      if (isTail && next === MA) {
        out += MA_PHALA_MARK;
        pos += 2;
        continue;
      }

      // Fallback: hasant mark
      out += HASANT_MARK;
      pos += 1;
    } else {
      out += mapBaseChar(ch);
      pos += 1;
    }
  }
  return out;
}

/**
 * Convert a single Bangla cluster string into its SutonnyMJ ASCII form.
 */
export function processCluster(cluster: string): string {
  const parts = analyzeCluster(cluster);
  if (parts.consonants.length === 0) return "";

  // Encode the entire consonant sequence
  let encodedCons = encodeConsonants(parts.consonants);
  const hasInternalReph = cluster.indexOf(RA + HASANT) > 0;
  if (parts.hasReph && hasInternalReph) {
    // For forms like কর্ম/ধর্ম (C + র্ + C), do not synthesize an extra hasant
    // between the two consonants after removing র্.
    encodedCons = parts.consonants.map(mapBaseChar).join("");
  }

  // Apply special vowel mapping to the last consonant if no phala
  if (parts.postKar && !encodedCons.includes(YA_PHALA_MARK) && !encodedCons.includes(RA_PHALA_MARK)) {
    const lastConsonant = parts.consonants[parts.consonants.length - 1];
    const combo = lastConsonant + parts.postKar;
    if (SPECIAL_VOWEL_MAP[combo]) {
      // Replace the last consonant's encoding with special form
      const lastMap = mapBaseChar(lastConsonant);
      const regex = new RegExp(`${lastMap}(?![ª¨^§])`); // avoid phala marks
      if (regex.test(encodedCons)) {
        encodedCons = encodedCons.replace(regex, SPECIAL_VOWEL_MAP[combo]);
        parts.postKar = ""; // already consumed
      }
    }
  }

  // Handle reph: insert REPH_MARK after the base consonant(s) but before any phala marks
  let finalCons = encodedCons;
  if (parts.hasReph) {
    // Find where to insert reph: before any trailing phala marks
    const PHALA_MARKS = new Set([RA_PHALA_MARK, YA_PHALA_MARK, BA_PHALA_MARK, MA_PHALA_MARK]);
    let splitIdx = finalCons.length;
    for (let i = finalCons.length - 1; i >= 0; i--) {
      if (PHALA_MARKS.has(finalCons[i])) {
        splitIdx = i;
      } else {
        break;
      }
    }
    finalCons = finalCons.slice(0, splitIdx) + REPH_MARK + finalCons.slice(splitIdx);
  }

  // Pre-kar mapping
  const preAscii = parts.preKar ? (PRE_KAR_ASCII[parts.preKar] ?? mapBaseChar(parts.preKar)) : "";
  const postAscii = parts.postKar ? mapBaseChar(parts.postKar) : "";
  const modAscii = parts.modifiers.map(mapBaseChar).join("");
  const halantAscii = parts.trailingHasant ? HASANT_MARK : "";

  return preAscii + finalCons + postAscii + modAscii + halantAscii;
}
