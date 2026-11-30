// --- Directions (Markdown)
// สำหรับแต่ละตำแหน่ง `i` ใน `nums` ให้หาตำแหน่ง `j` แรกทางขวาที่ `nums[j] > nums[i]` ตำแหน่งเริ่มนับจาก `0` และค้นถึงท้ายอาร์เรย์
//
// ### กติกา
//
// คืนอาร์เรย์ 2 แถว
//
// - แถว `0` เก็บตำแหน่ง `j` ที่หาได้ของแต่ละ `i` ตามลำดับ ใส่ `-1` เมื่อไม่มีค่าที่มากกว่า
// - แถว `1` มีตัวเลขหนึ่งค่า คือระยะ `j - i` ที่มากที่สุดในคู่ที่หาได้ ถ้าไม่มีคู่เลย ใช้ `0`
//
// ถ้า `nums` ว่าง ให้คืน `[[], [0]]`
//
// ### ข้อจำกัด
//
// - `0 <= nums.length <= 2000`
// - `-10^9 <= nums[i] <= 10^9`
//
// ### ตัวอย่าง
//
// ```ts
// nextGreaterIndicesAndMaxGap([2, 1, 2, 4, 3]);
// // [[3, 2, 3, -1, -1], [3]]
//
// nextGreaterIndicesAndMaxGap([1, 3, 2, 4]);
// // [[1, 3, 3, -1], [2]]
//
// nextGreaterIndicesAndMaxGap([]);
// // [[], [0]]
// ```
//
// ในตัวอย่างแรก ค่าที่มากกว่า `2` ณ ตำแหน่ง `0` ตัวแรกคือ `4` ณ ตำแหน่ง `3` จึงได้ระยะ `3` ค่า `2` ณ ตำแหน่ง `2` ถูกข้ามเพราะเท่ากัน
//
// [Next Greater Indices and Maximum Gap จาก TikTok Phone Screen (FastPrep)](https://www.fastprep.io/problems/tiktok-next-greater-elements-and-gap)

function nextGreaterIndicesAndMaxGap(nums: number[]): number[][] {
  return [];
}

export = nextGreaterIndicesAndMaxGap;
