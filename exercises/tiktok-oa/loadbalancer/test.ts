import getServerIndex = require('./index');

test('returns the published assignments in arrival order', () => {
  expect(getServerIndex(3, [2, 4, 1, 8, 9], [7, 9, 2, 4, 5])).toEqual([1, 2, 1, 3, 2]);
});

test('breaks simultaneous arrivals by original request index', () => {
  expect(getServerIndex(1, [1, 1, 2], [1, 5, 1])).toEqual([1, -1, 1]);
});

test('drops requests when all servers are busy', () => {
  expect(getServerIndex(2, [1, 1, 2, 3, 4], [3, 3, 1, 1, 1])).toEqual([1, 2, -1, -1, 1]);
});

test('releases a server at exactly its completion time', () => {
  expect(getServerIndex(3, [8, 3, 5], [1, 2, 3])).toEqual([1, 1, 1]);
});

test('picks the smallest free server even if a larger server freed first', () => {
  expect(getServerIndex(3, [1, 1, 1, 6], [5, 1, 1, 1])).toEqual([1, 2, 3, 1]);
});

test('handles 100,000 servers receiving simultaneous requests', () => {
  const size = 100000;
  const assigned = getServerIndex(size, Array(size).fill(1), Array(size).fill(1));
  expect(assigned.length).toBe(size);
  expect(assigned.every((server, index) => server === index + 1)).toBe(true);
});
