import balanceContentFrequency = require('./index');

test('balances "xzyzxa" in 2 operations', () => {
  expect(balanceContentFrequency('xzyzxa')).toBe(2);
});

test('removes a rare letter entirely', () => {
  expect(balanceContentFrequency('ababc')).toBe(1);
});

test('adds a missing copy of a letter', () => {
  expect(balanceContentFrequency('aabbc')).toBe(1);
});

test('returns 0 when already balanced', () => {
  expect(balanceContentFrequency('abcabc')).toBe(0);
  expect(balanceContentFrequency('a')).toBe(0);
});

test('prefers adding over removing when adding is cheaper', () => {
  // grow 'c' to 3 copies instead of shrinking 'a' and 'b'
  expect(balanceContentFrequency('aaabbbcc')).toBe(1);
});

test('handles 100,000 characters', () => {
  const content = 'a'.repeat(50000) + 'b'.repeat(49999) + 'c';
  expect(balanceContentFrequency(content)).toBe(2);
});
