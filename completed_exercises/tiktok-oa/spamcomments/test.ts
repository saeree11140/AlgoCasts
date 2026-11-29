import getSpamComments = require('./index');

test('flags comments with two keywords', () => {
  const comments = ['viral tricks to boost', 'Great viral tips', 'boost views and go viral'];
  expect(getSpamComments(comments, ['viral', 'boost'])).toEqual(['spam', 'not_spam', 'spam']);
});

test('needs two matches, not two different keywords in the list', () => {
  const comments = ['The sun is bright', 'Blockbuster bonanza'];
  expect(getSpamComments(comments, ['bright', 'bonanza', 'paid'])).toEqual(['not_spam', 'not_spam']);
});

test('counts a repeated keyword every time', () => {
  expect(getSpamComments(['free free stuff'], ['free'])).toEqual(['spam']);
});

test('matches keywords without caring about case', () => {
  expect(getSpamComments(['VIRAL and Viral'], ['viRal'])).toEqual(['spam']);
});

test('matches whole words only', () => {
  expect(getSpamComments(['boosted viral views'], ['boost', 'viral'])).toEqual(['not_spam']);
});

test('does not double count duplicate keywords or extra spaces', () => {
  expect(getSpamComments(['  viral   now '], ['viral', 'viral', 'VIRAL'])).toEqual(['not_spam']);
});

test('handles long comments and many keywords', () => {
  const letters = (i: number) => i.toString(26).split('').map(c => String.fromCharCode(97 + parseInt(c, 26))).join('');
  const keywords = Array.from({ length: 100000 }, (_, i) => `spam${letters(i)}`);
  const clean = 'hello '.repeat(16000);
  // "spama" and "spamb" are keywords 0 and 1
  expect(getSpamComments([clean, `${clean}SPAMA spamb`], keywords)).toEqual(['not_spam', 'spam']);
});
