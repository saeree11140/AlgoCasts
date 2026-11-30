// --- Directions (Markdown)
// ทำคำสั่งใน `queries` ตามลำดับกับอาร์เรย์จำนวนเต็ม `nums` แล้วคืนอาร์เรย์ใหม่ที่ได้
//
// ### คำสั่ง
//
// - `[1, x, -1]` ยกทุกค่าที่ต่ำกว่า `x` ขึ้นเป็น `x`
// - `[2, i, v]` กำหนดค่า `nums[i]` เป็น `v` โดยนับดัชนีจาก 0 ค่านี้อาจต่ำกว่าเกณฑ์จากคำสั่งก่อนหน้า
//
// ### ข้อจำกัด
//
// `nums` กับ `queries` มีความยาวตั้งแต่ 1 ถึง 10^6 ค่าใน `nums` รวมถึง `x` และ `v` เป็นจำนวนเต็มที่ `number` แทนได้พอดี
//
// ### ตัวอย่าง
//
// ```ts
// applyArrayUpdates([1, 2, 3, 4, 5], [
//   [1, 3, -1], [2, 0, 1], [1, 4, -1],
// ])
// // ผลลัพธ์ [4, 4, 4, 4, 5]
//
// applyArrayUpdates([1, 9, 0], [
//   [1, 5, -1], [2, 0, -4],
// ])
// // ผลลัพธ์ [-4, 9, 5]
//
// applyArrayUpdates([4, -8], [
//   [2, 1, 9], [1, -1, -1], [2, 1, -3], [1, -2, -1],
// ])
// // ผลลัพธ์ [4, -2]
// ```
//
// [รายงาน TikTok OA ข้อ 1 บน LeetCode Discuss](https://leetcode.com/discuss/post/3166010/Tiktok-OA/)

// Scan backward to see each position's last assignment first. It is
// affected only by the largest global floor after that assignment.
function applyArrayUpdates(nums: number[], queries: number[][]): number[] {
  const result = [...nums];
  const assigned = new Uint8Array(nums.length);
  let floor = -Infinity;

  for (let index = queries.length - 1; index >= 0; index--) {
    const [kind, target, value] = queries[index];
    if (kind === 1) {
      floor = Math.max(floor, target);
    } else if (!assigned[target]) {
      result[target] = Math.max(floor, value);
      assigned[target] = 1;
    }
  }

  for (let index = 0; index < result.length; index++) {
    if (!assigned[index]) result[index] = Math.max(floor, result[index]);
  }

  return result;
}

export = applyArrayUpdates;
