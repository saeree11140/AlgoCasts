// --- Directions (Markdown)
// ขนของจากตำแหน่ง `0` ไปให้ถึง `target` โดยใช้โดรนที่สถานีชาร์จระหว่างทาง คืนระยะทางรวมที่ต้องเดินถือของ
//
// ### กติกา
//
// 1. มองหาสถานีที่ใกล้ที่สุด ณ ตำแหน่งปัจจุบันหรือข้างหน้า ถ้าไม่มีสถานีในช่วงนี้ หรือสถานีที่พบอยู่ที่ `target` หรือเลยไปแล้ว ให้เดินถือของไปถึง `target` แล้วจบ
// 2. เดินถือของไปยังสถานีที่พบ แล้วใช้โดรนพาของไปข้างหน้า 10 หน่วย จาก `p` ไป `p + 10`
// 3. ทำซ้ำจนของถึงหรือเลย `target` ระยะทางช่วงที่โดรนพาไปไม่รวมในคำตอบ
//
// ### ข้อจำกัด
//
// `target` และตำแหน่งสถานีทุกแห่งมีค่าอย่างน้อย `0` ตำแหน่งใน `stations` อาจซ้ำกันและอยู่ในลำดับใดก็ได้
//
// ### ตัวอย่าง
//
// ```ts
// computeWalkingDistance(15, [5]);
// // 5
// ```
//
// เดินจาก `0` ไป `5` แล้วใช้โดรนจาก `5` ไป `15`
//
// ```ts
// computeWalkingDistance(25, [5, 20]);
// // 10
// ```
//
// เดินจาก `0` ไป `5` ใช้โดรนไป `15` แล้วเดินต่อถึง `20` โดรนตัวถัดไปพาของเลยเป้าหมายไปถึง `30`
//
// [Compute Walking Distance จาก TikTok OA (FastPrep)](https://www.fastprep.io/problems/tiktok-compute-walking-distance)

// Sort once, then move a single pointer forward past stations already behind us.
function computeWalkingDistance(target: number, stations: number[]): number {
  const sorted = [...stations].sort((a, b) => a - b);
  let position = 0;
  let walked = 0;
  let next = 0;

  while (position < target) {
    while (next < sorted.length && sorted[next] < position) next++;
    if (next === sorted.length || sorted[next] >= target) {
      walked += target - position;
      break;
    }
    walked += sorted[next] - position;
    position = sorted[next] + 10;
  }

  return walked;
}

export = computeWalkingDistance;
