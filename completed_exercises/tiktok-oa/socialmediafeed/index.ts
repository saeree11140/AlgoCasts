// --- Directions (Markdown)
// เรียงโพสต์ใน `feed` ตามผู้ใช้ แล้วเรียงโพสต์ของแต่ละคนจากเก่าไปใหม่ คืนอาร์เรย์ใหม่ที่เก็บข้อความแต่ละรายการครบตามเดิม
//
// ### กติกา
//
// - แต่ละรายการอยู่ในรูป `timestamp,userId,post` ใช้จุลภาคสองตัวแรกแบ่งข้อมูล เพราะข้อความโพสต์อาจมีจุลภาคอยู่ด้วย
// - เรียง `userId` แบบพจนานุกรม โดยแยกตัวพิมพ์เล็กกับตัวพิมพ์ใหญ่
// - ถ้าเป็นผู้ใช้คนเดียวกัน ให้เรียง `timestamp` จากน้อยไปมาก โดยอ่านค่าเป็นเวลา Unix แบบจำนวนเต็มฐานสิบ
// - ถ้าทั้ง `userId` และค่า `timestamp` เท่ากัน ให้คงลำดับในอินพุต
//
// ### ตัวอย่าง
//
// โพสต์ของ `user1` ขึ้นก่อน `user2` และในกลุ่มของแต่ละคน โพสต์ที่มีเวลาน้อยกว่าขึ้นก่อน
//
// ```ts
// sortSocialMediaFeed([
//   '1654162021,user2,Post A',
//   '1654163021,user1,Post B',
//   '1654164021,user1,Post C',
//   '1654165021,user2,Post D',
// ]);
// // [
// //   '1654163021,user1,Post B',
// //   '1654164021,user1,Post C',
// //   '1654162021,user2,Post A',
// //   '1654165021,user2,Post D',
// // ]
// ```
//
// เวลา `2` มาก่อน `10` ส่วนจุลภาคในข้อความโพสต์ยังอยู่ครบ
//
// ```ts
// sortSocialMediaFeed([
//   '10,u,later, with a comma',
//   '2,u,earlier',
// ]);
// // ['2,u,earlier', '10,u,later, with a comma']
// ```
//
// ```ts
// sortSocialMediaFeed([
//   '1,user2,A', '99,user10,B', '5,User2,C',
// ]);
// // ['5,User2,C', '99,user10,B', '1,user2,A']
// ```
//
// [FastPrep · Social Media Feed](https://www.fastprep.io/problems/tiktok-sort-social-media-feed) (TikTok OA)

// Parse the sort keys once, compare timestamps as integers, and return the
// original records. Stable sorting preserves input order on equal keys.
function sortSocialMediaFeed(feed: string[]): string[] {
  const posts = feed.map(line => {
    const firstComma = line.indexOf(',');
    const secondComma = line.indexOf(',', firstComma + 1);
    return {
      line,
      user: line.slice(firstComma + 1, secondComma),
      timestamp: BigInt(line.slice(0, firstComma)),
    };
  });

  posts.sort((a, b) => {
    if (a.user !== b.user) return a.user < b.user ? -1 : 1;
    if (a.timestamp !== b.timestamp) return a.timestamp < b.timestamp ? -1 : 1;
    return 0;
  });

  return posts.map(post => post.line);
}

export = sortSocialMediaFeed;
