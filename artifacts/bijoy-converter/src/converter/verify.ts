import { convertToBijoy } from "./index";
import { TEST_CASES } from "./tests";

console.log("Running Regression Tests...\n");

const EXPECTATIONS: Record<string, string> = {
  "আমি বাংলায় গান গাই": "Avwg evsjvq Mvb MvB",
  "শিক্ষা": "wk¶v",
  "প্রত্যয়": "cªZ¨q",
  "ক্রিয়া": "wµqv",
  "শ্রদ্ধা": "kª×v",
  "গৌরব": "†MŠie",
  "বাংলাদেশ": "evsjv†`k",
  "জ্ঞান": "Ávb",
  "ছাত্র": "QvÎ",
  "বিশ্ববিদ্যালয়": "wek¦we`¨vjq",
  "কর্ম": "Kg©",
  "ধর্ম": "ag©",
  "সূর্য": "m~h©",
  "যন্ত্র": "hš¿",
  "সম্প্রতি": "m¤úªwZ",
  "বাঞ্ছিত": "evw’QZ",
  "স্বাক্ষর": "¯^v¶i",
  "বড় পাহাড় আষাঢ় মাস সময়": "eo cvnvo Avlvp gvm mgq",
  "রাষ্ট্রীয় যন্ত্র তন্দ্রা": "ivóªxq hš¿ Z›ªv",
  "পক্ব আত্মা সম্মান": "cK^ AvZ¥v m¤§vb",
  "দুগ্ধ গ্লানি গ্রাম অগ্ন": "`yM¦ M¬vwb Mªvg AMœ",
  "পূর্বশত্রু কিশোরগঞ্জ হিজলিয়া সমস্ত": "c~e©kÎy wK‡kviMÄ wnRwjqv mg¯Í",
  "গু রু রূ শু হু হৃ": "My iy iû ky û n&",
  "বিক্রি": "wewµ",
  "ন্ত্রী": "š¿x",
  "এক  দুই  তিন": "GK  `yB  wZb",
  "শেষে স্পেস ": "†k†l †¯úm ",
  "মাত্রা": "gvÎv"
};

let passed = 0;
let total = 0;

for (const test of TEST_CASES) {
  const output = convertToBijoy(test.input);
  const expected = EXPECTATIONS[test.input];

  if (expected) {
    total++;
    if (output === expected) {
      console.log(`✅ PASS: ${test.input} -> ${output}`);
      passed++;
    } else {
      console.log(`❌ FAIL: ${test.input}`);
      console.log(`   Expected: ${expected}`);
      console.log(`   Actual:   ${output}`);
    }
  } else {
    console.log(`ℹ️ INFO: ${test.input} -> ${output}`);
  }
}

console.log(`\nSummary: ${passed}/${total} passed.`);

if (passed === total) {
  console.log("\n✨ All core regression tests passed!");
} else {
  console.log("\n⚠️ Some tests failed. Check the output above.");
}
