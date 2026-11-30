// --- Directions (Markdown)
// มีเซิร์ฟเวอร์หมายเลข `1` ถึง `n` และคำขอ `m` รายการ คำขอที่ `i` มาถึงเวลา `arrival[i]` และใช้เวลาประมวลผล `burstTime[i]`
//
// ### กติกา
//
// - จัดการคำขอตามเวลามาถึงจากน้อยไปมาก ถ้ามาถึงพร้อมกัน ให้เริ่มจากคำขอที่มีดัชนีเดิมน้อยกว่า
// - เลือกเซิร์ฟเวอร์ว่างที่มีหมายเลขน้อยที่สุด ถ้าไม่มีเครื่องว่าง ให้ทิ้งคำขอและบันทึก `-1`
// - เซิร์ฟเวอร์ว่างทันทีที่ถึงเวลา `arrival[i] + burstTime[i]`
//
// คืนหมายเลขเซิร์ฟเวอร์หรือ `-1` ของแต่ละคำขอตามลำดับที่ประมวลผล ตามคอลัมน์ผลลัพธ์ในภาพต้นฉบับ
//
// ### ข้อจำกัด
//
// `n` และ `m` อยู่ระหว่าง 1 ถึง 100,000 ส่วน `arrival[i]` และ `burstTime[i]` อยู่ระหว่าง 1 ถึง 10^9
//
// ### ตัวอย่าง
//
// ```ts
// getServerIndex(3, [2, 4, 1, 8, 9], [7, 9, 2, 4, 5])
// // ผลลัพธ์ [1, 2, 1, 3, 2]
// ```
//
// เมื่อเรียงตามเวลามาถึง คำขอมีหมายเลขเดิม `3`, `1`, `2`, `4`, `5` ตามลำดับ
//
// [โจทย์ต้นฉบับบน FastPrep](https://www.fastprep.io/problems/tiktok-get-server-index)

// A segment tree stores the earliest free time in each block of servers.
// Descend left whenever that block contains a server free at the arrival time.
function getServerIndex(n: number, arrival: number[], burstTime: number[]): number[] {
  const order = arrival.map((_, i) => i).sort((a, b) => arrival[a] - arrival[b] || a - b);
  let leaves = 1;
  while (leaves < n) leaves *= 2;

  const freeAt = new Float64Array(2 * leaves);
  freeAt.fill(Infinity, leaves + n);
  for (let node = leaves - 1; node > 0; node--) {
    freeAt[node] = Math.min(freeAt[2 * node], freeAt[2 * node + 1]);
  }

  return order.map(request => {
    const time = arrival[request];
    if (freeAt[1] > time) return -1;

    let node = 1;
    while (node < leaves) {
      node *= 2;
      if (freeAt[node] > time) node++;
    }

    const server = node - leaves + 1;
    freeAt[node] = time + burstTime[request];
    for (node >>= 1; node > 0; node >>= 1) {
      freeAt[node] = Math.min(freeAt[2 * node], freeAt[2 * node + 1]);
    }
    return server;
  });
}

export = getServerIndex;
