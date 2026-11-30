import segmentQueries = require('./index');

test('matches the published overlapping queries', () => {
  expect(segmentQueries([1, 2, 1, 1, 3], [5, 3, 4, 5, 2], [1, 1], [3, 5])).toEqual([8, 7]);
});

test('returns zero for a range that was already cleared', () => {
  expect(segmentQueries([8, 8, 8], [1, 5, 3], [1, 1, 2], [3, 3, 2])).toEqual([5, 0, 0]);
});

test('clears only indices in each inclusive interval', () => {
  expect(segmentQueries([1, 1, 1], [8, 7, 6], [2, 1, 3], [2, 3, 3])).toEqual([7, 8, 0]);
});

test('takes a separate maximum for every category in a query', () => {
  expect(segmentQueries([0, -2, 0, -2, 4], [0, 8, 5, 1, 3], [1], [5])).toEqual([16]);
});

test('returns no results when there are no queries', () => {
  expect(segmentQueries([1], [7], [], [])).toEqual([]);
});

test('skips the cleared entries across 100,000 full-range queries', () => {
  const size = 100000;
  const answers = segmentQueries(Array(size).fill(1), Array(size).fill(9), Array(size).fill(1), Array(size).fill(size));
  expect(answers.length).toBe(size);
  expect(answers[0]).toBe(9);
  expect(answers.slice(1).every(answer => answer === 0)).toBe(true);
});
