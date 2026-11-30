// --- Directions (Markdown)
// เลือกช่วงติดกันที่มีสมาชิกอย่างน้อยหนึ่งตัวจาก `arr` แล้วคำนวณ bitwise OR ของทุกค่าในช่วง
//
// ช่วงจะผ่านเมื่อผล OR มีจำนวนบิต `1` อยู่ระหว่าง `mn` ถึง `mx` รวมค่าขอบทั้งสอง คืนความยาวของช่วงที่ผ่านและยาวที่สุด ถ้าไม่มีช่วงที่ผ่านให้คืน `0`
//
// ### ข้อจำกัด
//
// - `1 ≤ arr.length ≤ 100,000`
// - `0 ≤ arr[i] < 2^32` และ `0 ≤ mn ≤ mx ≤ 32`
//
// ### ตัวอย่าง
//
// ```ts
// longestGoodSubarray([0, 3, 4, 1, 5], 1, 2)
// // ผลลัพธ์ 3
// ```
//
// ช่วง `[4, 1, 5]` มีผล OR เท่ากับ `5` หรือ `101` ในฐานสอง จึงมีบิต `1` สองบิต
//
// [โจทย์ต้นฉบับบน FastPrep](https://www.fastprep.io/problems/tiktok-longest-or)

function longestGoodSubarray(arr: number[], mn: number, mx: number): number {
  return 0;
}

export = longestGoodSubarray;
