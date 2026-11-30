// --- Directions (Markdown)
// อินฟลูเอนเซอร์หมายเลข 1 ถึง `gNodes` เชื่อมกันเป็นต้นไม้ คืนผลรวมหมายเลขของคนที่เป็น secondary
//
// ### กติกา
//
// - เส้นเชื่อมที่ `i` เชื่อม `gFrom[i]` กับ `gTo[i]` ทั้งสองทิศทาง
// - วัดความยาวเส้นทางจากจำนวนเส้นเชื่อมที่ผ่าน ต้นไม้อาจมีเส้นทางที่ยาวที่สุดหลายเส้น
// - คนที่อยู่บนเส้นทางที่ยาวที่สุดอย่างน้อยหนึ่งเส้นเป็น primary คนที่เหลือเป็น secondary
//
// ### ข้อจำกัด
//
// - มีอินฟลูเอนเซอร์ 2 ถึง 100,000 คน
// - มีเส้นเชื่อม `gNodes - 1` เส้น
//
// ### ตัวอย่าง
//
// ```ts
// getSecondaryInfluencerSum(4, [1, 1, 2], [2, 3, 4]); // 0
// getSecondaryInfluencerSum(
//   6, [1, 1, 1, 2, 3], [2, 3, 4, 5, 6],
// ); // 4
// getSecondaryInfluencerSum(5, [1, 1, 2, 2], [2, 3, 4, 5]); // 0
// ```
//
// ในตัวอย่างที่สอง เส้นทางที่ยาวที่สุดผ่านหมายเลข `5 → 2 → 1 → 3 → 6` จึงมีเพียงหมายเลข `4` ที่เป็น secondary
//
// [FastPrep · TikTok: Secondary Influencers](https://www.fastprep.io/problems/tiktok-get-secondary-influencer-sum) (TikTok OA)

function getSecondaryInfluencerSum(gNodes: number, gFrom: number[], gTo: number[]): number {
  return 0;
}

export = getSecondaryInfluencerSum;
