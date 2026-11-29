// --- Directions
// กำหนดจำนวนเต็มบวก n
// คืนค่า "ผลคูณของทุกหลัก" ลบด้วย "ผลบวกของทุกหลัก" (product - sum ห้ามสลับลำดับ)
// ที่มาโจทย์: FastPrep — TikTok OA "Product Minus Sum of Digits"
// https://www.fastprep.io/problems/tiktok-product-minus-sum-of-digits
// --- Examples
//   subtractProductAndSum(123456) --> 699
//   (1 * 2 * 3 * 4 * 5 * 6 = 720, 1 + 2 + 3 + 4 + 5 + 6 = 21 → 720 - 21 = 699)
//   subtractProductAndSum(1010) --> -2
//   (ผลคูณ = 0, ผลบวก = 2 → 0 - 2 = -2)

// Peel off the last digit with % 10 and drop it with Math.floor(n / 10).
function subtractProductAndSum(n: number): number {
  let product = 1;
  let sum = 0;

  do {
    const digit = n % 10;
    product *= digit;
    sum += digit;
    n = Math.floor(n / 10);
  } while (n > 0);

  return product - sum;
}

export = subtractProductAndSum;
