// --- Directions (Markdown)
// `idStream` เป็นสตริงตัวเลข `0` ถึง `9` ส่วน `videoIds` คือรายการ ID ที่ต้องการสร้างจากตัวเลขในสตริงนี้
//
// ### กติกา
//
// แต่ละ ID เริ่มอ่านจากหลักแรกของ `idStream` ใหม่ตามตัวอย่างของ FastPrep อ่านจนได้ตัวเลขแต่ละหลักครบตามจำนวนที่ ID ต้องการ ช่วงที่อ่านจากหลักแรกนี้เรียกว่า prefix
//
// สลับลำดับตัวเลขที่อ่านและทิ้งตัวที่เกินได้ คืนความยาว prefix ที่สั้นที่สุดสำหรับแต่ละ ID ถ้าตัวเลขมีไม่พอให้คืน `-1` ถ้า ID ว่างให้คืน `0`
//
// ### ข้อจำกัด
//
// - `idStream` ยาวตั้งแต่ 1 ถึง `10^5` หลัก
// - มี ID ตั้งแต่ 1 ถึง 20,000 รายการ ความยาวรวมไม่เกิน `5 × 10^5` หลัก
//
// ### ตัวอย่าง
//
// ```ts
// videoIDGeneration('064819848398', ['088', '364', '07'])
// // [7, 10, -1]
//
// videoIDGeneration('900124', ['12', '0', '90']) // [5, 2, 2]
//
// videoIDGeneration('0120', ['000', '00', '2', '20'])
// // [-1, 4, 3, 3]
// ```
//
// ในตัวอย่างแรก `'088'` ต้องอ่านถึงเลข `8` ตัวที่สองที่หลักที่ `7` ส่วน `'364'` ต้องอ่านถึงเลข `3` ที่หลักที่ `10` และ `'07'` สร้างไม่ได้เพราะไม่มีเลข `7`
//
// [Video ID Generation (Generic) บน FastPrep](https://www.fastprep.io/problems/tiktok-video-id-generation)

// Record the positions of each digit once. A target prefix ends at the
// latest of the required occurrences, one per digit demanded by the target.
function videoIDGeneration(idStream: string, videoIds: string[]): number[] {
  const positions = Array.from({ length: 10 }, (): number[] => []);
  for (let index = 0; index < idStream.length; index++) {
    const digit = idStream.charCodeAt(index) - 48;
    positions[digit].push(index + 1);
  }

  const occurrences = new Uint32Array(10);
  return videoIds.map(id => {
    occurrences.fill(0);
    let length = 0;

    for (let index = 0; index < id.length; index++) {
      const digit = id.charCodeAt(index) - 48;
      const position = positions[digit][occurrences[digit]];
      if (position === undefined) return -1;
      occurrences[digit]++;
      length = Math.max(length, position);
    }

    return length;
  });
}

export = videoIDGeneration;
