// --- Directions (Markdown)
// ครีเอเตอร์ `k` คนผลัดกันลบตัวอักษรจาก `videoSequence` เริ่มจากคนที่ `1` ไปจนถึงคนที่ `k` แล้ววนกลับมาคนแรก
//
// ### กติกา
//
// ในแต่ละตา ผู้เล่นต้องลบตัวอักษรที่เหมือนกันและอยู่ติดกัน 1 คู่ แล้วต่อส่วนที่เหลือเข้าด้วยกัน ถ้าถึงตาใครแล้วไม่มีคู่ให้ลบ คนนั้นแพ้และเกมจบทันที
//
// เมื่อทุกคนเล่นอย่างดีที่สุด ให้คืนหมายเลขของผู้เล่นที่แพ้
//
// ### ตัวอย่าง
//
// ```ts
// matchAndSwipe("pzwoowz", 3) // 1
// ```
//
// ลบได้ 3 ตาตามลำดับ `pzwoowz` → `pzwwz` → `pzz` → `p` ตาที่ 4 กลับมาที่คนแรก ซึ่งไม่มีคู่ให้ลบ
//
// [Match and Swipe บน FastPrep](https://www.fastprep.io/problems/tiktok-math-and-swipe)

function matchAndSwipe(videoSequence: string, k: number): number {
  return 0;
}

export = matchAndSwipe;
