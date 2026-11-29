import formatText = require('./index');

test('frames a word that fills the width exactly', () => {
  expect(formatText(['abc'], ['LEFT'], 3)).toEqual(['*****', '*abc*', '*****']);
});

test('wraps words that do not fit and pads LEFT lines at the end', () => {
  expect(formatText(['hello world'], ['LEFT'], 7)).toEqual([
    '*********',
    '*hello  *',
    '*world  *',
    '*********',
  ]);
});

test('pads RIGHT lines at the start', () => {
  expect(formatText(['hello world'], ['RIGHT'], 7)).toEqual([
    '*********',
    '*  hello*',
    '*  world*',
    '*********',
  ]);
});

test('packs as many words as fit on each line', () => {
  expect(formatText(['a bb ccc dd'], ['LEFT'], 6)).toEqual([
    '********',
    '*a bb  *',
    '*ccc dd*',
    '********',
  ]);
});

test('starts each paragraph on a new line with its own alignment', () => {
  expect(formatText(['one two', 'three'], ['LEFT', 'RIGHT'], 8)).toEqual([
    '**********',
    '*one two *',
    '*   three*',
    '**********',
  ]);
});

test('ignores repeated spaces between words', () => {
  expect(formatText(['  hi   there '], ['LEFT'], 8)).toEqual([
    '**********',
    '*hi there*',
    '**********',
  ]);
});
