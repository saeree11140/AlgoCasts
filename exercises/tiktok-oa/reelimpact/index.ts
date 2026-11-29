// --- Directions
// ครีเอเตอร์เริ่มต้นด้วยคลิป m คลิป ค่าความดังของแต่ละคลิปอยู่ใน initialReelImpacts
// คะแนนเริ่มต้น = ค่าที่มากเป็นอันดับที่ k ของ initialReelImpacts
// จากนั้นอีก n วัน ทุกวันที่ i จะเพิ่มคลิปใหม่ที่มีค่า newReelImpacts[i]
// แล้วบวกค่าที่มากเป็นอันดับที่ k ของคลิปทั้งหมด ณ ตอนนั้นเข้าไปในคะแนนรวม
// คืนคะแนนรวมหลังจบวันสุดท้าย
// 1 <= n, m <= 10^5, 1 <= k <= m, 1 <= ค่าความดัง <= 10^9
// ที่มาโจทย์: FastPrep — TikTok OA "TikTok Reel Impact"
// https://www.fastprep.io/problems/tiktok-get-total-impact
// --- Examples
//   getTotalImpact([2, 3], [4, 5, 1], 2) --> 13
//   (เริ่มที่ 2, เพิ่ม 4 → อันดับ 2 คือ 3, เพิ่ม 5 → 4, เพิ่ม 1 → 4 รวม 2 + 3 + 4 + 4 = 13)

function getTotalImpact(initialReelImpacts: number[], newReelImpacts: number[], k: number): number {
  return 0;
}

export = getTotalImpact;
