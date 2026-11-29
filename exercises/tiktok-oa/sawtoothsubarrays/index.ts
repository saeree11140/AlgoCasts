// --- Directions
// นับจำนวน subarray ต่อเนื่องที่เป็น "ฟันเลื่อย" คือตัวที่ติดกันสลับคู่-คี่ตลอดทั้งช่วง
// subarray ที่มีตัวเดียวก็นับว่าเป็นฟันเลื่อย
// ตัวเลขอาจติดลบ (เช่น -3 เป็นเลขคี่, 0 เป็นเลขคู่)
// ที่มาโจทย์: FastPrep — TikTok OA "Count Sawtooth Subarrays"
// https://www.fastprep.io/problems/tiktok-count-sawtooth-subarrays
// --- Examples
//   countSawtoothSubarrays([1, 2, 3]) --> 6   (ทุก subarray สลับคู่-คี่)
//   countSawtoothSubarrays([1, 1]) --> 2   ([1, 1] เป็นคี่ทั้งคู่ จึงนับแค่ [1] กับ [1])

function countSawtoothSubarrays(nums: number[]): number {
  return 0;
}

export = countSawtoothSubarrays;
