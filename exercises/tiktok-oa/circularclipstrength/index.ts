// --- Directions (Markdown)
// มอง `clip` เป็นสตริงวงกลม แล้วนับจำนวนสตริงย่อย (substring) ที่ต่างกันและไม่มีสระ
//
// ### กติกา
//
// - อ่านอักขระติดกันได้ตั้งแต่ 1 ถึง `clip.length` ตัว เมื่อถึงท้ายสตริงให้อ่านต่อจากต้นได้
// - สตริงย่อยต้องไม่มี `a`, `e`, `i`, `o` หรือ `u`
// - ถ้าเจอข้อความเดียวกันหลายตำแหน่ง ให้นับครั้งเดียว
// - ถ้า `clip` ว่าง ให้คืน `0`
//
// ### ข้อจำกัด
//
// `clip` มีเฉพาะอักษรอังกฤษตัวพิมพ์เล็ก คำตอบเป็น `number` ที่ไม่เกิน `Number.MAX_SAFE_INTEGER`
//
// ### ตัวอย่าง
//
// ใน `'bac'` นับ `'b'`, `'c'` และ `'cb'` ที่อ่านจากท้ายกลับไปต้น
//
// ```ts
// calculateContentStrength('bac'); // 3
// calculateContentStrength('yxz'); // 9
// ```
//
// [FastPrep · TikTok Circular Clip Analysis](https://www.fastprep.io/problems/tiktok-calculate-content-strength) (TikTok OA)

function calculateContentStrength(clip: string): number {
  return 0;
}

export = calculateContentStrength;
