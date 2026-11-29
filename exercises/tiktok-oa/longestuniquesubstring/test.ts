import lengthOfLongestSubstring = require('./index');

test('finds "abc" in "abcabcbb"', () => {
  expect(lengthOfLongestSubstring('abcabcbb')).toBe(3);
});

test('does not move the window backwards for "abba"', () => {
  expect(lengthOfLongestSubstring('abba')).toBe(2);
});

test('returns 0 for an empty string', () => {
  expect(lengthOfLongestSubstring('')).toBe(0);
});

test('handles a window that restarts in the middle', () => {
  expect(lengthOfLongestSubstring('pwwkew')).toBe(3);
  expect(lengthOfLongestSubstring('dvdf')).toBe(3);
});

test('treats upper and lower case, spaces and punctuation as different characters', () => {
  expect(lengthOfLongestSubstring('aA a!')).toBe(4);
});

test('returns 1 when every character is the same', () => {
  expect(lengthOfLongestSubstring('bbbbb')).toBe(1);
});

test('handles 10,000 characters cycling through all printable ASCII', () => {
  const text = Array.from({ length: 10000 }, (_, i) => String.fromCharCode(32 + (i % 95))).join('');
  expect(lengthOfLongestSubstring(text)).toBe(95);
});
