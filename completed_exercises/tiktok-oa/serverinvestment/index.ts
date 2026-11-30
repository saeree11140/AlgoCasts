// --- Directions (Markdown)
// สำหรับเครือข่ายที่ `i` มีเซิร์ฟเวอร์ `numServers[i]` เครื่องและงบ `money[i]` ขายเครื่องเพื่อเพิ่มงบ แล้วใช้เงินอัปเกรดเครื่องที่เหลือ
//
// ### กติกา
//
// - ขายได้ตั้งแต่ 0 เครื่องจนถึงจำนวนที่มี เครื่องที่ขายแต่ละเครื่องเพิ่มเงิน `sell[i]` ให้เครือข่ายนั้น
// - การอัปเกรดแต่ละเครื่องมีค่าใช้จ่าย `upgrade[i]`
//
// คืนอาร์เรย์จำนวนเครื่องที่อัปเกรดได้มากที่สุดของแต่ละเครือข่าย ตามลำดับเดิม
//
// ### ข้อจำกัด
//
// - อาร์เรย์ทั้งสี่ยาวเท่ากันและมีอย่างน้อยหนึ่งรายการ
// - จำนวนเครื่อง งบ และราคาขายเป็นจำนวนเต็มตั้งแต่ 0 ถึง `Number.MAX_SAFE_INTEGER`
// - ค่าอัปเกรดต่อเครื่องเป็นจำนวนเต็มบวกไม่เกิน `Number.MAX_SAFE_INTEGER`
//
// ### ตัวอย่าง
//
// ```ts
// maximizeUpgradedServers([4, 3], [8, 9], [4, 5], [4, 2])
// // ผลลัพธ์ [3, 2]
// ```
//
// ขายเครือข่ายละหนึ่งเครื่อง งบเพิ่มเป็น `12` และ `11` จึงอัปเกรดเครื่องที่เหลือได้ทั้งหมด
//
// [โจทย์ต้นฉบับบน FastPrep](https://www.fastprep.io/problems/tiktok-maximize-upgraded-servers)

// To upgrade x servers, selling all other servers gives the largest budget.
// Rearranging x * upgrade <= money + (servers - x) * sell gives a direct bound.
function maximizeUpgradedServers(numServers: number[], money: number[], upgrade: number[], sell: number[]): number[] {
  return numServers.map((servers, i) => {
    const salePrice = BigInt(sell[i]);
    const totalFunds = BigInt(money[i]) + BigInt(servers) * salePrice;
    const upgradeLimit = totalFunds / (BigInt(upgrade[i]) + salePrice);
    return Math.min(servers, Number(upgradeLimit));
  });
}

export = maximizeUpgradedServers;
