import maxProfit = require('./index');

test('modifies the first two days in the first LeetCode example', () => {
  expect(maxProfit([4, 2, 8], [-1, 0, 1], 2)).toBe(10);
});

test('keeps the original strategy in the second LeetCode example', () => {
  expect(maxProfit([5, 4, 3], [1, 1, 0], 2)).toBe(9);
});

test('can improve the strategy discussed in the public OA report', () => {
  expect(maxProfit([2, 3, 4, 5], [1, 0, 0, -1], 2)).toBe(7);
});

test('replaces the entire strategy when the window fills the input', () => {
  expect(maxProfit([2, 3, 4, 5], [-1, -1, -1, -1], 4)).toBe(9);
});

test('can still have a negative profit after the best change', () => {
  expect(maxProfit([10, 1, 10, 1], [-1, -1, -1, -1], 2)).toBe(-1);
});

test('agrees with trying every change on small random arrays', () => {
  let seed = 231;
  const random = (bound: number): number => {
    seed = (seed * 48271) % 2147483647;
    return seed % bound;
  };

  for (let trial = 0; trial < 100; trial++) {
    const size = 2 + random(9);
    const prices = Array.from({ length: size }, () => 1 + random(12));
    const strategy = Array.from({ length: size }, () => random(3) - 1);
    const k = 2 * (1 + random(Math.floor(size / 2)));
    const profit = (actions: number[]): number => actions.reduce((sum, action, index) => sum + action * prices[index], 0);
    let expected = profit(strategy);
    for (let left = 0; left + k <= size; left++) {
      const changed = [...strategy];
      changed.fill(0, left, left + k / 2);
      changed.fill(1, left + k / 2, left + k);
      expected = Math.max(expected, profit(changed));
    }
    expect(maxProfit(prices, strategy, k)).toBe(expected);
  }
});

test('keeps profits above the 32-bit integer range on a large input', () => {
  const prices = new Array<number>(100000).fill(100000);
  const strategy = new Array<number>(100000).fill(-1);
  expect(maxProfit(prices, strategy, 100000)).toBe(5000000000);
});
