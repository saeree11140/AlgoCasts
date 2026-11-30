// --- Directions (Markdown)
// ### ข้อมูลเข้า
//
// - `matrix` มี `m` แถวและ `n` คอลัมน์ แต่ละแถวเรียงจากน้อยไปมาก ตั้งแต่แถวที่สอง ค่าแรกของแถวจะมากกว่าค่าสุดท้ายของแถวก่อนหน้า
// - `target` คือค่าที่ต้องการหา
//
// ### ค่าที่คืน
//
// `searchMatrix(matrix, target)` คืน `true` ถ้าพบ `target` และคืน `false` ถ้าหาไม่เจอ ใช้เวลา `O(log(m × n))`
//
// ### ตัวอย่าง
//
// ```ts
// const matrix = [
//   [1, 3, 5, 7],
//   [10, 11, 16, 20],
//   [23, 30, 34, 60],
// ]
// searchMatrix(matrix, 3) // true
// searchMatrix(matrix, 13) // false
// ```
//
// อิงรูปแบบโจทย์ LeetCode 74. Search a 2D Matrix

function searchMatrix(matrix: number[][], target: number): boolean {
  const rows = matrix.length;
  const cols = rows ? matrix[0].length : 0;

  // Treat the matrix as one sorted array of rows * cols values.
  let left = 0;
  let right = rows * cols - 1;

  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    const value = matrix[Math.floor(mid / cols)][mid % cols];

    if (value === target) {
      return true;
    } else if (value < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return false;
}

export = searchMatrix;
