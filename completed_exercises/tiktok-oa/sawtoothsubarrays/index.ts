// --- Directions (Markdown)
// นับจำนวนช่วงติดกันใน `nums` ที่เลขคู่กับเลขคี่สลับกันตลอด ช่วงที่มีสมาชิกตัวเดียวก็นับ
//
// ตัวเลขอาจติดลบ เช่น `-3` เป็นเลขคี่ ส่วน `0` เป็นเลขคู่
//
// ### ตัวอย่าง
//
// ```ts
// countSawtoothSubarrays([1, 2, 3]) // 6
// countSawtoothSubarrays([1, 1]) // 2
// ```
//
// ใน `[1, 2, 3]` ทุกช่วงใช้ได้ ส่วน `[1, 1]` นับเฉพาะช่วงที่มี `1` ตัวเดียวจากทั้งสองตำแหน่ง
//
// [Count Sawtooth Subarrays บน FastPrep](https://www.fastprep.io/problems/tiktok-count-sawtooth-subarrays)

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
