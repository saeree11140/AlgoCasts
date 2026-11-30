import minDaysToTargetEngagement = require('./index');

test('reaches 30 in six days in the FastPrep example', () => {
  expect(minDaysToTargetEngagement(0, 30, [15, 3, 2])).toBe(6);
});

test('uses training to unlock a larger gain for the next day', () => {
  expect(minDaysToTargetEngagement(3, 16, [7, 3, 5])).toBe(3);
});

test('reaches the target with manual gains before a dataset unlocks', () => {
  expect(minDaysToTargetEngagement(0, 10, [12])).toBe(4);
});

test('returns zero days when the target is already met', () => {
  expect(minDaysToTargetEngagement(12, 10, [])).toBe(0);
});

test('agrees with exploring every choice on small schedules', () => {
  let seed = 349;
  const randomInt = (bound: number): number => {
    seed = (seed * 48271) % 2147483647;
    return seed % bound;
  };

  for (let trial = 0; trial < 70; trial++) {
    const initial = randomInt(8);
    const target = initial + 1 + randomInt(35);
    const datasets = Array.from({ length: randomInt(6) }, () => randomInt(18));
    let states = new Map<number, number>([[0, initial]]);
    let expected = 0;

    while (![...states.values()].some(score => score >= target)) {
      expected++;
      const next = new Map<number, number>();
      const record = (used: number, score: number): void => {
        next.set(used, Math.max(score, next.get(used) ?? 0));
      };
      for (const [used, score] of states) {
        record(used, score + expected);
        for (let index = 0; index < datasets.length; index++) {
          const bit = 1 << index;
          if ((used & bit) === 0 && datasets[index] <= score) record(used | bit, score + datasets[index]);
        }
      }
      states = next;
    }

    expect(minDaysToTargetEngagement(initial, target, datasets)).toBe(expected);
  }
});

test('jumps directly across 100 million manual days on a large target', () => {
  expect(minDaysToTargetEngagement(0, 5000000050000000, [])).toBe(100000000);
});

test('uses 100,000 distinct datasets that have the same score', () => {
  const datasets = new Array<number>(100000).fill(1000000000);
  expect(minDaysToTargetEngagement(1000000000, 100001000000000, datasets)).toBe(100000);
});
