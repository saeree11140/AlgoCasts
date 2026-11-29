// --- Directions
// กำหนด array nums ให้หา "ยอด" (local peak) ทั้งหมด
// nums[i] เป็นยอดเมื่อมีเพื่อนบ้านทั้งซ้ายและขวา และ nums[i] > nums[i - 1] และ nums[i] > nums[i + 1]
// ตัวแรกและตัวสุดท้ายจึงเป็นยอดไม่ได้
// คืน "ค่า" ของยอดทุกตัวเรียงจากซ้ายไปขวา ถ้าไม่มีให้คืน array ว่าง
// ที่มาโจทย์: FastPrep — TikTok OA "Find All Local Peaks"
// https://www.fastprep.io/problems/tiktok-find-all-local-peaks
// --- Examples
//   findAllLocalPeaks([1, 3, 2, 4, 1]) --> [3, 4]
//   findAllLocalPeaks([5, 4, 3, 2, 1]) --> []

// Every inner element is compared with both neighbors once.
function findAllLocalPeaks(nums: number[]): number[] {
  const peaks: number[] = [];
  for (let i = 1; i < nums.length - 1; i++) {
    if (nums[i] > nums[i - 1] && nums[i] > nums[i + 1]) peaks.push(nums[i]);
  }
  return peaks;
}

export = findAllLocalPeaks;
