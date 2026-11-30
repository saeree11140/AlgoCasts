// --- Directions (Markdown)
// เลือกช่วงติดกันที่มีสมาชิกอย่างน้อยหนึ่งตัวจาก `arr` แล้วคำนวณ bitwise OR ของทุกค่าในช่วง
//
// ช่วงจะผ่านเมื่อผล OR มีจำนวนบิต `1` อยู่ระหว่าง `mn` ถึง `mx` รวมค่าขอบทั้งสอง คืนความยาวของช่วงที่ผ่านและยาวที่สุด ถ้าไม่มีช่วงที่ผ่านให้คืน `0`
//
// ### ข้อจำกัด
//
// - `1 ≤ arr.length ≤ 100,000`
// - `0 ≤ arr[i] < 2^32` และ `0 ≤ mn ≤ mx ≤ 32`
//
// ### ตัวอย่าง
//
// ```ts
// longestGoodSubarray([0, 3, 4, 1, 5], 1, 2)
// // ผลลัพธ์ 3
// ```
//
// ช่วง `[4, 1, 5]` มีผล OR เท่ากับ `5` หรือ `101` ในฐานสอง จึงมีบิต `1` สองบิต
//
// [โจทย์ต้นฉบับบน FastPrep](https://www.fastprep.io/problems/tiktok-longest-or)

// Track each bit's frequency. Shrink only when the window exceeds mx so that
// each right endpoint retains its longest candidate, then check mn.
function longestGoodSubarray(arr: number[], mn: number, mx: number): number {
  const counts = new Int32Array(32);
  let distinctBits = 0;

  const update = (value: number, change: number): void => {
    for (let bits = value; bits !== 0; bits &= bits - 1) {
      const bit = 31 - Math.clz32(bits & -bits);
      if (counts[bit] === 0) distinctBits++;
      counts[bit] += change;
      if (counts[bit] === 0) distinctBits--;
    }
  };

  let left = 0;
  let longest = 0;
  for (let right = 0; right < arr.length; right++) {
    update(arr[right], 1);
    while (distinctBits > mx) {
      update(arr[left], -1);
      left++;
    }
    if (distinctBits >= mn) {
      longest = Math.max(longest, right - left + 1);
    }
  }
  return longest;
}

export = longestGoodSubarray;
