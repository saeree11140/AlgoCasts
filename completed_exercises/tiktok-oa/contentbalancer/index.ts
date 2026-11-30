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

// Try every target frequency f: a letter above f removes the extra copies,
// a letter below f either grows to f or is removed entirely, whichever is cheaper.
function balanceContentFrequency(content: string): number {
  const counts = new Map<string, number>();
  for (const ch of content) counts.set(ch, (counts.get(ch) ?? 0) + 1);

  const maxCount = Math.max(...counts.values());
  let best = content.length;

  for (let target = 1; target <= maxCount; target++) {
    let operations = 0;
    for (const count of counts.values()) {
      operations += count >= target ? count - target : Math.min(count, target - count);
    }
    best = Math.min(best, operations);
  }

  return best;
}

export = balanceContentFrequency;
