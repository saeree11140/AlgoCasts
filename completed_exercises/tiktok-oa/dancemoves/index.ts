// --- Directions (Markdown)
// ในสตริง `s` เลข `1` แทนท่าเต้นและ `0` แทนช่วงพัก เลือก `k` ตำแหน่งที่ต่างกัน แล้วพลิกบิตทุกตำแหน่งที่เลือก
//
// คืนจำนวนคู่ `11` ที่ติดกันมากที่สุดหลังพลิกบิต นับคู่ที่ซ้อนกันด้วย เช่น `111` มีสองคู่
//
// ### ข้อจำกัด
//
// - `1 ≤ s.length ≤ 2000` และ `0 ≤ k ≤ s.length`
// - ผลคูณ `s.length × (k + 1)` ไม่เกิน `2 × 10^6`
// - ถ้า `k = 0` ให้นับคู่เดิม ถ้าเลือกครบทุกตำแหน่งให้พลิกทุกบิต
//
// ### ตัวอย่าง
//
// ```ts
// maximizeConsecutiveDanceMoves("01010", 2)
// // ผลลัพธ์ 3
// ```
//
// พลิกบิตตัวแรกและตัวที่สาม จะได้ `11110` ซึ่งมีคู่ `11` อยู่สามคู่
//
// [โจทย์ต้นฉบับบน FastPrep](https://www.fastprep.io/problems/tiktok-maximize-consecutive-dance-moves)

// Keep the best score at each exact flip count for both possible last bits.
// Visit flip counts in descending order so a transition uses only the previous prefix.
function maximizeConsecutiveDanceMoves(s: string, k: number): number {
  const endsWithZero = Array<number>(k + 1).fill(-Infinity);
  const endsWithOne = Array<number>(k + 1).fill(-Infinity);
  endsWithZero[0] = 0;

  for (let i = 0; i < s.length; i++) {
    const flipsToZero = s[i] === '0' ? 0 : 1;
    const flipsToOne = 1 - flipsToZero;
    for (let used = Math.min(k, i + 1); used >= 0; used--) {
      const beforeZero = used - flipsToZero;
      const beforeOne = used - flipsToOne;
      const nextZero = beforeZero >= 0
        ? Math.max(endsWithZero[beforeZero], endsWithOne[beforeZero])
        : -Infinity;
      const nextOne = beforeOne >= 0
        ? Math.max(endsWithZero[beforeOne], endsWithOne[beforeOne] + 1)
        : -Infinity;
      endsWithZero[used] = nextZero;
      endsWithOne[used] = nextOne;
    }
  }
  return Math.max(endsWithZero[k], endsWithOne[k]);
}

export = maximizeConsecutiveDanceMoves;
