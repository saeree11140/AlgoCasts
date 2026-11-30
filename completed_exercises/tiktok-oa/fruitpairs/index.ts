// --- Directions (Markdown)
// นับจำนวนช่วงต่อเนื่องใน `fruits` ที่จับคู่ผลไม้ชนิดเดียวกันได้รวมอย่างน้อย `k` คู่ โดย `k` เป็นจำนวนเต็ม
//
// ### กติกา
//
// ผลไม้แต่ละผลใช้ได้แค่คู่เดียว ถ้าผลไม้ชนิดหนึ่งปรากฏ `count` ครั้งในช่วงที่เลือก จะจับได้ `floor(count / 2)` คู่
//
// ### ข้อจำกัด
//
// - `2 <= fruits.length <= 10^5`
// - `0 <= fruits[i] <= 10^9`
// - `1 <= k <= floor(fruits.length / 2)`
//
// ### ตัวอย่าง
//
// ```ts
// countFruitPairSubarrays([1, 1, 2, 2], 2);
// // 1
//
// countFruitPairSubarrays([1, 1, 1, 1], 1);
// // 6
//
// countFruitPairSubarrays([0, 1, 0, 1, 0], 2);
// // 3
// ```
//
// ในตัวอย่างสุดท้าย ช่วงที่จับได้อย่างน้อย 2 คู่คือช่วงตำแหน่ง `0..3`, `1..4` และ `0..4`
//
// [Count Subarrays with at Least K Equal-Fruit Pairs จาก TikTok OA (FastPrep)](https://www.fastprep.io/problems/tiktok-count-subarrays-with-k-fruit-pairs)

// Sliding window: adding a fruit never removes a pair, so for each left edge
// find the shortest window with at least k pairs; every longer one also counts.
function countFruitPairSubarrays(fruits: number[], k: number): number {
  const n = fruits.length;
  const count = new Map<number, number>();
  let pairs = 0;
  let right = 0;
  let total = 0;

  for (let left = 0; left < n; left++) {
    while (right < n && pairs < k) {
      const next = (count.get(fruits[right]) ?? 0) + 1;
      count.set(fruits[right], next);
      if (next % 2 === 0) pairs++;
      right++;
    }
    if (pairs < k) break;

    // window is fruits[left..right - 1]; it can end anywhere from right - 1 to n - 1
    total += n - right + 1;

    const current = count.get(fruits[left])!;
    if (current % 2 === 0) pairs--;
    count.set(fruits[left], current - 1);
  }

  return total;
}

export = countFruitPairSubarrays;
