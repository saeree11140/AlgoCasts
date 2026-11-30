import findMaximumEngagement = require('./index');

test('finds the maximum engagement for the sample circle', () => {
  expect(findMaximumEngagement([1, 3, 5, 3, 2])).toBe(14);
});

test('uses the first ball as both neighbors of the second ball', () => {
  expect(findMaximumEngagement([4, 9])).toBe(9);
});

test('uses both gaps between the first two balls before cheaper ones', () => {
  expect(findMaximumEngagement([3, 20, 9, 8, 1, 4])).toBe(54);
});

test('allows negative scores when all ball values are negative', () => {
  expect(findMaximumEngagement([-9, -4, -5, -2])).toBe(-10);
});

test('matches a search over all orders and gaps for a small circle', () => {
  const search = (remaining: number[], circle: number[]): number => {
    if (remaining.length === 0) return 0;
    let best = -Infinity;
    for (let i = 0; i < remaining.length; i++) {
      const value = remaining[i];
      const rest = [...remaining.slice(0, i), ...remaining.slice(i + 1)];
      if (circle.length === 0) {
        best = Math.max(best, search(rest, [value]));
      }
      for (let gap = 0; gap < circle.length; gap++) {
        const left = (gap + circle.length - 1) % circle.length;
        const score = Math.min(circle[left], circle[gap]);
        const next = [...circle.slice(0, gap), value, ...circle.slice(gap)];
        best = Math.max(best, score + search(rest, next));
      }
    }
    return best;
  };
  const values = [2, 0, 8, 3, -4, 7];
  expect(findMaximumEngagement(values)).toBe(search(values, []));
});

test('scores a large collection with many equally valuable balls', () => {
  const values = Array.from({ length: 200_000 }, (_, index) => 1 + index % 2);
  expect(findMaximumEngagement(values)).toBe(399_998);
});
