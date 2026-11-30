import longestGoodSubarray = require('./index');

test('matches the published longest window', () => {
  expect(longestGoodSubarray([0, 3, 4, 1, 5], 1, 2)).toBe(3);
});

test('returns zero when no interval has enough set bits', () => {
  expect(longestGoodSubarray([0, 1, 0, 1], 2, 3)).toBe(0);
});

test('counts a zero-only interval between inclusive zero bounds', () => {
  expect(longestGoodSubarray([0, 0, 1, 0, 0, 0], 0, 0)).toBe(3);
});

test('retains a bit while another value in the window still has it', () => {
  expect(longestGoodSubarray([1, 1, 2, 2, 4], 2, 2)).toBe(4);
});

test('counts the high bit of unsigned 32-bit values', () => {
  expect(longestGoodSubarray([2147483648, 1, 0], 2, 2)).toBe(3);
});

test('finds a 100,000-element window with just one distinct bit', () => {
  expect(longestGoodSubarray(Array(100000).fill(8), 1, 1)).toBe(100000);
});
