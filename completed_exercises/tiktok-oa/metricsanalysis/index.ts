// --- Directions (Markdown)
// หาช่วงต่อเนื่องใน `financialMetrics` ที่ทุกค่ามากกว่า `limit` หารด้วยความยาวของช่วง แล้วคืนความยาวมากที่สุดที่ผ่านเกณฑ์
//
// ### กติกา
//
// - เลือกช่วงที่มีอย่างน้อยหนึ่งค่า ใช้ผลหารจริงโดยไม่ปัดเศษ
// - จะเช็กด้วยเงื่อนไข `ค่าต่ำสุด × ความยาวของช่วง > limit` ก็ได้
// - ถ้าไม่มีช่วงที่ผ่านเกณฑ์ ให้คืน `-1`
//
// ### ข้อจำกัด
//
// - `financialMetrics` มี 1 ถึง 100,000 ค่า
// - สมาชิกใน `financialMetrics` และ `limit` เป็นจำนวนเต็มตั้งแต่ 1 ถึง 10^9
//
// ### ตัวอย่าง
//
// ช่วง `[3, 4, 3]` ยาว 3 และทุกค่ามากกว่า `6 / 3`
//
// ```ts
// findGoodSubarray([1, 3, 4, 3, 1], 6); // 3
// ```
//
// [FastPrep · TikTok Metrics Analysis](https://www.fastprep.io/problems/tiktok-find-good-subarray) (TikTok OA)

// The best span for a fixed minimum is its widest span. A monotonic
// stack finds those spans in a single pass, including across equal values.
function findGoodSubarray(financialMetrics: number[], limit: number): number {
  const increasing: number[] = [];
  let best = -1;

  for (let right = 0; right <= financialMetrics.length; right++) {
    const current = financialMetrics[right] ?? 0;
    while (increasing.length > 0 && financialMetrics[increasing[increasing.length - 1]] >= current) {
      const minimum = financialMetrics[increasing.pop()!];
      const left = increasing[increasing.length - 1] ?? -1;
      const length = right - left - 1;
      if (minimum * length > limit) best = Math.max(best, length);
    }
    increasing.push(right);
  }

  return best;
}

export = findGoodSubarray;
