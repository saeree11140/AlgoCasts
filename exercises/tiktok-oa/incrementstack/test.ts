import simulateCustomStack = require('./index');

test('reproduces the LeetCode example without the constructor result', () => {
  expect(simulateCustomStack(3, [
    ['push', 1], ['push', 2], ['pop'], ['push', 2], ['push', 3], ['push', 4],
    ['increment', 5, 100], ['increment', 2, 100], ['pop'], ['pop'], ['pop'], ['pop'],
  ])).toEqual([null, null, 2, null, null, null, null, null, 103, 202, 201, -1]);
});

test('increments the bottom elements while keeping the top unchanged', () => {
  expect(simulateCustomStack(3, [
    ['push', 2], ['push', 4], ['push', 8], ['increment', 2, 5], ['pop'], ['pop'], ['pop'],
  ])).toEqual([null, null, null, null, 8, 9, 7]);
});

test('does not transfer an earlier increment to an element pushed later', () => {
  expect(simulateCustomStack(2, [
    ['push', 1], ['push', 2], ['increment', 2, 7], ['pop'], ['push', 5], ['pop'], ['pop'],
  ])).toEqual([null, null, null, 9, null, 5, 8]);
});

test('handles increments and pops on an empty stack', () => {
  expect(simulateCustomStack(1, [['increment', 1, 5], ['pop'], ['push', 6], ['pop']]))
    .toEqual([null, -1, null, 6]);
});

test('ignores the extra push when the stack is full', () => {
  expect(simulateCustomStack(1, [['push', 2], ['push', 7], ['pop'], ['pop']]))
    .toEqual([null, null, 2, -1]);
});

test('returns one result per command at the full source limit', () => {
  const operations: Parameters<typeof simulateCustomStack>[1] = [];
  for (let value = 1; value <= 1000; value++) operations.push(['push', value]);
  for (let index = 0; index < 1000; index++) operations.push(['increment', 1000, 100]);
  for (let index = 0; index < 1000; index++) operations.push(['pop']);

  const expected: (number | null)[] = new Array(2000).fill(null);
  for (let value = 1000; value >= 1; value--) expected.push(value + 100000);
  expect(simulateCustomStack(1000, operations)).toEqual(expected);
});
