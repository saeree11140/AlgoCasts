// --- Directions (Markdown)
// `reverseInt(n)` กลับลำดับหลักของจำนวนเต็ม `n` แล้วคืนผลเป็นจำนวนเต็ม ถ้า `n` ติดลบ ผลลัพธ์ก็ติดลบด้วย
//
// ศูนย์ที่ขึ้นมาอยู่หน้าสุดหลังกลับหลักจะหายไปเอง เพราะค่าที่คืนเป็น `number`
//
// ### ตัวอย่าง
//
// ```ts
// reverseInt(15) // 51
// reverseInt(981) // 189
// reverseInt(500) // 5
// reverseInt(-15) // -51
// reverseInt(-90) // -9
// ```

function reverseInt(n: number): number {
  const reversed = n
    .toString()
    .split('')
    .reverse()
    .join('');

  return parseInt(reversed) * Math.sign(n);
}

export = reverseInt;
