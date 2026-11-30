// --- Directions (Markdown)
// ผู้ใช้คนที่ `i` มีหมวดโปรด `favoriteCategories[i]` หมวด ให้วัดความสนใจร่วมของผู้ใช้แต่ละคู่ด้วย ห.ร.ม. (ตัวหารร่วมมาก) ของจำนวนหมวดโปรดทั้งสองคน แล้วคืนค่าที่มากที่สุด
//
// ### กติกา
//
// เลือกผู้ใช้จากคนละตำแหน่ง แม้ทั้งสองคนจะมีจำนวนหมวดโปรดเท่ากัน
//
// ### ข้อจำกัด
//
// - มีผู้ใช้ 2 ถึง 10,000 คน
// - จำนวนหมวดโปรดของแต่ละคนเป็นจำนวนเต็มตั้งแต่ 1 ถึง 10,000
//
// ### ตัวอย่าง
//
// ในตัวอย่างแรก ผู้ใช้ที่มีหมวดโปรด `4` กับ `8` หมวดให้ค่า ห.ร.ม. สูงที่สุด
//
// ```ts
// maxSharedCategories([4, 2, 6, 8]); // 4
// maxSharedCategories([3, 2, 5]); // 1
// maxSharedCategories([4, 8, 2, 16]); // 8
// ```
//
// [FastPrep · Max Shared Categories](https://www.fastprep.io/problems/tiktok-max-shared-categories) (TikTok OA)

// Two users share a divisor when at least two counts are multiples of it.
// Test divisors from largest to smallest using the bounded frequency array.
function maxSharedCategories(favoriteCategories: number[]): number {
  let maxCount = 0;
  for (const count of favoriteCategories) maxCount = Math.max(maxCount, count);

  const frequency = new Uint32Array(maxCount + 1);
  for (const count of favoriteCategories) frequency[count]++;

  for (let divisor = maxCount; divisor > 1; divisor--) {
    let matches = 0;
    for (let multiple = divisor; multiple <= maxCount; multiple += divisor) {
      matches += frequency[multiple];
      if (matches >= 2) return divisor;
    }
  }

  return 1;
}

export = maxSharedCategories;
