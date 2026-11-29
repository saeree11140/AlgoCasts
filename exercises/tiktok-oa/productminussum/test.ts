import subtractProductAndSum = require('./index');

test('returns 699 for 123456', () => {
  expect(subtractProductAndSum(123456)).toBe(699);
});

test('returns a negative result when a digit is zero', () => {
  expect(subtractProductAndSum(1010)).toBe(-2);
});

test('returns product minus sum, not sum minus product', () => {
  // 9 * 9 = 81, 9 + 9 = 18
  expect(subtractProductAndSum(99)).toBe(63);
});

test('returns 0 for a single digit', () => {
  expect(subtractProductAndSum(7)).toBe(0);
});

test('handles numbers with many digits', () => {
  // product = 2^15 = 32768, sum = 30
  expect(subtractProductAndSum(222222222222222)).toBe(32738);
});
