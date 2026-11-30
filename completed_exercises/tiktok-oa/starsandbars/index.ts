// --- Directions (Markdown)
// ให้สตริง `s` ที่มีเฉพาะดาว `*` และแท่ง `|` พร้อมช่วงที่ระบุใน `startIndex` และ `endIndex`
//
// ในแต่ละช่วง ให้นับเฉพาะดาวที่มีแท่งอยู่ทั้งซ้ายและขวาภายในช่วงเดียวกัน ถ้ามีแท่งน้อยกว่าสองแท่ง ผลของช่วงนั้นเป็น `0`
//
// คืนจำนวนดาวของแต่ละช่วงตามลำดับที่ถาม
//
// ### ข้อจำกัด
//
// - ความยาวของ `s` และจำนวนคำสั่งอยู่ระหว่าง 1 ถึง 100,000 โดย `startIndex` กับ `endIndex` ยาวเท่ากัน
// - ดัชนีเริ่มจาก 1 รวมปลายทั้งสอง และทุกช่วงอยู่ในขอบเขตของ `s`
//
// ### ตัวอย่าง
//
// ```ts
// starsAndBars("|**|*|*", [1, 1], [5, 6])
// // ผลลัพธ์ [2, 3]
//
// starsAndBars("|*|*|", [1], [3])
// // ผลลัพธ์ [1]
// ```
//
// ในตัวอย่างแรก เมื่อขยายช่วงถึงแท่งตำแหน่งที่ 6 ดาวตำแหน่งที่ 5 จึงถูกนับเพิ่ม
//
// [โจทย์ต้นฉบับบน FastPrep](https://www.fastprep.io/problems/tiktok-stars-and-bars)

// Find the first and last bars of each query in constant time. Their prefix
// star counts differ by exactly the number of enclosed stars.
function starsAndBars(s: string, startIndex: number[], endIndex: number[]): number[] {
  const starsThrough = new Int32Array(s.length);
  const barThrough = new Int32Array(s.length);
  const barFrom = new Int32Array(s.length);

  let stars = 0;
  let bar = -1;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '|') bar = i;
    else stars++;
    starsThrough[i] = stars;
    barThrough[i] = bar;
  }
  bar = s.length;
  for (let i = s.length - 1; i >= 0; i--) {
    if (s[i] === '|') bar = i;
    barFrom[i] = bar;
  }

  return startIndex.map((start, i) => {
    const left = barFrom[start - 1];
    const right = barThrough[endIndex[i] - 1];
    return left < right ? starsThrough[right] - starsThrough[left] : 0;
  });
}

export = starsAndBars;
