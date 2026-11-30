// --- Directions (Markdown)
// จำลองการสร้างและต่ออายุโทเคน แต่ละโทเคนมีอายุ `timeToLive` เท่ากัน คืนจำนวนโทเคนที่ยังไม่หมดอายุสำหรับทุกคำสั่ง `count` ตามลำดับที่ถาม
//
// ### คำสั่ง
//
// แต่ละแถวใน `queries` มีสตริงคำสั่งเดียว เช่น `["generate aaa 1"]`
//
// - `generate id time` สร้างโทเคนให้หมดอายุที่ `time + timeToLive` ถ้ามี `id` นี้อยู่แล้ว ให้ใช้เวลาหมดอายุใหม่
// - `renew id time` เปลี่ยนเวลาหมดอายุเป็น `time + timeToLive` เฉพาะโทเคนที่ยังใช้งานได้
// - `count time` นับโทเคนที่ยังใช้งานได้ ณ เวลานั้น
//
// ก่อนทำแต่ละคำสั่ง ให้ลบโทเคนที่หมดอายุในเวลานั้นหรือก่อนหน้านั้น
//
// ### ข้อจำกัด
//
// - เวลาเป็นจำนวนเต็มไม่ติดลบและไม่ลดลง หลายคำสั่งใช้เวลาเดียวกันได้
// - `timeToLive` เป็นจำนวนเต็มบวก เวลาหมดอายุไม่เกิน `Number.MAX_SAFE_INTEGER`
// - มีคำสั่งได้ไม่เกิน 10^5 รายการ
//
// ### ตัวอย่าง
//
// ```ts
// getUnexpiredTokens(5, [
//   ["generate aaa 1"], ["renew aaa 2"], ["count 6"],
//   ["generate bbb 7"], ["renew aaa 8"],
//   ["renew bbb 10"], ["count 15"],
// ])
// // ผลลัพธ์ [1, 0]
// ```
//
// เวลา `6` เหลือ `aaa` เพียงตัวเดียว เวลา `15` โทเคน `bbb` หมดอายุพอดี
//
// [โจทย์ต้นฉบับบน FastPrep](https://www.fastprep.io/problems/tiktok-get-unexpired-tokens)

// Nondecreasing query times and a common TTL keep the expiry queue ordered.
// Store each ID's latest queue index to ignore entries superseded by updates.
function getUnexpiredTokens(timeToLive: number, queries: string[][]): number[] {
  const active = new Map<string, number>();
  const queue: [id: string, expiresAt: number][] = [];
  const counts: number[] = [];
  let nextExpiry = 0;

  for (const [query] of queries) {
    const [operation, idOrTime, timeArg] = query.trim().split(/\s+/);
    const time = Number(timeArg ?? idOrTime);
    while (nextExpiry < queue.length && queue[nextExpiry][1] <= time) {
      const [id] = queue[nextExpiry];
      if (active.get(id) === nextExpiry) active.delete(id);
      nextExpiry++;
    }

    if (operation === 'count') {
      counts.push(active.size);
    } else if (operation === 'generate' || active.has(idOrTime)) {
      active.set(idOrTime, queue.length);
      queue.push([idOrTime, time + timeToLive]);
    }
  }

  return counts;
}

export = getUnexpiredTokens;
