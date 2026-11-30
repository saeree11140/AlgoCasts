// --- Directions (Markdown)
// ใน `videoFeedback` อักขระ `'1'` คือฟีดแบ็กเชิงบวก ส่วน `'0'` คือฟีดแบ็กเชิงลบ
//
// ### กติกา
//
// เลือกช่วงติดกัน `[i, j]` ที่ยาวอย่างน้อย 1 ตัวเพื่อเก็บค่าเดิมไว้ แล้วกลับค่าทุกตัวนอกช่วง จาก `'0'` เป็น `'1'` และจาก `'1'` เป็น `'0'`
//
// ทำแบบนี้หนึ่งครั้งพอดี แล้วคืนจำนวน `'1'` ที่มากที่สุดที่ทำได้
//
// ### ตัวอย่าง
//
// ```ts
// getMaxPositiveFeedback("100110") // 5
// ```
//
// เก็บ `"11"` ไว้ที่ดัชนี `3` ถึง `4` แล้วกลับค่าที่เหลือ จะได้ `"011111"`
//
// [Maximum Positive Feedback บน FastPrep](https://www.fastprep.io/problems/tiktok-get-max-positive-feedback)

// Result = zeros outside the kept segment + ones inside it
//        = all zeros + (ones - zeros) inside the segment.
// So score each '1' as +1 and each '0' as -1 and find the best non-empty
// segment with Kadane's algorithm.
function getMaxPositiveFeedback(videoFeedback: string): number {
  let zeros = 0;
  let bestEndingHere = -Infinity;
  let best = -Infinity;

  for (const bit of videoFeedback) {
    const score = bit === '1' ? 1 : -1;
    if (bit === '0') zeros++;
    bestEndingHere = Math.max(score, bestEndingHere + score);
    best = Math.max(best, bestEndingHere);
  }

  return zeros + best;
}

export = getMaxPositiveFeedback;
