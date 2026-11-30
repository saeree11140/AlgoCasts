import videoIDGeneration = require('./index');

test('returns the prefix lengths in the FastPrep example', () => {
  expect(videoIDGeneration('064819848398', ['088', '364', '07'])).toEqual([7, 10, -1]);
});

test('counts unused leading digits as part of the prefix', () => {
  expect(videoIDGeneration('900124', ['12', '0', '90'])).toEqual([5, 2, 2]);
});

test('requires the full multiplicity of each digit', () => {
  expect(videoIDGeneration('0120', ['000', '00', '2', '20'])).toEqual([-1, 4, 3, 3]);
});

test('accepts any permutation of the target digits', () => {
  expect(videoIDGeneration('123', ['123', '321', '231'])).toEqual([3, 3, 3]);
});

test('handles a stream with just one digit', () => {
  expect(videoIDGeneration('0', ['0', '00', '1'])).toEqual([1, -1, -1]);
});

test('needs zero characters for an empty target', () => {
  expect(videoIDGeneration('00123', ['', '3'])).toEqual([0, 5]);
});

test('handles 20,000 distinct queries on a 100,000-digit stream', () => {
  const stream = '012345678'.repeat(11111) + '9';
  const targets = Array.from({ length: 20000 }, (_, index) => {
    // Encode the query index as different multiplicities of digits 1 through 5.
    const counts = index.toString().padStart(5, '0');
    return [...counts].map((count, digit) => String(digit + 1).repeat(Number(count))).join('') + '9';
  });
  expect(videoIDGeneration(stream, targets)).toEqual(new Array<number>(20000).fill(100000));
});
