// --- Directions (Markdown)
// อาร์เรย์ `arr` เก็บความยาวคลิปตามลำดับ ใช้ช่วงความยาว `[l[i], r[i]]` ของแต่ละคำถามเพื่อหาว่าจะแบ่งคลิปทั้งหมดได้มากที่สุดกี่กลุ่ม
//
// ### กติกา
//
// - แบ่งคลิปตามลำดับเดิมเป็นกลุ่มติดกัน แต่ละกลุ่มต้องมีอย่างน้อยหนึ่งคลิป และแต่ละคลิปต้องอยู่ในกลุ่มเดียว
// - ในแต่ละกลุ่ม จำนวนคลิปที่ความยาวอยู่ในช่วง `[l[i], r[i]]` ต้องมากกว่าจำนวนคลิปที่ความยาวอยู่นอกช่วง นับค่าที่ตรงกับขอบทั้งสองด้วย
// - คืนจำนวนกลุ่มมากที่สุดของแต่ละข้อ ตามลำดับคำถามเดิม ถ้าแบ่งไม่ได้ ให้คืน `0` สำหรับข้อนั้น
//
// ### ข้อจำกัด
//
// - `arr` มี 1 ถึง 100,000 ค่า และมีคำถาม 1 ถึง 100,000 ข้อ
// - `l.length = r.length` และ `l[i] ≤ r[i]`
// - ค่าทุกค่าใน `arr`, `l` และ `r` เป็นจำนวนเต็มตั้งแต่ 1 ถึง 10^9
//
// ### ตัวอย่าง
//
// ในกรณีแรก เกณฑ์ `[4, 8]` แบ่งได้ 3 กลุ่มเป็น `[6]`, `[4]` และ `[5, 1, 7]` ส่วนเกณฑ์ `[1, 5]` ต้องเก็บคลิปทั้งหมดไว้เป็นกลุ่มเดียว
//
// ```ts
// findMaximumShorts([6, 4, 5, 1, 7], [4, 1], [8, 5]); // [3, 1]
// findMaximumShorts([5, 6, 7, 8, 9], [1], [4]); // [0]
// findMaximumShorts(
//   [7, 8, 2, 11, 9, 6, 5], [2, 5], [8, 8],
// ); // [3, 1]
// ```
//
// [FastPrep · Maximum Shown Segments](https://www.fastprep.io/problems/tiktok-max-shown-segments) (TikTok OA)

// Give each clip +1 inside the range and -1 outside. If the total is d > 0,
// cut at the first prefix with each sum 1 through d - 1. Every piece has sum 1,
// and d is also an upper bound because each valid piece has positive integer sum.
function findMaximumShorts(arr: number[], l: number[], r: number[]): number[] {
  const sorted = [...arr].sort((a, b) => a - b);
  const lowerBound = (target: number): number => {
    let start = 0;
    let end = sorted.length;
    while (start < end) {
      const middle = Math.floor((start + end) / 2);
      if (sorted[middle] < target) start = middle + 1;
      else end = middle;
    }
    return start;
  };

  return l.map((left, i) => {
    const inside = lowerBound(r[i] + 1) - lowerBound(left);
    return Math.max(0, 2 * inside - arr.length);
  });
}

export = findMaximumShorts;
