import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const NOTEBOOK_DIR = path.resolve(__dirname, '..', '..', '..', 'tgt-math-notebook');
const OUT_SQL = path.resolve(__dirname, '..', 'seed.sql');

function sqlEscape(str) {
  return "'" + String(str).replace(/'/g, "''") + "'";
}

function extractTitle(content, file) {
  const h1 = String(content || '').match(/^#\s+(.+)$/m);
  if (h1) return h1[1].trim();
  const tMeta = String(content || '').match(/^Title:\s*(.+)$/im);
  if (tMeta) return tMeta[1].trim();
  return String(file || '').replace(/\.md$/i, '').replace(/^\d+[-_]+/, '').replace(/[-_]+/g, ' ').trim() || String(file || '');
}

function countQuestions(content) {
  return String(content || '')
    .split(/\n\s*---+\s*\n|\n(?=\s*Q(?:uestion)?\s*\d+\s*(?:[:.\-]|\s*$))/im)
    .map((b) => b.trim())
    .filter((b) => /^(?:Q(?:uestion)?\s*\d+|Question\s*:)/im.test(b) && /(?:^|\n)\s*A[):]\s+/m.test(b))
    .length;
}

function extractTags(content) {
  const matches = content.match(/#[a-zA-Z0-9_-]+/g) || [];
  return [...new Set(matches)];
}

function extractHeadings(content) {
  const lines = content.split(/\r?\n/);
  const headings = [];
  for (const line of lines) {
    const m = line.match(/^(#{2,3})\s+(.+)$/);
    if (m) headings.push({ level: m[1].length, text: m[2].trim() });
  }
  return headings;
}

const MIME_MAP = {
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
};

async function main() {
  const statements = [];
  const now = new Date().toISOString();
  const entries = await fs.readdir(NOTEBOOK_DIR, { withFileTypes: true });

  // Root markdown files
  for (const entry of entries) {
    if (entry.isFile() && entry.name.endsWith('.md')) {
      const content = await fs.readFile(path.join(NOTEBOOK_DIR, entry.name), 'utf-8');
      const titleMatch = content.match(/^#\s+(.+)$/m);
      const title = titleMatch ? titleMatch[1].trim() : entry.name;
      statements.push(
        `INSERT INTO notes (path, chapter, title, is_flash, is_qbank, tags, headings, content, updated_at) VALUES (${sqlEscape(entry.name)}, NULL, ${sqlEscape(title)}, 0, 0, ${sqlEscape(JSON.stringify(extractTags(content)))}, ${sqlEscape(JSON.stringify(extractHeadings(content)))}, ${sqlEscape(content)}, ${sqlEscape(now)}) ON CONFLICT(path) DO UPDATE SET title=excluded.title, tags=excluded.tags, headings=excluded.headings, content=excluded.content, updated_at=excluded.updated_at;`
      );
    }
  }

  // Chapter folders
  const chapterDirs = entries
    .filter((e) => e.isDirectory() && /^\d{2}-/.test(e.name))
    .sort((a, b) => a.name.localeCompare(b.name));

  let noteCount = 0;
  let assetCount = 0;

  for (const dir of chapterDirs) {
    const chPath = path.join(NOTEBOOK_DIR, dir.name);
    const chEntries = await fs.readdir(chPath, { withFileTypes: true });
    for (const f of chEntries) {
      if (f.isFile() && f.name.endsWith('.md')) {
        const relPath = `${dir.name}/${f.name}`;
        const content = await fs.readFile(path.join(chPath, f.name), 'utf-8');
        const title = extractTitle(content, f.name);
        const isFlash = f.name.startsWith('00-') ? 1 : 0;
        const isQbank = (f.name === '99-question-bank.md' || /question-bank|qbank|mock-test/i.test(f.name)) ? 1 : 0;
        const questionCount = isQbank ? countQuestions(content) : 0;
        statements.push(
          `INSERT INTO notes (path, chapter, title, is_flash, is_qbank, question_count, tags, headings, content, updated_at) VALUES (${sqlEscape(relPath)}, ${sqlEscape(dir.name)}, ${sqlEscape(title)}, ${isFlash}, ${isQbank}, ${questionCount}, ${sqlEscape(JSON.stringify(extractTags(content)))}, ${sqlEscape(JSON.stringify(extractHeadings(content)))}, ${sqlEscape(content)}, ${sqlEscape(now)}) ON CONFLICT(path) DO UPDATE SET chapter=excluded.chapter, title=excluded.title, is_flash=excluded.is_flash, is_qbank=excluded.is_qbank, question_count=excluded.question_count, tags=excluded.tags, headings=excluded.headings, content=excluded.content, updated_at=excluded.updated_at;`
        );
        noteCount++;
      }
    }

    const assetsDir = path.join(chPath, 'assets');
    try {
      const assets = await fs.readdir(assetsDir, { withFileTypes: true });
      for (const a of assets) {
        if (!a.isFile()) continue;
        const ext = path.extname(a.name).toLowerCase();
        const mime = MIME_MAP[ext];
        if (!mime) continue;
        const buf = await fs.readFile(path.join(assetsDir, a.name));
        const key = `${dir.name}/assets/${a.name}`;
        const b64 = buf.toString('base64');
        const CHUNK = 40000;
        if (b64.length <= CHUNK) {
          statements.push(
            `INSERT INTO assets (key, mime, data_base64, updated_at) VALUES (${sqlEscape(key)}, ${sqlEscape(mime)}, ${sqlEscape(b64)}, ${sqlEscape(now)}) ON CONFLICT(key) DO UPDATE SET mime=excluded.mime, data_base64=excluded.data_base64, updated_at=excluded.updated_at;`
          );
        } else {
          statements.push(
            `INSERT INTO assets (key, mime, data_base64, updated_at) VALUES (${sqlEscape(key)}, ${sqlEscape(mime)}, ${sqlEscape(b64.slice(0, CHUNK))}, ${sqlEscape(now)}) ON CONFLICT(key) DO UPDATE SET mime=excluded.mime, data_base64=excluded.data_base64, updated_at=excluded.updated_at;`
          );
          for (let off = CHUNK; off < b64.length; off += CHUNK) {
            statements.push(
              `UPDATE assets SET data_base64 = data_base64 || ${sqlEscape(b64.slice(off, off + CHUNK))} WHERE key = ${sqlEscape(key)};`
            );
          }
        }
        assetCount++;
      }
    } catch {}
  }

  await fs.writeFile(OUT_SQL, statements.join('\n'), 'utf-8');
  console.log(`Generated ${OUT_SQL} with ${noteCount} chapter notes + root docs and ${assetCount} assets (${statements.length} SQL statements).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
