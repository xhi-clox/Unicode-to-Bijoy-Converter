/**
 * Sample inputs used by the in-app test panel.
 *
 * The "expected" field is the output produced by the current pipeline —
 * keeping it in source means the panel can show a pass/fail badge for each
 * row and act as a regression suite when the mapping evolves.
 */

import { convertToBijoy } from "./index";

export interface TestCase {
  description: string;
  input: string;
}

export const TEST_CASES: TestCase[] = [
  { description: "Simple sentence", input: "আমি বাংলায় গান গাই" },
  { description: "শিক্ষা (ক্ষ conjunct)", input: "শিক্ষা" },
  { description: "প্রত্যয় (pa-phala + ya-phala)", input: "প্রত্যয়" },
  { description: "ক্রিয়া (pre-kar + ra-phala)", input: "ক্রিয়া" },
  { description: "শ্রদ্ধা (শ্র + দ্ধ)", input: "শ্রদ্ধা" },
  { description: "গৌরব (compound vowel ৌ)", input: "গৌরব" },
  { description: "বাংলাদেশ", input: "বাংলাদেশ" },
  { description: "জ্ঞান (জ্ঞ)", input: "জ্ঞান" },
  { description: "ছাত্র (ত্র conjunct)", input: "ছাত্র" },
  { description: "বিশ্ববিদ্যালয়", input: "বিশ্ববিদ্যালয়" },
  { description: "কর্ম (reph)", input: "কর্ম" },
  { description: "ধর্ম (reph)", input: "ধর্ম" },
  { description: "সূর্য (reph + ya-phala)", input: "সূর্য" },
  { description: "Mixed English + Bangla", input: "Hello, আমি ২০২৬ সালে এসেছি।" },
  { description: "Bangla numerals", input: "১২৩৪৫৬৭৮৯০" },
  { description: "চন্দ্রবিন্দু (ঁ)", input: "চাঁদ" },
  { description: "অনুস্বার (ং)", input: "রং" },
  { description: "বিসর্গ (ঃ)", input: "দুঃখ" },
  { description: "ন্ত্র (ন্ত + ra-phala)", input: "যন্ত্র" },
  { description: "ম্প্র (ম্প + ra-phala)", input: "সম্প্রতি" },
  { description: "ঞ্ছ (conjunct)", input: "বাঞ্ছিত" },
  { description: "স্ব (conjunct)", input: "স্বাক্ষর" },
  { description: "Long sentence", input: "তুমি আমার সবচেয়ে কাছের বন্ধু।" },
  { description: "Punctuation and danda", input: "এটা একটি পরীক্ষা। সব ঠিক আছে।" },
  { description: "English only (passthrough)", input: "Hello World 123!" },
  { description: "Hindi (Devanagari) — passthrough", input: "नमस्ते दुनिया" },
  { description: "Arabic — passthrough", input: "مرحبا بالعالم" },
  { description: "Emoji + URL — passthrough", input: "Check 👉 https://example.com 🎉" },
  { description: "English code mixed with Bangla", input: "ফাইল main.ts লাইন ৪২ এ আছে।" },
  { description: "Nukta characters (ড়, ঢ়, য়)", input: "বড় পাহাড় আষাঢ় মাস সময়" },
  { description: "Complex conjuncts (ষ্ট্র, ন্ত্র, ন্দ্র)", input: "রাষ্ট্রীয় যন্ত্র তন্দ্রা" },
  { description: "Ba-phala and Ma-phala", input: "পক্ব আত্মা সম্মান" },
  { description: "More conjuncts (গ্ধ, গ্ল, গ্র, গ্ন)", input: "দুগ্ধ গ্লানি গ্রাম অগ্ন" },
  { description: "Complex words for visual base detection", input: "পূর্বশত্রু কিশোরগঞ্জ হিজলিয়া সমস্ত" },
  { description: "Special vowel variants (গু, রু, রূ, শু, হু, হৃ)", input: "গু রু রূ শু হু হৃ" },
  { description: "User report: বিক্রি shape", input: "বিক্রি" },
  { description: "User report: ন্ত্রী shape", input: "ন্ত্রী" },
  { description: "Spacing: preserve double spaces", input: "এক  দুই  তিন" },
  { description: "Spacing: preserve trailing space", input: "শেষে স্পেস " },
  { description: "User report: মাত্রা spacing consistency", input: "মাত্রা" },
];

/**
 * Run every test case through the pipeline and return the pairs.
 * Used by the UI for displaying expected vs. actual.
 */
export function runAllTests(): Array<TestCase & { output: string }> {
  return TEST_CASES.map((tc) => ({ ...tc, output: convertToBijoy(tc.input) }));
}
