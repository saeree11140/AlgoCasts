// --- Directions (Markdown)
// ซอฟต์แวร์มีเวอร์ชัน `1` ถึง `n` เมื่อมีเวอร์ชันเสีย ทุกเวอร์ชันหลังจากนั้นจะเสียด้วย โจทย์รับประกันว่ามีเวอร์ชันเสียอย่างน้อยหนึ่งเวอร์ชัน
//
// ### ข้อมูลเข้า
//
// - `n` คือเลขเวอร์ชันล่าสุด
// - `isBad(version)` คืน `true` เมื่อเวอร์ชันนั้นเสีย และคืน `false` เมื่อยังใช้งานได้
//
// ### ค่าที่คืน
//
// `firstBadVersion(n, isBad)` คืนเลขเวอร์ชันแรกที่เสีย โดยเรียก `isBad` ให้น้อยที่สุด ไม่เกินประมาณ `log2(n) + 1` ครั้ง
//
// ### ตัวอย่าง
//
// ```ts
// // มี 5 เวอร์ชัน และเวอร์ชันแรกที่เสียคือ 4
// isBad(3) // false
// isBad(4) // true
// isBad(5) // true
// firstBadVersion(5, isBad) // 4
// ```
//
// อิงรูปแบบโจทย์ LeetCode 278. First Bad Version

function firstBadVersion(n: number, isBad: (version: number) => boolean): number {
  let left = 1;
  let right = n;

  // Keep the first bad version inside [left, right] until only one candidate is left.
  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);

    if (isBad(mid)) {
      right = mid;
    } else {
      left = mid + 1;
    }
  }

  return left;
}

export = firstBadVersion;
