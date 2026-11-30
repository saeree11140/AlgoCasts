import mostCandiesEaten = require('./index');

test('cannot split the single candy in the first FastPrep example', () => {
  expect(mostCandiesEaten([1000])).toBe(0);
});

test('takes the two outer candies in the second FastPrep example', () => {
  expect(mostCandiesEaten([1, 2, 1])).toBe(2);
});

test('can match weights with different numbers of candies', () => {
  expect(mostCandiesEaten([2, 2, 1, 1, 2])).toBe(5);
});

test('leaves an unmatched candy between the two runs', () => {
  expect(mostCandiesEaten([2, 1, 4, 1, 2])).toBe(4);
});

test('returns zero when no two nonoverlapping runs have equal weight', () => {
  expect(mostCandiesEaten([1, 2, 4, 8])).toBe(0);
});

test('returns zero for an empty table', () => {
  expect(mostCandiesEaten([])).toBe(0);
});

test('divides a long row of equal candy weights exactly', () => {
  expect(mostCandiesEaten(Array<number>(100000).fill(10 ** 9))).toBe(100000);
});
