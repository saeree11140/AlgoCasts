// --- Directions
// เครือข่าย server เป็น perfect binary tree มี n server หมายเลข 0 ถึง n - 1 (n = 2^h - 1)
// - server 0 เป็น root, ลูกของ server i คือ 2i + 1 และ 2i + 2 (ถ้ามี)
// - latency[i - 1] คือค่าหน่วงของเส้นเชื่อมระหว่าง server i กับพ่อของมัน (สำหรับ i >= 1)
// - latency จาก root ไป leaf คือผลรวมของค่าหน่วงตามเส้นทาง
// ต้องการให้ทุก leaf มี latency จาก root เท่ากัน โดยเพิ่มค่าหน่วงของเส้นเชื่อมได้แต่ลดไม่ได้
// คืนผลรวมค่าหน่วงที่ต้องเพิ่มน้อยที่สุด
// ที่มาโจทย์: FastPrep — TikTok OA "Equalize Server Latency"
// https://www.fastprep.io/problems/tiktok-min-additional-latency
// --- Examples
//   minAdditionalLatency(7, [3, 1, 2, 1, 5, 4]) --> 3   (เพิ่ม 1 ที่ 3 เส้น ทุก leaf ได้ latency 6)
//   minAdditionalLatency(3, [10, 5]) --> 5   (เพิ่มเส้น 0 → 2 อีก 5)

// Work bottom-up: at each server, the lighter child path must be raised to
// match the heavier one, and raising it at the child edge is cheapest because
// that edge covers every leaf below it.
function minAdditionalLatency(n: number, latency: number[]): number {
  // longest[i] = largest latency from server i down to a leaf, after fixing its subtree
  const longest = new Array<number>(n).fill(0);
  const edge = (i: number): number => latency[i - 1];
  let added = 0;

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    const left = 2 * i + 1;
    const right = 2 * i + 2;
    const leftPath = edge(left) + longest[left];
    const rightPath = edge(right) + longest[right];
    added += Math.abs(leftPath - rightPath);
    longest[i] = Math.max(leftPath, rightPath);
  }

  return added;
}

export = minAdditionalLatency;
