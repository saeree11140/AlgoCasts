// --- Directions (Markdown)
// `chunk(array, size)` ตัด `array` เป็นกลุ่มละ `size` ตัวตามลำดับเดิม แล้วคืนอาร์เรย์ของกลุ่มเหล่านั้น
//
// ถ้าสมาชิกที่เหลือท้ายสุดมีไม่ถึง `size` ตัว ให้รวมเป็นกลุ่มสุดท้าย
//
// ### ตัวอย่าง
//
// ```ts
// chunk([1, 2, 3, 4], 2) // [[1, 2], [3, 4]]
// chunk([1, 2, 3, 4, 5], 2) // [[1, 2], [3, 4], [5]]
// chunk([1, 2, 3, 4, 5, 6, 7, 8], 3) // [[1, 2, 3], [4, 5, 6], [7, 8]]
// chunk([1, 2, 3, 4, 5], 4) // [[1, 2, 3, 4], [5]]
// chunk([1, 2, 3, 4, 5], 10) // [[1, 2, 3, 4, 5]]
// ```

function chunk<T>(array: T[], size: number): T[][] {
  const chunked: T[][] = [];
  let index = 0;

  while (index < array.length) {
    chunked.push(array.slice(index, index + size));
    index += size;
  }

  return chunked;
}

export = chunk;

// function chunk(array, size) {
//   const chunked: T[][] = [];
//
//   for (let element of array) {
//     const last = chunked[chunked.length - 1];
//
//     if (!last || last.length === size) {
//       chunked.push([element]);
//     } else {
//       last.push(element);
//     }
//   }
//
//   return chunked;
// }
