// --- Directions
// นับจำนวน subarray ต่อเนื่องที่เป็น "ฟันเลื่อย" คือตัวที่ติดกันสลับคู่-คี่ตลอดทั้งช่วง
// subarray ที่มีตัวเดียวก็นับว่าเป็นฟันเลื่อย
// ตัวเลขอาจติดลบ (เช่น -3 เป็นเลขคี่, 0 เป็นเลขคู่)
// ที่มาโจทย์: FastPrep — TikTok OA "Count Sawtooth Subarrays"
// https://www.fastprep.io/problems/tiktok-count-sawtooth-subarrays
// --- Examples
//   countSawtoothSubarrays([1, 2, 3]) --> 6   (ทุก subarray สลับคู่-คี่)
//   countSawtoothSubarrays([1, 1]) --> 2   ([1, 1] เป็นคี่ทั้งคู่ จึงนับแค่ [1] กับ [1])

// `run` is the length of the alternating stretch ending at i; that is also the
// number of valid subarrays ending at i.
function countSawtoothSubarrays(nums: number[]): number {
  const parity = (n: number): number => Math.abs(n % 2);
  let total = 0;
  let run = 0;

  for (let i = 0; i < nums.length; i++) {
    run = i > 0 && parity(nums[i]) !== parity(nums[i - 1]) ? run + 1 : 1;
    total += run;
  }

  return total;
}

export = countSawtoothSubarrays;
