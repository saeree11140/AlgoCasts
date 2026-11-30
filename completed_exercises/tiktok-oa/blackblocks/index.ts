// --- Directions (Markdown)
// ในตารางขนาด `rows × cols` พิกัด `[row, col]` ใน `black` คือช่องสีดำ แต่ละพิกัดปรากฏครั้งเดียว ช่องที่เหลือเป็นสีขาว
//
// นับบล็อกขนาด `2 × 2` ที่มีช่องสีดำจำนวนต่าง ๆ โดยแต่ละบล็อกใช้ 2 แถวติดกันและ 2 คอลัมน์ติดกัน คืนอาร์เรย์ยาว 5 ค่า ให้ `result[i]` เป็นจำนวนบล็อกที่มีช่องสีดำ `i` ช่องพอดี ตั้งแต่ `i = 0` ถึง `i = 4`
//
// ### ข้อจำกัด
//
// - `2 <= rows, cols <= 10^5`
// - `0 <= black.length <= 500`
//
// ตารางอาจมีถึง `10^10` ช่อง การตรวจทีละช่องจึงไม่ทัน
//
// ### ตัวอย่าง
//
// ```ts
// countBlackBlocks(3, 3, [[0, 0], [0, 1], [1, 0]]);
// // [1, 2, 0, 1, 0]
// ```
//
// บล็อกที่มีมุมซ้ายบน `[0, 0]` มีช่องดำ 3 ช่อง บล็อกที่เริ่มที่ `[0, 1]` และ `[1, 0]` มีช่องดำบล็อกละ 1 ช่อง ส่วนบล็อกที่เริ่มที่ `[1, 1]` เป็นสีขาวทั้งหมด
//
// ในโจทย์ต้นฉบับใช้ชื่อฟังก์ชัน `solution`
//
// [Count 2x2 Submatrices by Black Cells จาก TikTok OA (FastPrep)](https://www.fastprep.io/problems/tiktok-count-black-blocks)

// Each black cell touches at most four blocks, so only count blocks that
// contain a black cell; every other block has 0 black cells.
function countBlackBlocks(rows: number, cols: number, black: number[][]): number[] {
  const blackInBlock = new Map<number, number>();

  for (const [row, col] of black) {
    for (let top = row - 1; top <= row; top++) {
      for (let left = col - 1; left <= col; left++) {
        if (top < 0 || left < 0 || top >= rows - 1 || left >= cols - 1) continue;
        const key = top * cols + left;
        blackInBlock.set(key, (blackInBlock.get(key) ?? 0) + 1);
      }
    }
  }

  const result = [0, 0, 0, 0, 0];
  for (const count of blackInBlock.values()) result[count]++;
  result[0] = (rows - 1) * (cols - 1) - blackInBlock.size;
  return result;
}

export = countBlackBlocks;
