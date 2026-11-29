import countCaseInsensitiveTriplets = require('./index');

test('matches "a" and "A" in "aXA"', () => {
  expect(countCaseInsensitiveTriplets('aXA')).toBe(1);
});

test('returns 0 for an empty string', () => {
  expect(countCaseInsensitiveTriplets('')).toBe(0);
});

test('returns 0 when the text is shorter than three letters', () => {
  expect(countCaseInsensitiveTriplets('aA')).toBe(0);
});

test('counts overlapping triplets', () => {
  // "AbA", "bAb", "AbA"
  expect(countCaseInsensitiveTriplets('AbAbA')).toBe(3);
});

test('ignores the middle character', () => {
  expect(countCaseInsensitiveTriplets('aaaa')).toBe(2);
  expect(countCaseInsensitiveTriplets('abc')).toBe(0);
});

test('handles a long string', () => {
  const text = 'aB'.repeat(50000);
  expect(countCaseInsensitiveTriplets(text)).toBe(99998);
});
