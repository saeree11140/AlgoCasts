// --- Directions
// content เป็น string ตัวพิมพ์เล็ก a-z ยาว n ตัว
// 1 operation คือ เพิ่มตัวอักษร 1 ตัว หรือ ลบตัวอักษร 1 ตัว
// หาจำนวน operation ที่น้อยที่สุด ที่ทำให้ตัวอักษรทุกตัวที่ยังเหลืออยู่ปรากฏจำนวนครั้งเท่ากัน
// (ลบตัวอักษรชนิดหนึ่งออกจนหมดได้)
// 1 <= n <= 10^5
// ที่มาโจทย์: FastPrep — TikTok OA "Viral Content Balancer"
// https://www.fastprep.io/problems/tiktok-viral-content-balancer
// --- Examples
//   balanceContentFrequency("xzyzxa") --> 2
//   (เพิ่ม 'a' กับ 'y' อย่างละตัว หรือลบ 'x' กับ 'z' อย่างละตัว)
//   balanceContentFrequency("ababc") --> 1   (ลบ 'c' ทิ้ง)
//   balanceContentFrequency("aabbc") --> 1   (เพิ่ม 'c' อีกตัว)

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
