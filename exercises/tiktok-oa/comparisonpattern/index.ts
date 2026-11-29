// --- Directions
// กำหนด array numbers และ array pattern ที่มีแค่ -1, 0, 1
// pattern แต่ละตัวบอกการเทียบตัวเลขที่อยู่ติดกัน:
//   1 = ตัวถัดไปมากกว่า, 0 = ตัวถัดไปเท่ากัน, -1 = ตัวถัดไปน้อยกว่า
// คืนจำนวน subarray ที่ต่อเนื่องกัน ยาว pattern.length + 1 ตัว
// ซึ่งผลการเทียบตัวที่ติดกันตรงกับ pattern ทุกตำแหน่ง
// 2 <= numbers.length <= 10^5, 1 <= pattern.length < numbers.length
// ที่มาโจทย์: FastPrep — TikTok OA "Count Subarrays Matching a Comparison Pattern"
// https://www.fastprep.io/problems/tiktok-count-subarrays-matching-comparison-pattern
// --- Examples
//   countMatchingSubarrays([1, 2, 3, 4, 5, 6], [1, 1]) --> 4
//   countMatchingSubarrays([1, 4, 4, 1, 3, 5, 5, 3], [1, 0, -1]) --> 2
//   ([1, 4, 4, 1] กับ [3, 5, 5, 3] ขึ้น เท่า แล้วลง)

function countMatchingSubarrays(numbers: number[], pattern: number[]): number {
  return 0;
}

export = countMatchingSubarrays;
