// --- Directions
// กำหนด array nums (index เริ่มที่ 0)
// สำหรับแต่ละ index i ให้หา index j ที่น้อยที่สุดซึ่ง j > i และ nums[j] > nums[i]
// (ตัวที่มากกว่าตัวแรกทางขวา) ถ้าไม่มีให้ใช้ -1 ค่าที่เท่ากันไม่นับ และไม่วนกลับต้น array
// ระยะห่างของแต่ละคู่ที่เจอคือ j - i ให้หาระยะห่างที่มากที่สุด (ถ้าไม่มีคู่เลยให้เป็น 0)
// คืน matrix 2 แถว: แถว 0 คือ index ที่เจอของทุกตำแหน่ง, แถว 1 มีตัวเลขเดียวคือระยะห่างสูงสุด
// array ว่างให้คืน [[], [0]]
// 0 <= nums.length <= 2000, -10^9 <= nums[i] <= 10^9
// ที่มาโจทย์: FastPrep — TikTok Phone Screen "Next Greater Indices and Maximum Gap"
// https://www.fastprep.io/problems/tiktok-next-greater-elements-and-gap
// --- Examples
//   nextGreaterIndicesAndMaxGap([2, 1, 2, 4, 3]) --> [[3, 2, 3, -1, -1], [3]]
//   (index 0 ข้ามเลข 2 ที่เท่ากันไปเจอ 4 ที่ index 3 ระยะ 3)
//   nextGreaterIndicesAndMaxGap([1, 3, 2, 4]) --> [[1, 3, 3, -1], [2]]
//   nextGreaterIndicesAndMaxGap([]) --> [[], [0]]

// Monotonic stack: keep indices still waiting for a greater value; each new
// value resolves every waiting index with a smaller value.
function nextGreaterIndicesAndMaxGap(nums: number[]): number[][] {
  const next = new Array<number>(nums.length).fill(-1);
  const waiting: number[] = [];
  let maxGap = 0;

  for (let j = 0; j < nums.length; j++) {
    while (waiting.length > 0 && nums[waiting[waiting.length - 1]] < nums[j]) {
      const i = waiting.pop()!;
      next[i] = j;
      maxGap = Math.max(maxGap, j - i);
    }
    waiting.push(j);
  }

  return [next, [maxGap]];
}

export = nextGreaterIndicesAndMaxGap;
