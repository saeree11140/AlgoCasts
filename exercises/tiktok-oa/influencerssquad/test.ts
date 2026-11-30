import findMaxSquadSize = require('./index');

test('chooses the squad with scores 14, 15 and 16', () => {
  expect(findMaxSquadSize([12, 14, 15, 11, 16])).toBe(3);
});

test('reorders the scores to put 1, 2 and 3 together', () => {
  expect(findMaxSquadSize([1, 13, 2, 3])).toBe(3);
});

test('keeps every influencer when duplicates have a consecutive neighbor', () => {
  expect(findMaxSquadSize([10, 10, 10, 10, 11])).toBe(5);
});

test('forms a squad from a single influencer', () => {
  expect(findMaxSquadSize([7])).toBe(1);
});

test('does not join squads across a gap of two', () => {
  expect(findMaxSquadSize([1, 3, 1, 3, 3])).toBe(3);
});

test('finds a squad of 100,000 ungrouped scores', () => {
  const scores = Array.from({ length: 100000 }, (_, index) => (index * 3) % 100000 + 1);
  expect(findMaxSquadSize(scores)).toBe(100000);
});
