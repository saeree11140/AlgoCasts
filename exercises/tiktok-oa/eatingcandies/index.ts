// --- Directions (Markdown)
// ใน `candies` แต่ละค่าแทนน้ำหนักลูกอมหนึ่งเม็ดที่วางเรียงกัน คืนจำนวนเม็ดที่ Alice กับ Bob กินรวมกันได้มากที่สุด โดยทั้งคู่ต้องกินน้ำหนักเท่ากัน
//
// ### กติกา
//
// - Alice กินจากซ้ายเข้ามา ส่วน Bob กินจากขวาเข้ามา ทั้งคู่กินทีละเม็ดตามลำดับแล้วหยุดที่จุดใดก็ได้
// - ลูกอมหนึ่งเม็ดกินได้เพียงคนเดียว อาจมีลูกอมเหลือตรงกลาง หรือทั้งคู่จะไม่กินเลยก็ได้
//
// ### ข้อจำกัด
//
// น้ำหนักทุกเม็ดเป็นจำนวนเต็มบวก ผลรวมน้ำหนักไม่เกิน `Number.MAX_SAFE_INTEGER`
//
// ### ตัวอย่าง
//
// ในกรณี `[1, 2, 1]` ทั้งคู่กินลูกอมที่ปลายแถวคนละเม็ด น้ำหนักคนละ 1
//
// ```ts
// mostCandiesEaten([1000]); // 0
// mostCandiesEaten([1, 2, 1]); // 2
// ```
//
// [FastPrep · Eating Candies](https://www.fastprep.io/problems/tiktok-eating-candies) (FastPrep ยังไม่ยืนยันว่าเป็นโจทย์จาก TikTok)

function mostCandiesEaten(candies: number[]): number {
  return 0;
}

export = mostCandiesEaten;
