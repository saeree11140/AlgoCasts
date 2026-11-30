import getUnexpiredTokens = require('./index');

test('counts tokens in the example session log', () => {
  const queries = [
    ['generate aaa 1'], ['renew aaa 2'], ['count 6'], ['generate bbb 7'],
    ['renew aaa 8'], ['renew bbb 10'], ['count 15'],
  ];
  expect(getUnexpiredTokens(5, queries)).toEqual([1, 0]);
});

test('expires a token before renewal at the same timestamp', () => {
  const queries = [['generate a 0'], ['count 4'], ['renew a 5'], ['count 5']];
  expect(getUnexpiredTokens(5, queries)).toEqual([1, 0]);
});

test('keeps the new expiration when an active token is renewed', () => {
  const queries = [['generate a 1'], ['generate b 2'], ['renew a 3'], ['count 6'], ['count 7'], ['count 8']];
  expect(getUnexpiredTokens(5, queries)).toEqual([2, 1, 0]);
});

test('replaces the expiration on re-generation and counts each ID once', () => {
  const queries = [
    ['generate a 1'], ['generate a 2'], ['generate a 2'], ['count 2'],
    ['count 3'], ['count 4'], ['generate a 4'], ['count 4'],
  ];
  expect(getUnexpiredTokens(2, queries)).toEqual([1, 1, 0, 1]);
});

test('returns one result per count and ignores unknown renewals', () => {
  expect(getUnexpiredTokens(2, [['renew missing 1'], ['count 1'], ['count 1']])).toEqual([0, 0]);
  expect(getUnexpiredTokens(2, [['generate a 1']])).toEqual([]);
});

test('expires many tokens one at a time while serving counts', () => {
  const half = 50_000;
  const queries = Array.from({ length: half * 2 }, (_, index) => [
    index < half ? `generate a${index} ${index}` : `count ${index}`,
  ]);
  const expected = Array.from({ length: half }, (_, index) => half - index - 1);
  expect(getUnexpiredTokens(half, queries)).toEqual(expected);
});
