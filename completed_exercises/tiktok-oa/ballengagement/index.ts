// --- Directions (Markdown)
// วางลูกบอลจาก `values` ลงในวงกลมทีละลูกจนครบ เลือกได้ทั้งลำดับลูกและช่องที่จะวาง แล้วคืนคะแนนรวมสูงที่สุดที่ทำได้
//
// ### กติกา
//
// - ลูกแรกได้ `0` คะแนน
// - ลูกถัดไปได้คะแนนเท่ากับค่าที่น้อยกว่าของลูกบอลเดิมที่ขนาบช่องนั้นอยู่
// - เมื่อวางลูกที่สอง ให้นับลูกแรกเป็นเพื่อนบ้านทั้งสองด้าน พอมีสองลูกแล้ว จะมีสองช่องให้เลือกวาง
//
// ### ข้อจำกัด
//
// - มีลูกบอล 2 ถึง 200,000 ลูก
// - ค่าของลูกบอลเป็นจำนวนเต็ม 32 บิต ค่าซ้ำหรือติดลบได้
//
// ### ตัวอย่าง
//
// วางตามลำดับ `5, 3, 3, 2, 1` และเลือกช่องที่ให้คะแนนสูงสุดในแต่ละครั้ง จะได้ `0 + 5 + 3 + 3 + 3` คะแนน
//
// ```ts
// findMaximumEngagement([1, 3, 5, 3, 2]); // 14
// ```
//
// [FastPrep · Ball Arrangement for Maximum Engagement](https://www.fastprep.io/problems/tiktok-find-maximum-engagement) (TikTok OA)

// At any score threshold with h eligible balls, there can be at most h - 1
// scoring eligible insertions and h scoring ineligible ones that consume gaps.
// Descending insertions into the best available gap attain that bound at every threshold.
function findMaximumEngagement(values: number[]): number {
  const descending = [...values].sort((a, b) => b - a);
  let total = 0;
  for (let inserted = 1; inserted < descending.length; inserted++) {
    total += descending[Math.floor(inserted / 2)];
  }
  return total;
}

export = findMaximumEngagement;
