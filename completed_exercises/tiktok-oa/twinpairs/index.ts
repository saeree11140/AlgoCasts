// --- Directions (Markdown)
// นับจำนวนคู่ `(i, j)` ที่ `0 <= i < j < n` และ `words[i]` กับ `words[j]` เป็นคำแฝด (twin-strings) โดย `n` คือจำนวนคำใน `words`
//
// คำแฝดใช้ตัวอักษรชุดเดียวกัน ลำดับและจำนวนครั้งที่ตัวอักษรปรากฏไม่มีผล เช่น `"viral"` กับ `"rival"` ใช้ `v`, `i`, `r`, `a` และ `l` เหมือนกัน ส่วน `"trendy"` ใช้ตัวอักษรคนละชุดกับ `"viral"`
//
// ### ข้อจำกัด
//
// - มีคำตั้งแต่ 1 ถึง `10^5` คำ แต่ละคำใช้เฉพาะตัวอักษรอังกฤษพิมพ์เล็ก `a` ถึง `z`
// - ความยาวรวมทุกคำไม่เกิน `10^6` ตัวอักษร
//
// ### ตัวอย่าง
//
// ```ts
// countTwinPairs(["abca", "abaa", "baab", "cba"]) // 2
// countTwinPairs([
//   "apple", "apel", "silent", "listen", "papel",
// ]) // 4
// ```
//
// ตัวอย่างแรกได้คู่ `"abca"` กับ `"cba"` และ `"abaa"` กับ `"baab"`
//
// [TikTok Twin Pairs บน FastPrep](https://www.fastprep.io/problems/tiktok-count-twin-pairs)

// Turn each word into a 26-bit mask of the letters it uses; twins share a mask.
// Each new word pairs with every earlier word that has the same mask.
function countTwinPairs(words: string[]): number {
  const seen = new Map<number, number>();
  let pairs = 0;

  for (const word of words) {
    let mask = 0;
    for (let i = 0; i < word.length; i++) mask |= 1 << (word.charCodeAt(i) - 97);
    const before = seen.get(mask) ?? 0;
    pairs += before;
    seen.set(mask, before + 1);
  }

  return pairs;
}

export = countTwinPairs;
