// --- Directions (Markdown)
// ทำให้จำนวนเต็มทุกตัวใน `arr` เท่ากัน แล้วคืนจำนวนรอบที่น้อยที่สุดที่ทำได้ จะเลือกค่าปลายทางสูงกว่าค่าสูงสุดเดิมก็ได้
//
// ### กติกา
//
// - แก้ได้ทีละหนึ่งตำแหน่งต่อรอบ เริ่มนับจากรอบที่ 1
// - รอบคี่เพิ่ม `1` รอบคู่เพิ่ม `2`
// - ข้ามรอบได้ โดยยังนับรอบที่ข้ามในคำตอบ
//
// ### ข้อจำกัด
//
// `1 ≤ arr.length ≤ 100,000` และ `−10^9 ≤ arr[i] ≤ 10^9`
//
// ### ตัวอย่าง
//
// ```ts
// minimumCycles([1, 2, 4])
// // ผลลัพธ์ 4
// ```
//
// รอบที่ 1 และ 2 เพิ่มตัวแรกเป็น `4` ข้ามรอบที่ 3 แล้วใช้รอบที่ 4 เพิ่มตัวที่สองเป็น `4`
//
// [โจทย์ต้นฉบับบน FastPrep](https://www.fastprep.io/problems/tiktok-minimum-cycles)

// A target needs one odd slot per odd gap and enough total increment capacity.
// Unavailable +2 slots can be replaced by pairs of +1 slots. Raising a target
// by two leaves odd requirements unchanged and increases the total work.
function minimumCycles(arr: number[]): number {
  let maximum = arr[0];
  for (const value of arr) {
    maximum = Math.max(maximum, value);
  }

  let total = 0;
  let oddGaps = 0;
  for (const value of arr) {
    const gap = maximum - value;
    total += gap;
    oddGaps += gap % 2;
  }

  const cyclesNeeded = (increments: number, ones: number): number =>
    Math.max(Math.ceil((2 * increments) / 3), 2 * ones - 1);

  return Math.min(
    cyclesNeeded(total, oddGaps),
    cyclesNeeded(total + arr.length, arr.length - oddGaps),
  );
}

export = minimumCycles;
