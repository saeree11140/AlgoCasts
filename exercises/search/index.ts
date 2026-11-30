// --- Directions (Markdown)
// เขียนฟังก์ชันค้นหา `target` ในอาร์เรย์ `arr` ทั้งสามแบบ
//
// ### ฟังก์ชันที่ต้องเขียน
//
// - `linearSearch(arr, target)` ไล่จากซ้ายไปขวาทีละตัว อาร์เรย์จะเรียงหรือไม่ก็ได้ ถ้ามีค่าซ้ำให้คืนตำแหน่งแรกที่พบ
// - `binarySearch(arr, target)` ใช้ `while` เพื่อลดช่วงค้นหาลงทีละครึ่ง อาร์เรย์ต้องเรียงจากน้อยไปมากและมีค่าไม่ซ้ำกัน
// - `binarySearchRecursive(arr, target)` ใช้เงื่อนไขเดียวกับ `binarySearch` แต่เรียกตัวเองแบบ recursion โดยส่ง `left` และ `right` ให้แต่ละครั้ง ห้ามตัดอาร์เรย์ด้วย `slice`
//
// ### ค่าที่คืน
//
// ทุกฟังก์ชันคืนตำแหน่งของ `target` โดยนับจาก `0` ถ้าหาไม่เจอให้คืน `-1`
//
// ### ตัวอย่าง
//
// ```ts
// linearSearch([7, 3, 9, 4], 4) // 3
// linearSearch([7, 3, 9, 4], 5) // -1
// binarySearch([1, 3, 5, 7, 9, 11], 9) // 4
// binarySearchRecursive([1, 3, 5, 7, 9, 11], 2) // -1
// ```

function linearSearch(arr: number[], target: number): number | undefined {
  return undefined;
}

function binarySearch(arr: number[], target: number): number | undefined {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    let mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }

  return -1;
}

function binarySearchRecursive(
  arr: number[],
  target: number,
): number | undefined {
  return undefined;
}

export = { linearSearch, binarySearch, binarySearchRecursive };
