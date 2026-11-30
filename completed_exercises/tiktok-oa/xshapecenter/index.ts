// --- Directions (Markdown)
// คืนตำแหน่ง `[row, col]` ของจุดศูนย์กลางรูป X ที่สมบูรณ์และใหญ่ที่สุดใน `matrix` ซึ่งมีค่า `0` หรือ `1` ในแต่ละช่อง
//
// ### กติกา
//
// - รูป X มีจุดศูนย์กลาง 1 ช่อง และแขนยาวเท่ากันในแนวเฉียงซ้ายบน ขวาบน ซ้ายล่าง และขวาล่าง
// - รูป X สมบูรณ์เมื่อทุกช่องของรูปอยู่ในเมทริกซ์และมีค่า `1`
// - วัดขนาดจากจำนวนช่องระหว่างจุดศูนย์กลางถึงปลายแขนหนึ่งข้าง นับรวมทั้งจุดศูนย์กลางและปลายแขน ช่องเดียวจึงมีขนาด 1 และรูปที่มีแขนข้างละหนึ่งช่องมีขนาด 2
// - ถ้ามีหลายรูปขนาดใหญ่สุดเท่ากัน ให้เลือกจุดศูนย์กลางที่มี `row` น้อยที่สุด แล้วใช้ `col` น้อยที่สุดตัดสินเมื่ออยู่แถวเดียวกัน
//
// ### ข้อจำกัด
//
// - `1 <= rows, cols <= 100`
// - มีช่องที่เป็น `1` อย่างน้อยหนึ่งช่อง
//
// ### ตัวอย่าง
//
// ```ts
// largestXShapeCenter([
//   [1, 0, 1],
//   [0, 1, 0],
//   [1, 0, 1],
// ]);
// // [1, 1]
//
// largestXShapeCenter([[1, 1], [1, 1]]);
// // [0, 0]
// ```
//
// ตารางแรกมีรูป X ขนาด 2 ส่วนตารางที่สองมีทุกช่องอยู่ริมขอบ จึงมีได้เพียงรูปขนาด 1 และเลือกช่อง `[0, 0]`
//
// [Center of the Largest Perfect X-Shape จาก TikTok OA (FastPrep)](https://www.fastprep.io/problems/tiktok-largest-perfect-x-shape-center)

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
