import countPurchases = require('./index');

test('matches the published purchase sequence', () => {
  expect(countPurchases([5, 8, 3], 12)).toBe(3);
});

test('buys nothing when every price exceeds the budget', () => {
  expect(countPurchases([4, 8], 3)).toBe(0);
});

test('buys an item when its cost equals the remaining budget', () => {
  expect(countPurchases([5, 11], 5)).toBe(1);
});

test('preserves input order when a cheaper choice would buy more', () => {
  expect(countPurchases([6, 4], 8)).toBe(1);
});

test('batches complete laps before a partial one', () => {
  expect(countPurchases([2, 3], 17)).toBe(7);
});

test('handles a cheap item after 199,999 unaffordable items', () => {
  const cost = Array(200000).fill(1000000000);
  cost[cost.length - 1] = 1;
  expect(countPurchases(cost, 100000)).toBe(100000);
});
