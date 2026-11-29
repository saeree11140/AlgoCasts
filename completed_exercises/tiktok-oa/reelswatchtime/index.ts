// --- Directions
// มี playlist คลิป n คลิป และต้องดูคลิปรวมให้ได้ m ครั้งพอดี โดยใช้เวลาน้อยที่สุด
// - การดูครั้งแรกต้องเป็นไปตามลำดับ playlist (ปลดล็อกคลิป 0, 1, 2, ... ทีละคลิป)
//   และจะหยุดปลดล็อกหลังคลิปไหนก็ได้
// - ดูคลิป i ครั้งแรกใช้เวลา initialWatch[i] + repeatWatch[i] นาที
// - ดูซ้ำคลิปที่ปลดล็อกแล้วใช้เวลา repeatWatch[i] นาทีต่อครั้ง ดูซ้ำคลิปไหนก็ได้ ลำดับใดก็ได้
// คืนเวลารวมที่น้อยที่สุดสำหรับการดูทั้งหมด m ครั้ง
// 1 <= n <= 10^5, 1 <= m <= 10^9, 1 <= initialWatch[i], repeatWatch[i] <= 10^9
// (ทุกเคสทดสอบมีคำตอบไม่เกิน Number.MAX_SAFE_INTEGER จึงคืนเป็น number ได้)
// ที่มาโจทย์: FastPrep — TikTok OA "Optimize TikTok Reels Viewing"
// https://www.fastprep.io/problems/tiktok-optimize-tiktok-watch-time
// --- Examples
//   optimizeTikTokWatchTime(4, [1, 5, 9, 11], [2, 7, 10, 11], 4) --> 9
//   (ปลดล็อกแค่คลิปแรก 1 + 2 = 3 นาที แล้วดูซ้ำอีก 3 ครั้ง 3 * 2 = 6 → รวม 9)

// If we unlock the first j reels, every remaining viewing should repeat the
// cheapest unlocked reel, so try each prefix with a running sum and minimum.
function optimizeTikTokWatchTime(n: number, initialWatch: number[], repeatWatch: number[], m: number): number {
  let unlockCost = 0;
  let cheapestRepeat = Infinity;
  let best = Infinity;

  for (let j = 0; j < Math.min(n, m); j++) {
    unlockCost += initialWatch[j] + repeatWatch[j];
    cheapestRepeat = Math.min(cheapestRepeat, repeatWatch[j]);
    const remaining = m - (j + 1);
    best = Math.min(best, unlockCost + remaining * cheapestRepeat);
  }

  return best;
}

export = optimizeTikTokWatchTime;
