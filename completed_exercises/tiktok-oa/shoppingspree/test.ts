import getMinimumTotalCost = require('./index');

test('uses vouchers on the example prices for a total of 9', () => {
  expect(getMinimumTotalCost(3, [8, 2, 13])).toBe(9);
});

test('returns the plain sum when there are no vouchers', () => {
  expect(getMinimumTotalCost(0, [5, 7, 1])).toBe(13);
});

test('keeps halving the same item while it stays the most expensive', () => {
  // 100 → 50 → 25, which beats halving 100 once and 1 once
  expect(getMinimumTotalCost(2, [100, 1])).toBe(26);
});

test('rounds every half down', () => {
  // 9 → 4, 7 → 3, 5 → 2
  expect(getMinimumTotalCost(3, [9, 7, 5])).toBe(9);
});

test('stops at zero when there are more vouchers than needed', () => {
  expect(getMinimumTotalCost(1000, [3, 1])).toBe(0);
});

test('returns 0 when there are no items', () => {
  expect(getMinimumTotalCost(5, [])).toBe(0);
});

test('handles 100,000 items and vouchers quickly', () => {
  const prices = Array.from({ length: 100000 }, () => 1024);
  // every item gets exactly one voucher: 1024 → 512
  expect(getMinimumTotalCost(100000, prices)).toBe(512 * 100000);
});
