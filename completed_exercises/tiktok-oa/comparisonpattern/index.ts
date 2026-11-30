// --- Directions (Markdown)
// นับจำนวนช่วงต่อเนื่องใน `numbers` ที่ยาว `pattern.length + 1` ตัว และผลการเปรียบเทียบตัวเลขที่อยู่ติดกันตรงกับ `pattern` ทุกตำแหน่ง
//
// ### กติกา
//
// ค่าใน `pattern` มีได้สามแบบ
//
// - `1` หมายถึงตัวถัดไปมากกว่าตัวปัจจุบัน
// - `0` หมายถึงทั้งสองตัวเท่ากัน
// - `-1` หมายถึงตัวถัดไปน้อยกว่าตัวปัจจุบัน
//
// ### ข้อจำกัด
//
// - `2 <= numbers.length <= 10^5`
// - `1 <= pattern.length < numbers.length`
//
// ### ตัวอย่าง
//
// ```ts
// countMatchingSubarrays([1, 2, 3, 4, 5, 6], [1, 1]);
// // 4
//
// countMatchingSubarrays([1, 4, 4, 1, 3, 5, 5, 3], [1, 0, -1]);
// // 2
// ```
//
// ช่วง `[1, 4, 4, 1]` กับ `[3, 5, 5, 3]` ตรงกับ `[1, 0, -1]` เพราะค่าเพิ่มขึ้น เท่ากัน แล้วลดลง
//
// [Count Subarrays Matching a Comparison Pattern จาก TikTok OA (FastPrep)](https://www.fastprep.io/problems/tiktok-count-subarrays-matching-comparison-pattern)

// Turn numbers into a comparison array, then count pattern occurrences with KMP
// so long patterns stay O(n + m) instead of O(n × m).
function countMatchingSubarrays(numbers: number[], pattern: number[]): number {
  const comparisons: number[] = [];
  for (let i = 1; i < numbers.length; i++) {
    comparisons.push(Math.sign(numbers[i] - numbers[i - 1]));
  }

  // failure[i] = length of the longest proper prefix of pattern[0..i] that is also its suffix
  const failure = new Array<number>(pattern.length).fill(0);
  for (let i = 1, length = 0; i < pattern.length; i++) {
    while (length > 0 && pattern[i] !== pattern[length]) length = failure[length - 1];
    if (pattern[i] === pattern[length]) length++;
    failure[i] = length;
  }

  let matches = 0;
  for (let i = 0, matched = 0; i < comparisons.length; i++) {
    while (matched > 0 && comparisons[i] !== pattern[matched]) matched = failure[matched - 1];
    if (comparisons[i] === pattern[matched]) matched++;
    if (matched === pattern.length) {
      matches++;
      matched = failure[matched - 1];
    }
  }

  return matches;
}

export = countMatchingSubarrays;
