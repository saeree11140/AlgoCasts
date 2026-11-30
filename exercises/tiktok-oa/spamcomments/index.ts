// --- Directions (Markdown)
// ใช้คำใน `spamKeywords` ตรวจคอมเมนต์ของวิดีโอใน `comments` แล้วคืนอาร์เรย์ผลลัพธ์ตามลำดับคอมเมนต์
//
// ### กติกา
//
// - ถ้าคอมเมนต์มีคำตรงกับรายการคำสแปมรวมอย่างน้อย 2 ครั้ง ให้คืน `"spam"` สำหรับคอมเมนต์นั้น นอกนั้นคืน `"not_spam"`
// - ถ้าคำสแปมคำเดิมปรากฏซ้ำในคอมเมนต์ ให้นับทุกครั้ง
// - ใช้ช่องว่างแบ่งคำและเทียบทั้งคำโดยไม่สนตัวพิมพ์เล็กหรือใหญ่ เช่น `"boosted"` ไม่นับเป็น `"boost"`
//
// ### ข้อจำกัด
//
// คอมเมนต์และคำสแปมมีเฉพาะตัวอักษรอังกฤษกับช่องว่าง แต่ละรายการใน `spamKeywords` เป็นคำเดียว
//
// ### ตัวอย่าง
//
// ```ts
// getSpamComments(
//   [
//     "viral tricks to boost",
//     "Great viral tips",
//     "boost views and go viral",
//   ],
//   ["viral", "boost"],
// ) // ["spam", "not_spam", "spam"]
//
// getSpamComments(
//   ["The sun is bright", "Blockbuster bonanza"],
//   ["bright", "bonanza", "paid"],
// ) // ["not_spam", "not_spam"]
// ```
//
// ในชุดแรก คอมเมนต์แรกและคอมเมนต์สุดท้ายมีทั้ง `"viral"` กับ `"boost"` ส่วนในชุดที่สอง แต่ละคอมเมนต์มีคำสแปมเพียงคำเดียว
//
// [TikTok Spam Filter บน FastPrep](https://www.fastprep.io/problems/tiktok-get-spam-comments)

function getSpamComments(comments: string[], spamKeywords: string[]): string[] {
  return [];
}

export = getSpamComments;
