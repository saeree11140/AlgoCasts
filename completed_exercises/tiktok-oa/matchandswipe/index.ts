// --- Directions
// ครีเอเตอร์ k คน (หมายเลข 1 ถึง k) ผลัดกันเล่นกับ string videoSequence
// เริ่มจากคนที่ 1 แล้ว 2, 3, ... จนถึง k แล้ววนกลับมาคนที่ 1
// ในแต่ละตา ผู้เล่นต้องลบตัวอักษรเหมือนกัน 2 ตัวที่อยู่ติดกัน แล้วต่อส่วนที่เหลือเข้าหากัน
// ผู้เล่นที่ถึงตาแล้วไม่มีคู่ให้ลบจะแพ้ และเกมจบทันที
// ทุกคนเล่นอย่างดีที่สุด ให้คืนหมายเลขของผู้เล่นที่แพ้
// ที่มาโจทย์: FastPrep — TikTok OA "Match and Swipe"
// https://www.fastprep.io/problems/tiktok-math-and-swipe
// --- Examples
//   matchAndSwipe("pzwoowz", 3) --> 1
//   (pzwoowz → pzwwz → pzz → p ลบได้ 3 ตา ตาที่ 4 เป็นของคนที่ 1 ซึ่งไม่มีคู่ให้ลบ)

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
