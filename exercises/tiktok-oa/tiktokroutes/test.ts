import optimizeTikTokRoutes = require('./index');

test('counts five good segments in the FastPrep example', () => {
  expect(optimizeTikTokRoutes(4, 2, [[1, 2], [2, 3]])).toBe(5);
});

test('rejects a segment containing a disconnected nonadjacent pair in reverse order', () => {
  expect(optimizeTikTokRoutes(4, 1, [[4, 1]])).toBe(9);
});

test('uses the largest blocked starting point when two pairs share an end', () => {
  expect(optimizeTikTokRoutes(5, 2, [[4, 5], [2, 5]])).toBe(11);
});

test('keeps restrictions from earlier pairs when a segment extends farther', () => {
  expect(optimizeTikTokRoutes(5, 1, [[2, 3]])).toBe(9);
});

test('treats repeated disconnected pairs as the same restriction', () => {
  expect(optimizeTikTokRoutes(4, 3, [[3, 1], [1, 3], [3, 1]])).toBe(8);
});

test('counts every segment in a complete network of 100,000 servers', () => {
  expect(optimizeTikTokRoutes(100000, 0, [])).toBe(5000050000);
});

test('handles 99,999 disconnected pairs between consecutive servers', () => {
  const pairs = Array.from({ length: 99999 }, (_, index) => [index + 1, index + 2]);
  expect(optimizeTikTokRoutes(100000, pairs.length, pairs)).toBe(100000);
});
