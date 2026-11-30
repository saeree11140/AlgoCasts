import countOperationsToEmptyArray = require('./index');

test('rotates twice before removing the negative minimum in the first example', () => {
  expect(countOperationsToEmptyArray([3, 4, -1])).toBe(5);
});

test('rotates once near the end of the second example', () => {
  expect(countOperationsToEmptyArray([1, 2, 4, 3])).toBe(5);
});

test('removes every value directly in the third example', () => {
  expect(countOperationsToEmptyArray([1, 2, 3])).toBe(3);
});

test('matches the example reported on LeetCode Discuss', () => {
  expect(countOperationsToEmptyArray([2, 1, 3])).toBe(5);
});

test('counts one removal for a single element', () => {
  expect(countOperationsToEmptyArray([-7])).toBe(1);
});

test('agrees with simulating small shuffled arrays', () => {
  let seed = 385;
  for (let trial = 0; trial < 100; trial++) {
    const nums = Array.from({ length: 2 + trial % 11 }, (_, index) => index - 6);
    for (let index = nums.length - 1; index > 0; index--) {
      seed = (seed * 48271) % 2147483647;
      const other = seed % (index + 1);
      [nums[index], nums[other]] = [nums[other], nums[index]];
    }

    const queue = [...nums];
    let operations = 0;
    while (queue.length > 0) {
      const minimum = Math.min(...queue);
      const front = queue.shift()!;
      if (front !== minimum) queue.push(front);
      operations++;
    }
    expect(countOperationsToEmptyArray(nums)).toBe(operations);
  }
});

test('counts operations exactly for 100,000 descending values', () => {
  const nums = Array.from({ length: 100000 }, (_, index) => 100000 - index);
  expect(countOperationsToEmptyArray(nums)).toBe(5000050000);
});
