import findGoodSubarray = require('./index');

test('finds the three-element subarray from the FastPrep example', () => {
  expect(findGoodSubarray([1, 3, 4, 3, 1], 6)).toBe(3);
});

test('returns minus one when the best product only equals the threshold', () => {
  expect(findGoodSubarray([2, 2, 2], 6)).toBe(-1);
});

test('returns the longest qualifying segment instead of the first one found', () => {
  expect(findGoodSubarray([9, 1, 3, 3, 3], 8)).toBe(3);
});

test('accepts one metric if that metric exceeds the threshold', () => {
  expect(findGoodSubarray([7], 6)).toBe(1);
});

test('uses the complete span when repeated minima surround a larger metric', () => {
  expect(findGoodSubarray([5, 5, 8, 5, 5], 24)).toBe(5);
});

test('matches direct enumeration on short arrays', () => {
  let seed = 7485;
  for (let trial = 0; trial < 150; trial++) {
    const values = Array.from({ length: 1 + trial % 12 }, () => {
      seed = (seed * 48271) % 2147483647;
      return 1 + seed % 30;
    });
    const limit = 1 + seed % 200;
    let expected = -1;
    for (let start = 0; start < values.length; start++) {
      let minimum = Infinity;
      for (let end = start; end < values.length; end++) {
        minimum = Math.min(minimum, values[end]);
        const length = end - start + 1;
        if (minimum * length > limit) expected = Math.max(expected, length);
      }
    }
    expect(findGoodSubarray(values, limit)).toBe(expected);
  }
});

test('finds an eligible span separated from a long prefix of low values', () => {
  const values = [...Array<number>(50000).fill(1), ...Array<number>(50000).fill(10 ** 9)];
  expect(findGoodSubarray(values, 10 ** 9)).toBe(50000);
});
