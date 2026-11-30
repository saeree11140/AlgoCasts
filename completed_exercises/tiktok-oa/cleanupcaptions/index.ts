// --- Directions (Markdown)
// `forYou` และ `following` เป็นรายการแคปชันที่มีจำนวนเท่ากัน แต่ละแคปชันใช้เฉพาะตัวอักษรอังกฤษพิมพ์เล็ก `a` ถึง `z`
//
// ### กติกา
//
// จับคู่แคปชันที่ตำแหน่งเดียวกันในสองรายการ ถ้าทั้งคู่มีข้อความช่วงเดียวกันที่ไม่ว่าง (substring) ให้คืน `'YES'` สำหรับคู่นั้น มิฉะนั้นคืน `'NO'`
//
// ตัวอักษรเดียวก็นับเป็น substring ถ้าแคปชันฝั่งใดว่าง คู่นั้นได้ `'NO'`
//
// ### ตัวอย่าง
//
// ```ts
// optimizeStorageByCleaning(
//   ['ba', 'md', 'rj'],
//   ['af', 'ee', 'rf'],
// ) // ['YES', 'NO', 'YES']
//
// optimizeStorageByCleaning(['abcz'], ['zyx']) // ['YES']
//
// optimizeStorageByCleaning(
//   ['abc', 'xyz'],
//   ['xyz', 'abc'],
// ) // ['NO', 'NO']
// ```
//
// ในตัวอย่างแรก คู่แรกมี `a` ร่วมกัน ส่วนคู่สุดท้ายมี `r` ร่วมกัน
//
// [Clean Up Captions บน FastPrep](https://www.fastprep.io/problems/tiktok-optimize-storage-by-cleaning)

// A shared substring exists exactly when the captions share a letter.
// Use a 26-bit mask for one caption and look for a matching bit in the other.
function optimizeStorageByCleaning(forYou: string[], following: string[]): string[] {
  return forYou.map((caption, index) => {
    let letters = 0;
    for (let position = 0; position < caption.length; position++) {
      letters |= 1 << (caption.charCodeAt(position) - 97);
    }

    const other = following[index];
    for (let position = 0; position < other.length; position++) {
      const letter = 1 << (other.charCodeAt(position) - 97);
      if ((letters & letter) !== 0) return 'YES';
    }

    return 'NO';
  });
}

export = optimizeStorageByCleaning;
