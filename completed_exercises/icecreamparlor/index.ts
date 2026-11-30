// --- Directions (Markdown)
// คนสองคนเลือกไอศกรีมคนละรสและต้องใช้เงินที่มีรวมกันให้หมดพอดี ไอศกรีมทั้งสองรสต้องอยู่คนละตำแหน่งในรายการ ราคาเท่ากันได้
//
// ### ข้อมูลเข้า
//
// - `cost[i]` คือราคาไอศกรีมที่ตำแหน่ง `i`
// - `money` คือเงินที่ทั้งสองคนมีรวมกัน
//
// ### ค่าที่คืน
//
// `whatFlavors(cost, money)` คืนหมายเลขของไอศกรีมสองรสที่ราคารวมเท่ากับ `money` ให้นับหมายเลขจาก `1` และเรียงจากน้อยไปมาก โจทย์รับประกันว่ามีคำตอบเดียว
//
// ### ตัวอย่าง
//
// ```ts
// whatFlavors([1, 4, 5, 3, 2], 4) // [1, 4] เพราะราคา 1 + 3
// whatFlavors([2, 2, 4, 3], 4) // [1, 2] เพราะราคา 2 + 2
// ```
//
// อิงรูปแบบโจทย์ HackerRank: Hash Tables: Ice Cream Parlor

function whatFlavors(cost: number[], money: number): number[] {
  // price -> index where that price was first seen
  const seen = new Map<number, number>();

  for (let i = 0; i < cost.length; i++) {
    const partner = money - cost[i];

    if (seen.has(partner)) {
      return [seen.get(partner)! + 1, i + 1];
    }

    if (!seen.has(cost[i])) {
      seen.set(cost[i], i);
    }
  }

  return [];
}

export = whatFlavors;
