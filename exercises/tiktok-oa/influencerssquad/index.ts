// --- Directions (Markdown)
// อาร์เรย์ `engagementScores` เก็บคะแนนของอินฟลูเอนเซอร์แต่ละคน เลือกคนมาจัดทีมแล้วคืนจำนวนสมาชิกของทีมที่ใหญ่ที่สุด
//
// ### กติกา
//
// - จัดลำดับสมาชิกที่เลือกได้ตามต้องการ
// - คะแนนของสมาชิกที่ยืนติดกันต้องต่างกันไม่เกิน 1 ทุกคู่
// - คนที่ได้คะแนนเท่ากันยังนับเป็นคนละคน
//
// ### ข้อจำกัด
//
// - มีอินฟลูเอนเซอร์ 1 ถึง 100,000 คน
// - คะแนนเป็นจำนวนเต็มตั้งแต่ 1 ถึง 10^9
//
// ### ตัวอย่าง
//
// เลือกทีมที่มีคะแนน `[14, 15, 16]` ได้ 3 คน คะแนนของแต่ละคู่ที่ติดกันต่างกัน 1
//
// ```ts
// findMaxSquadSize([12, 14, 15, 11, 16]); // 3
// findMaxSquadSize([1, 13, 2, 3]); // 3
// findMaxSquadSize([10, 10, 10, 10, 11]); // 5
// ```
//
// [FastPrep · Influencers Squad](https://www.fastprep.io/problems/tiktok-find-max-squad-size) (TikTok OA)

function findMaxSquadSize(engagementScores: number[]): number {
  return 0;
}

export = findMaxSquadSize;
