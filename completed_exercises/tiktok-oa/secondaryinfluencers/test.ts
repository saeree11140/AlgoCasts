import getSecondaryInfluencerSum = require('./index');

test('marks every node on the only diameter in the first example', () => {
  expect(getSecondaryInfluencerSum(4, [1, 1, 2], [2, 3, 4])).toBe(0);
});

test('counts influencer four in the second example', () => {
  expect(getSecondaryInfluencerSum(6, [1, 1, 1, 2, 3], [2, 3, 4, 5, 6])).toBe(4);
});

test('marks the union of diameters in the third example', () => {
  expect(getSecondaryInfluencerSum(5, [1, 1, 2, 2], [2, 3, 4, 5])).toBe(0);
});

test('marks all leaves of a star as primary', () => {
  expect(getSecondaryInfluencerSum(5, [1, 1, 1, 1], [2, 3, 4, 5])).toBe(0);
});

test('marks deepest branches on both sides of a two-center tree', () => {
  expect(getSecondaryInfluencerSum(10, [1, 1, 1, 3, 4, 2, 7, 7, 2], [2, 3, 4, 5, 6, 7, 8, 9, 10])).toBe(10);
});

test('agrees with checking every diameter path on small random trees', () => {
  let seed = 229;
  for (let trial = 0; trial < 80; trial++) {
    const size = 2 + trial % 8;
    const from: number[] = [];
    const to: number[] = [];
    const distances = Array.from({ length: size }, (_, from) =>
      Array.from({ length: size }, (_, to) => from === to ? 0 : Infinity)
    );

    for (let node = 1; node < size; node++) {
      seed = (seed * 48271) % 2147483647;
      const parent = seed % node;
      from.push(node + 1);
      to.push(parent + 1);
      distances[node][parent] = distances[parent][node] = 1;
    }
    for (let via = 0; via < size; via++) {
      for (let start = 0; start < size; start++) {
        for (let end = 0; end < size; end++) {
          distances[start][end] = Math.min(distances[start][end], distances[start][via] + distances[via][end]);
        }
      }
    }
    const diameter = Math.max(...distances.flat());
    const primary = new Set<number>();
    for (let start = 0; start < size; start++) {
      for (let end = start + 1; end < size; end++) {
        if (distances[start][end] !== diameter) continue;
        for (let node = 0; node < size; node++) {
          if (distances[start][node] + distances[node][end] === diameter) primary.add(node);
        }
      }
    }
    let expected = 0;
    for (let node = 0; node < size; node++) if (!primary.has(node)) expected += node + 1;
    expect(getSecondaryInfluencerSum(size, from, to)).toBe(expected);
  }
});

test('handles a 50,000-node path with 50,000 secondary leaves', () => {
  const from = Array.from({ length: 99999 }, (_, index) => index < 49999 ? index + 1 : 25000);
  const to = Array.from({ length: 99999 }, (_, index) => index + 2);
  expect(getSecondaryInfluencerSum(100000, from, to)).toBe(3750025000);
});
