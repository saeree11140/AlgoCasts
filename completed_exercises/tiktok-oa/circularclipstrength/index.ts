// --- Directions (Markdown)
// มอง `clip` เป็นสตริงวงกลม แล้วนับจำนวนสตริงย่อย (substring) ที่ต่างกันและไม่มีสระ
//
// ### กติกา
//
// - อ่านอักขระติดกันได้ตั้งแต่ 1 ถึง `clip.length` ตัว เมื่อถึงท้ายสตริงให้อ่านต่อจากต้นได้
// - สตริงย่อยต้องไม่มี `a`, `e`, `i`, `o` หรือ `u`
// - ถ้าเจอข้อความเดียวกันหลายตำแหน่ง ให้นับครั้งเดียว
// - ถ้า `clip` ว่าง ให้คืน `0`
//
// ### ข้อจำกัด
//
// `clip` มีเฉพาะอักษรอังกฤษตัวพิมพ์เล็ก คำตอบเป็น `number` ที่ไม่เกิน `Number.MAX_SAFE_INTEGER`
//
// ### ตัวอย่าง
//
// ใน `'bac'` นับ `'b'`, `'c'` และ `'cb'` ที่อ่านจากท้ายกลับไปต้น
//
// ```ts
// calculateContentStrength('bac'); // 3
// calculateContentStrength('yxz'); // 9
// ```
//
// [FastPrep · TikTok Circular Clip Analysis](https://www.fastprep.io/problems/tiktok-calculate-content-strength) (TikTok OA)

// A suffix automaton identifies new suffix lengths as we scan two laps.
// Limit each contribution to one lap and to the current consonant run.
function calculateContentStrength(clip: string): number {
  if (clip.length === 0) return 0;

  const alphabetSize = 26;
  const scanLength = 2 * clip.length - 1;
  const stateCapacity = 2 * scanLength + 1;
  const transitions = new Int32Array(stateCapacity * alphabetSize);
  const maxLength = new Int32Array(stateCapacity);
  const suffixLink = new Int32Array(stateCapacity);
  const root = 1;
  let stateCount = root;
  let last = root;

  function append(letter: number): number {
    const current = ++stateCount;
    maxLength[current] = maxLength[last] + 1;

    let previous = last;
    while (previous !== 0 && transitions[previous * alphabetSize + letter] === 0) {
      transitions[previous * alphabetSize + letter] = current;
      previous = suffixLink[previous];
    }

    if (previous === 0) {
      suffixLink[current] = root;
    } else {
      const target = transitions[previous * alphabetSize + letter];
      const linkLength = maxLength[previous] + 1;

      if (linkLength === maxLength[target]) {
        suffixLink[current] = target;
      } else {
        const clone = ++stateCount;
        maxLength[clone] = linkLength;
        suffixLink[clone] = suffixLink[target];
        transitions.copyWithin(clone * alphabetSize, target * alphabetSize, (target + 1) * alphabetSize);

        while (previous !== 0 && transitions[previous * alphabetSize + letter] === target) {
          transitions[previous * alphabetSize + letter] = clone;
          previous = suffixLink[previous];
        }
        suffixLink[target] = clone;
        suffixLink[current] = clone;
      }
    }

    last = current;
    return maxLength[suffixLink[current]];
  }

  let total = 0;
  let consonantRun = 0;
  for (let index = 0; index < scanLength; index++) {
    const character = clip[index % clip.length];
    consonantRun = 'aeiou'.includes(character) ? 0 : consonantRun + 1;
    const longestPrevious = append(character.charCodeAt(0) - 97);
    total += Math.max(0, Math.min(clip.length, consonantRun) - longestPrevious);
  }

  return total;
}

export = calculateContentStrength;
