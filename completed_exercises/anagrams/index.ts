// --- Directions (Markdown)
// `anagrams(stringA, stringB)` คืน `true` เมื่อสองข้อความใช้อักขระชุดเดียวกันและแต่ละตัวมีจำนวนเท่ากัน โดยไม่สนลำดับ ถ้าไม่ตรงกันให้คืน `false`
//
// ก่อนนับให้ข้ามช่องว่างกับเครื่องหมายวรรคตอน และถือว่าตัวพิมพ์ใหญ่กับตัวพิมพ์เล็กเป็นตัวเดียวกัน
//
// ### ตัวอย่าง
//
// ```ts
// anagrams('rail safety', 'fairy tales') // true
// anagrams('RAIL! SAFETY!', 'fairy tales') // true
// anagrams('Hi there', 'Bye there') // false
// ```

function anagrams(stringA: string, stringB: string): boolean {
  return cleanString(stringA) === cleanString(stringB);
}

function cleanString(str: string): string {
  return str
    .replace(/[^\w]/g, '')
    .toLowerCase()
    .split('')
    .sort()
    .join('');
}

export = anagrams;

// function anagrams(stringA, stringB) {
//   const aCharMap = buildCharMap(stringA);
//   const bCharMap = buildCharMap(stringB);
//
//   if (Object.keys(aCharMap).length !== Object.keys(bCharMap).length) {
//     return false;
//   }
//
//   for (let char in aCharMap) {
//     if (aCharMap[char] !== bCharMap[char]) {
//       return false;
//     }
//   }
//
//   return true;
// }
//
// function buildCharMap(str) {
//   const charMap = {};
//
//   for (let char of str.replace(/[^\w]/g, '').toLowerCase()) {
//     charMap[char] = charMap[char] + 1 || 1;
//   }
//
//   return charMap;
// }
