import Node = require('./node');

// --- Directions (Markdown)
// `levelWidth(root)` คืนอาร์เรย์ที่ช่อง `i` คือจำนวน node ในชั้นที่ `i` ของต้นไม้ โดยชั้น 0 มีแค่ `root`
//
// node แต่ละตัวมี `data` และอาร์เรย์ `children` ที่เก็บลูกไว้ เพิ่มลูกได้ด้วย `add(data)`
//
// ### ตัวอย่าง
//
// ```ts
// const root = new Node(0);
// root.add(1);
// root.add(2);
// root.add(3);
// root.children[0].add(4);
// root.children[2].add(5);
// //       0
// //     / | \
// //    1  2  3
// //    |     |
// //    4     5
//
// levelWidth(root); // [1, 3, 2]
// ```

function levelWidth<T>(root: Node<T>): number[] {
  const arr: (Node<T> | 's')[] = [root, 's'];
  const counters = [0];

  while (arr.length > 1) {
    const node = arr.shift()!;

    if (node === 's') {
      counters.push(0);
      arr.push('s');
    } else {
      arr.push(...node.children);
      counters[counters.length - 1]++;
    }
  }

  return counters;
}

export = levelWidth;
