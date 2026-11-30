// --- Directions (Markdown)
// ครีเอเตอร์มีคลิปอยู่แล้ว `m` คลิป โดย `initialReelImpacts` เก็บค่าความดังของแต่ละคลิป คะแนนเริ่มต้นคือค่าความดังที่มากเป็นอันดับ `k`
//
// อีก `n` วันถัดมา วันที่ `i` จะมีคลิปใหม่ที่มีค่าความดัง `newReelImpacts[i]` หลังเพิ่มคลิป ให้บวกค่าความดังที่มากเป็นอันดับ `k` ของคลิปทั้งหมดที่มีในวันนั้นเข้ากับคะแนนรวม
//
// คืนคะแนนรวมเมื่อจบวันสุดท้าย
//
// ### ข้อจำกัด
//
// - `m` และ `n` อยู่ระหว่าง 1 ถึง `10^5`
// - `k` อยู่ระหว่าง 1 ถึง `m`
// - ค่าความดังอยู่ระหว่าง 1 ถึง `10^9`
//
// ### ตัวอย่าง
//
// ```ts
// getTotalImpact([2, 3], [4, 5, 1], 2) // 13
// ```
//
// คะแนนเริ่มที่ `2` เมื่อเพิ่มคลิปที่มีค่าความดัง `4`, `5` และ `1` ตามลำดับ ค่าความดังอันดับสองในแต่ละวันคือ `3`, `4` และ `4` จึงได้คะแนนรวม `2 + 3 + 4 + 4 = 13`
//
// [TikTok Reel Impact บน FastPrep](https://www.fastprep.io/problems/tiktok-get-total-impact)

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
