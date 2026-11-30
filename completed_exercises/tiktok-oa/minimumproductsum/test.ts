import findMinimumSum = require('./index');

test('matches the published minimum for a mixed array', () => {
  expect(findMinimumSum([1, 10, 2, 7, 10, 6, 6])).toBe(127);
});

test('has no adjacent product for one element', () => {
  expect(findMinimumSum([9])).toBe(0);
});

test('places the smallest of three values between the other two', () => {
  expect(findMinimumSum([3, 1, 5])).toBe(8);
});

test('finds the optimum for an even number of distinct values', () => {
  expect(findMinimumSum([3, 1, 4, 2])).toBe(12);
});

test('matches exhaustive permutations of small arrays', () => {
  let seed = 43;
  const bestFrom = (remaining: number[], previous: number): number => {
    if (remaining.length === 0) return 0;
    let best = Infinity;
    for (let i = 0; i < remaining.length; i++) {
      const rest = remaining.slice(0, i).concat(remaining.slice(i + 1));
      best = Math.min(best, previous * remaining[i] + bestFrom(rest, remaining[i]));
    }
    return best;
  };

  for (let trial = 0; trial < 25; trial++) {
    const arr = Array.from({ length: 2 + (trial % 6) }, () => {
      seed = (seed * 48271) % 2147483647;
      return 1 + (seed % 25);
    });
    expect(findMinimumSum(arr)).toBe(bestFrom(arr, 0));
  }
});

test('keeps large sums exact for 200,000 values', () => {
  expect(findMinimumSum(Array(200000).fill(100000))).toBe(1999990000000000);
});
