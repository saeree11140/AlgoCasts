import getMaxEngagementScore = require('./index');

test('scores all five likes in the first example', () => {
  expect(getMaxEngagementScore([2, 3, 4, 5, 6], [4, 6, 5, 7, 3])).toBe(25);
});

test('scores 10 in the second example', () => {
  expect(getMaxEngagementScore([2, 5, 3, 2, 4], [3, 4, 2, 3, 3])).toBe(10);
});

test('uses the largest three likes in the third example', () => {
  expect(getMaxEngagementScore([2, 10, 5, 3], [9, 5, 4, 2])).toBe(18);
});

test('scores a like only when it strictly exceeds its view count', () => {
  expect(getMaxEngagementScore([5, 5], [5, 5])).toBe(0);
});

test('reserves the largest like for the larger beatable view count', () => {
  expect(getMaxEngagementScore([1, 9], [10, 5])).toBe(15);
});

test('skips a view count higher than every available like', () => {
  expect(getMaxEngagementScore([100, 2, 4], [5, 3, 2])).toBe(8);
});

test('keeps the full score on 200,000 videos', () => {
  const views = Array.from({ length: 200000 }, (_, index) => index % 2 === 0 ? 1 : 1000000000);
  const likes = Array.from({ length: 200000 }, (_, index) => index % 2 === 0 ? 999999999 : 2);
  expect(getMaxEngagementScore(views, likes)).toBe(99999999900000);
});
