// --- Directions (Markdown)
// มีโมเดล `n` ตัว ตัวที่ `i` มีราคา `cost[i]` และมีรหัสฟีเจอร์สองตัวอักษรใน `featureAvailability[i]`
//
// คืนอาร์เรย์ยาว `n` โดยค่าที่ตำแหน่ง `k - 1` คือราคารวมต่ำที่สุดของชุดที่มีโมเดลรองรับ A อย่างน้อย `k` ตัว และรองรับ B อย่างน้อย `k` ตัว ชุดแบบนี้เรียกว่า k-capable ถ้าจัดชุดไม่ได้ ให้ใส่ `-1`
//
// ### กติกา
//
// - `"00"` ไม่รองรับทั้ง A และ B
// - `"01"` รองรับเฉพาะ A
// - `"10"` รองรับเฉพาะ B
// - `"11"` รองรับทั้ง A และ B จึงนับเพิ่มหนึ่งตัวให้ทั้งสองฟีเจอร์
// - เลือกโมเดลแต่ละตัวได้ครั้งเดียวต่อชุด และคิดใหม่สำหรับแต่ละค่า `k`
//
// ### ข้อจำกัด
//
// - `1 <= n <= 10^5`
// - `1 <= cost[i] <= 10^9`
//
// ### ตัวอย่าง
//
// ```ts
// minimumModelCosts(
//   [3, 5, 2, 7, 6],
//   ["10", "11", "01", "00", "11"],
// );
// // [5, 10, 16, -1, -1]
//
// minimumModelCosts([4, 2, 3], ["11", "01", "10"]);
// // [4, 9, -1]
// ```
//
// ในตัวอย่างแรก เมื่อ `k = 1` เลือกโมเดล `"11"` ราคา `5` ตัวเดียว เมื่อ `k = 2` เลือกชุดราคา `3 + 5 + 2 = 10` และเมื่อ `k = 3` เพิ่มโมเดล `"11"` ราคา `6` ยอดรวมเป็น `16`
//
// [Minimum Cost of Every K-Capable Model Set จาก TikTok OA (FastPrep)](https://www.fastprep.io/problems/tiktok-minimum-cost-k-capable-models)

// Raising k by one needs either one more "11" model or one more ("01", "10") pair.
// Both kinds of step get pricier as we go (costs are sorted), so taking the k
// cheapest steps from the two sorted lists gives the optimum for every k.
function minimumModelCosts(cost: number[], featureAvailability: string[]): number[] {
  const both: number[] = [];
  const onlyA: number[] = [];
  const onlyB: number[] = [];
  featureAvailability.forEach((features, i) => {
    if (features === '11') both.push(cost[i]);
    else if (features === '01') onlyA.push(cost[i]);
    else if (features === '10') onlyB.push(cost[i]);
  });
  const ascending = (a: number, b: number) => a - b;
  both.sort(ascending);
  onlyA.sort(ascending);
  onlyB.sort(ascending);

  const pairs: number[] = [];
  for (let i = 0; i < Math.min(onlyA.length, onlyB.length); i++) pairs.push(onlyA[i] + onlyB[i]);

  const result = new Array<number>(cost.length).fill(-1);
  let total = 0;
  let i = 0;
  let j = 0;
  for (let k = 0; k < cost.length && (i < both.length || j < pairs.length); k++) {
    if (j >= pairs.length || (i < both.length && both[i] <= pairs[j])) total += both[i++];
    else total += pairs[j++];
    result[k] = total;
  }

  return result;
}

export = minimumModelCosts;
