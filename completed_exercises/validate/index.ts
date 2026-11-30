import Node = require('./node');

// --- Directions (Markdown)
// `validate(node)` ตรวจว่าต้นไม้ที่มี `node` เป็นราก เป็น binary search tree ที่ถูกต้องหรือไม่ ทุก node ใน subtree ด้านซ้ายต้องมีค่าน้อยกว่า node นั้น และทุก node ใน subtree ด้านขวาต้องมีค่ามากกว่า
//
// เทียบกับลูกโดยตรงอย่างเดียวไม่พอ ในตัวอย่างด้านล่าง 999 มากกว่า 0 ซึ่งเป็นพ่อของมัน แต่ 999 อยู่ใน subtree ซ้ายของ 10 ต้นไม้นี้จึงไม่ถูกต้อง
//
// `min` กับ `max` เป็นพารามิเตอร์เสริมไว้ส่งขอบเขตตอนเรียกซ้ำ การเรียกครั้งแรกส่งแค่ `node`
//
// ### ตัวอย่าง
//
// ```ts
// const n = new Node(10);
// n.insert(5);
// n.insert(15);
// n.insert(0);
// n.insert(20);
// validate(n); // true
//
// n.left.left.right = new Node(999);
// validate(n); // false
// ```

function validate(node: Node, min: number | null = null, max: number | null = null): boolean {
  if (max !== null && node.data > max) {
    return false;
  }

  if (min !== null && node.data < min) {
    return false;
  }

  if (node.left && !validate(node.left, min, node.data)) {
    return false;
  }

  if (node.right && !validate(node.right, node.data, max)) {
    return false;
  }

  return true;
}

export = validate;
