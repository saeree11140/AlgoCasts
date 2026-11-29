// --- Directions
// prediction[i] คือเทรนด์ที่จะดังในวันที่ i (เทรนด์เป็นจำนวนเต็มบวก)
// เลือกชุดเทรนด์ที่จะทำคอนเทนต์ ถ้าเลือกเทรนด์ x จะได้ x ไลก์ทุกครั้งที่ x ปรากฏใน prediction
// แต่ถ้าเลือก x แล้ว จะเลือก x - 1 หรือ x + 1 ไม่ได้ (เพราะคล้ายกันเกินไป)
// คืนจำนวนไลก์ที่มากที่สุด โดย mod 10^9 + 7
// ที่มาโจทย์: FastPrep — TikTok OA "Max Likes"
// https://www.fastprep.io/problems/tiktok-max-likes
// --- Examples
//   maxLikes([1, 3, 2]) --> 4   (เลือก 1 กับ 3)
//   maxLikes([2, 2, 3, 3, 3, 4]) --> 9   (เลือก 3 ได้ 3 + 3 + 3)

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
