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

// Find a maximum-weight matching in the functional graph. Peel incoming trees
// from leaves to roots, then optimize each remaining cycle with and without
// its closing edge. A self-handoff uses only one endpoint.
function calculateMaxProcessingThroughput(serverTasks: number[]): number {
  const size = serverTasks.length;
  const indegree = new Int32Array(size);
  for (const receiver of serverTasks) indegree[receiver]++;

  const leaves: number[] = [];
  for (let server = 0; server < size; server++) {
    if (indegree[server] === 0) leaves.push(server);
  }

  // Base sums the detached child subtrees. Gain allows one child to send here.
  const base = new Float64Array(size);
  const childGain = new Float64Array(size);
  for (let head = 0; head < leaves.length; head++) {
    const sender = leaves[head];
    const receiver = serverTasks[sender];
    base[receiver] += base[sender] + childGain[sender];
    childGain[receiver] = Math.max(childGain[receiver], sender - childGain[sender]);

    indegree[receiver]--;
    if (indegree[receiver] === 0) leaves.push(receiver);
  }

  const edgeGain = (sender: number): number =>
    sender - childGain[sender] - childGain[serverTasks[sender]];

  const bestPathGain = (cycle: number[], startEdge: number, endEdge: number): number => {
    let twoBack = 0;
    let oneBack = 0;
    for (let edge = startEdge; edge < endEdge; edge++) {
      const best = Math.max(oneBack, twoBack + edgeGain(cycle[edge]));
      twoBack = oneBack;
      oneBack = best;
    }
    return oneBack;
  };

  let total = 0;
  for (let start = 0; start < size; start++) {
    if (indegree[start] === 0) continue;

    if (serverTasks[start] === start) {
      total += base[start] + Math.max(childGain[start], start);
      continue;
    }

    const cycle: number[] = [];
    let server = start;
    do {
      cycle.push(server);
      indegree[server] = 0;
      total += base[server] + childGain[server];
      server = serverTasks[server];
    } while (server !== start);

    const closingEdge = cycle.length - 1;
    const skipClosing = bestPathGain(cycle, 0, closingEdge);
    const takeClosing = edgeGain(cycle[closingEdge]) + bestPathGain(cycle, 1, closingEdge - 1);
    total += Math.max(skipClosing, takeClosing);
  }

  return total;
}

export = calculateMaxProcessingThroughput;
