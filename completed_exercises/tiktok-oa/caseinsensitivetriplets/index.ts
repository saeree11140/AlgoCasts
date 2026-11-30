// --- Directions (Markdown)
// นับช่วงอักขระติดกัน 3 ตัวใน `text` ที่ตัวแรก (`text[i]`) กับตัวสุดท้าย (`text[i + 2]`) เป็นตัวอักษรเดียวกัน โดยตัวพิมพ์เล็กกับตัวพิมพ์ใหญ่ของอักษรเดียวกันถือว่าเท่ากัน
//
// ### ข้อจำกัด
//
// `text` มีเฉพาะตัวอักษรภาษาอังกฤษพิมพ์เล็กและพิมพ์ใหญ่ และเป็นสตริงว่างได้
//
// ### ตัวอย่าง
//
// ```ts
// countCaseInsensitiveTriplets("aXA");
// // 1
//
// countCaseInsensitiveTriplets("");
// // 0
// ```
//
// `"aXA"` นับเป็นหนึ่งช่วง เพราะ `a` กับ `A` เป็นอักษรตัวเดียวกัน
//
// ในโจทย์ต้นฉบับใช้ชื่อฟังก์ชัน `solution`
//
// [Count Case-Insensitive Triplets จาก TikTok OA (FastPrep)](https://www.fastprep.io/problems/tiktok-count-case-insensitive-triplets)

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
