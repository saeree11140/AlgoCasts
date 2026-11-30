// --- Directions (Markdown)
// เลือกจำนวนเต็มไม่ติดลบ `x` หนึ่งค่า แล้วนำสมาชิกทุกตัวใน `arr` ไป XOR กับ `x` เดียวกัน
//
// หลังแปลงค่า ให้นับคู่ดัชนี `(i, j)` ที่ `i < j` และค่าที่ `i` มากกว่าค่าที่ `j` อย่างเคร่งครัด คู่แบบนี้เรียกว่า inversion
//
// คืนจำนวน inversion ต่ำที่สุดที่ทำได้
//
// ### ข้อจำกัด
//
// - `arr` ยาวตั้งแต่ 1 ถึง 10^5 ตัว แต่ละค่าเป็นจำนวนเต็มตั้งแต่ 0 ถึง 10^9
// - บิตเหนือบิตที่มีใน `arr` ไม่มีผลต่อลำดับของคู่ จึงพิจารณาบิตที่ 0 ถึง 29 ของ `x` ได้
//
// ### ตัวอย่าง
//
// ```ts
// findMinInversions([8, 5, 2])
// // ผลลัพธ์ 0 เลือก x = 12 ได้ [4, 9, 14]
//
// findMinInversions([0, 8, 2, 4])
// // ผลลัพธ์ 1 เลือก x = 8 ได้ [8, 0, 10, 12]
// ```
//
// [โจทย์ต้นฉบับบน FastPrep](https://www.fastprep.io/problems/tiktok-find-min-inversions)

// A pair's highest differing bit decides its order. Stably split by that bit
// and accumulate both orders across groups before choosing each shared XOR bit.
function findMinInversions(arr: number[]): number {
  const bitCount = 30;
  const keep = Array<number>(bitCount).fill(0);
  const flip = Array<number>(bitCount).fill(0);
  const source = Int32Array.from(arr);
  const scratch = new Int32Array(arr.length);

  const split = (from: Int32Array, to: Int32Array, start: number, end: number, bit: number): void => {
    if (bit < 0 || end - start < 2) return;

    const mask = 1 << bit;
    let zeros = 0;
    let ones = 0;
    for (let i = start; i < end; i++) {
      if ((from[i] & mask) === 0) {
        keep[bit] += ones;
        zeros++;
      } else {
        flip[bit] += zeros;
        ones++;
      }
    }
    if (zeros === 0 || ones === 0) {
      split(from, to, start, end, bit - 1);
      return;
    }

    const middle = start + zeros;
    let nextZero = start;
    let nextOne = middle;
    for (let i = start; i < end; i++) {
      if ((from[i] & mask) === 0) to[nextZero++] = from[i];
      else to[nextOne++] = from[i];
    }
    split(to, from, start, middle, bit - 1);
    split(to, from, middle, end, bit - 1);
  };

  split(source, scratch, 0, source.length, bitCount - 1);
  return keep.reduce((total, unflipped, bit) => total + Math.min(unflipped, flip[bit]), 0);
}

export = findMinInversions;
