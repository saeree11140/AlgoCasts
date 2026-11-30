// --- Directions
// เพิ่มเมธอด `peek()` ในคลาส Queue นี้ ให้คืนสมาชิกตัวถัดไปที่ `remove()` จะคืน
// (ตัวท้ายสุดของอาร์เรย์ `data`) โดยยังไม่เอาออกจากคิว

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

  peek(): T | undefined {
    return this.data[this.data.length - 1];
  }
}

export = Queue;
