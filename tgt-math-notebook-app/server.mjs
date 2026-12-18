import http from 'node:http';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const PASSCODE = process.env.NOTEBOOK_PASSCODE || '... ...';
const AUTH_SECRET = process.env.NOTEBOOK_AUTH_SECRET || crypto.createHash('sha256').update(`tgt-notebook:${PASSCODE}`).digest('hex');

function parseCookies(cookieHeader = '') {
  const out = {};
  for (const part of String(cookieHeader).split(';')) {
    const idx = part.indexOf('=');
    if (idx > 0) out[part.slice(0, idx).trim()] = decodeURIComponent(part.slice(idx + 1).trim());
  }
  return out;
}

function signAuthToken(expMs) {
  const sig = crypto.createHmac('sha256', AUTH_SECRET).update(String(expMs)).digest('hex');
  return `${expMs}.${sig}`;
}

function verifyAuthToken(token) {
  if (!token || !token.includes('.')) return false;
  const [expStr, sig] = token.split('.');
  const expMs = Number(expStr);
  if (!Number.isFinite(expMs) || expMs < Date.now() || !sig) return false;
  const expected = crypto.createHmac('sha256', AUTH_SECRET).update(expStr).digest('hex');
  if (sig.length !== expected.length) return false;
  return crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
}

function isAuthedReq(req) {
  const cookies = parseCookies(req.headers.cookie || '');
  return verifyAuthToken(cookies.tgt_auth);
}

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const NOTEBOOK_DIR = process.env.NOTEBOOK_DIR
  ? path.resolve(process.env.NOTEBOOK_DIR)
  : path.resolve(__dirname, '..', 'tgt-math-notebook');
const PUBLIC_DIR = path.resolve(__dirname, 'public');
const VENDOR_DIR = path.join(PUBLIC_DIR, 'vendor');
const PORT = Number(process.env.PORT) || 4173;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.md': 'text/markdown; charset=utf-8',
};

function safeResolve(baseDir, relPath) {
  const cleaned = String(relPath || '').replace(/^\/+/, '');
  const resolved = path.resolve(baseDir, cleaned);
  if (!resolved.startsWith(baseDir + path.sep) && resolved !== baseDir) {
    throw new Error('Invalid path');
  }
  return resolved;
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

function formatChapterTitle(folderName) {
  return folderName
    .replace(/^\d+-/, '')
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 48);
}

/** Reject binary payloads and strip dangerous scripts, embeds, event handlers, and JS URIs. */
function sanitizeNotebookContent(raw) {
  const text = String(raw ?? '');
  if (Buffer.byteLength(text, 'utf-8') > 2 * 1024 * 1024) {
    return { error: 'File exceeds 2 MB safety limit', status: 400 };
  }
  if (text.includes('\u0000') || /^(MZ\x90\x00|\x7fELF)/.test(text)) {
    return { error: 'Binary or executable content is not allowed', status: 400 };
  }
  let stripped = 0;
  const countReplace = (str, re, rep = '') =>
    str.replace(re, () => {
      stripped += 1;
      return rep;
    });
  let clean = text;
  clean = countReplace(clean, /<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  clean = countReplace(clean, /<\/?script\b[^>]*>/gi, '');
  clean = countReplace(clean, /<iframe\b[^>]*>[\s\S]*?<\/iframe>/gi, '');
  clean = countReplace(clean, /<object\b[^>]*>[\s\S]*?<\/object>/gi, '');
  clean = countReplace(clean, /<applet\b[^>]*>[\s\S]*?<\/applet>/gi, '');
  clean = countReplace(clean, /<\/?(?:iframe|object|embed|applet|base|foreignObject)\b[^>]*>/gi, '');
  clean = countReplace(clean, /<meta\b[^>]*http-equiv\s*=[^>]*>/gi, '');
  clean = countReplace(clean, /\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '');
  clean = countReplace(clean, /(href|src|action|formaction)\s*=\s*(["'])\s*(?:javascript|vbscript|data:text\/html)[^"']*\2/gi, '$1="#"');
  clean = countReplace(clean, /\(\s*(?:javascript|vbscript|data:text\/html):[^)]*\)/gi, '(#blocked)');
  return { content: clean, stripped };
}

async function buildIndex() {
  const entries = await fs.readdir(NOTEBOOK_DIR, { withFileTypes: true });
  const chapterDirs = entries
    .filter((e) => e.isDirectory() && /^\d{2}-/.test(e.name))
    .sort((a, b) => a.name.localeCompare(b.name));

  const chapters = [];
  let maxMtime = 0;

  for (const dir of chapterDirs) {
    const chapterPath = path.join(NOTEBOOK_DIR, dir.name);
    const files = await fs.readdir(chapterPath, { withFileTypes: true });
    const mdFiles = files
      .filter((f) => f.isFile() && f.name.endsWith('.md'))
      .map((f) => f.name)
      .sort((a, b) => a.localeCompare(b));

    const topics = [];
    const chapterTags = new Set();

    for (const file of mdFiles) {
      const fullPath = path.join(chapterPath, file);
      const [content, stat] = await Promise.all([
        fs.readFile(fullPath, 'utf-8'),
        fs.stat(fullPath),
      ]);
      const mtime = Math.round(stat.mtimeMs);
      if (mtime > maxMtime) maxMtime = mtime;
      const tags = extractTags(content);
      tags.forEach((t) => chapterTags.add(t));
      const titleMatch = content.match(/^#\s+(.+)$/m) || content.match(/^\s*Title\s*:\s*(.+)$/im);
      const isQbank = file === '99-question-bank.md' || /question-bank|qbank|mock-test/i.test(file);
      const qCount = isQbank ? (content.match(/(?:^|\n)\s*Q(?:uestion)?\s*\d+\b/gim) || []).length : 0;
      topics.push({
        file,
        relPath: `${dir.name}/${file}`,
        title: titleMatch ? titleMatch[1].trim() : file,
        isFlashTable: file.startsWith('00-'),
        isQuestionBank: isQbank,
        questionCount: qCount,
        tags,
        headings: extractHeadings(content),
        updatedAt: String(mtime),
      });
    }

    let assets = [];
    const assetsDir = path.join(chapterPath, 'assets');
    try {
      const assetEntries = await fs.readdir(assetsDir, { withFileTypes: true });
      assets = assetEntries
        .filter((a) => a.isFile() && !a.name.endsWith('.md'))
        .map((a) => ({
          name: a.name,
          url: `/notebook-assets/${dir.name}/assets/${a.name}`,
        }));
    } catch {
      // No assets
    }

    chapters.push({
      id: dir.name.slice(0, 2),
      folder: dir.name,
      title: formatChapterTitle(dir.name),
      tags: [...chapterTags],
      topics,
      assets,
    });
  }

  const indexData = {
    version: String(maxMtime),
    generatedAt: new Date().toISOString(),
    totalChapters: chapters.length,
    chapters,
  };

  await fs.writeFile(
    path.join(NOTEBOOK_DIR, 'index.json'),
    JSON.stringify(indexData, null, 2),
    'utf-8'
  );

  return indexData;
}

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}

async function readBody(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  return Buffer.concat(chunks).toString('utf-8');
}

async function inlineChapterAssets(chDir, md) {
  let out = md;
  const imgMatches = [...out.matchAll(/!\[([^\]]*)\]\(\.\/assets\/([^)]+)\)/g)];
  for (const m of imgMatches) {
    const fileName = m[2];
    const assetPath = path.join(chDir, 'assets', fileName);
    try {
      const ext = path.extname(fileName).toLowerCase();
      if (ext === '.svg') {
        const svgContent = await fs.readFile(assetPath, 'utf-8');
        out = out.replace(m[0], `\n<div class="diagram-box">${svgContent}</div>\n`);
      } else {
        const buf = await fs.readFile(assetPath);
        const mime = MIME_TYPES[ext] || 'image/png';
        out = out.replace(
          m[0],
          `\n<div class="diagram-box"><img src="data:${mime};base64,${buf.toString('base64')}" alt="${m[1]}" /></div>\n`
        );
      }
    } catch {
      // keep original markdown if missing
    }
  }
  return out;
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://localhost:${PORT}`);
    const pathname = decodeURIComponent(url.pathname);

    if (process.env.CLOUD_API && (pathname.startsWith('/api/') || pathname.startsWith('/notebook-assets/'))) {
      const targetUrl = new URL(url.pathname + url.search, process.env.CLOUD_API).toString();
      const bodyBuf = req.method === 'GET' || req.method === 'HEAD' ? undefined : await readBody(req);
      const upstream = await fetch(targetUrl, {
        method: req.method,
        headers: req.headers['content-type'] ? { 'Content-Type': req.headers['content-type'] } : undefined,
        body: bodyBuf,
      });
      const buf = Buffer.from(await upstream.arrayBuffer());
      res.writeHead(upstream.status, {
        'Content-Type': upstream.headers.get('content-type') || 'application/json',
        'Cache-Control': 'no-store',
      });
      res.end(buf);
      return;
    }

    if (pathname === '/health' && req.method === 'GET') {
      sendJson(res, 200, { ok: true });
      return;
    }

    if (pathname === '/api/auth/status' && req.method === 'GET') {
      sendJson(res, 200, { authenticated: isAuthedReq(req) });
      return;
    }

    if (pathname === '/api/auth/unlock' && req.method === 'POST') {
      const body = JSON.parse(await readBody(req));
      const attempt = String(body.passcode ?? '');
      const aBuf = Buffer.from(attempt);
      const bBuf = Buffer.from(PASSCODE);
      const valid = aBuf.length === bBuf.length && crypto.timingSafeEqual(aBuf, bBuf);
      if (!valid) {
        sendJson(res, 401, { ok: false, error: 'Incorrect passcode' });
        return;
      }
      const expMs = Date.now() + 30 * 24 * 60 * 60 * 1000;
      const token = signAuthToken(expMs);
      res.writeHead(200, {
        'Content-Type': 'application/json; charset=utf-8',
        'Set-Cookie': `tgt_auth=${encodeURIComponent(token)}; HttpOnly; Path=/; SameSite=Lax; Max-Age=2592000`,
      });
      res.end(JSON.stringify({ ok: true }));
      return;
    }

    if (pathname === '/api/auth/logout' && req.method === 'POST') {
      res.writeHead(200, {
        'Content-Type': 'application/json; charset=utf-8',
        'Set-Cookie': 'tgt_auth=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0',
      });
      res.end(JSON.stringify({ ok: true }));
      return;
    }

    if ((pathname.startsWith('/api/') || pathname.startsWith('/notebook-assets/')) && !isAuthedReq(req)) {
      sendJson(res, 401, { error: 'Locked', locked: true });
      return;
    }

    if (pathname === '/api/version' && req.method === 'GET') {
      try {
        const raw = await fs.readFile(path.join(NOTEBOOK_DIR, 'index.json'), 'utf-8');
        const parsed = JSON.parse(raw);
        if (parsed.version) {
          sendJson(res, 200, { version: parsed.version });
          return;
        }
      } catch {}
      const data = await buildIndex();
      sendJson(res, 200, { version: data.version });
      return;
    }

    if (pathname === '/api/index' && req.method === 'GET') {
      const force = url.searchParams.get('refresh') === '1';
      if (!force) {
        try {
          const cached = await fs.readFile(path.join(NOTEBOOK_DIR, 'index.json'), 'utf-8');
          res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(cached);
          return;
        } catch {
          // Build if missing
        }
      }
      const data = await buildIndex();
      sendJson(res, 200, data);
      return;
    }

    if (pathname === '/api/file' && req.method === 'GET') {
      const rel = url.searchParams.get('path') || '';
      const target = safeResolve(NOTEBOOK_DIR, rel);
      const [content, stat] = await Promise.all([fs.readFile(target, 'utf-8'), fs.stat(target)]);
      sendJson(res, 200, { path: rel, content, updatedAt: String(Math.round(stat.mtimeMs)) });
      return;
    }

    if (pathname === '/api/chapter-tricks' && req.method === 'GET') {
      const folder = url.searchParams.get('chapter') || '';
      const chDir = safeResolve(NOTEBOOK_DIR, folder);
      const files = (await fs.readdir(chDir))
        .filter((f) => f.endsWith('.md') && !f.startsWith('00-'))
        .sort();

      const parts = [
        `# ${formatChapterTitle(folder)} — All Tricks & Shortcuts`,
        `> Auto-aggregated from every topic in \`${folder}\` for rapid revision.`,
        '',
      ];

      let totalTricks = 0;
      for (const f of files) {
        const content = await fs.readFile(path.join(chDir, f), 'utf-8');
        const titleMatch = content.match(/^#\s+(.+)$/m);
        const topicTitle = titleMatch ? titleMatch[1].trim() : f;

        // Extract all ### Trick ... blocks and ### Pattern ... blocks tagged #10sec
        const blocks = [];
        const regex = /^###\s+(Trick\b.*|Pattern\b.*#10sec.*)$/gm;
        let match;
        while ((match = regex.exec(content)) !== null) {
          const start = match.index;
          const rest = content.slice(start + match[0].length);
          const nextHeading = rest.search(/\n#{2,3}\s+|\n---\s*\n/);
          const body = nextHeading === -1 ? rest : rest.slice(0, nextHeading);
          blocks.push(`${match[0]}${body.trimEnd()}`);
        }

        if (blocks.length > 0) {
          totalTricks += blocks.length;
          parts.push(`## From: ${topicTitle}\n`);
          parts.push(blocks.join('\n\n'));
          parts.push('\n---\n');
        }
      }

      if (totalTricks === 0) {
        parts.push('_No tricks added to this chapter yet. Use **+ Pattern** or add a `### Trick` heading in any topic._');
      }

      sendJson(res, 200, { chapter: folder, totalTricks, content: parts.join('\n') });
      return;
    }

const EXT_BY_MIME = {
  'image/png': '.png',
  'image/jpeg': '.jpg',
  'image/jpg': '.jpg',
  'image/webp': '.webp',
  'image/gif': '.gif',
  'image/svg+xml': '.svg',
};

function isSafeExternalImageUrl(rawUrl) {
  try {
    const u = new URL(rawUrl);
    if (u.protocol !== 'https:' && u.protocol !== 'http:') return false;
    const h = u.hostname.toLowerCase();
    if (
      h === 'localhost' ||
      h === '::1' ||
      h.endsWith('.local') ||
      h.endsWith('.internal') ||
      /^127\./.test(h) ||
      /^10\./.test(h) ||
      /^192\.168\./.test(h) ||
      /^169\.254\./.test(h) ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(h)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

async function mirrorExternalImagesLocal(relPath, content) {
  if (!relPath || !relPath.includes('/')) return { content, mirroredCount: 0 };
  const chapter = relPath.split('/')[0];
  const urls = new Set();
  for (const m of content.matchAll(/!\[[^\]]*\]\((https?:\/\/[^)\s]+)\)/gi)) urls.add(m[1]);
  for (const m of content.matchAll(/<img\b[^>]*\bsrc=["'](https?:\/\/[^"']+)["']/gi)) urls.add(m[1]);
  if (urls.size === 0) return { content, mirroredCount: 0 };

  const chDir = safeResolve(NOTEBOOK_DIR, chapter);
  const assetsDir = path.join(chDir, 'assets');
  await fs.mkdir(assetsDir, { recursive: true });

  let updated = content;
  let mirroredCount = 0;
  for (const rawUrl of urls) {
    if (!isSafeExternalImageUrl(rawUrl)) continue;
    try {
      const resp = await fetch(rawUrl, {
        signal: AbortSignal.timeout(5000),
        headers: { 'User-Agent': 'TGTMathNotebook/1.0' },
      });
      if (!resp.ok) continue;
      const ct = (resp.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
      const ext = EXT_BY_MIME[ct];
      if (!ext) continue;
      const buf = Buffer.from(await resp.arrayBuffer());
      if (buf.byteLength === 0 || buf.byteLength > 2 * 1024 * 1024) continue;

      const urlPath = new URL(rawUrl).pathname.split('/').pop() || 'image';
      const base = slugify(urlPath.replace(/\.[^.]+$/, '')) || 'mirrored';
      const safeFilename = `${Date.now()}-${mirroredCount + 1}-${base}${ext}`;
      await fs.writeFile(path.join(assetsDir, safeFilename), buf);
      updated = updated.split(rawUrl).join(`./assets/${safeFilename}`);
      mirroredCount++;
    } catch {
      // Keep original URL on failure
    }
  }
  return { content: updated, mirroredCount };
}

    if (pathname === '/api/file' && req.method === 'POST') {
      const body = JSON.parse(await readBody(req));
      const relPath = body.path || '';
      const target = safeResolve(NOTEBOOK_DIR, relPath);
      if (body.expectedUpdatedAt && !body.forceOverwrite) {
        try {
          const curStat = await fs.stat(target);
          const curUpdatedAt = String(Math.round(curStat.mtimeMs));
          if (curUpdatedAt !== String(body.expectedUpdatedAt)) {
            const serverContent = await fs.readFile(target, 'utf-8');
            sendJson(res, 409, {
              error: 'File was modified elsewhere',
              conflict: true,
              serverContent,
              serverUpdatedAt: curUpdatedAt,
            });
            return;
          }
        } catch {}
      }
      const sanitized = sanitizeNotebookContent(body.content ?? '');
      if (sanitized.error) {
        sendJson(res, sanitized.status || 400, { error: sanitized.error });
        return;
      }
      const { content: finalContent, mirroredCount } = await mirrorExternalImagesLocal(relPath, sanitized.content);
      await fs.writeFile(target, finalContent, 'utf-8');
      const newStat = await fs.stat(target);
      const indexData = await buildIndex();
      sendJson(res, 200, {
        ok: true,
        content: finalContent,
        updatedAt: String(Math.round(newStat.mtimeMs)),
        mirroredCount,
        strippedCount: sanitized.stripped,
        index: indexData,
      });
      return;
    }

    if (pathname === '/api/import' && req.method === 'POST') {
      const body = JSON.parse(await readBody(req));
      const chapter = String(body.chapter || '').trim();
      const rawFilename = String(body.filename || 'imported-note.md').trim();
      const kind = body.kind === 'qbank' ? 'qbank' : 'note';
      if (!chapter || !/^\d{2}-/.test(chapter)) {
        sendJson(res, 400, { error: 'Valid target chapter required' });
        return;
      }
      const chDir = safeResolve(NOTEBOOK_DIR, chapter);
      const stat = await fs.stat(chDir).catch(() => null);
      if (!stat || !stat.isDirectory()) {
        sendJson(res, 404, { error: 'Target chapter not found' });
        return;
      }
      const sanitized = sanitizeNotebookContent(body.content ?? '');
      if (sanitized.error) {
        sendJson(res, sanitized.status || 400, { error: sanitized.error });
        return;
      }
      if (!sanitized.content.trim()) {
        sendJson(res, 400, { error: 'Imported file is empty after sanitization' });
        return;
      }
      const existing = await fs.readdir(chDir);
      const baseName = rawFilename.replace(/\.(md|markdown|txt|html|htm)$/i, '');
      const slug = slugify(baseName) || (kind === 'qbank' ? 'question-bank' : 'imported-note');
      const nums = existing
        .filter((f) => /^\d{2}-.*\.md$/.test(f) && !f.startsWith('99-'))
        .map((f) => parseInt(f.slice(0, 2), 10));
      const nextNum = nums.length ? Math.max(...nums) + 1 : 1;
      const prefix = kind === 'qbank' ? '99' : String(nextNum).padStart(2, '0');
      let candidate = `${prefix}-${slug}.md`;
      let suffix = 2;
      while (existing.includes(candidate)) {
        candidate = `${prefix}-${slug}-${suffix}.md`;
        suffix += 1;
      }
      const relPath = `${chapter}/${candidate}`;
      const target = safeResolve(NOTEBOOK_DIR, relPath);
      await fs.writeFile(target, sanitized.content, 'utf-8');
      const newStat = await fs.stat(target);
      const indexData = await buildIndex();
      sendJson(res, 200, {
        ok: true,
        relPath,
        content: sanitized.content,
        updatedAt: String(Math.round(newStat.mtimeMs)),
        strippedCount: sanitized.stripped,
        index: indexData,
      });
      return;
    }

    if (pathname === '/api/file/rename' && req.method === 'POST') {
      const body = JSON.parse(await readBody(req));
      const oldPath = String(body.oldPath || '').trim();
      const newTitle = String(body.newTitle || '').trim();
      const protectedFiles = new Set(['syllabus-index.md', 'revision-queue.md', '_template-topic.md']);
      if (!oldPath || !newTitle || !oldPath.includes('/') || protectedFiles.has(oldPath)) {
        sendJson(res, 400, { error: 'Valid chapter file path and newTitle are required' });
        return;
      }
      const oldTarget = safeResolve(NOTEBOOK_DIR, oldPath);
      const rawContent = await fs.readFile(oldTarget, 'utf-8');
      const parts = oldPath.split('/');
      const chapterFolder = parts[0];
      const oldFile = parts.slice(1).join('/');
      const prefixMatch = oldFile.match(/^(\d{2,3})-/);
      const prefix = prefixMatch ? `${prefixMatch[1]}-` : '';
      const newSlug = slugify(newTitle) || 'topic';
      const newFile = `${prefix}${newSlug}.md`;
      const newPath = `${chapterFolder}/${newFile}`;
      const newTarget = safeResolve(NOTEBOOK_DIR, newPath);
      if (newPath !== oldPath) {
        try {
          await fs.access(newTarget);
          sendJson(res, 409, { error: 'A file with that name already exists' });
          return;
        } catch {}
      }
      const updatedContent = /^#\s+.+$/m.test(rawContent)
        ? rawContent.replace(/^#\s+.+$/m, `# ${newTitle}`)
        : `# ${newTitle}\n\n${rawContent}`;
      await fs.writeFile(newTarget, updatedContent, 'utf-8');
      if (newTarget !== oldTarget) await fs.unlink(oldTarget);
      const indexData = await buildIndex();
      sendJson(res, 200, { ok: true, relPath: newPath, content: updatedContent, index: indexData });
      return;
    }

    if (pathname === '/api/file' && req.method === 'DELETE') {
      const relPath = (url.searchParams.get('path') || '').trim();
      const protectedFiles = new Set(['syllabus-index.md', 'revision-queue.md', '_template-topic.md']);
      if (!relPath || !relPath.includes('/') || protectedFiles.has(relPath)) {
        sendJson(res, 400, { error: 'Valid chapter file path is required' });
        return;
      }
      const target = safeResolve(NOTEBOOK_DIR, relPath);
      await fs.unlink(target);
      const indexData = await buildIndex();
      sendJson(res, 200, { ok: true, index: indexData });
      return;
    }

    if (pathname === '/api/topic' && req.method === 'POST') {
      const body = JSON.parse(await readBody(req));
      const folder = body.chapterFolder || body.chapter || '';
      const title = (body.title || '').trim();
      const type = String(body.type || 'topic').toLowerCase();
      if (!folder || !title) {
        sendJson(res, 400, { error: 'chapterFolder and title are required' });
        return;
      }
      const chDir = safeResolve(NOTEBOOK_DIR, folder);
      let fileName = '';
      let content = '';
      if (type === 'qbank') {
        const existingQb = (await fs.readdir(chDir)).filter((f) => /^(9\d)-.*\.md$/.test(f));
        const usedNums = new Set(existingQb.map((f) => parseInt(f.slice(0, 2), 10)));
        let num = 90;
        while (usedNums.has(num) && num < 99) num++;
        const prefix = String(num).padStart(2, '0');
        fileName = `${prefix}-${slugify(title)}-qbank.md`;
        content = `Title: ${title}
Topic: 
Time: 25

Q1
Topic: 
Subtopic: 
Question: Sample parameterized question: find $\{a: 2 to 9\} + \{b: 10 to 20 step 2\}$.
A: {a + b}
B: {a + b + 2}
C: {a + b - 2}
D: {a * b}
Correct: A
Explanation: Direct sum is $\{a\} + \{b\} = \{a + b\}$.
`;
      } else {
        const existing = (await fs.readdir(chDir)).filter((f) => /^\d{2}-.*\.md$/.test(f) && parseInt(f.slice(0, 2), 10) < 90);
        const maxNum = existing.reduce((max, f) => Math.max(max, parseInt(f.slice(0, 2), 10) || 0), 0);
        const nextNum = String(maxNum + 1).padStart(2, '0');
        fileName = `${nextNum}-${slugify(title)}.md`;
        content = `# ${title}

> **Chapter:** ${folder}  
> **Tags:** \`#revise\`

---

## Quick-Recall Table (See X → Do Y)

| Question Trigger (If you see...) | Instant Move (10-sec Formula / Trick) | Tag |
|---|---|---|
| *(Add triggers as you study)* | — | — |

---

## Tricks & Shortcuts

### Trick 1: Shortcut Name \`#10sec\`
- **Rule:** State the 10-second rule or formula here.
- **Example:** Quick solved example in 1–2 lines.
`;
      }
      const relPath = `${folder}/${fileName}`;

      await fs.writeFile(path.join(chDir, fileName), content, 'utf-8');
      const indexData = await buildIndex();
      sendJson(res, 200, { ok: true, relPath, index: indexData });
      return;
    }

    if (pathname === '/api/upload' && req.method === 'POST') {
      const body = JSON.parse(await readBody(req));
      const chapter = String(body.chapter || '').trim();
      const rawName = String(body.filename || 'image.png').trim();
      const dataUrl = String(body.dataUrl || '');
      if (!chapter || !dataUrl) {
        sendJson(res, 400, { error: 'chapter and dataUrl are required' });
        return;
      }
      const match = dataUrl.match(/^data:image\/(png|jpeg|jpg|webp|svg\+xml);base64,(.+)$/i);
      if (!match) {
        sendJson(res, 400, { error: 'Unsupported image format' });
        return;
      }
      const extMap = { png: '.png', jpeg: '.jpg', jpg: '.jpg', webp: '.webp', 'svg+xml': '.svg' };
      const ext = extMap[match[1].toLowerCase()] || '.png';
      const base = slugify(rawName.replace(/\.[^.]+$/, '')) || 'diagram';
      const safeFilename = `${Date.now()}-${base}${ext}`;
      const chDir = safeResolve(NOTEBOOK_DIR, chapter);
      const assetsDir = path.join(chDir, 'assets');
      await fs.mkdir(assetsDir, { recursive: true });
      const buf = Buffer.from(match[2], 'base64');
      await fs.writeFile(path.join(assetsDir, safeFilename), buf);
      sendJson(res, 200, {
        ok: true,
        filename: safeFilename,
        url: `/notebook-assets/${chapter}/assets/${safeFilename}`,
      });
      return;
    }

    if (pathname === '/api/chapter' && req.method === 'POST') {
      const body = JSON.parse(await readBody(req));
      const title = (body.title || '').trim();
      if (!title) {
        sendJson(res, 400, { error: 'Chapter title is required' });
        return;
      }
      const entries = await fs.readdir(NOTEBOOK_DIR, { withFileTypes: true });
      const maxCh = entries
        .filter((e) => e.isDirectory() && /^\d{2}-/.test(e.name))
        .reduce((m, e) => Math.max(m, parseInt(e.name.slice(0, 2), 10) || 0), 0);
      const nextNum = String(maxCh + 1).padStart(2, '0');
      const folder = `${nextNum}-${slugify(title)}`;
      const chDir = safeResolve(NOTEBOOK_DIR, folder);
      await fs.mkdir(path.join(chDir, 'assets'), { recursive: true });

      const flashContent = `# ${title} — Compact Revision Sheet

> **1-Page Revision:** Scan all three tables below before mocks or on exam morning.

## 1. Core Formulas & Definitions

| Concept | Formula / Condition | Key Example / Note |
|---|---|---|
| *(Add core formulas)* | — | — |

## 2. See X → Do Y (10-Sec Triggers)

| Question Trigger (If you see...) | Instant Move (10-sec Formula / Trick) | Tag |
|---|---|---|
| *(Add triggers)* | — | — |

## 3. Trap & Edge-Case Checklist

| Common Trap | Correct Rule | Quick Check |
|---|---|---|
| *(Add traps)* | — | — |

## Topics in This Chapter
1. [01 — ${title} Overview](./01-${slugify(title)}.md)
- Diagrams stored in [\`./assets/\`](./assets/)
`;

      const topicContent = `# 01 — ${title} Overview

> **Chapter:** ${folder}  
> **Tags:** \`#high-yield\` \`#revise\`

---

## Quick-Recall Table (See X → Do Y)

| Question Trigger (If you see...) | Instant Move (10-sec Formula / Trick) | Tag |
|---|---|---|
| *(Add triggers as you study)* | — | — |

---

## 1.1 Core Concepts

| Concept | Formula / Rule | Example |
|---|---|---|
| *(Add concept)* | — | — |

---

## Tricks & Shortcuts

### Trick 1: Shortcut Name \`#10sec\`
- **Rule:** State the 10-second rule or formula here.
- **Example:** Quick solved example in 1–2 lines.
`;

      const qbContent = `# ${nextNum} — ${title} : Mock Question Bank

> **Tags:** \`#mock\` · \`#pyq\` · \`#10sec\` · \`#trap\` · \`#revise\`  
> **How to add:** Share mock test questions in Antigravity chat (or click **+ Pattern** in the app) to file them here by **Topic / Subtopic**.

---

## Subtopic Questions

*(No mock questions added to this chapter yet. Share a mock test or paste a question to file it here.)*
`;

      await Promise.all([
        fs.writeFile(path.join(chDir, '00-chapter-flash-table.md'), flashContent, 'utf-8'),
        fs.writeFile(path.join(chDir, `01-${slugify(title)}.md`), topicContent, 'utf-8'),
        fs.writeFile(path.join(chDir, '99-question-bank.md'), qbContent, 'utf-8'),
        fs.writeFile(path.join(chDir, 'assets', 'README.md'), `# Store 1D/2D/3D diagrams for ${title} here\n`, 'utf-8'),
      ]);

      const indexData = await buildIndex();
      sendJson(res, 200, { ok: true, folder, relPath: `${folder}/01-${slugify(title)}.md`, index: indexData });
      return;
    }

    if (pathname === '/api/test-history' && req.method === 'GET') {
      const histFile = path.join(NOTEBOOK_DIR, 'test-history.json');
      try {
        const raw = await fs.readFile(histFile, 'utf-8');
        const parsed = JSON.parse(raw);
        sendJson(res, 200, {
          a: Array.isArray(parsed.a) ? parsed.a : [],
          m: parsed.m && typeof parsed.m === 'object' ? parsed.m : {},
          x: Array.isArray(parsed.x) ? parsed.x : [],
          s: Array.isArray(parsed.s) ? parsed.s : [],
          b: Array.isArray(parsed.b) ? parsed.b : [],
        });
      } catch {
        sendJson(res, 200, { a: [], m: {}, x: [], s: [], b: [] });
      }
      return;
    }

    if (pathname === '/api/test-history' && req.method === 'POST') {
      const body = JSON.parse(await readBody(req));
      const histFile = path.join(NOTEBOOK_DIR, 'test-history.json');
      let existing = { a: [], m: {}, x: [], s: [], b: [] };
      try {
        const raw = await fs.readFile(histFile, 'utf-8');
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.a)) existing.a = parsed.a;
        if (parsed.m && typeof parsed.m === 'object') existing.m = parsed.m;
        if (Array.isArray(parsed.x)) existing.x = parsed.x;
        if (Array.isArray(parsed.s)) existing.s = parsed.s;
        if (Array.isArray(parsed.b)) existing.b = parsed.b;
      } catch {}

      if (Array.isArray(body.a)) existing.a = body.a.slice(0, 60);
      if (body.m && typeof body.m === 'object') existing.m = body.m;
      if (Array.isArray(body.x)) existing.x = [...new Set(body.x.map(String))].slice(0, 500);
      if (Array.isArray(body.s)) existing.s = [...new Set(body.s.map(String))].slice(0, 2000);
      if (Array.isArray(body.b)) existing.b = [...new Set(body.b.map(String))].slice(0, 1000);
      if (body.clearAll) existing = { a: [], m: {}, x: [], s: [], b: [] };
      await fs.writeFile(histFile, JSON.stringify(existing), 'utf-8');
      sendJson(res, 200, { ok: true, ...existing });
      return;
    }

    if (pathname === '/api/pattern' && req.method === 'POST') {
      const body = JSON.parse(await readBody(req));
      const relPath = body.topicPath || '';
      const subtopic = (body.subtopic || 'General Patterns').trim();
      const patternTitle = (body.patternTitle || '').trim();
      const cue = (body.cue || '').trim();
      const question = (body.question || '').trim();
      const trick = (body.trick || '').trim();
      const trap = (body.trap || '').trim();
      const tags = (body.tags || '#revise').trim();

      if (!relPath || !patternTitle) {
        sendJson(res, 400, { error: 'topicPath and patternTitle are required' });
        return;
      }

      const target = safeResolve(NOTEBOOK_DIR, relPath);
      let md = await fs.readFile(target, 'utf-8');
      md = md.replace(/\*\(No mock questions added to this chapter yet\. Share a mock test or paste a question to file it here\.\)\*\r?\n?/, '');

      // Append-only surgical insertion (Zero-Rewrite Rule)
      const patternBlock = `
### Pattern: ${patternTitle} ${tags.split(/\s+/).filter(Boolean).map((t) => `\`${t.startsWith('#') ? t : '#' + t}\``).join(' ')}
${cue ? `- **How to spot it:** ${cue}\n` : ''}${question ? `- **Example Question:** ${question}\n` : ''}
<details>
<summary>Show Solution & 10-sec Trick</summary>

1. **Fastest Method:** ${trick || 'Add shortcut here.'}
${trap ? `2. **Trap Alert (\`#trap\`):** ${trap}\n` : ''}
</details>
`;

      const subtopicHeader = `## ${subtopic}`;
      const idx = md.indexOf(subtopicHeader);
      if (idx !== -1) {
        // Insert before next "## " heading or at end of file
        const afterHeader = idx + subtopicHeader.length;
        const nextSection = md.slice(afterHeader).search(/\n##\s+/);
        if (nextSection === -1) {
          md = md.trimEnd() + '\n' + patternBlock;
        } else {
          const insertPos = afterHeader + nextSection;
          md = md.slice(0, insertPos).trimEnd() + '\n' + patternBlock + md.slice(insertPos);
        }
      } else {
        md = md.trimEnd() + `\n\n---\n\n${subtopicHeader}\n` + patternBlock;
      }

      await fs.writeFile(target, md, 'utf-8');
      const indexData = await buildIndex();
      sendJson(res, 200, { ok: true, path: relPath, content: md, index: indexData });
      return;
    }

    if (pathname === '/api/export' && req.method === 'GET') {
      const folder = url.searchParams.get('chapter') || '';
      const chDir = safeResolve(NOTEBOOK_DIR, folder);
      const files = (await fs.readdir(chDir)).filter((f) => f.endsWith('.md')).sort();
      const sections = [];
      for (const f of files) {
        const raw = await fs.readFile(path.join(chDir, f), 'utf-8');
        const md = await inlineChapterAssets(chDir, raw);
        sections.push({ file: f, md });
      }

      // Inline vendor JS/CSS for 100% offline first-open rendering
      const [katexCss, katexJs, autoRenderJs, markedJs] = await Promise.all([
        fs.readFile(path.join(VENDOR_DIR, 'katex.min.css'), 'utf-8'),
        fs.readFile(path.join(VENDOR_DIR, 'katex.min.js'), 'utf-8'),
        fs.readFile(path.join(VENDOR_DIR, 'auto-render.min.js'), 'utf-8'),
        fs.readFile(path.join(VENDOR_DIR, 'marked.min.js'), 'utf-8'),
      ]);

      const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${folder} — TGT Math Offline Notes</title>
  <style>${katexCss}</style>
  <style>
    :root { --bg: #0b1120; --card: #111827; --border: #1f2937; --text: #e5e7eb; --accent: #38bdf8; }
    * { box-sizing: border-box; }
    body { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); max-width: 900px; margin: 0 auto; padding: 18px; line-height: 1.65; }
    h1, h2, h3 { color: var(--accent); margin-top: 1.4em; }
    .table-wrap { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; margin: 14px 0; font-size: 0.95rem; }
    th, td { border: 1px solid #334155; padding: 9px 11px; text-align: left; }
    th { background: #1e293b; color: #7dd3fc; }
    details { background: #1e293b; border: 1px solid #334155; border-radius: 10px; padding: 10px 14px; margin: 12px 0; }
    summary { cursor: pointer; font-weight: 600; color: #6ee7b7; }
    .diagram-box { margin: 16px 0; text-align: center; }
    .diagram-box svg, .diagram-box img { max-width: 100%; height: auto; border-radius: 8px; }
    section { border-bottom: 1px solid var(--border); padding-bottom: 24px; margin-bottom: 28px; }
    code { background: #1e293b; padding: 2px 6px; border-radius: 4px; color: #fbbf24; font-size: 0.9em; }
    .trick-card { background: #111827; border: 1px solid #334155; border-radius: 12px; padding: 14px 16px; margin: 14px 0; }
    .trick-row { border-radius: 8px; padding: 10px 12px; margin-top: 8px; }
    .trick-rule { background: rgba(56, 189, 248, 0.14); border-left: 3px solid #38bdf8; }
    .trick-example { background: #1e293b; border-left: 3px solid #34d399; }
    .trick-trap { background: rgba(248, 113, 113, 0.12); border-left: 3px solid #f87171; }
    .trick-label { display: inline-block; font-size: 0.7rem; font-weight: 700; text-transform: uppercase; padding: 2px 7px; border-radius: 5px; margin-right: 8px; background: #38bdf8; color: #082f49; }
    .trick-example .trick-label { background: #34d399; color: #064e3b; }
    .trick-trap .trick-label { background: #f87171; color: #450a0a; }
    @media (max-width: 640px) { body { padding: 12px; font-size: 0.95rem; } }
  </style>
</head>
<body>
  <div id="app"></div>
  <script>${markedJs}</script>
  <script>${katexJs}</script>
  <script>${autoRenderJs}</script>
  <script>
    const sections = ${JSON.stringify(sections)};
    const app = document.getElementById('app');
    function parseSafeMd(raw) {
      const blocks = [];
      const stash = (m) => { blocks.push(m); return '%%MATH_' + (blocks.length - 1) + '%%'; };
      let s = raw.replace(/\$\$[\s\S]+?\$\$/g, stash).replace(/(?<!\\)\$(?!\s)([^\n$]+?)(?<!\s)\$/g, stash);
      let h = marked.parse(s);
      return h.replace(/%%MATH_(\d+)%%/g, (_, i) => blocks[Number(i)].replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'));
    }
    app.innerHTML = sections.map(s => '<section>' + parseSafeMd(s.md) + '</section>').join('');
    app.querySelectorAll('table').forEach(t => {
      const w = document.createElement('div');
      w.className = 'table-wrap';
      t.parentNode.insertBefore(w, t);
      w.appendChild(t);
    });
    renderMathInElement(app, { delimiters: [{left: '$$', right: '$$', display: true}, {left: '$', right: '$', display: false}] });
  </script>
</body>
</html>`;

      res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8',
        'Content-Disposition': `attachment; filename="${folder}.html"`,
      });
      res.end(html);
      return;
    }

    if (pathname.startsWith('/notebook-assets/')) {
      const rel = pathname.replace('/notebook-assets/', '');
      const target = safeResolve(NOTEBOOK_DIR, rel);
      const ext = path.extname(target).toLowerCase();
      const data = await fs.readFile(target);
      res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
      res.end(data);
      return;
    }

    const relPublic = pathname === '/' ? 'index.html' : pathname;
    const targetPublic = safeResolve(PUBLIC_DIR, relPublic);
    const ext = path.extname(targetPublic).toLowerCase();
    const content = await fs.readFile(targetPublic);
    res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
    res.end(content);
  } catch (err) {
    sendJson(res, 500, { error: err.message });
  }
});

buildIndex().then(() => {
  server.listen(PORT, '0.0.0.0', () => {
    console.log(`TGT Math Notebook App running at http://0.0.0.0:${PORT}`);
  });
});
