import countPlacements = require('./index');

test('counts the available placements on the example board', () => {
  expect(countPlacements(2, 3)).toBe(12n);
});

test('can choose any three cells on a single row', () => {
  expect(countPlacements(1, 5)).toBe(10n);
});

test('adds back placements that would otherwise be removed twice', () => {
  expect(countPlacements(3, 3)).toBe(36n);
  expect(countPlacements(2, 5)).toBe(74n);
});

test('has no placements when fewer than three cells are available', () => {
  expect(countPlacements(2, 1)).toBe(0n);
});

test('matches enumeration of three distinct cells on small rectangles', () => {
  for (let rows = 1; rows <= 5; rows++) {
    for (let cols = 1; cols <= 5; cols++) {
      const size = rows * cols;
      const attack = (a: number, b: number): boolean => {
        const dr = Math.abs(Math.floor(a / cols) - Math.floor(b / cols));
        const dc = Math.abs((a % cols) - (b % cols));
        return dr * dc === 2;
      };
      let expected = 0n;
      for (let a = 0; a < size; a++) {
        for (let b = a + 1; b < size; b++) {
          for (let c = b + 1; c < size; c++) {
            if (!attack(a, b) && !attack(a, c) && !attack(b, c)) expected++;
          }
        }
      }
      expect(countPlacements(rows, cols)).toBe(expected);
    }
  }
});

test('returns the exact count even when it exceeds the safe integer range', () => {
  expect(countPlacements(1_000, 1_000)).toBe(166_662_178_694_836_180n);
});
