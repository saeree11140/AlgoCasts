import numberOfSubstringsWithoutVowels = require('./index');

test('counts b, c and bc in the FastPrep example', () => {
  expect(numberOfSubstringsWithoutVowels('abc')).toBe(3);
});

test('joins suffix and prefix runs across the circular boundary', () => {
  expect(numberOfSubstringsWithoutVowels('bcadf')).toBe(10);
});

test('counts equal text from different positions separately', () => {
  expect(numberOfSubstringsWithoutVowels('bbbb')).toBe(16);
});

test('treats uppercase English vowels as vowels', () => {
  expect(numberOfSubstringsWithoutVowels('bAb')).toBe(3);
});

test('returns zero for an all-vowel string', () => {
  expect(numberOfSubstringsWithoutVowels('AEiou')).toBe(0);
});

test('does not go around the circle twice for a single character', () => {
  expect(numberOfSubstringsWithoutVowels('y')).toBe(1);
});

test('handles 1,000 consonants with all circular lengths available', () => {
  expect(numberOfSubstringsWithoutVowels('b'.repeat(1000))).toBe(1000000);
});
