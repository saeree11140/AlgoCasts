// --- Directions
// videoCategory[i] คือจำนวนวิดีโอในหมวดที่ i
// ต้องการสร้าง playlist ที่แต่ละ playlist มีวิดีโอจาก k หมวดที่ต่างกันพอดี (หมวดละ 1 วิดีโอ)
// และวิดีโอแต่ละตัวอยู่ได้แค่ playlist เดียว
// คืนจำนวน playlist ที่มากที่สุดที่สร้างได้
// ที่มาโจทย์: FastPrep — TikTok OA "Playlist Partitioning"
// https://www.fastprep.io/problems/tiktok-playlist-partitioning
// --- Examples
//   maxPlaylists([1, 2, 2, 3], 3) --> 2
//   (playlist 1 ใช้หมวด 2, 3, 4 เหลือ [1, 1, 1, 2] แล้ว playlist 2 ใช้หมวด 1, 2, 4)

// p playlists are possible exactly when the categories can supply p × k videos
// with each category giving at most p (one per playlist): sum(min(c, p)) >= p × k.
// That check only gets harder as p grows, so binary search the largest p.
function maxPlaylists(videoCategory: number[], k: number): number {
  const canMake = (p: number): boolean => {
    let usable = 0;
    for (const count of videoCategory) usable += Math.min(count, p);
    return usable >= p * k;
  };

  const total = videoCategory.reduce((sum, count) => sum + count, 0);
  let low = 0;
  let high = Math.floor(total / k);
  while (low < high) {
    const mid = Math.ceil((low + high) / 2);
    if (canMake(mid)) low = mid;
    else high = mid - 1;
  }

  return low;
}

export = maxPlaylists;
