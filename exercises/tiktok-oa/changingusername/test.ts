import distinctUsernames = require('./index');

test('finds three usernames from "ccc"', () => {
  expect(distinctUsernames('ccc')).toBe(3);
});

test('multiplies independent runs', () => {
  expect(distinctUsernames('ccdd')).toBe(4);
});

test('returns 1 when nothing can be replaced', () => {
  expect(distinctUsernames('abc')).toBe(1);
  expect(distinctUsernames('cdcd')).toBe(1);
});

test('follows Fibonacci for longer runs', () => {
  expect(distinctUsernames('cccc')).toBe(5);
  expect(distinctUsernames('xcccccx')).toBe(8);
});

test('does not create new pairs from replacements', () => {
  expect(distinctUsernames('acc')).toBe(2);
});

test('applies the modulo on a run of 100,000 letters', () => {
  expect(distinctUsernames('c'.repeat(100000))).toBe(967618232);
});
