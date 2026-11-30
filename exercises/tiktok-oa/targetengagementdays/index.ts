// --- Directions (Markdown)
// เริ่มที่ `initialScore` ก่อนวันแรก คืนจำนวนวันที่น้อยที่สุดที่จะทำคะแนนให้ถึง `targetScore` หรือสูงกว่า
//
// ### กติกา
//
// ในวันที่ `d` ซึ่งเริ่มนับจาก 1 ให้เลือกทำอย่างเดียว
//
// - เพิ่มคะแนนเอง ได้ `d` แต้ม
// - ฝึกด้วยชุดข้อมูลหนึ่งชุดจาก `trainingScore` ถ้าชุดนั้นมีคะแนน `x` และคะแนนปัจจุบันอย่างน้อย `x` จะได้เพิ่ม `x` แต้ม ใช้ชุดข้อมูลแต่ละตำแหน่งได้ครั้งเดียว
//
// ถ้าคะแนนถึงเป้าตั้งแต่ต้น ให้คืน `0`
//
// ### ข้อจำกัด
//
// - คะแนนทุกค่าเป็นจำนวนเต็มตั้งแต่ `0` ถึง `Number.MAX_SAFE_INTEGER`
// - `trainingScore` อาจว่างได้
//
// ### ตัวอย่าง
//
// ตัวอย่างแรกเพิ่มคะแนนเองในวันที่ 1, 2, 4 และ 5 ใช้ชุดคะแนน `3` ในวันที่ 3 และชุดคะแนน `15` ในวันที่ 6 จึงถึงเป้าในวันที่ 6
//
// ```ts
// minDaysToTargetEngagement(0, 30, [15, 3, 2]); // 6
// minDaysToTargetEngagement(3, 16, [7, 3, 5]); // 3
// minDaysToTargetEngagement(0, 10, [12]); // 4
// ```
//
// [FastPrep · Minimum Days to Target Engagement](https://www.fastprep.io/problems/tiktok-min-days-to-target-engagement) (TikTok OA)

function minDaysToTargetEngagement(initialScore: number, targetScore: number, trainingScore: number[]): number {
  return 0;
}

export = minDaysToTargetEngagement;
