// --- Directions (Markdown)
// อาร์เรย์ `cardTypes` เก็บจำนวนการ์ดแต่ละชนิด คืนจำนวนการ์ดที่ต้องเพิ่มอย่างน้อยเพื่อแบ่งลงแพ็กให้เหมือนกันทุกแพ็ก
//
// ### กติกา
//
// - เพิ่มการ์ดชนิดใดก็ได้ และต้องนำการ์ดทุกใบลงแพ็ก
// - เลือกจำนวนแพ็กได้เองตั้งแต่ 2 แพ็กขึ้นไป
// - การ์ดแต่ละชนิดต้องมีจำนวนเท่ากันในทุกแพ็ก
//
// ### ข้อจำกัด
//
// มีการ์ด 1 ถึง 100,000 ชนิด ชนิดละ 1 ถึง 500 ใบ
//
// ### ตัวอย่าง
//
// ในตัวอย่างแรก มีการ์ดอยู่ 4 ชนิดที่จำนวนเป็นเลขคี่ เพิ่มชนิดละ 1 ใบแล้วแบ่งลง 2 แพ็กได้พอดี
//
// ```ts
// cardPackets([4, 7, 5, 11, 15]); // 4
// cardPackets([3, 8, 7, 6, 4]); // 2
// cardPackets([3, 9, 7, 6, 5, 2]); // 4
// ```
//
// [FastPrep · Optimizing TikTok Collectible Packs](https://www.fastprep.io/problems/tiktok-card-packets) (TikTok OA)

// Group equal inventories and round each count up to a multiple of the pack count.
// Pack counts above the maximum inventory cost more than using that maximum.
function cardPackets(cardTypes: number[]): number {
  let maxCount = 2;
  const frequency = new Map<number, number>();
  for (const count of cardTypes) {
    maxCount = Math.max(maxCount, count);
    frequency.set(count, (frequency.get(count) ?? 0) + 1);
  }

  let best = Infinity;
  for (let packs = 2; packs <= maxCount && best !== 0; packs++) {
    let additions = 0;
    for (const [count, types] of frequency) {
      additions += (Math.ceil(count / packs) * packs - count) * types;
      if (additions >= best) break;
    }
    best = Math.min(best, additions);
  }

  return best;
}

export = cardPackets;
