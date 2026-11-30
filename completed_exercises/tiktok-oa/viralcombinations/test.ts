import countViralCombinations = require('./index');

const engagementFor = (viralLetters: string): number[] =>
  Array.from({ length: 26 }, (_, index) => Number(viralLetters.includes(String.fromCharCode(97 + index))));

test('includes abc when its two non-viral segments equal the limit', () => {
  expect(countViralCombinations('abc', engagementFor('bd'), 2)).toBe(6);
});

test('counts 14 qualifying substrings of stream in the published example', () => {
  expect(countViralCombinations('stream', engagementFor('beg'), 2)).toBe(14);
});

test('counts matching substring text only once', () => {
  expect(countViralCombinations('abab', engagementFor('a'), 1)).toBe(5);
});

test('allows only entirely viral substrings at a zero limit', () => {
  expect(countViralCombinations('abacaba', engagementFor('ab'), 0)).toBe(5);
});

test('counts every distinct substring when all characters are viral', () => {
  expect(countViralCombinations('banana', engagementFor('abn'), 6)).toBe(15);
});

test('excludes the empty substring when no character qualifies', () => {
  expect(countViralCombinations('abc', engagementFor(''), 0)).toBe(0);
});

test('agrees with a set of valid substrings on small random videos', () => {
  let seed = 153;
  const randomInt = (limit: number): number => {
    seed = (seed * 48271) % 2147483647;
    return seed % limit;
  };

  for (let trial = 0; trial < 100; trial++) {
    const size = 1 + randomInt(12);
    const video = Array.from({ length: size }, () => String.fromCharCode(97 + randomInt(5))).join('');
    const engagement = Array.from({ length: 26 }, () => randomInt(2));
    const k = randomInt(size + 1);
    const expected = new Set<string>();

    for (let left = 0; left < size; left++) {
      let nonViral = 0;
      for (let right = left; right < size; right++) {
        nonViral += 1 - engagement[video.charCodeAt(right) - 97];
        if (nonViral > k) break;
        expected.add(video.slice(left, right + 1));
      }
    }

    expect(countViralCombinations(video, engagement, k)).toBe(expected.size);
  }
});

test('counts distinct substrings of a 1,500-character video', () => {
  let seed = 73;
  const video = Array.from({ length: 1500 }, () => {
    seed = (seed * 48271) % 2147483647;
    return String.fromCharCode(97 + seed % 26);
  }).join('');
  // The total number of substrings minus the LCPs of adjacent sorted suffixes.
  expect(countViralCombinations(video, new Array<number>(26).fill(1), 1)).toBe(1123298);
});
