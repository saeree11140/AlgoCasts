// --- Directions (Markdown)
// `history` เก็บรายการที่พิมพ์ในเชลล์ตามลำดับ แต่ละรายการรันคำสั่งจริงหนึ่งครั้ง คืนจำนวนครั้งที่รันแต่ละคำสั่งตามลำดับ `[cp, ls, mv]`
//
// ### กติกา
//
// - รายการ `"cp"`, `"ls"` หรือ `"mv"` รันคำสั่งนั้นโดยตรง
// - รายการ `"!index"` รันคำสั่งเดียวกับที่รายการตำแหน่ง `index` เคยรัน แม้รายการนั้นจะอ้างถึงรายการอื่นอีกทอด ตำแหน่งในคำอ้างอิงเริ่มนับจาก `1`
// - นับทั้งคำสั่งที่พิมพ์โดยตรงและคำสั่งที่รันผ่านการอ้างอิง
//
// ### ข้อจำกัด
//
// - `1 <= history.length <= 10^5`
// - การอ้างอิงชี้ไปยังรายการก่อนหน้าเสมอ
//
// ### ตัวอย่าง
//
// ```ts
// countShellCommands(["cp", "ls", "!1", "mv", "!3"]);
// // [3, 1, 1]
//
// countShellCommands(["mv", "!1", "!2", "ls"]);
// // [0, 1, 3]
// ```
//
// ตัวอย่างแรกจะรัน `cp`, `ls`, `cp`, `mv` และ `cp` ตามลำดับ รายการ `"!3"` อ้างถึง `"!1"` จึงรัน `cp`
//
// [Shell Command Counts with History References จาก TikTok OA (FastPrep)](https://www.fastprep.io/problems/tiktok-shell-history-command-counts)

// Store the base command each entry ran, so a reference is a single array lookup
// even when it points at another reference.
function countShellCommands(history: string[]): number[] {
  const order = ['cp', 'ls', 'mv'];
  const ran: string[] = [];
  const counts = [0, 0, 0];

  for (const entry of history) {
    const command = entry.startsWith('!') ? ran[Number(entry.slice(1)) - 1] : entry;
    ran.push(command);
    counts[order.indexOf(command)]++;
  }

  return counts;
}

export = countShellCommands;
