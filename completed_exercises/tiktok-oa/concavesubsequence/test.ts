import maxLength = require('./index');

test('finds a length-three subsequence in the first example', () => {
  expect(maxLength([4, 2, 6, 5, 3, 1])).toBe(3);
});

test('can omit a bigger value between the endpoints in the second example', () => {
  expect(maxLength([3, 1, 5, 2, 4])).toBe(4);
});

test('returns two for the increasing permutation in the third example', () => {
  expect(maxLength([1, 2, 3, 4, 5])).toBe(2);
});

test('accepts the lone value in a one-element permutation', () => {
  expect(maxLength([1])).toBe(1);
});

test('matches a direct evaluation of all endpoint pairs in small permutations', () => {
  let seed = 13;
  for (let run = 0; run < 40; run++) {
    const values = Array.from({ length: 8 }, (_, index) => index + 1);
    for (let i = values.length - 1; i > 0; i--) {
      seed = (seed * 48271) % 2147483647;
      const j = seed % (i + 1);
      [values[i], values[j]] = [values[j], values[i]];
    }
    let expected = 1;
    for (let left = 0; left < values.length; left++) {
      for (let right = left + 1; right < values.length; right++) {
        const limit = Math.min(values[left], values[right]);
        const inside = values.slice(left + 1, right).filter(value => value < limit).length;
        expected = Math.max(expected, inside + 2);
      }
    }
    expect(maxLength(values)).toBe(expected);
  }
});

test('handles long permutations with either order of the endpoints', () => {
  const n = 100_000;
  const values = Array.from({ length: n }, (_, index) => n - index);
  expect(maxLength(values)).toBe(2);
  const largest = values.shift()!;
  values.push(largest);
  expect(maxLength(values)).toBe(n);
});
