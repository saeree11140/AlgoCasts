import starsAndBars = require('./index');

test('matches the two ranges in the first published example', () => {
  expect(starsAndBars('|**|*|*', [1, 1], [5, 6])).toEqual([2, 3]);
});

test('includes bars on both endpoints in the second published example', () => {
  expect(starsAndBars('|*|*|', [1], [3])).toEqual([1]);
});

test('excludes stars outside the first and last bars in each range', () => {
  expect(starsAndBars('**|*|**|***', [1, 2, 4], [11, 6, 11])).toEqual([3, 1, 2]);
});

test('returns zero when a range has fewer than two bars', () => {
  expect(starsAndBars('**|**', [1, 3, 4], [2, 5, 5])).toEqual([0, 0, 0]);
});

test('returns zero for adjacent bars with no enclosed stars', () => {
  expect(starsAndBars('*|||*', [1, 3], [5, 4])).toEqual([0, 0]);
});

test('answers 100,000 wide queries without rescanning the string', () => {
  const size = 100000;
  const answers = starsAndBars('|*'.repeat(size / 2), Array(size).fill(2), Array(size).fill(size));
  expect(answers.length).toBe(size);
  expect(answers.every(answer => answer === 49998)).toBe(true);
});
