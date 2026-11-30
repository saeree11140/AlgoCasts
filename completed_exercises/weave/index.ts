// --- Directions (Markdown)
// `weave(sourceOne, sourceTwo)` รับคิวสองคิว แล้วคืนคิวใหม่ที่หยิบสมาชิกจากสองคิวสลับกัน โดยเริ่มจาก `sourceOne` ถ้าคิวหนึ่งหมดก่อน ให้หยิบจากอีกคิวต่อจนหมด และห้ามใส่ `undefined` ลงในคิวใหม่
//
// ใช้ได้แค่ `add`, `remove` และ `peek` ของคิว ห้ามแตะอาร์เรย์ `data` ที่อยู่ข้างใน
//
// ในเว็บ `Queue` ใน `queue.ts` มี `peek` ให้แล้ว ถ้าทำในโฟลเดอร์ `exercises/weave` ต้องเขียน `peek` ใน `queue.ts` ก่อน
//
// ### ตัวอย่าง
//
// ```ts
// const one = new Queue();
// one.add(1);
// one.add(2);
// const two = new Queue();
// two.add('Hi');
// two.add('There');
//
// const q = weave(one, two);
// q.remove(); // 1
// q.remove(); // 'Hi'
// q.remove(); // 2
// q.remove(); // 'There'
// q.remove(); // undefined
// ```

import Queue = require('./queue');

function weave<A, B>(sourceOne: Queue<A>, sourceTwo: Queue<B>): Queue<A | B> {
  const q = new Queue<A | B>();

  while (sourceOne.peek() || sourceTwo.peek()) {
    if (sourceOne.peek()) {
      q.add(sourceOne.remove()!);
    }

    if (sourceTwo.peek()) {
      q.add(sourceTwo.remove()!);
    }
  }

  return q;
}

export = weave;
