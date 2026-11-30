// --- Directions (Markdown)
// นับจำนวนสตริงย่อย (substring) ที่ต่างกันใน `video` โดยแต่ละสตริงย่อยมีอักษร non-viral ได้ไม่เกิน `k` ตัว
//
// ### กติกา
//
// - ใช้อักขระที่อยู่ติดกันอย่างน้อย 1 ตัว
// - อาร์เรย์ `engagementArray` มี 26 ค่า เรียงตามอักษร `a` ถึง `z` โดย `1` คือ viral และ `0` คือ non-viral
// - นับกรณีที่มีอักษร non-viral เท่ากับ `k` พอดีด้วย
// - ถ้าเจอข้อความเดียวกันหลายตำแหน่ง ให้นับครั้งเดียว
//
// ### ข้อจำกัด
//
// - `video` มีเฉพาะอักษรอังกฤษตัวพิมพ์เล็ก ความยาว `n` อยู่ระหว่าง 1 ถึง 1,500
// - `0 ≤ k ≤ n`
//
// ### ตัวอย่าง
//
// กำหนด `engagementArray` แยกกันในแต่ละตัวอย่าง อักษรที่ระบุเป็น viral มีค่า `1` ส่วนที่เหลือมีค่า `0`
//
// ให้ `b` และ `d` เป็น viral
//
// ```ts
// countViralCombinations('abc', engagementArray, 2); // 6
// ```
//
// ให้ `b`, `e` และ `g` เป็น viral
//
// ```ts
// countViralCombinations('stream', engagementArray, 2); // 14
// ```
//
// ให้เฉพาะ `a` เป็น viral
//
// ```ts
// countViralCombinations('abab', engagementArray, 1); // 5
// ```
//
// [FastPrep · Tiktok Viral Challenge](https://www.fastprep.io/problems/tiktok-count-viral-combinations) (TikTok OA)

function countViralCombinations(video: string, engagementArray: number[], k: number): number {
  return 0;
}

export = countViralCombinations;
