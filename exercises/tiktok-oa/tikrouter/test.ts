import findMinimumTripsByTikRouter = require('./index');

test('delivers the FastPrep example in two trips', () => {
  expect(findMinimumTripsByTikRouter([1.01, 1.99, 2.5])).toBe(2);
});

test('considers two packets that exactly fill the capacity', () => {
  expect(findMinimumTripsByTikRouter([1.5, 3, 1.5])).toBe(2);
});

test('pairs light packets with heavy ones to avoid unnecessary trips', () => {
  expect(findMinimumTripsByTikRouter([1.01, 1.99, 1.99, 1.01])).toBe(2);
});

test('sends each packet alone when no pair fits', () => {
  expect(findMinimumTripsByTikRouter([1.51, 1.52, 2])).toBe(3);
});

test('returns zero trips for an empty shipment', () => {
  expect(findMinimumTripsByTikRouter([])).toBe(0);
});

test('accepts packet sizes with more than two decimal places', () => {
  expect(findMinimumTripsByTikRouter([1.125, 1.875, 1.234, 1.767])).toBe(3);
});

test('rejects a pair slightly above capacity even if its sum rounds to three', () => {
  expect(findMinimumTripsByTikRouter([1.5, 1.5000000000000002])).toBe(2);
});

test('pairs 100,000 packets into 50,000 trips', () => {
  const packets = Array.from({ length: 100000 }, (_, index) => index % 2 === 0 ? 1.01 : 1.99);
  expect(findMinimumTripsByTikRouter(packets)).toBe(50000);
});
