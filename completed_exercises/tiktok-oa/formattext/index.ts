// --- Directions (Markdown)
// จัดย่อหน้าให้เป็นบรรทัดในกรอบแบบหนังสือพิมพ์ แล้วคืนอาร์เรย์ของบรรทัดจากบนลงล่าง
//
// ### กติกา
//
// - `paragraphs[i]` คือข้อความของย่อหน้าที่ `i` คำในย่อหน้าคั่นด้วยช่องว่าง ส่วน `alignments[i]` ระบุให้ชิดซ้าย (`"LEFT"`) หรือชิดขวา (`"RIGHT"`)
// - ขึ้นบรรทัดใหม่ทุกครั้งที่เริ่มย่อหน้า ใส่คำตามลำดับให้มากที่สุดเท่าที่บรรทัดจะรับได้ คั่นคำด้วยช่องว่าง 1 ตัวและให้บรรทัดยาวไม่เกิน `width`
// - ถ้าจัดชิดซ้ายให้เติมช่องว่างท้ายบรรทัด ถ้าจัดชิดขวาให้เติมด้านหน้า จนบรรทัดยาว `width` พอดี
// - ใส่ `*` ที่หัวและท้ายบรรทัดข้อความทุกบรรทัด แล้วปิดกรอบด้านบนและล่างด้วยบรรทัดที่มี `*` จำนวน `width + 2` ตัว
//
// ### ข้อจำกัด
//
// ทุกคำยาวไม่เกิน `width`
//
// ### ตัวอย่าง
//
// ```ts
// formatText(["abc"], ["LEFT"], 3);
// // ["*****", "*abc*", "*****"]
//
// formatText(["hello world"], ["LEFT"], 7);
// // ["*********", "*hello  *", "*world  *", "*********"]
// ```
//
// `"hello world"` ยาว 11 ตัว จึงต้องแยกเป็นสองบรรทัดเมื่อ `width = 7`
//
// [Format Text จาก TikTok OA (FastPrep)](https://www.fastprep.io/problems/tiktok-format-text)

// Greedy packing: keep adding words to the current line until the next one
// would overflow, then pad the finished line according to its alignment.
function formatText(paragraphs: string[], alignments: string[], width: number): string[] {
  const border = '*'.repeat(width + 2);
  const result = [border];

  paragraphs.forEach((paragraph, i) => {
    const words = paragraph.split(' ').filter(word => word.length > 0);
    const pad = (line: string): string =>
      alignments[i] === 'RIGHT' ? line.padStart(width) : line.padEnd(width);

    let line = '';
    for (const word of words) {
      if (line === '') {
        line = word;
      } else if (line.length + 1 + word.length <= width) {
        line += ' ' + word;
      } else {
        result.push(`*${pad(line)}*`);
        line = word;
      }
    }
    if (line !== '') result.push(`*${pad(line)}*`);
  });

  result.push(border);
  return result;
}

export = formatText;
