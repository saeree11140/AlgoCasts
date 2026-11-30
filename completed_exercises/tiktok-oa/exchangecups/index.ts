// --- Directions (Markdown)
// แก้ววางเรียงตามหมายเลขใน `labels` คืนจำนวนครั้งที่ต้องสลับอย่างน้อยเพื่อให้แก้วเรียงเป็น `[1, 2, ..., n]`
//
// ### กติกา
//
// - สลับแก้วสองตำแหน่งใดก็ได้ในหนึ่งครั้ง
// - ถ้าแก้วเรียงอยู่แล้ว ให้คืน `0`
// - เก็บลำดับในอาร์เรย์ `labels` ที่รับเข้ามาไว้เหมือนเดิม
//
// ### ข้อจำกัด
//
// มีแก้ว `n` ใบ โดย `1 ≤ n < 10,000` และหมายเลข `1` ถึง `n` ปรากฏอย่างละหนึ่งครั้ง
//
// ### ตัวอย่าง
//
// กรณีแรกใช้สองครั้งเพื่อจัดแก้วสามใบแรก แล้วสลับแก้วสองใบสุดท้ายอีกครั้ง
//
// ```ts
// exchangeCups([3, 1, 2, 5, 4]); // 3
// exchangeCups([2, 1, 3, 5, 4]); // 2
// ```
//
// [FastPrep · Exchange Cups](https://www.fastprep.io/problems/tiktok-exchange-cups) (FastPrep ยังไม่ยืนยันว่าเป็นโจทย์จาก TikTok)

// A permutation cycle of length k can be fixed in k - 1 swaps, and a
// single swap can increase the total cycle count by at most one.
function exchangeCups(labels: number[]): number {
  const visited = new Uint8Array(labels.length);
  let cycles = 0;

  for (let start = 0; start < labels.length; start++) {
    if (visited[start] !== 0) continue;
    cycles++;

    let position = start;
    while (visited[position] === 0) {
      visited[position] = 1;
      position = labels[position] - 1;
    }
  }

  return labels.length - cycles;
}

export = exchangeCups;
