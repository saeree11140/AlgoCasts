import maximizeConsecutiveDanceMoves = require('./index');

test('makes three adjacent dance pairs in the example', () => {
  expect(maximizeConsecutiveDanceMoves('01010', 2)).toBe(3);
});

test('uses the exact number of flips even when only ones are available', () => {
  expect(maximizeConsecutiveDanceMoves('11111', 2)).toBe(2);
});

test('flips internal gaps to join runs of ones', () => {
  expect(maximizeConsecutiveDanceMoves('1011011', 2)).toBe(6);
});

test('leaves the string unchanged when there are zero flips', () => {
  expect(maximizeConsecutiveDanceMoves('11101', 0)).toBe(2);
});

test('flips every bit when all positions are required', () => {
  expect(maximizeConsecutiveDanceMoves('10110', 5)).toBe(0);
});

test('finds no pair in a single position', () => {
  expect(maximizeConsecutiveDanceMoves('0', 1)).toBe(0);
});

test('handles nearly two million position and flip-count states', () => {
  expect(maximizeConsecutiveDanceMoves('1'.repeat(2_000), 999)).toBe(1_000);
});
