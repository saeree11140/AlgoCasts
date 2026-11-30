// --- Directions (Markdown)
// สร้างคลาส `Node` กับ `Tree` ของต้นไม้ที่แต่ละ node มีลูกได้หลายตัว
//
// `new Node(data)` เก็บค่าไว้ใน `data` และเริ่มด้วย `children` เป็นอาร์เรย์ว่าง `add(data)` สร้าง node ลูกใหม่แล้วต่อท้าย `children` ส่วน `remove(data)` ลบลูกที่มี `data` ตรงกับค่าที่ส่งมา
//
// `new Tree()` เริ่มด้วย `root` เป็น `null` และมีเมธอด `traverseBF(fn)` กับ `traverseDF(fn)` ที่เรียก `fn(node)` กับทุก node ในต้นไม้ ต่างกันที่ลำดับ
//
// - `traverseBF` (breadth first) ไล่ทีละชั้นจากบนลงล่าง ในชั้นเดียวกันไล่จากซ้ายไปขวา
// - `traverseDF` (depth first) เรียก `fn` กับ node ก่อน แล้วลงไปในลูกทีละตัวจากซ้ายไปขวาจนสุดทาง
//
// ### ตัวอย่าง
//
// ```ts
// const t = new Tree();
// t.root = new Node('a');
// t.root.add('b');
// t.root.add('c');
// t.root.children[0].add('d');
// //     a
// //    / \
// //   b   c
// //   |
// //   d
//
// t.traverseBF(node => console.log(node.data)); // 'a', 'b', 'c', 'd'
// t.traverseDF(node => console.log(node.data)); // 'a', 'b', 'd', 'c'
// ```

class Node<T = unknown> {
  declare data: T;
  declare children: Node<T>[];
  constructor(..._args: [data: T]) {}
  declare add: (data: T) => void;
  declare remove: (data: T) => void;
}

class Tree<T = unknown> {
  declare root: Node<T> | null;
  declare traverseBF: (fn: (node: Node<T>) => void) => void;
  declare traverseDF: (fn: (node: Node<T>) => void) => void;
}

export { Tree, Node };
