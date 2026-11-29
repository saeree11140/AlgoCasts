import getTotalImpact = require('./index');

test('adds the 2nd highest impact each day', () => {
  expect(getTotalImpact([2, 3], [4, 5, 1], 2)).toBe(13);
});

test('adds the running maximum when k is 1', () => {
  // 3, then 3, 7, 7
  expect(getTotalImpact([1, 3], [2, 7, 4], 1)).toBe(20);
});

test('adds the running minimum of the top m when k equals m', () => {
  // k-th largest of [5, 1, 4] is 1; then [5, 1, 4, 6] → 4; then [.., 2] → 4
  expect(getTotalImpact([5, 1, 4], [6, 2], 3)).toBe(9);
});

test('counts equal values separately', () => {
  expect(getTotalImpact([5, 5], [5, 1], 2)).toBe(15);
});

test('handles 100,000 days of large impacts', () => {
  const initial = Array.from({ length: 100000 }, () => 1);
  const added = Array.from({ length: 100000 }, () => 1000000000);
  // with k = 1, every day after the first adds 1e9
  expect(getTotalImpact(initial, added, 1)).toBe(1 + 1000000000 * 100000);
});
