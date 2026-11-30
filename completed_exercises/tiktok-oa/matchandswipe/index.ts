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

// Whatever order pairs are removed in, the string always reduces to the same
// result (like matching brackets), so the number of moves is fixed. A stack
// counts them, and the player whose turn comes after the last move loses.
function matchAndSwipe(videoSequence: string, k: number): number {
  const stack: string[] = [];
  let moves = 0;

  for (const clip of videoSequence) {
    if (stack.length > 0 && stack[stack.length - 1] === clip) {
      stack.pop();
      moves++;
    } else {
      stack.push(clip);
    }
  }

  return (moves % k) + 1;
}

export = matchAndSwipe;
