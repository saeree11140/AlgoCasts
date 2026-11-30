import type { LinkedList, Node } from './linkedlist';

// --- Directions (Markdown)
// `circular(list)` คืน `true` ถ้าเดินตาม `next` จาก `head` ไปเรื่อย ๆ แล้ววนกลับมาเจอ node ที่เคยผ่านแล้ว และคืน `false` ถ้าเดินไปจนเจอ `next` ที่เป็น `null`
//
// วงอาจวนกลับไปที่ `head` หรือที่ node ตรงกลางก็ได้
//
// ### ตัวอย่าง
//
// ```ts
// const l = new LinkedList();
// const a = new Node('a');
// const b = new Node('b');
// const c = new Node('c');
// l.head = a;
// a.next = b;
// b.next = c;
//
// c.next = b;
// circular(l); // true
//
// c.next = null;
// circular(l); // false
// ```

function circular<T>(list: LinkedList<T>): boolean {
  let slow = list.getFirst()!;
  let fast = list.getFirst()!;

  while (fast.next && fast.next.next) {
    slow = slow.next!;
    fast = fast.next.next;

    if (slow === fast) {
      return true;
    }
  }

  return false;
}

export = circular;
