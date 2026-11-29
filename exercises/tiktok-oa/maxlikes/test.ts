import maxLikes = require('./index');

test('chooses trends 1 and 3', () => {
  expect(maxLikes([1, 3, 2])).toBe(4);
});

test('counts every appearance of a chosen trend', () => {
  expect(maxLikes([2, 2, 3, 3, 3, 4])).toBe(9);
});

test('takes trends that are two apart', () => {
  expect(maxLikes([3, 4, 2])).toBe(6);
});

test('takes every trend when none are neighbors', () => {
  expect(maxLikes([1, 5, 10])).toBe(16);
});

test('compares real totals before applying the modulo', () => {
  // 2,000,000,000 beats 1,000,000,001, then becomes 999,999,993 after the modulo
  expect(maxLikes([1000000000, 1000000000, 1000000001])).toBe(999999993);
});

test('handles 100,000 consecutive trends', () => {
  const prediction = Array.from({ length: 100000 }, (_, i) => i + 1);
  // even trends sum to 2,500,050,000
  expect(maxLikes(prediction)).toBe(2500050000 % 1000000007);
});
