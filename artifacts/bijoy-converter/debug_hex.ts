
import { convertToBijoy } from "./src/converter/index";

const testCases = [
  "বাংলাদেশ",
  "বিশ্ববিদ্যালয়",
  "যন্ত্র",
  "সম্প্রতি",
  "পূর্বশত্রু কিশোরগঞ্জ হিজলিয়া সমস্ত"
];

const EXPECTATIONS: Record<string, string> = {
  "বাংলাদেশ": "evsjv†k",
  "বিশ্ববিদ্যালয়": "wek&ewe¨vjq",
  "যন্ত্র": "hšÍ&i",
  "সম্প্রতি": "m¤ú&iwZ",
  "পূর্বশত্রু কিশোরগঞ্জ হিজলিয়া সমস্ত": "c~e©kÎy wK‡kviMÄ wnRwjqv mg¯Í"
};

for (const input of testCases) {
  const actual = convertToBijoy(input);
  const expected = EXPECTATIONS[input];
  
  console.log(`Input: ${input}`);
  console.log(`Actual:   ${actual} (${actual.split('').map(c => c.charCodeAt(0).toString(16)).join(' ')})`);
  console.log(`Expected: ${expected} (${expected.split('').map(c => c.charCodeAt(0).toString(16)).join(' ')})`);
  console.log('---');
}
