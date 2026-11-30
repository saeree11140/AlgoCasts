// --- Directions (Markdown)
// นับจำนวนช่วงต่อเนื่องใน `numbers` ที่ยาว `pattern.length + 1` ตัว และผลการเปรียบเทียบตัวเลขที่อยู่ติดกันตรงกับ `pattern` ทุกตำแหน่ง
//
// ### กติกา
//
// ค่าใน `pattern` มีได้สามแบบ
//
// - `1` หมายถึงตัวถัดไปมากกว่าตัวปัจจุบัน
// - `0` หมายถึงทั้งสองตัวเท่ากัน
// - `-1` หมายถึงตัวถัดไปน้อยกว่าตัวปัจจุบัน
//
// ### ข้อจำกัด
//
// - `2 <= numbers.length <= 10^5`
// - `1 <= pattern.length < numbers.length`
//
// ### ตัวอย่าง
//
// ```ts
// countMatchingSubarrays([1, 2, 3, 4, 5, 6], [1, 1]);
// // 4
//
// countMatchingSubarrays([1, 4, 4, 1, 3, 5, 5, 3], [1, 0, -1]);
// // 2
// ```
//
// ช่วง `[1, 4, 4, 1]` กับ `[3, 5, 5, 3]` ตรงกับ `[1, 0, -1]` เพราะค่าเพิ่มขึ้น เท่ากัน แล้วลดลง
//
// [Count Subarrays Matching a Comparison Pattern จาก TikTok OA (FastPrep)](https://www.fastprep.io/problems/tiktok-count-subarrays-matching-comparison-pattern)

function countMatchingSubarrays(numbers: number[], pattern: number[]): number {
  return 0;
}

export = countMatchingSubarrays;
