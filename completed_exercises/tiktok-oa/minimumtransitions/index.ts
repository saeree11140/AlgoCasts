// --- Directions (Markdown)
// จัดบิตใน `arr` ให้มีคู่ตำแหน่งติดกันที่ค่าต่างกันน้อยที่สุด แล้วคืนจำนวนครั้งที่ต้องสลับอย่างน้อยเพื่อให้ได้ลำดับนั้น
//
// ### กติกา
//
// - `arr` มีเฉพาะ `0` กับ `1` แต่ละครั้งสลับบิตสองตำแหน่งใดก็ได้
// - ถ้ามีบิตทั้งสองค่า ให้จัด `0` ทั้งหมดไว้ติดกัน และจัด `1` ทั้งหมดไว้ติดกัน จะวางกลุ่มไหนก่อนก็ได้
// - ถ้า `arr` ว่างหรือมีบิตเพียงค่าเดียว ให้คืน `0`
//
// ### ตัวอย่าง
//
// สลับตำแหน่ง `0` กับ `3` ครั้งเดียว จะได้ `[0, 0, 1, 1, 1]`
//
// ```ts
// minTransitions([1, 0, 1, 0, 1]); // 1
// ```
//
// [FastPrep · Find Minimum Number of Transitions](https://www.fastprep.io/problems/tiktok-find-minimum-transitions) (TikTok OA)

// In either optimal arrangement, each swap corrects a misplaced bit in
// both groups. Count the misplaced bits in the first group of each target.
function minTransitions(arr: number[]): number {
  let ones = 0;
  for (const bit of arr) ones += bit;
  const zeros = arr.length - ones;

  let ascendingSwaps = 0;
  let descendingSwaps = 0;
  for (let index = 0; index < Math.max(zeros, ones); index++) {
    if (index < zeros) ascendingSwaps += arr[index];
    if (index < ones) descendingSwaps += 1 - arr[index];
  }

  return Math.min(ascendingSwaps, descendingSwaps);
}

export = minTransitions;
