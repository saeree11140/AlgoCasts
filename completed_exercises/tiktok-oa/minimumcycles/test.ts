import minimumCycles = require('./index');

test('matches the published example including a skipped cycle', () => {
  expect(minimumCycles([1, 2, 4])).toBe(4);
});

test('uses no cycles when the elements are already equal', () => {
  expect(minimumCycles([7, 7, 7])).toBe(0);
});

test('can finish one above the initial maximum', () => {
  expect(minimumCycles([1, 1, 1, 1, 2])).toBe(6);
});

test('accounts for the odd cycle before the first increment by two', () => {
  expect(minimumCycles([-3, -1, -1])).toBe(2);
});

test('allows two odd cycles to replace an increment by two', () => {
  expect(minimumCycles([0, 10])).toBe(7);
});

test('handles large gaps across 100,000 elements', () => {
  const arr = Array(100000).fill(0);
  arr[50000] = 1000000000;
  expect(minimumCycles(arr)).toBe(66666000000000);
});
