// --- Directions (Markdown)
// เซิร์ฟเวอร์หมายเลข 1 ถึง `numServers` เชื่อมกันโดยตรงทุกคู่ ยกเว้นคู่ใน `disconnectedPairs` ให้นับจำนวนช่วงที่ทุกคู่ภายในช่วงเชื่อมกันโดยตรง
//
// ### กติกา
//
// - ช่วง `[start, end]` รวมเซิร์ฟเวอร์ทุกหมายเลขตั้งแต่ `start` ถึง `end`
// - คู่ใน `disconnectedPairs` ใช้ทั้งสองทิศทาง จึงระบุสลับลำดับหรือระบุซ้ำได้
// - ช่วงที่มีเซิร์ฟเวอร์ตัวเดียวผ่านเกณฑ์เสมอ ช่วงต่าง ๆ ซ้อนกันได้
//
// ### ข้อจำกัด
//
// - มีเซิร์ฟเวอร์ 2 ถึง 100,000 ตัว
// - มีคู่ที่ไม่เชื่อมกัน 0 ถึง 100,000 คู่ เท่ากับ `numDisconnectedPairs`
// - แต่ละคู่มีหมายเลขเซิร์ฟเวอร์สองหมายเลขที่ต่างกัน
//
// ### ตัวอย่าง
//
// ในตัวอย่างแรก ช่วงที่ผ่านเกณฑ์คือช่วงเซิร์ฟเวอร์ตัวเดียวทั้ง 4 ช่วง และช่วง `[3, 4]`
//
// ```ts
// optimizeTikTokRoutes(4, 2, [[1, 2], [2, 3]]); // 5
// optimizeTikTokRoutes(4, 1, [[4, 1]]); // 9
// optimizeTikTokRoutes(5, 2, [[4, 5], [2, 5]]); // 11
// ```
//
// [FastPrep · TikTok Server Optimization](https://www.fastprep.io/problems/tiktok-optimize-tiktok-routes) (TikTok OA)

function optimizeTikTokRoutes(numServers: number, numDisconnectedPairs: number, disconnectedPairs: number[][]): number {
  return 0;
}

export = optimizeTikTokRoutes;
