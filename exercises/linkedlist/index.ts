// --- Directions (Markdown)
// สร้างคลาส `Node` กับ `LinkedList` ของ singly linked list ชุดทดสอบจะเรียกทุกเมธอดในตารางด้านล่าง
//
// `new Node(data, next)` เก็บค่าไว้ใน `data` และ `next` ถ้าไม่ส่ง `next` มาให้เป็น `null` ลิสต์ที่สร้างด้วย `new LinkedList()` เริ่มต้นโดยมี `head` เป็น `null`
//
// ### เมธอดของ `LinkedList`
//
// | เมธอด | สิ่งที่ต้องทำ |
// | --- | --- |
// | `insertFirst(data)` | สร้าง node ใหม่แล้ววางไว้หน้าสุด |
// | `insertLast(data)` | สร้าง node ใหม่แล้วต่อท้ายสุด |
// | `insertAt(data, index)` | แทรก node ใหม่ที่ `index` ถ้า `index` เกินความยาวให้ต่อท้าย |
// | `size()` | คืนจำนวน node |
// | `getFirst()` | คืน node แรก หรือ `null` ถ้าลิสต์ว่าง |
// | `getLast()` | คืน node สุดท้าย หรือ `null` ถ้าลิสต์ว่าง |
// | `getAt(index)` | คืน node ที่ `index` (เริ่มนับจาก 0) หรือ `null` ถ้าไม่มี |
// | `removeFirst()` | ลบ node แรก |
// | `removeLast()` | ลบ node สุดท้าย |
// | `removeAt(index)` | ลบ node ที่ `index` |
// | `clear()` | ลบทุก node |
// | `forEach(fn)` | เรียก `fn(node, index)` กับทุก node ตามลำดับ |
// | `[Symbol.iterator]()` | ทำให้วน `for (const node of list)` ได้ |
//
// `removeLast()` กับ `removeAt(index)` ต้องไม่ throw เมื่อลิสต์ว่างหรือ `index` เกินความยาว และการวน `for...of` บนลิสต์ว่างก็ต้องไม่ throw
//
// ### ตัวอย่าง
//
// ```ts
// const list = new LinkedList();
// list.insertFirst('a');
// list.insertFirst('b');
// list.getFirst().data; // 'b'
// list.getLast().data; // 'a'
//
// list.insertLast('c');
// list.insertAt('hi', 1);
// list.getAt(1).data; // 'hi'
// list.size(); // 4
//
// list.removeAt(1);
// list.removeLast();
// for (const node of list) console.log(node.data); // 'b' แล้ว 'a'
// ```

class Node<T = unknown, Next = never> {
  declare data: T;
  declare next: Node<T> | Next | null;
  constructor(..._args: [data: T, next?: Node<T> | Next | null]) {}
}

class LinkedList<T = unknown> {
  declare head: Node<T> | null;
  declare insertFirst: (data: T) => void;
  declare size: () => number;
  declare getFirst: () => Node<T> | null;
  declare getLast: () => Node<T> | null | undefined;
  declare clear: () => void;
  declare removeFirst: () => void;
  declare removeLast: () => void;
  declare insertLast: (data: T) => void;
  declare getAt: (index: number) => Node<T> | null;
  declare removeAt: (index: number) => void;
  declare insertAt: (data: T, index: number) => void;
  declare forEach: (fn: (node: Node<T>, index: number) => void) => void;
  declare [Symbol.iterator]: () => Generator<Node<T>, void, unknown>;
}

export { Node, LinkedList };
