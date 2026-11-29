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

function balanceContentFrequency(content: string): number {
  return 0;
}

export = balanceContentFrequency;
