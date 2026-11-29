// --- Directions
// comments คือคอมเมนต์ของแต่ละวิดีโอ และ spamKeywords คือคำที่บ่งบอกว่าเป็นสแปม
// คอมเมนต์จะเป็น "spam" เมื่อมีคำที่ตรงกับ keyword รวมกันอย่างน้อย 2 ครั้ง ไม่อย่างนั้นเป็น "not_spam"
// - keyword ที่ปรากฏซ้ำในคอมเมนต์เดียวกัน นับทุกครั้ง
// - เทียบแบบไม่สนตัวพิมพ์เล็ก/ใหญ่ และเทียบทั้งคำ (คำคั่นด้วยช่องว่าง "boosted" ไม่นับเป็น "boost")
// คอมเมนต์และ keyword มีแค่ตัวอักษรภาษาอังกฤษกับช่องว่าง และ keyword แต่ละตัวเป็นคำเดียว
// คืน array ของผลลัพธ์ตามลำดับคอมเมนต์
// ที่มาโจทย์: FastPrep — TikTok OA "TikTok Spam Filter"
// https://www.fastprep.io/problems/tiktok-get-spam-comments
// --- Examples
//   getSpamComments(["viral tricks to boost", "Great viral tips", "boost views and go viral"], ["viral", "boost"])
//     --> ["spam", "not_spam", "spam"]
//   getSpamComments(["The sun is bright", "Blockbuster bonanza"], ["bright", "bonanza", "paid"])
//     --> ["not_spam", "not_spam"]

// Put lower-cased keywords in a Set so each word in a comment is a single lookup.
function getSpamComments(comments: string[], spamKeywords: string[]): string[] {
  const keywords = new Set(spamKeywords.map(keyword => keyword.toLowerCase()));

  return comments.map(comment => {
    let hits = 0;
    for (const word of comment.toLowerCase().split(' ')) {
      if (keywords.has(word) && ++hits === 2) return 'spam';
    }
    return 'not_spam';
  });
}

export = getSpamComments;
