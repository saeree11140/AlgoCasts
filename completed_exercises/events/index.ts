// --- Directions (Markdown)
// คลาส `Events` ใช้ผูก callback ไว้กับชื่อ event โดยมีเมธอด `on`, `trigger` และ `off`
//
// `on(eventName, callback)` บันทึก `callback` ไว้กับ `eventName` ชื่อเดียวกันบันทึกได้หลาย callback `trigger(eventName)` เรียกทุก callback ของชื่อนั้นตามลำดับที่บันทึกไว้ ถ้าชื่อนั้นไม่มี callback ก็ไม่ต้องทำอะไร ส่วน `off(eventName)` ลบทุก callback ของชื่อนั้นโดยไม่กระทบ event ชื่ออื่น
//
// ### ตัวอย่าง
//
// ```ts
// const events = new Events();
// events.on('click', () => console.log('A'));
// events.on('click', () => console.log('B'));
// events.on('hover', () => console.log('C'));
//
// events.trigger('click'); // 'A' แล้ว 'B'
// events.off('click');
// events.trigger('click'); // ไม่มี callback ถูกเรียก
// events.trigger('hover'); // 'C'
// ```

class Events {
  events: Record<string, (() => void)[]>;
  constructor() {
    this.events = {};
  }
  
  // บันทึก callback ไว้กับ eventName
  on(eventName: string, callback: () => void) {
    if (this.events[eventName]) {
      this.events[eventName].push(callback);
    } else {
      this.events[eventName] = [callback];
    }
  }

  // เรียกทุก callback ของ eventName
  trigger(eventName: string) {
    if (this.events[eventName]) {
      for (let cb of this.events[eventName]) {
        cb();
      }
    }
  }

  // ลบทุก callback ของ eventName
  off(eventName: string) {
    delete this.events[eventName];
  }
}

export = Events;
