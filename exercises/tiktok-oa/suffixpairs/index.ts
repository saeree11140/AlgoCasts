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

function countSuffixPairs(words: string[]): number {
  return 0;
}

export = countSuffixPairs;
