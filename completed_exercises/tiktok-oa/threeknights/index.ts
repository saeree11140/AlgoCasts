// --- Directions (Markdown)
// วางม้าหมากรุกสามตัวลงในกระดาน `n` แถว `m` คอลัมน์ ให้แต่ละตัวอยู่คนละช่องและไม่มีคู่ที่โจมตีกัน
//
// ม้าสองตัวโจมตีกันเมื่อผลต่างแถวและคอลัมน์แบบค่าสัมบูรณ์เป็น `(1, 2)` หรือ `(2, 1)`
//
// คืนจำนวนวิธีเลือกสามช่องเป็น `bigint` ม้าทั้งสามตัวถือว่าเหมือนกัน วิธีที่เลือกช่องชุดเดียวกันจึงนับครั้งเดียว
//
// ### ข้อจำกัด
//
// - `n` และ `m` เป็นจำนวนเต็มบวก และ `n × m ≤ 10^6`
// - กระดานที่มีน้อยกว่าสามช่องให้คืน `0n`
// - คำตอบอาจเกิน `Number.MAX_SAFE_INTEGER` จึงใช้ `bigint`
//
// ### ตัวอย่าง
//
// ```ts
// countPlacements(2, 3)
// // ผลลัพธ์ 12n
// ```
//
// เลือกสามช่องได้ 20 แบบ มี 8 แบบที่ม้าสองตัวโจมตีกัน
//
// [โจทย์ต้นฉบับบน FastPrep](https://www.fastprep.io/problems/tiktok-find-the-number-of-possible-placements-for-the-three-knights)

// Subtract triples for each attacking pair, then add back those with two pairs.
// Three pairwise attacks are impossible because every move changes square color.
function countPlacements(n: number, m: number): bigint {
  const cells = BigInt(n * m);
  const moves = [
    [1, 2], [1, -2], [-1, 2], [-1, -2],
    [2, 1], [2, -1], [-2, 1], [-2, -1],
  ];
  const attackingPairs = 2 * ((n - 1) * Math.max(0, m - 2) + Math.max(0, n - 2) * (m - 1));

  let overlappingPairs = 0;
  for (let i = 0; i < moves.length; i++) {
    const [rowA, colA] = moves[i];
    for (let j = i + 1; j < moves.length; j++) {
      const [rowB, colB] = moves[j];
      // The shared starting cell and both destinations must fit in the board.
      const rowSpan = Math.max(0, rowA, rowB) - Math.min(0, rowA, rowB);
      const colSpan = Math.max(0, colA, colB) - Math.min(0, colA, colB);
      overlappingPairs += Math.max(0, n - rowSpan) * Math.max(0, m - colSpan);
    }
  }

  const allTriples = cells * (cells - 1n) * (cells - 2n) / 6n;
  return allTriples - BigInt(attackingPairs) * (cells - 2n) + BigInt(overlappingPairs);
}

export = countPlacements;
