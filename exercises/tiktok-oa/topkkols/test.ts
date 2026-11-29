import topKKolsByLikes = require('./index');

test('returns the two creators with the most likes', () => {
  expect(topKKolsByLikes(['A', 'B', 'A', 'C', 'B', 'D'], [1, 5, 3, 2, 1, 10], 2)).toEqual(['D 10', 'B 6']);
});

test('breaks ties by creator ID', () => {
  expect(topKKolsByLikes(['ann', 'bob', 'ann', 'bob'], [2, 1, 1, 2], 2)).toEqual(['ann 3', 'bob 3']);
});

test('compares IDs as plain strings', () => {
  expect(topKKolsByLikes(['a', 'B', 'a10', 'a2'], [5, 5, 5, 5], 4)).toEqual(['B 5', 'a 5', 'a10 5', 'a2 5']);
});

test('keeps creators whose events all have zero likes', () => {
  expect(topKKolsByLikes(['x', 'y', 'x'], [0, 0, 0], 2)).toEqual(['x 0', 'y 0']);
});

test('adds likes beyond 32-bit range', () => {
  expect(topKKolsByLikes(['big', 'big', 'big'], [1000000000, 1000000000, 1000000000], 1)).toEqual(['big 3000000000']);
});

test('handles 200,000 events', () => {
  const kolIds = Array.from({ length: 200000 }, (_, i) => `kol${i % 1000}`);
  const likeCounts = Array.from({ length: 200000 }, (_, i) => i % 1000);
  // each creator appears 200 times, kol999 gets 999 likes each time
  expect(topKKolsByLikes(kolIds, likeCounts, 3)).toEqual(['kol999 199800', 'kol998 199600', 'kol997 199400']);
});
