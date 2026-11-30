// --- Directions (Markdown)
// เพลย์ลิสต์มี `n` คลิป หาเวลารวมที่น้อยที่สุดเมื่อดูคลิปให้ครบ `m` ครั้งพอดี โดยนับทั้งการดูครั้งแรกและการดูซ้ำ
//
// ### กติกา
//
// - ดูคลิปใหม่ตามลำดับเพลย์ลิสต์ เริ่มจากคลิป `0` แล้วไป `1`, `2` และคลิปถัดไป เลือกหยุดปลดล็อกคลิปใหม่หลังคลิปไหนก็ได้
// - การดูคลิป `i` ครั้งแรกใช้เวลา `initialWatch[i] + repeatWatch[i]` นาที
// - คลิปที่ปลดล็อกแล้วดูซ้ำได้ตามลำดับที่เลือก แต่ละครั้งใช้เวลา `repeatWatch[i]` นาที
//
// ### ข้อจำกัด
//
// - `1 <= n <= 10^5`
// - `1 <= m <= 10^9`
// - `1 <= initialWatch[i], repeatWatch[i] <= 10^9`
// - คำตอบของทุกกรณีทดสอบไม่เกิน `Number.MAX_SAFE_INTEGER` จึงคืนค่าเป็น `number` ได้
//
// ### ตัวอย่าง
//
// ```ts
// optimizeTikTokWatchTime(4, [1, 5, 9, 11], [2, 7, 10, 11], 4);
// // 9
// ```
//
// ดูคลิปแรกใช้ `1 + 2 = 3` นาที แล้วดูคลิปเดิมซ้ำอีก 3 ครั้ง ใช้เวลาเพิ่ม `3 * 2 = 6` นาที รวม 9 นาที
//
// [Optimize TikTok Reels Viewing จาก TikTok OA (FastPrep)](https://www.fastprep.io/problems/tiktok-optimize-tiktok-watch-time)

function optimizeTikTokWatchTime(n: number, initialWatch: number[], repeatWatch: number[], m: number): number {
  return 0;
}

export = optimizeTikTokWatchTime;
