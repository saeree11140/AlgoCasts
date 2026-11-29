import minimumModelCosts = require('./index');

test('solves the first example', () => {
  expect(minimumModelCosts([3, 5, 2, 7, 6], ['10', '11', '01', '00', '11'])).toEqual([5, 10, 16, -1, -1]);
});

test('picks a "11" model when it is cheaper than a pair', () => {
  expect(minimumModelCosts([4, 2, 3], ['11', '01', '10'])).toEqual([4, 9, -1]);
});

test('picks a pair when it is cheaper than a "11" model', () => {
  expect(minimumModelCosts([10, 1, 1], ['11', '01', '10'])).toEqual([2, 12, -1]);
});

test('returns all -1 when one feature is never supported', () => {
  expect(minimumModelCosts([1, 2, 3], ['01', '01', '00'])).toEqual([-1, -1, -1]);
});

test('matches a brute force search on small inputs', () => {
  let seed = 7;
  const random = (limit: number) => {
    seed = (seed * 48271) % 2147483647;
    return seed % limit;
  };
  const kinds = ['00', '01', '10', '11'];
  for (let round = 0; round < 200; round++) {
    const n = 1 + random(8);
    const cost = Array.from({ length: n }, () => 1 + random(20));
    const features = Array.from({ length: n }, () => kinds[random(4)]);
    const expected = new Array<number>(n).fill(-1);
    for (let mask = 1; mask < 1 << n; mask++) {
      let a = 0;
      let b = 0;
      let total = 0;
      for (let i = 0; i < n; i++) {
        if (!(mask & (1 << i))) continue;
        total += cost[i];
        if (features[i][1] === '1') a++;
        if (features[i][0] === '1') b++;
      }
      for (let k = 1; k <= Math.min(a, b); k++) {
        if (expected[k - 1] === -1 || total < expected[k - 1]) expected[k - 1] = total;
      }
    }
    expect(minimumModelCosts(cost, features)).toEqual(expected);
  }
});

test('handles 100,000 models with large costs', () => {
  const n = 100000;
  const cost = Array.from({ length: n }, () => 1000000000);
  const features = Array.from({ length: n }, () => '11');
  const result = minimumModelCosts(cost, features);
  expect(result.length).toBe(n);
  expect(result[n - 1]).toBe(1000000000 * n);
});
