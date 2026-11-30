import maximizeEfficiencyProduct = require('./index');

test('uses all five positions in the FastPrep example', () => {
  expect(maximizeEfficiencyProduct([6, 1, 2, 8, 1])).toBe(96);
});

test('uses the five largest values when every score is positive', () => {
  expect(maximizeEfficiencyProduct([1, 9, 2, 8, 3, 7, 6])).toBe(9072);
});

test('uses two negative scores when their product pays off', () => {
  expect(maximizeEfficiencyProduct([-10, -9, 1, 2, 3, 4])).toBe(2160);
});

test('can choose four negative scores with one positive score', () => {
  expect(maximizeEfficiencyProduct([-10, -9, -8, -7, -6, 4, 5])).toBe(25200);
});

test('returns the least negative product when all choices are negative', () => {
  expect(maximizeEfficiencyProduct([-6, -5, -4, -3, -2, -1])).toBe(-120);
});

test('chooses zero over a negative result', () => {
  expect(maximizeEfficiencyProduct([-9, -8, -7, -6, -5, 0])).toBe(0);
  expect(maximizeEfficiencyProduct([-3, -2, -1, 0, 1])).toBe(0);
});

test('keeps all digits of the product for 100,000 scores', () => {
  expect(maximizeEfficiencyProduct(new Array<number>(100000).fill(1000))).toBe(1000000000000000);
});
