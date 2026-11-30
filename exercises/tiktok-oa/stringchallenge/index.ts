// --- Directions (Markdown)
// แก้ `caption` ให้ตัวอักษรทุกตัวมีตัวที่เหมือนกันติดอยู่ทางซ้ายหรือขวาอย่างน้อยหนึ่งด้าน คืนจำนวนครั้งที่ต้องแก้น้อยที่สุด
//
// ### กติกา
//
// แก้ได้ทีละหนึ่งตำแหน่งต่อครั้ง โดยเปลี่ยนเป็นตัวอักษรก่อนหน้าหรือถัดไปหนึ่งขั้นตามลำดับ `a` ถึง `z` ลำดับนี้ไม่วนรอบ
//
// ### ข้อจำกัด
//
// `caption` มีความยาวตั้งแต่ 2 ถึง `10^5` ตัวอักษร และใช้เฉพาะตัวอักษรอังกฤษพิมพ์เล็ก `a` ถึง `z`
//
// ### ตัวอย่าง
//
// ```ts
// stringChallenge('aca') // 2
// stringChallenge('abcdef') // 3
// stringChallenge('abab') // 2
// ```
//
// - `'aca'` เปลี่ยน `c` เป็น `a` ใช้ 2 ครั้ง
// - `'abcdef'` เปลี่ยนเป็น `'bbccff'` ใช้ 3 ครั้ง
// - `'abab'` เปลี่ยนเป็น `'bbaa'` ใช้ 2 ครั้ง
//
// [String Challenge (Generic) บน FastPrep](https://www.fastprep.io/problems/tiktok-string-challenge)

function stringChallenge(caption: string): number {
  return 0;
}

export = stringChallenge;
