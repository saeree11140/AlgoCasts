// --- Directions
// Alex จะซื้อสินค้าหลายชิ้นตามราคาใน prices และมีคูปองส่วนลด vouchersCount ใบ
// คูปอง 1 ใบทำให้ราคาสินค้าชิ้นนั้นลดลงครึ่งหนึ่ง (ปัดเศษลง)
// ใช้หลายใบกับสินค้าชิ้นเดียวกันได้ ราคาจะลดลงครึ่งหนึ่งซ้ำ ๆ: floor(p / 2^k)
// เมื่อ p คือราคาเดิม และ k คือจำนวนคูปองที่ใช้กับสินค้าชิ้นนั้น
// คืนราคารวมที่น้อยที่สุดหลังใช้คูปองไม่เกิน vouchersCount ใบ
// ที่มาโจทย์: FastPrep — TikTok OA "TikTok Shopping Spree"
// https://www.fastprep.io/problems/tiktok-get-minimum-total-cost
// --- Examples
//   getMinimumTotalCost(3, [8, 2, 13]) --> 9
//   (13 ใช้ 2 ใบ → 3, 8 ใช้ 1 ใบ → 4, 2 ไม่ใช้ → 2 รวม 3 + 4 + 2 = 9)

function getMinimumTotalCost(vouchersCount: number, prices: number[]): number {
  return 0;
}

export = getMinimumTotalCost;
