// --- Directions (Markdown)
// มองสตริง `s` เป็นวงกลม แล้วนับสตริงย่อย (substring) ที่ไม่มีสระ
//
// ### กติกา
//
// - เริ่มที่ตำแหน่งใดก็ได้ อ่านอักขระต่อกันไป เมื่อถึงท้ายสตริงให้อ่านต่อจากต้นได้
// - สตริงย่อยแต่ละช่วงยาวตั้งแต่ 1 ถึง `s.length` อักขระ
// - นับแยกตามจุดเริ่มต้นและความยาว แม้จะได้ข้อความเหมือนกัน
// - สระคือ `a`, `e`, `i`, `o` และ `u` ทั้งตัวพิมพ์เล็กและตัวพิมพ์ใหญ่
//
// ### ข้อจำกัด
//
// `s` ยาว 1 ถึง 1,000 อักขระ
//
// ### ตัวอย่าง
//
// ```ts
// numberOfSubstringsWithoutVowels('abc'); // 3
// numberOfSubstringsWithoutVowels('bcadf'); // 10
// numberOfSubstringsWithoutVowels('bbbb'); // 16
// ```
//
// ใน `'abc'` นับ `'b'`, `'c'` และ `'bc'` ส่วน `'bcadf'` มีช่วงที่ข้ามจากท้ายมาต้นได้ เช่น `'fbc'`
//
// [FastPrep · Number of Substrings Without Vowels](https://www.fastprep.io/problems/tiktok-number-of-substrings-without-vowels) (TikTok OA)

// Count vowel-free substrings ending at each position. A wrapping substring
// pairs part of the trailing run with part of the leading run.
function numberOfSubstringsWithoutVowels(s: string): number {
  let leadingLength = -1;
  let runLength = 0;
  let total = 0;

  for (const character of s) {
    if ('aeiouAEIOU'.includes(character)) {
      if (leadingLength === -1) leadingLength = runLength;
      runLength = 0;
    } else {
      runLength++;
      total += runLength;
    }
  }

  if (leadingLength === -1) return runLength * runLength;
  return total + leadingLength * runLength;
}

export = numberOfSubstringsWithoutVowels;
