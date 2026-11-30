// --- Directions (Markdown)
// เขียน `reverse(str)` ให้คืนสตริงใหม่ที่เรียงอักขระของ `str` จากตัวสุดท้ายไปหาตัวแรก ช่องว่างและเครื่องหมายวรรคตอนก็ย้ายตำแหน่งไปพร้อมตัวอักษร
//
// ### ตัวอย่าง
//
// ```ts
// reverse('apple') // 'leppa'
// reverse('hello') // 'olleh'
// reverse('Greetings!') // '!sgniteerG'
// reverse('  abcd') // 'dcba  '
// ```

function reverse(str: string): string {
  return str.split('').reduce((rev, char) => char + rev, '');
}

export = reverse;

// function reverse(str) {
//   return str
//     .split('')
//     .reverse()
//     .join('');
// }

// function reverse(str) {
//   let reversed = '';
//
//   for (let character of str) {
//     reversed = character + reversed;
//   }
//
//   return reversed;
// }
