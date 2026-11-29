import countTwinPairs = require('./index');

test('finds two twin pairs', () => {
  expect(countTwinPairs(['abca', 'abaa', 'baab', 'cba'])).toBe(2);
});

test('counts every pair inside a group of three', () => {
  expect(countTwinPairs(['apple', 'apel', 'silent', 'listen', 'papel'])).toBe(4);
});

test('ignores how many times a letter appears', () => {
  expect(countTwinPairs(['a', 'aaaa'])).toBe(1);
});

test('requires exactly the same letters', () => {
  expect(countTwinPairs(['ab', 'abc', 'viral', 'trendy'])).toBe(0);
});

test('returns 0 for a single word', () => {
  expect(countTwinPairs(['tiktok'])).toBe(0);
});

test('handles 100,000 words with the same letters', () => {
  const words = Array.from({ length: 100000 }, (_, i) => (i % 2 ? 'zyxwvutsrq' : 'qrstuvwxyz'));
  expect(countTwinPairs(words)).toBe(4999950000);
});
