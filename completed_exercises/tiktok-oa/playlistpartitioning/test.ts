import maxPlaylists = require('./index');

test('makes two playlists of three categories', () => {
  expect(maxPlaylists([1, 2, 2, 3], 3)).toBe(2);
});

test('uses every video when k is 1', () => {
  expect(maxPlaylists([4, 1, 2], 1)).toBe(7);
});

test('returns 0 when there are fewer categories than k', () => {
  expect(maxPlaylists([5, 5], 3)).toBe(0);
});

test('is limited by small categories', () => {
  // one big category cannot fill a playlist on its own
  expect(maxPlaylists([10, 1, 1], 2)).toBe(2);
});

test('uses every category evenly when they match', () => {
  expect(maxPlaylists([5, 5], 2)).toBe(5);
});

test('handles 100,000 large categories', () => {
  const categories = Array.from({ length: 100000 }, () => 1000000000);
  expect(maxPlaylists(categories, 100000)).toBe(1000000000);
});
