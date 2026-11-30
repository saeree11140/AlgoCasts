// --- Directions (Markdown)
// อินฟลูเอนเซอร์หมายเลข 1 ถึง `gNodes` เชื่อมกันเป็นต้นไม้ คืนผลรวมหมายเลขของคนที่เป็น secondary
//
// ### กติกา
//
// - เส้นเชื่อมที่ `i` เชื่อม `gFrom[i]` กับ `gTo[i]` ทั้งสองทิศทาง
// - วัดความยาวเส้นทางจากจำนวนเส้นเชื่อมที่ผ่าน ต้นไม้อาจมีเส้นทางที่ยาวที่สุดหลายเส้น
// - คนที่อยู่บนเส้นทางที่ยาวที่สุดอย่างน้อยหนึ่งเส้นเป็น primary คนที่เหลือเป็น secondary
//
// ### ข้อจำกัด
//
// - มีอินฟลูเอนเซอร์ 2 ถึง 100,000 คน
// - มีเส้นเชื่อม `gNodes - 1` เส้น
//
// ### ตัวอย่าง
//
// ```ts
// getSecondaryInfluencerSum(4, [1, 1, 2], [2, 3, 4]); // 0
// getSecondaryInfluencerSum(
//   6, [1, 1, 1, 2, 3], [2, 3, 4, 5, 6],
// ); // 4
// getSecondaryInfluencerSum(5, [1, 1, 2, 2], [2, 3, 4, 5]); // 0
// ```
//
// ในตัวอย่างที่สอง เส้นทางที่ยาวที่สุดผ่านหมายเลข `5 → 2 → 1 → 3 → 6` จึงมีเพียงหมายเลข `4` ที่เป็น secondary
//
// [FastPrep · TikTok: Secondary Influencers](https://www.fastprep.io/problems/tiktok-get-secondary-influencer-sum) (TikTok OA)

// All diameters pass through the same one or two centers. From these
// centers, mark each branch path reaching half the diameter (rounded down).
function getSecondaryInfluencerSum(gNodes: number, gFrom: number[], gTo: number[]): number {
  const neighbors = Array.from({ length: gNodes + 1 }, (): number[] => []);
  for (let edge = 0; edge < gFrom.length; edge++) {
    neighbors[gFrom[edge]].push(gTo[edge]);
    neighbors[gTo[edge]].push(gFrom[edge]);
  }

  const traverse = (roots: number[]) => {
    const parent = new Int32Array(gNodes + 1).fill(-1);
    const distance = new Int32Array(gNodes + 1);
    const order = [...roots];
    for (const root of roots) parent[root] = 0;

    for (let head = 0; head < order.length; head++) {
      const node = order[head];
      for (const neighbor of neighbors[node]) {
        if (parent[neighbor] !== -1) continue;
        parent[neighbor] = node;
        distance[neighbor] = distance[node] + 1;
        order.push(neighbor);
      }
    }

    return { parent, distance, order };
  };

  const firstEnd = traverse([1]).order[gNodes - 1];
  const fromEnd = traverse([firstEnd]);
  const otherEnd = fromEnd.order[gNodes - 1];
  const diameter = fromEnd.distance[otherEnd];
  const radius = Math.floor(diameter / 2);
  let center = otherEnd;
  for (let step = 0; step < radius; step++) center = fromEnd.parent[center];
  const centers = diameter % 2 === 0 ? [center] : [center, fromEnd.parent[center]];

  const rooted = traverse(centers);
  const primary = new Uint8Array(gNodes + 1);
  let total = 0;
  for (let index = rooted.order.length - 1; index >= 0; index--) {
    const node = rooted.order[index];
    if (rooted.distance[node] === radius || primary[node]) {
      const parent = rooted.parent[node];
      if (parent !== 0) primary[parent] = 1;
    } else {
      total += node;
    }
  }

  return total;
}

export = getSecondaryInfluencerSum;
