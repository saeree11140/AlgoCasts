// --- Directions (Markdown)
// มีเงิน `budget` และรายการราคาสินค้า `cost` เริ่มดูราคาจากสินค้าตัวแรก
//
// ### กติกา
//
// ถ้างบที่เหลือพอจ่าย ให้ซื้อหนึ่งชิ้นแล้วหักราคาออกจากงบ ถ้างบไม่พอ ให้ข้ามชิ้นนั้น ทั้งสองกรณีต้องไปต่อที่สินค้าตัวถัดไป
//
// เมื่อถึงท้ายรายการให้กลับไปเริ่มที่ตัวแรก ซื้อชิ้นเดิมซ้ำได้ หยุดเมื่อเงินเหลือน้อยกว่าราคาทุกชิ้น แล้วคืนจำนวนชิ้นที่ซื้อ
//
// ### ข้อจำกัด
//
// - `1 ≤ cost.length ≤ 200,000` และ `1 ≤ cost[i] ≤ 10^9`
// - `1 ≤ budget ≤ 100,000`
//
// ### ตัวอย่าง
//
// ```ts
// countPurchases([5, 8, 3], 12)
// // ผลลัพธ์ 3
// ```
//
// ซื้อของราคา `5`, `3` และ `3` ตามลำดับ เหลือเงิน `1`
//
// [โจทย์ต้นฉบับบน FastPrep](https://www.fastprep.io/problems/tiktok-count-purchases)

// Items skipped on this lap stay unaffordable. The purchased items repeat
// in the same order for every full lap that fits the remaining budget.
function countPurchases(cost: number[], budget: number): number {
  let purchases = 0;
  while (budget > 0) {
    let spent = 0;
    let bought = 0;
    for (const price of cost) {
      if (spent + price <= budget) {
        spent += price;
        bought++;
      }
    }
    if (spent === 0) break;

    purchases += Math.floor(budget / spent) * bought;
    budget %= spent;
  }
  return purchases;
}

export = countPurchases;
