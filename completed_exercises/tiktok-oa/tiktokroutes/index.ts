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

// When right reaches the larger endpoint of a blocked pair, all valid
// starts must move past its smaller endpoint and stay past it thereafter.
function optimizeTikTokRoutes(numServers: number, numDisconnectedPairs: number, disconnectedPairs: number[][]): number {
  const blockedThrough = new Int32Array(numServers + 1);
  for (let index = 0; index < numDisconnectedPairs; index++) {
    const [first, second] = disconnectedPairs[index];
    const earlier = Math.min(first, second);
    const later = Math.max(first, second);
    blockedThrough[later] = Math.max(blockedThrough[later], earlier);
  }

  let left = 1;
  let total = 0;
  for (let right = 1; right <= numServers; right++) {
    left = Math.max(left, blockedThrough[right] + 1);
    total += right - left + 1;
  }

  return total;
}

export = optimizeTikTokRoutes;
