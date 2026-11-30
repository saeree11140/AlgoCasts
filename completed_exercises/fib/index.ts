// --- Directions (Markdown)
// `fib(n)` คืนค่าตัวที่ `n` ของลำดับ Fibonacci โดยนับตัวแรกเป็นตัวที่ 0 ลำดับนี้เริ่มด้วย 0 กับ 1 จากนั้นแต่ละตัวคือผลบวกของสองตัวก่อนหน้า สิบตัวแรกจึงเป็น `[0, 1, 1, 2, 3, 5, 8, 13, 21, 34]`
//
// ชุดทดสอบเรียกถึง `fib(39)` ถ้าเขียน recursion ที่ไม่เก็บค่าที่คำนวณแล้ว ฟังก์ชันจะถูกเรียกราว 200 ล้านครั้ง
//
// ### ตัวอย่าง
//
// ```ts
// fib(1) // 1
// fib(4) // 3
// fib(39) // 63245986
// ```

function memoize(fn: (n: number) => number): (n: number) => number {
  const cache: Record<string, number> = {};
  return function(this: unknown, ...args: [number]): number {
    if (cache[String(args)]) {
      return cache[String(args)];
    }

    const result = fn.apply(this, args);
    cache[String(args)] = result;

    return result;
  };
}

function slowFib(n: number): number {
  if (n < 2) {
    return n;
  }

  return fib(n - 1) + fib(n - 2);
}

const fib = memoize(slowFib);

export = fib;

// function fib(n) {
//   const result = [0, 1];
//
//   for (let i = 2; i <= n; i++) {
//     const a = result[i - 1];
//     const b = result[i - 2];
//
//     result.push(a + b);
//   }
//
//   return result[n];
// }
