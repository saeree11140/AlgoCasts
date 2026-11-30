// --- Directions (Markdown)
// ใน `arr` ค่า `0` แทนช่องว่างให้เติม ส่วนค่าอื่นเป็นจำนวนเต็มที่กำหนดไว้และต้องเก็บไว้ตามเดิม
//
// ### กติกา
//
// เติมแต่ละช่องด้วยจำนวนเต็มใดก็ได้ รวมถึง `0` และค่าติดลบ ให้ค่าสองตัวที่อยู่ติดกันมีผลต่างสัมบูรณ์ไม่เกิน 1
//
// นับจำนวนวิธีเติมที่ต่างกัน แล้วคืนเศษจากการหารด้วย `10^9 + 7`
//
// ### ข้อจำกัด
//
// - `arr` ยาวตั้งแต่ 1 ถึง `10^5` ตำแหน่ง
// - ค่าในอินพุตอยู่ระหว่าง `-10^9` ถึง `10` และต้องมีค่าที่ไม่เป็น `0` อย่างน้อยหนึ่งตำแหน่ง
//
// ### ตัวอย่าง
//
// ```ts
// tiktokUser([0, 0, 1]) // 9
// tiktokUser([1, 0, 1]) // 3
// tiktokUser([1, 0, 4]) // 0
// ```
//
// - เมื่อเติมย้อนจาก `1` ใน `[0, 0, 1]` แต่ละช่องมี 3 ทางเลือก
// - ใน `[1, 0, 1]` เติมช่องกลางด้วย `0`, `1` หรือ `2` ได้
// - ใน `[1, 0, 4]` ค่าปลายสองด้านต่างกัน 3 แต่เมื่อผ่านช่องกลาง 1 ช่อง จะเปลี่ยนค่าได้รวมไม่เกิน 2
//
// [TikTok User บน FastPrep](https://www.fastprep.io/problems/tiktok-tiktok-user)

// Each gap between known values is a walk with steps -1, 0, or +1. Sum the
// multinomial counts for the required displacement using modular factorials.
// Gaps are independent, and every step outside the outer anchors has 3 choices.
function tiktokUser(arr: number[]): number {
  const mod = 1000000007n;
  const power = (base: bigint, exponent: number): bigint => {
    let result = 1n;
    while (exponent > 0) {
      if (exponent % 2 === 1) result = result * base % mod;
      base = base * base % mod;
      exponent = Math.floor(exponent / 2);
    }
    return result;
  };

  const factorial = [1n];
  const inverseFactorial = [1n];
  const prepareFactorials = (): void => {
    const maxSteps = arr.length - 1;
    for (let steps = 1; steps <= maxSteps; steps++) {
      factorial[steps] = factorial[steps - 1] * BigInt(steps) % mod;
    }
    inverseFactorial[maxSteps] = power(factorial[maxSteps], Number(mod - 2n));
    for (let steps = maxSteps; steps > 0; steps--) {
      inverseFactorial[steps - 1] = inverseFactorial[steps] * BigInt(steps) % mod;
    }
  };

  const firstKnown = arr.findIndex(value => value !== 0);
  let previousKnown = firstKnown;
  let result = 1n;

  for (let index = firstKnown + 1; index < arr.length; index++) {
    if (arr[index] === 0) continue;

    const steps = index - previousKnown;
    const distance = Math.abs(arr[index] - arr[previousKnown]);
    if (distance > steps) return 0;
    previousKnown = index;
    if (distance === steps || steps === 1) continue;

    if (factorial.length === 1) prepareFactorials();

    let ways = 0n;
    for (let down = 0; 2 * down + distance <= steps; down++) {
      const up = down + distance;
      const flat = steps - down - up;
      const permutations = factorial[steps] * inverseFactorial[down] % mod
        * inverseFactorial[up] % mod * inverseFactorial[flat] % mod;
      ways = (ways + permutations) % mod;
    }
    result = result * ways % mod;
  }

  const outerUnknowns = firstKnown + (arr.length - 1 - previousKnown);
  return Number(result * power(3n, outerUnknowns) % mod);
}

export = tiktokUser;
