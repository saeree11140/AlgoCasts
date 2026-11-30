import canDistributeCredits = require('./index');

test('counts all 15 nonempty subsets when every box is divisible by six', () => {
  expect(canDistributeCredits(6, [12, 18, 24, 36])).toBe(15);
});

test('finds the one valid selection in the second example', () => {
  expect(canDistributeCredits(5, [7, 3, 6])).toBe(1);
});

test('distinguishes different boxes with equal credit amounts', () => {
  expect(canDistributeCredits(3, [1, 1, 2, 2])).toBe(5);
});

test('does not count the empty subset or reuse a box to reach divisibility', () => {
  expect(canDistributeCredits(3, [1])).toBe(0);
});

test('keeps both choices when a box contributes zero remainder', () => {
  expect(canDistributeCredits(5, [5, 1, 4])).toBe(3);
});

test('reduces the count modulo 10^9 + 7 for one participant', () => {
  expect(canDistributeCredits(1, new Array<number>(100).fill(1000000000))).toBe(976371284);
});

test('counts valid subsets at the 10-million-state input limit', () => {
  const credits = new Array<number>(100000).fill(1);
  // Count the binomial coefficients at positive indices divisible by 100.
  expect(canDistributeCredits(100, credits)).toBe(62308237);
});
