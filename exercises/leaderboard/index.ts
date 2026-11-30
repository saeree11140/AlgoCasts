// --- Directions (Markdown)
// ตารางคะแนนใช้ระบบ dense ranking คะแนนเท่ากันได้อันดับเดียวกัน เมื่อเจอคะแนนที่ต่ำลง อันดับจะเพิ่มทีละหนึ่ง เช่น `[100, 90, 90, 80]` ได้อันดับ `[1, 2, 2, 3]`
//
// ### ข้อมูลเข้า
//
// - `ranked` คือคะแนนบนตาราง เรียงจากมากไปน้อยและอาจมีคะแนนซ้ำ
// - `player` คือคะแนนของผู้เล่นในแต่ละเกม เรียงจากน้อยไปมาก
//
// ### ค่าที่คืน
//
// `climbingLeaderboard(ranked, player)` คืนอาร์เรย์อันดับของผู้เล่นหลังจบแต่ละเกม ตามลำดับของ `player`
//
// ### ตัวอย่าง
//
// ```ts
// climbingLeaderboard(
//   [100, 100, 50, 40, 40, 20, 10],
//   [5, 25, 50, 120],
// ) // [6, 4, 2, 1]
// ```
//
// อิงรูปแบบโจทย์ HackerRank: Climbing the Leaderboard

function climbingLeaderboard(ranked: number[], player: number[]): number[] | undefined {
  return undefined;
}

export = climbingLeaderboard;
