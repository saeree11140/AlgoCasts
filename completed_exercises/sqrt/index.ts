// --- Directions (Markdown)
// ### ข้อมูลเข้า
//
// `x` คือจำนวนเต็มตั้งแต่ `0` ขึ้นไป
//
// ### ค่าที่คืน
//
// `mySqrt(x)` คืนรากที่สองของ `x` ปัดเศษลงเป็นจำนวนเต็ม
//
// ### เงื่อนไข
//
// ห้ามใช้ `Math.sqrt`, `Math.pow` หรือ `x ** 0.5` ให้ใช้ binary search ในช่วง `0` ถึง `x` เพื่อหา `m` ที่มากที่สุดที่ยังทำให้ `m * m <= x`
//
// ### ตัวอย่าง
//
// ```ts
// mySqrt(4) // 2
// mySqrt(8) // 2 เพราะรากที่สองของ 8 คือ 2.828...
// mySqrt(0) // 0
// ```
//
// อิงรูปแบบโจทย์ LeetCode 69. Sqrt(x)

function mySqrt(x: number): number {
  let left = 0;
  let right = x;
  let answer = 0;

  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);

    if (mid * mid <= x) {
      // mid works; remember it and try a bigger number.
      answer = mid;
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return answer;
}

export = mySqrt;
