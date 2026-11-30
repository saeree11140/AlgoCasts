// --- Directions (Markdown)
// `processingPower[i]` คือกำลังของเครื่องวิเคราะห์วิดีโอเครื่องที่ `i` เลือกเครื่องให้ได้ผลรวมกำลังมากที่สุด แล้วคืนผลรวมนั้นโดยตรง
//
// ### กติกา
//
// เครื่องแต่ละเครื่องเลือกได้ครั้งเดียว เลือกเครื่องที่มีกำลังเท่ากันพร้อมกันได้ แต่เมื่อเลือกเครื่องกำลัง `x` จะเลือกเครื่องกำลัง `x - 1` หรือ `x + 1` พร้อมกันไม่ได้
//
// ### ข้อจำกัด
//
// มีเครื่องตั้งแต่ 1 ถึง `10^5` เครื่อง กำลังของแต่ละเครื่องเป็นจำนวนเต็มตั้งแต่ 1 ถึง `10^5`
//
// ### ตัวอย่าง
//
// ```ts
// maximizeProcessingPower([1, 3, 9, 2, 3]) // 16
// maximizeProcessingPower([3, 3, 5, 5, 2, 2, 5]) // 21
// maximizeProcessingPower([8, 5, 1, 5]) // 19
// ```
//
// ตัวอย่างแรกเลือกเครื่องกำลัง `1`, `3`, `9` และ `3` รวมเป็น `16`
//
// [TikTok Video Processing บน FastPrep](https://www.fastprep.io/problems/tiktok-maximize-processing-power)

// Combine all analyzers of each power into one gain. Then take a power level
// only with the best total up to two levels below it, as in House Robber.
function maximizeProcessingPower(processingPower: number[]): number {
  let maxPower = 0;
  for (const power of processingPower) maxPower = Math.max(maxPower, power);

  const gain = new Float64Array(maxPower + 1);
  for (const power of processingPower) gain[power] += power;

  let twoBack = 0;
  let oneBack = 0;

  for (let power = 1; power <= maxPower; power++) {
    const best = Math.max(oneBack, twoBack + gain[power]);
    twoBack = oneBack;
    oneBack = best;
  }

  return oneBack;
}

export = maximizeProcessingPower;
