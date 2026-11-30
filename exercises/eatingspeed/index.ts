// --- Directions (Markdown)
// Koko ต้องกินกล้วยทุกกองให้หมดภายใน `h` ชั่วโมง ในแต่ละชั่วโมง Koko เลือกกินได้กองเดียวและกินได้สูงสุด `k` ลูก ถ้ากองนั้นเหลือน้อยกว่า `k` ลูก ก็กินจนหมดกองแล้วรอชั่วโมงถัดไป
//
// ### ข้อมูลเข้า
//
// - `piles[i]` คือจำนวนกล้วยในกองที่ `i`
// - `h` คือจำนวนชั่วโมงที่มี โดย `h >= piles.length`
//
// ### ค่าที่คืน
//
// `minEatingSpeed(piles, h)` คืนค่า `k` ที่น้อยที่สุดที่ทำให้กินกล้วยหมดทันเวลา
//
// ### ตัวอย่าง
//
// ```ts
// minEatingSpeed([3, 6, 7, 11], 8) // 4
// minEatingSpeed([30, 11, 23, 4, 20], 5) // 30
// minEatingSpeed([30, 11, 23, 4, 20], 6) // 23
// ```
//
// อิงรูปแบบโจทย์ LeetCode 875. Koko Eating Bananas

function minEatingSpeed(piles: number[], h: number): number | undefined {
  return undefined;
}

export = minEatingSpeed;
