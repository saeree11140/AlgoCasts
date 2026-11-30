import calculateContentStrength = require('./index');

test('counts the wraparound consonant pair in the FastPrep example', () => {
  expect(calculateContentStrength('bac')).toBe(3);
});

test('counts all rotations in the source illustration with three different consonants', () => {
  expect(calculateContentStrength('yxz')).toBe(9);
});

test('counts nothing in a clip with vowels only', () => {
  expect(calculateContentStrength('aeiou')).toBe(0);
});

test('combines the consonant runs at the ends without counting duplicate text', () => {
  expect(calculateContentStrength('bbabb')).toBe(4);
});

test('stops after one circuit and deduplicates periodic rotations', () => {
  expect(calculateContentStrength('bcbcbc')).toBe(12);
});

test('returns zero for an empty clip', () => {
  expect(calculateContentStrength('')).toBe(0);
});

test('matches direct enumeration on small circular clips', () => {
  let seed = 9123;

  for (let trial = 0; trial < 120; trial++) {
    const length = (trial % 12) + 1;
    const alphabet = trial % 2 === 0 ? 'bcyz' : 'abcyz';
    let clip = '';
    for (let index = 0; index < length; index++) {
      seed = (seed * 48271) % 2147483647;
      clip += alphabet[seed % alphabet.length];
    }

    const doubled = clip + clip;
    const substrings = new Set<string>();
    for (let start = 0; start < length; start++) {
      for (let size = 1; size <= length; size++) {
        const candidate = doubled.slice(start, start + size);
        if (!/[aeiou]/.test(candidate)) substrings.add(candidate);
      }
    }
    expect(calculateContentStrength(clip)).toBe(substrings.size);
  }
});

test('counts a long all-consonant clip by length without enumerating positions', () => {
  expect(calculateContentStrength('b'.repeat(100000))).toBe(100000);
});
