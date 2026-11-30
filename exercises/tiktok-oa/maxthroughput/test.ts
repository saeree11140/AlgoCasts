import calculateMaxProcessingThroughput = require('./index');

test('allows self-handoffs at independent servers', () => {
  expect(calculateMaxProcessingThroughput([0, 1, 2])).toBe(3);
});

test('uses the higher-scoring direction in a two-server cycle', () => {
  expect(calculateMaxProcessingThroughput([2, 1, 0])).toBe(3);
});

test('selects non-overlapping handoffs on the four-server cycle', () => {
  expect(calculateMaxProcessingThroughput([3, 0, 1, 2])).toBe(4);
});

test('skips a cycle edge when incoming handoffs score more', () => {
  expect(calculateMaxProcessingThroughput([1, 0, 0, 1])).toBe(5);
});

test('locks a self-handoff server against incoming handoffs', () => {
  expect(calculateMaxProcessingThroughput([0, 0, 0])).toBe(2);
});

test('agrees with exhaustive selection on small networks', () => {
  let seed = 83;

  for (let trial = 0; trial < 80; trial++) {
    const size = 1 + (trial % 9);
    const tasks = Array.from({ length: size }, () => {
      seed = (seed * 48271) % 2147483647;
      return seed % size;
    });

    const bestFrom = (server: number, used: number): number => {
      if (server === size) return 0;
      const skip = bestFrom(server + 1, used);
      const endpoints = (1 << server) | (1 << tasks[server]);
      if (used & endpoints) return skip;
      return Math.max(skip, server + bestFrom(server + 1, used | endpoints));
    };

    expect(calculateMaxProcessingThroughput(tasks)).toBe(bestFrom(0, 0));
  }
});

test('handles a 200,000-server chain', () => {
  const tasks = Array.from({ length: 200000 }, (_, server) => Math.max(0, server - 1));
  expect(calculateMaxProcessingThroughput(tasks)).toBe(10000000000);
});

test('handles a 200,000-server cycle including its closing handoff', () => {
  const tasks = Array.from({ length: 200000 }, (_, server) => (server + 1) % 200000);
  expect(calculateMaxProcessingThroughput(tasks)).toBe(10000000000);
});
