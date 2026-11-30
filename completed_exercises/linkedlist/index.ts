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
  data: T;
  next: Node<T> | Next | null;
  constructor(data: T, next: Node<T> | Next | null = null) {
    this.data = data;
    this.next = next;
  }
}

class LinkedList<T = unknown> {
  head: Node<T> | null;
  constructor() {
    this.head = null;
  }

  insertFirst(data: T) {
    this.head = new Node<T>(data, this.head);
  }

  size() {
    let counter = 0;
    let node: Node<T> | null = this.head;

    while (node) {
      counter++;
      node = node.next;
    }

    return counter;
  }

  getFirst() {
    return this.head;
  }

  getLast() {
    if (!this.head) {
      return null;
    }

    let node: Node<T> | null = this.head;
    while (node) {
      if (!node.next) {
        return node;
      }
      node = node.next;
    }
  }

  clear() {
    this.head = null;
  }

  removeFirst() {
    if (!this.head) {
      return;
    }

    this.head = this.head.next;
  }

  removeLast() {
    if (!this.head) {
      return;
    }

    if (!this.head.next) {
      this.head = null;
      return;
    }

    let previous = this.head;
    let node = this.head.next;
    while (node.next) {
      previous = node;
      node = node.next;
    }
    previous.next = null;
  }

  insertLast(data: T) {
    const last = this.getLast();

    if (last) {
      // There are some existing nodes in our chain
      last.next = new Node<T>(data);
    } else {
      // The chain is empty!
      this.head = new Node<T>(data);
    }
  }

  getAt(index: number) {
    let counter = 0;
    let node: Node<T> | null = this.head;
    while (node) {
      if (counter === index) {
        return node;
      }

      counter++;
      node = node.next;
    }
    return null;
  }

  removeAt(index: number) {
    if (!this.head) {
      return;
    }

    if (index === 0) {
      this.head = this.head.next;
      return;
    }

    const previous = this.getAt(index - 1);
    if (!previous || !previous.next) {
      return;
    }
    previous.next = previous.next.next;
  }

  insertAt(data: T, index: number) {
    if (!this.head) {
      this.head = new Node<T>(data);
      return;
    }

    if (index === 0) {
      this.head = new Node<T>(data, this.head);
      return;
    }

    const previous = (this.getAt(index - 1) || this.getLast())!;
    const node = new Node<T>(data, previous.next);
    previous.next = node;
  }

  forEach(fn: (node: Node<T>, index: number) => void) {
    let node: Node<T> | null = this.head;
    let counter = 0;
    while (node) {
      fn(node, counter);
      node = node.next;
      counter++;
    }
  }

  *[Symbol.iterator]() {
    let node: Node<T> | null = this.head;
    while (node) {
      yield node;
      node = node.next;
    }
  }
}

export { Node, LinkedList };
