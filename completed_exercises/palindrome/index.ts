// --- Directions (Markdown)
// `isPalindrome(s)` ตรวจว่า `s` อ่านจากหน้าไปหลังกับจากหลังไปหน้าได้เหมือนกันหรือไม่ ก่อนเทียบให้แปลงตัวพิมพ์ใหญ่เป็นตัวพิมพ์เล็ก แล้วตัดทุกอักขระที่ไม่ใช่ `a` ถึง `z` หรือ `0` ถึง `9` ทิ้ง
//
// ถ้าอ่านได้เหมือนกันให้คืน `true` ถ้าตัดแล้วไม่เหลืออักขระเลยก็คืน `true` เช่นกัน นอกนั้นคืน `false`
//
// ### ตัวอย่าง
//
// ```ts
// isPalindrome("A man, a plan, a canal: Panama") // true
// isPalindrome("race a car") // false
// isPalindrome(" ") // true
// ```

// Two pointers: skip characters that are not letters or digits, then compare
// the remaining characters case-insensitively from both ends.
function isPalindrome(s: string): boolean {
  const isAlphanumeric = (char: string) => /[a-z0-9]/i.test(char);
  let left = 0;
  let right = s.length - 1;

  while (left < right) {
    if (!isAlphanumeric(s[left])) {
      left++;
    } else if (!isAlphanumeric(s[right])) {
      right--;
    } else {
      if (s[left].toLowerCase() !== s[right].toLowerCase()) return false;
      left++;
      right--;
    }
  }

  return true;
}

export = isPalindrome;

// function isPalindrome(s: string): boolean {
//   const cleaned = s.toLowerCase().replace(/[^a-z0-9]/g, '');
//   return cleaned === cleaned.split('').reverse().join('');
// }
