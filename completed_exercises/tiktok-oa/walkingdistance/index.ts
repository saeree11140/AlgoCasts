// --- Directions
// เริ่มที่ตำแหน่ง 0 และต้องขนของไปให้ถึงตำแหน่ง target ระหว่างทางมีสถานีชาร์จที่ตำแหน่งใน stations
// (stations ไม่ได้เรียงมาให้ และอาจซ้ำกัน) ทำซ้ำดังนี้จนของถึงหรือเลย target:
// 1. เดินถือของไปยังสถานีที่ใกล้ที่สุดซึ่งอยู่ที่ตำแหน่งปัจจุบันหรือข้างหน้า (station >= ตำแหน่งปัจจุบัน)
// 2. ใช้โดรนที่สถานีนั้นพาของไปข้างหน้า 10 หน่วย (จาก p ไป p + 10)
// ถ้าไม่มีสถานีข้างหน้าแล้ว หรือสถานีถัดไปอยู่ที่ target หรือเลยไป ให้เดินส่วนที่เหลือจนถึง target
// คืนระยะทางรวมที่ต้องเดินถือของ (ไม่นับช่วงที่โดรนพาไป)
// 0 <= target และทุกสถานีอยู่ที่ตำแหน่ง >= 0
// ที่มาโจทย์: FastPrep — TikTok OA "Compute Walking Distance"
// https://www.fastprep.io/problems/tiktok-compute-walking-distance
// --- Examples
//   computeWalkingDistance(15, [5]) --> 5   (เดิน 0 → 5, โดรน 5 → 15)
//   computeWalkingDistance(25, [5, 20]) --> 10
//   (เดิน 0 → 5, โดรน 5 → 15, เดิน 15 → 20, โดรน 20 → 30)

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
