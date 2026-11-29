import countFruitPairSubarrays = require('./index');

test('counts only the full array when it needs two different pairs', () => {
  expect(countFruitPairSubarrays([1, 1, 2, 2], 2)).toBe(1);
});

test('counts every subarray of length 2 or more when all fruits match', () => {
  expect(countFruitPairSubarrays([1, 1, 1, 1], 1)).toBe(6);
});

test('counts interleaved pairs of 0s and 1s', () => {
  expect(countFruitPairSubarrays([0, 1, 0, 1, 0], 2)).toBe(3);
});

test('needs six equal fruits for three disjoint pairs', () => {
  expect(countFruitPairSubarrays([2, 2, 2, 2, 2, 2], 3)).toBe(1);
});

test('counts a subarray once even if it has extra pairs', () => {
  expect(countFruitPairSubarrays([1, 3, 3, 1], 1)).toBe(4);
});

test('returns 0 when no subarray has enough pairs', () => {
  expect(countFruitPairSubarrays([1, 2, 3, 4], 1)).toBe(0);
});

test('handles 100,000 fruits in linear time', () => {
  const n = 100000;
  const fruits = Array.from({ length: n }, () => 7);
  expect(countFruitPairSubarrays(fruits, 1)).toBe((n * (n - 1)) / 2);
});
