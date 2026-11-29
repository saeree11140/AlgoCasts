// --- Directions
// คำ 2 คำเป็น "twin-strings" เมื่อประกอบด้วยชุดตัวอักษรเดียวกัน โดยไม่สนลำดับและจำนวนครั้ง
// เช่น "viral" กับ "rival" ใช้ v, i, r, a, l เหมือนกัน แต่ "viral" กับ "trendy" ไม่ใช่
// กำหนด array words ให้นับจำนวนคู่ (i, j) ที่ 0 <= i < j < n และ words[i], words[j] เป็น twin-strings
// ทุกคำมีแค่ตัวพิมพ์เล็ก a-z, 1 <= n <= 10^5 และความยาวรวมทุกคำไม่เกิน 10^6
// ที่มาโจทย์: FastPrep — TikTok OA "TikTok Twin Pairs"
// https://www.fastprep.io/problems/tiktok-count-twin-pairs
// --- Examples
//   countTwinPairs(["abca", "abaa", "baab", "cba"]) --> 2   (abca/cba และ abaa/baab)
//   countTwinPairs(["apple", "apel", "silent", "listen", "papel"]) --> 4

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
