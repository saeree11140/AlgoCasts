// --- Directions (Markdown)
// ให้ `nums` เป็นอาร์เรย์จำนวนเต็มที่ทุกค่าต่างกัน ทำงานกับตัวหน้าสุดทีละครั้งจนกว่าอาร์เรย์จะว่าง
//
// ### กติกา
//
// - ถ้าตัวหน้าสุดมีค่าน้อยที่สุดในบรรดาค่าที่ยังเหลือ ให้นำออก
// - ถ้ายังมีค่าที่น้อยกว่า ให้ย้ายตัวหน้าสุดไปท้ายอาร์เรย์
//
// การนำออกหรือย้ายแต่ละครั้งนับเป็นหนึ่งปฏิบัติการ คืนจำนวนปฏิบัติการทั้งหมด
//
// ### ข้อจำกัด
//
// ใช้ขอบเขตของ LeetCode 2659 โดย `nums` มี 1 ถึง 10^5 ค่า แต่ละค่าอยู่ระหว่าง `-10^9` ถึง `10^9`
//
// ### ตัวอย่าง
//
// ```ts
// countOperationsToEmptyArray([3, 4, -1])
// // ผลลัพธ์ 5
//
// countOperationsToEmptyArray([1, 2, 4, 3])
// // ผลลัพธ์ 5
//
// countOperationsToEmptyArray([1, 2, 3])
// // ผลลัพธ์ 3
//
// countOperationsToEmptyArray([2, 1, 3])
// // ผลลัพธ์ 5
// ```
//
// ในตัวอย่างแรก ย้าย `3` และ `4` ไปท้ายอาร์เรย์ แล้วนำสมาชิกออกทีละตัวจนครบสามครั้ง
//
// [โจทย์ LeetCode 2659](https://leetcode.com/problems/make-array-empty/) · [รายงาน TikTok OA ข้อ 2](https://leetcode.com/discuss/post/3166307/Tiktok-or-OA-or-Q2/)

// Removals follow ascending value order. When the next original index goes
// backward, a pass over the original array ends, charging one rotation to
// each item that is still present, in addition to its eventual removal.
function countOperationsToEmptyArray(nums: number[]): number {
  const removalOrder = nums.map((_, index) => index).sort((a, b) => nums[a] - nums[b]);
  let total = nums.length;

  for (let rank = 1; rank < removalOrder.length; rank++) {
    if (removalOrder[rank] < removalOrder[rank - 1]) total += nums.length - rank;
  }

  return total;
}

export = countOperationsToEmptyArray;
