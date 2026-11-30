// --- Directions (Markdown)
// `fizzBuzz(n)` พิมพ์เลข 1 ถึง `n` ด้วย `console.log` ทีละบรรทัด แต่เลขที่หารด้วย 3 ลงตัวให้พิมพ์ `'fizz'` แทน เลขที่หารด้วย 5 ลงตัวให้พิมพ์ `'buzz'` และเลขที่หารลงตัวทั้ง 3 และ 5 ให้พิมพ์ `'fizzbuzz'`
//
// เลขที่ไม่ถูกแทนให้พิมพ์เป็นค่า `number` ตามเดิม
//
// ### ตัวอย่าง
//
// ```ts
// fizzBuzz(5)
// // 1
// // 2
// // 'fizz'
// // 4
// // 'buzz'
//
// fizzBuzz(15) // บรรทัดที่ 15 คือ 'fizzbuzz'
// ```

function fizzBuzz(n: number): void {
  for (let i = 1; i <= n; i++) {
    // Is the number a multiple of 3 and 5?
    if (i % 3 === 0 && i % 5 === 0) {
      console.log('fizzbuzz');
    } else if (i % 3 === 0) {
      // Is the number a multiple of 3?
      console.log('fizz');
    } else if (i % 5 === 0) {
      console.log('buzz');
    } else {
      console.log(i);
    }
  }
}

export = fizzBuzz;
