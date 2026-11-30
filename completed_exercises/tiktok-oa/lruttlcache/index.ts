// --- Directions (Markdown)
// จำลอง LRU cache ที่เก็บได้ไม่เกิน `capacity` คีย์ แต่ละคีย์มีอายุ (TTL) ของตัวเอง
//
// ทำคำสั่งใน `operations` ตามลำดับ โดย `args[i]` คืออาร์กิวเมนต์ของ `operations[i]` ค่าแรกคือเวลา `time` เสมอ เวลาของคำสั่งถัดไปจะเท่ากับหรือมากกว่าเวลาปัจจุบัน
//
// ### กติกา
//
// ก่อนทำแต่ละคำสั่ง ลบคีย์ทั้งหมดที่ `time` ถึงหรือเลยเวลาหมดอายุ
//
// - `put` รับ `[time, key, value, ttl]` แล้วบันทึก `value` โดยให้หมดอายุที่ `time + ttl` หากมีคีย์นี้อยู่แล้ว ให้เขียนทับทั้งค่าและเวลาหมดอายุ จากนั้นนับคีย์นี้เป็นคีย์ที่ใช้ล่าสุด
// - `get` รับ `[time, key]` หากคีย์ยังอยู่และยังไม่หมดอายุ ให้คืนค่าเป็นสตริงแล้วนับเป็นคีย์ที่ใช้ล่าสุด หากไม่พบ ให้คืน `"-1"`
// - หลัง `put` ถ้าจำนวนคีย์เกิน `capacity` ให้ลบคีย์ที่ถูกใช้งานครั้งล่าสุดก่อนคีย์อื่น (least recently used)
//
// คืนผลลัพธ์ของคำสั่ง `get` ตามลำดับ
//
// ### ข้อจำกัด
//
// - `1 <= capacity, operations.length <= 10^5`
// - ควรใช้เวลา `O(n log n)` เมื่อ `n` คือจำนวนคำสั่ง
//
// ### ตัวอย่าง
//
// ```ts
// solveLRUCacheTTL(
//   2,
//   ["put", "put", "get", "put", "get", "get", "get"],
//   [
//     [0, 1, 10, 5], [1, 2, 20, 10], [2, 1], [6, 3, 30, 5],
//     [6, 1], [7, 2], [12, 3],
//   ],
// );
// // ["10", "-1", "20", "-1"]
// ```
//
// คีย์ `1` หมดอายุที่เวลา `5` ส่วนคีย์ `2` และ `3` หมดอายุที่เวลา `11` เมื่ออ่านคีย์ `3` ที่เวลา `12` จึงได้ `"-1"`
//
// ```ts
// solveLRUCacheTTL(
//   1,
//   ["put", "put", "get", "put", "get"],
//   [
//     [0, 5, 7, 3], [2, 5, 9, 10], [4, 5],
//     [5, 6, 1, 10], [6, 5],
//   ],
// );
// // ["9", "-1"]
// ```
//
// [LRU Cache with TTL Expiration จาก TikTok (FastPrep)](https://www.fastprep.io/problems/tiktok-lru-cache-with-ttl-expiration)

// A Map keeps keys in insertion order, so deleting and re-inserting a key moves it
// to the "most recent" end and the first key is the LRU one. A min-heap of
// expiration times finds expired keys without scanning the whole cache.
function solveLRUCacheTTL(capacity: number, operations: string[], args: number[][]): string[] {
  const cache = new Map<number, { value: number; expiresAt: number }>();
  const heap: [number, number][] = []; // [expiresAt, key]

  const push = (item: [number, number]): void => {
    heap.push(item);
    let i = heap.length - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (heap[parent][0] <= heap[i][0]) break;
      [heap[parent], heap[i]] = [heap[i], heap[parent]];
      i = parent;
    }
  };

  const pop = (): [number, number] => {
    const top = heap[0];
    const last = heap.pop()!;
    if (heap.length > 0) {
      heap[0] = last;
      let i = 0;
      while (true) {
        const left = i * 2 + 1;
        const right = left + 1;
        let smallest = i;
        if (left < heap.length && heap[left][0] < heap[smallest][0]) smallest = left;
        if (right < heap.length && heap[right][0] < heap[smallest][0]) smallest = right;
        if (smallest === i) break;
        [heap[smallest], heap[i]] = [heap[i], heap[smallest]];
        i = smallest;
      }
    }
    return top;
  };

  const output: string[] = [];
  operations.forEach((operation, i) => {
    const [time, key] = args[i];

    while (heap.length > 0 && heap[0][0] <= time) {
      const [expiresAt, expiredKey] = pop();
      // Skip stale heap entries left behind when a key was updated or evicted.
      if (cache.get(expiredKey)?.expiresAt === expiresAt) cache.delete(expiredKey);
    }

    const entry = cache.get(key);
    if (operation === 'get') {
      if (!entry) {
        output.push('-1');
        return;
      }
      cache.delete(key);
      cache.set(key, entry);
      output.push(String(entry.value));
      return;
    }

    const [, , value, ttl] = args[i];
    cache.delete(key);
    cache.set(key, { value, expiresAt: time + ttl });
    push([time + ttl, key]);
    if (cache.size > capacity) cache.delete(cache.keys().next().value!);
  });

  return output;
}

export = solveLRUCacheTTL;
