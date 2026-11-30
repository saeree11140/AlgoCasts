// --- Directions (Markdown)
// ### ข้อมูลเข้า
//
// - `nums` คืออาร์เรย์ที่เรียงจากน้อยไปมากและอาจมีค่าซ้ำ
// - `target` คือค่าที่ต้องการหา
//
// ### ค่าที่คืน
//
// `searchRange(nums, target)` คืน `[ตำแหน่งแรก, ตำแหน่งสุดท้าย]` ของ `target` โดยนับจาก `0` ถ้าหาไม่เจอให้คืน `[-1, -1]`
//
// ใช้เวลา `O(log n)` โดยไม่ไล่ตรวจทีละตัว
//
// ### ตัวอย่าง
//
// ```ts
// searchRange([5, 7, 7, 8, 8, 10], 8) // [3, 4]
// searchRange([5, 7, 7, 8, 8, 10], 6) // [-1, -1]
// searchRange([], 0) // [-1, -1]
// ```
//
// อิงรูปแบบโจทย์ LeetCode 34. Find First and Last Position of Element in Sorted Array

// Index of the first value >= target (or nums.length when every value is smaller).
function lowerBound(nums: number[], target: number): number {
  let left = 0;
  let right = nums.length;

  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);

    if (nums[mid] < target) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }

  return left;
}

function searchRange(nums: number[], target: number): number[] {
  const first = lowerBound(nums, target);

  if (first === nums.length || nums[first] !== target) {
    return [-1, -1];
  }

  // The first value > target sits where target + 1 would be inserted.
  const last = lowerBound(nums, target + 1) - 1;
  return [first, last];
}

export = searchRange;
