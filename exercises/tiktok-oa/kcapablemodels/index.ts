// --- Directions
// มี model n ตัว model i มีราคา cost[i] (เป็นบวก) และ featureAvailability[i] เป็น string 2 ตัว
//   "00" ไม่รองรับ feature ไหนเลย, "01" รองรับแค่ A, "10" รองรับแค่ B, "11" รองรับทั้ง A และ B
// ชุด model จะ "k-capable" เมื่อมี model ที่รองรับ A อย่างน้อย k ตัว และรองรับ B อย่างน้อย k ตัว
// (เลือก model แต่ละตัวได้ครั้งเดียว และ "11" นับให้ทั้ง A และ B)
// คืน array ยาว n โดยตำแหน่ง k - 1 คือราคารวมที่น้อยที่สุดของชุดที่ k-capable หรือ -1 ถ้าเป็นไปไม่ได้
// แต่ละ k คิดแยกกัน ไม่ได้ใช้ model ร่วมกันข้าม k
// 1 <= n <= 10^5, 1 <= cost[i] <= 10^9
// ที่มาโจทย์: FastPrep — TikTok OA "Minimum Cost of Every K-Capable Model Set"
// https://www.fastprep.io/problems/tiktok-minimum-cost-k-capable-models
// --- Examples
//   minimumModelCosts([3, 5, 2, 7, 6], ["10", "11", "01", "00", "11"]) --> [5, 10, 16, -1, -1]
//   (k = 1 ใช้ model "11" ราคา 5, k = 2 ใช้ 3 + 5 + 2 = 10, k = 3 เพิ่ม "11" ราคา 6 → 16)
//   minimumModelCosts([4, 2, 3], ["11", "01", "10"]) --> [4, 9, -1]

function minimumModelCosts(cost: number[], featureAvailability: string[]): number[] {
  return [];
}

export = minimumModelCosts;
