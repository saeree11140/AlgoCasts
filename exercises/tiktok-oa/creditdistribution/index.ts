// --- Directions (Markdown)
// กล่องตำแหน่ง `i` มีเครดิต `credits[i]` หน่วย นับจำนวนวิธีเลือกกล่องอย่างน้อยหนึ่งใบเพื่อแจกเครดิตทั้งหมดจากกล่องที่เลือกให้ `participants` คนเท่า ๆ กัน
//
// ### กติกา
//
// - เลือกได้เมื่อผลรวมเครดิตหารด้วย `participants` ลงตัว
// - กล่องคนละตำแหน่งนับเป็นคนละใบ แม้มีเครดิตเท่ากัน
// - คืนเศษจากการหารจำนวนวิธีด้วย `10^9 + 7` ถ้าไม่มีวิธีที่ใช้ได้ ให้คืน `0`
//
// ### ข้อจำกัด
//
// - มีกล่อง 1 ถึง 10^6 ใบ และผู้รับ 1 ถึง 1,000 คน
// - จำนวนกล่องคูณจำนวนผู้รับไม่เกิน 10^7
// - เครดิตต่อกล่องอยู่ในช่วง 1 ถึง 10^9
//
// ### ตัวอย่าง
//
// ```ts
// canDistributeCredits(6, [12, 18, 24, 36]); // 15
// canDistributeCredits(5, [7, 3, 6]); // 1
// canDistributeCredits(3, [1, 1, 2, 2]); // 5
// ```
//
// - ผู้รับ 6 คน เลือกกล่องอย่างน้อยหนึ่งใบแบบใดก็ได้
// - ผู้รับ 5 คน เลือกได้คู่เดียว คือ `7` กับ `3`
// - ผู้รับ 3 คน จับคู่ `1` กับ `2` ได้ 4 แบบ และเลือกทั้ง 4 ใบได้อีก 1 แบบ
//
// [FastPrep · TikTok Credits Distribution Challenge](https://www.fastprep.io/problems/tiktok-can-distribute-credits) (TikTok OA)

function canDistributeCredits(participants: number, credits: number[]): number {
  return 0;
}

export = canDistributeCredits;
