import countShellCommands = require('./index');

test('follows a reference that points at another reference', () => {
  expect(countShellCommands(['cp', 'ls', '!1', 'mv', '!3'])).toEqual([3, 1, 1]);
});

test('chains references back to the first mv', () => {
  expect(countShellCommands(['mv', '!1', '!2', 'ls'])).toEqual([0, 1, 3]);
});

test('counts direct commands only', () => {
  expect(countShellCommands(['ls', 'ls', 'cp'])).toEqual([1, 2, 0]);
});

test('reads multi-digit indexes', () => {
  const history = ['cp', 'cp', 'cp', 'cp', 'cp', 'cp', 'cp', 'cp', 'cp', 'mv', '!10', '!11'];
  expect(countShellCommands(history)).toEqual([9, 0, 3]);
});

test('handles 100,000 chained references quickly', () => {
  const history = ['ls', ...Array.from({ length: 99999 }, (_, i) => `!${i + 1}`)];
  expect(countShellCommands(history)).toEqual([0, 100000, 0]);
});
