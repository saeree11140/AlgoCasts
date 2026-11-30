// --- Directions (Markdown)
// `vowels(str)` นับว่าใน `str` มีสระ `a`, `e`, `i`, `o` และ `u` รวมกี่ตัว แล้วคืนจำนวนนั้น ตัวพิมพ์ใหญ่ก็นับด้วย
//
// ### ตัวอย่าง
//
// ```ts
// vowels('Hi There!') // 3
// vowels('Why do you ask?') // 4
// vowels('Why?') // 0
// ```

function vowels(str: string): number {
  const matches = str.match(/[aeiou]/gi);
  return matches ? matches.length : 0;
}

export = vowels;

// function vowels(str) {
//   let count = 0;
//   const checker = ['a', 'e', 'i', 'o', 'u'];
//
//   for (let char of str.toLowerCase()) {
//     if (checker.includes(char)) {
//       count++;
//     }
//   }
//
//   return count;
// }
