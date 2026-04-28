/**
 * Unicode Bangla → SutonnyMJ ASCII mapping
 */

export const BASE_MAP: Record<string, string> = {
  // Independent vowels
  "\u0985": "A",
  "\u0986": "Av",
  "\u0987": "B",
  "\u0988": "C",
  "\u0989": "D",
  "\u098A": "E",
  "\u098B": "F",
  "\u098F": "G",
  "\u0990": "H",
  "\u0993": "I",
  "\u0994": "J",

  // Consonants
  "\u0995": "K",
  "\u0996": "L",
  "\u0997": "M",
  "\u0998": "N",
  "\u0999": "O",
  "\u099A": "P",
  "\u099B": "Q",
  "\u099C": "R",
  "\u099D": "S",
  "\u099E": "T",
  "\u099F": "U",
  "\u09A0": "V",
  "\u09A1": "W",
  "\u09A2": "X",
  "\u09A3": "Y",
  "\u09A4": "Z",
  "\u09A5": "_",
  "\u09A6": "`",
  "\u09A7": "a",
  "\u09A8": "b",
  "\u09AA": "c",
  "\u09AB": "d",
  "\u09AC": "e",
  "\u09AD": "f",
  "\u09AE": "g",
  "\u09AF": "h",
  "\u09B0": "i",
  "\u09B2": "j",
  "\u09B6": "k",
  "\u09B7": "l",
  "\u09B8": "m",
  "\u09B9": "n",
  "\u09DC": "o", // ড়
  "\u09DD": "p", // ঢ়
  "\u09DF": "q", // য়
  "\u09A1\u09BC": "o", // ড + ় -> ড়
  "\u09A2\u09BC": "p", // ঢ + ় -> ঢ়
  "\u09AF\u09BC": "q", // য + ় -> য়
  "\u09B0\u09BC": "o", // র + ় -> ড় (incorrect but common)
  "\u09CE": "r",

  // Vowel signs
  "\u09BE": "v",
  "\u09BF": "w",
  "\u09C0": "x",
  "\u09C1": "y",
  "\u09C2": "~",
  "\u09C3": "…",
  "\u09C7": "†",
  "\u09C8": "ˆ",
  "\u09D7": "Š", // ৗ

  // Modifiers
  "\u0982": "s", // ং
  "\u0983": "t", // ঃ
  "\u0981": "u", // ঁ

  // Hasant
  "\u09CD": "&",

  // Digits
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

  // Punctuation
  "\u0964": "|", // ।
  "\u0965": "||",
  "\u2018": "Ô", // ‘
  "\u2019": "Õ", // ’
  "\u201C": "Ò", // “
  "\u201D": "Ó", // ”
};

/**
 * Special marks
 */
export const REPH_MARK = "©";
export const YA_PHALA_MARK = "¨";
export const RA_PHALA_MARK = "ª";
export const BA_PHALA_MARK = "^";
export const MA_PHALA_MARK = "\u00A7"; // §
export const HASANT_MARK = BASE_MAP["\u09CD"];

export const SPECIAL_VOWEL_MAP: Record<string, string> = {
  "\u0995\u09C1": "Kz", // কু
  "\u0997\u09C1": "My", // গু
  // Use ASCII u-kar variant for stable Word behavior (avoids smart-quote spacing artifacts).
  "\u09B0\u09C1": "iy", // রু
  "\u09B0\u09C2": "iû", // রূ  (fixed: was i\u00fb)
  "\u09B6\u09C1": "ky", // শু
  "\u09B9\u09C1": "û", // হু
  "\u09B9\u09C3": "n&", // হৃ
};

/**
 * Map a single character
 */
export function mapBaseChar(ch: string): string {
  return BASE_MAP[ch] ?? ch;
}

/**
 * 🔁 Convert full string (simple version)
 * NOTE: This assumes your reordering logic exists separately
 */
export function convertUnicodeToBijoy(text: string): string {
  let result = "";
  for (const ch of text) {
    result += mapBaseChar(ch);
  }
  return result;
}
