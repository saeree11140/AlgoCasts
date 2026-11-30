// --- Directions (Markdown)
// Alex จะซื้อสินค้าทุกชิ้นใน `prices` และมีคูปอง `vouchersCount` ใบ หายอดจ่ายรวมที่ต่ำที่สุดเมื่อใช้คูปองได้ไม่เกินจำนวนที่มี
//
// ### กติกา
//
// - คูปอง 1 ใบลดราคาปัจจุบันของสินค้าชิ้นเดียวเหลือครึ่งหนึ่งแล้วปัดเศษลง
// - ใช้หลายใบกับชิ้นเดียวกันได้ ถ้าราคาเดิมคือ `p` และใช้ `k` ใบ ราคาที่เหลือคือ `floor(p / 2^k)`
//
// ### ตัวอย่าง
//
// ```ts
// getMinimumTotalCost(3, [8, 2, 13]);
// // 9
// ```
//
// ใช้ 2 ใบกับชิ้นราคา `13` เหลือ `3` และ 1 ใบกับชิ้นราคา `8` เหลือ `4` ส่วนชิ้นราคา `2` จ่ายเต็ม รวมเป็น `3 + 4 + 2 = 9`
//
// [TikTok Shopping Spree จาก TikTok OA (FastPrep)](https://www.fastprep.io/problems/tiktok-get-minimum-total-cost)

function getMinimumTotalCost(vouchersCount: number, prices: number[]): number {
  return 0;
}

export = getMinimumTotalCost;
