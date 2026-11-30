// --- Directions (Markdown)
// เขียนคลาส `Queue` ที่ทำงานเหมือนข้อ Queue แต่เก็บข้อมูลด้วย `Stack` สองตัวจาก `./stack` ห้ามสร้างอาร์เรย์ในคลาส `Queue` เอง `Stack` ที่ให้มามี `push`, `pop` และ `peek`
//
// `Queue` ต้องมี `add(record)`, `remove()` และ `peek()` โดย `remove()` เอาสมาชิกที่เข้าคิวก่อนสุดออกแล้วคืนค่านั้น หรือคืน `undefined` เมื่อคิวว่าง ส่วน `peek()` คืนสมาชิกตัวเดียวกันโดยไม่เอาออก
//
// ### ตัวอย่าง
//
// ```ts
// const q = new Queue();
// q.add(1);
// q.add(2);
// q.peek(); // 1
// q.remove(); // 1
// q.remove(); // 2
// ```

import Stack = require('./stack');

class Queue<T = unknown> {
  declare add: (record: T) => void;
  declare remove: () => T | undefined;
  declare peek: () => T | undefined;
}

export = Queue;
