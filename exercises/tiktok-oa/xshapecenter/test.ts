import largestXShapeCenter = require('./index');

test('finds the only size 3 X-shape', () => {
  const matrix = [
    [1, 0, 1, 0, 0, 0, 1],
    [0, 1, 0, 1, 0, 1, 0],
    [1, 0, 1, 0, 1, 0, 0],
    [0, 1, 0, 1, 0, 1, 0],
    [1, 0, 1, 0, 0, 0, 1],
  ];
  expect(largestXShapeCenter(matrix)).toEqual([2, 4]);
});

test('prefers a size 2 X-shape over single cells', () => {
  expect(largestXShapeCenter([[1, 0, 1], [0, 1, 0], [1, 0, 1]])).toEqual([1, 1]);
});

test('breaks ties by smallest row, then smallest column', () => {
  expect(largestXShapeCenter([[1, 1], [1, 1]])).toEqual([0, 0]);
});

test('returns the only 1 in a matrix of zeros', () => {
  expect(largestXShapeCenter([[0, 0, 0], [0, 0, 1]])).toEqual([1, 2]);
});

test('needs all four rays to be full', () => {
  // [1, 1] is missing its down-right cell, so only size 1 shapes exist
  expect(largestXShapeCenter([[1, 0, 1], [0, 1, 0], [1, 0, 0]])).toEqual([0, 0]);
});

test('handles a single row', () => {
  expect(largestXShapeCenter([[0, 1, 1]])).toEqual([0, 1]);
});

test('finds the top-left center of the largest X in a 100 × 100 grid of ones', () => {
  const matrix = Array.from({ length: 100 }, () => new Array<number>(100).fill(1));
  expect(largestXShapeCenter(matrix)).toEqual([49, 49]);
});
