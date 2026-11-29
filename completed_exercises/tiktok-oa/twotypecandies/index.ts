// --- Directions
// candies[i] คือชนิดของลูกอมที่ตำแหน่ง i (ชนิดเป็นจำนวนเต็ม)
// เลือกช่วงลูกอมที่ติดกัน 1 ช่วง โดยในช่วงนั้นมีลูกอมไม่เกิน 2 ชนิด
// คืนความยาวของช่วงที่ยาวที่สุดที่เลือกได้
// 1 <= candies.length <= 2 * 10^5 และ -2^31 <= candies[i] <= 2^31 - 1 ควรทำได้ใน O(n)
// ที่มาโจทย์: FastPrep — TikTok "Maximum Candies with At Most Two Types in a Line"
// https://www.fastprep.io/problems/tiktok-maximum-candies-two-types-line
// --- Examples
//   maxCandies([1, 2, 1]) --> 3   (ทั้งแถวมีแค่ชนิด 1 กับ 2)
//   maxCandies([1, 2, 3, 2, 2]) --> 4   ([2, 3, 2, 2])

// Sliding window: grow the right edge, and shrink the left edge while the
// window holds more than two types.
function maxCandies(candies: number[]): number {
  const count = new Map<number, number>();
  let left = 0;
  let longest = 0;

  for (let right = 0; right < candies.length; right++) {
    count.set(candies[right], (count.get(candies[right]) ?? 0) + 1);
    while (count.size > 2) {
      const type = candies[left++];
      const remaining = count.get(type)! - 1;
      if (remaining === 0) count.delete(type);
      else count.set(type, remaining);
    }
    longest = Math.max(longest, right - left + 1);
  }

  return longest;
}

export = maxCandies;
