import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const DATA_DIR = path.resolve('public/papers/data');
const OUT_DIR = path.resolve('public/papers/json');

const context = { window: { ICSE_PAPERS: {} } };
vm.createContext(context);

const files = fs
  .readdirSync(DATA_DIR)
  .filter((name) => name.endsWith('.js'))
  .sort();

for (const file of files) {
  const code = fs.readFileSync(path.join(DATA_DIR, file), 'utf8');
  vm.runInContext(code, context, { filename: file });
}

fs.mkdirSync(OUT_DIR, { recursive: true });

const meta = context.window.ICSE_META ?? null;
const papers = context.window.ICSE_PAPERS ?? {};

if (meta) {
  fs.writeFileSync(path.join(OUT_DIR, 'meta.json'), `${JSON.stringify(meta, null, 2)}\n`);
}

const subjectIds = Object.keys(papers).sort();
for (const id of subjectIds) {
  fs.writeFileSync(path.join(OUT_DIR, `${id}.json`), `${JSON.stringify(papers[id], null, 2)}\n`);
}

const orderedPapers = Object.fromEntries(subjectIds.map((id) => [id, papers[id]]));
fs.writeFileSync(
  path.join(OUT_DIR, 'all.json'),
  `${JSON.stringify({ meta, papers: orderedPapers }, null, 2)}\n`,
);

console.log(`Exported ${subjectIds.length} subject papers, meta.json, and all.json to ${OUT_DIR}`);
