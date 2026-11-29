import memoryAllocator = require('./index');

const free = (n: number) => new Array<number>(n).fill(0);

test('allocates at 0 and erases it again', () => {
  expect(memoryAllocator(free(8), ['alloc 3', 'erase 1'])).toEqual([0, 3]);
});

test('fails when the only aligned start is occupied', () => {
  expect(memoryAllocator(new Array<number>(8).fill(1), ['alloc 1'])).toEqual([-1]);
});

test('only starts blocks at multiples of 8', () => {
  // index 1 is free but not aligned, so the next block starts at 8
  expect(memoryAllocator(free(16), ['alloc 1', 'alloc 1'])).toEqual([0, 8]);
});

test('lets a block cross the next multiple of 8', () => {
  expect(memoryAllocator(free(16), ['alloc 10', 'alloc 6', 'alloc 1'])).toEqual([0, -1, -1]);
});

test('needs the whole block to fit inside memory', () => {
  expect(memoryAllocator(free(10), ['alloc 1', 'alloc 3', 'alloc 2'])).toEqual([0, -1, 8]);
});

test('does not give an ID to a failed allocation', () => {
  expect(memoryAllocator(free(8), ['alloc 9', 'alloc 2', 'erase 1'])).toEqual([-1, 0, 2]);
});

test('returns 0 for unknown, erased or initial blocks', () => {
  const memory = [1, 1, 0, 0, 0, 0, 0, 0, 0, 0];
  expect(memoryAllocator(memory, ['alloc 2', 'erase 1', 'erase 1', 'erase 7'])).toEqual([8, 2, 0, 0]);
});

test('reuses space after an erase', () => {
  expect(memoryAllocator(free(8), ['alloc 8', 'alloc 1', 'erase 1', 'alloc 4'])).toEqual([0, -1, 8, 0]);
});
