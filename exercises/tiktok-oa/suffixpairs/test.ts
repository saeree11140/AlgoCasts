import countSuffixPairs = require('./index');

test('finds the three suffix pairs in the first example', () => {
  expect(countSuffixPairs(['back', 'backdoor', 'gammon', 'backgammon', 'comeback', 'come', 'door'])).toBe(3);
});

test('counts every pair with repeated short suffixes', () => {
  expect(countSuffixPairs(['cba', 'a', 'a', 'b', 'ba', 'ca'])).toBe(8);
});

test('counts equal words as a pair', () => {
  expect(countSuffixPairs(['aa', 'a', 'aa'])).toBe(3);
});

test('does not count prefixes', () => {
  expect(countSuffixPairs(['ab', 'abc'])).toBe(0);
});

test('returns 0 for a single word', () => {
  expect(countSuffixPairs(['tiktok'])).toBe(0);
});

test('handles 100,000 identical words', () => {
  const words = Array.from({ length: 100000 }, () => 'a');
  expect(countSuffixPairs(words)).toBe(4999950000);
});

test('handles 100,000 long words quickly', () => {
  // 50,000 "zzzzzzzzza" and 50,000 "a": every long word pairs with every "a"
  const words = Array.from({ length: 100000 }, (_, i) => (i % 2 ? 'zzzzzzzzza' : 'a'));
  const half = 50000;
  expect(countSuffixPairs(words)).toBe(2 * ((half * (half - 1)) / 2) + half * half);
});
