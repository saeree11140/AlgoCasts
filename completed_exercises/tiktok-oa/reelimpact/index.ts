// --- Directions
// ครีเอเตอร์เริ่มต้นด้วยคลิป m คลิป ค่าความดังของแต่ละคลิปอยู่ใน initialReelImpacts
// คะแนนเริ่มต้น = ค่าที่มากเป็นอันดับที่ k ของ initialReelImpacts
// จากนั้นอีก n วัน ทุกวันที่ i จะเพิ่มคลิปใหม่ที่มีค่า newReelImpacts[i]
// แล้วบวกค่าที่มากเป็นอันดับที่ k ของคลิปทั้งหมด ณ ตอนนั้นเข้าไปในคะแนนรวม
// คืนคะแนนรวมหลังจบวันสุดท้าย
// 1 <= n, m <= 10^5, 1 <= k <= m, 1 <= ค่าความดัง <= 10^9
// ที่มาโจทย์: FastPrep — TikTok OA "TikTok Reel Impact"
// https://www.fastprep.io/problems/tiktok-get-total-impact
// --- Examples
//   getTotalImpact([2, 3], [4, 5, 1], 2) --> 13
//   (เริ่มที่ 2, เพิ่ม 4 → อันดับ 2 คือ 3, เพิ่ม 5 → 4, เพิ่ม 1 → 4 รวม 2 + 3 + 4 + 4 = 13)

// Keep only the k largest values in a min-heap: its top is the k-th largest.
// Every new value is pushed, then the smallest is dropped if the heap grows past k.
function getTotalImpact(initialReelImpacts: number[], newReelImpacts: number[], k: number): number {
  const heap: number[] = [];

  const push = (value: number): void => {
    heap.push(value);
    let i = heap.length - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (heap[parent] <= heap[i]) break;
      [heap[parent], heap[i]] = [heap[i], heap[parent]];
      i = parent;
    }
  };

  const pop = (): void => {
    const last = heap.pop()!;
    if (heap.length === 0) return;
    heap[0] = last;
    let i = 0;
    while (true) {
      const left = i * 2 + 1;
      const right = left + 1;
      let smallest = i;
      if (left < heap.length && heap[left] < heap[smallest]) smallest = left;
      if (right < heap.length && heap[right] < heap[smallest]) smallest = right;
      if (smallest === i) break;
      [heap[smallest], heap[i]] = [heap[i], heap[smallest]];
      i = smallest;
    }
  };

  const add = (value: number): void => {
    push(value);
    if (heap.length > k) pop();
  };

  initialReelImpacts.forEach(add);
  let total = heap[0];
  for (const impact of newReelImpacts) {
    add(impact);
    total += heap[0];
  }

  return total;
}

export = getTotalImpact;
