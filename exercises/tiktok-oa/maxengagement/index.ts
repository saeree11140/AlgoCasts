// --- Directions (Markdown)
// วิดีโอตำแหน่ง `i` มียอดวิว `views[i]` และยอดไลก์ `likes[i]` จัดยอดไลก์ใหม่เพื่อให้ได้คะแนนรวมสูงสุด แล้วคืนคะแนนนั้น
//
// ### กติกา
//
// - สลับตำแหน่งใน `likes` ได้ตามต้องการ ใช้แต่ละค่าครั้งเดียว และคงลำดับ `views` ไว้
// - นับ `likes[i]` เข้าคะแนนรวมเฉพาะตำแหน่งที่ `likes[i] > views[i]` หลังจัดใหม่
//
// ### ข้อจำกัด
//
// - อาร์เรย์ทั้งสองยาวเท่ากัน มีวิดีโอ 1 ถึง 200,000 รายการ
// - ยอดวิวและยอดไลก์เป็นจำนวนเต็มตั้งแต่ 1 ถึง 10^9
//
// ### ตัวอย่าง
//
// ในตัวอย่างแรก เมื่อจัดไลก์เป็น `[3, 4, 5, 6, 7]` ทุกตำแหน่งมียอดไลก์สูงกว่ายอดวิว จึงได้คะแนนรวม 25
//
// ```ts
// getMaxEngagementScore([2, 3, 4, 5, 6], [4, 6, 5, 7, 3]); // 25
// getMaxEngagementScore([2, 5, 3, 2, 4], [3, 4, 2, 3, 3]); // 10
// getMaxEngagementScore([2, 10, 5, 3], [9, 5, 4, 2]); // 18
// ```
//
// [FastPrep · Maximize Engagement](https://www.fastprep.io/problems/tiktok-maximize-engagement) (TikTok OA)

function getMaxEngagementScore(views: number[], likes: number[]): number {
  return 0;
}

export = getMaxEngagementScore;
