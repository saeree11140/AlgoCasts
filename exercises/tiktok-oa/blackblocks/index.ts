// --- Directions
// ตารางขนาด rows × cols มีบางช่องเป็นสีดำ ตำแหน่ง [row, col] ของช่องดำทุกช่องอยู่ใน black (ไม่ซ้ำกัน)
// ช่องอื่นเป็นสีขาวทั้งหมด
// สำหรับ blackCount ตั้งแต่ 0 ถึง 4 ให้นับจำนวน submatrix ขนาด 2 × 2 (2 แถวติดกัน × 2 คอลัมน์ติดกัน)
// ที่มีช่องดำพอดี blackCount ช่อง
// คืน array ยาว 5 โดย result[i] = จำนวน submatrix 2 × 2 ที่มีช่องดำ i ช่อง
// 2 <= rows, cols <= 10^5 และ 0 <= black.length <= 500
// (ตารางใหญ่ได้ถึง 10^10 ช่อง ไล่ทุกช่องไม่ทัน)
// ที่มาโจทย์: FastPrep — TikTok OA "Count 2x2 Submatrices by Black Cells" (ต้นฉบับชื่อฟังก์ชัน solution)
// https://www.fastprep.io/problems/tiktok-count-black-blocks
// --- Examples
//   countBlackBlocks(3, 3, [[0, 0], [0, 1], [1, 0]]) --> [1, 2, 0, 1, 0]
//   (มุมซ้ายบนที่ (0, 0) มีดำ 3 ช่อง, (0, 1) กับ (1, 0) มีดำ 1 ช่อง, (1, 1) ไม่มีดำ)

function countBlackBlocks(rows: number, cols: number, black: number[][]): number[] {
  return [];
}

export = countBlackBlocks;
