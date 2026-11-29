import matchAndSwipe = require('./index');

test('creator 1 loses after three moves among three creators', () => {
  expect(matchAndSwipe('pzwoowz', 3)).toBe(1);
});

test('creator 1 loses immediately when there are no pairs', () => {
  expect(matchAndSwipe('abc', 2)).toBe(1);
});

test('counts pairs that appear only after earlier removals', () => {
  // "abba" → "aa" → "" is 2 moves, so creator 3 has no move
  expect(matchAndSwipe('abba', 3)).toBe(3);
});

test('counts separate pairs', () => {
  expect(matchAndSwipe('aabb', 2)).toBe(1);
  expect(matchAndSwipe('aa', 5)).toBe(2);
});

test('creator 1 always loses when playing alone', () => {
  expect(matchAndSwipe('aabbcc', 1)).toBe(1);
});

test('handles 100,000 clips', () => {
  // 50,000 moves; 50,000 % 7 = 6
  expect(matchAndSwipe('a'.repeat(100000), 7)).toBe(7);
});
