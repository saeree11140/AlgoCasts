// --- Directions (Markdown)
// `videoRatings` เก็บคะแนนของวิดีโอตามลำดับ โดยคะแนนทุกค่าไม่ซ้ำกัน หาว่าต้องนำวิดีโอออกอย่างน้อยกี่ตัวเพื่อให้ลำดับที่เหลือเป็น `coherent`
//
// ลำดับเป็น `coherent` ถ้าคะแนนเพิ่มขึ้นอย่างเคร่งครัดอยู่แล้ว หรือทำให้เพิ่มขึ้นอย่างเคร่งครัดได้ด้วยการลบวิดีโออีกหนึ่งตัว วิดีโอที่เก็บไว้ต้องอยู่ในลำดับเดิม
//
// ### ตัวอย่าง
//
// ```ts
// minDiscardToMakeSequenceCoherent([1, 10, 4, 5, 3]) // 1
// ```
//
// นำวิดีโอคะแนน `10` ออก จะเหลือ `[1, 4, 5, 3]` ลำดับนี้เป็น `coherent` เพราะถ้าลบ `3` อีกตัว คะแนนจะเรียงจากน้อยไปมาก จึงนับว่าต้องนำวิดีโอออกเพียง 1 ตัวเพื่อให้ผ่านเงื่อนไข
//
// [Interesting Watch Sequence บน FastPrep](https://www.fastprep.io/problems/tiktok-interesting-watch-sequence)

// A coherent sequence is an increasing one plus at most one extra video, so the
// longest we can keep is LIS + 1 (capped at n). Find the LIS in O(n log n) by
// keeping the smallest possible tail of an increasing run of each length.
function minDiscardToMakeSequenceCoherent(videoRatings: number[]): number {
  const tails: number[] = [];

  for (const rating of videoRatings) {
    let low = 0;
    let high = tails.length;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (tails[mid] < rating) low = mid + 1;
      else high = mid;
    }
    tails[low] = rating;
  }

  return Math.max(0, videoRatings.length - tails.length - 1);
}

export = minDiscardToMakeSequenceCoherent;
