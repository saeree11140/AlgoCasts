// --- Directions (Markdown)
// เขียน `pyramid(n)` ให้รับจำนวนเต็มบวก `n` แล้วใช้ `console.log` พิมพ์พีระมิด `n` ชั้นด้วยตัว `#` บรรทัดละชั้น ทุกบรรทัดยาว `2n - 1` ตัวอักษร และชั้นที่ `k` (นับจาก 1) มี `#` ติดกัน `2k - 1` ตัวอยู่ตรงกลาง
//
// ช่องว่างทั้งซ้ายและขวาต้องเติมให้ครบ เพราะชุดทดสอบเทียบข้อความทั้งบรรทัด
//
// ### ตัวอย่าง
//
// ```ts
// pyramid(1)
// // '#'
//
// pyramid(2)
// // ' # '
// // '###'
//
// pyramid(3)
// // '  #  '
// // ' ### '
// // '#####'
// ```

function pyramid(n: number, row = 0, level = ''): void {
  if (row === n) {
    return;
  }

  if (level.length === 2 * n - 1) {
    console.log(level);
    return pyramid(n, row + 1);
  }

  const midpoint = Math.floor((2 * n - 1) / 2);
  let add;
  if (midpoint - row <= level.length && midpoint + row >= level.length) {
    add = '#';
  } else {
    add = ' ';
  }
  pyramid(n, row, level + add);
}

export = pyramid;
//
// function pyramid(n) {
//   const midpoint = Math.floor((2 * n - 1) / 2);
//
//   for (let row = 0; row < n; row++) {
//     let level = '';
//
//     for (let column = 0; column < 2 * n - 1; column++) {
//       if (midpoint - row <= column && midpoint + row >= column) {
//         level += '#';
//       } else {
//         level += ' ';
//       }
//     }
//
//     console.log(level);
//   }
// }
