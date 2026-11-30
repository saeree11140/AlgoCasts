// --- Directions (Markdown)
// เลือกจำนวนสองค่าจาก `arr` แล้วคืนค่า ห.ร.ม. (ตัวหารร่วมมาก) ที่มากที่สุดที่หาได้จากหนึ่งคู่
//
// ### กติกา
//
// เลือกจากคนละตำแหน่ง จับคู่ค่าที่เท่ากันได้ถ้าอยู่คนละตำแหน่ง
//
// ### ข้อจำกัด
//
// `arr` มีจำนวนเต็มบวกอย่างน้อย 2 ค่า แต่ละค่าอยู่ในช่วงจำนวนเต็ม 32 บิตแบบมีเครื่องหมาย
//
// ### ตัวอย่าง
//
// ในตัวอย่างแรก คู่ `4` กับ `8` มี ห.ร.ม. เท่ากับ `4` ซึ่งเป็นค่ามากที่สุดในบรรดาทุกคู่
//
// ```ts
// findPairWithMaximumGCD([1, 2, 3, 4, 8, 9]); // 4
// findPairWithMaximumGCD([1, 2, 3, 5]); // 1
// ```
//
// [FastPrep · Find Pair with Maximum GCD](https://www.fastprep.io/problems/tiktok-find-pair-with-maximum-gcd) (TikTok OA)

// Factor only distinct values, then record their divisors in a sparse set.
// A repeated divisor witnesses a pair, and any value below the best can be skipped.
function findPairWithMaximumGCD(arr: number[]): number {
  let best = 1;
  const distinct = new Set<number>();
  for (const value of arr) {
    if (distinct.has(value)) best = Math.max(best, value);
    distinct.add(value);
  }

  const values = Array.from(distinct).sort((a, b) => b - a);
  const primeLimit = Math.floor(Math.sqrt(values[0]));
  const composite = new Uint8Array(primeLimit + 1);
  const primes: number[] = [];
  for (let candidate = 2; candidate <= primeLimit; candidate++) {
    if (composite[candidate] !== 0) continue;
    primes.push(candidate);
    for (let multiple = candidate * candidate; multiple <= primeLimit; multiple += candidate) {
      composite[multiple] = 1;
    }
  }

  const seenDivisors = new Set<number>();
  for (const value of values) {
    if (value <= best) break;

    const divisors = [1];
    let remaining = value;
    const includePrime = (prime: number): void => {
      const oldCount = divisors.length;
      let power = 1;
      do {
        remaining /= prime;
        power *= prime;
        for (let index = 0; index < oldCount; index++) {
          divisors.push(divisors[index] * power);
        }
      } while (remaining % prime === 0);
    };

    for (const prime of primes) {
      if (prime * prime > remaining) break;
      if (remaining % prime === 0) includePrime(prime);
    }
    if (remaining > 1) includePrime(remaining);

    for (const divisor of divisors) {
      if (divisor <= best) continue;
      if (seenDivisors.has(divisor)) best = divisor;
      else seenDivisors.add(divisor);
    }
  }

  return best;
}

export = findPairWithMaximumGCD;
