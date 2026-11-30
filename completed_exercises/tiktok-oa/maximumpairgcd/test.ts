import findPairWithMaximumGCD = require('./index');

test('finds the largest divisor in the first FastPrep example', () => {
  expect(findPairWithMaximumGCD([1, 2, 3, 4, 8, 9])).toBe(4);
});

test('finds a maximum of one in the second FastPrep example', () => {
  expect(findPairWithMaximumGCD([1, 2, 3, 5])).toBe(1);
});

test('allows equal values at different indices', () => {
  expect(findPairWithMaximumGCD([19, 97, 97, 211])).toBe(97);
});

test('finds a shared divisor absent from the input', () => {
  expect(findPairWithMaximumGCD([12, 15, 20, 35])).toBe(5);
});

test('handles a sparse set of values near the signed 32-bit limit', () => {
  expect(findPairWithMaximumGCD([2147483647, 2147483646, 1073741823])).toBe(1073741823);
});

test('matches direct pairwise checks on small arrays', () => {
  const gcd = (first: number, second: number): number => {
    while (second !== 0) [first, second] = [second, first % second];
    return first;
  };
  let seed = 5921;
  for (let trial = 0; trial < 100; trial++) {
    const values = Array.from({ length: 2 + trial % 12 }, () => {
      seed = (seed * 48271) % 2147483647;
      return 1 + seed % 100000;
    });
    let expected = 1;
    for (let first = 0; first < values.length; first++) {
      for (let second = first + 1; second < values.length; second++) {
        expected = Math.max(expected, gcd(values[first], values[second]));
      }
    }
    expect(findPairWithMaximumGCD(values)).toBe(expected);
  }
});

test('finds the largest shared divisor in a long array of distinct numbers', () => {
  const values = Array.from({ length: 100000 }, (_, index) => index + 1);
  expect(findPairWithMaximumGCD(values)).toBe(50000);
});
