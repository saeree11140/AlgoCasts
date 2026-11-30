// --- Directions (Markdown)
// สร้าง URL จาก `baseURL`, `endpoint` และรายการพารามิเตอร์ `params`
//
// ### กติกา
//
// - ต่อ `baseURL` กับ `endpoint` ตามข้อความที่ได้รับ แล้วเติม `?` ตามด้วยพารามิเตอร์รูป `key=value` คั่นแต่ละคู่ด้วย `&`
// - ถ้ามีคีย์ `page` ให้ย้ายคู่นั้นไปท้ายสุด และคงลำดับของคู่อื่นไว้
// - คีย์แยกตัวพิมพ์เล็กกับตัวพิมพ์ใหญ่ ใช้เครื่องหมาย `/` ตามที่ให้มา
//
// ### ข้อจำกัด
//
// `params` มีอย่างน้อยหนึ่งคู่ แต่ละคู่มีสตริงสองค่า คีย์ไม่ซ้ำกัน และทั้งคีย์กับค่าพร้อมใช้ใน URL
//
// ### ตัวอย่าง
//
// `page=2` ย้ายไปท้าย URL ส่วน `type` กับ `id` ยังอยู่ตามลำดับเดิม
//
// ```ts
// buildURL('https://api.example.com', '/data', [
//   ['type', 'user'],
//   ['page', '2'],
//   ['id', '123'],
// ]);
// // 'https://api.example.com/data?type=user&id=123&page=2'
// ```
//
// [FastPrep · URL Builder](https://www.fastprep.io/problems/tiktok-build-url) (TikTok OA)

// Collect the normal parameters in order and append the reserved page pair.
function buildURL(baseURL: string, endpoint: string, params: string[][]): string {
  const query: string[] = [];
  let page = '';

  for (const [key, value] of params) {
    const pair = `${key}=${value}`;
    if (key === 'page') page = pair;
    else query.push(pair);
  }
  if (page !== '') query.push(page);

  return `${baseURL}${endpoint}?${query.join('&')}`;
}

export = buildURL;
