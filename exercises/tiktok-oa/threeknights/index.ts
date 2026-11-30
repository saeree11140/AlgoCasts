// --- Directions (Markdown)
// วางม้าหมากรุกสามตัวลงในกระดาน `n` แถว `m` คอลัมน์ ให้แต่ละตัวอยู่คนละช่องและไม่มีคู่ที่โจมตีกัน
//
// ม้าสองตัวโจมตีกันเมื่อผลต่างแถวและคอลัมน์แบบค่าสัมบูรณ์เป็น `(1, 2)` หรือ `(2, 1)`
//
// คืนจำนวนวิธีเลือกสามช่องเป็น `bigint` ม้าทั้งสามตัวถือว่าเหมือนกัน วิธีที่เลือกช่องชุดเดียวกันจึงนับครั้งเดียว
//
// ### ข้อจำกัด
//
// - `n` และ `m` เป็นจำนวนเต็มบวก และ `n × m ≤ 10^6`
// - กระดานที่มีน้อยกว่าสามช่องให้คืน `0n`
// - คำตอบอาจเกิน `Number.MAX_SAFE_INTEGER` จึงใช้ `bigint`
//
// ### ตัวอย่าง
//
// ```ts
// countPlacements(2, 3)
// // ผลลัพธ์ 12n
// ```
//
// เลือกสามช่องได้ 20 แบบ มี 8 แบบที่ม้าสองตัวโจมตีกัน
//
// [โจทย์ต้นฉบับบน FastPrep](https://www.fastprep.io/problems/tiktok-find-the-number-of-possible-placements-for-the-three-knights)

function countPlacements(n: number, m: number): bigint {
  return 0n;
}

export = countPlacements;
