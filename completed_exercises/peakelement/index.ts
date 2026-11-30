// --- Directions (Markdown)
// จุดยอด (peak) คือค่าที่มากกว่าค่าข้างซ้ายและข้างขวา ให้ถือว่าตำแหน่งนอกอาร์เรย์ทั้งสองด้านมีค่า `-Infinity`
//
// ### ข้อมูลเข้า
//
// `nums` คืออาร์เรย์ที่ไม่มีค่าติดกันคู่ใดเท่ากัน
//
// ### ค่าที่คืน
//
// `findPeakElement(nums)` คืนตำแหน่งของจุดยอดหนึ่งจุดโดยนับจาก `0` ถ้ามีหลายจุดจะคืนจุดไหนก็ได้ ใช้เวลา `O(log n)`
//
// ### ตัวอย่าง
//
// ```ts
// findPeakElement([1, 2, 3, 1]) // 2
// findPeakElement([1, 2, 1, 3, 5, 6, 4]) // 1 หรือ 5
// findPeakElement([3]) // 0
// ```
//
// อิงรูปแบบโจทย์ LeetCode 162. Find Peak Element

function findPeakElement(nums: number[]): number {
  let left = 0;
  let right = nums.length - 1;

  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);

    // Going uphill to the right means a peak must exist on the right side.
    if (nums[mid] < nums[mid + 1]) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }

  return left;
}

export = findPeakElement;
