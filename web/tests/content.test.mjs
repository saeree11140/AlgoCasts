import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { marked } from 'marked';
const content = new URL('../public/content/', import.meta.url);
const manifest = JSON.parse(fs.readFileSync(new URL('manifest.json', content)));
test('all source categories imported without losing files', () => {
  assert.equal(manifest.problems.filter(p=>p.source==='AlgoCasts').length, 28);
  assert.equal(manifest.problems.filter(p=>p.source==='LeetCode').length, 13);
  assert.equal(manifest.problems.filter(p=>p.source==='HackerRank').length, 3);
  assert.equal(manifest.problems.filter(p=>p.source==='FastPrep').length, 81);
  assert.equal(manifest.problems.find(p=>p.id==='urlhashing').sourceUrl, 'https://www.fastprep.io/problems/tiktok-url-hashing');
  assert.deepEqual(manifest.problems.filter(p=>p.category==='TikTok OA').map(p=>p.id), [
    'urlhashing', 'shoppingspree', 'fruitpairs', 'comparisonpattern', 'productminussum', 'reelswatchtime',
    'formattext', 'relevanceadjustment', 'contentbalancer', 'xshapecenter', 'suffixpairs', 'kcapablemodels',
    'longestuniquesubstring', 'nextgreatergap', 'shellhistory', 'blackblocks', 'localpeaks', 'caseinsensitivetriplets',
    'lruttlcache', 'twotypecandies', 'topkkols', 'walkingdistance', 'sawtoothsubarrays', 'memoryallocator',
    'matchandswipe', 'maxlikes', 'changingusername', 'playlistpartitioning', 'serverlatency', 'positivefeedback',
    'spamcomments', 'twinpairs', 'reelimpact', 'coherentsequence', 'maxcollaborations', 'videoprocessing',
    'maxthroughput', 'stringchallenge', 'tiktokuser', 'videoidgeneration', 'balancedclips', 'servernetwork',
    'cleanupcaptions', 'tikrouter', 'influencerssquad', 'maxengagement', 'viralcombinations', 'tiktokroutes',
    'creditdistribution', 'efficiencyproduct', 'secondaryinfluencers', 'socialmediafeed', 'vowelfreesubstrings',
    'targetengagementdays', 'urlbuilder', 'circularclipstrength', 'minimumtransitions', 'maximumpairgcd',
    'maxsharedcategories', 'collectiblepacks', 'metricsanalysis', 'eatingcandies', 'exchangecups', 'shownsegments',
    'ballengagement', 'authtokens', 'serverinvestment', 'dancemoves', 'minimumbuckets', 'threeknights',
    'concavesubsequence', 'mininversions', 'minimumproductsum', 'maximumxorsuffix', 'spenditall', 'subsequencesofthree',
    'loadbalancer', 'longestor', 'minimumcycles', 'segmentqueries', 'starsandbars',
    'incrementstack', 'circularprinter', 'arrayfloorupdates', 'makearrayempty', 'stockstrategy',
  ]);
  assert.equal(manifest.problems.length, 133);
  for (const p of manifest.problems.filter(p=>p.category==='TikTok OA')) {
    assert.equal(JSON.parse(fs.readFileSync(new URL(`problems/${p.id}.json`, content))).sourcePath, `exercises/tiktok-oa/${p.id}`);
  }
  assert.equal(manifest.competencies.length, 31);
  assert.ok(manifest.diagrams.length > 100);
  for (const d of manifest.diagrams) {
    const svg = fs.readFileSync(new URL(d.path, content),'utf8');
    assert.match(svg, /<svg/);
    assert.doesNotMatch(svg, /<script|<foreignObject|onload=/);
  }
});
test('problem details contain genuine tests and clean starter separate from solution', () => {
  for (const p of manifest.problems) {
    const d = JSON.parse(fs.readFileSync(new URL(`problems/${p.id}.json`, content)));
    assert.notEqual(d.starter, d.solution);
    assert.match(d.starter, /TODO/);
    assert.ok(d.modules['./test']);
  }
});

test('TikTok OA directions publish as Markdown with examples and source links', () => {
  for (const problem of manifest.problems.filter(item => item.category === 'TikTok OA')) {
    const detail = JSON.parse(fs.readFileSync(new URL(`problems/${problem.id}.json`, content)));
    assert.equal(detail.markdown, true, problem.id);
    assert.doesNotMatch(detail.directions, /^\(Markdown\)/, problem.id);
    assert.match(detail.directions, /^### ตัวอย่าง$/m, problem.id);
    assert.match(detail.directions, /^```(?:ts|text)$/m, problem.id);
    assert.ok(detail.directions.includes(`](${problem.sourceUrl})`), problem.id);
  }

  for (const problem of manifest.problems) {
    const detail = JSON.parse(fs.readFileSync(new URL(`problems/${problem.id}.json`, content)));
    if (!detail.sourcePath.startsWith('exercises/')) continue;
    const source = fs.readFileSync(new URL(`../../${detail.sourcePath}/index.ts`, import.meta.url), 'utf8');
    assert.equal(detail.markdown === true, source.includes('// --- Directions (Markdown)'), problem.id);
  }
});

test('String & Array, Loop & Recursion, Stack & Queue, Linked List, Tree & BST, Sorting and Events directions render as prose with separate code examples', () => {
  const problems = manifest.problems.filter(problem => ['String & Array', 'Loop & Recursion', 'Stack & Queue', 'Linked List', 'Tree & BST', 'Sorting', 'Events'].includes(problem.category));
  assert.ok(problems.length > 0);
  for (const problem of problems) {
    const detail = JSON.parse(fs.readFileSync(new URL(`problems/${problem.id}.json`, content)));
    assert.equal(detail.markdown, true, problem.id);
    const blocks = marked.lexer(detail.directions).filter(block => block.type !== 'space');
    assert.equal(blocks[0]?.type, 'paragraph', problem.id);
    const exampleIndex = blocks.findIndex(block => block.type === 'heading' && block.text === 'ตัวอย่าง');
    assert.ok(exampleIndex > 0, problem.id);
    assert.equal(blocks[exampleIndex + 1]?.type, 'code', problem.id);
  }
});

test('Container lesson is complete and available from competency navigation', () => {
  const topic = manifest.competencies.find(item => item.id === 'container');
  assert.ok(topic, 'Container must appear in the competency manifest');
  assert.equal(topic.title, 'Container');
  assert.equal(topic.path, 'documents/container.html');
  assert.ok(topic.sections.includes('ระดับ Beginner'));
  assert.ok(topic.sections.includes('ระดับ Intermediate'));
  const html = fs.readFileSync(new URL(topic.path, content), 'utf8');
  const source = fs.readFileSync(new URL('../../competency/Container/container-review.html', import.meta.url), 'utf8');
  assert.equal(html, source, 'Preserve all original lesson and quiz content');
});

for (const [id, title, source, firstSection, sectionCount] of [
  ['coding-skill', 'Coding Skill', 'Coding Skill/coding-skill-review.html', 'Coding ในหน้านี้ครอบคลุมอะไรบ้าง', 8],
  ['cloud', 'Cloud', 'Cloud/cloud-skill-review.html', 'Cloud models, service types และประโยชน์ที่ข้อสอบชอบถาม', 15],
  ['ci-cd', 'CI/CD', 'CICD/ci-cd-review.html', 'ระดับ Beginner', 6],
  ['application-security', 'Application Security', 'Application Security/application-security-review.html', 'ระดับ Beginner', 7],
  ['ai-prompt-engineering', 'AI & Prompt Engineering', 'AI & Prompt engineer/ai-prompt-engineering-review.html', 'ระดับ Beginner', 8],
  ['mock-exam', 'Mock Exam ข้อสอบจำลองข้อเขียน', 'Mock Exam/mock-exam-q55-q57-v2.html', 'รู้จักหน้าจอสอบจริงก่อนเริ่ม', 4],
  ['mock-exam-intermediate', 'Mock Exam ชุดกลาง (Intermediate)', 'Mock Exam Keng Wee/dev-practice (Intermediate).html', 'Microservices', 17],
  ['mock-exam-advance', 'Mock Exam ชุดยาก (Advance)', 'Mock Exam Keng Wee/dev-practice (advance).html', 'Microservices', 17],
  ['mock-exam-sql-coding', 'Mock Exam SQL Coding 10 ข้อ', 'Mock Exam Keng Wee/sql-coding-10.html', 'เริ่มฝึก', 12],
  ['mock-exam-prompt-engineering', 'Mock Exam Prompt Engineering 10 ข้อ', 'Mock Exam Keng Wee/prompt-engineering-10.html', 'วิธีใช้', 13],
  ['mock-exam-program-coding', 'Mock Exam Program Coding 12 ข้อ', 'Mock Exam Keng Wee/program-coding-12.html', 'ข้อ 01', 12],
  ['mock-exam-kk', 'Mock Exam ชุดเก็ง 2026 (Intermediate + Advance)', 'Mock Exam Keng KK/exam-choice.html', 'Microservices', 17],
  ['mock-exam-thitima-architecture', 'Mock Exam ชุดซ้อม · Software Design & Architecture', 'Mock Exam Thitima/architecture 1.html', 'Microservices', 3],
  ['mock-exam-thitima-engineering', 'Mock Exam ชุดซ้อม · Software Engineering & Development', 'Mock Exam Thitima/engineering 1.html', 'Git', 6],
  ['mock-exam-thitima-infrastructure', 'Mock Exam ชุดซ้อม · Infrastructure & DevOps', 'Mock Exam Thitima/infrastructure 1.html', 'Container', 3],
  ['mock-exam-thitima-security', 'Mock Exam ชุดซ้อม · Security', 'Mock Exam Thitima/security 1.html', 'Application Security', 6],
  ['mock-exam-thitima-problem-solving', 'Mock Exam ชุดซ้อม · Problem Solving & AI', 'Mock Exam Thitima/problem-solving 1.html', 'Program Coding', 3],
  ['mock-exam-anchanat', 'Mock Exam คลังข้อสอบ 600 ข้อ (L1–L3)', 'Mock Exam Anchanat/developer-competency-600.html', 'Microservices', 17],
  ['mock-exam-assessment-13', 'Mock Exam คลังข้อสอบ 13 ข้อ พร้อมเฉลย', 'Mock Exam Assessment 13/developer-assessment-13.html', 'SW Testing', 6],
]) {
  test(`${title} lesson is complete and available from competency navigation`, () => {
    const topic = manifest.competencies.find(item => item.id === id);
    assert.ok(topic, `${title} must appear in the competency manifest`);
    assert.equal(topic.title, title);
    assert.equal(topic.path, `documents/${id}.html`);
    assert.equal(topic.sections[0], firstSection);
    assert.equal(topic.sections.length, sectionCount);
    const html = fs.readFileSync(new URL(topic.path, content), 'utf8');
    const original = fs.readFileSync(new URL(`../../competency/${source}`, import.meta.url), 'utf8');
    assert.equal(html, original, 'Preserve all original lesson and quiz content');
  });
}

test('MySQL cheat sheet opens as a competency document with SQL examples and tables', () => {
  const topic = manifest.competencies.find(item => item.id === 'mysql-hackerrank-sql-cheatsheet');
  assert.ok(topic, 'MySQL cheat sheet must appear in the competency manifest');
  assert.equal(topic.path, 'documents/mysql-hackerrank-sql-cheatsheet.html');
  assert.equal(topic.sections.length, 14);
  assert.equal(topic.sections[0], '0. โครง SELECT ที่ควรจำ');
  const html = fs.readFileSync(new URL(topic.path, content), 'utf8');
  assert.match(html, /<h1>MySQL SELECT Cheat Sheet — HackerRank SQL Coding<\/h1>/);
  assert.match(html, /<pre><code class="language-sql">SELECT \[DISTINCT\] columns/);
  assert.match(html, /<td><code>a \|\| b<\/code> \/ <code>CONCAT\(a,b\)<\/code><\/td>/);
  assert.match(html, /<h3>Official references<\/h3>/);
});

test('The JavaScript language is listed and served as a PDF competency', () => {
  const topic = manifest.competencies.find(item => item.id === 'the-javascript-language');
  assert.ok(topic);
  assert.equal(topic.title, 'The JavaScript language');
  assert.equal(topic.path, 'documents/the-javascript-language.pdf');
  const published = new URL(topic.path, content);
  const original = new URL('../../competency/The JavaScript language.pdf', import.meta.url);
  assert.equal(fs.statSync(published).size, fs.statSync(original).size);
  const fd = fs.openSync(published, 'r');
  try {
    const header = Buffer.alloc(5);
    fs.readSync(fd, header);
    assert.equal(header.toString(), '%PDF-');
  } finally {
    fs.closeSync(fd);
  }
});

test('Coding Skill worker permissions stay confined to an opaque document sandbox', () => {
  const config = fs.readFileSync(new URL('../deploy/nginx.conf', import.meta.url), 'utf8');
  const block = config.match(/location = \/content\/documents\/coding-skill\.html\s*\{([\s\S]*?)\n\s*\}/)?.[1];
  assert.ok(block, 'Coding Lab needs a dedicated document policy');
  const policy = block.match(/Content-Security-Policy \"([^\"]+)\"/)?.[1];
  assert.ok(policy);
  assert.match(policy, /worker-src blob:/);
  assert.match(policy, /script-src[^;]*'unsafe-eval'/);
  assert.match(policy, /(?:^|;)\s*sandbox allow-scripts/);
  assert.doesNotMatch(policy, /allow-same-origin/);
  assert.match(policy, /connect-src 'none'/);
});

test('Sorting diagrams follow draw.io layering and keep free text readable', () => {
  const svg = id => fs.readFileSync(new URL(`diagrams/${id}.svg`, content), 'utf8');
  const labels = id => [...svg(id).matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g)].map(m => m[1].replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim());
  // "10" sits under the "If the incoming array..." box in the source; its label must stay hidden.
  assert.ok(!labels('10-04').includes('10'));
  for (const id of ['10-05', '10-06']) {
    assert.ok(labels(id).some(text => text.includes('mergeSort')), `${id} keeps "mergeSort" whole`);
    for (const size of svg(id).matchAll(/data-kind="text"[^>]*font-size="([\d.]+)"/g)) assert.ok(Number(size[1]) >= 11);
  }
  assert.match(svg('03-01'), /O\(n²\)/);
  assert.doesNotMatch(svg('03-01'), /&lt;sup/);
});

test('Searching guide links to problems with Markdown directions and code examples', () => {
  assert.equal(manifest.diagramGroups['11'], 'Searching');
  const diagrams = manifest.diagrams.filter(d => d.group === '11');
  assert.equal(diagrams.length, 12);
  const source = fs.readFileSync(new URL('../src/guide-content.ts', import.meta.url), 'utf8');
  for (const d of diagrams) assert.match(source, new RegExp(`'${d.id}': \\{ title:`), `${d.id} needs a Thai note`);
  assert.match(fs.readFileSync(new URL('../src/labs/index.ts', import.meta.url), 'utf8'), /'11': searchingLab/);
  const searching = manifest.problems.filter(p => p.category === 'Searching');
  assert.equal(searching.length, 14);
  for (const p of searching) {
    const detail = JSON.parse(fs.readFileSync(new URL(`problems/${p.id}.json`, content)));
    assert.equal(detail.guideGroup, '11', p.id);
    assert.match(source, new RegExp(`'${p.id}'`), `${p.id} is listed in the Searching guide`);
    assert.equal(detail.markdown, true, p.id);
    const blocks = marked.lexer(detail.directions).filter(block => block.type !== 'space');
    assert.ok(blocks.some(block => block.type === 'heading' && block.text === 'ค่าที่คืน'), p.id);
    const exampleIndex = blocks.findIndex(block => block.type === 'heading' && block.text === 'ตัวอย่าง');
    assert.ok(exampleIndex > 0, p.id);
    assert.equal(blocks[exampleIndex + 1]?.type, 'code', p.id);
  }
});

test('Anchanat 600-question bank keeps every question answerable', () => {
  const html = fs.readFileSync(new URL('documents/mock-exam-anchanat.html', content), 'utf8');
  const bank = JSON.parse(html.match(/<script type="application\/json" id="question-bank">([\s\S]*?)<\/script>/)[1]);
  const questions = bank.competencies.flatMap(c => c.questions);
  assert.equal(questions.length, 600);
  assert.equal(new Set(questions.map(q => q.id)).size, 600);
  for (const q of questions) {
    assert.equal(q.choices.length, 4, q.id);
    assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4, q.id);
    assert.ok([1, 2, 3].includes(q.level), q.id);
    assert.ok(q.explanation && !/เฉลยข้อ\s*[A-D]/.test(q.explanation), `${q.id} explanation must not name a choice letter (choices are shuffled)`);
  }
});

test('Document frame lets exam pages start from a <form> submit without leaving the frame', () => {
  const main = fs.readFileSync(new URL('../src/main.ts', import.meta.url), 'utf8');
  const sandbox = main.match(/class="document-frame"[^>]*sandbox="([^"]+)"/)?.[1];
  assert.ok(sandbox, 'document iframe must stay sandboxed');
  // dev-practice (Intermediate/advance) and the Anchanat bank start a set inside a form submit handler.
  assert.match(sandbox, /\ballow-forms\b/);
  // Eight lesson quizzes ask confirm() before submitting with unanswered questions; without allow-modals it returns false.
  assert.match(sandbox, /\ballow-modals\b/);
  assert.match(main, /class="document-frame"[^>]*allow="clipboard-write"/);
  assert.doesNotMatch(sandbox, /allow-same-origin/);
  for (const file of ['mock-exam-intermediate', 'mock-exam-advance', 'mock-exam-anchanat']) {
    const html = fs.readFileSync(new URL(`documents/${file}.html`, content), 'utf8');
    assert.match(html, /form-action 'none'/, `${file} must keep forms from posting anywhere`);
  }
});

test('External links in competency documents open in a new tab instead of inside the sandboxed frame', () => {
  for (const c of manifest.competencies) {
    const html = fs.readFileSync(new URL(c.path, content), 'utf8');
    const framed = [...html.matchAll(/<a\s(?![^>]*target=)[^>]*href="https?:\/\/[^"]*"/g)].map(m => m[0]);
    assert.deepEqual(framed, [], `${c.id} has external links without target`);
  }
});
