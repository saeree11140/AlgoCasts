// --- Directions
// มีเหตุการณ์กดไลก์หลายรายการ รายการที่ i ให้ไลก์ likeCounts[i] ครั้งกับครีเอเตอร์ kolIds[i]
// รวมไลก์ของแต่ละครีเอเตอร์ แล้วคืน k อันดับแรก เรียงตามไลก์รวมจากมากไปน้อย
// ถ้าไลก์เท่ากันให้เรียง ID จากน้อยไปมากแบบเทียบ string ปกติ (ตามรหัสตัวอักษร เช่น "B" < "a")
// แต่ละผลลัพธ์เป็น string รูปแบบ "creator totalLikes"
// 1 <= kolIds.length <= 2 * 10^5, 0 <= likeCounts[i] <= 10^9, 1 <= k <= จำนวนครีเอเตอร์ที่ไม่ซ้ำ
// ที่มาโจทย์: FastPrep — TikTok "Top-K KOLs by Total Likes"
// https://www.fastprep.io/problems/tiktok-top-k-kols-by-total-likes
// --- Examples
//   topKKolsByLikes(["A", "B", "A", "C", "B", "D"], [1, 5, 3, 2, 1, 10], 2) --> ["D 10", "B 6"]
//   topKKolsByLikes(["ann", "bob", "ann", "bob"], [2, 1, 1, 2], 2) --> ["ann 3", "bob 3"]

function topKKolsByLikes(kolIds: string[], likeCounts: number[], k: number): string[] {
  return [];
}

export = topKKolsByLikes;
