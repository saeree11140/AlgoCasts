// --- Directions (Markdown)
// เซิร์ฟเวอร์ `i` อยู่ที่พิกัด `(x[i], y[i])` เลือกเชื่อมเซิร์ฟเวอร์คู่ใดก็ได้ โดยแต่ละเส้นสื่อสารได้ทั้งสองทาง
//
// ค่าเชื่อมเซิร์ฟเวอร์ `i` กับ `j` คือค่าที่น้อยกว่าระหว่าง `|x[i] - x[j]|` กับ `|y[i] - y[j]|`
//
// คืนค่าเชื่อมรวมที่น้อยที่สุดเพื่อให้เซิร์ฟเวอร์ทุกเครื่องสื่อสารถึงกันได้ ไม่ว่าจะเชื่อมโดยตรงหรือผ่านเครื่องอื่น
//
// ### ข้อจำกัด
//
// - `x` และ `y` มีความยาวเท่ากันตั้งแต่ 2 ถึง `10^5`
// - พิกัดเป็นจำนวนเต็มตั้งแต่ 0 ถึง `10^9` และหลายเครื่องอยู่ที่พิกัดเดียวกันได้
//
// ### ตัวอย่าง
//
// ```ts
// minCostToConnectServers([2, 4, 8], [6, 10, 9]) // 3
// minCostToConnectServers([1, 9], [5, 7]) // 2
// minCostToConnectServers([0, 10, 20], [0, 100, 1]) // 11
// ```
//
// ตัวอย่างแรกเชื่อมสองคู่ ค่าเชื่อมแต่ละคู่คือ `2` กับ `1`
//
// [TikTok Server Network Optimization บน FastPrep](https://www.fastprep.io/problems/tiktok-server-network-optimization)

function minCostToConnectServers(x: number[], y: number[]): number {
  return 0;
}

export = minCostToConnectServers;
