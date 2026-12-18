function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...extraHeaders,
    },
  });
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
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 48);
}

async function buildIndexFromD1(db) {
  const { results } = await db
    .prepare('SELECT path, chapter, title, is_flash, is_qbank, tags, headings, updated_at FROM notes ORDER BY path ASC')
    .all();

  const chapterMap = new Map();
  const rootFiles = [];
  let maxVersion = '';

  for (const row of results) {
    if (row.updated_at && row.updated_at > maxVersion) maxVersion = row.updated_at;
    if (!row.chapter) {
      rootFiles.push({ file: row.path, relPath: row.path, title: row.title, updatedAt: row.updated_at || '' });
      continue;
    }
    if (!chapterMap.has(row.chapter)) {
      chapterMap.set(row.chapter, {
        id: row.chapter.slice(0, 2),
        folder: row.chapter,
        title: formatChapterTitle(row.chapter),
        topics: [],
        assets: [],
        tags: new Set(),
      });
    }
    const ch = chapterMap.get(row.chapter);
    const file = row.path.split('/').slice(1).join('/');
    const tags = JSON.parse(row.tags || '[]');
    const headings = JSON.parse(row.headings || '[]');
    tags.forEach((t) => ch.tags.add(t));
    ch.topics.push({
      file,
      relPath: row.path,
      title: row.title,
      isFlashTable: Boolean(row.is_flash),
      isQuestionBank: Boolean(row.is_qbank),
      tags,
      headings,
      updatedAt: row.updated_at || '',
    });
  }

  const chapters = [...chapterMap.values()]
    .sort((a, b) => a.folder.localeCompare(b.folder))
    .map((c) => ({ ...c, tags: [...c.tags] }));

  return {
    version: maxVersion,
    generatedAt: new Date().toISOString(),
    rootFiles,
    chapters,
  };
}

async function upsertNote(db, relPath, content) {
  const chapter = relPath.includes('/') ? relPath.split('/')[0] : null;
  const file = relPath.includes('/') ? relPath.split('/').slice(1).join('/') : relPath;
  const titleMatch = content.match(/^#\s+(.+)$/m);
  const title = titleMatch ? titleMatch[1].trim() : file;
  const isFlash = file.startsWith('00-') ? 1 : 0;
  const isQbank = (file === '99-question-bank.md' || /question-bank|qbank|mock-test/i.test(file)) ? 1 : 0;
  const tags = JSON.stringify(extractTags(content));
  const headings = JSON.stringify(extractHeadings(content));
  const now = new Date().toISOString();

  await db
    .prepare(
      `INSERT INTO notes (path, chapter, title, is_flash, is_qbank, tags, headings, content, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(path) DO UPDATE SET
         chapter = excluded.chapter,
         title = excluded.title,
         is_flash = excluded.is_flash,
         is_qbank = excluded.is_qbank,
         tags = excluded.tags,
         headings = excluded.headings,
         content = excluded.content,
         updated_at = excluded.updated_at`
    )
    .bind(relPath, chapter, title, isFlash, isQbank, tags, headings, content, now)
    .run();
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pathname = url.pathname;
    const db = env.NOTEBOOK_DB;

    if (pathname === '/health') {
      return json({ ok: true, runtime: 'cloudflare-worker' });
    }

    if (pathname === '/api/version' && request.method === 'GET') {
      const row = await db.prepare('SELECT MAX(updated_at) AS v FROM notes').first();
      return json({ version: row?.v || '' }, 200, { 'Cache-Control': 'no-store' });
    }

    if (pathname === '/api/index' && request.method === 'GET') {
      const indexData = await buildIndexFromD1(db);
      return json(indexData, 200, { 'Cache-Control': 'no-store' });
    }

    if (pathname === '/api/file' && request.method === 'GET') {
      const relPath = url.searchParams.get('path') || '';
      const row = await db.prepare('SELECT content, updated_at FROM notes WHERE path = ?').bind(relPath).first();
      if (!row) return json({ error: 'File not found' }, 404);
      return json({ path: relPath, content: row.content, updatedAt: row.updated_at || '' });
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

function uint8ToBase64(bytes) {
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

async function mirrorExternalImages(db, env, relPath, content) {
  if (!relPath || !relPath.includes('/')) return { content, mirroredCount: 0 };
  const chapter = relPath.split('/')[0];
  const urls = new Set();
  for (const m of content.matchAll(/!\[[^\]]*\]\((https?:\/\/[^)\s]+)\)/gi)) urls.add(m[1]);
  for (const m of content.matchAll(/<img\b[^>]*\bsrc=["'](https?:\/\/[^"']+)["']/gi)) urls.add(m[1]);
  if (urls.size === 0) return { content, mirroredCount: 0 };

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
      const buf = new Uint8Array(await resp.arrayBuffer());
      if (buf.byteLength === 0 || buf.byteLength > 2 * 1024 * 1024) continue;

      const urlPath = new URL(rawUrl).pathname.split('/').pop() || 'image';
      const base = slugify(urlPath.replace(/\.[^.]+$/, '')) || 'mirrored';
      const safeFilename = `${Date.now()}-${mirroredCount + 1}-${base}${ext}`;
      const assetKey = `${chapter}/assets/${safeFilename}`;

      if (env.NOTEBOOK_ASSETS) {
        await env.NOTEBOOK_ASSETS.put(assetKey, buf, { httpMetadata: { contentType: ct } });
      } else {
        await db
          .prepare(
            `INSERT INTO assets (key, mime, data_base64, updated_at)
             VALUES (?, ?, ?, ?)
             ON CONFLICT(key) DO UPDATE SET mime = excluded.mime, data_base64 = excluded.data_base64, updated_at = excluded.updated_at`
          )
          .bind(assetKey, ct, uint8ToBase64(buf), new Date().toISOString())
          .run();
      }
      updated = updated.split(rawUrl).join(`./assets/${safeFilename}`);
      mirroredCount++;
    } catch {
      // Keep original URL on network/host failure
    }
  }
  return { content: updated, mirroredCount };
}

    if (pathname === '/api/file' && request.method === 'POST') {
      const body = await request.json();
      if (!body.path || typeof body.content !== 'string') {
        return json({ error: 'path and content required' }, 400);
      }
      if (body.expectedUpdatedAt && !body.forceOverwrite) {
        const cur = await db.prepare('SELECT content, updated_at FROM notes WHERE path = ?').bind(body.path).first();
        if (cur && cur.updated_at && cur.updated_at !== body.expectedUpdatedAt) {
          return json({
            error: 'File was modified on another device',
            conflict: true,
            serverContent: cur.content,
            serverUpdatedAt: cur.updated_at,
          }, 409);
        }
      }
      const { content: finalContent, mirroredCount } = await mirrorExternalImages(db, env, body.path, body.content);
      await upsertNote(db, body.path, finalContent);
      const savedRow = await db.prepare('SELECT updated_at FROM notes WHERE path = ?').bind(body.path).first();
      const indexData = await buildIndexFromD1(db);
      return json({
        ok: true,
        content: finalContent,
        updatedAt: savedRow?.updated_at || '',
        mirroredCount,
        index: indexData,
      });
    }

    if (pathname === '/api/file/rename' && request.method === 'POST') {
      const body = await request.json();
      const oldPath = String(body.oldPath || '').trim();
      const newTitle = String(body.newTitle || '').trim();
      const protectedFiles = new Set(['syllabus-index.md', 'revision-queue.md', '_template-topic.md']);
      if (!oldPath || !newTitle || !oldPath.includes('/') || protectedFiles.has(oldPath)) {
        return json({ error: 'Valid chapter file path and newTitle required' }, 400);
      }
      const row = await db.prepare('SELECT content FROM notes WHERE path = ?').bind(oldPath).first();
      if (!row) return json({ error: 'File not found' }, 404);
      const parts = oldPath.split('/');
      const chapterFolder = parts[0];
      const oldFile = parts.slice(1).join('/');
      const prefixMatch = oldFile.match(/^(\d{2,3})-/);
      const prefix = prefixMatch ? `${prefixMatch[1]}-` : '';
      const newSlug = slugify(newTitle) || 'topic';
      const newPath = `${chapterFolder}/${prefix}${newSlug}.md`;
      if (newPath !== oldPath) {
        const exists = await db.prepare('SELECT path FROM notes WHERE path = ?').bind(newPath).first();
        if (exists) return json({ error: 'A file with that name already exists' }, 409);
      }
      const h1Prefix = prefixMatch ? `${prefixMatch[1]} — ` : '';
      const updatedContent = /^#\s+.+$/m.test(row.content)
        ? row.content.replace(/^#\s+.+$/m, `# ${h1Prefix}${newTitle}`)
        : `# ${h1Prefix}${newTitle}\n\n${row.content}`;
      await upsertNote(db, newPath, updatedContent);
      if (newPath !== oldPath) {
        await db.prepare('DELETE FROM notes WHERE path = ?').bind(oldPath).run();
      }
      const indexData = await buildIndexFromD1(db);
      return json({ ok: true, relPath: newPath, content: updatedContent, index: indexData });
    }

    if (pathname === '/api/file' && request.method === 'DELETE') {
      const relPath = (url.searchParams.get('path') || '').trim();
      const protectedFiles = new Set(['syllabus-index.md', 'revision-queue.md', '_template-topic.md']);
      if (!relPath || !relPath.includes('/') || protectedFiles.has(relPath)) {
        return json({ error: 'Valid chapter file path required' }, 400);
      }
      await db.prepare('DELETE FROM notes WHERE path = ?').bind(relPath).run();
      const indexData = await buildIndexFromD1(db);
      return json({ ok: true, index: indexData });
    }

    if (pathname === '/api/upload' && request.method === 'POST') {
      const body = await request.json();
      const chapter = String(body.chapter || '').trim();
      const rawName = String(body.filename || 'image.png').trim();
      const dataUrl = String(body.dataUrl || '');
      const match = dataUrl.match(/^data:(image\/(?:png|jpeg|jpg|webp|svg\+xml));base64,(.+)$/i);
      if (!chapter || !match) {
        return json({ error: 'Valid chapter and image dataUrl required' }, 400);
      }
      const mime = match[1].toLowerCase();
      const extMap = { 'image/png': '.png', 'image/jpeg': '.jpg', 'image/jpg': '.jpg', 'image/webp': '.webp', 'image/svg+xml': '.svg' };
      const ext = extMap[mime] || '.png';
      const base = slugify(rawName.replace(/\.[^.]+$/, '')) || 'diagram';
      const safeFilename = `${Date.now()}-${base}${ext}`;
      const assetKey = `${chapter}/assets/${safeFilename}`;

      if (env.NOTEBOOK_ASSETS) {
        const bin = Uint8Array.from(atob(match[2]), (c) => c.charCodeAt(0));
        await env.NOTEBOOK_ASSETS.put(assetKey, bin, { httpMetadata: { contentType: mime } });
      } else {
        await db
          .prepare(
            `INSERT INTO assets (key, mime, data_base64, updated_at)
             VALUES (?, ?, ?, ?)
             ON CONFLICT(key) DO UPDATE SET mime = excluded.mime, data_base64 = excluded.data_base64, updated_at = excluded.updated_at`
          )
          .bind(assetKey, mime, match[2], new Date().toISOString())
          .run();
      }
      return json({ ok: true, filename: safeFilename, url: `/notebook-assets/${assetKey}` });
    }

    if (pathname.startsWith('/notebook-assets/')) {
      const assetKey = decodeURIComponent(pathname.replace('/notebook-assets/', ''));
      if (env.NOTEBOOK_ASSETS) {
        const obj = await env.NOTEBOOK_ASSETS.get(assetKey);
        if (obj) {
          return new Response(obj.body, {
            headers: {
              'Content-Type': obj.httpMetadata?.contentType || 'application/octet-stream',
              'Cache-Control': 'public, max-age=31536000, immutable',
            },
          });
        }
      }
      const row = await db.prepare('SELECT mime, data_base64 FROM assets WHERE key = ?').bind(assetKey).first();
      if (!row) return new Response('Asset not found', { status: 404 });
      const bin = Uint8Array.from(atob(row.data_base64), (c) => c.charCodeAt(0));
      return new Response(bin, {
        headers: {
          'Content-Type': row.mime,
          'Cache-Control': 'public, max-age=31536000, immutable',
        },
      });
    }

    if (pathname === '/api/topic' && request.method === 'POST') {
      const body = await request.json();
      const chapter = String(body.chapter || '').trim();
      const title = String(body.title || '').trim();
      if (!chapter || !title) return json({ error: 'chapter and title required' }, 400);
      const type = String(body.type || 'topic').toLowerCase();
      const { results } = await db
        .prepare('SELECT path FROM notes WHERE chapter = ?')
        .bind(chapter)
        .all();
      let relPath = '';
      let content = '';
      if (type === 'qbank') {
        const usedNums = new Set(
          results
            .map((r) => parseInt((r.path.split('/').pop() || '').slice(0, 2), 10))
            .filter((n) => !Number.isNaN(n) && n >= 90 && n < 99)
        );
        let num = 90;
        while (usedNums.has(num) && num < 99) num++;
        const prefix = String(num).padStart(2, '0');
        relPath = `${chapter}/${prefix}-${slugify(title)}-qbank.md`;
        content = `Title: ${title}\nTopic: \nTime: 25\n\nQ1\nTopic: \nSubtopic: \nQuestion: Sample parameterized question: find {a: 2 to 9} + {b: 10 to 20 step 2}.\nA: {a + b}\nB: {a + b + 2}\nC: {a + b - 2}\nD: {a * b}\nCorrect: A\nExplanation: Direct sum is {a} + {b} = {a + b}.\n`;
      } else {
        const maxNum = results.reduce((m, r) => {
          const f = r.path.split('/').pop() || '';
          const n = parseInt(f.slice(0, 2), 10);
          return !Number.isNaN(n) && n < 90 ? Math.max(m, n) : m;
        }, 0);
        const prefix = String(maxNum + 1).padStart(2, '0');
        relPath = `${chapter}/${prefix}-${slugify(title)}.md`;
        content = `# ${prefix} — ${title}\n\n> **Chapter:** ${chapter}\n> **Tags:** \`#high-yield\` \`#revise\`\n\n---\n\n## Quick-Recall Table (See X → Do Y)\n\n| Question Trigger (If you see...) | Instant Move (10-sec Formula / Trick) | Tag |\n|---|---|---|\n| *(Add triggers as you study)* | — | — |\n\n---\n\n## Tricks & Shortcuts\n\n### Trick 1: Shortcut Name \`#10sec\`\n- **Rule:** State the 10-second rule or formula here.\n- **Example:** Quick solved example in 1–2 lines.\n`;
      }
      await upsertNote(db, relPath, content);
      const indexData = await buildIndexFromD1(db);
      return json({ ok: true, relPath, index: indexData });
    }

    if (pathname === '/api/chapter' && request.method === 'POST') {
      const body = await request.json();
      const title = String(body.title || '').trim();
      if (!title) return json({ error: 'Chapter title is required' }, 400);
      const { results } = await db.prepare('SELECT DISTINCT chapter FROM notes WHERE chapter IS NOT NULL').all();
      const maxCh = results.reduce((m, r) => Math.max(m, parseInt(r.chapter.slice(0, 2), 10) || 0), 0);
      const nextNum = String(maxCh + 1).padStart(2, '0');
      const folder = `${nextNum}-${slugify(title)}`;
      const relPath = `${folder}/01-${slugify(title)}.md`;
      const content = `# 01 — ${title}\n\n> **Chapter:** ${folder}\n> **Tags:** \`#high-yield\` \`#revise\`\n\n---\n\n## Quick-Recall Table (See X → Do Y)\n\n| Question Trigger (If you see...) | Instant Move (10-sec Formula / Trick) | Tag |\n|---|---|---|\n| *(Add triggers as you study)* | — | — |\n\n---\n\n## Tricks & Shortcuts\n\n### Trick 1: Shortcut Name \`#10sec\`\n- **Rule:** State the 10-second rule or formula here.\n- **Example:** Quick solved example in 1–2 lines.\n`;
      await upsertNote(db, relPath, content);
      const indexData = await buildIndexFromD1(db);
      return json({ ok: true, folder, relPath, index: indexData });
    }

    if (pathname === '/api/tricks' && request.method === 'GET') {
      const chapter = url.searchParams.get('chapter') || '';
      const { results } = await db
        .prepare('SELECT path, title, is_flash, content FROM notes WHERE chapter = ? ORDER BY path ASC')
        .bind(chapter)
        .all();
      const sections = [];
      let totalTricks = 0;
      for (const row of results) {
        if (row.is_flash) continue;
        const lines = row.content.split(/\r?\n/);
        let inTricksSection = false;
        let currentBlock = [];
        for (const line of lines) {
          if (/^##\s+Tricks\s*&\s*Shortcuts/i.test(line)) {
            inTricksSection = true;
            continue;
          }
          if (inTricksSection && /^##\s+/.test(line)) {
            if (currentBlock.length) { sections.push(currentBlock.join('\n')); currentBlock = []; }
            inTricksSection = false;
            continue;
          }
          if (inTricksSection || /^###\s+Trick\s+\d/i.test(line)) {
            if (/^###\s+/.test(line)) {
              if (currentBlock.length) sections.push(currentBlock.join('\n'));
              currentBlock = [line, `> *Source: ${row.title}*`];
              totalTricks++;
            } else if (currentBlock.length) {
              currentBlock.push(line);
            }
          }
        }
        if (currentBlock.length) sections.push(currentBlock.join('\n'));
      }
      const chTitle = formatChapterTitle(chapter);
      const compiled = [
        `# ${chTitle} — All Tricks & Shortcuts`,
        ``,
        `> **Auto-Aggregated Chapter Tricks** (${totalTricks} tricks compiled across all topics in \`${chapter}\`)`,
        ``,
        `---`,
        ``,
        sections.length ? sections.join('\n\n---\n\n') : '*No tricks added to this chapter yet.*',
      ].join('\n');
      return json({ chapter, totalTricks, content: compiled });
    }

    if (pathname === '/api/pattern' && request.method === 'POST') {
      const body = await request.json();
      const { topicPath, subtopic, patternTitle, cue, question, trick, trap, tags } = body;
      if (!topicPath || !patternTitle || !trick) {
        return json({ error: 'topicPath, patternTitle, and trick are required' }, 400);
      }
      const row = await db.prepare('SELECT content FROM notes WHERE path = ?').bind(topicPath).first();
      if (!row) return json({ error: 'Topic not found' }, 404);
      let content = row.content;
      const tagStr = (tags || '#10sec').trim();
      const blockLines = [
        '',
        `### ${patternTitle.trim()} ${tagStr.split(/\s+/).map((t) => `\`${t}\``).join(' ')}`,
        `- **How to spot it:** ${cue || 'Direct pattern trigger'}`,
        ...(question ? [`- **Example:** ${question}`] : []),
        '',
        '<details>',
        '<summary><strong>10-sec Trick / Solution (Click to reveal)</strong></summary>',
        '',
        `- **Fastest Method:** ${trick}`,
        ...(trap ? [`- **Trap Alert:** ${trap}`] : []),
        '',
        '</details>',
        '',
      ];
      const block = blockLines.join('\n');
      if (subtopic && content.includes(subtopic)) {
        const idx = content.indexOf(subtopic);
        const nextHeading = content.indexOf('\n## ', idx + subtopic.length);
        content = nextHeading === -1 ? content.trimEnd() + '\n' + block : content.slice(0, nextHeading) + '\n' + block + content.slice(nextHeading);
      } else {
        content = content.trimEnd() + '\n' + block;
      }
      await upsertNote(db, topicPath, content);
      const indexData = await buildIndexFromD1(db);
      return json({ ok: true, path: topicPath, index: indexData });
    }

    return env.ASSETS.fetch(request);
  },
};
