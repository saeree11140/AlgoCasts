// --- Directions (Markdown)
// หาความยาวของช่วงอักขระที่ติดกันและยาวที่สุดใน `text` โดยทุกตัวในช่วงต้องต่างกัน ถ้า `text` ว่าง ให้คืน `0`
//
// ตัวพิมพ์เล็กกับตัวพิมพ์ใหญ่ถือเป็นคนละตัว ช่องว่างและเครื่องหมายก็นับเป็นอักขระด้วย
//
// ### ข้อจำกัด
//
// - `0 <= text.length <= 10^4`
// - ทุกตัวเป็นอักขระ ASCII ที่พิมพ์ได้ (รหัส `32` ถึง `126`)
//
// ### ตัวอย่าง
//
// ```ts
// lengthOfLongestSubstring("abcabcbb");
// // 3
//
// lengthOfLongestSubstring("abba");
// // 2
//
// lengthOfLongestSubstring("");
// // 0
// ```
//
// `"abc"` คือช่วงที่ยาวที่สุดช่วงหนึ่งในตัวอย่างแรก ส่วน `"abba"` เลือกได้ทั้ง `"ab"` และ `"ba"`
//
// [Longest Substring Without Repeating Characters จาก TikTok Phone Screen (FastPrep)](https://www.fastprep.io/problems/tiktok-longest-substring-without-repeating-characters)

function lengthOfLongestSubstring(text: string): number {
  return 0;
}

export = lengthOfLongestSubstring;
