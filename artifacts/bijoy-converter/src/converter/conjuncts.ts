/**
 * Precomposed conjunct mappings for SutonnyMJ.
 * 
 * This map contains the most common Bangla conjuncts (যুক্তবর্ণ)
 * and their corresponding SutonnyMJ ASCII characters.
 */

export const CONJUNCT_MAP: Record<string, string> = {
  // --- 3-consonant conjuncts ---
  "\u09B7\u09CD\u099F\u09CD\u09B0": "óª",   // ষ্ট্র
  "\u09A8\u09CD\u09A4\u09CD\u09B0": "š¿",   // ন্ত্র
  "\u09A8\u09CD\u09A6\u09CD\u09B0": "›ª",   // ন্দ্র
  "\u09B8\u09CD\u09A4\u09CD\u09B0": "¯Íª",  // স্ত্র
  "\u09A8\u09CD\u099F\u09CD\u09B0": "bUª",   // ন্ট্র
  "\u09AE\u09CD\u09AA\u09CD\u09B0": "¤úª",  // ম্প্র
  "\u09B8\u09CD\u09A5\u09CD\u09AF": "¯’¨",  // স্থ্য
  "\u099E\u09CD\u099A\u09CD\u099B": "’Q",   // ঞ্ছ
  "\u0999\u09CD\u0995\u09CD\u09B7": "¼l",   // ঙ্ক্ষ
  "\u0995\u09CD\u09B7\u09CD\u09A3": "¶œ",   // ক্ষ্ণ
  "\u0995\u09CD\u09B7\u09CD\u09AE": "¶¥",   // ক্ষ্ম
  "\u0995\u09CD\u09B7\u09CD\u09AC": "¶¡",   // ক্ষ্ব
  "\u099A\u09CD\u099B\u09CD\u09AF": "”Q¨",  // চ্ছ্য
  "\u099A\u09CD\u099B\u09CD\u09B0": "”Qª",  // চ্ছ্র
  "\u099A\u09CD\u099B\u09CD\u09AC": "”Q¡",  // চ্ছ্ব
  "\u099C\u09CD\u099C\u09CD\u09AC": "¾¡",   // জ্জ্ব
  "\u09A4\u09CD\u09A4\u09CD\u09AF": "Ë¨",   // ত্ত্য
  "\u09A4\u09CD\u09B0\u09CD\u09AF": "Î¨",   // ত্র্য
  "\u09A6\u09CD\u09A6\u09CD\u09AC": "›Ø",   // দ্দ্ব
  "\u09B8\u09CD\u09A4\u09CD\u09AC": "¯Í¡",  // স্ত্ব
  "\u09A4\u09CD\u09A4\u09CD\u09AC": "Ë¡",   // ত্ত্ব
  "\u0999\u09CD\u0995\u09CD\u09AF": "¼¨",   // ঙ্ক্য
  "\u0999\u09CD\u0997\u09CD\u09AF": "½¨",   // অঙ্গ্য

  // --- 2-consonant conjuncts ---
  "\u0995\u09CD\u0995": "°",    // ক্ক
  "\u0995\u09CD\u099F": "±",    // ক্ট
  "\u0995\u09CD\u09A4": "³",    // ক্ত
  "\u0995\u09CD\u09B2": "K¬",   // ক্ল
  "\u0995\u09CD\u09B7": "¶",    // ক্ষ
  "\u0995\u09CD\u09B8": "Km",   // ক্স
  "\u0995\u09CD\u09B0": "µ",    // ক্র
  "\u0996\u09CD\u09AF": "L¨",   // খ্য
  "\u0996\u09CD\u09B0": "Lª",   // খ্র
  "\u0997\u09CD\u09A7": "M¦",   // গ্ধ
  "\u0997\u09CD\u09B2": "M¬",   // গ্ল
  "\u0997\u09CD\u09B0": "Mª",   // গ্র
  "\u0997\u09CD\u09A8": "Mœ",   // গ্ন
  "\u0997\u09CD\u09AE": "Mg",   // গ্ম
  "\u0998\u09CD\u09A8": "Nœ",   // ঘ্ন
  "\u0998\u09CD\u09B0": "Nª",   // ঘ্র
  "\u0999\u09CD\u0995": "¼",    // ঙ্ক
  "\u0999\u09CD\u0996": "O&L",  // ঙ্খ
  "\u0999\u09CD\u0997": "½",    // ঙ্গ
  "\u0999\u09CD\u0998": "O&N",  // ঙ্ঘ
  "\u0999\u09CD\u09AE": "O&g",  // ঙ্ম
  "\u099A\u09CD\u099A": "”P",   // চ্চ
  "\u099A\u09CD\u099B": "”Q",   // চ্ছ
  "\u099A\u09CD\u099E": "P&T",  // চ্ঞ
  "\u099A\u09CD\u09AC": "P¡",   // চ্ব
  "\u099C\u09CD\u099C": "¾",    // জ্জ
  "\u099C\u09CD\u099E": "Á",    // জ্ঞ
  "\u099C\u09CD\u09AC": "R¡",   // জ্ব
  "\u099C\u09CD\u09B0": "Rª",   // জ্র
  "\u099C\u09CD\u09B2": "R¬",   // জ্ল
  "\u099E\u09CD\u099A": "Â",    // ঞ্চ
  "\u099E\u09CD\u099B": "’Q",   // ঞ্ছ
  "\u099E\u09CD\u099C": "Ä",    // ঞ্জ
  "\u099E\u09CD\u099D": "Å",    // ঞ্ঝ
  "\u099F\u09CD\u099F": "Æ",    // ট্ট
  "\u099F\u09CD\u09B0": "Uª",   // ট্র
  "\u099F\u09CD\u09AE": "U&m",  // ট্ম
  "\u09A1\u09CD\u09A1": "Í",    // ড্ড
  "\u09A1\u09CD\u09B0": "Wª",   // ড্র
  "\u09A3\u09CD\u09A1": "Y&W",  // ন্ড
  "\u09A3\u09CD\u09A3": "œ",    // ণ্ণ
  "\u09A3\u09CD\u09A0": "Y&V",  // ণ্ঠ
  "\u09A3\u09CD\u09A4": "Y&Z",  // ণ্ত
  "\u09A3\u09CD\u09AE": "Y&m",  // ণ্ম
  "\u09A4\u09CD\u09A4": "Ë",    // ত্ত
  "\u09A4\u09CD\u09A5": "Ì",    // ত্থ
  "\u09A4\u09CD\u09B0": "Î",    // ত্র
  "\u09A4\u09CD\u09AE": "Z¥",   // ত্ম
  "\u09A4\u09CD\u09AC": "Z¡",   // ত্ব
  "\u09A4\u09CD\u09A8": "Zœ",   // ত্ন
  "\u09A5\u09CD\u09AC": "_¡",   // থ্ব
  "\u09A5\u09CD\u09AF": "_¨",   // থ্য
  "\u09A6\u09CD\u09A6": "Ï",    // দ্দ
  "\u09A6\u09CD\u09A7": "×",    // দ্ধ
  "\u09A6\u09CD\u09AC": "Ø",    // দ্ব
  "\u09A6\u09CD\u09AD": "™¢",   // দ্ভ
  "\u09A6\u09CD\u09AE": "Ù",    // দ্ম
  "\u09A6\u09CD\u09B0": "`ª",   // দ্র
  "\u09A7\u09CD\u09AC": "a¡",   // ধ্ব
  "\u09A7\u09CD\u09B0": "aª",   // ধ্র
  "\u09A7\u09CD\u09AE": "a&m",  // ধ্ম
  "\u09A8\u09CD\u099F": "bU",   // ন্ট
  "\u09A8\u09CD\u09A1": "›W",   // ন্ড
  "\u09A8\u09CD\u09A4": "šÍ",   // ন্ত
  "\u09A8\u09CD\u09A5": "š’",   // ন্থ
  "\u09A8\u09CD\u09A6": "›`",   // ন্দ
  "\u09A8\u09CD\u09A7": "Ü",    // ন্ধ
  "\u09A8\u09CD\u09A8": "bœ",   // ন্ন
  "\u09A8\u09CD\u09AC": "š^",   // ন্ব
  "\u09A8\u09CD\u09AE": "š§",   // ন্ম
  "\u09A8\u09CD\u09B0": "bª",   // ন্র
  "\u09AA\u09CD\u09A4": "ß",    // প্ত
  "\u09AA\u09CD\u09B2": "c¬",   // প্ল
  "\u09AA\u09CD\u09B0": "cª",   // প্র
  "\u09AA\u09CD\u09B8": "cm",   // প্স
  "\u09AA\u09CD\u09AE": "c&m",  // প্ম
  "\u09AB\u09CD\u09B2": "d¬",   // ফ্ল
  "\u09AB\u09CD\u09B0": "dª",   // ফ্র
  "\u09AC\u09CD\u09AC": "ee",   // ব্ব
  "\u09AC\u09CD\u09B2": "e¬",   // ব্ল
  "\u09AC\u09CD\u09B0": "eª",   // ব্র
  "\u09AC\u09CD\u09A6": "e`",   // ব্দ
  "\u09AC\u09CD\u09A7": "eŸ",   // ব্ধ
  "\u09AD\u09CD\u09B0": "fª",   // ভ্র
  "\u09AD\u09CD\u09B2": "f¬",   // ভ্ল
  "\u09AE\u09CD\u09AA": "¤ú",   // ম্প
  "\u09AE\u09CD\u09AD": "¤¢",   // ম্ভ
  "\u09AE\u09CD\u09AE": "¤§",   // ম্ম
  "\u09AE\u09CD\u09B2": "g¬",   // ম্ল
  "\u09AE\u09CD\u09B0": "gª",   // ম্র
  "\u09AE\u09CD\u09A8": "gœ",   // ম্ন
  "\u09AE\u09CD\u09AC": "¤^",   // ম্ব
  "\u09B2\u09CD\u0995": "jK",   // ল্ক
  "\u09B2\u09CD\u0997": "jM",   // ল্গ
  "\u09B2\u09CD\u099F": "jU",   // ল্ট
  "\u09B2\u09CD\u09A1": "jW",   // ল্ড
  "\u09B2\u09CD\u09AA": "í",    // ল্প
  "\u09B2\u09CD\u09AB": "jd",   // ল্ফ
  "\u09B2\u09CD\u09AC": "je",   // ল্ব
  "\u09B2\u09CD\u09AE": "jg",   // ল্ম
  "\u09B2\u09CD\u09B2": "j¬",   // ল্ল
  "\u09B2\u09CD\u09AF": "j¨",   // ল্য
  "\u09B6\u09CD\u099A": "ð",    // শ্চ
  "\u09B6\u09CD\u09B0": "kª",   // শ্র
  "\u09B6\u09CD\u09B2": "k¬",   // শ্ল
  "\u09B6\u09CD\u09AC": "k¦",   // শ্ব
  "\u09B6\u09CD\u09AE": "k§",   // শ্ম
  "\u09B6\u09CD\u09A8": "kœ",   // শ্ন
  "\u09B7\u09CD\u099F": "ó",    // ষ্ট
  "\u09B7\u09CD\u09A0": "ô",    // ষ্ঠ
  "\u09B7\u09CD\u09A3": "ò",    // ষ্ণ
  "\u09B7\u09CD\u09AA": "óú",   // ষ্প
  "\u09B7\u09CD\u09AE": "ó§",   // ষ্ম
  "\u09B7\u09CD\u09B0": "óª",   // ষ্র
  "\u09B7\u09CD\u0995": "óK",   // ষক
  "\u09B8\u09CD\u0995": "¯‹",   // স্ক
  "\u09B8\u09CD\u0996": "¯L",   // স্খ
  "\u09B8\u09CD\u099F": "÷",    // স্ট
  "\u09B8\u09CD\u09A4": "¯Í",   // স্ত
  "\u09B8\u09CD\u09A5": "¯’",   // স্থ
  "\u09B8\u09CD\u09A8": "¯œ",   // স্ন
  "\u09B8\u09CD\u09AA": "¯ú",   // স্প
  "\u09B8\u09CD\u09AB": "¯d",   // স্ফ
  "\u09B8\u09CD\u09AC": "¯^",   // স্ব
  "\u09B8\u09CD\u09AE": "¯§",   // স্ম
  "\u09B8\u09CD\u09B2": "m­",   // স্ল
  "\u09B8\u09CD\u09B0": "mª",   // স্র
  "\u09B9\u09CD\u09A8": "ý",    // হ্ন
  "\u09B9\u09CD\u09A3": "ý",    // হ্ণ
  "\u09B9\u09CD\u09AE": "þ",    // হ্ম
  "\u09B9\u09CD\u09AC": "nŸ",   // হ্ব
  "\u09B9\u09CD\u09B2": "n¬",   // হ্ল
  "\u09B9\u09CD\u09B0": "nª",   // হ্র
  "\u09B9\u09CD\u09C3": "n&",   // হৃ

  // --- Reph conjuncts (র্ + consonant) ---
  "\u09B0\u09CD\u0995": "i©",    // র্ক
  "\u09B0\u09CD\u0996": "i©L",   // র্খ
  "\u09B0\u09CD\u0997": "i©M",   // র্গ
  "\u09B0\u09CD\u0998": "i©N",   // র্ঘ
  "\u09B0\u09CD\u099A": "i©P",   // র্চ
  "\u09B0\u09CD\u099B": "i©Q",   // র্ছ
  "\u09B0\u09CD\u099C": "i©R",   // র্জ
  "\u09B0\u09CD\u099D": "i©S",   // র্ঝ
  "\u09B0\u09CD\u099F": "i©U",   // র্ট
  "\u09B0\u09CD\u09A0": "i©V",   // র্ঠ
  "\u09B0\u09CD\u09A1": "i©W",   // র্ড
  "\u09B0\u09CD\u09A2": "i©X",   // র্ঢ
  "\u09B0\u09CD\u09A3": "i©Y",   // র্ণ
  "\u09B0\u09CD\u09A4": "i©Z",   // র্ত
  "\u09B0\u09CD\u09A5": "i©_",   // র্থ
  "\u09B0\u09CD\u09A6": "i©`",   // র্দ
  "\u09B0\u09CD\u09A7": "i©a",   // র্ধ
  "\u09B0\u09CD\u09A8": "i©b",   // র্ন
  "\u09B0\u09CD\u09AA": "i©c",   // র্প
  "\u09B0\u09CD\u09AB": "i©d",   // র্ফ
  "\u09B0\u09CD\u09AC": "i©e",   // র্ব
  "\u09B0\u09CD\u09AD": "i©f",   // র্ভ
  "\u09B0\u09CD\u09AE": "i©g",   // র্ম
  "\u09B0\u09CD\u09AF": "i©h",   // র্য
  "\u09B0\u09CD\u09B2": "i©j",   // র্ল
  "\u09B0\u09CD\u09B6": "i©k",   // র্শ
  "\u09B0\u09CD\u09B7": "i©l",   // র্ষ
  "\u09B0\u09CD\u09B8": "i©m",   // র্স
  "\u09B0\u09CD\u09B9": "i©n",   // র্হ
};

// Pre-sort keys by length descending for efficient greedy matching
const SORTED_CONJUNCT_KEYS = Object.keys(CONJUNCT_MAP).sort(
  (a, b) => b.length - a.length
);

/**
 * Greedily match a conjunct starting at text[pos].
 */
export function matchConjunct(
  text: string,
  pos: number
): { ascii: string; length: number } | null {
  for (const key of SORTED_CONJUNCT_KEYS) {
    if (text.startsWith(key, pos)) {
      return { ascii: CONJUNCT_MAP[key], length: key.length };
    }
  }
  return null;
}
