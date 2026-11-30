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

// Every omitted edge has a path of no heavier edges through consecutive
// neighbors along its cheaper axis. Run Kruskal on both sets of neighbors.
function minCostToConnectServers(x: number[], y: number[]): number {
  const count = x.length;
  const order = Array.from({ length: count }, (_, server) => server);
  const parent = Int32Array.from(order);
  const componentSize = new Int32Array(count).fill(1);
  const edges: [from: number, to: number, cost: number][] = [];

  for (const coordinates of [x, y]) {
    order.sort((a, b) => coordinates[a] - coordinates[b]);
    for (let index = 1; index < count; index++) {
      const from = order[index - 1];
      const to = order[index];
      const cost = Math.min(Math.abs(x[from] - x[to]), Math.abs(y[from] - y[to]));
      edges.push([from, to, cost]);
    }
  }
  edges.sort((a, b) => a[2] - b[2]);

  const findRoot = (server: number): number => {
    while (parent[server] !== server) {
      parent[server] = parent[parent[server]];
      server = parent[server];
    }
    return server;
  };

  let total = 0;
  let components = count;
  for (const [from, to, cost] of edges) {
    let firstRoot = findRoot(from);
    let secondRoot = findRoot(to);
    if (firstRoot === secondRoot) continue;
    if (componentSize[firstRoot] < componentSize[secondRoot]) {
      [firstRoot, secondRoot] = [secondRoot, firstRoot];
    }

    parent[secondRoot] = firstRoot;
    componentSize[firstRoot] += componentSize[secondRoot];
    total += cost;
    components--;
    if (components === 1) break;
  }

  return total;
}

export = minCostToConnectServers;
