import findMaximumShorts = require('./index');

test('partitions the clips optimally for each example range', () => {
  expect(findMaximumShorts([6, 4, 5, 1, 7], [4, 1], [8, 5])).toEqual([3, 1]);
});

test('returns zero when a range contains none of the clips', () => {
  expect(findMaximumShorts([5, 6, 7, 8, 9], [1], [4])).toEqual([0]);
});

test('counts clips on both inclusive bounds in the third example', () => {
  expect(findMaximumShorts([7, 8, 2, 11, 9, 6, 5], [2, 5], [8, 8])).toEqual([3, 1]);
});

test('includes every clip even when a suffix contains only out-of-range clips', () => {
  expect(findMaximumShorts([1, 1, 1, 2, 2], [1, 1, 2], [1, 2, 2])).toEqual([1, 5, 0]);
});

test('requires a strict majority even when the clips can be split around a tie', () => {
  expect(findMaximumShorts([2, 1, 1, 2], [1, 2], [1, 2])).toEqual([0, 0]);
});

test('answers many ranges on a long sequence', () => {
  const durations = Array.from({ length: 100_000 }, (_, index) => (index % 5) + 1);
  const lower = Array.from({ length: 100_000 }, (_, index) => index % 2 ? 2 : 1);
  const upper = Array.from({ length: 100_000 }, (_, index) => index % 2 ? 4 : 2);
  const expected = Array.from({ length: 100_000 }, (_, index) => index % 2 ? 20_000 : 0);
  expect(findMaximumShorts(durations, lower, upper)).toEqual(expected);
});
