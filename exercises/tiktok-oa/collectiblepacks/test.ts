import cardPackets = require('./index');

test('adds four cards in the first FastPrep example', () => {
  expect(cardPackets([4, 7, 5, 11, 15])).toBe(4);
});

test('adds two cards in the second FastPrep example', () => {
  expect(cardPackets([3, 8, 7, 6, 4])).toBe(2);
});

test('adds four cards in the third FastPrep example', () => {
  expect(cardPackets([3, 9, 7, 6, 5, 2])).toBe(4);
});

test('adds nothing when an odd number of identical packs already works', () => {
  expect(cardPackets([3, 9, 15])).toBe(0);
});

test('chooses three packs when that costs fewer cards than two packs', () => {
  expect(cardPackets([3, 9, 5])).toBe(1);
});

test('can create two matching packs from one card', () => {
  expect(cardPackets([1])).toBe(1);
});

test('handles many types near the maximum inventory count', () => {
  const types = Array.from({ length: 100000 }, (_, index) => 499 + index % 2);
  expect(cardPackets(types)).toBe(50000);
});
