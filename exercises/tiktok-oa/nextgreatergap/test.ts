import nextGreaterIndicesAndMaxGap = require('./index');

test('skips equal values when looking for a greater one', () => {
  expect(nextGreaterIndicesAndMaxGap([2, 1, 2, 4, 3])).toEqual([[3, 2, 3, -1, -1], [3]]);
});

test('uses the nearest greater value, not a farther one', () => {
  expect(nextGreaterIndicesAndMaxGap([1, 3, 2, 4])).toEqual([[1, 3, 3, -1], [2]]);
});

test('returns [[], [0]] for an empty array', () => {
  expect(nextGreaterIndicesAndMaxGap([])).toEqual([[], [0]]);
});

test('returns -1 everywhere and gap 0 for a decreasing array', () => {
  expect(nextGreaterIndicesAndMaxGap([5, 4, 4, 1])).toEqual([[-1, -1, -1, -1], [0]]);
});

test('works with negative numbers', () => {
  expect(nextGreaterIndicesAndMaxGap([-3, -5, -4, -1])).toEqual([[3, 2, 3, -1], [3]]);
});

test('finds the largest gap across a long valley', () => {
  const nums = [10, ...new Array<number>(1998).fill(1), 11];
  const [next, [gap]] = nextGreaterIndicesAndMaxGap(nums);
  expect(next[0]).toBe(1999);
  expect(next[1]).toBe(1999);
  expect(gap).toBe(1999);
});
