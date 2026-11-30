import calculateValidity = require('./index');

test('finds a zero-validity triple in the first published example', () => {
  expect(calculateValidity([2, 3, 1, 4])).toBe(0);
});

test('matches the positive validity in the second published example', () => {
  expect(calculateValidity([1, 2, 4])).toBe(1);
});

test('can skip interior positions when choosing a triple', () => {
  expect(calculateValidity([1, 7, 11, 21, 44])).toBe(0);
});

test('keeps the answer exact for large values with fractional mean', () => {
  expect(calculateValidity([1, 500000000, 1000000000])).toBe(1);
});

test('checks triples whose median is not the original middle position', () => {
  expect(calculateValidity([41, 8, 2])).toBe(27);
});

test('handles 1,000 elements without an arithmetic progression', () => {
  const arr = Array.from({ length: 1000 }, (_, i) => 1 + parseInt(i.toString(2), 3));
  expect(calculateValidity(arr)).toBe(1);
});
