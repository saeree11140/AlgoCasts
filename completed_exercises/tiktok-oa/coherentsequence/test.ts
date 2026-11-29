import minDiscardToMakeSequenceCoherent = require('./index');

test('removes one video from the example', () => {
  expect(minDiscardToMakeSequenceCoherent([1, 10, 4, 5, 3])).toBe(1);
});

test('keeps an increasing sequence as it is', () => {
  expect(minDiscardToMakeSequenceCoherent([1, 2, 3, 4])).toBe(0);
});

test('keeps a sequence that needs only one removal', () => {
  expect(minDiscardToMakeSequenceCoherent([1, 5, 2, 3])).toBe(0);
});

test('keeps two videos of a decreasing sequence', () => {
  expect(minDiscardToMakeSequenceCoherent([5, 4, 3, 2, 1])).toBe(3);
});

test('handles empty and single-video sequences', () => {
  expect(minDiscardToMakeSequenceCoherent([])).toBe(0);
  expect(minDiscardToMakeSequenceCoherent([7])).toBe(0);
});

test('uses the longest increasing subsequence, not the first run', () => {
  // LIS is 1, 2, 3, 4, 5 (length 5), keep one extra → discard 9 - 6 = 3
  expect(minDiscardToMakeSequenceCoherent([10, 1, 20, 2, 30, 3, 40, 4, 5])).toBe(3);
});

test('handles 100,000 decreasing ratings', () => {
  const ratings = Array.from({ length: 100000 }, (_, i) => 100000 - i);
  expect(minDiscardToMakeSequenceCoherent(ratings)).toBe(99998);
});
