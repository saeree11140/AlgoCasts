// --- Directions (Markdown)
// `videoScores` เก็บคะแนนความเกี่ยวข้องของวิดีโอแต่ละคลิป เริ่มต้นทุกคะแนนเป็นบวก
//
// การปรับแต่ละครั้งลดคะแนนของวิดีโอหนึ่งคลิปลง `x` โดยเลือกจำนวนเต็ม `x` เพียงค่าเดียวแล้วใช้ค่านั้นทุกครั้ง หาค่า `x` ที่ต่ำที่สุดที่ทำให้ทุกคะแนนไม่เกิน `0` ภายใน `maxAdjustments` ครั้ง
//
// ### ข้อจำกัด
//
// เมื่อ `n` คือจำนวนวิดีโอ
//
// - `1 <= n <= 10^5`
// - `1 <= videoScores[i] <= 10^9`
// - `n <= maxAdjustments <= 10^9`
//
// ### ตัวอย่าง
//
// ```ts
// getMinAdjustments([1, 2, 3], 4);
// // 2
// ```
//
// ถ้า `x = 1` ต้องปรับ `1 + 2 + 3 = 6` ครั้ง เกิน 4 ครั้งที่กำหนด ส่วน `x = 2` ใช้ `1 + 1 + 2 = 4` ครั้งพอดี
//
// [TikTok Video Relevance Adjustment จาก TikTok OA (FastPrep)](https://www.fastprep.io/problems/tiktok-get-min-adjustments)

function getMinAdjustments(videoScores: number[], maxAdjustments: number): number {
  return 0;
}

export = getMinAdjustments;
