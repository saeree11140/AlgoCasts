import maximumValue = require('./index');

test('reaches the published maximum after multiple appends', () => {
  expect(maximumValue([8, 2, 4, 12, 1])).toBe(14);
});

test('keeps the largest original element when no append improves it', () => {
  expect(maximumValue([1, 2, 3])).toBe(3);
});

test('avoids combining values from disconnected parts of the original array', () => {
  expect(maximumValue([1, 3, 6])).toBe(6);
});

test('keeps zero when every suffix XOR is zero', () => {
  expect(maximumValue([0])).toBe(0);
});

test('matches exhaustive subarray XOR on small inputs', () => {
  let seed = 129;
  for (let trial = 0; trial < 55; trial++) {
    const arr = Array.from({ length: 1 + (trial % 16) }, () => {
      seed = (seed * 48271) % 2147483647;
      return seed % 1024;
    });
    let best = 0;
    for (let start = 0; start < arr.length; start++) {
      let xor = 0;
      for (let end = start; end < arr.length; end++) {
        xor ^= arr[end];
        best = Math.max(best, xor);
      }
    }
    expect(maximumValue(arr)).toBe(best);
  }
});

test('handles 100,000 values and the largest supported bit', () => {
  const arr = Array(100000).fill(536870911);
  arr[1000] = 536870912;
  expect(maximumValue(arr)).toBe(1073741823);
});
