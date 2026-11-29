import findAllLocalPeaks = require('./index');

test('returns peak values from left to right', () => {
  expect(findAllLocalPeaks([1, 3, 2, 4, 1])).toEqual([3, 4]);
});

test('returns an empty array for a decreasing array', () => {
  expect(findAllLocalPeaks([5, 4, 3, 2, 1])).toEqual([]);
});

test('never counts the first or last element', () => {
  expect(findAllLocalPeaks([9, 1, 9])).toEqual([]);
});

test('requires strictly greater than both neighbors', () => {
  expect(findAllLocalPeaks([1, 3, 3, 1, 2, 1])).toEqual([2]);
});

test('handles arrays shorter than three elements', () => {
  expect(findAllLocalPeaks([])).toEqual([]);
  expect(findAllLocalPeaks([7])).toEqual([]);
  expect(findAllLocalPeaks([1, 2])).toEqual([]);
});

test('keeps repeated peak values and negative numbers', () => {
  expect(findAllLocalPeaks([-5, -1, -5, -1, -5])).toEqual([-1, -1]);
});
