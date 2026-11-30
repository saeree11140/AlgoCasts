// --- Directions (Markdown)
// เริ่มจากสแตกว่างที่เก็บได้ไม่เกิน `maxSize` ค่า ทำคำสั่งใน `operations` ตามลำดับ
//
// คืนอาร์เรย์ที่มีผลลัพธ์หนึ่งค่าต่อคำสั่ง
//
// ### คำสั่ง
//
// - `['push', x]` ใส่ `x` ไว้บนสุดเมื่อสแตกยังมีที่ว่าง ถ้าสแตกเต็มให้ข้ามคำสั่งนี้ ทั้งสองกรณีคืน `null`
// - `['pop']` นำค่าบนสุดออกแล้วคืนค่านั้น ถ้าสแตกว่างให้คืน `-1`
// - `['increment', k, val]` บวก `val` ให้ `k` ค่าล่างสุด ถ้ามีไม่ถึง `k` ให้บวกทุกค่าที่มี คำสั่งนี้คืน `null`
//
// ### ข้อจำกัด
//
// - `maxSize`, `x` และ `k` เป็นจำนวนเต็มตั้งแต่ 1 ถึง 1,000
// - `val` เป็นจำนวนเต็มตั้งแต่ 0 ถึง 100
// - คำสั่งแต่ละชนิดใช้ได้ไม่เกิน 1,000 ครั้ง
//
// ### ตัวอย่าง
//
// เมื่อสแตกเต็ม `['push', 4]` จะถูกข้าม ส่วน `['increment', 5, 100]` เพิ่มค่าให้สมาชิกทั้ง 3 ตัวที่มีอยู่
//
// ```ts
// simulateCustomStack(3, [
//   ['push', 1], ['push', 2], ['pop'],
//   ['push', 2], ['push', 3], ['push', 4],
//   ['increment', 5, 100],
//   ['increment', 2, 100],
//   ['pop'], ['pop'], ['pop'], ['pop'],
// ]);
// // [null, null, 2, null, null, null,
// //  null, null, 103, 202, 201, -1]
// ```
//
// คำสั่ง `['increment', 1, 3]` เพิ่มเฉพาะค่าล่างสุดจาก `4` เป็น `7` จึงได้ `7` ทั้งสองครั้งที่ `pop`
//
// ```ts
// simulateCustomStack(2, [
//   ['push', 4], ['push', 7],
//   ['increment', 1, 3],
//   ['pop'], ['pop'],
// ]);
// // [null, null, null, 7, 7]
// ```
//
// [โจทย์ LeetCode 1381](https://leetcode.com/problems/design-a-stack-with-increment-operation/) · [รายงาน TikTok OA](https://leetcode.com/discuss/post/1678929/tiktok-oa-internship-2022/)

// Store a pending increment on the last element it affects. When popping
// that element, pass its increment to the element below it.
function simulateCustomStack(maxSize: number, operations: (['push', number] | ['pop'] | ['increment', number, number])[]): (number | null)[] {
  const values: number[] = [];
  const pending: number[] = [];

  return operations.map(operation => {
    switch (operation[0]) {
      case 'push': {
        if (values.length < maxSize) {
          values.push(operation[1]);
          pending.push(0);
        }
        return null;
      }
      case 'increment': {
        const last = Math.min(operation[1], values.length) - 1;
        if (last >= 0) pending[last] += operation[2];
        return null;
      }
      case 'pop': {
        if (values.length === 0) return -1;
        const value = values.pop()!;
        const increment = pending.pop()!;
        const nextTop = pending.length - 1;
        if (nextTop >= 0) pending[nextTop] += increment;
        return value + increment;
      }
    }
  });
}

export = simulateCustomStack;
