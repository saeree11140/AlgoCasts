// --- Directions
// กำหนด array ของคำ words
// นับจำนวนคู่ index (i, j) ที่ i < j และ words[i] เป็น suffix ของ words[j]
// หรือ words[j] เป็น suffix ของ words[i]
// s เป็น suffix ของ t เมื่อ t ลงท้ายด้วย s (คำที่เหมือนกันจึงนับเป็นคู่เสมอ)
// 1 <= words.length <= 10^5, 1 <= words[i].length <= 10, มีแค่ a-z
// ที่มาโจทย์: FastPrep — TikTok OA "Count Suffix Word Pairs"
// https://www.fastprep.io/problems/tiktok-count-suffix-word-pairs
// --- Examples
//   countSuffixPairs(["back", "backdoor", "gammon", "backgammon", "comeback", "come", "door"]) --> 3
//   (back/comeback, backdoor/door, gammon/backgammon)
//   countSuffixPairs(["aa", "a", "aa"]) --> 3
//   ("a" เป็น suffix ของ "aa" ทั้งสองตัว = 2 คู่ และ "aa" สองตัวเท่ากัน = 1 คู่)

function countSuffixPairs(words: string[]): number {
  return 0;
}

export = countSuffixPairs;
