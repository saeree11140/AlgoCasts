// --- Directions (Markdown)
// หาว่าอักขระตัวไหนปรากฏใน `str` บ่อยที่สุด แล้วให้ `maxChar(str)` คืนอักขระนั้น ตัวเลขในสตริงนับเป็นอักขระเหมือนตัวอักษร
//
// ### ตัวอย่าง
//
// ```ts
// maxChar("abcccccccd") // "c"
// maxChar("apple 1231111") // "1"
// ```

function maxChar(str: string): string {
  const charMap: Record<string, number> = {};
  let max = 0;
  let maxChar = '';

  for (let char of str) {
    if (charMap[char]) {
      charMap[char]++;
    } else {
      charMap[char] = 1;
    }
  }

  for (let char in charMap) {
    if (charMap[char] > max) {
      max = charMap[char];
      maxChar = char;
    }
  }

  return maxChar;
}

export = maxChar;
