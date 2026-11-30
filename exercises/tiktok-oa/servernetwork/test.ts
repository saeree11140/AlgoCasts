import minCostToConnectServers = require('./index');

test('connects the three servers in the FastPrep example at cost three', () => {
  expect(minCostToConnectServers([2, 4, 8], [6, 10, 9])).toBe(3);
});

test('takes the smaller coordinate difference for a pair of servers', () => {
  expect(minCostToConnectServers([1, 9], [5, 7])).toBe(2);
});

test('finds a cheap connection between neighbors only in y order', () => {
  expect(minCostToConnectServers([0, 10, 20], [0, 100, 1])).toBe(11);
});

test('uses zero-cost connections along either shared coordinate', () => {
  expect(minCostToConnectServers([1, 1, 5], [2, 8, 8])).toBe(0);
});

test('treats servers at the same point as separate connectable servers', () => {
  expect(minCostToConnectServers([1, 1, 4], [1, 1, 6])).toBe(3);
});

test('agrees with a complete-graph MST on small random grids', () => {
  let seed = 101;
  const coordinate = (): number => {
    seed = (seed * 48271) % 2147483647;
    return seed % 19;
  };

  for (let trial = 0; trial < 80; trial++) {
    const size = 2 + trial % 8;
    const x = Array.from({ length: size }, coordinate);
    const y = Array.from({ length: size }, coordinate);
    const used = new Array<boolean>(size).fill(false);
    const closest = new Array<number>(size).fill(Infinity);
    closest[0] = 0;
    let total = 0;

    for (let joined = 0; joined < size; joined++) {
      let next = -1;
      for (let server = 0; server < size; server++) {
        if (!used[server] && (next === -1 || closest[server] < closest[next])) next = server;
      }
      used[next] = true;
      total += closest[next];
      for (let server = 0; server < size; server++) {
        const cost = Math.min(Math.abs(x[next] - x[server]), Math.abs(y[next] - y[server]));
        closest[server] = Math.min(closest[server], cost);
      }
    }

    expect(minCostToConnectServers(x, y)).toBe(total);
  }
});

test('connects 100,000 servers with unit-cost links', () => {
  const x = Array.from({ length: 100000 }, (_, index) => 2 * index);
  const y = Array.from({ length: 100000 }, (_, index) => 100000 - index);
  expect(minCostToConnectServers(x, y)).toBe(99999);
});
