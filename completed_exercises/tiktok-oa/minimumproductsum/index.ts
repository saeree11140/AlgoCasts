// --- Directions (Markdown)
// เรียงสมาชิกจำนวนเต็มบวกทั้ง `n` ตัวใน `arr` ใหม่ แล้วคูณสมาชิกทุกคู่ที่อยู่ติดกันและบวกผลคูณเข้าด้วยกัน
//
// `arr[0] × arr[1] + arr[1] × arr[2] + … + arr[n - 2] × arr[n - 1]`
//
// คืนผลรวมที่ต่ำที่สุดเป็น `number` ถ้ามีสมาชิกตัวเดียวให้คืน `0`
//
// ### ข้อจำกัด
//
// `1 ≤ n ≤ 200,000` และ `1 ≤ arr[i] ≤ 100,000` คำตอบเป็นจำนวนเต็มที่ `number` แทนได้พอดี
//
// ### ตัวอย่าง
//
// ```ts
// findMinimumSum([1, 10, 2, 7, 10, 6, 6])
// // ผลลัพธ์ 127
// ```
//
// ลำดับหนึ่งที่ได้ผลรวมต่ำสุดคือ `[10, 1, 7, 6, 6, 2, 10]`
//
// [โจทย์ต้นฉบับบน FastPrep](https://www.fastprep.io/problems/tiktok-find-minimum-sum)

// Add a zero to turn the path into a cycle. Expanding values as sums of sorted
// gaps reduces the objective to maximizing edges between each disjoint low and
// high group. Two offset reverse matchings plus the closing edges attain all bounds.
function findMinimumSum(arr: number[]): number {
  const sorted = arr.slice().sort((a, b) => a - b);
  const n = sorted.length;
  let total = 0;

  for (let left = 0, right = n - 1; left < right; left++, right--) {
    total += sorted[left] * sorted[right];
  }
  for (let left = 0, right = n - 3; left < right; left++, right--) {
    total += sorted[left] * sorted[right];
  }
  if (n > 1 && n % 2 === 1) {
    const middle = Math.floor(n / 2);
    total += sorted[middle - 1] * sorted[middle];
  }

  return total;
}

export = findMinimumSum;
