// --- Directions
// สร้าง LRU cache ความจุ capacity ที่แต่ละ key มีอายุ (TTL) ของตัวเอง
// operations[i] คือ "put" หรือ "get" และ args[i] คือ argument ของคำสั่งนั้น
// argument ตัวแรกคือเวลา time เสมอ และเวลาไม่ลดลง
// - put [time, key, value, ttl]: ใส่หรืออัปเดต key ให้มีค่า value และหมดอายุที่เวลา time + ttl
//   (อัปเดตทั้งค่าและเวลาหมดอายุ) แล้วทำให้ key นี้เป็นตัวที่ใช้ล่าสุด
// - get [time, key]: ถ้า key ยังอยู่และไม่หมดอายุ คืนค่าเป็น string แล้วทำให้เป็นตัวที่ใช้ล่าสุด
//   ไม่อย่างนั้นคืน "-1"
// ก่อนทำทุกคำสั่ง ให้ลบ key ที่หมดอายุแล้วทั้งหมด (หมดอายุเมื่อ time >= เวลาหมดอายุ)
// ถ้า put แล้วจำนวน key เกิน capacity ให้ลบ key ที่ไม่ได้ใช้นานที่สุด (least recently used)
// คืนผลลัพธ์ของทุก get ตามลำดับ
// 1 <= capacity, operations.length <= 10^5 ควรทำได้ใน O(n log n)
// ที่มาโจทย์: FastPrep — TikTok "LRU Cache with TTL Expiration"
// https://www.fastprep.io/problems/tiktok-lru-cache-with-ttl-expiration
// --- Examples
//   solveLRUCacheTTL(2, ["put", "put", "get", "put", "get", "get", "get"],
//     [[0, 1, 10, 5], [1, 2, 20, 10], [2, 1], [6, 3, 30, 5], [6, 1], [7, 2], [12, 3]])
//     --> ["10", "-1", "20", "-1"]
//   (key 1 หมดอายุที่เวลา 5, key 2 กับ 3 หมดอายุที่เวลา 11)
//   solveLRUCacheTTL(1, ["put", "put", "get", "put", "get"],
//     [[0, 5, 7, 3], [2, 5, 9, 10], [4, 5], [5, 6, 1, 10], [6, 5]]) --> ["9", "-1"]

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
