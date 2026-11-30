import maximizeUpgradedServers = require('./index');

test('finds the maximum for both networks in the example', () => {
  expect(maximizeUpgradedServers([4, 3], [8, 9], [4, 5], [4, 2])).toEqual([3, 2]);
});

test('does not upgrade more servers than a network owns', () => {
  expect(maximizeUpgradedServers([3, 0], [100, 100], [2, 1], [10, 5])).toEqual([3, 0]);
});

test('cannot raise extra funds from servers worth zero', () => {
  expect(maximizeUpgradedServers([4, 4], [11, 0], [3, 2], [0, 0])).toEqual([3, 0]);
});

test('sells only the servers that will not be upgraded', () => {
  expect(maximizeUpgradedServers([5, 5], [0, 0], [2, 3], [3, 2])).toEqual([3, 2]);
});

test('rounds down an exact quotient just below a whole number', () => {
  const maxInt = 2_147_483_647;
  expect(maximizeUpgradedServers([maxInt], [maxInt - 1], [maxInt], [maxInt])).toEqual([1_073_741_823]);
});

test('handles many independent networks with many servers', () => {
  const count = 100_000;
  expect(maximizeUpgradedServers(
    Array(count).fill(1_000_000_000), Array(count).fill(0),
    Array(count).fill(3), Array(count).fill(1),
  )).toEqual(Array(count).fill(250_000_000));
});
