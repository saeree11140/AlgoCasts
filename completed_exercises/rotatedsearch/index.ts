// --- Directions (Markdown)
// ### ข้อมูลเข้า
//
// - `nums` มาจากอาร์เรย์ที่เรียงจากน้อยไปมากและไม่มีค่าซ้ำ แล้วหมุนโดยย้ายช่วงต้นไปต่อท้าย เช่น `[0, 1, 2, 4, 5, 6, 7]` หมุนเป็น `[4, 5, 6, 7, 0, 1, 2]`
// - `target` คือค่าที่ต้องการหา
//
// ### ค่าที่คืน
//
// `search(nums, target)` คืนตำแหน่งของ `target` ใน `nums` โดยนับจาก `0` ถ้าหาไม่เจอให้คืน `-1` ใช้เวลา `O(log n)`
//
// ### ตัวอย่าง
//
// ```ts
// search([4, 5, 6, 7, 0, 1, 2], 0) // 4
// search([4, 5, 6, 7, 0, 1, 2], 3) // -1
// search([1], 0) // -1
// ```
//
// อิงรูปแบบโจทย์ LeetCode 33. Search in Rotated Sorted Array

function search(nums: number[], target: number): number {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);

    if (nums[mid] === target) {
      return mid;
    }

    // At least one half is always in order. Find it, then check if target lives there.
    if (nums[left] <= nums[mid]) {
      if (nums[left] <= target && target < nums[mid]) {
        right = mid - 1;
      } else {
        left = mid + 1;
      }
    } else {
      if (nums[mid] < target && target <= nums[right]) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
  }

  return -1;
}

export = search;
