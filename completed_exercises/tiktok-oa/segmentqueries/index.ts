// --- Directions (Markdown)
// ให้ `cat` และ `cnt` ยาว `n` เท่ากัน โดย `cat[i]` เป็นหมวดของตำแหน่งที่ `i` และ `cnt[i]` เป็นจำนวนของตำแหน่งนั้น
//
// ### กติกา
//
// ทำคำสั่งทั้ง `q` รายการตามลำดับ คำสั่งที่ `i` ใช้ช่วง `l[i]` ถึง `r[i]` โดยเริ่มนับตำแหน่งจาก 1 และรวมทั้งสองปลาย
//
// ในช่วงนั้น หาค่า `cnt` สูงสุดของแต่ละหมวดที่พบ แล้วรวมเป็นผลของคำสั่ง จากนั้นเปลี่ยนค่า `cnt` ทุกรายการในช่วงเป็น `0` ก่อนทำคำสั่งถัดไป
//
// คืนอาร์เรย์ผลลัพธ์หนึ่งค่าต่อคำสั่ง
//
// ### ข้อจำกัด
//
// - `1 ≤ n ≤ 100,000` และ `0 ≤ q ≤ 100,000`
// - `0 ≤ cnt[i] ≤ 10^9` ส่วน `cat[i]` เป็นจำนวนเต็มที่ `number` แทนได้พอดี
// - `1 ≤ l[i] ≤ r[i] ≤ n`
//
// ### ตัวอย่าง
//
// ```ts
// segmentQueries(
//   [1, 2, 1, 1, 3], [5, 3, 4, 5, 2], [1, 1], [3, 5]
// )
// // ผลลัพธ์ [8, 7]
// ```
//
// ช่วงแรกได้ `5 + 3` เมื่อล้างตำแหน่ง 1 ถึง 3 แล้ว ช่วงที่สองเหลือ `5 + 2`
//
// [โจทย์ต้นฉบับบน FastPrep](https://www.fastprep.io/problems/tiktok-segment-queries)

// Each cleared index merges with the group immediately to its right.
// The rightmost index of a group is its next uncleared entry or the sentinel.
function segmentQueries(cat: number[], cnt: number[], l: number[], r: number[]): number[] {
  const parent = new Int32Array(cat.length + 1).fill(-1);
  const rightmost = Int32Array.from(parent, (_, index) => index);

  const find = (index: number): number => {
    while (parent[index] >= 0) {
      const next = parent[index];
      if (parent[next] >= 0) parent[index] = parent[next];
      index = next;
    }
    return index;
  };

  const answers: number[] = [];
  for (let query = 0; query < l.length; query++) {
    const maxima = new Map<number, number>();
    let sum = 0;
    let root = find(l[query] - 1);

    while (rightmost[root] < r[query]) {
      const index = rightmost[root];
      const category = cat[index];
      const previous = maxima.get(category) ?? 0;
      if (cnt[index] > previous) {
        sum += cnt[index] - previous;
        maxima.set(category, cnt[index]);
      }

      const nextRoot = find(index + 1);
      if (parent[root] <= parent[nextRoot]) {
        parent[root] += parent[nextRoot];
        parent[nextRoot] = root;
        rightmost[root] = rightmost[nextRoot];
      } else {
        parent[nextRoot] += parent[root];
        parent[root] = nextRoot;
        root = nextRoot;
      }
    }
    answers.push(sum);
  }
  return answers;
}

export = segmentQueries;
