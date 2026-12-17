const CHAPTER_CLUSTERS = [
  { label: 'Algebra & Discrete Math', ids: ['01', '02', '03', '04', '05', '06', '07', '19', '20', '21', '23'] },
  { label: 'Geometry, Trig & Vectors', ids: ['08', '09', '10', '11', '18'] },
  { label: 'Calculus & Differential Eqs', ids: ['12', '13', '14', '15', '16', '17'] },
  { label: 'Applied, Stats & Mechanics', ids: ['22', '24', '25', '26', '27', '28'] },
];

const state = {
  index: null,
  currentPath: null,
  currentChapter: null,
  currentContent: '',
  activeTag: 'all',
  search: '',
  flashMode: false,
  expandedChapters: new Set(['01-sets-and-relations']),
};

const el = {
  sidebar: document.getElementById('sidebar'),
  backdrop: document.getElementById('backdrop'),
  openSidebarBtn: document.getElementById('openSidebarBtn'),
  closeSidebarBtn: document.getElementById('closeSidebarBtn'),
  searchInput: document.getElementById('searchInput'),
  tagFilters: document.getElementById('tagFilters'),
  chapterList: document.getElementById('chapterList'),
  breadcrumb: document.getElementById('breadcrumb'),
  contentArea: document.getElementById('contentArea'),
  readerView: document.getElementById('readerView'),
  editorView: document.getElementById('editorView'),
  editorSplit: document.getElementById('editorSplit'),
  editorFileLabel: document.getElementById('editorFileLabel'),
  tabWriteBtn: document.getElementById('tabWriteBtn'),
  tabPreviewBtn: document.getElementById('tabPreviewBtn'),
  editorTextarea: document.getElementById('editorTextarea'),
  editorPreview: document.getElementById('editorPreview'),
  editBtn: document.getElementById('editBtn'),
  printBtn: document.getElementById('printBtn'),
  saveEditBtn: document.getElementById('saveEditBtn'),
  cancelEditBtn: document.getElementById('cancelEditBtn'),
  exportBtn: document.getElementById('exportBtn'),
  moreMenuBtn: document.getElementById('moreMenuBtn'),
  moreMenu: document.getElementById('moreMenu'),
  mobileFlashBtn: document.getElementById('mobileFlashBtn'),
  mobileEditBtn: document.getElementById('mobileEditBtn'),
  mobilePrintBtn: document.getElementById('mobilePrintBtn'),
  mobileExportBtn: document.getElementById('mobileExportBtn'),
  flashModeBtn: document.getElementById('flashModeBtn'),
  themeToggleBtn: document.getElementById('themeToggleBtn'),
  addPatternBtn: document.getElementById('addPatternBtn'),
  newChapterBtn: document.getElementById('newChapterBtn'),
  patternModal: document.getElementById('patternModal'),
  closeModalBtn: document.getElementById('closeModalBtn'),
  cancelModalBtn: document.getElementById('cancelModalBtn'),
  patternForm: document.getElementById('patternForm'),
  modalChapter: document.getElementById('modalChapter'),
  modalTopic: document.getElementById('modalTopic'),
  toast: document.getElementById('toast'),
};

function showToast(msg) {
  el.toast.textContent = msg;
  el.toast.classList.remove('hidden');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.toast.classList.add('hidden'), 2600);
}

function toggleSidebar(open) {
  if (window.innerWidth > 767) {
    const shell = document.querySelector('.app-shell');
    const collapsed = typeof open === 'boolean' ? !open : !shell.classList.contains('sidebar-collapsed');
    shell.classList.toggle('sidebar-collapsed', collapsed);
    return;
  }
  el.sidebar.classList.toggle('open', open);
  el.backdrop.classList.toggle('hidden', !open);
}

function updateMobileNavState() {
  if (el.mobileEditBtn) el.mobileEditBtn.disabled = el.editBtn.disabled;
  if (el.mobileExportBtn) el.mobileExportBtn.disabled = el.exportBtn.disabled;
}

function renderMarkdownInto(container, rawMd, chapterFolder) {
  let md = rawMd.replace(/^\uFEFF/, '');
  if (state.flashMode) {
    // Visual Flash Mode: keep Title, Quick-Recall Table, Diagrams, Cue lines, and collapsible answers
    const lines = rawMd.split(/\r?\n/);
    const kept = [];
    let inTable = false;
    let inDetails = false;
    for (const line of lines) {
      if (line.startsWith('# ') || line.startsWith('## Quick-Recall')) {
        kept.push(line);
        inTable = line.startsWith('## Quick-Recall');
      } else if (inTable && (line.startsWith('|') || line.trim() === '')) {
        kept.push(line);
        if (line.trim() === '' && kept.some((l) => l.startsWith('|'))) inTable = false;
      } else if (line.startsWith('![')) {
        kept.push('', line, '');
      } else if (line.startsWith('### ')) {
        inTable = false;
        kept.push('', line);
      } else if (line.includes('**How to spot it:**') || line.includes('**Rule:**')) {
        kept.push(line);
      } else if (line.trim().startsWith('<details>')) {
        inDetails = true;
        kept.push('', line);
      } else if (inDetails) {
        kept.push(line);
        if (line.trim().startsWith('</details>')) {
          inDetails = false;
          kept.push('');
        }
      }
    }
    md = kept.join('\n') || rawMd;
  }

  // Rewrite relative ./assets/ paths to /notebook-assets/<chapter>/assets/
  if (chapterFolder) {
    md = md.replace(/\]\(\.\/assets\//g, `](/notebook-assets/${chapterFolder}/assets/`);
  }

  // Protect $$...$$ and $...$ math spans from Marked (prevents _, \{, and | inside tables from breaking)
  const mathBlocks = [];
  const stashMath = (match) => {
    const idx = mathBlocks.length;
    mathBlocks.push(match);
    return `%%MATH_BLOCK_${idx}%%`;
  };
  md = md.replace(/\$\$[\s\S]+?\$\$/g, stashMath);
  md = md.replace(/(?<!\\)\$(?!\s)([^\n$]+?)(?<!\s)\$/g, stashMath);

  const banner = state.flashMode
    ? `<div class="flash-banner"><span><strong>⚡ Flash Revision Mode</strong> — Quick-Recall tables, diagrams &amp; cues only.</span></div>`
    : state.currentPath === '_template-topic.md'
    ? `<div class="flash-banner"><span><strong>📋 Sample Topic Format</strong> — Copy this template to generate easy, structured notes in the exact notebook style.</span><button id="copySampleBtn" class="btn btn-primary">Copy Format</button></div>`
    : '';
  let parsedHtml = window.marked.parse(md);
  parsedHtml = parsedHtml.replace(/%%MATH_BLOCK_(\d+)%%/g, (_, i) =>
    mathBlocks[Number(i)].replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  );
  container.innerHTML = banner + parsedHtml;
  const copyBtn = container.querySelector('#copySampleBtn');
  if (copyBtn) {
    copyBtn.onclick = async () => {
      await navigator.clipboard.writeText(state.currentContent);
      showToast('Sample format copied!');
    };
  }

  // Wrap tables for mobile horizontal scroll
  container.querySelectorAll('table').forEach((table) => {
    const wrap = document.createElement('div');
    wrap.className = 'table-wrap';
    table.parentNode.insertBefore(wrap, table);
    wrap.appendChild(table);
  });

  // Style inline #tags inside code blocks
  container.querySelectorAll('code').forEach((code) => {
    const txt = code.textContent.trim();
    if (txt.startsWith('#')) {
      const cls =
        txt === '#10sec' ? 'badge-10sec' :
        txt === '#trap' ? 'badge-trap' :
        txt === '#high-yield' ? 'badge-high-yield' :
        txt === '#revise' ? 'badge-revise' : '';
      if (cls) {
        const span = document.createElement('span');
        span.className = `badge-tag ${cls}`;
        span.textContent = txt;
        code.replaceWith(span);
      }
    }
  });

  // Enhance ### Trick ... blocks into structured Trick Cards
  container.querySelectorAll('h3').forEach((h3) => {
    if (!/^Trick\b/i.test(h3.textContent.trim())) return;
    const next = h3.nextElementSibling;
    if (!next || next.tagName !== 'UL') return;

    const card = document.createElement('div');
    card.className = 'trick-card';
    h3.classList.add('trick-card-title');
    h3.parentNode.insertBefore(card, h3);
    card.appendChild(h3);

    [...next.children].forEach((li) => {
      const row = document.createElement('div');
      const rawHtml = li.innerHTML;
      const text = li.textContent.trim();
      if (/^Rule:/i.test(text)) {
        row.className = 'trick-row trick-rule';
        row.innerHTML = `<span class="trick-label">Rule</span>${rawHtml.replace(/^\s*<strong>Rule:<\/strong>\s*/i, '')}`;
      } else if (/^Example:/i.test(text)) {
        row.className = 'trick-row trick-example';
        row.innerHTML = `<span class="trick-label">Example</span>${rawHtml.replace(/^\s*<strong>Example:<\/strong>\s*/i, '')}`;
      } else if (/^(Watch Out|Trap)/i.test(text)) {
        row.className = 'trick-row trick-trap';
        row.innerHTML = `<span class="trick-label">Watch Out</span>${rawHtml.replace(/^\s*<strong>[^<]+:<\/strong>\s*/i, '')}`;
      } else {
        row.className = 'trick-row trick-example';
        row.innerHTML = rawHtml;
      }
      card.appendChild(row);
    });
    next.remove();
  });

  if (window.renderMathInElement) {
    window.renderMathInElement(container, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false },
      ],
      throwOnError: false,
    });
  }

  // Inline SVG diagrams inside theme-adaptive .diagram-frame
  container.querySelectorAll('img').forEach(async (img) => {
    const src = img.getAttribute('src') || '';
    if (!src.toLowerCase().endsWith('.svg')) return;
    try {
      const resp = await fetch(src);
      if (!resp.ok) return;
      const svgText = await resp.text();
      const doc = new DOMParser().parseFromString(svgText, 'image/svg+xml');
      const svgEl = doc.querySelector('svg');
      if (!svgEl) return;
      svgEl.setAttribute('aria-label', img.getAttribute('alt') || 'Diagram');
      svgEl.style.maxWidth = '100%';
      svgEl.style.height = 'auto';
      const frame = document.createElement('div');
      frame.className = 'diagram-frame';
      frame.appendChild(document.importNode(svgEl, true));
      img.replaceWith(frame);
    } catch {
      // Fallback to <img> if fetch fails
    }
  });
}

function renderSidebar() {
  if (!state.index) return;
  const q = state.search.toLowerCase().trim();
  el.chapterList.innerHTML = '';

  const mappedIds = new Set(CHAPTER_CLUSTERS.flatMap((c) => c.ids));
  const extraChapters = state.index.chapters.filter((ch) => !mappedIds.has(ch.id));
  const clustersToRender = extraChapters.length
    ? [...CHAPTER_CLUSTERS, { label: 'Custom / Extra Chapters', ids: extraChapters.map((c) => c.id) }]
    : CHAPTER_CLUSTERS;

  for (const cluster of clustersToRender) {
    const clusterChapters = state.index.chapters.filter((ch) => {
      if (!cluster.ids.includes(ch.id)) return false;
      const matchesTag = state.activeTag === 'all' || ch.tags.includes(state.activeTag);
      const matchesSearch =
        !q ||
        ch.title.toLowerCase().includes(q) ||
        ch.folder.toLowerCase().includes(q) ||
        ch.topics.some((t) => t.title.toLowerCase().includes(q));
      return matchesTag && matchesSearch;
    });

    if (clusterChapters.length === 0) continue;

    const clusterHeader = document.createElement('div');
    clusterHeader.className = 'cluster-header';
    clusterHeader.textContent = cluster.label;
    el.chapterList.appendChild(clusterHeader);

    for (const ch of clusterChapters) {
      const group = document.createElement('div');
      group.className = 'chapter-group';

      const btn = document.createElement('button');
      btn.className = `chapter-btn ${state.currentChapter === ch.folder ? 'active' : ''}`;
      btn.innerHTML = `<span><span class="chapter-num">${ch.id}</span>${ch.title}</span><span>${state.expandedChapters.has(ch.folder) ? '▾' : '▸'}</span>`;
      btn.onclick = () => {
        if (state.expandedChapters.has(ch.folder)) state.expandedChapters.delete(ch.folder);
        else state.expandedChapters.add(ch.folder);
        renderSidebar();
      };
      group.appendChild(btn);

      if (state.expandedChapters.has(ch.folder) || q) {
        const list = document.createElement('div');
        list.className = 'topic-list';

        const miniBar = document.createElement('div');
        miniBar.className = 'chapter-mini-bar';

        const indexKey = `__index__/${ch.folder}`;
        const indexBtn = document.createElement('button');
        indexBtn.className = `mini-pill ${state.currentPath === indexKey ? 'active' : ''}`;
        indexBtn.textContent = 'Index';
        indexBtn.title = 'Chapter Index';
        indexBtn.onclick = () => {
          loadChapterIndex(ch.folder);
          if (window.innerWidth <= 767) toggleSidebar(false);
        };
        miniBar.appendChild(indexBtn);

        const flashTopic = ch.topics.find((t) => t.isFlashTable);
        if (flashTopic) {
          const flashBtn = document.createElement('button');
          flashBtn.className = `mini-pill ${state.currentPath === flashTopic.relPath ? 'active' : ''}`;
          flashBtn.textContent = 'Compact';
          flashBtn.title = 'Compact Revision Sheet';
          flashBtn.onclick = () => {
            loadFile(flashTopic.relPath, ch.folder);
            if (window.innerWidth <= 767) toggleSidebar(false);
          };
          miniBar.appendChild(flashBtn);
        }

        const tricksKey = `__tricks__/${ch.folder}`;
        const tricksBtn = document.createElement('button');
        tricksBtn.className = `mini-pill ${state.currentPath === tricksKey ? 'active' : ''}`;
        tricksBtn.textContent = 'Tricks';
        tricksBtn.title = 'All Chapter Tricks';
        tricksBtn.onclick = () => {
          loadChapterTricks(ch.folder);
          if (window.innerWidth <= 767) toggleSidebar(false);
        };
        miniBar.appendChild(tricksBtn);

        const qbTopic = ch.topics.find((t) => t.isQuestionBank);
        if (qbTopic) {
          const qbBtn = document.createElement('button');
          qbBtn.className = `mini-pill ${state.currentPath === qbTopic.relPath ? 'active' : ''}`;
          qbBtn.textContent = 'Q-Bank';
          qbBtn.title = 'Mock Question Bank';
          qbBtn.onclick = () => {
            loadFile(qbTopic.relPath, ch.folder);
            if (window.innerWidth <= 767) toggleSidebar(false);
          };
          miniBar.appendChild(qbBtn);
        }

        list.appendChild(miniBar);

        for (const topic of ch.topics) {
          if (topic.isQuestionBank || topic.isFlashTable) continue;
          const tBtn = document.createElement('button');
          tBtn.className = `topic-btn ${state.currentPath === topic.relPath ? 'active' : ''}`;
          tBtn.textContent = topic.title;
          tBtn.onclick = () => {
            loadFile(topic.relPath, ch.folder);
            if (window.innerWidth <= 767) toggleSidebar(false);
          };
          list.appendChild(tBtn);
        }

        const addTopicBtn = document.createElement('button');
        addTopicBtn.className = 'add-topic-inline';
        addTopicBtn.textContent = '+ New Topic';
        addTopicBtn.onclick = async () => {
          const title = prompt(`New topic title for ${ch.title}:`);
          if (!title || !title.trim()) return;
          const res = await fetch('/api/topic', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ chapterFolder: ch.folder, title: title.trim() }),
          });
          const data = await res.json();
          if (data.ok) {
            state.index = data.index;
            state.expandedChapters.add(ch.folder);
            renderSidebar();
            populateModalSelectors();
            loadFile(data.relPath, ch.folder);
            showToast('Topic created');
          }
        };
        list.appendChild(addTopicBtn);
        group.appendChild(list);
      }

      el.chapterList.appendChild(group);
    }
  }
}

async function loadFile(relPath, chapterFolder = null, scrollHeading = null) {
  const res = await fetch(`/api/file?path=${encodeURIComponent(relPath)}`);
  const data = await res.json();
  if (data.error) {
    showToast(data.error);
    return;
  }

  state.currentPath = relPath;
  state.currentChapter = chapterFolder || (relPath.includes('/') ? relPath.split('/')[0] : null);
  state.currentContent = data.content;

  el.breadcrumb.textContent = relPath;
  el.editBtn.disabled = false;
  el.exportBtn.disabled = !state.currentChapter;

  document.body.classList.remove('is-editing');
  el.contentArea.classList.remove('editing-mode');
  el.editorView.classList.add('hidden');
  el.readerView.classList.remove('hidden');

  renderMarkdownInto(el.readerView, state.currentContent, state.currentChapter);
  renderSidebar();

  if (scrollHeading) {
    const cleanTarget = scrollHeading.replace(/`[^`]+`/g, '').trim().toLowerCase();
    const targetEl = [...el.readerView.querySelectorAll('h2, h3')].find((h) =>
      h.textContent.toLowerCase().includes(cleanTarget)
    );
    if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  updateMobileNavState();
}

function loadChapterIndex(chapterFolder) {
  const ch = state.index?.chapters.find((c) => c.folder === chapterFolder);
  if (!ch) return;

  state.currentPath = `__index__/${chapterFolder}`;
  state.currentChapter = chapterFolder;
  state.currentContent = '';

  el.breadcrumb.textContent = `${chapterFolder} / Chapter Index`;
  el.editBtn.disabled = true;
  el.exportBtn.disabled = false;
  document.body.classList.remove('is-editing');
  el.contentArea.classList.remove('editing-mode');
  el.editorView.classList.add('hidden');
  el.readerView.classList.remove('hidden');

  const nonFlash = ch.topics.filter((t) => !t.isFlashTable);
  const html = [
    `<h1>${ch.id} — ${ch.title} (Chapter Index)</h1>`,
    `<blockquote>Click any topic or subtopic below to jump straight to it.</blockquote>`,
  ];

  if (nonFlash.length === 0) {
    html.push(`<p>No topic files in this chapter yet. Use <strong>+ New Topic</strong> in the sidebar to add one.</p>`);
  } else {
    html.push(`<div class="chapter-index-list">`);
    for (const topic of nonFlash) {
      html.push(`<div class="index-topic-card">`);
      html.push(`<button class="index-topic-link" data-rel="${topic.relPath}">${topic.title}</button>`);
      const subs = topic.headings.filter((h) => h.text !== 'Quick-Recall Table (See X → Do Y)');
      const coreSubs = subs.filter((h) => !/^Trick/i.test(h.text));
      const trickSubs = subs.filter((h) => /^Trick\s+\d/i.test(h.text));

      if (coreSubs.length > 0) {
        html.push(`<div class="index-section-label">Subtopics &amp; Patterns</div>`);
        html.push(`<ul class="index-sublist">`);
        for (const h of coreSubs) {
          const cls = h.level === 2 ? 'index-h2' : 'index-h3';
          html.push(`<li class="${cls}"><button class="index-sub-link" data-rel="${topic.relPath}" data-heading="${h.text.replace(/"/g, '&quot;')}">${h.text}</button></li>`);
        }
        html.push(`</ul>`);
      }

      if (trickSubs.length > 0) {
        html.push(`<div class="index-section-label">Tricks &amp; Shortcuts</div>`);
        html.push(`<ul class="index-sublist">`);
        for (const h of trickSubs) {
          html.push(`<li class="index-h3"><button class="index-sub-link" data-rel="${topic.relPath}" data-heading="${h.text.replace(/"/g, '&quot;')}">${h.text}</button></li>`);
        }
        html.push(`</ul>`);
      }
      html.push(`</div>`);
    }
    html.push(`</div>`);
  }

  el.readerView.innerHTML = html.join('');
  el.readerView.querySelectorAll('.index-sub-link').forEach((btn) => {
    btn.innerHTML = btn.textContent.replace(/`(#[^`]+)`/g, '<span class="badge-tag">$1</span>');
  });
  if (window.renderMathInElement) {
    window.renderMathInElement(el.readerView, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false },
      ],
      throwOnError: false,
    });
  }
  el.readerView.querySelectorAll('.index-topic-link').forEach((btn) => {
    btn.onclick = () => loadFile(btn.dataset.rel, chapterFolder);
  });
  el.readerView.querySelectorAll('.index-sub-link').forEach((btn) => {
    btn.onclick = () => loadFile(btn.dataset.rel, chapterFolder, btn.dataset.heading);
  });

  renderSidebar();
}

async function loadChapterTricks(chapterFolder) {
  const res = await fetch(`/api/chapter-tricks?chapter=${encodeURIComponent(chapterFolder)}`);
  const data = await res.json();
  if (data.error) {
    showToast(data.error);
    return;
  }

  state.currentPath = `__tricks__/${chapterFolder}`;
  state.currentChapter = chapterFolder;
  state.currentContent = data.content;

  el.breadcrumb.textContent = `${chapterFolder} / All Chapter Tricks (${data.totalTricks})`;
  el.editBtn.disabled = true;
  el.exportBtn.disabled = false;

  el.editorView.classList.add('hidden');
  el.readerView.classList.remove('hidden');

  renderMarkdownInto(el.readerView, state.currentContent, state.currentChapter);
  renderSidebar();
  updateMobileNavState();
}

function populateModalSelectors() {
  if (!state.index) return;
  el.modalChapter.innerHTML = '';
  for (const ch of state.index.chapters) {
    const opt = document.createElement('option');
    opt.value = ch.folder;
    opt.textContent = `${ch.id} — ${ch.title}`;
    el.modalChapter.appendChild(opt);
  }
  if (state.currentChapter) el.modalChapter.value = state.currentChapter;
  updateModalTopics();
}

function updateModalTopics() {
  const folder = el.modalChapter.value;
  const ch = state.index?.chapters.find((c) => c.folder === folder);
  el.modalTopic.innerHTML = '';
  if (!ch) return;
  const nonFlash = ch.topics.filter((t) => !t.isFlashTable);
  const list = nonFlash.length ? nonFlash : ch.topics;
  for (const t of list) {
    const opt = document.createElement('option');
    opt.value = t.relPath;
    opt.textContent = t.isQuestionBank ? '📝 Question Bank (99-question-bank.md)' : t.title;
    el.modalTopic.appendChild(opt);
  }
  if (state.currentPath && list.some((t) => t.relPath === state.currentPath)) {
    el.modalTopic.value = state.currentPath;
  }
}

// Event wiring
el.openSidebarBtn.onclick = () => toggleSidebar();
el.closeSidebarBtn.onclick = () => toggleSidebar(false);
el.backdrop.onclick = () => toggleSidebar(false);

el.searchInput.oninput = (e) => {
  state.search = e.target.value;
  renderSidebar();
};

el.tagFilters.onclick = (e) => {
  const btn = e.target.closest('.tag-pill');
  if (!btn) return;
  el.tagFilters.querySelectorAll('.tag-pill').forEach((p) => p.classList.remove('active'));
  btn.classList.add('active');
  state.activeTag = btn.dataset.tag;
  renderSidebar();
};

document.querySelectorAll('.doc-link[data-path]').forEach((btn) => {
  btn.onclick = () => {
    loadFile(btn.dataset.path, null);
    if (window.innerWidth <= 767) toggleSidebar(false);
  };
});

el.newChapterBtn.onclick = async () => {
  const title = prompt('New chapter title (e.g., Probability Distributions):');
  if (!title || !title.trim()) return;
  const res = await fetch('/api/chapter', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: title.trim() }),
  });
  const data = await res.json();
  if (data.ok) {
    state.index = data.index;
    state.expandedChapters.add(data.folder);
    renderSidebar();
    populateModalSelectors();
    await loadFile(data.relPath, data.folder);
    if (window.innerWidth <= 767) toggleSidebar(false);
    showToast(`Created ${data.folder}`);
  } else {
    showToast(data.error || 'Failed to create chapter');
  }
};

const SUN_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
const MOON_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('tgt-theme', theme);
  el.themeToggleBtn.innerHTML = theme === 'light' ? MOON_SVG : SUN_SVG;
  el.themeToggleBtn.title = theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode';
}

el.themeToggleBtn.onclick = () => {
  const current = document.documentElement.getAttribute('data-theme') || 'dark';
  applyTheme(current === 'light' ? 'dark' : 'light');
};

el.flashModeBtn.onclick = () => {
  state.flashMode = !state.flashMode;
  el.flashModeBtn.classList.toggle('active', state.flashMode);
  updateMobileNavState();
  if (state.currentPath) renderMarkdownInto(el.readerView, state.currentContent, state.currentChapter);
};

// Mobile More menu & Bottom Navigation wiring
if (el.moreMenuBtn) {
  el.moreMenuBtn.onclick = (e) => {
    e.stopPropagation();
    el.moreMenu.classList.toggle('hidden');
  };
  document.addEventListener('click', () => el.moreMenu.classList.add('hidden'));
  if (el.mobileFlashBtn) el.mobileFlashBtn.onclick = () => { el.moreMenu.classList.add('hidden'); el.flashModeBtn.click(); };
  el.mobileEditBtn.onclick = () => { el.moreMenu.classList.add('hidden'); openEditor(); };
  el.mobilePrintBtn.onclick = () => { el.moreMenu.classList.add('hidden'); el.printBtn.click(); };
  el.mobileExportBtn.onclick = () => { el.moreMenu.classList.add('hidden'); el.exportBtn.click(); };
}

function openEditor() {
  if (!state.currentPath || el.editBtn.disabled) return;
  el.editorTextarea.value = state.currentContent;
  if (el.editorFileLabel) el.editorFileLabel.textContent = state.currentPath || 'Editing';
  if (el.editorSplit) el.editorSplit.classList.remove('show-preview');
  if (el.tabWriteBtn && el.tabPreviewBtn) {
    el.tabWriteBtn.classList.add('active');
    el.tabPreviewBtn.classList.remove('active');
  }
  renderMarkdownInto(el.editorPreview, state.currentContent, state.currentChapter);
  document.body.classList.add('is-editing');
  el.contentArea.classList.add('editing-mode');
  el.readerView.classList.add('hidden');
  el.editorView.classList.remove('hidden');
}

el.editBtn.onclick = openEditor;

if (el.tabWriteBtn && el.tabPreviewBtn) {
  el.tabWriteBtn.onclick = () => {
    el.editorSplit.classList.remove('show-preview');
    el.tabWriteBtn.classList.add('active');
    el.tabPreviewBtn.classList.remove('active');
  };
  el.tabPreviewBtn.onclick = () => {
    renderMarkdownInto(el.editorPreview, el.editorTextarea.value, state.currentChapter);
    el.editorSplit.classList.add('show-preview');
    el.tabPreviewBtn.classList.add('active');
    el.tabWriteBtn.classList.remove('active');
  };
}

el.editorTextarea.oninput = () => {
  renderMarkdownInto(el.editorPreview, el.editorTextarea.value, state.currentChapter);
};

el.cancelEditBtn.onclick = () => {
  document.body.classList.remove('is-editing');
  el.contentArea.classList.remove('editing-mode');
  el.editorView.classList.add('hidden');
  el.readerView.classList.remove('hidden');
};

el.saveEditBtn.onclick = async () => {
  const content = el.editorTextarea.value;
  const res = await fetch('/api/file', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ path: state.currentPath, content }),
  });
  const data = await res.json();
  if (data.ok) {
    state.currentContent = content;
    state.index = data.index;
    document.body.classList.remove('is-editing');
    el.contentArea.classList.remove('editing-mode');
    el.editorView.classList.add('hidden');
    el.readerView.classList.remove('hidden');
    renderMarkdownInto(el.readerView, content, state.currentChapter);
    renderSidebar();
    showToast('Saved to Markdown file');
  }
};

el.printBtn.onclick = () => window.print();

el.exportBtn.onclick = () => {
  if (!state.currentChapter) return;
  window.location.href = `/api/export?chapter=${encodeURIComponent(state.currentChapter)}`;
};

if (el.addPatternBtn) {
  el.addPatternBtn.onclick = () => {
    populateModalSelectors();
    el.patternModal.classList.remove('hidden');
  };
}
el.closeModalBtn.onclick = () => el.patternModal.classList.add('hidden');
el.cancelModalBtn.onclick = () => el.patternModal.classList.add('hidden');
el.modalChapter.onchange = updateModalTopics;

el.patternForm.onsubmit = async (e) => {
  e.preventDefault();
  const payload = {
    topicPath: el.modalTopic.value,
    subtopic: document.getElementById('modalSubtopic').value,
    patternTitle: document.getElementById('modalPatternTitle').value,
    cue: document.getElementById('modalCue').value,
    question: document.getElementById('modalQuestion').value,
    trick: document.getElementById('modalTrick').value,
    trap: document.getElementById('modalTrap').value,
    tags: document.getElementById('modalTags').value,
  };

  const res = await fetch('/api/pattern', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (data.ok) {
    state.index = data.index;
    el.patternModal.classList.add('hidden');
    el.patternForm.reset();
    document.getElementById('modalTags').value = '#10sec #revise';
    await loadFile(data.path);
    showToast('Pattern saved (Zero-Rewrite)');
  } else {
    showToast(data.error || 'Failed to save pattern');
  }
};

async function init() {
  applyTheme(localStorage.getItem('tgt-theme') || 'light');
  const res = await fetch('/api/index');
  state.index = await res.json();
  renderSidebar();
  populateModalSelectors();
  await loadFile('01-sets-and-relations/01-sets-and-venn-diagrams.md', '01-sets-and-relations');
}

init();
