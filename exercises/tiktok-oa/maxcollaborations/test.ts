import createMaximumCollaborations = require('./index');

test('forms three collaborations from the first example', () => {
  expect(createMaximumCollaborations([4, 4, 3, 6, 4, 3, 5], 2, 8)).toBe(3);
});

test('returns zero when the combined power is below the target', () => {
  expect(createMaximumCollaborations([5, 4, 3, 2, 1], 3, 20)).toBe(0);
});

test('forms two collaborations and leaves the last creator unused', () => {
  expect(createMaximumCollaborations([4, 6, 8, 11, 9, 12], 2, 15)).toBe(2);
});

test('waits for the minimum size even after reaching the power target', () => {
  expect(createMaximumCollaborations([15, 1, 20, 1], 2, 10)).toBe(2);
});

test('accepts a team that exactly meets both minimums', () => {
  expect(createMaximumCollaborations([8], 1, 8)).toBe(1);
});

test('handles 100,000 powers whose sum reaches 10^14', () => {
  const powers = new Array<number>(100000).fill(1000000000);
  expect(createMaximumCollaborations(powers, 2, 100000000000000)).toBe(1);
});
