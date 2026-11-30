// --- Directions (Markdown)
// `prediction[i]` คือหมายเลขเทรนด์ที่จะดังในวันที่ `i` เทรนด์แต่ละหมายเลขเป็นจำนวนเต็มบวก
//
// ### กติกา
//
// เมื่อเลือกทำคอนเทนต์ตามเทรนด์ `x` จะได้ `x` ไลก์ทุกครั้งที่เทรนด์นี้ปรากฏใน `prediction` เทรนด์ที่หมายเลขต่างกัน 1 ถือว่าคล้ายกันเกินไป จึงเลือก `x - 1` หรือ `x + 1` พร้อมกับ `x` ไม่ได้
//
// หาจำนวนไลก์สูงสุด แล้วคืนเศษจากการหารด้วย `10^9 + 7`
//
// ### ตัวอย่าง
//
// ```ts
// maxLikes([1, 3, 2]) // 4
// maxLikes([2, 2, 3, 3, 3, 4]) // 9
// ```
//
// ตัวอย่างแรกเลือกเทรนด์ `1` กับ `3` ส่วนตัวอย่างที่สองเลือกเทรนด์ `3` ซึ่งปรากฏสามครั้ง จึงได้ `3 + 3 + 3` ไลก์
//
// [Max Likes บน FastPrep](https://www.fastprep.io/problems/tiktok-max-likes)

// Like "house robber" on the sorted distinct trends: taking x blocks x - 1,
// but a gap of 2 or more lets both be taken. Compare real totals and only
// apply the modulo at the end, or the comparison would be wrong.
function maxLikes(prediction: number[]): number {
  const MOD = 1000000007;
  const gain = new Map<number, number>();
  for (const trend of prediction) gain.set(trend, (gain.get(trend) ?? 0) + trend);

  const trends = [...gain.keys()].sort((a, b) => a - b);
  let take = 0;
  let skip = 0;
  let previous = -Infinity;

  for (const trend of trends) {
    const best = Math.max(take, skip);
    take = (trend === previous + 1 ? skip : best) + gain.get(trend)!;
    skip = best;
    previous = trend;
  }

  return Math.max(take, skip) % MOD;
}

export = maxLikes;
