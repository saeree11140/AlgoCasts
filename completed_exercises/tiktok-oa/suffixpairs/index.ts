// --- Directions (Markdown)
// นับจำนวนคู่ตำแหน่ง `(i, j)` ใน `words` ที่ `i < j` และคำหนึ่งเป็นส่วนท้าย (suffix) ของอีกคำ
//
// `s` เป็นส่วนท้ายของ `t` เมื่อ `t` ลงท้ายด้วย `s` คำที่เหมือนกันสองคำจึงนับเป็นหนึ่งคู่ด้วย
//
// ### ข้อจำกัด
//
// - `1 <= words.length <= 10^5`
// - `1 <= words[i].length <= 10`
// - ทุกคำมีเฉพาะตัวพิมพ์เล็ก `a` ถึง `z`
//
// ### ตัวอย่าง
//
// ```ts
// countSuffixPairs([
//   "back", "backdoor", "gammon", "backgammon",
//   "comeback", "come", "door",
// ]);
// // 3
// ```
//
// คู่ที่นับได้คือ `back` กับ `comeback`, `backdoor` กับ `door` และ `gammon` กับ `backgammon`
//
// ```ts
// countSuffixPairs(["aa", "a", "aa"]);
// // 3
// ```
//
// `a` เป็นส่วนท้ายของ `aa` ทั้งสองคำ จึงได้ 2 คู่ บวกอีก 1 คู่จาก `aa` ที่เหมือนกัน
//
// [Count Suffix Word Pairs จาก TikTok OA (FastPrep)](https://www.fastprep.io/problems/tiktok-count-suffix-word-pairs)

// Words are at most 10 letters, so for every word look up how many words
// equal each of its shorter suffixes, then add pairs of identical words.
function countSuffixPairs(words: string[]): number {
  const count = new Map<string, number>();
  for (const word of words) count.set(word, (count.get(word) ?? 0) + 1);

  let pairs = 0;
  for (const [word, copies] of count) {
    pairs += (copies * (copies - 1)) / 2;
    for (let start = 1; start < word.length; start++) {
      pairs += copies * (count.get(word.slice(start)) ?? 0);
    }
  }

  return pairs;
}

export = countSuffixPairs;
