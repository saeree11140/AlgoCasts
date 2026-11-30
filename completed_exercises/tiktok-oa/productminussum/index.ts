// --- Directions (Markdown)
// รับจำนวนเต็มบวก `n` นำผลคูณของเลขโดดทุกหลักมาลบด้วยผลบวกของเลขโดดชุดเดียวกัน แล้วคืนผลต่าง (`product - sum`)
//
// ### ตัวอย่าง
//
// ```ts
// subtractProductAndSum(123456);
// // 699
// ```
//
// ผลคูณ `1 * 2 * 3 * 4 * 5 * 6` เท่ากับ `720` ส่วนผลบวก `1 + 2 + 3 + 4 + 5 + 6` เท่ากับ `21` จึงได้ `720 - 21 = 699`
//
// ```ts
// subtractProductAndSum(1010);
// // -2
// ```
//
// เลข `0` ทำให้ผลคูณเป็น `0` เมื่อหักผลบวก `2` จะได้ `-2`
//
// [Product Minus Sum of Digits จาก TikTok OA (FastPrep)](https://www.fastprep.io/problems/tiktok-product-minus-sum-of-digits)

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
