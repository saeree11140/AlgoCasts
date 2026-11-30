import maxSharedCategories = require('./index');

test('finds four common categories in the first FastPrep example', () => {
  expect(maxSharedCategories([4, 2, 6, 8])).toBe(4);
});

test('finds one common category in the second FastPrep example', () => {
  expect(maxSharedCategories([3, 2, 5])).toBe(1);
});

test('finds eight common categories in the third FastPrep example', () => {
  expect(maxSharedCategories([4, 8, 2, 16])).toBe(8);
});

test('counts users with identical category totals separately', () => {
  expect(maxSharedCategories([24, 25, 24])).toBe(24);
});

test('finds a divisor that is not itself a category total', () => {
  expect(maxSharedCategories([20, 30])).toBe(10);
});

test('uses every allowed category count at the input size limit', () => {
  const categories = Array.from({ length: 10000 }, (_, index) => index + 1);
  expect(maxSharedCategories(categories)).toBe(5000);
});
