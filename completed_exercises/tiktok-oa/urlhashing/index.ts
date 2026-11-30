// --- Directions (Markdown)
// แฮช `url` ทีละบล็อกด้วย `hashString` แล้วต่อตัวอักษรที่ได้ตามลำดับเป็นสตริงผลลัพธ์
//
// ### กติกา
//
// 1. แบ่ง `url` จากซ้ายไปขวา บล็อกละ `k` ตัว บล็อกสุดท้ายมีน้อยกว่า `k` ตัวได้
// 2. ให้ค่าตัวอักษร `a` ถึง `z` เป็น `0` ถึง `25` ตามลำดับ ส่วน `:`, `/` และ `.` มีค่า `26`, `27` และ `28` ตามลำดับ
// 3. บวกค่าตัวอักษรทั้งหมดในบล็อกเพื่อหาค่า `hash`
// 4. แทนบล็อกด้วยตัวอักษรที่ตำแหน่ง `hash % m` ใน `hashString` โดย `m` คือความยาวของ `hashString`
//
// ### ข้อจำกัด
//
// - `url` มีเฉพาะ `a` ถึง `z`, `:`, `/` และ `.`
// - `k >= 1`
//
// ### ตัวอย่าง
//
// ```ts
// hashUrl("https://xyz.com", "pqrst", 4);
// // "psps"
// ```
//
// เมื่อ `k = 4` จะแบ่งได้เป็น `["http", "s://", "xyz.", "com"]` เช่น บล็อก `"s://"` มีค่า `19 + 26 + 27 + 27 = 98`
// ทั้งสี่บล็อกมีค่าแฮช `60`, `98`, `100` และ `28` เมื่อหารเอาเศษด้วย `5` ได้ตำแหน่ง `0`, `3`, `0` และ `3` ใน `"pqrst"`
//
// [URL Hashing จาก TikTok OA (FastPrep)](https://www.fastprep.io/problems/tiktok-url-hashing)

function hashUrl(url: string, hashString: string, k: number): string {
  const value = (ch: string): number => {
    if (ch === ':') return 26;
    if (ch === '/') return 27;
    if (ch === '.') return 28;
    return ch.charCodeAt(0) - 97;
  };

  let result = '';
  for (let start = 0; start < url.length; start += k) {
    let sum = 0;
    for (let i = start; i < Math.min(start + k, url.length); i++) {
      sum += value(url[i]);
    }
    result += hashString[sum % hashString.length];
  }

  return result;
}

export = hashUrl;
