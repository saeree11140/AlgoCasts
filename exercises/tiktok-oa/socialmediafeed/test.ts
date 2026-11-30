import sortSocialMediaFeed = require('./index');

test('groups the FastPrep example by user and orders each user chronologically', () => {
  const feed = ['1654162021,user2,Post A', '1654163021,user1,Post B', '1654164021,user1,Post C', '1654165021,user2,Post D'];
  expect(sortSocialMediaFeed(feed)).toEqual([feed[1], feed[2], feed[0], feed[3]]);
});

test('sorts unequal timestamp lengths numerically and keeps commas in posts', () => {
  const feed = ['10,u,later, with a comma', '2,u,earlier'];
  expect(sortSocialMediaFeed(feed)).toEqual(['2,u,earlier', '10,u,later, with a comma']);
  expect(feed).toEqual(['10,u,later, with a comma', '2,u,earlier']);
});

test('sorts user IDs lexicographically before comparing timestamps', () => {
  const feed = ['1,user2,A', '99,user10,B', '5,User2,C'];
  expect(sortSocialMediaFeed(feed)).toEqual([feed[2], feed[1], feed[0]]);
});

test('keeps feed order for the same user and the same numeric timestamp', () => {
  const feed = ['2,u,First', '1,u,Earlier', '0002,u,Second', '2,u,Third'];
  expect(sortSocialMediaFeed(feed)).toEqual([feed[1], feed[0], feed[2], feed[3]]);
});

test('compares signed integer timestamps beyond Number.MAX_SAFE_INTEGER', () => {
  const feed = ['9007199254740993,u,Later', '9007199254740992,u,Middle', '-7,u,Earlier'];
  expect(sortSocialMediaFeed(feed)).toEqual([feed[2], feed[1], feed[0]]);
});

test('handles an empty feed', () => {
  expect(sortSocialMediaFeed([])).toEqual([]);
});

test('sorts 100,000 posts for the same user', () => {
  const feed = Array.from({ length: 100000 }, (_, index) => `${100000 - index},u,Post`);
  const expected = Array.from({ length: 100000 }, (_, index) => `${index + 1},u,Post`);
  expect(sortSocialMediaFeed(feed)).toEqual(expected);
});
