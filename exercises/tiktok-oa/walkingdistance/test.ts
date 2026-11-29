import computeWalkingDistance = require('./index');

test('walks to one station and flies the rest', () => {
  expect(computeWalkingDistance(15, [5])).toBe(5);
});

test('walks between two stations', () => {
  expect(computeWalkingDistance(25, [5, 20])).toBe(10);
});

test('walks the whole way with no stations', () => {
  expect(computeWalkingDistance(12, [])).toBe(12);
});

test('uses a station at the current position without walking', () => {
  expect(computeWalkingDistance(20, [0, 10])).toBe(0);
});

test('skips stations that are already behind', () => {
  // walk 5, fly to 15, stations 8 and 12 are behind, walk 10 to 25, fly to 35
  expect(computeWalkingDistance(30, [25, 12, 8, 5])).toBe(15);
});

test('does not walk past the target to reach a station', () => {
  expect(computeWalkingDistance(8, [20])).toBe(8);
});

test('returns 0 when the target is the start', () => {
  expect(computeWalkingDistance(0, [3])).toBe(0);
});

test('handles 100,000 stations', () => {
  const stations = Array.from({ length: 100000 }, (_, i) => i * 11 + 1);
  // every round walks 1 unit and flies 10
  expect(computeWalkingDistance(1100000, stations)).toBe(100000);
});
