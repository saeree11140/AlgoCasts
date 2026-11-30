// --- Directions (Markdown)
// ลูกอมเรียงเป็นแถว โดย `candies[i]` เป็นจำนวนเต็มที่ระบุชนิดของลูกอมตำแหน่ง `i` เลือกช่วงต่อเนื่องได้หนึ่งช่วงที่มีลูกอมไม่เกิน 2 ชนิด แล้วคืนความยาวของช่วงที่ยาวที่สุดที่เลือกได้
//
// ### ข้อจำกัด
//
// - `1 <= candies.length <= 2 * 10^5`
// - `-2^31 <= candies[i] <= 2^31 - 1`
// - ควรใช้เวลา `O(n)` เมื่อ `n` คือจำนวนลูกอม
//
// ### ตัวอย่าง
//
// ```ts
// maxCandies([1, 2, 1]);
// // 3
//
// maxCandies([1, 2, 3, 2, 2]);
// // 4
// ```
//
// ตัวอย่างแรกเลือกได้ทั้งแถว เพราะมีแค่ชนิด `1` กับ `2` ส่วนตัวอย่างที่สองเลือกช่วง `[2, 3, 2, 2]`
//
// [Maximum Candies with At Most Two Types in a Line จาก TikTok (FastPrep)](https://www.fastprep.io/problems/tiktok-maximum-candies-two-types-line)

function maxCandies(candies: number[]): number {
  return 0;
}

export = maxCandies;
