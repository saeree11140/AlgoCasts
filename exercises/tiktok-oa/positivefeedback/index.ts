// --- Directions
// videoFeedback เป็น string ของ '1' (ฟีดแบ็กดี) กับ '0' (ฟีดแบ็กไม่ดี)
// เลือกช่วงต่อเนื่อง [i, j] 1 ช่วง (ยาวอย่างน้อย 1 ตัว) ที่จะไม่แก้ไข
// ทุกตัวที่อยู่นอกช่วงนี้จะถูกกลับค่า ('0' เป็น '1' และ '1' เป็น '0')
// ต้องทำแบบนี้พอดี 1 ครั้ง คืนจำนวน '1' ที่มากที่สุดที่เป็นไปได้หลังทำ
// ที่มาโจทย์: FastPrep — TikTok OA "Maximum Positive Feedback"
// https://www.fastprep.io/problems/tiktok-get-max-positive-feedback
// --- Examples
//   getMaxPositiveFeedback("100110") --> 5
//   (ไม่แก้ index 3..4 ที่เป็น "11" แล้วกลับค่าที่เหลือ: "100110" → "011111")

function getMaxPositiveFeedback(videoFeedback: string): number {
  return 0;
}

export = getMaxPositiveFeedback;
