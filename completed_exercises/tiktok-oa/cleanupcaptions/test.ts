import optimizeStorageByCleaning = require('./index');

test('returns the three answers in the FastPrep example', () => {
  expect(optimizeStorageByCleaning(['ba', 'md', 'rj'], ['af', 'ee', 'rf'])).toEqual(['YES', 'NO', 'YES']);
});

test('accepts a shared single letter at different positions', () => {
  expect(optimizeStorageByCleaning(['abcz'], ['zyx'])).toEqual(['YES']);
});

test('compares captions only at matching indices', () => {
  expect(optimizeStorageByCleaning(['abc', 'xyz'], ['xyz', 'abc'])).toEqual(['NO', 'NO']);
});

test('finds no nonempty common substring when either caption is empty', () => {
  expect(optimizeStorageByCleaning(['', 'a', ''], ['a', '', ''])).toEqual(['NO', 'NO', 'NO']);
});

test('finds a match even when a shared letter is repeated', () => {
  expect(optimizeStorageByCleaning(['zzzz'], ['zza'])).toEqual(['YES']);
});

test('returns one answer for each pair, including zero pairs', () => {
  expect(optimizeStorageByCleaning([], [])).toEqual([]);
});

test('handles long disjoint captions and a match at the end of a long caption', () => {
  const first = 'a'.repeat(100000);
  const second = 'z'.repeat(100000);
  expect(optimizeStorageByCleaning([first, first], [second, second + 'a'])).toEqual(['NO', 'YES']);
});
