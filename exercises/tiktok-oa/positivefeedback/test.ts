import getMaxPositiveFeedback = require('./index');

test('keeps "11" and flips the rest of "100110"', () => {
  expect(getMaxPositiveFeedback('100110')).toBe(5);
});

test('keeps the whole string when it is all ones', () => {
  expect(getMaxPositiveFeedback('1111')).toBe(4);
});

test('must keep at least one bit unchanged', () => {
  // keeping one "0" and flipping the others gives 3
  expect(getMaxPositiveFeedback('0000')).toBe(3);
  expect(getMaxPositiveFeedback('0')).toBe(0);
});

test('handles single bits and short strings', () => {
  expect(getMaxPositiveFeedback('1')).toBe(1);
  expect(getMaxPositiveFeedback('01')).toBe(2);
});

test('keeps a segment that mixes ones and zeros when it is worth it', () => {
  // keep "11011" (+3), flip the outer zeros → 2 + 4 = 6
  expect(getMaxPositiveFeedback('0110110')).toBe(6);
});

test('handles 100,000 bits', () => {
  const feedback = '10'.repeat(50000);
  // every best segment has one more "1" than "0"
  expect(getMaxPositiveFeedback(feedback)).toBe(50001);
});
