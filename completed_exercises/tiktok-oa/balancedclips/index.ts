// --- Directions (Markdown)
// สร้างสตริงยาว `clipLength` จากตัวอักษรอังกฤษพิมพ์เล็ก `a` ถึง `z` โดยอักษรทุกคู่ที่ติดกันต้องห่างกันไม่เกิน `diff` ขั้นตามลำดับตัวอักษร
//
// นับระยะห่างได้ทั้งสองทิศ เช่น `a` กับ `d` ห่างกัน 3 ขั้น อักษรเหมือนกันห่างกัน 0 ขั้น และลำดับนี้ไม่วนรอบ
//
// คืนจำนวนสตริงที่สร้างได้ โดยเอาเศษจากการหารด้วย `10^9 + 7`
//
// ### ข้อจำกัด
//
// - `2 <= clipLength <= 10^5`
// - `1 <= diff <= 25`
//
// ### ตัวอย่าง
//
// ```ts
// countBalancedClips(2, 3) // 170
// countBalancedClips(2, 1) // 76
// countBalancedClips(3, 1) // 224
// ```
//
// เมื่อ `diff` เป็น `3` สตริง `'ad'`, `'zx'` และ `'yy'` ผ่านเงื่อนไข
//
// [TikTok Balanced Clips บน FastPrep](https://www.fastprep.io/problems/tiktok-count-balanced-clips)

// Count strings by their last letter. Prefix sums let each new ending letter
// collect the previous counts within distance diff in constant time.
function countBalancedClips(clipLength: number, diff: number): number {
  const alphabetSize = 26;
  const mod = 1000000007;
  let counts = new Array<number>(alphabetSize).fill(1);
  let nextCounts = new Array<number>(alphabetSize).fill(0);
  const prefix = new Array<number>(alphabetSize + 1).fill(0);

  for (let length = 2; length <= clipLength; length++) {
    for (let letter = 0; letter < alphabetSize; letter++) {
      prefix[letter + 1] = prefix[letter] + counts[letter];
    }

    for (let letter = 0; letter < alphabetSize; letter++) {
      const start = Math.max(0, letter - diff);
      const end = Math.min(alphabetSize, letter + diff + 1);
      nextCounts[letter] = (prefix[end] - prefix[start]) % mod;
    }

    const previousCounts = counts;
    counts = nextCounts;
    nextCounts = previousCounts;
  }

  return counts.reduce((total, count) => total + count, 0) % mod;
}

export = countBalancedClips;
