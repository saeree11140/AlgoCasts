// --- Directions
// videoRatings คือคะแนนของวิดีโอแต่ละตัวตามลำดับ (ทุกค่าไม่ซ้ำกัน)
// ลำดับวิดีโอจะ "coherent" เมื่อลบวิดีโอออกไม่เกิน 1 ตัวแล้วที่เหลือเรียงจากน้อยไปมาก (strictly increasing)
// เราลบวิดีโอบางตัวออกจาก videoRatings ได้ (ลำดับที่เหลือคงเดิม) เพื่อให้ลำดับที่เหลือ coherent
// คืนจำนวนวิดีโอที่ต้องลบน้อยที่สุด
// ที่มาโจทย์: FastPrep — TikTok OA "Interesting Watch Sequence"
// https://www.fastprep.io/problems/tiktok-interesting-watch-sequence
// --- Examples
//   minDiscardToMakeSequenceCoherent([1, 10, 4, 5, 3]) --> 1
//   (ลบ 10 เหลือ [1, 4, 5, 3] ซึ่งลบ 3 อีกตัวก็เรียงแล้ว จึง coherent)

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
