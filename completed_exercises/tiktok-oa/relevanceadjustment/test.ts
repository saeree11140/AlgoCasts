import getMinAdjustments = require('./index');

test('needs x = 2 for the example', () => {
  expect(getMinAdjustments([1, 2, 3], 4)).toBe(2);
});

test('needs the largest score when only one adjustment per video is allowed', () => {
  expect(getMinAdjustments([5, 9, 2], 3)).toBe(9);
});

test('can use x = 1 when there are enough adjustments', () => {
  expect(getMinAdjustments([3, 4], 7)).toBe(1);
});

test('rounds the number of adjustments up', () => {
  // x = 3 needs ceil(10 / 3) = 4 adjustments; x = 4 needs 3
  expect(getMinAdjustments([10], 3)).toBe(4);
});

test('handles 100,000 large scores with logarithmic search', () => {
  const scores = Array.from({ length: 100000 }, () => 1000000000);
  // x = 100000 needs 10,000 adjustments per video = 1e9 total
  expect(getMinAdjustments(scores, 1000000000)).toBe(100000);
});
