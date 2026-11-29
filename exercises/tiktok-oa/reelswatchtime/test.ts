import optimizeTikTokWatchTime = require('./index');

test('rewatches the first reel in the example', () => {
  expect(optimizeTikTokWatchTime(4, [1, 5, 9, 11], [2, 7, 10, 11], 4)).toBe(9);
});

test('unlocks a later reel when its rewatch is much cheaper', () => {
  // unlock both: (1 + 10) + (1 + 1) = 13, then 3 rewatches of reel 1 = 3
  expect(optimizeTikTokWatchTime(2, [1, 1], [10, 1], 5)).toBe(16);
});

test('only needs the first reel when m is 1', () => {
  expect(optimizeTikTokWatchTime(3, [4, 1, 1], [5, 1, 1], 1)).toBe(9);
});

test('can unlock every reel when m equals n', () => {
  // unlock reel 0 (2) + 2 rewatches (2) = 4, while unlocking all costs 2 + 3 + 3 = 8
  expect(optimizeTikTokWatchTime(3, [1, 2, 2], [1, 1, 1], 3)).toBe(4);
});

test('never unlocks more reels than viewings', () => {
  expect(optimizeTikTokWatchTime(5, [1, 1, 1, 1, 1], [1, 1, 1, 1, 1], 2)).toBe(3);
});

test('handles 100,000 reels and a billion viewings', () => {
  const n = 100000;
  const ones = Array.from({ length: n }, () => 1);
  // unlocking j reels costs 2j + (1e9 - j) = 1e9 + j, so j = 1 is best
  expect(optimizeTikTokWatchTime(n, ones, ones, 1000000000)).toBe(1000000001);
});
