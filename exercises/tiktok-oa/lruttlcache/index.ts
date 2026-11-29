// --- Directions
// สร้าง LRU cache ความจุ capacity ที่แต่ละ key มีอายุ (TTL) ของตัวเอง
// operations[i] คือ "put" หรือ "get" และ args[i] คือ argument ของคำสั่งนั้น
// argument ตัวแรกคือเวลา time เสมอ และเวลาไม่ลดลง
// - put [time, key, value, ttl]: ใส่หรืออัปเดต key ให้มีค่า value และหมดอายุที่เวลา time + ttl
//   (อัปเดตทั้งค่าและเวลาหมดอายุ) แล้วทำให้ key นี้เป็นตัวที่ใช้ล่าสุด
// - get [time, key]: ถ้า key ยังอยู่และไม่หมดอายุ คืนค่าเป็น string แล้วทำให้เป็นตัวที่ใช้ล่าสุด
//   ไม่อย่างนั้นคืน "-1"
// ก่อนทำทุกคำสั่ง ให้ลบ key ที่หมดอายุแล้วทั้งหมด (หมดอายุเมื่อ time >= เวลาหมดอายุ)
// ถ้า put แล้วจำนวน key เกิน capacity ให้ลบ key ที่ไม่ได้ใช้นานที่สุด (least recently used)
// คืนผลลัพธ์ของทุก get ตามลำดับ
// 1 <= capacity, operations.length <= 10^5 ควรทำได้ใน O(n log n)
// ที่มาโจทย์: FastPrep — TikTok "LRU Cache with TTL Expiration"
// https://www.fastprep.io/problems/tiktok-lru-cache-with-ttl-expiration
// --- Examples
//   solveLRUCacheTTL(2, ["put", "put", "get", "put", "get", "get", "get"],
//     [[0, 1, 10, 5], [1, 2, 20, 10], [2, 1], [6, 3, 30, 5], [6, 1], [7, 2], [12, 3]])
//     --> ["10", "-1", "20", "-1"]
//   (key 1 หมดอายุที่เวลา 5, key 2 กับ 3 หมดอายุที่เวลา 11)
//   solveLRUCacheTTL(1, ["put", "put", "get", "put", "get"],
//     [[0, 5, 7, 3], [2, 5, 9, 10], [4, 5], [5, 6, 1, 10], [6, 5]]) --> ["9", "-1"]

function solveLRUCacheTTL(capacity: number, operations: string[], args: number[][]): string[] {
  return [];
}

export = solveLRUCacheTTL;
