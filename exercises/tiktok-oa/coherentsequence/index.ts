// --- Directions (Markdown)
// `videoRatings` เก็บคะแนนของวิดีโอตามลำดับ โดยคะแนนทุกค่าไม่ซ้ำกัน หาว่าต้องนำวิดีโอออกอย่างน้อยกี่ตัวเพื่อให้ลำดับที่เหลือเป็น `coherent`
//
// ลำดับเป็น `coherent` ถ้าคะแนนเพิ่มขึ้นอย่างเคร่งครัดอยู่แล้ว หรือทำให้เพิ่มขึ้นอย่างเคร่งครัดได้ด้วยการลบวิดีโออีกหนึ่งตัว วิดีโอที่เก็บไว้ต้องอยู่ในลำดับเดิม
//
// ### ตัวอย่าง
//
// ```ts
// minDiscardToMakeSequenceCoherent([1, 10, 4, 5, 3]) // 1
// ```
//
// นำวิดีโอคะแนน `10` ออก จะเหลือ `[1, 4, 5, 3]` ลำดับนี้เป็น `coherent` เพราะถ้าลบ `3` อีกตัว คะแนนจะเรียงจากน้อยไปมาก จึงนับว่าต้องนำวิดีโอออกเพียง 1 ตัวเพื่อให้ผ่านเงื่อนไข
//
// [Interesting Watch Sequence บน FastPrep](https://www.fastprep.io/problems/tiktok-interesting-watch-sequence)

function minDiscardToMakeSequenceCoherent(videoRatings: number[]): number {
  return 0;
}

export = minDiscardToMakeSequenceCoherent;
