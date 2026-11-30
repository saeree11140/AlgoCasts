// --- Directions (Markdown)
// หาจำนวนครั้งที่น้อยที่สุดในการแก้ `content` ให้ตัวอักษรแต่ละชนิดที่เหลือปรากฏจำนวนครั้งเท่ากัน
//
// ### กติกา
//
// แต่ละครั้งเพิ่มหรือลบตัวอักษรได้ 1 ตัว จะลบตัวอักษรชนิดใดชนิดหนึ่งออกจนหมดก็ได้
//
// ### ข้อจำกัด
//
// `content` มีเฉพาะตัวพิมพ์เล็ก `a` ถึง `z` และมีความยาว `n` โดย `1 <= n <= 10^5`
//
// ### ตัวอย่าง
//
// ```ts
// balanceContentFrequency("xzyzxa");
// // 2
//
// balanceContentFrequency("ababc");
// // 1
//
// balanceContentFrequency("aabbc");
// // 1
// ```
//
// สำหรับ `"xzyzxa"` จะเพิ่ม `a` กับ `y` อย่างละตัว หรือลบ `x` กับ `z` อย่างละตัวก็ได้
// สำหรับ `"ababc"` ให้ลบ `c` ส่วน `"aabbc"` ให้เพิ่ม `c` อีกตัว
//
// [Viral Content Balancer จาก TikTok OA (FastPrep)](https://www.fastprep.io/problems/tiktok-viral-content-balancer)

function balanceContentFrequency(content: string): number {
  return 0;
}

export = balanceContentFrequency;
