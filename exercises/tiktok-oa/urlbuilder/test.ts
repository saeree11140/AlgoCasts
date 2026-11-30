import buildURL = require('./index');

test('moves page to the end in the FastPrep example', () => {
  const params = [['type', 'user'], ['page', '2'], ['id', '123']];
  expect(buildURL('https://api.example.com', '/data', params)).toBe('https://api.example.com/data?type=user&id=123&page=2');
});

test('keeps the supplied order when there is no page parameter', () => {
  expect(buildURL('https://example.com', '/x', [['z', '1'], ['a', '2']])).toBe('https://example.com/x?z=1&a=2');
});

test('allows page to be the only parameter', () => {
  expect(buildURL('https://example.com', '/x', [['page', '0']])).toBe('https://example.com/x?page=0');
});

test('recognizes page as a case-sensitive key', () => {
  expect(buildURL('https://example.com', '/x', [['page', '1'], ['Page', '2'], ['y', '3']])).toBe('https://example.com/x?Page=2&y=3&page=1');
});

test('preserves an already escaped value and an empty value', () => {
  expect(buildURL('https://example.com/', 'x', [['q', 'hello%20world'], ['flag', '']])).toBe('https://example.com/x?q=hello%20world&flag=');
});

test('writes a long query in order without repeated reordering', () => {
  const params = Array.from({ length: 100000 }, (_, index) => [`k${index}`, `${index}`]);
  const expected = params.map(([key, value]) => `${key}=${value}`).join('&');
  params.unshift(['page', '2']);
  expect(buildURL('https://example.com', '/x', params)).toBe(`https://example.com/x?${expected}&page=2`);
});
