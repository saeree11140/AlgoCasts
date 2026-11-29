import maxCandies = require('./index');

test('takes the whole row when it has two types', () => {
  expect(maxCandies([1, 2, 1])).toBe(3);
});

test('stops before a third type', () => {
  expect(maxCandies([0, 1, 2, 2])).toBe(3);
});

test('finds the best stretch in the middle', () => {
  expect(maxCandies([1, 2, 3, 2, 2])).toBe(4);
});

test('handles one candy and a single type', () => {
  expect(maxCandies([7])).toBe(1);
  expect(maxCandies([4, 4, 4, 4])).toBe(4);
});

test('works with negative and 32-bit extreme types', () => {
  expect(maxCandies([-2147483648, 2147483647, -2147483648, 0, 0])).toBe(3);
});

test('handles 200,000 candies in linear time', () => {
  const candies = Array.from({ length: 200000 }, (_, i) => (i === 199999 ? 3 : (i % 2) + 1));
  expect(maxCandies(candies)).toBe(199999);
});
