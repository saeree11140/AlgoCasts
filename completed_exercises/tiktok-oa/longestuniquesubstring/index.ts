// --- Directions
// กำหนด string text ให้คืนความยาวของ substring ต่อเนื่องที่ยาวที่สุด ซึ่งไม่มีตัวอักษรซ้ำกันเลย
// ตัวพิมพ์เล็กกับตัวพิมพ์ใหญ่ถือเป็นคนละตัว ช่องว่างและเครื่องหมายก็นับเป็นตัวอักษรด้วย
// string ว่างได้คำตอบ 0
// 0 <= text.length <= 10^4 และทุกตัวเป็น printable ASCII (code 32 ถึง 126)
// ที่มาโจทย์: FastPrep — TikTok Phone Screen "Longest Substring Without Repeating Characters"
// https://www.fastprep.io/problems/tiktok-longest-substring-without-repeating-characters
// --- Examples
//   lengthOfLongestSubstring("abcabcbb") --> 3   ("abc")
//   lengthOfLongestSubstring("abba") --> 2   ("ab" หรือ "ba")
//   lengthOfLongestSubstring("") --> 0

// Sliding window: remember where each character was last seen and jump the
// left edge past it when it repeats inside the current window.
function lengthOfLongestSubstring(text: string): number {
  const lastSeen = new Map<string, number>();
  let left = 0;
  let longest = 0;

  for (let right = 0; right < text.length; right++) {
    const previous = lastSeen.get(text[right]);
    if (previous !== undefined && previous >= left) left = previous + 1;
    lastSeen.set(text[right], right);
    longest = Math.max(longest, right - left + 1);
  }

  return longest;
}

export = lengthOfLongestSubstring;
