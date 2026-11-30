// --- Directions (Markdown)
// สร้างคลาส `Queue` ที่มีเมธอด `add(record)` กับ `remove()` ค่าที่ `add` เข้าไปจะอยู่ในคิวจนกว่าจะถูก `remove` และค่าที่เข้าก่อนต้องออกก่อน (First In, First Out)
//
// ถ้าเรียก `remove()` ตอนคิวว่าง ให้คืน `undefined`
//
// ### ตัวอย่าง
//
// ```ts
// const q = new Queue();
// q.add(1);
// q.add(2);
// q.remove(); // 1
// q.remove(); // 2
// q.remove(); // undefined
// ```

class Queue<T = unknown> {
  data: T[];
  constructor() {
    this.data = [];
  }

  add(record: T) {
    this.data.unshift(record);
  }

  remove() {
    return this.data.pop();
  }
}

export = Queue;
