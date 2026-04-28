import { convertToBijoy } from "./src/converter/index";

const inputs = ["ল্প", "মো", "ন্দ", "ব্", "‘ ’", "|"];
inputs.forEach(input => {
    console.log(`Input: ${input}`);
    const output = convertToBijoy(input);
    console.log(`Output: ${output}`);
    console.log(`Chars: ${output.split('').map(c => c.charCodeAt(0).toString(16)).join(', ')}`);
    console.log('---');
});
