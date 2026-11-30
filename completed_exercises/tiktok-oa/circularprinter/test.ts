import getTime = require('./index');

test('prints BZA in four seconds in the published example', () => {
  expect(getTime('BZA')).toBe(4);
});

test('prints AZGB in thirteen seconds in the first sample case', () => {
  expect(getTime('AZGB')).toBe(13);
});

test('prints ZNMD in twenty-three seconds in the second sample case', () => {
  expect(getTime('ZNMD')).toBe(23);
});

test('takes no time to print repeated letters at the initial position', () => {
  expect(getTime('AAA')).toBe(0);
});

test('wraps backward one step from A to Z', () => {
  expect(getTime('Z')).toBe(1);
});

test('uses either direction for a letter halfway around the wheel', () => {
  expect(getTime('NN')).toBe(13);
});

test('handles 100,000 alternating letters across the wrap', () => {
  expect(getTime('AZ'.repeat(50000))).toBe(99999);
});
