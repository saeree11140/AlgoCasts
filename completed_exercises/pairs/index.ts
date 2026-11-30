// --- Directions (Markdown)
// ### ข้อมูลเข้า
//
// - `k` คือผลต่างที่ต้องการ มีค่ามากกว่า `0` เสมอ
// - `arr` คืออาร์เรย์ที่มีค่าไม่ซ้ำกัน โจทย์ให้ค่ามาโดยไม่เรียงลำดับ
//
// ### ค่าที่คืน
//
// `pairs(k, arr)` คืนจำนวนคู่ `(a, b)` ใน `arr` ที่ `a - b = k`
//
// ### ตัวอย่าง
//
// ```ts
// pairs(2, [1, 5, 3, 4, 2]) // 3 คู่ ได้แก่ (3, 1), (5, 3), (4, 2)
// pairs(1, [1, 2, 3, 4]) // 3
// ```
//
// ### แนวทาง
//
// เรียง `arr` แล้วใช้ binary search เพื่อหา `value + k` สำหรับแต่ละค่า หรือเก็บค่าทั้งหมดใน `Set` แล้วตรวจว่า `value + k` อยู่ในชุดหรือไม่
//
// อิงรูปแบบโจทย์ HackerRank: Pairs

function contains(sorted: number[], target: number): boolean {
  let left = 0;
  let right = sorted.length - 1;

  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);

    if (sorted[mid] === target) {
      return true;
    } else if (sorted[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return false;
}

function pairs(k: number, arr: number[]): number {
  const sorted = [...arr].sort((a, b) => a - b);
  let count = 0;

  for (const value of sorted) {
    if (contains(sorted, value + k)) {
      count++;
    }
  }

  return count;
}

export = pairs;
