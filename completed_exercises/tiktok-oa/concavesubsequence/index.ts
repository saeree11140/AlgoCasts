// --- Directions (Markdown)
// เลือกสมาชิกจาก `arr` ให้ได้ลำดับย่อยที่ยาวที่สุด โดยเก็บลำดับเดิมของสมาชิกที่เลือก
//
// ค่าทุกตัวที่อยู่ระหว่างตัวแรกกับตัวสุดท้ายต้องน้อยกว่าค่าของทั้งสองปลายอย่างเคร่งครัด เลือกข้ามตำแหน่งได้ และลำดับที่มีหนึ่งหรือสองตัวผ่านเสมอเพราะไม่มีค่าตรงกลาง
//
// คืนจำนวนสมาชิกที่เลือกได้มากที่สุด
//
// ### ข้อจำกัด
//
// `arr` มีจำนวนเต็ม `1` ถึง `n` อย่างละหนึ่งตัว โดย `1 ≤ n ≤ 10^5`
//
// ### ตัวอย่าง
//
// ```ts
// maxLength([4, 2, 6, 5, 3, 1])
// // ผลลัพธ์ 3 เช่น [4, 2, 6]
//
// maxLength([3, 1, 5, 2, 4])
// // ผลลัพธ์ 4 เช่น [3, 1, 2, 4]
//
// maxLength([1, 2, 3, 4, 5])
// // ผลลัพธ์ 2
// ```
//
// [โจทย์ต้นฉบับบน FastPrep](https://www.fastprep.io/problems/tiktok-max-length)

// Fix the smaller endpoint and use the farthest larger candidate on each side.
// Sweep values downward and use a Fenwick tree to exclude larger interior values.
function maxLength(arr: number[]): number {
  const n = arr.length;
  const positions = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) positions[arr[i]] = i + 1;

  const largerPositions = new Int32Array(n + 1);
  let leftmost = n + 1;
  let rightmost = 0;
  let best = 1;
  for (let value = n; value >= 1; value--) {
    const position = positions[value];
    let largerLeft = 0;
    for (let i = position; i > 0; i -= i & -i) largerLeft += largerPositions[i];
    const largerRight = n - value - largerLeft;

    if (leftmost < position) best = Math.max(best, position - leftmost - largerLeft + 2);
    if (rightmost > position) best = Math.max(best, rightmost - position - largerRight + 2);

    leftmost = Math.min(leftmost, position);
    rightmost = Math.max(rightmost, position);
    for (let i = position; i <= n; i += i & -i) largerPositions[i]++;
  }
  return best;
}

export = maxLength;
