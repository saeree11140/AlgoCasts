// --- Directions (Markdown)
// หายอด (local peak) ใน `nums` โดย `nums[i]` จะเป็นยอดเมื่อมีทั้งตัวที่อยู่ติดกันทางซ้ายและทางขวา และมีค่ามากกว่าทั้งสองตัว
//
// คืนค่าของยอดจากซ้ายไปขวา ถ้าไม่มียอด ให้คืนอาร์เรย์ว่าง
//
// ### ตัวอย่าง
//
// ```ts
// findAllLocalPeaks([1, 3, 2, 4, 1]);
// // [3, 4]
//
// findAllLocalPeaks([5, 4, 3, 2, 1]);
// // []
// ```
//
// ตัวอย่างที่สองลดลงตลอด ค่า `5` อยู่ต้นอาร์เรย์จึงมีตัวเลขข้างเคียงเพียงด้านเดียว
//
// [Find All Local Peaks จาก TikTok OA (FastPrep)](https://www.fastprep.io/problems/tiktok-find-all-local-peaks)

// Every inner element is compared with both neighbors once.
function findAllLocalPeaks(nums: number[]): number[] {
  const peaks: number[] = [];
  for (let i = 1; i < nums.length - 1; i++) {
    if (nums[i] > nums[i - 1] && nums[i] > nums[i + 1]) peaks.push(nums[i]);
  }
  return peaks;
}

export = findAllLocalPeaks;
