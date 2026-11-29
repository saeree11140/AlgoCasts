// --- Directions
// history คือรายการคำสั่งที่พิมพ์ตามลำดับ แต่ละรายการเป็นคำสั่งหลัก "cp", "ls", "mv"
// หรือเป็นการอ้างอิงประวัติ "!index" (index นับจาก 1)
// "!index" จะรันคำสั่งหลักเดียวกับที่รายการตำแหน่ง index รันไป (ซึ่งอาจเป็นการอ้างอิงอีกทอดก็ได้)
// ทุกรายการรันคำสั่งหลักพอดี 1 คำสั่ง
// คืนจำนวนครั้งที่แต่ละคำสั่งถูกรันในลำดับ [cp, ls, mv] (นับทั้งพิมพ์ตรงและผ่านการอ้างอิง)
// ทุกการอ้างอิงชี้ไปรายการก่อนหน้าเสมอ, 1 <= history.length <= 10^5
// ที่มาโจทย์: FastPrep — TikTok OA "Shell Command Counts with History References"
// https://www.fastprep.io/problems/tiktok-shell-history-command-counts
// --- Examples
//   countShellCommands(["cp", "ls", "!1", "mv", "!3"]) --> [3, 1, 1]
//   (รันจริงคือ cp, ls, cp, mv, cp — "!3" อ้างถึง "!1" ซึ่งคือ cp)
//   countShellCommands(["mv", "!1", "!2", "ls"]) --> [0, 1, 3]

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
