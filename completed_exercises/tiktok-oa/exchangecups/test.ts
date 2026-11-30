import exchangeCups = require('./index');

test('uses three swaps in the FastPrep example', () => {
  expect(exchangeCups([3, 1, 2, 5, 4])).toBe(3);
});

test('uses two swaps in the source illustration', () => {
  expect(exchangeCups([2, 1, 3, 5, 4])).toBe(2);
});

test('returns zero when all labels are already sorted', () => {
  expect(exchangeCups([1, 2, 3, 4])).toBe(0);
});

test('can swap cups at opposite ends in one operation', () => {
  expect(exchangeCups([5, 2, 3, 4, 1])).toBe(1);
});

test('leaves the original array intact', () => {
  const labels = [4, 1, 2, 3];
  expect(exchangeCups(labels)).toBe(3);
  expect(labels).toEqual([4, 1, 2, 3]);
});

test('needs one fewer swap than the length of a single long cycle', () => {
  const length = 9999;
  const labels = Array.from({ length }, (_, index) => (index + 1) % length + 1);
  expect(exchangeCups(labels)).toBe(length - 1);
});
