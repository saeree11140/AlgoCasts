// --- Directions
// กำหนด matrix ที่มีแค่ 0 กับ 1 ให้คืนจุดศูนย์กลาง [row, col] ของรูปกากบาท X ที่ใหญ่ที่สุด
// - X มีจุดศูนย์กลาง 1 ช่อง และแขนเฉียง 4 ทิศ (ซ้ายบน ขวาบน ซ้ายล่าง ขวาล่าง) ยาวเท่ากัน
// - X ต้องอยู่ใน matrix ทั้งหมด และ "สมบูรณ์" เมื่อทุกช่องของ X เป็น 1
// - ขนาดของ X = จำนวนช่องจากจุดศูนย์กลางถึงปลายแขนหนึ่งข้าง (นับจุดศูนย์กลางด้วย)
//   ช่องเดียวคือ X ขนาด 1, มีแขนข้างละ 1 ช่องคือ X ขนาด 2
// - ถ้าขนาดใหญ่สุดเท่ากันหลายอัน เลือก row น้อยสุด แล้วจึงเลือก col น้อยสุด
// 1 <= rows, cols <= 100 และมี 1 อย่างน้อย 1 ช่อง
// ที่มาโจทย์: FastPrep — TikTok OA "Center of the Largest Perfect X-Shape"
// https://www.fastprep.io/problems/tiktok-largest-perfect-x-shape-center
// --- Examples
//   largestXShapeCenter([[1, 0, 1], [0, 1, 0], [1, 0, 1]]) --> [1, 1]   (X ขนาด 2)
//   largestXShapeCenter([[1, 1], [1, 1]]) --> [0, 0]
//   (ทุกช่องอยู่ขอบ จึงมีแค่ X ขนาด 1 เลือก row 0, col 0)

// Count how many 1s run diagonally into each cell from all four corners;
// the X size at a cell is the shortest of those four runs.
function largestXShapeCenter(matrix: number[][]): number[] {
  const rows = matrix.length;
  const cols = matrix[0].length;
  const grid = () => Array.from({ length: rows }, () => new Array<number>(cols).fill(0));
  const upLeft = grid();
  const upRight = grid();
  const downLeft = grid();
  const downRight = grid();

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (matrix[r][c] !== 1) continue;
      upLeft[r][c] = 1 + (r > 0 && c > 0 ? upLeft[r - 1][c - 1] : 0);
      upRight[r][c] = 1 + (r > 0 && c < cols - 1 ? upRight[r - 1][c + 1] : 0);
    }
  }
  for (let r = rows - 1; r >= 0; r--) {
    for (let c = 0; c < cols; c++) {
      if (matrix[r][c] !== 1) continue;
      downLeft[r][c] = 1 + (r < rows - 1 && c > 0 ? downLeft[r + 1][c - 1] : 0);
      downRight[r][c] = 1 + (r < rows - 1 && c < cols - 1 ? downRight[r + 1][c + 1] : 0);
    }
  }

  let best = [0, 0];
  let bestSize = 0;
  // Row-major scan with a strict ">" keeps the smallest row, then column, on ties.
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const size = Math.min(upLeft[r][c], upRight[r][c], downLeft[r][c], downRight[r][c]);
      if (size > bestSize) {
        bestSize = size;
        best = [r, c];
      }
    }
  }

  return best;
}

export = largestXShapeCenter;
