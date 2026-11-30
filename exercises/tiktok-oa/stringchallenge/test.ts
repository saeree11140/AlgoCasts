import stringChallenge = require('./index');

test('can make the first example a single run of three letters', () => {
  expect(stringChallenge('aca')).toBe(2);
});

test('pairs neighboring letters in the second example', () => {
  expect(stringChallenge('abcdef')).toBe(3);
});

test('repairs the alternating caption in the third example', () => {
  expect(stringChallenge('abab')).toBe(2);
});

test('keeps an already valid caption with uneven run lengths', () => {
  expect(stringChallenge('aaabb')).toBe(0);
});

test('does not wrap around the alphabet', () => {
  expect(stringChallenge('az')).toBe(25);
});

test('uses a mix of pairs and triples for 100,000 letters', () => {
  const caption = 'ab'.repeat(50000);
  expect(stringChallenge(caption)).toBe(33334);
});
