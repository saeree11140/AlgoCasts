// --- Directions (Markdown)
// เขียน `capitalize(str)` ให้เปลี่ยนอักษรตัวแรกของทุกคำใน `str` เป็นตัวพิมพ์ใหญ่ แล้วคืนสตริงที่ได้ อักขระอื่นและช่องว่างคงไว้ตามเดิม
//
// ### ตัวอย่าง
//
// ```ts
// capitalize('a short sentence') // 'A Short Sentence'
// capitalize('a lazy fox') // 'A Lazy Fox'
// capitalize('look, it is working!') // 'Look, It Is Working!'
// ```

function capitalize(str: string): string {
  let result = str[0].toUpperCase();

  for (let i = 1; i < str.length; i++) {
    if (str[i - 1] === ' ') {
      result += str[i].toUpperCase();
    } else {
      result += str[i];
    }
  }

  return result;
}

export = capitalize;

// function capitalize(str) {
//   const words = [];
//
//   for (let word of str.split(' ')) {
//     words.push(word[0].toUpperCase() + word.slice(1));
//   }
//
//   return words.join(' ');
// }
