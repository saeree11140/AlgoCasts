import findMinInversions = require('./index');

test('can eliminate all inversions in the first example', () => {
  expect(findMinInversions([8, 5, 2])).toBe(0);
});

test('cannot eliminate the last inversion in the second example', () => {
  expect(findMinInversions([0, 8, 2, 4])).toBe(1);
});

test('never counts equal values as inversions', () => {
  expect(findMinInversions([7, 7, 7, 7])).toBe(0);
});

test('uses one common XOR bit even when groups prefer different settings', () => {
  expect(findMinInversions([0, 1, 3, 2])).toBe(1);
  expect(findMinInversions([0, 1, 536_870_913, 536_870_912])).toBe(1);
});

test('matches exhaustive XOR masks on small deterministic arrays', () => {
  let seed = 31;
  for (let run = 0; run < 40; run++) {
    const values = Array.from({ length: 8 }, () => {
      seed = (seed * 48271) % 2147483647;
      return seed % 16;
    });
    let best = Infinity;
    for (let mask = 0; mask < 16; mask++) {
      let inversions = 0;
      for (let i = 0; i < values.length; i++) {
        for (let j = i + 1; j < values.length; j++) {
          if ((values[i] ^ mask) > (values[j] ^ mask)) inversions++;
        }
      }
      best = Math.min(best, inversions);
    }
    expect(findMinInversions(values)).toBe(best);
  }
});

test('counts more than one billion unavoidable inversions', () => {
  const pattern = [1, 0, 0, 1];
  const values = Array.from({ length: 100_000 }, (_, index) => pattern[index % 4]);
  expect(findMinInversions(values)).toBe(1_250_000_000);
});
