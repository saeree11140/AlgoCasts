import solveLRUCacheTTL = require('./index');

test('expires keys by their own TTL', () => {
  const operations = ['put', 'put', 'get', 'put', 'get', 'get', 'get'];
  const args = [[0, 1, 10, 5], [1, 2, 20, 10], [2, 1], [6, 3, 30, 5], [6, 1], [7, 2], [12, 3]];
  expect(solveLRUCacheTTL(2, operations, args)).toEqual(['10', '-1', '20', '-1']);
});

test('updates value and expiration, then evicts at capacity 1', () => {
  const operations = ['put', 'put', 'get', 'put', 'get'];
  const args = [[0, 5, 7, 3], [2, 5, 9, 10], [4, 5], [5, 6, 1, 10], [6, 5]];
  expect(solveLRUCacheTTL(1, operations, args)).toEqual(['9', '-1']);
});

test('treats a key as expired exactly at its expiration time', () => {
  expect(solveLRUCacheTTL(1, ['put', 'get', 'get'], [[0, 1, 5, 3], [2, 1], [3, 1]])).toEqual(['5', '-1']);
});

test('a get makes a key most recently used', () => {
  const operations = ['put', 'put', 'get', 'put', 'get', 'get', 'get'];
  const args = [[0, 1, 1, 100], [0, 2, 2, 100], [1, 1], [2, 3, 3, 100], [3, 1], [3, 2], [3, 3]];
  // key 2 is the least recently used when key 3 arrives
  expect(solveLRUCacheTTL(2, operations, args)).toEqual(['1', '1', '-1', '3']);
});

test('removes expired keys before evicting a live one', () => {
  const operations = ['put', 'put', 'put', 'get', 'get'];
  const args = [[0, 1, 1, 1], [0, 2, 2, 100], [1, 3, 3, 100], [1, 2], [1, 3]];
  expect(solveLRUCacheTTL(2, operations, args)).toEqual(['2', '3']);
});

test('an old expiration does not remove a key that was updated', () => {
  const operations = ['put', 'put', 'get'];
  const args = [[0, 1, 1, 2], [1, 1, 9, 10], [5, 1]];
  expect(solveLRUCacheTTL(1, operations, args)).toEqual(['9']);
});

test('handles 100,000 operations quickly', () => {
  const operations: string[] = [];
  const args: number[][] = [];
  const expected: string[] = [];
  for (let i = 0; i < 50000; i++) {
    operations.push('put', 'get');
    args.push([i, i, i * 2, 10], [i, i - 5]);
    expected.push(i >= 5 ? String((i - 5) * 2) : '-1');
  }
  expect(solveLRUCacheTTL(100000, operations, args)).toEqual(expected);
});
