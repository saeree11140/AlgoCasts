// --- Directions (Markdown)
// ราคาในวันที่ `i` คือ `prices[i]` และแผนในวันนั้นคือ `strategy[i]` โดย `-1` คือซื้อ `0` คืออยู่เฉย ๆ และ `1` คือขาย
//
// ### กติกา
//
// เปลี่ยนแผนได้ไม่เกินหนึ่งครั้ง ถ้าจะเปลี่ยน ให้เลือกช่วงติดกันยาว `k` วันพอดี ตั้งครึ่งแรกเป็น `0` และครึ่งหลังเป็น `1`
//
// คืนกำไรสูงสุดจากผลรวม `prices[i] × strategy[i]` ทุกวัน คิดกำไรโดยไม่จำกัดเงินทุนหรือจำนวนหุ้นที่ถือไว้ ตามกติกา LeetCode 3652 เลือกใช้แผนเดิมได้
//
// ### ข้อจำกัด
//
// - `prices` และ `strategy` ยาวเท่ากันตั้งแต่ 2 ถึง 10^5 วัน
// - ราคาอยู่ระหว่าง 1 ถึง 10^5 และ `k` เป็นจำนวนคู่ ตั้งแต่ 2 ถึงความยาวอาร์เรย์
//
// ### ตัวอย่าง
//
// ```ts
// maxProfit([4, 2, 8], [-1, 0, 1], 2)
// // ผลลัพธ์ 10 เมื่อแก้แผนสองวันแรก
//
// maxProfit([5, 4, 3], [1, 1, 0], 2)
// // ผลลัพธ์ 9 เมื่อคงแผนเดิม
//
// maxProfit([2, 3, 4, 5], [1, 0, 0, -1], 2)
// // ผลลัพธ์ 7
// ```
//
// [โจทย์ LeetCode 3652](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-using-strategy/) · [รายงานโจทย์ลักษณะเดียวกันใน TikTok OA](https://leetcode.com/discuss/post/6056850/)

// A change replaces the old window profit with the sum of prices in its
// second half. Slide both sums and retain the best gain, including zero.
function maxProfit(prices: number[], strategy: number[], k: number): number {
  const half = k / 2;
  let original = 0;
  let windowProfit = 0;
  let sellProfit = 0;

  for (let index = 0; index < prices.length; index++) {
    const contribution = prices[index] * strategy[index];
    original += contribution;
    if (index < k) {
      windowProfit += contribution;
      if (index >= half) sellProfit += prices[index];
    }
  }

  let bestGain = Math.max(0, sellProfit - windowProfit);
  for (let right = k; right < prices.length; right++) {
    const leaving = right - k;
    windowProfit += prices[right] * strategy[right] - prices[leaving] * strategy[leaving];
    sellProfit += prices[right] - prices[right - half];
    bestGain = Math.max(bestGain, sellProfit - windowProfit);
  }

  return original + bestGain;
}

export = maxProfit;
