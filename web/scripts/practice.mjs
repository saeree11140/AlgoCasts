export const chocolateSolution = `export type ChocolateCategory = 'dark' | 'milk' | 'white' | 'ruby';
export interface CategoryReport { count: number; avgCacao: number; strongest: string }
export type ChocolateReport = Partial<Record<ChocolateCategory, CategoryReport>>;
export async function chocolateReport(baseUrl: string, minCacao: number): Promise<ChocolateReport> {
  const groups = new Map<string, {count:number; total:number; best:any}>();
  let page = 1, totalPages = 1;
  do {
    const url = new URL(baseUrl + '/api/chocolate-types');
    url.searchParams.set('minCacao', String(minCacao));
    url.searchParams.set('pageSize', '50');
    url.searchParams.set('page', String(page));
    let response;
    for (let retries = 0; ; retries++) {
      response = await fetch(url);
      if (response.status !== 503 || retries === 3) break;
    }
    if (!response.ok) throw new Error('Request failed with status ' + response.status);
    const body = await response.json();
    for (const item of body.data) {
      const group = groups.get(item.category) || {count:0,total:0,best:item};
      group.count++; group.total += item.cacaoPercent;
      if (item.cacaoPercent > group.best.cacaoPercent ||
          (item.cacaoPercent === group.best.cacaoPercent && item.id < group.best.id)) group.best = item;
      groups.set(item.category, group);
    }
    totalPages = body.meta.totalPages;
    page++;
  } while (page <= totalPages);
  return Object.fromEntries([...groups].map(([key,g]) => [key, {
    count:g.count, avgCacao:Math.round(g.total / g.count * 100) / 100, strongest:g.best.name
  }]));
}`;
const tasks = [
 ['insert-at-head','Insert at Beginning','Linked List','Easy','เพิ่ม node ที่หัว Singly Linked List แล้วคืน head ใหม่',
  'head: any, data: number','any','insertAtHead','return { data, next: head };',
  [['เพิ่มหัว','expect(f({data:10,next:null},5)).toEqual({data:5,next:{data:10,next:null}})'],['ลิสต์ว่าง','expect(f(null,7)).toEqual({data:7,next:null})']],
  'สร้าง node ใหม่ แล้วชี้ next ไปที่ head เดิม','O(1) time · O(1) space'],
 ['two-sum','Two Sum','String & Array','Easy','หาตำแหน่งของตัวเลขสองตัวที่บวกกันได้ตามเป้าหมาย',
  'nums: number[], target: number','number[]','twoSum',
  'const seen = new Map<number,number>(); for(let i=0;i<nums.length;i++){ const other=target-nums[i]; if(seen.has(other))return [seen.get(other)!,i]; seen.set(nums[i],i); } return [];',
  [['ตัวอย่าง','expect(f([2,7,11,15],9).sort((a,b)=>a-b)).toEqual([0,1])'],['ค่าซ้ำคนละตำแหน่ง','expect(f([3,3],6).sort((a,b)=>a-b)).toEqual([0,1])'],['จำนวนลบ','expect(f([-1,-2,-3],-5).sort((a,b)=>a-b)).toEqual([1,2])'],['ไม่มีคำตอบ','expect(f([1,2],8)).toEqual([])']],
  'เก็บค่าที่เคยเห็นใน Map แล้วหา target - current','O(n) time · O(n) space'],
 ['group-anagrams','Group Anagrams','String & Array','Medium','จัดคำที่สลับตัวอักษรกันได้ให้อยู่กลุ่มเดียวกัน',
  'words: string[]','string[][]','groupAnagrams',
  "const groups = new Map<string,string[]>(); for(const word of words){const key=word.split('').sort().join(''); if(!groups.has(key))groups.set(key,[]);groups.get(key)!.push(word);} return [...groups.values()];",
  [['จัดกลุ่ม','expect(norm(f(["eat","tea","tan","ate","nat","bat"]))).toEqual(norm([["eat","tea","ate"],["tan","nat"],["bat"]]))'],['คำว่าง','expect(f(["",""])).toEqual([["",""]])'],['ไม่มีข้อมูล','expect(f([])).toEqual([])']],
  'ใช้คำที่เรียงตัวอักษรแล้วเป็น key ของ Map','O(n · k log k) time · O(nk) space'],
 ['search-insert','Search Insert Position','Searching','Easy','หาตำแหน่งที่จะแทรก target ในอาร์เรย์โดยให้ลำดับจากน้อยไปมากเหมือนเดิม',
  'nums: number[], target: number','number','searchInsert',
  'let left=0,right=nums.length; while(left<right){const mid=Math.floor((left+right)/2);if(nums[mid]<target)left=mid+1;else right=mid;} return left;',
  [['พบค่า','expect(f([1,3,5,6],5)).toEqual(2)'],['แทรกตรงกลาง','expect(f([1,3,5,6],2)).toEqual(1)'],['ค่าซ้ำ','expect(f([1,3,3,8],3)).toEqual(1)'],['array ว่าง','expect(f([],5)).toEqual(0)'],['ท้าย array','expect(f([1,3],9)).toEqual(2)']],
  'ใช้ Binary Search แบบช่วง [left, right) เพื่อหา lower bound','O(log n) time · O(1) space'],
 ['binary-search','Binary Search','Searching','Easy','หาตำแหน่งของ target ในอาร์เรย์ที่เรียงแล้วและไม่มีค่าซ้ำ',
  'nums: number[], target: number','number','binarySearch',
  'let left=0,right=nums.length-1; while(left<=right){const mid=left+Math.floor((right-left)/2);if(nums[mid]===target)return mid;if(nums[mid]<target)left=mid+1;else right=mid-1;} return -1;',
  [['พบค่า','expect(f([-1,0,3,5,9,12],9)).toEqual(4)'],['ไม่พบค่า','expect(f([-1,0,3,5,9,12],2)).toEqual(-1)'],['array ว่าง','expect(f([],10)).toEqual(-1)'],['สมาชิกเดียว','expect(f([2],2)).toEqual(0)']],
  'ตัดช่วงค้นหาครึ่งหนึ่งทุกครั้ง โดยระวังเงื่อนไข left <= right','O(log n) time · O(1) space'],
 ['top-k-frequent','Top K Frequent Elements','String & Array','Medium','เลือกตัวเลข k ค่าที่พบมากที่สุดในอาร์เรย์',
  'nums: number[], k: number','number[]','topKFrequent',
  'if(k<=0)return []; const counts=new Map<number,number>(); for(const n of nums)counts.set(n,(counts.get(n)||0)+1); const buckets:number[][]=Array.from({length:nums.length+1},()=>[]);for(const [n,c] of counts)buckets[c].push(n); const result:number[]=[];for(let c=buckets.length-1;c>=0;c--){for(const n of buckets[c]){result.push(n);if(result.length===k)return result;}}return result;',
  [['ความถี่สูงสุด','expect(f([1,1,1,2,2,3],2).sort((a,b)=>a-b)).toEqual([1,2])'],['เลือกหนึ่งค่า','expect(f([4,4,5,5,5,6],1)).toEqual([5])'],['k เป็นศูนย์','expect(f([1,1,2],0)).toEqual([])']],
  'นับความถี่แล้วใช้ bucket index เป็นจำนวนครั้ง','O(n) time · O(n) space'],
];
// Input / Output / ตัวอย่าง ของแต่ละข้อ — ตัวอย่างต้องตรงกับชุดทดสอบด้านบน
const specs = {
 'insert-at-head':{
  statement:[
   '`insertAtHead(head, data)` สร้าง node ใหม่ `{ data, next: head }` แล้วคืน node นั้นเป็น head ใหม่ของ Singly Linked List',
   '`head` คือ node แรกของลิสต์ในรูป `{ data: number, next: node | null }` หรือเป็น `null` เมื่อลิสต์ว่าง',
  ],
  examples:[['insertAtHead({ data: 10, next: null }, 5)','{ data: 5, next: { data: 10, next: null } }'],['insertAtHead(null, 7)','{ data: 7, next: null }','ลิสต์ว่าง']],
 },
 'two-sum':{
  statement:[
   '`twoSum(nums, target)` หาตำแหน่ง `i` และ `j` ที่ไม่ซ้ำกันซึ่ง `nums[i] + nums[j] === target` แล้วคืน `[i, j]` ตำแหน่งนับจาก 0 และจะคืน `[j, i]` ก็ได้',
   '`nums` อาจยังไม่เรียง และมีค่าลบหรือค่าซ้ำได้ ถ้าไม่มีคู่ไหนบวกกันได้ `target` ให้คืน `[]`',
  ],
  examples:[['twoSum([2, 7, 11, 15], 9)','[0, 1]','2 + 7 = 9'],['twoSum([3, 3], 6)','[0, 1]','ค่าซ้ำแต่คนละตำแหน่ง'],['twoSum([1, 2], 8)','[]','ไม่มีคำตอบ']],
 },
 'group-anagrams':{
  statement:[
   '`groupAnagrams(words)` จัดคำที่ใช้ตัวอักษรชุดเดียวกันในจำนวนเท่ากันไว้กลุ่มเดียวกัน แล้วคืนอาร์เรย์ของกลุ่ม ลำดับของกลุ่มและลำดับคำในแต่ละกลุ่มเป็นอย่างไรก็ได้',
   'สตริงว่าง `""` ทุกตัวอยู่ในกลุ่มเดียวกัน ถ้า `words` เป็นอาร์เรย์ว่างให้คืน `[]`',
  ],
  examples:[['groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"])','[["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]'],['groupAnagrams(["", ""])','[["", ""]]','สตริงว่างอยู่กลุ่มเดียวกัน'],['groupAnagrams([])','[]']],
 },
 'search-insert':{
  inputs:[['nums','number[]','อาร์เรย์ที่เรียงจากน้อยไปมาก มีค่าซ้ำหรือเป็นอาร์เรย์ว่างได้'],['target','number','ค่าที่ต้องการหาตำแหน่งแทรก']],
  output:['number','ตำแหน่งแรกที่ `nums[i] >= target` โดยนับจาก `0` ถ้าทุกค่าน้อยกว่า `target` ให้คืน `nums.length` เพื่อแทรกต่อท้าย'],
  examples:[['searchInsert([1, 3, 5, 6], 5)','2','พบที่ index 2'],['searchInsert([1, 3, 5, 6], 2)','1','ควรแทรกก่อน 3'],['searchInsert([1, 3, 3, 8], 3)','1','ค่าซ้ำ คืนตำแหน่งแรก'],['searchInsert([1, 3], 9)','2','มากกว่าทุกค่า คืน length']],
  notes:['ถ้า `nums` ว่าง ให้คืน `0`','ควรใช้เวลา `O(log n)`'],
 },
 'binary-search':{
  inputs:[['nums','number[]','อาร์เรย์ของจำนวนเต็มที่เรียงจากน้อยไปมากและไม่มีค่าซ้ำ อาจเป็นอาร์เรย์ว่าง'],['target','number','ค่าที่ต้องการหาใน `nums`']],
  output:['number','ตำแหน่งที่ `nums[index] === target` โดยนับจาก `0` ถ้าหาไม่เจอให้คืน `-1`'],
  examples:[['binarySearch([-1, 0, 3, 5, 9, 12], 9)','4','nums[4] === 9'],['binarySearch([-1, 0, 3, 5, 9, 12], 2)','-1','ไม่มี 2 ใน array'],['binarySearch([], 10)','-1','array ว่าง'],['binarySearch([2], 2)','0','สมาชิกเดียว']],
  notes:['ควรใช้เวลา `O(log n)` โดยลดช่วงค้นหาทีละครึ่ง'],
 },
 'top-k-frequent':{
  statement:[
   '`topKFrequent(nums, k)` นับว่าแต่ละค่าใน `nums` ปรากฏกี่ครั้ง แล้วคืน `k` ค่าที่พบบ่อยที่สุด เรียงลำดับแบบไหนก็ได้',
   '`k` มีค่าตั้งแต่ 0 ถึงจำนวนค่าที่ไม่ซ้ำ ถ้า `k` เป็น 0 ให้คืน `[]`',
   'ชุดคำตอบมีได้ชุดเดียวเสมอ เพราะโจทย์รับประกันว่าทุกค่าที่ต้องเลือกพบบ่อยกว่าทุกค่าที่ไม่ได้เลือก',
  ],
  examples:[['topKFrequent([1, 1, 1, 2, 2, 3], 2)','[1, 2]','พบ 1 สามครั้ง และพบ 2 สองครั้ง'],['topKFrequent([4, 4, 5, 5, 5, 6], 1)','[5]'],['topKFrequent([1, 1, 2], 0)','[]','k = 0']],
 },
};
const buildDirections=(id)=>{
 const s=specs[id]; if(!s) throw new Error(`missing spec for ${id}`);
 const examples = s.examples.map(([call,result,note])=>`${call}\n// → ${result}${note?`   (${note})`:''}`).join('\n\n');
 const source = '> ข้อฝึกนี้อิงรูปแบบมาตรฐานจาก Coding Practice Session #01 ไม่ใช่ข้อสอบทางการ';
 if (s.statement) {
  return [s.statement.join('\n\n'), '', '### ตัวอย่าง', '', '```ts', examples, '```', '', source].join('\n');
 }
 return [
  '### ข้อมูลเข้า','',
  ...s.inputs.map(([arg,type,text])=>`- \`${arg}: ${type}\` คือ${text}`),
  '','### ค่าที่คืน','',
  `คืน \`${s.output[0]}\` ที่ระบุ${s.output[1]}`,
  '','### ตัวอย่าง','','```ts',
  examples,
  '```',
  '','### เงื่อนไข','',
  ...s.notes.map(n=>`- ${n}`),
  '- ดูทุกเคสได้ที่แท็บ “ชุดทดสอบ”',
  '',source,
 ].join('\n');
};
export const extraProblems = tasks.map(([id,title,category,difficulty,description,args,result,name,body,cases,hint,complexity])=>({
 id,title,category,difficulty,description,hint,complexity,source:'Coding Practice',
 starter:`export function ${name}(${args}): ${result} {\n  // TODO: เขียนคำตอบที่นี่\n  throw new Error('TODO');\n}`,
 solution:`export function ${name}(${args}): ${result} {\n  ${body}\n}`,
 modules:{'./test':`import { ${name} as f } from './index';\nfunction norm(groups: string[][]) {return groups.map(g=>g.slice().sort()).sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)));}\n${cases.map(([label,assertion])=>`test(${JSON.stringify(label)},()=>{${assertion}});`).join('\n')}`},
 directions:buildDirections(id),markdown:true,
 sourcePath:'competency/CODING/coding_practice_session_01',guideGroup:category==='Linked List'?'06':category==='Searching'?'11':'02',
}));
