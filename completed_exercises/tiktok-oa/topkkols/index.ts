// --- Directions (Markdown)
// รายการที่ `i` เพิ่มไลก์ `likeCounts[i]` ครั้งให้ครีเอเตอร์ที่มี ID เป็น `kolIds[i]` รวมยอดของแต่ละคน แล้วคืน `k` อันดับแรกจากยอดไลก์สูงสุดลงมา
//
// ### กติกา
//
// ถ้ายอดไลก์เสมอกัน ให้เรียง ID จากน้อยไปมากตามรหัสอักขระ เช่น `"B" < "a"` แต่ละอันดับเป็นสตริงรูปแบบ `"creator totalLikes"`
//
// ### ข้อจำกัด
//
// - `1 <= kolIds.length <= 2 * 10^5`
// - `0 <= likeCounts[i] <= 10^9`
// - `k` มีค่าตั้งแต่ 1 ถึงจำนวนครีเอเตอร์ที่ไม่ซ้ำกัน
//
// ### ตัวอย่าง
//
// ```ts
// topKKolsByLikes(
//   ["A", "B", "A", "C", "B", "D"],
//   [1, 5, 3, 2, 1, 10],
//   2,
// );
// // ["D 10", "B 6"]
//
// topKKolsByLikes(
//   ["ann", "bob", "ann", "bob"], [2, 1, 1, 2], 2,
// );
// // ["ann 3", "bob 3"]
// ```
//
// [Top-K KOLs by Total Likes จาก TikTok (FastPrep)](https://www.fastprep.io/problems/tiktok-top-k-kols-by-total-likes)

// Sum likes per creator in a Map, then sort by total (desc) and ID (asc).
function topKKolsByLikes(kolIds: string[], likeCounts: number[], k: number): string[] {
  const totals = new Map<string, number>();
  kolIds.forEach((id, i) => totals.set(id, (totals.get(id) ?? 0) + likeCounts[i]));

  return [...totals]
    .sort(([idA, likesA], [idB, likesB]) => likesB - likesA || (idA < idB ? -1 : idA > idB ? 1 : 0))
    .slice(0, k)
    .map(([id, likes]) => `${id} ${likes}`);
}

export = topKKolsByLikes;
