// --- Directions (Markdown)
// เลือกคะแนนจาก `efficiencyScores` ให้ครบ 5 ตำแหน่ง แล้วคืนผลคูณที่มากที่สุดที่ทำได้
//
// ### กติกา
//
// - แต่ละตำแหน่งเลือกได้ครั้งเดียว คะแนนเท่ากันเลือกพร้อมกันได้ถ้าอยู่คนละตำแหน่ง
// - ลำดับที่เลือกไม่มีผลต่อคำตอบ
//
// ### ข้อจำกัด
//
// - มีคะแนน 5 ถึง 100,000 ค่า
// - คะแนนเป็นจำนวนเต็มตั้งแต่ −1,000 ถึง 1,000
//
// ### ตัวอย่าง
//
// กรณีแรกมี 5 คะแนนพอดี จึงต้องเลือกทุกตำแหน่ง
//
// ```ts
// maximizeEfficiencyProduct([6, 1, 2, 8, 1]); // 96
// maximizeEfficiencyProduct([1, 9, 2, 8, 3, 7, 6]); // 9072
// maximizeEfficiencyProduct([-10, -9, 1, 2, 3, 4]); // 2160
// ```
//
// [FastPrep · Maximize Efficiency with TikTok](https://www.fastprep.io/problems/tiktok-maximize-efficiency-product) (TikTok OA)

// Track the smallest and largest product for each selection size because a
// negative score can turn the smallest into the largest. Update sizes downward.
function maximizeEfficiencyProduct(efficiencyScores: number[]): number {
  const selectionSize = 5;
  const minimum = new Array<number>(selectionSize + 1).fill(Infinity);
  const maximum = new Array<number>(selectionSize + 1).fill(-Infinity);
  minimum[0] = maximum[0] = 1;

  for (let index = 0; index < efficiencyScores.length; index++) {
    const score = efficiencyScores[index];
    for (let chosen = Math.min(selectionSize, index + 1); chosen >= 1; chosen--) {
      const fromMinimum = minimum[chosen - 1] * score;
      const fromMaximum = maximum[chosen - 1] * score;
      minimum[chosen] = Math.min(minimum[chosen], fromMinimum, fromMaximum);
      maximum[chosen] = Math.max(maximum[chosen], fromMinimum, fromMaximum);
    }
  }

  const result = maximum[selectionSize];
  return result === 0 ? 0 : result;
}

export = maximizeEfficiencyProduct;
