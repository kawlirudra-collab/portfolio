import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const srcDir = path.join(root, 'src');
const publicDir = path.join(root, 'public');

const found = new Set();
const re = /['"`](\/(?:assets|decks|cv)\/[^'"`$\s)]+)['"`]/g;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (/\.(ts|tsx|css|js|jsx)$/.test(entry.name)) {
      const content = fs.readFileSync(full, 'utf8');
      let m;
      while ((m = re.exec(content)) !== null) {
        found.add(m[1]);
      }
    }
  }
}

walk(srcDir);

const missingAssets = [];
const optionalFallbacks = new Set(['/assets/eneavor/eneavor-preview.jpg']);
const pendingDocs = [];

for (const url of [...found].sort()) {
  const filePath = path.join(publicDir, url.slice(1));
  const exists = fs.existsSync(filePath);
  if (url.startsWith('/assets/')) {
    if (!exists && !optionalFallbacks.has(url)) {
      missingAssets.push(url);
    } else if (!exists && optionalFallbacks.has(url)) {
      console.log(`[FALLBACK-ABSENT] ${url} (png exists)`);
    } else {
      console.log(`[OK] ${url}`);
    }
  } else {
    if (exists) console.log(`[OK] ${url}`);
    else pendingDocs.push(url);
  }
}

console.log('\n--- SUMMARY ---');
console.log(`Total paths referenced: ${found.size}`);
console.log(`Missing required assets: ${missingAssets.length}`);
if (missingAssets.length) {
  console.error('MISSING ASSETS:', missingAssets);
}
console.log(`Pending PDFs (decks/cv): ${pendingDocs.length}`);
for (const p of pendingDocs) console.log(`  - ${p}`);

process.exit(missingAssets.length > 0 ? 1 : 0);
