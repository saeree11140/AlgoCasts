// --- Directions (Markdown)
// เขียนคลาส `Node` ของ binary search tree `new Node(data)` เก็บค่าไว้ใน `data` และเริ่มด้วย `left` กับ `right` เป็น `null`
//
// `insert(data)` สร้าง node ใหม่แล้ววางในตำแหน่งที่ถูกต้อง ถ้าค่าน้อยกว่า node ปัจจุบันให้ไปทางซ้าย ถ้ามากกว่าให้ไปทางขวา แล้วทำซ้ำลงไปจนเจอช่องที่ว่าง
//
// `contains(data)` คืน node ที่มี `data` เท่ากับค่าที่หา หรือคืน `null` ถ้าไม่มี
//
// ### ตัวอย่าง
//
// ```ts
// const node = new Node(10);
// node.insert(5);
// node.insert(15);
// node.insert(17);
// node.left.data; // 5
// node.right.right.data; // 17
//
// node.contains(15) === node.right; // true
// node.contains(99); // null
// ```

class Node {
  declare data: number;
  declare left: Node | null;
  declare right: Node | null;
  constructor(..._args: [data: number]) {}
  declare insert: (data: number) => void;
  declare contains: (data: number) => Node | null;
}

export = Node;
