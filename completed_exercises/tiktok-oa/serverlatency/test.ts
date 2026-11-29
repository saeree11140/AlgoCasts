import minAdditionalLatency = require('./index');

test('equalizes a tree of 7 servers with 3 extra latency', () => {
  expect(minAdditionalLatency(7, [3, 1, 2, 1, 5, 4])).toBe(3);
});

test('raises the lighter side of a 3 server tree', () => {
  expect(minAdditionalLatency(3, [10, 5])).toBe(5);
});

test('returns 0 for a single server', () => {
  expect(minAdditionalLatency(1, [])).toBe(0);
});

test('returns 0 when all paths already match', () => {
  expect(minAdditionalLatency(7, [2, 3, 1, 1, 0, 0])).toBe(0);
});

test('raises a shared edge instead of every leaf edge', () => {
  // left leaves need 5 more each; adding 5 once on edge 0 → 1 covers both
  expect(minAdditionalLatency(7, [0, 5, 1, 1, 1, 1])).toBe(5);
});

test('handles a tree of 131,071 servers', () => {
  const n = 131071;
  const latency = new Array<number>(n - 1).fill(1);
  latency[n - 2] = 2;
  // the last leaf is 1 heavier; each of its 16 ancestors raises its other side by 1
  expect(minAdditionalLatency(n, latency)).toBe(16);
});
