// --- Directions (Markdown)
// Alex จะซื้อสินค้าทุกชิ้นใน `prices` และมีคูปอง `vouchersCount` ใบ หายอดจ่ายรวมที่ต่ำที่สุดเมื่อใช้คูปองได้ไม่เกินจำนวนที่มี
//
// ### กติกา
//
// - คูปอง 1 ใบลดราคาปัจจุบันของสินค้าชิ้นเดียวเหลือครึ่งหนึ่งแล้วปัดเศษลง
// - ใช้หลายใบกับชิ้นเดียวกันได้ ถ้าราคาเดิมคือ `p` และใช้ `k` ใบ ราคาที่เหลือคือ `floor(p / 2^k)`
//
// ### ตัวอย่าง
//
// ```ts
// getMinimumTotalCost(3, [8, 2, 13]);
// // 9
// ```
//
// ใช้ 2 ใบกับชิ้นราคา `13` เหลือ `3` และ 1 ใบกับชิ้นราคา `8` เหลือ `4` ส่วนชิ้นราคา `2` จ่ายเต็ม รวมเป็น `3 + 4 + 2 = 9`
//
// [TikTok Shopping Spree จาก TikTok OA (FastPrep)](https://www.fastprep.io/problems/tiktok-get-minimum-total-cost)

// Greedy: halving the current most expensive item always saves the most,
// and an item's later savings never exceed its earlier ones, so a max-heap is optimal.
function getMinimumTotalCost(vouchersCount: number, prices: number[]): number {
  const heap: number[] = [];

  const push = (value: number): void => {
    heap.push(value);
    let i = heap.length - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (heap[parent] >= heap[i]) break;
      [heap[parent], heap[i]] = [heap[i], heap[parent]];
      i = parent;
    }
  };

  const pop = (): number => {
    const top = heap[0];
    const last = heap.pop()!;
    if (heap.length > 0) {
      heap[0] = last;
      let i = 0;
      while (true) {
        const left = i * 2 + 1;
        const right = left + 1;
        let largest = i;
        if (left < heap.length && heap[left] > heap[largest]) largest = left;
        if (right < heap.length && heap[right] > heap[largest]) largest = right;
        if (largest === i) break;
        [heap[largest], heap[i]] = [heap[i], heap[largest]];
        i = largest;
      }
    }
    return top;
  };

  for (const price of prices) push(price);

  for (let used = 0; used < vouchersCount && heap.length > 0 && heap[0] > 0; used++) {
    push(Math.floor(pop() / 2));
  }

  return heap.reduce((sum, price) => sum + price, 0);
}

export = getMinimumTotalCost;
