// --- Directions (Markdown)
// `creatorsEngagementPower` เก็บค่าพลังของครีเอเตอร์ตามลำดับโพสต์ จัดทีมให้ได้จำนวนมากที่สุด
//
// ### กติกา
//
// - สมาชิกแต่ละทีมต้องมาจากช่วงที่ติดกัน และช่วงของแต่ละทีมห้ามทับซ้อนกัน ครีเอเตอร์บางคนอาจไม่อยู่ในทีมใดเลย
// - แต่ละทีมต้องมีสมาชิกอย่างน้อย `minCreatorsRequired` คน และมีพลังรวมอย่างน้อย `minTotalEngagementPowerRequired`
//
// ### ข้อจำกัด
//
// - มีครีเอเตอร์ตั้งแต่ 1 ถึง `10^5` คน แต่ละคนมีพลังเป็นจำนวนเต็มตั้งแต่ 1 ถึง `10^9`
// - จำนวนสมาชิกขั้นต่ำอยู่ระหว่าง 1 ถึงจำนวนครีเอเตอร์ทั้งหมด
// - พลังรวมขั้นต่ำอยู่ระหว่าง 1 ถึง `10^14`
//
// ### ตัวอย่าง
//
// ```ts
// createMaximumCollaborations([4, 4, 3, 6, 4, 3, 5], 2, 8) // 3
// createMaximumCollaborations([5, 4, 3, 2, 1], 3, 20) // 0
// createMaximumCollaborations([4, 6, 8, 11, 9, 12], 2, 15) // 2
// ```
//
// ตัวอย่างแรกจัดได้สามทีม โดยสมาชิกมีพลังตามลำดับ `[4, 4]`, `[3, 6]` และ `[4, 3, 5]`
//
// [Maximize Collaboration บน FastPrep](https://www.fastprep.io/problems/tiktok-create-maximum-collaborations)

// Positive powers let us extend any feasible first team to the start of the
// unused suffix. Ending that team as early as possible leaves the most room.
function createMaximumCollaborations(creatorsEngagementPower: number[], minCreatorsRequired: number, minTotalEngagementPowerRequired: number): number {
  let teams = 0;
  let teamSize = 0;
  let teamPower = 0;

  for (const power of creatorsEngagementPower) {
    teamSize++;
    teamPower += power;

    if (teamSize >= minCreatorsRequired && teamPower >= minTotalEngagementPowerRequired) {
      teams++;
      teamSize = 0;
      teamPower = 0;
    }
  }

  return teams;
}

export = createMaximumCollaborations;
