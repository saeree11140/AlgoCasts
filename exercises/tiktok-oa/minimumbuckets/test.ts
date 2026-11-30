import minimumBuckets = require('./index');

test('needs three buckets in the example', () => {
  expect(minimumBuckets([1, 2, 2, 3, 4])).toBe(3);
});

test('uses one bucket when one value holds a strict majority', () => {
  expect(minimumBuckets([1, 1, 1, 2, 3])).toBe(1);
});

test('needs one bucket per element when all values are distinct', () => {
  expect(minimumBuckets([1, 4, 3, 2])).toBe(4);
});

test('does not treat an exactly even split as a majority', () => {
  expect(minimumBuckets([1, 1, 2, 2])).toBe(2);
});

test('combines capacity from the two most frequent majorities', () => {
  expect(minimumBuckets([1, 1, 1, 1, 2, 2, 2, 3, 4, 5])).toBe(2);
});

test('packs a large collection of distinct pairs', () => {
  const values = Array.from({ length: 100_000 }, (_, index) => (index % 50_000) + 1);
  expect(minimumBuckets(values)).toBe(33_334);
});
