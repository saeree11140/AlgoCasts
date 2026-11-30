// --- Directions (Markdown)
// กระจายสมาชิกทุกตัวใน `arr` ลงถังให้ใช้ถังน้อยที่สุด แล้วคืนจำนวนถังที่ใช้
//
// ### กติกา
//
// - สมาชิกแต่ละตัวอยู่ในถังเดียวและจัดลำดับใหม่ได้
// - ถังที่ใช้ต้องมีสมาชิกอย่างน้อยหนึ่งตัว จะใส่กี่ตัวก็ได้
// - ถังที่มี `x` ตัวต้องมีค่าหนึ่งที่ปรากฏมากกว่า `floor(x / 2)` ครั้ง
//
// ### ข้อจำกัด
//
// ความยาว `n = arr.length` อยู่ระหว่าง 1 ถึง 10^5 ค่าของ `arr[i]` เป็นจำนวนเต็มตั้งแต่ 1 ถึง `n`
//
// ### ตัวอย่าง
//
// ```ts
// minimumBuckets([1, 2, 2, 3, 4])
// // ผลลัพธ์ 3
// ```
//
// แบ่งเป็นถัง `[2, 2, 3]`, `[1]` และ `[4]` ได้
//
// [โจทย์ต้นฉบับบน FastPrep](https://www.fastprep.io/problems/tiktok-minimum-buckets)

// Buckets with the same majority can merge. A majority of f copies can fill
// a bucket of up to 2f - 1 items, so choose the largest frequencies first.
function minimumBuckets(arr: number[]): number {
  const n = arr.length;
  const frequency = new Int32Array(n + 1);
  for (const value of arr) frequency[value]++;

  const frequencyCounts = new Int32Array(n + 1);
  for (let value = 1; value <= n; value++) {
    frequencyCounts[frequency[value]]++;
  }

  let remaining = n;
  let buckets = 0;
  for (let count = n; count >= 1 && remaining > 0; count--) {
    const capacity = 2 * count - 1;
    const used = Math.min(frequencyCounts[count], Math.ceil(remaining / capacity));
    buckets += used;
    remaining -= used * capacity;
  }
  return buckets;
}

export = minimumBuckets;
