import countBlackBlocks = require('./index');

test('counts blocks around three black cells in the corner', () => {
  expect(countBlackBlocks(3, 3, [[0, 0], [0, 1], [1, 0]])).toEqual([1, 2, 0, 1, 0]);
});

test('returns only zero-black blocks when nothing is black', () => {
  expect(countBlackBlocks(3, 4, [])).toEqual([6, 0, 0, 0, 0]);
});

test('finds a fully black block', () => {
  expect(countBlackBlocks(2, 2, [[0, 0], [0, 1], [1, 0], [1, 1]])).toEqual([0, 0, 0, 0, 1]);
});

test('a middle cell touches four blocks', () => {
  expect(countBlackBlocks(3, 3, [[1, 1]])).toEqual([0, 4, 0, 0, 0]);
});

test('a corner cell touches only one block', () => {
  expect(countBlackBlocks(3, 3, [[2, 2]])).toEqual([3, 1, 0, 0, 0]);
});

test('handles a 100,000 × 100,000 grid without visiting every cell', () => {
  const black = [[0, 0], [99999, 99999], [50000, 50000], [50000, 50001]];
  const total = 99999 * 99999;
  // corners touch 1 block each; the middle pair shares 2 blocks and touches 2 more each
  expect(countBlackBlocks(100000, 100000, black)).toEqual([total - 8, 6, 2, 0, 0]);
});
