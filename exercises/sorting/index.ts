// --- Directions (Markdown)
// เขียนฟังก์ชันเรียงตัวเลขจากน้อยไปมาก 3 แบบ คือ `bubbleSort(arr)`, `selectionSort(arr)` และ `mergeSort(arr)` แล้วเขียน `merge(left, right)` ที่ `mergeSort` ใช้ด้วย ทุกฟังก์ชันคืนอาร์เรย์ที่เรียงแล้ว จะเรียงในอาร์เรย์เดิมหรือสร้างอาร์เรย์ใหม่ก็ได้
//
// - `bubbleSort` เทียบตัวที่อยู่ติดกันทีละคู่ และสลับถ้าตัวซ้ายมากกว่า แต่ละรอบจะดันค่ามากสุดที่เหลือไปไว้ท้าย
// - `selectionSort` หาค่าน้อยสุดในส่วนที่ยังไม่เรียง แล้วสลับมาไว้ตำแหน่งแรกของส่วนนั้น
// - `mergeSort` แบ่งอาร์เรย์ครึ่งหนึ่งไปเรื่อย ๆ จนเหลือตัวเดียว แล้วใช้ `merge` รวมกลับทีละคู่
// - `merge(left, right)` รับอาร์เรย์สองชุดที่เรียงแล้ว และคืนอาร์เรย์ที่รวมทั้งสองชุดโดยยังเรียงอยู่
//
// ### ตัวอย่าง
//
// ```ts
// const arr = [100, -40, 500, -124, 0, 21, 7];
// bubbleSort([...arr]); // [-124, -40, 0, 7, 21, 100, 500]
// selectionSort([...arr]); // [-124, -40, 0, 7, 21, 100, 500]
// mergeSort([...arr]); // [-124, -40, 0, 7, 21, 100, 500]
//
// merge([1, 10], [2, 8, 12]); // [1, 2, 8, 10, 12]
// ```

function bubbleSort(arr: number[]): number[] | undefined {
  return undefined;
}

function selectionSort(arr: number[]): number[] | undefined {
  return undefined;
}

function mergeSort(arr: number[]): number[] | undefined {
  return undefined;
}

function merge(left: number[], right: number[]): number[] | undefined {
  return undefined;
}

export = { bubbleSort, selectionSort, mergeSort, merge };
