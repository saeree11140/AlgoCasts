import minTransitions = require('./index');

test('takes one swap for the FastPrep example', () => {
  expect(minTransitions([1, 0, 1, 0, 1])).toBe(1);
});

test('needs zero swaps when one transition is already optimal', () => {
  expect(minTransitions([0, 0, 1, 1])).toBe(0);
});

test('needs zero swaps when the bits are all equal', () => {
  expect(minTransitions([1, 1, 1])).toBe(0);
});

test('can choose the target with ones before zeros', () => {
  expect(minTransitions([1, 1, 1, 0, 1, 0])).toBe(1);
});

test('reports the number of swaps even when the final array has fewer transitions', () => {
  expect(minTransitions([0, 1, 0, 1, 0, 1, 0, 1])).toBe(2);
});

test('handles the empty array and a single bit', () => {
  expect(minTransitions([])).toBe(0);
  expect(minTransitions([0])).toBe(0);
});

test('processes a long array of alternating bits', () => {
  const bits = Array.from({ length: 100000 }, (_, index) => index % 2);
  expect(minTransitions(bits)).toBe(25000);
});
