// --- Directions (Markdown)
// ใน `memory` ค่า `0` คือหน่วยความจำว่าง ส่วน `1` คือหน่วยที่ถูกใช้อยู่ตั้งแต่ต้น ทำคำสั่งใน `operations` ตามลำดับ แล้วคืนผลของแต่ละคำสั่งเป็นอาร์เรย์ตัวเลข
//
// ### คำสั่ง
//
// - `"alloc x"` จองช่วงว่างติดกัน `x` หน่วยที่อยู่ซ้ายสุดและมีตำแหน่งเริ่มหารด้วย `8` ลงตัว ช่วงที่จองข้ามขอบเขต 8 หน่วยถัดไปได้ ตราบใดที่ยังอยู่ใน `memory` ทั้งหมด เมื่อจองสำเร็จให้กำหนด ID ใหม่และคืนตำแหน่งเริ่ม ถ้าจองไม่ได้ให้คืน `-1`
// - `"erase id"` คืนหน่วยความจำทุกหน่วยที่จองด้วย ID นั้น แล้วคืนจำนวนหน่วยที่ปล่อย ถ้าไม่มี ID นี้หรือปล่อยไปแล้ว ให้คืน `0` หน่วยที่เป็น `1` ตั้งแต่ต้นไม่มี ID จึงปล่อยด้วยคำสั่งนี้ไม่ได้
//
// ID เริ่มที่ `1` และเพิ่มขึ้นทีละ `1` เฉพาะเมื่อ `alloc` สำเร็จ
//
// ### ตัวอย่าง
//
// ```ts
// memoryAllocator(
//   [0, 0, 0, 0, 0, 0, 0, 0],
//   ["alloc 3", "erase 1"],
// ) // [0, 3]
//
// memoryAllocator(
//   [1, 1, 1, 1, 1, 1, 1, 1],
//   ["alloc 1"],
// ) // [-1]
// ```
//
// คำสั่งชุดแรกจองได้ 3 หน่วยจากตำแหน่ง `0` แล้วปล่อยทั้ง 3 หน่วยด้วย ID `1` ส่วนชุดที่สองไม่มีหน่วยว่างให้จอง
//
// [Memory Allocator บน FastPrep](https://www.fastprep.io/problems/tiktok-memory-allocator)

// owner[i] is 0 when free, -1 when used from the start, or the ID that allocated it.
function memoryAllocator(memory: number[], operations: string[]): number[] {
  const owner = memory.map((cell): number => (cell === 1 ? -1 : 0));
  let nextId = 1;

  return operations.map(operation => {
    const [command, rawValue] = operation.split(' ');
    const value = Number(rawValue);

    if (command === 'alloc') {
      for (let start = 0; start + value <= owner.length; start += 8) {
        let free = true;
        for (let i = start; i < start + value && free; i++) free = owner[i] === 0;
        if (!free) continue;
        const id = nextId++;
        owner.fill(id, start, start + value);
        return start;
      }
      return -1;
    }

    let cleared = 0;
    for (let i = 0; i < owner.length; i++) {
      if (owner[i] === value && value > 0) {
        owner[i] = 0;
        cleared++;
      }
    }
    return cleared;
  });
}

export = memoryAllocator;
