// --- Directions
// Alex จะซื้อสินค้าหลายชิ้นตามราคาใน prices และมีคูปองส่วนลด vouchersCount ใบ
// คูปอง 1 ใบทำให้ราคาสินค้าชิ้นนั้นลดลงครึ่งหนึ่ง (ปัดเศษลง)
// ใช้หลายใบกับสินค้าชิ้นเดียวกันได้ ราคาจะลดลงครึ่งหนึ่งซ้ำ ๆ: floor(p / 2^k)
// เมื่อ p คือราคาเดิม และ k คือจำนวนคูปองที่ใช้กับสินค้าชิ้นนั้น
// คืนราคารวมที่น้อยที่สุดหลังใช้คูปองไม่เกิน vouchersCount ใบ
// ที่มาโจทย์: FastPrep — TikTok OA "TikTok Shopping Spree"
// https://www.fastprep.io/problems/tiktok-get-minimum-total-cost
// --- Examples
//   getMinimumTotalCost(3, [8, 2, 13]) --> 9
//   (13 ใช้ 2 ใบ → 3, 8 ใช้ 1 ใบ → 4, 2 ไม่ใช้ → 2 รวม 3 + 4 + 2 = 9)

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
