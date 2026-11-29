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

function minDiscardToMakeSequenceCoherent(videoRatings: number[]): number {
  return 0;
}

export = minDiscardToMakeSequenceCoherent;
