// --- Directions (Markdown)
// เลือกสมาชิกสามตัวจาก `arr` ให้ได้ค่า `validity` ต่ำที่สุด แล้วคืนค่านั้น
//
// ### กติกา
//
// - เลือกดัชนี `i < j < k` โดยข้ามตำแหน่งได้
// - ค่า `validity` คือ `3 × |ค่าเฉลี่ย − มัธยฐาน|` ของสามค่าที่เลือก ใช้ค่าเฉลี่ยจริงก่อนคูณ
//
// ### ข้อจำกัด
//
// `arr` มีจำนวนเต็มที่ไม่ซ้ำกัน 3 ถึง 1,000 ค่า แต่ละค่าอยู่ระหว่าง 1 ถึง 10^9
//
// ### ตัวอย่าง
//
// ```ts
// calculateValidity([2, 3, 1, 4])
// // ผลลัพธ์ 0
//
// calculateValidity([1, 2, 4])
// // ผลลัพธ์ 1
// ```
//
// ในตัวอย่างแรก ชุด `[2, 3, 1]` มีค่าเฉลี่ยและมัธยฐานเท่ากับ `2`
//
// [โจทย์ต้นฉบับบน FastPrep](https://www.fastprep.io/problems/tiktok-calculate-validity)

// For sorted values a <= b <= c, the score is |a + c - 2b|.
// Fix b and find the closest sum on its two sides using two pointers.
function calculateValidity(arr: number[]): number {
  const sorted = arr.slice().sort((a, b) => a - b);
  let best = Infinity;

  for (let middle = 1; middle < sorted.length - 1; middle++) {
    const target = 2 * sorted[middle];
    let left = 0;
    let right = sorted.length - 1;

    while (left < middle && right > middle) {
      const difference = sorted[left] + sorted[right] - target;
      if (difference === 0) return 0;
      best = Math.min(best, Math.abs(difference));

      if (difference < 0) left++;
      else right--;
    }
  }
  return best;
}

export = calculateValidity;
