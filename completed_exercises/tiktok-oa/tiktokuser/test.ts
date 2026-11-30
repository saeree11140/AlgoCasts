import tiktokUser = require('./index');

test('counts all nine completions of the original example', () => {
  expect(tiktokUser([0, 0, 1])).toBe(9);
});

test('allows zero as a replacement between equal endpoints', () => {
  expect(tiktokUser([1, 0, 1])).toBe(3);
});

test('returns zero when a gap cannot span the endpoint difference', () => {
  expect(tiktokUser([1, 0, 4])).toBe(0);
});

test('counts independent unknowns around negative known values', () => {
  expect(tiktokUser([0, -2, 0, -4, 0])).toBe(9);
});

test('multiplies the choices for separate interior gaps', () => {
  expect(tiktokUser([2, 0, 1, 0, 2])).toBe(4);
});

test('rejects adjacent known values that are two apart', () => {
  expect(tiktokUser([2, 4])).toBe(0);
});

test('agrees with enumerating local assignments of small arrays', () => {
  let seed = 191;

  for (let trial = 0; trial < 60; trial++) {
    const size = 1 + (trial % 7);
    const arr = Array.from({ length: size }, () => {
      seed = (seed * 48271) % 2147483647;
      return seed % 7 - 3;
    });
    if (!arr.some(value => value !== 0)) arr[0] = 1;
    const anchor = arr.find(value => value !== 0)!;

    const countFrom = (index: number, previous: number): number => {
      if (index === size) return 1;
      const min = index === 0 ? anchor - size : previous - 1;
      const max = index === 0 ? anchor + size : previous + 1;
      if (arr[index] !== 0) {
        return arr[index] >= min && arr[index] <= max ? countFrom(index + 1, arr[index]) : 0;
      }

      let count = 0;
      for (let value = min; value <= max; value++) count += countFrom(index + 1, value);
      return count;
    };

    expect(tiktokUser(arr)).toBe(countFrom(0, 0));
  }
});

test('counts a 99,998-position interior gap modulo 10^9 + 7', () => {
  const arr = new Array<number>(100000).fill(0);
  arr[0] = 1;
  arr[arr.length - 1] = 1;
  // The middle coefficient of (1 + x + x^2)^99999 is 729359992 modulo 10^9 + 7.
  expect(tiktokUser(arr)).toBe(729359992);
});
