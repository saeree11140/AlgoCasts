import maximizeProcessingPower = require('./index');

test('gets the corrected total of 16 in the first example', () => {
  expect(maximizeProcessingPower([1, 3, 9, 2, 3])).toBe(16);
});

test('takes every analyzer with power 3 or 5 in the second example', () => {
  expect(maximizeProcessingPower([3, 3, 5, 5, 2, 2, 5])).toBe(21);
});

test('takes all analyzers when no powers differ by one', () => {
  expect(maximizeProcessingPower([8, 5, 1, 5])).toBe(19);
});

test('takes the only analyzer', () => {
  expect(maximizeProcessingPower([7])).toBe(7);
});

test('combines two power levels when both together beat the middle level', () => {
  expect(maximizeProcessingPower([4, 4, 4, 5, 5, 6])).toBe(18);
});

test('handles 100,000 distinct consecutive powers', () => {
  const powers = Array.from({ length: 100000 }, (_, index) => index + 1);
  expect(maximizeProcessingPower(powers)).toBe(2500050000);
});

test('returns the full total for 100,000 identical analyzers', () => {
  const powers = new Array<number>(100000).fill(100000);
  expect(maximizeProcessingPower(powers)).toBe(10000000000);
});
