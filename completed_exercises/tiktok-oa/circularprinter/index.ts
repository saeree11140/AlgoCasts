// --- Directions (Markdown)
// เครื่องพิมพ์มีวงล้ออักษร `A` ถึง `Z` โดย `A` อยู่ติดกับ `Z` ตัวชี้เริ่มที่ `A`
//
// เลื่อนตัวชี้ได้ทั้งสองทิศทาง ช่องละ 1 วินาที เมื่อถึงอักษรที่ต้องการก็พิมพ์ได้ทันทีโดยไม่เสียเวลา
//
// คืนเวลาน้อยที่สุดที่ใช้พิมพ์ `s` ตามลำดับ ถ้า `s` ว่างให้คืน `0`
//
// ### ตัวอย่าง
//
// ```ts
// getTime('BZA')
// // ผลลัพธ์ 4
//
// getTime('AZGB')
// // ผลลัพธ์ 13
//
// getTime('ZNMD')
// // ผลลัพธ์ 23
// ```
//
// ใน `'BZA'` เลื่อนจาก `A` ไป `B` ใช้ 1 วินาที จาก `B` ไป `Z` ใช้ 2 วินาที และจาก `Z` กลับ `A` ใช้ 1 วินาที
//
// [Circular Printer บน LeetCode Discuss](https://leetcode.com/discuss/post/1263982/thomson-reuters-oa-circular-printer/) · [รายงาน TikTok OA ที่อ้างถึงโจทย์นี้](https://leetcode.com/discuss/post/1678929/tiktok-oa-internship-2022/)

// Each printed letter fixes the next starting position. Take the shorter
// of the two arcs between the current letter and the requested letter.
function getTime(s: string): number {
  const alphabetSize = 26;
  const firstLetter = 'A'.charCodeAt(0);
  let position = 0;
  let total = 0;

  for (let index = 0; index < s.length; index++) {
    const next = s.charCodeAt(index) - firstLetter;
    const distance = Math.abs(next - position);
    total += Math.min(distance, alphabetSize - distance);
    position = next;
  }

  return total;
}

export = getTime;
