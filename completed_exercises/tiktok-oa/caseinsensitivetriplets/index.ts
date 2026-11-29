// --- Directions
// text มีแค่ตัวอักษรภาษาอังกฤษพิมพ์เล็กและพิมพ์ใหญ่ (อาจเป็น string ว่าง)
// นับจำนวนชุด 3 ตัวอักษรที่ติดกัน (text[i], text[i + 1], text[i + 2])
// ซึ่งตัวแรกกับตัวสุดท้ายเป็นตัวเดียวกันเมื่อไม่สนตัวพิมพ์เล็ก/ใหญ่
// ที่มาโจทย์: FastPrep — TikTok OA "Count Case-Insensitive Triplets" (ต้นฉบับชื่อฟังก์ชัน solution)
// https://www.fastprep.io/problems/tiktok-count-case-insensitive-triplets
// --- Examples
//   countCaseInsensitiveTriplets("aXA") --> 1   ('a' กับ 'A' เหมือนกันเมื่อไม่สนตัวพิมพ์)
//   countCaseInsensitiveTriplets("") --> 0

// Lower-case once, then compare each character with the one two places later.
function countCaseInsensitiveTriplets(text: string): number {
  const lower = text.toLowerCase();
  let count = 0;
  for (let i = 0; i + 2 < lower.length; i++) {
    if (lower[i] === lower[i + 2]) count++;
  }
  return count;
}

export = countCaseInsensitiveTriplets;
