// --- Directions
// กำหนด array fruits และจำนวนเต็ม k
// "คู่" คือผลไม้ชนิดเดียวกัน 2 ผล และแต่ละตำแหน่งอยู่ได้แค่คู่เดียว
// ใน subarray หนึ่ง ผลไม้ที่ปรากฏ count ครั้งจะได้ floor(count / 2) คู่
// คืนจำนวน subarray ที่ต่อเนื่องกันและมีจำนวนคู่รวมทุกชนิดอย่างน้อย k คู่
// 2 <= fruits.length <= 10^5, 0 <= fruits[i] <= 10^9, 1 <= k <= floor(fruits.length / 2)
// ที่มาโจทย์: FastPrep — TikTok OA "Count Subarrays with at Least K Equal-Fruit Pairs"
// https://www.fastprep.io/problems/tiktok-count-subarrays-with-k-fruit-pairs
// --- Examples
//   countFruitPairSubarrays([1, 1, 2, 2], 2) --> 1
//   countFruitPairSubarrays([1, 1, 1, 1], 1) --> 6
//   countFruitPairSubarrays([0, 1, 0, 1, 0], 2) --> 3
//   (subarray ที่ผ่านคือ index [0..3], [1..4] และ [0..4])

function countFruitPairSubarrays(fruits: number[], k: number): number {
  return 0;
}

export = countFruitPairSubarrays;
