import applyArrayUpdates = require('./index');

test('reproduces the posted mixed update example', () => {
  expect(applyArrayUpdates([1, 2, 3, 4, 5], [[1, 3, -1], [2, 0, 1], [1, 4, -1]]))
    .toEqual([4, 4, 4, 4, 5]);
});

test('can assign below an earlier global minimum', () => {
  expect(applyArrayUpdates([1, 9, 0], [[1, 5, -1], [2, 0, -4]])).toEqual([-4, 9, 5]);
});

test('handles negative bounds using only floors after each assignment', () => {
  expect(applyArrayUpdates([4, -8], [[2, 1, 9], [1, -1, -1], [2, 1, -3], [1, -2, -1]]))
    .toEqual([4, -2]);
});

test('keeps only the last assignment to the same index', () => {
  expect(applyArrayUpdates([3, 4], [[2, 0, 100], [2, 0, 2], [2, 1, -7]])).toEqual([2, -7]);
});

test('combines repeated global floors without mutating the original array', () => {
  const nums = [-9, 0, 2, 6];
  expect(applyArrayUpdates(nums, [[1, 5, -1], [1, 3, -1]])).toEqual([5, 5, 5, 6]);
  expect(nums).toEqual([-9, 0, 2, 6]);
});

test('handles 100,000 global updates on 100,000 positions', () => {
  const nums = new Array<number>(100000).fill(-1);
  const queries = Array.from({ length: 100000 }, (_, index) => [1, index, -1]);
  const result = applyArrayUpdates(nums, queries);
  expect(result.length).toBe(100000);
  expect(result.every(value => value === 99999)).toBe(true);
});
