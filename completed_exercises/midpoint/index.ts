import type { LinkedList, Node } from './linkedlist';

// --- Directions (Markdown)
// `midpoint(list)` คืน node ที่อยู่ตรงกลางของ `list` ถ้าจำนวน node เป็นเลขคู่ ให้คืน node ตัวสุดท้ายของครึ่งแรก
//
// ห้ามใช้ตัวแปรนับ ห้ามเรียก `size()` และวนผ่านลิสต์ได้รอบเดียว
//
// ### ตัวอย่าง
//
// ```ts
// const l = new LinkedList();
// l.insertLast('a');
// l.insertLast('b');
// l.insertLast('c');
// midpoint(l).data; // 'b'
//
// l.insertLast('d');
// midpoint(l).data; // 'b'   (ครึ่งแรกคือ 'a', 'b')
// ```

function midpoint<T>(list: LinkedList<T>): Node<T> {
  let slow = list.getFirst()!;
  let fast = list.getFirst()!;

  while (fast.next && fast.next.next) {
    slow = slow.next!;
    fast = fast.next.next;
  }

  return slow;
}

export = midpoint;
