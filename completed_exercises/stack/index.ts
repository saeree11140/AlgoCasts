// --- Directions (Markdown)
// คลาส `Stack` ต้องมีเมธอด `push(record)`, `pop()` และ `peek()` ค่าที่ `push` เข้าไปทีหลังจะออกก่อน (Last In, First Out)
//
// `pop()` เอาค่าบนสุดออกแล้วคืนค่านั้น ส่วน `peek()` คืนค่าบนสุดโดยไม่เอาออก
//
// ### ตัวอย่าง
//
// ```ts
// const s = new Stack();
// s.push(1);
// s.push(2);
// s.peek(); // 2
// s.pop(); // 2
// s.pop(); // 1
// ```

class Stack<T = unknown> {
  data: T[];
  constructor() {
    this.data = [];
  }

  push(record: T) {
    this.data.push(record);
  }

  pop() {
    return this.data.pop();
  }

  peek(): T | undefined {
    return this.data[this.data.length - 1];
  }
}

export = Stack;
