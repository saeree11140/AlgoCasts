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
