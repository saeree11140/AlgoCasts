// --- Directions (Markdown)
// `serverTasks[i]` คือหมายเลขเซิร์ฟเวอร์ที่เครื่อง `i` ส่งงานให้ เลือกรายการส่งงานให้ได้คะแนนรวมมากที่สุด
//
// ### กติกา
//
// - เมื่อเลือกให้เครื่อง `i` ส่งงาน จะได้ `i` คะแนน เครื่องที่ส่งและเครื่องที่รับจะใช้ในรายการส่งงานอื่นอีกไม่ได้
// - ถ้าเครื่อง `i` ส่งงานให้ตัวเอง จะใช้เพียงเครื่อง `i` และยังได้ `i` คะแนน
//
// ### ข้อจำกัด
//
// มีเซิร์ฟเวอร์ `n` เครื่อง โดย `n` อยู่ระหว่าง 1 ถึง 200,000 หมายเลขเซิร์ฟเวอร์และปลายทางนับจาก `0` ถึง `n - 1`
//
// ### ตัวอย่าง
//
// ```ts
// calculateMaxProcessingThroughput([0, 1, 2]) // 3
// calculateMaxProcessingThroughput([2, 1, 0]) // 3
// calculateMaxProcessingThroughput([3, 0, 1, 2]) // 4
// ```
//
// ตัวอย่างสุดท้ายให้เครื่อง `1` ส่งงานไปเครื่อง `0` และให้เครื่อง `3` ส่งไปเครื่อง `2` ได้คะแนนรวม `1 + 3 = 4`
//
// [Maximize Throughput (AMS) บน FastPrep](https://www.fastprep.io/problems/tiktok-calculate-max-processing-throughput)

function calculateMaxProcessingThroughput(serverTasks: number[]): number {
  return 0;
}

export = calculateMaxProcessingThroughput;
