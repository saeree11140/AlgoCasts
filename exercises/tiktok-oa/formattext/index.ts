// --- Directions
// จัดหน้าข้อความแบบหนังสือพิมพ์ แล้วคืนผลเป็น array ของบรรทัด
// - paragraphs[i] คือข้อความย่อหน้าที่ i (คำคั่นด้วยช่องว่าง) และ alignments[i] คือ "LEFT" หรือ "RIGHT"
// - ในแต่ละย่อหน้า ใส่คำลงบรรทัดให้ได้มากที่สุดแบบ greedy โดยคั่นคำด้วยช่องว่าง 1 ตัว
//   และความยาวบรรทัดต้องไม่เกิน width (ย่อหน้าใหม่เริ่มบรรทัดใหม่เสมอ)
// - LEFT: เติมช่องว่างด้านหลังให้ยาว width พอดี, RIGHT: เติมช่องว่างด้านหน้าให้ยาว width พอดี
// - ครอบทุกบรรทัดด้วย '*' ซ้าย-ขวา และมีแถว '*' ยาว width + 2 ตัวไว้บนสุดและล่างสุด
// ทุกคำยาวไม่เกิน width
// ที่มาโจทย์: FastPrep — TikTok OA "Format Text"
// https://www.fastprep.io/problems/tiktok-format-text
// --- Examples
//   formatText(["abc"], ["LEFT"], 3) --> ["*****", "*abc*", "*****"]
//   formatText(["hello world"], ["LEFT"], 7)
//     --> ["*********", "*hello  *", "*world  *", "*********"]
//   ("hello world" ยาว 11 เกิน 7 จึงต้องขึ้นบรรทัดใหม่)

function formatText(paragraphs: string[], alignments: string[], width: number): string[] {
  return [];
}

export = formatText;
