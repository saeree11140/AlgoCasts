// --- Directions (Markdown)
// นับจำนวนสตริงย่อย (substring) ที่ต่างกันใน `video` โดยแต่ละสตริงย่อยมีอักษร non-viral ได้ไม่เกิน `k` ตัว
//
// ### กติกา
//
// - ใช้อักขระที่อยู่ติดกันอย่างน้อย 1 ตัว
// - อาร์เรย์ `engagementArray` มี 26 ค่า เรียงตามอักษร `a` ถึง `z` โดย `1` คือ viral และ `0` คือ non-viral
// - นับกรณีที่มีอักษร non-viral เท่ากับ `k` พอดีด้วย
// - ถ้าเจอข้อความเดียวกันหลายตำแหน่ง ให้นับครั้งเดียว
//
// ### ข้อจำกัด
//
// - `video` มีเฉพาะอักษรอังกฤษตัวพิมพ์เล็ก ความยาว `n` อยู่ระหว่าง 1 ถึง 1,500
// - `0 ≤ k ≤ n`
//
// ### ตัวอย่าง
//
// กำหนด `engagementArray` แยกกันในแต่ละตัวอย่าง อักษรที่ระบุเป็น viral มีค่า `1` ส่วนที่เหลือมีค่า `0`
//
// ให้ `b` และ `d` เป็น viral
//
// ```ts
// countViralCombinations('abc', engagementArray, 2); // 6
// ```
//
// ให้ `b`, `e` และ `g` เป็น viral
//
// ```ts
// countViralCombinations('stream', engagementArray, 2); // 14
// ```
//
// ให้เฉพาะ `a` เป็น viral
//
// ```ts
// countViralCombinations('abab', engagementArray, 1); // 5
// ```
//
// [FastPrep · Tiktok Viral Challenge](https://www.fastprep.io/problems/tiktok-count-viral-combinations) (TikTok OA)

// A suffix automaton identifies suffix lengths seen for the first time at
// each character. A sliding window caps those lengths at the longest valid
// suffix, so each qualifying substring is counted exactly once.
function countViralCombinations(video: string, engagementArray: number[], k: number): number {
  type State = { maxLength: number; suffixLink: number; transitions: Int32Array };
  const createState = (maxLength: number, suffixLink: number): State => ({
    maxLength,
    suffixLink,
    transitions: new Int32Array(26).fill(-1),
  });

  const states = [createState(0, -1)];
  let last = 0;
  const append = (letter: number): void => {
    let previous = last;
    const current = createState(states[last].maxLength + 1, 0);
    last = states.length;
    states.push(current);

    while (previous !== -1 && states[previous].transitions[letter] === -1) {
      states[previous].transitions[letter] = last;
      previous = states[previous].suffixLink;
    }
    if (previous === -1) return;

    const targetIndex = states[previous].transitions[letter];
    const target = states[targetIndex];
    const linkLength = states[previous].maxLength + 1;
    if (linkLength === target.maxLength) {
      current.suffixLink = targetIndex;
      return;
    }

    // Split the target so the new suffix link has the correct maximum length.
    const clone = states.length;
    states.push({ maxLength: linkLength, suffixLink: target.suffixLink, transitions: target.transitions.slice() });
    while (previous !== -1 && states[previous].transitions[letter] === targetIndex) {
      states[previous].transitions[letter] = clone;
      previous = states[previous].suffixLink;
    }
    target.suffixLink = clone;
    current.suffixLink = clone;
  };

  let left = 0;
  let nonViral = 0;
  let total = 0;
  for (let right = 0; right < video.length; right++) {
    const letter = video.charCodeAt(right) - 97;
    nonViral += 1 - engagementArray[letter];
    while (nonViral > k) {
      nonViral -= 1 - engagementArray[video.charCodeAt(left) - 97];
      left++;
    }

    append(letter);
    const longestRepeated = states[states[last].suffixLink].maxLength;
    total += Math.max(0, right - left + 1 - longestRepeated);
  }

  return total;
}

export = countViralCombinations;
