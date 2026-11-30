// --- Directions (Markdown)
// ให้ `arr` เป็นอาร์เรย์จำนวนเต็มไม่ติดลบ ในแต่ละครั้ง เลือกตำแหน่งใดก็ได้ในอาร์เรย์ปัจจุบัน หา XOR ของสมาชิกตั้งแต่ตำแหน่งนั้นถึงท้าย แล้วนำค่าที่ได้ไปต่อท้าย
//
// ทำซ้ำได้ตั้งแต่ 0 ครั้งขึ้นไป คืนค่ามากที่สุดที่อาจอยู่ในอาร์เรย์ โดยนับสมาชิกเดิมด้วย
//
// ### ข้อจำกัด
//
// `1 ≤ arr.length ≤ 100,000` และ `0 ≤ arr[i] < 2^30`
//
// ### ตัวอย่าง
//
// ```ts
// maximumValue([8, 2, 4, 12, 1])
// // ผลลัพธ์ 14
//
// maximumValue([1, 2, 3])
// // ผลลัพธ์ 3
// ```
//
// ในตัวอย่างแรก XOR ทั้งอาร์เรย์ได้ `3` แล้วต่อท้าย จากนั้น XOR ช่วง `[12, 1, 3]` จะได้ `14`
//
// [โจทย์ต้นฉบับบน FastPrep](https://www.fastprep.io/problems/tiktok-maximum-value)

// Appending a suffix XOR makes the new total XOR an existing prefix XOR.
// Any two original prefix XORs can therefore produce their XOR as an appended
// value. Choose its bits from high to low by testing for matching prefixes.
function maximumValue(arr: number[]): number {
  const prefixes = [0];
  let runningXor = 0;
  for (const value of arr) {
    runningXor ^= value;
    prefixes.push(runningXor);
  }

  let best = 0;
  for (let bit = 29; bit >= 0; bit--) {
    const candidate = (best << 1) | 1;
    const seen = new Set<number>();
    let chosenBit = 0;
    for (const prefix of prefixes) {
      const highBits = prefix >>> bit;
      if (seen.has(highBits ^ candidate)) {
        chosenBit = 1;
        break;
      }
      seen.add(highBits);
    }
    best = (best << 1) | chosenBit;
  }
  return best;
}

export = maximumValue;
