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

function maxLikes(prediction: number[]): number {
  return 0;
}

export = maxLikes;
