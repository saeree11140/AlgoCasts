import countMatchingSubarrays = require('./index');

test('matches every window of a strictly increasing array', () => {
  expect(countMatchingSubarrays([1, 2, 3, 4, 5, 6], [1, 1])).toBe(4);
});

test('matches up, equal, then down twice', () => {
  expect(countMatchingSubarrays([1, 4, 4, 1, 3, 5, 5, 3], [1, 0, -1])).toBe(2);
});

test('rejects windows that break any comparison', () => {
  expect(countMatchingSubarrays([4, 1, 3, 4, 4, 5, 5, 1], [1, 0, -1])).toBe(1);
});

test('counts overlapping matches', () => {
  expect(countMatchingSubarrays([1, 2, 1, 2, 1, 2, 1], [1, -1, 1])).toBe(2);
});

test('works with negative numbers and a pattern covering the whole array', () => {
  expect(countMatchingSubarrays([-5, -5, -9], [0, -1])).toBe(1);
});

test('handles a long pattern on 100,000 numbers in linear time', () => {
  const numbers = Array.from({ length: 100000 }, () => 3);
  const pattern = Array.from({ length: 50000 }, () => 0);
  expect(countMatchingSubarrays(numbers, pattern)).toBe(50000);
});
