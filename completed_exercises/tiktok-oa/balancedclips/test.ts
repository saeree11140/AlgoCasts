import countBalancedClips = require('./index');

test('counts the 170 balanced clips in the FastPrep example', () => {
  expect(countBalancedClips(2, 3)).toBe(170);
});

test('allows identical or consecutive letters for a difference of one', () => {
  expect(countBalancedClips(2, 1)).toBe(76);
});

test('counts both neighbors of each interior letter in a three-letter clip', () => {
  expect(countBalancedClips(3, 1)).toBe(224);
});

test('excludes only az and za for a two-letter clip with difference 24', () => {
  expect(countBalancedClips(2, 24)).toBe(674);
});

test('allows all 26 choices per position at difference 25', () => {
  expect(countBalancedClips(3, 25)).toBe(17576);
});

test('counts 100,000-letter clips modulo 10^9 + 7', () => {
  expect(countBalancedClips(100000, 3)).toBe(774784076);
});
