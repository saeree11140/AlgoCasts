import countSawtoothSubarrays = require('./index');

test('counts every subarray of an alternating array', () => {
  expect(countSawtoothSubarrays([1, 2, 3])).toBe(6);
});

test('counts only single elements when parity repeats', () => {
  expect(countSawtoothSubarrays([1, 1])).toBe(2);
});

test('restarts the count after a repeated parity', () => {
  // runs: [1, 2] and [4, 5, 6] → 3 + 6
  expect(countSawtoothSubarrays([1, 2, 4, 5, 6])).toBe(9);
});

test('treats negative odd numbers as odd and 0 as even', () => {
  expect(countSawtoothSubarrays([-1, 0, -3])).toBe(6);
  expect(countSawtoothSubarrays([0, -2])).toBe(2);
});

test('returns 0 for an empty array', () => {
  expect(countSawtoothSubarrays([])).toBe(0);
});

test('handles 100,000 alternating numbers', () => {
  const n = 100000;
  const nums = Array.from({ length: n }, (_, i) => i);
  expect(countSawtoothSubarrays(nums)).toBe((n * (n + 1)) / 2);
});
