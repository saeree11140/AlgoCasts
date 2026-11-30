// --- Directions (Markdown)
// `videoCategory[i]` คือจำนวนวิดีโอในหมวดที่ `i` จัดวิดีโอเป็นเพลย์ลิสต์ให้ได้จำนวนมากที่สุด
//
// ### กติกา
//
// แต่ละเพลย์ลิสต์ต้องมีวิดีโอจาก `k` หมวดที่ต่างกันพอดี โดยใช้หมวดละหนึ่งวิดีโอ วิดีโอแต่ละตัวใช้ได้เพียงเพลย์ลิสต์เดียว
//
// ### ตัวอย่าง
//
// ```ts
// maxPlaylists([1, 2, 2, 3], 3) // 2
// ```
//
// เพลย์ลิสต์แรกใช้หมวด `2`, `3` และ `4` จึงเหลือวิดีโอ `[1, 1, 1, 2]` จากนั้นใช้หมวด `1`, `2` และ `4` ทำเพลย์ลิสต์ที่สองได้
//
// [Playlist Partitioning บน FastPrep](https://www.fastprep.io/problems/tiktok-playlist-partitioning)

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
