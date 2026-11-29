// --- Directions
// username เป็น string ตัวพิมพ์เล็ก a-z ทำคำสั่งต่อไปนี้กี่ครั้งก็ได้ ลำดับใดก็ได้ (หรือไม่ทำเลยก็ได้)
// - แทน "cc" ที่ตำแหน่งใดก็ได้ด้วย "a"
// - แทน "dd" ที่ตำแหน่งใดก็ได้ด้วย "b"
// คืนจำนวน username ที่ต่างกันทั้งหมดที่สร้างได้ (รวม username เดิม) mod 10^9 + 7
// ที่มาโจทย์: FastPrep — TikTok OA "Changing Username"
// https://www.fastprep.io/problems/tiktok-changing-username
// --- Examples
//   distinctUsernames("ccc") --> 3   ("ccc", "ac", "ca")
//   distinctUsernames("ccdd") --> 4   ("ccdd", "add", "ccb", "ab")

// A run of L equal 'c' (or 'd') letters can be split into pieces of 1 or 2,
// which is Fibonacci: ways(L) = ways(L - 1) + ways(L - 2). Separate runs are
// independent, so multiply their counts.
function distinctUsernames(username: string): number {
  const MOD = 1000000007;
  let total = 1;
  let i = 0;

  while (i < username.length) {
    const letter = username[i];
    let end = i;
    while (end < username.length && username[end] === letter) end++;

    if (letter === 'c' || letter === 'd') {
      let before = 1;
      let current = 1;
      for (let length = 2; length <= end - i; length++) {
        [before, current] = [current, (before + current) % MOD];
      }
      total = (total * current) % MOD;
    }
    i = end;
  }

  return total;
}

export = distinctUsernames;
