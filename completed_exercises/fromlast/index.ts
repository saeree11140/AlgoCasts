import type { LinkedList, Node } from './linkedlist';

// --- Directions (Markdown)
// `fromLast(list, n)` คืน node ที่อยู่ห่างจาก node สุดท้ายย้อนขึ้นมา `n` ตำแหน่ง ถ้า `n` เป็น 0 ก็คือ node สุดท้าย
//
// ห้ามเรียก `size()` โจทย์รับประกันว่า `n` น้อยกว่าความยาวของลิสต์เสมอ
//
// ### ตัวอย่าง
//
// ```ts
// const list = new LinkedList();
// list.insertLast('a');
// list.insertLast('b');
// list.insertLast('c');
// list.insertLast('d');
// fromLast(list, 2).data; // 'b'
// fromLast(list, 0).data; // 'd'
// ```

function fromLast<T>(list: LinkedList<T>, n: number): Node<T> {
  let slow = list.getFirst()!;
  let fast = list.getFirst()!;

  while (n > 0) {
    fast = fast.next!;
    n--;
  }

  while (fast.next) {
    slow = slow.next!;
    fast = fast.next!;
  }

  return slow;
}

export = fromLast;
