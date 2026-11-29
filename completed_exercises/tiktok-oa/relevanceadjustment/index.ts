// --- Directions
// videoScores คือคะแนนความเกี่ยวข้องของวิดีโอแต่ละตัว (ทุกค่าเป็นบวก)
// การปรับ 1 ครั้งจะลดคะแนนของวิดีโอ 1 ตัวลง x (x เป็นจำนวนเต็มคงที่ที่เราเลือก)
// หาค่า x ที่น้อยที่สุด ที่ทำให้ปรับไม่เกิน maxAdjustments ครั้งแล้วทุกคะแนน <= 0
// 1 <= n <= 10^5, 1 <= videoScores[i] <= 10^9, n <= maxAdjustments <= 10^9
// ที่มาโจทย์: FastPrep — TikTok OA "TikTok Video Relevance Adjustment"
// https://www.fastprep.io/problems/tiktok-get-min-adjustments
// --- Examples
//   getMinAdjustments([1, 2, 3], 4) --> 2
//   (x = 1 ต้องปรับ 1 + 2 + 3 = 6 ครั้ง เกิน 4
//    x = 2 ต้องปรับ 1 + 1 + 2 = 4 ครั้ง พอดี)

// Binary search on the answer: a bigger x never needs more adjustments,
// and a score s needs ceil(s / x) adjustments.
function getMinAdjustments(videoScores: number[], maxAdjustments: number): number {
  const fits = (x: number): boolean => {
    let used = 0;
    for (const score of videoScores) {
      used += Math.ceil(score / x);
      if (used > maxAdjustments) return false;
    }
    return true;
  };

  let low = 1;
  let high = videoScores.reduce((max, score) => Math.max(max, score), 1);
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (fits(mid)) high = mid;
    else low = mid + 1;
  }

  return low;
}

export = getMinAdjustments;
