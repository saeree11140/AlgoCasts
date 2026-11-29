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

function largestXShapeCenter(matrix: number[][]): number[] {
  return [];
}

export = largestXShapeCenter;
