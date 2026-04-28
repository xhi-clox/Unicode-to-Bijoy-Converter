/**
 * Unicode Bangla character classifications.
 * These ranges are based on the Bengali Unicode block (U+0980–U+09FF).
 */

export const HASANT = "\u09CD"; // ্
export const NUKTA = "\u09BC"; // nukta sign

// Pre-base vowel signs — must be moved BEFORE the consonant cluster.
export const PRE_KARS = new Set<string>([
  "\u09BF", // ি
  "\u09C7", // ে
  "\u09C8", // ৈ
]);

// Post-base vowel signs (visual position after the consonant cluster).
export const POST_KARS = new Set<string>([
  "\u09BE", // া
  "\u09C0", // ী
  "\u09C1", // ু
  "\u09C2", // ূ
  "\u09C3", // ৃ
  "\u09C4", // ৄ (rare)
  "\u09D7", // ৗ (used in ৌ decomposition)
]);

// Compound vowels that decompose into pre + post.
export const COMPOUND_KARS: Record<string, [string, string]> = {
  "\u09CB": ["\u09C7", "\u09BE"], // ো = ে + া  (fixed: was incorrectly using \u09CB)
  "\u09CC": ["\u09C7", "\u09D7"], // ৌ = ে + ৗ
};

export const ALL_KARS = new Set<string>([
  ...PRE_KARS,
  ...POST_KARS,
  ...Object.keys(COMPOUND_KARS),
]);

// Trailing modifiers (anusvara, visarga, candrabindu).
export const MODIFIERS = new Set<string>([
  "\u0982", // ং anusvara
  "\u0983", // ঃ visarga
  "\u0981", // ঁ candrabindu
]);

// Independent vowels.
export const INDEPENDENT_VOWELS = new Set<string>([
  "\u0985", // অ
  "\u0986", // আ
  "\u0987", // ই
  "\u0988", // ঈ
  "\u0989", // উ
  "\u098A", // ঊ
  "\u098B", // ঋ
  "\u098F", // এ
  "\u0990", // ঐ
  "\u0993", // ও
  "\u0994", // ঔ
]);

// Bangla consonants (single code points + the three nukta forms).
export const CONSONANTS = new Set<string>([
  "\u0995", "\u0996", "\u0997", "\u0998", "\u0999", // ক খ গ ঘ ঙ
  "\u099A", "\u099B", "\u099C", "\u099D", "\u099E", // চ ছ জ ঝ ঞ
  "\u099F", "\u09A0", "\u09A1", "\u09A2", "\u09A3", // ট ঠ ড ঢ ণ
  "\u09A4", "\u09A5", "\u09A6", "\u09A7", "\u09A8", // ত থ দ ধ ন
  "\u09AA", "\u09AB", "\u09AC", "\u09AD", "\u09AE", // প ফ ব ভ ম
  "\u09AF", "\u09B0", "\u09B2", "\u09B6", "\u09B7", // য র ল শ ষ
  "\u09B8", "\u09B9", // স হ
  "\u09DC", "\u09DD", "\u09DF", // ড় ঢ় য়
  "\u09CE", // ৎ (khanda ta)
]);

// Bangla digits.
export const DIGITS: Record<string, string> = {
  "\u09E6": "0",
  "\u09E7": "1",
  "\u09E8": "2",
  "\u09E9": "3",
  "\u09EA": "4",
  "\u09EB": "5",
  "\u09EC": "6",
  "\u09ED": "7",
  "\u09EE": "8",
  "\u09EF": "9",
};

// Punctuation we explicitly handle.
export const BANGLA_PUNCTUATION: Record<string, string> = {
  "\u0964": "|", // ।  Bangla full stop (danda)
  "\u0965": "||", // ॥ double danda
};

export function isBanglaChar(ch: string): boolean {
  if (!ch) return false;
  const code = ch.codePointAt(0);
  if (code === undefined) return false;
  return code >= 0x0980 && code <= 0x09FF;
}

export function isConsonant(ch: string): boolean {
  return CONSONANTS.has(ch);
}

export function isIndependentVowel(ch: string): boolean {
  return INDEPENDENT_VOWELS.has(ch);
}

export function isKar(ch: string): boolean {
  return ALL_KARS.has(ch);
}

export function isModifier(ch: string): boolean {
  return MODIFIERS.has(ch);
}
