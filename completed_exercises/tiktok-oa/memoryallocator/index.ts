// --- Directions
// memory เป็น array ของ 0 กับ 1 (0 = ว่าง, 1 = ถูกใช้อยู่แล้วตั้งแต่ต้น)
// ทำคำสั่งใน operations ตามลำดับ และคืนผลของทุกคำสั่งเป็น array ของตัวเลข
// - "alloc x": หาช่วงว่างติดกัน x หน่วยที่อยู่ซ้ายสุด โดยตำแหน่งเริ่มต้องหารด้วย 8 ลงตัว
//   (ช่วงยาวเลยขอบ 8 ถัดไปได้ แต่ต้องอยู่ใน memory ทั้งหมด)
//   ถ้าเจอ ให้จองช่วงนั้นด้วย ID ใหม่แล้วคืนตำแหน่งเริ่ม ถ้าไม่เจอคืน -1
// - "erase id": ปล่อยทุกหน่วยที่จองด้วย ID นี้ให้ว่าง แล้วคืนจำนวนหน่วยที่ปล่อย
//   (ID ที่ไม่มีหรือถูกลบไปแล้วคืน 0 และหน่วยที่เป็น 1 ตั้งแต่ต้นไม่มี ID จึงลบไม่ได้)
// ID เริ่มที่ 1 และเพิ่มทีละ 1 เฉพาะเมื่อ alloc สำเร็จ
// ที่มาโจทย์: FastPrep — TikTok OA "Memory Allocator"
// https://www.fastprep.io/problems/tiktok-memory-allocator
// --- Examples
//   memoryAllocator([0, 0, 0, 0, 0, 0, 0, 0], ["alloc 3", "erase 1"]) --> [0, 3]
//   memoryAllocator([1, 1, 1, 1, 1, 1, 1, 1], ["alloc 1"]) --> [-1]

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
