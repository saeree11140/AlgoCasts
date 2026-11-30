// --- Directions (Markdown)
// `steps(n)` รับจำนวนเต็มบวก `n` แล้วใช้ `console.log` พิมพ์บันได `n` ขั้นด้วยตัว `#` บรรทัดละขั้น ขั้นที่ `k` (นับจาก 1) มี `#` ชิดซ้าย `k` ตัว ส่วนที่เหลือเติมช่องว่างจนบรรทัดยาวครบ `n` ตัวอักษร
//
// ต้องเติมช่องว่างท้ายบรรทัดด้วย เพราะชุดทดสอบเทียบข้อความทั้งบรรทัด
//
// ### ตัวอย่าง
//
// ```ts
// steps(2)
// // '# '
// // '##'
//
// steps(3)
// // '#  '
// // '## '
// // '###'
//
// steps(4)
// // '#   '
// // '##  '
// // '### '
// // '####'
// ```

function steps(n: number, row = 0, stair = ''): void {
  if (n === row) {
    return;
  }

  if (n === stair.length) {
    console.log(stair);
    return steps(n, row + 1);
  }

  const add = stair.length <= row ? '#' : ' ';
  steps(n, row, stair + add);
}

export = steps;

// function steps(n) {
//   for (let row = 0; row < n; row++) {
//     let stair = '';
//
//     for (let column = 0; column < n; column++) {
//       if (column <= row) {
//         stair += '#';
//       } else {
//         stair += ' ';
//       }
//     }
//
//     console.log(stair);
//   }
// }
