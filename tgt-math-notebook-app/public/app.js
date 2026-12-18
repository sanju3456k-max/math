const CHAPTER_CLUSTERS = [
  { label: 'Algebra & Discrete Math', ids: ['01', '02', '03', '04', '05', '06', '07', '19', '20', '21', '23'] },
  { label: 'Geometry, Trig & Vectors', ids: ['08', '09', '10', '11', '18'] },
  { label: 'Calculus & Differential Eqs', ids: ['12', '13', '14', '15', '16', '17'] },
  { label: 'Applied, Stats & Mechanics', ids: ['22', '24', '25', '26', '27', '28'] },
];

const state = {
  index: null,
  view: 'home',
  currentPath: null,
  currentChapter: null,
  currentContent: '',
  currentUpdatedAt: '',
  activeTag: 'all',
  search: '',
  flashMode: false,
  expandedChapters: new Set(),
};

const el = {
  sidebar: document.getElementById('sidebar'),
  backdrop: document.getElementById('backdrop'),
  openSidebarBtn: document.getElementById('openSidebarBtn'),
  closeSidebarBtn: document.getElementById('closeSidebarBtn'),
  homeBtn: document.getElementById('homeBtn'),
  brandHomeBtn: document.getElementById('brandHomeBtn'),
  searchInput: document.getElementById('searchInput'),
  tagFilters: document.getElementById('tagFilters'),
  chapterList: document.getElementById('chapterList'),
  breadcrumb: document.getElementById('breadcrumb'),
  contentArea: document.getElementById('contentArea'),
  homeView: document.getElementById('homeView'),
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
  menuImportBtn: document.getElementById('menuImportBtn'),
  menuExportMdBtn: document.getElementById('menuExportMdBtn'),
  menuExportHtmlBtn: document.getElementById('menuExportHtmlBtn'),
  menuExportChapterZipBtn: document.getElementById('menuExportChapterZipBtn'),
  menuExportChapterHtmlBtn: document.getElementById('menuExportChapterHtmlBtn'),
  importFileInput: document.getElementById('importFileInput'),
  importModal: document.getElementById('importModal'),
  closeImportModalBtn: document.getElementById('closeImportModalBtn'),
  cancelImportModalBtn: document.getElementById('cancelImportModalBtn'),
  importForm: document.getElementById('importForm'),
  importChapterSelect: document.getElementById('importChapterSelect'),
  importKindSelect: document.getElementById('importKindSelect'),
  menuSyncBtn: document.getElementById('menuSyncBtn'),
  menuRenameBtn: document.getElementById('menuRenameBtn'),
  menuDeleteBtn: document.getElementById('menuDeleteBtn'),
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
  themeColorMeta: document.getElementById('themeColorMeta'),
  undoBtn: document.getElementById('undoBtn'),
  redoBtn: document.getElementById('redoBtn'),
  uploadImgBtn: document.getElementById('uploadImgBtn'),
  imageFileInput: document.getElementById('imageFileInput'),
  imgLightbox: document.getElementById('imgLightbox'),
  closeLightboxBtn: document.getElementById('closeLightboxBtn'),
  lightboxBody: document.getElementById('lightboxBody'),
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
    document.body.classList.remove('drawer-open');
    const shell = document.querySelector('.app-shell');
    const collapsed = typeof open === 'boolean' ? !open : !shell.classList.contains('sidebar-collapsed');
    shell.classList.toggle('sidebar-collapsed', collapsed);
    return;
  }
  const isOpen = typeof open === 'boolean' ? open : !el.sidebar.classList.contains('open');
  el.sidebar.classList.toggle('open', isOpen);
  el.backdrop.classList.toggle('hidden', !isOpen);
  document.body.classList.toggle('drawer-open', isOpen);
}

if (el.backdrop) {
  el.backdrop.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
  });
  el.backdrop.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleSidebar(false);
    document.body.classList.add('drawer-closing');
    setTimeout(() => document.body.classList.remove('drawer-closing'), 350);
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (el.imgLightbox && !el.imgLightbox.classList.contains('hidden')) {
      el.imgLightbox.classList.add('hidden');
      return;
    }
    if (el.patternModal && !el.patternModal.classList.contains('hidden')) {
      el.patternModal.classList.add('hidden');
      return;
    }
    if (document.body.classList.contains('drawer-open')) {
      toggleSidebar(false);
    }
  }
});

function updateMobileNavState() {
  document.body.classList.toggle('is-home', state.view === 'home');
  const isFolder = state.view === 'reader' && String(state.currentPath || '').startsWith('__folder__/');
  document.body.classList.toggle('is-folder', isFolder);
  const isSubpage = state.view === 'reader' && !isFolder;
  document.body.classList.toggle('is-subpage', isSubpage);
  const subBar = document.getElementById('subpageBar');
  if (subBar) subBar.classList.toggle('hidden', !isSubpage);
  if (el.mobileEditBtn) el.mobileEditBtn.disabled = el.editBtn.disabled;
  const isChapterFile = Boolean(state.currentPath && state.currentPath.includes('/') && !state.currentPath.startsWith('__'));
  const hasOpenNote = Boolean(state.currentPath && !state.currentPath.startsWith('__') && state.currentContent);
  if (el.menuExportMdBtn) el.menuExportMdBtn.disabled = !hasOpenNote;
  if (el.menuExportHtmlBtn) el.menuExportHtmlBtn.disabled = !hasOpenNote;
  if (el.menuExportChapterZipBtn) el.menuExportChapterZipBtn.disabled = !state.currentChapter;
  if (el.menuExportChapterHtmlBtn) el.menuExportChapterHtmlBtn.disabled = !state.currentChapter;
  if (el.menuRenameBtn) el.menuRenameBtn.disabled = !isChapterFile;
  if (el.menuDeleteBtn) el.menuDeleteBtn.disabled = !isChapterFile;
}

function resetContentScroll() {
  if (!el.contentArea) return;
  el.contentArea.scrollTo({ top: 0, behavior: 'instant' });
  el.contentArea.scrollTop = 0;
  requestAnimationFrame(() => {
    if (el.contentArea) el.contentArea.scrollTop = 0;
  });
}

// Route-Keyed Scroll Position State Machine
const scrollMemory = new Map();
let cancelPendingScrollRestore = null;

function getCurrentScrollKey() {
  if (state.view === 'home') return '#home';
  if (state.currentPath) return String(state.currentPath);
  return null;
}

function saveCurrentScrollPosition() {
  if (!el.contentArea || document.body.classList.contains('is-editing')) return;
  const key = getCurrentScrollKey();
  if (!key) return;
  scrollMemory.set(key, el.contentArea.scrollTop || 0);
}

function applyScrollPolicy({ restoreScroll = false, key = null } = {}) {
  if (cancelPendingScrollRestore) {
    cancelPendingScrollRestore();
    cancelPendingScrollRestore = null;
  }
  if (!el.contentArea) return;
  const targetKey = key || getCurrentScrollKey();
  if (!restoreScroll || !targetKey || !scrollMemory.has(targetKey)) {
    resetContentScroll();
    return;
  }
  const targetTop = scrollMemory.get(targetKey) || 0;
  let aborted = false;
  const abort = () => { aborted = true; };
  el.contentArea.addEventListener('wheel', abort, { passive: true, once: true });
  el.contentArea.addEventListener('touchstart', abort, { passive: true, once: true });
  const applyTop = () => {
    if (aborted || !el.contentArea) return;
    el.contentArea.scrollTo({ top: targetTop, behavior: 'instant' });
    el.contentArea.scrollTop = targetTop;
  };
  applyTop();
  const rafId = requestAnimationFrame(applyTop);
  const timerId = setTimeout(applyTop, 65);
  cancelPendingScrollRestore = () => {
    aborted = true;
    cancelAnimationFrame(rafId);
    clearTimeout(timerId);
    el.contentArea?.removeEventListener('wheel', abort);
    el.contentArea?.removeEventListener('touchstart', abort);
  };
}

if (el.contentArea) {
  let scrollSaveRaf = 0;
  el.contentArea.addEventListener('scroll', () => {
    if (scrollSaveRaf) return;
    scrollSaveRaf = requestAnimationFrame(() => {
      scrollSaveRaf = 0;
      saveCurrentScrollPosition();
    });
  }, { passive: true });
}

// Local-First Staged Images (zero upload until explicit Save)
const pendingImages = new Map();

function getCachedIndex() {
  try {
    const raw = localStorage.getItem('tgt-cache:index');
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}
function setCachedIndex(idx) {
  try {
    localStorage.setItem('tgt-cache:index', JSON.stringify(idx));
    if (idx?.version) localStorage.setItem('tgt-cache:version', idx.version);
    for (const r of idx?.rootFiles || []) {
      if (r.updatedAt) localStorage.setItem(`tgt-cache:file-meta:${r.relPath || r.file}`, String(r.updatedAt));
    }
    for (const ch of idx?.chapters || []) {
      for (const t of ch.topics || []) {
        if (t.updatedAt) localStorage.setItem(`tgt-cache:file-meta:${t.relPath}`, String(t.updatedAt));
      }
    }
  } catch {}
}
function getCachedVersion() {
  try { return localStorage.getItem('tgt-cache:version') || ''; } catch { return ''; }
}
function invalidateChangedFiles(newIdx) {
  let changedCount = 0;
  const changedPaths = new Set();
  try {
    for (const r of newIdx?.rootFiles || []) {
      const rp = r.relPath || r.file;
      const prevVer = localStorage.getItem(`tgt-cache:file-meta:${rp}`);
      if (prevVer !== String(r.updatedAt || '')) {
        localStorage.removeItem(`tgt-cache:file:${rp}`);
        changedPaths.add(rp);
        changedCount++;
      }
    }
    for (const ch of newIdx?.chapters || []) {
      for (const t of ch.topics || []) {
        const prevVer = localStorage.getItem(`tgt-cache:file-meta:${t.relPath}`);
        if (prevVer !== String(t.updatedAt || '')) {
          localStorage.removeItem(`tgt-cache:file:${t.relPath}`);
          changedPaths.add(t.relPath);
          changedCount++;
        }
      }
    }
  } catch {}
  return { changedCount, changedPaths };
}
function getCachedFile(relPath) {
  try { return localStorage.getItem(`tgt-cache:file:${relPath}`); } catch { return null; }
}
function setCachedFile(relPath, content) {
  try { localStorage.setItem(`tgt-cache:file:${relPath}`, content); } catch {}
}

function updateCanvasImageAttrs(ta, oldSrcAttr, updater) {
  const lines = ta.value.split(/\r?\n/);
  const escaped = oldSrcAttr.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`!\\[([^\\]]*)\\]\\(([^)]*${escaped})\\)`);
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(re);
    if (m) {
      const updated = updater(m[1], m[2], lines, i);
      if (typeof updated === 'string') lines[i] = updated;
      break;
    }
  }
  const nextVal = lines.join('\n');
  if (nextVal !== ta.value) {
    ta.value = nextVal;
    recordEditSnapshot(state.currentPath, nextVal);
    renderMarkdownInto(el.editorPreview, nextVal, state.currentChapter);
  }
}

function enhancePreviewCanvasImages(container) {
  const isEditorPreview = container === el.editorPreview;
  container.querySelectorAll('img').forEach((img) => {
    if (img.closest('.diagram-frame')) return;
    const rawAlt = img.getAttribute('alt') || '';
    const rawSrc = img.getAttribute('src') || '';
    let fileKey = rawSrc.split('/').pop() || rawSrc;
    if (rawSrc.startsWith('data:')) {
      for (const [k, v] of pendingImages.entries()) {
        if (v.dataUrl === rawSrc) {
          fileKey = k;
          break;
        }
      }
    }

    const wMatch = rawAlt.match(/\|w=([^|\]]+)/i);
    const aMatch = rawAlt.match(/\|align=([^|\]]+)/i);
    const cleanAlt = rawAlt.replace(/\|(?:w|align)=[^|\]]+/gi, '').trim();
    img.setAttribute('alt', cleanAlt);

    const wrap = document.createElement('figure');
    wrap.className = 'canvas-img-wrap';
    wrap.style.width = wMatch ? wMatch[1] : '75%';
    const align = aMatch ? aMatch[1] : 'center';
    wrap.style.marginLeft = align === 'left' ? '0' : 'auto';
    wrap.style.marginRight = align === 'right' ? '0' : 'auto';

    img.parentNode.insertBefore(wrap, img);
    wrap.appendChild(img);

    if (isEditorPreview) {
      const controls = document.createElement('div');
      controls.className = 'canvas-img-controls';
      controls.innerHTML = `
        <button type="button" class="canvas-ctrl-btn" data-act="left" title="Align Left">L</button>
        <button type="button" class="canvas-ctrl-btn" data-act="center" title="Align Center">C</button>
        <button type="button" class="canvas-ctrl-btn" data-act="right" title="Align Right">R</button>
        <button type="button" class="canvas-ctrl-btn" data-act="up" title="Move Up">↑</button>
        <button type="button" class="canvas-ctrl-btn" data-act="down" title="Move Down">↓</button>
        <button type="button" class="canvas-ctrl-btn" data-act="del" title="Remove">✕</button>
      `;
      const handle = document.createElement('div');
      handle.className = 'canvas-resize-handle';
      handle.title = 'Drag to resize';
      wrap.appendChild(controls);
      wrap.appendChild(handle);

      controls.onclick = (e) => {
        const btn = e.target.closest('[data-act]');
        if (!btn) return;
        e.stopPropagation();
        const act = btn.dataset.act;
        updateCanvasImageAttrs(el.editorTextarea, fileKey, (alt, src, lines, idx) => {
          const baseAlt = alt.replace(/\|align=[^|\]]+/gi, '');
          const curW = (alt.match(/\|w=([^|\]]+)/i) || [])[1] || '75%';
          const cleanBase = alt.replace(/\|(?:w|align)=[^|\]]+/gi, '').trim();
          if (act === 'left' || act === 'center' || act === 'right') {
            return `![${cleanBase}|w=${curW}|align=${act}](${src})`;
          }
          if (act === 'del') {
            lines.splice(idx, 1);
            return null;
          }
          if (act === 'up' && idx > 0) {
            const tmp = lines[idx - 1];
            lines[idx - 1] = lines[idx];
            lines[idx] = tmp;
            return null;
          }
          if (act === 'down' && idx < lines.length - 1) {
            const tmp = lines[idx + 1];
            lines[idx + 1] = lines[idx];
            lines[idx] = tmp;
            return null;
          }
          return `![${baseAlt}](${src})`;
        });
      };

      // Drag handle to resize freely (mouse + touch)
      handle.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const pid = e.pointerId;
        try { handle.setPointerCapture(pid); } catch {}
        const startX = e.clientX;
        const startY = e.clientY;
        const startW = wrap.getBoundingClientRect().width;
        const hostW = (wrap.parentElement && wrap.parentElement.clientWidth) || container.clientWidth || 600;
        const isCentered = wrap.style.marginLeft === 'auto' && wrap.style.marginRight === 'auto';
        const factor = isCentered ? 2 : 1;
        let moved = false;
        const onMove = (ev) => {
          if (ev.pointerId !== undefined && pid !== undefined && ev.pointerId !== pid) return;
          if (Math.abs(ev.clientX - startX) < 2 && Math.abs(ev.clientY - startY) < 2) return;
          moved = true;
          ev.preventDefault();
          const dx = (ev.clientX - startX) * factor;
          const nextPx = Math.max(80, Math.min(hostW, startW + dx));
          const pct = Math.max(15, Math.min(100, Math.round((nextPx / hostW) * 100)));
          wrap.style.width = `${pct}%`;
        };
        const onUp = (ev) => {
          if (ev && ev.pointerId !== undefined && pid !== undefined && ev.pointerId !== pid) return;
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);
          window.removeEventListener('pointercancel', onUp);
          try { handle.releasePointerCapture(pid); } catch {}
          if (!moved) return;
          const finalW = wrap.style.width || '75%';
          updateCanvasImageAttrs(el.editorTextarea, fileKey, (alt, src) => {
            const cleanBase = alt.replace(/\|(?:w|align)=[^|\]]+/gi, '').trim();
            const curAlign = (alt.match(/\|align=([^|\]]+)/i) || [])[1] || 'center';
            return `![${cleanBase}|w=${finalW}|align=${curAlign}](${src})`;
          });
        };
        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
        window.addEventListener('pointercancel', onUp);
      });

      // Drag image horizontally to snap Left / Center / Right
      wrap.addEventListener('pointerdown', (e) => {
        if (e.target.closest('.canvas-img-controls') || e.target.closest('.canvas-resize-handle')) return;
        const startX = e.clientX;
        const onUp = (ev) => {
          window.removeEventListener('pointerup', onUp);
          const dx = ev.clientX - startX;
          if (Math.abs(dx) < 35) return;
          const nextAlign = dx < -35 ? 'left' : 'right';
          updateCanvasImageAttrs(el.editorTextarea, fileKey, (alt, src) => {
            const cleanBase = alt.replace(/\|(?:w|align)=[^|\]]+/gi, '').trim();
            const curW = (alt.match(/\|w=([^|\]]+)/i) || [])[1] || '75%';
            return `![${cleanBase}|w=${curW}|align=${nextAlign}](${src})`;
          });
        };
        window.addEventListener('pointerup', onUp);
      });
    }
  });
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

  // Rewrite relative ./assets/ paths (using staged local dataUrl if pending, else /notebook-assets/)
  if (chapterFolder) {
    md = md.replace(/\]\(\.\/assets\/([^)]+)\)/g, (_, fname) => {
      const staged = pendingImages.get(fname);
      return staged ? `](${staged.dataUrl})` : `](/notebook-assets/${chapterFolder}/assets/${fname})`;
    });
  }

  // Protect $$...$$ and $...$ math spans from Marked (prevents _, \{, and | inside tables from breaking)
  const mathBlocks = [];
  const stashMath = (match) => {
    const idx = mathBlocks.length;
    mathBlocks.push(match);
    return `%%MATH_BLOCK_${idx}%%`;
  };

function gcdNum(a, b) {
  a = Math.abs(Math.round(a));
  b = Math.abs(Math.round(b));
  while (b) { const t = b; b = a % b; a = t; }
  return a || 1;
}

function lcmNum(a, b) {
  if (!a || !b) return 0;
  return Math.abs(Math.round(a * b)) / gcdNum(a, b);
}

function factorialNum(n) {
  n = Math.floor(n);
  if (n < 0 || n > 18) return NaN;
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}

function formatFractionLatex(num, den) {
  const n0 = Math.round(num);
  const d0 = Math.round(den);
  if (!Number.isFinite(n0) || !Number.isFinite(d0) || d0 === 0) return '0';
  const sign = d0 < 0 ? -1 : 1;
  const n1 = n0 * sign;
  const d1 = Math.abs(d0);
  const g = gcdNum(n1, d1);
  const n = n1 / g;
  const d = d1 / g;
  if (d === 1) return String(n);
  return `\\frac{${n}}{${d}}`;
}

function isInsideInlineMath(str, idx) {
  let count = 0;
  for (let i = 0; i < idx; i++) {
    if (str[i] === '$' && str[i - 1] !== '\\') count++;
  }
  return count % 2 === 1;
}

function isPrimeInt(n) {
  if (!Number.isInteger(n) || n < 2) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;
  for (let d = 3; d * d <= n; d += 2) {
    if (n % d === 0) return false;
  }
  return true;
}

function sampleElevateRangeSpec(rawSpec) {
  let def = String(rawSpec || '').trim().replace(/^\[(easy|medium|average|tough|hard)\]\s*/i, '').trim();
  if (!def) return null;

  // 1. Set syntaxes: "in [2, 3, 5]", "[2, 3, 5]", "in {2, 3, 5}", "2 | 3 | 5", "2, 3, 5"
  const inBracket = def.match(/^in\s*\[(.*)\]$/i) || def.match(/^\[(.*)\]$/);
  const inBrace = def.match(/^in\s*\{(.*)\}$/i) || def.match(/^\{(.*)\}$/);
  if (inBracket || inBrace) {
    const rawList = (inBracket || inBrace)[1];
    const items = rawList.split(/[,|]/).map((s) => s.trim().replace(/^['"]|['"]$/g, '')).filter(Boolean);
    if (!items.length) return null;
    const pick = items[Math.floor(Math.random() * items.length)];
    const num = Number(pick);
    return Number.isFinite(num) && pick !== '' ? num : pick;
  }
  if (def.includes('|') && !def.includes('||')) {
    const items = def.split('|').map((s) => s.trim().replace(/^['"]|['"]$/g, '')).filter(Boolean);
    if (items.length > 1) {
      const pick = items[Math.floor(Math.random() * items.length)];
      const num = Number(pick);
      return Number.isFinite(num) && pick !== '' ? num : pick;
    }
  }
  if (/^[^a-zA-Z]*,/.test(def) && !/\b(?:to|by|and)\b/i.test(def)) {
    const items = def.split(',').map((s) => s.trim().replace(/^['"]|['"]$/g, '')).filter(Boolean);
    if (items.length > 1) {
      const pick = items[Math.floor(Math.random() * items.length)];
      const num = Number(pick);
      return Number.isFinite(num) && pick !== '' ? num : pick;
    }
  }

  // 2. Parity / prime / multiple filters
  let filter = '';
  let multipleOf = 0;
  if (/^prime\b/i.test(def)) { filter = 'prime'; def = def.replace(/^prime\b\s*/i, '').trim(); }
  else if (/\bprime$/i.test(def)) { filter = 'prime'; def = def.replace(/\s*\bprime$/i, '').trim(); }
  if (/\beven$/i.test(def)) { filter = 'even'; def = def.replace(/\s*\beven$/i, '').trim(); }
  else if (/\bodd$/i.test(def)) { filter = 'odd'; def = def.replace(/\s*\bodd$/i, '').trim(); }
  const multM = def.match(/\bmultiple(?:\s+of)?\s+(\d+)\s*$/i);
  if (multM) { multipleOf = parseInt(multM[1], 10); def = def.slice(0, multM.index).trim(); }

  // 3. Step / geometric step
  let step = 1;
  let stepMode = 'add';
  const stepM = def.match(/\s+(?:step|by)\s+([*x/]?)(-?\d+(?:\.\d+)?)\s*$/i) || def.match(/\s+([*x/])(\d+(?:\.\d+)?)\s*$/i);
  if (stepM) {
    const op = (stepM[1] || '').toLowerCase();
    const val = Number(stepM[2]);
    if (op === '*' || op === 'x') { stepMode = 'mul'; step = val; }
    else if (op === '/') { stepMode = 'div'; step = val; }
    else { step = Math.abs(val) || 1; }
    def = def.slice(0, stepM.index).trim();
  }

  // 4. Range bounds: "from A to B", "between A and B", "A..B", "A to B", "A-B"
  const rangeM =
    def.match(/^from\s+(-?\d+(?:\.\d+)?)\s+to\s+(-?\d+(?:\.\d+)?)$/i) ||
    def.match(/^between\s+(-?\d+(?:\.\d+)?)\s+and\s+(-?\d+(?:\.\d+)?)$/i) ||
    def.match(/^(-?\d+(?:\.\d+)?)\s*(?:\.\.|to)\s*(-?\d+(?:\.\d+)?)$/i) ||
    def.match(/^(\d+(?:\.\d+)?)\s*-\s*(\d+(?:\.\d+)?)$/);
  if (!rangeM) return null;

  const min = Number(rangeM[1]);
  const max = Number(rangeM[2]);
  if (!Number.isFinite(min) || !Number.isFinite(max)) return null;

  const vals = [];
  if (stepMode === 'mul' && step > 1) {
    for (let v = min; v <= max + 1e-9 && vals.length < 200; v *= step) vals.push(Number(v.toFixed(6)));
  } else if (stepMode === 'div' && step > 1) {
    for (let v = min; v >= max - 1e-9 && vals.length < 200; v /= step) vals.push(Number(v.toFixed(6)));
  } else {
    const lo = Math.min(min, max);
    const hi = Math.max(min, max);
    for (let v = lo; v <= hi + 1e-9 && vals.length < 500; v += step) vals.push(Number(v.toFixed(6)));
  }

  const filtered = vals.filter((v) => {
    if (filter === 'even' && Math.abs(v % 2) !== 0) return false;
    if (filter === 'odd' && Math.abs(v % 2) !== 1) return false;
    if (filter === 'prime' && !isPrimeInt(v)) return false;
    if (multipleOf > 0 && Math.abs(v % multipleOf) !== 0) return false;
    return true;
  });
  const pool = filtered.length ? filtered : vals;
  return pool.length ? pool[Math.floor(Math.random() * pool.length)] : null;
}

function resolveElevateBlock(rawBlock) {
  const vars = {};
  let text = String(rawBlock || '');

  // 1. Pre-extract silent definitions: {#k = 1..4}, [#k = 1..4], (#k = 1..4), {k: 1 to 5}, etc.
  text = text.replace(/\s*\(#([a-zA-Z_]\w*)\s*[:=]\s*([^)]+)\)/gi, (full, name, spec) => {
    const val = sampleElevateRangeSpec(spec);
    if (val !== null) {
      if (vars[name] === undefined) vars[name] = val;
      return '';
    }
    return full;
  });

  text = text.replace(/\s*\{#([a-zA-Z_]\w*)\s*[:=]\s*([^}]+)\}/gi, (full, name, spec) => {
    const val = sampleElevateRangeSpec(spec);
    if (val !== null) {
      if (vars[name] === undefined) vars[name] = val;
      return '';
    }
    return full;
  });

  text = text.replace(/\s*\[#([a-zA-Z_]\w*)\s*[:=]\s*([^\]]+)\]/gi, (full, name, spec) => {
    const val = sampleElevateRangeSpec(spec);
    if (val !== null) {
      if (vars[name] === undefined) vars[name] = val;
      return '';
    }
    return full;
  });

  // 2. Replace visible inline variable declarations: {p in [2, 3, 5, 7]}, {s: 40 to 80 step 10}, etc.
  text = text.replace(/\{([a-zA-Z_]\w*)\s*(?:[:=]\s*|\s+(?=in\s*[\[{]))((?:[^{}]|\{[^}]*\})+)\}/gi, (full, name, spec) => {
    const val = sampleElevateRangeSpec(spec);
    if (val !== null) {
      if (vars[name] === undefined) vars[name] = val;
      return String(vars[name]);
    }
    return full;
  });

  // 3. Evaluate safe expressions inside {...} (skipping LaTeX braces like \frac{...}, ^{...}, _{...})
  const evalExpr = (expr) => {
    const clean = expr.trim().replace(/\^/g, '**');
    if (!clean) return null;
    if (!/^[a-zA-Z0-9_+\-*/%().,\s]+$/.test(clean)) return null;
    const fnNames = new Set(['fraction', 'gcd', 'lcm', 'sqrt', 'abs', 'pow', 'round', 'floor', 'ceil', 'min', 'max', 'factorial']);
    const tokens = clean.match(/[a-zA-Z_]\w*/g) || [];
    for (const tk of tokens) {
      if (!fnNames.has(tk) && vars[tk] === undefined) return null;
    }
    if (tokens.length === 0 && !/[+\-*/%()]/.test(clean)) return null;
    try {
      const argNames = [...Object.keys(vars), 'fraction', 'gcd', 'lcm', 'sqrt', 'abs', 'pow', 'round', 'floor', 'ceil', 'min', 'max', 'factorial'];
      const argVals = [
        ...Object.values(vars),
        formatFractionLatex,
        gcdNum,
        lcmNum,
        Math.sqrt,
        Math.abs,
        Math.pow,
        Math.round,
        Math.floor,
        Math.ceil,
        Math.min,
        Math.max,
        factorialNum,
      ];
      const fn = new Function(...argNames, `"use strict"; return (${clean});`);
      const res = fn(...argVals);
      if (typeof res === 'number') {
        if (!Number.isFinite(res)) return null;
        return Number.isInteger(res) ? String(res) : String(Number(res.toFixed(4)));
      }
      if (typeof res === 'string') return res;
      return null;
    } catch {
      return null;
    }
  };

  let out = '';
  let i = 0;
  while (i < text.length) {
    if (text[i] === '{' && i > 0 && /[\\^_{]/.test(text[i - 1])) {
      out += text[i++];
      continue;
    }
    if (text[i] === '{') {
      let depth = 1;
      let j = i + 1;
      while (j < text.length && depth > 0) {
        if (text[j] === '{') depth++;
        else if (text[j] === '}') depth--;
        j++;
      }
      if (depth === 0) {
        const inner = text.slice(i + 1, j - 1);
        const evaluated = evalExpr(inner);
        if (evaluated !== null) {
          const needsDollar = evaluated.includes('\\frac') && !isInsideInlineMath(out, out.length);
          out += needsDollar ? `$${evaluated}$` : evaluated;
          i = j;
          continue;
        }
      }
    }
    out += text[i++];
  }

  return { text: out, hasVars: Object.keys(vars).length > 0 };
}

  // Detect Elevate-style Question Bank blocks (supports both A) and A: option formats)
  const hasElevateQuestions = /(?:^|\n)\s*Q(?:uestion)?\s*\d+\b/im.test(md) &&
    /(?:^|\n)\s*A[):]\s+/m.test(md) && /(?:^|\n)\s*B[):]\s+/m.test(md);
  document.body.classList.toggle('is-qbank', hasElevateQuestions || (state.currentPath || '').endsWith('99-question-bank.md'));

  if (hasElevateQuestions && !state.flashMode) {
    try {
    const qStartMatch = md.match(/(?:^|\n)(?:---\s*\n+)?\s*(?=Q(?:uestion)?\s*\d+\b)/im);
    const rawIntro = qStartMatch && qStartMatch.index > 0 ? md.slice(0, qStartMatch.index) : '';
    const titleMeta = rawIntro.match(/^\s*Title\s*:\s*(.+)$/im)?.[1]?.trim() || '';
    const timeMeta = rawIntro.match(/^\s*Time\s*:\s*(.+)$/im)?.[1]?.trim() || '';
    const h1Meta = rawIntro.match(/^\s*#\s+(.+)$/m)?.[1]?.trim() || '';
    const paperTitle = titleMeta || h1Meta || 'Question Paper';
    const paperTime = timeMeta ? (/^\d+$/.test(timeMeta) ? `${timeMeta} mins` : timeMeta) : '';
    const introMd = rawIntro
      .split(/\r?\n/)
      .filter((ln) => !/^\s*(?:Title|Topic|Subtopic|Time)\s*:/i.test(ln))
      .join('\n')
      .trim();
    const bodyMd = qStartMatch ? md.slice(qStartMatch.index) : md;
    const rawBlocks = bodyMd
      .split(/\n\s*---+\s*\n|\n(?=\s*Q(?:uestion)?\s*\d+\s*(?:[:.\-]|\s*$))/im)
      .map((b) => b.trim())
      .filter((b) => b && /(?:^|\n)\s*A[):]\s+/m.test(b));

    if (rawBlocks.length > 0) {
      const parseMdSpan = (txt) => {
        let s = String(txt || '').replace(/\$\$[\s\S]+?\$\$/g, stashMath).replace(/(?<!\\)\$(?!\s)([^\n$]+?)(?<!\s)\$/g, stashMath);
        let h = window.marked.parseInline(s);
        return h.replace(/%%MATH_BLOCK_(\d+)%%/g, (_, i) => mathBlocks[Number(i)].replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'));
      };
      const introHtml = introMd
        ? window.marked.parse(introMd.replace(/\$\$[\s\S]+?\$\$/g, stashMath).replace(/(?<!\\)\$(?!\s)([^\n$]+?)(?<!\s)\$/g, stashMath))
            .replace(/%%MATH_BLOCK_(\d+)%%/g, (_, i) => mathBlocks[Number(i)].replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'))
        : '';

      let paperHasVars = false;
      const fileSet = new Set();
      const topicSet = new Set();
      const subtopicSet = new Set();
      const buildParsedCards = (blocks) => blocks.map((rawBlock, idx) => {
        const fileTagMatch = rawBlock.match(/^__FILE__:\s*(.+)\n/);
        const sourceFile = fileTagMatch ? fileTagMatch[1].trim() : '';
        const cleanRawBlock = fileTagMatch ? rawBlock.slice(fileTagMatch[0].length) : rawBlock;
        const resolved = resolveElevateBlock(cleanRawBlock);
        if (resolved.hasVars) paperHasVars = true;
        const lines = resolved.text.split(/\r?\n/);
        let qNum = `Q${idx + 1}`;
        let topic = '';
        let subtopic = '';
        const qTextLines = [];
        const options = [];
        let correct = '';
        let explanation = [];
        let hint = '';
        let mode = 'question';

        for (const line of lines) {
          const t = line.trim();
          const qHdr = t.match(/^(?:Q(?:uestion)?\s*(\d+))\s*[:.\-]?\s*(.*)$/i);
          if (qHdr && qTextLines.length === 0 && options.length === 0) {
            qNum = `Q${qHdr[1]}`;
            if (qHdr[2]) qTextLines.push(qHdr[2]);
            continue;
          }
          if (/^Topic:\s*/i.test(t)) { topic = t.replace(/^Topic:\s*/i, '').trim(); continue; }
          if (/^Subtopic:\s*/i.test(t)) { subtopic = t.replace(/^Subtopic:\s*/i, '').trim(); continue; }
          if (/^(?:Type|Difficulty|Points|FixedVars|FormulaVars|Variables):\s*/i.test(t)) { continue; }
          if (/^Question:\s*/i.test(t)) { mode = 'question'; qTextLines.push(t.replace(/^Question:\s*/i, '').trim()); continue; }
          const optMatch = t.match(/^([A-H])[):]\s*(.+)$/);
          if (optMatch) {
            mode = 'options';
            options.push({ key: optMatch[1], text: optMatch[2] });
            continue;
          }
          const ansMatch = t.match(/^(?:Correct(?:\s*Answer)?|Answer|Ans)\s*:\s*(.+)$/i);
          if (ansMatch) { correct = ansMatch[1].trim(); mode = 'meta'; continue; }
          const expMatch = t.match(/^(?:Explanation|Solution|Sol|Exp)\s*:\s*(.*)$/i);
          if (expMatch) { mode = 'exp'; if (expMatch[1]) explanation.push(expMatch[1]); continue; }
          const hintMatch = t.match(/^Hint\s*:\s*(.*)$/i);
          if (hintMatch) { hint = hintMatch[1].trim(); mode = 'meta'; continue; }

          if (mode === 'exp') explanation.push(line);
          else if (mode === 'question' && t) qTextLines.push(t);
        }

        if (sourceFile) fileSet.add(sourceFile);
        if (topic) topicSet.add(topic);
        if (subtopic) subtopicSet.add(subtopic);

        const optTextLen = (txt) => {
          const s = String(txt || '');
          if (/\\begin\{|\\pmatrix|\\bmatrix|\\vmatrix/i.test(s)) return 999;
          return s
            .replace(/\\(?:frac|dfrac|tfrac)\{([^}]*)\}\{([^}]*)\}/g, '$1/$2')
            .replace(/\\(?:cos|sin|tan|cot|sec|csc|log|ln|lim|sqrt)/g, 'func')
            .replace(/[$\\{}^_]/g, '')
            .replace(/\s+/g, ' ')
            .trim().length;
        };
        const optLens = options.map((o) => optTextLen(o.text));
        const maxOptLen = optLens.length ? Math.max(...optLens) : 0;
        const totalOptLen = optLens.reduce((a, b) => a + b, 0);
        const autoOptClass = options.length <= 4 && maxOptLen <= 7 && totalOptLen <= 24
          ? 'qp-opts-4col'
          : maxOptLen <= 18
          ? 'qp-opts-2col'
          : 'qp-opts-1col';

        const optsHtml = options.map((o) => `
          <button type="button" class="qp-opt" data-opt-key="${escapeHtml(o.key)}"><strong>(${escapeHtml(o.key)})</strong> <span>${parseMdSpan(o.text)}</span></button>
        `).join('');

        const ansBlock = (correct || explanation.length || hint) ? `
          <details class="qp-sol">
            <summary>Show Answer &amp; Explanation</summary>
            <div class="qp-sol-body">
              ${correct ? `<p><strong>Correct Option:</strong> ${escapeHtml(correct)}</p>` : ''}
              ${hint ? `<p><strong>Hint:</strong> ${parseMdSpan(hint)}</p>` : ''}
              ${explanation.length ? `<p><strong>Explanation:</strong> ${parseMdSpan(explanation.join(' '))}</p>` : ''}
            </div>
          </details>
        ` : '';

        const chId = (state.currentChapter || '').slice(0, 2) || '00';
        const relSrc = sourceFile || state.currentPath || '';
        const shortSrc = relSrc.includes('/') ? relSrc.split('/').slice(1).join('/') : relSrc;
        const pinKey = `${chId}/${shortSrc}#${qNum}`;
        const isMarked = (getLocalTestHistory().b || []).includes(pinKey);
        return {
          qNum,
          sourceFile,
          pinKey,
          topic,
          subtopic,
          correct,
          stemText: qTextLines.join(' ').trim(),
          rawBlock: resolved.text.trim(),
          searchText: `${qTextLines.join(' ')} ${topic} ${subtopic} ${sourceFile}`.toLowerCase(),
          explanationHtml: explanation.length ? parseMdSpan(explanation.join(' ')) : '',
          html: `
            <div class="qp-item" data-qidx="${idx}" data-pin="${escapeHtml(pinKey)}" data-file="${escapeHtml(sourceFile)}" data-topic="${escapeHtml(topic)}" data-subtopic="${escapeHtml(subtopic)}" data-correct="${escapeHtml(correct)}" data-search="${escapeHtml(`${qTextLines.join(' ')} ${topic} ${subtopic} ${sourceFile}`.toLowerCase())}">
              <div class="qp-stem">
                <span class="qp-num">${escapeHtml(qNum)}.</span>
                <div class="qp-stmt">${parseMdSpan(qTextLines.join(' '))}</div>
                <button type="button" class="qp-mark-btn ${isMarked ? 'is-marked' : ''}" data-mark-pin="${escapeHtml(pinKey)}" title="Mark question for revision" aria-label="Mark question">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="${isMarked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>
                </button>
              </div>
              <div class="qp-options ${autoOptClass}" data-auto-layout="${autoOptClass}">${optsHtml}</div>
              ${ansBlock}
            </div>
          `,
        };
      });

      let parsedCards = buildParsedCards(rawBlocks);
      const hasFilters = fileSet.size > 1 || topicSet.size > 0 || subtopicSet.size > 0;
      const renderChecklist = (kind, items) => [...items].map((val) => `
        <label class="qp-check-row">
          <input type="checkbox" class="qp-filter-cb" data-filter-kind="${kind}" value="${escapeHtml(val)}" />
          <span>${escapeHtml(val)}</span>
        </label>
      `).join('');
      const controlsHtml = `
        <div class="qp-controls">
          <div class="qp-controls-row1">
            <input type="search" class="qp-search-input" id="qpSearchInput" placeholder="Search questions..." aria-label="Search questions" />
            ${hasFilters ? `
              <div class="qp-filter-wrap">
                <button type="button" class="btn btn-ghost qp-filter-btn" id="qpFilterBtn">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
                  <span id="qpFilterLabel">Filter</span>
                </button>
                <div class="qp-filter-panel hidden" id="qpFilterPanel">
                  ${fileSet.size > 1 ? `
                    <div class="qp-filter-group">
                      <div class="qp-filter-title">Files (Multi-select)</div>
                      <div class="qp-checklist">${renderChecklist('file', fileSet)}</div>
                    </div>
                  ` : ''}
                  ${topicSet.size > 0 ? `
                    <div class="qp-filter-group">
                      <div class="qp-filter-title">Topics (Multi-select)</div>
                      <div class="qp-checklist">${renderChecklist('topic', topicSet)}</div>
                    </div>
                  ` : ''}
                  ${subtopicSet.size > 0 ? `
                    <div class="qp-filter-group">
                      <div class="qp-filter-title">Subtopics (Multi-select)</div>
                      <div class="qp-checklist">${renderChecklist('subtopic', subtopicSet)}</div>
                    </div>
                  ` : ''}
                  <button type="button" class="mini-pill" id="qpClearFilterBtn">Reset Filters</button>
                </div>
              </div>
            ` : ''}
            <div class="qp-test-setup">
              <label class="qp-time-wrap" title="Test duration in minutes (default: 1 min per question)">
                <input type="number" id="qpTestMinsInput" class="qp-time-input" min="1" max="300" value="${Math.max(1, parsedCards.length)}" aria-label="Test duration in minutes" />
                <span>m</span>
              </label>
              <button type="button" class="btn btn-primary qp-test-launch-btn" id="qpTestModeBtn" title="Attempt filtered questions in blind Test Mode">Test Mode</button>
            </div>
          </div>
          <div class="qp-controls-row2">
            <span class="qp-count-badge" id="qpCountBadge">${parsedCards.length} Questions</span>
            <div class="qp-utility-pills">
              ${paperHasVars ? `<button type="button" class="btn btn-ghost" id="qpRegenBtn" title="Generate new random variable values">New Variant</button>` : ''}
              <button type="button" class="btn btn-ghost" id="qpShuffleBtn" title="Shuffle question order">Shuffle</button>
              <button type="button" class="btn btn-ghost" id="qpToggleAllSolBtn" title="Show or hide all answers">Show Answers</button>
              <div class="qp-settings-wrap">
                <button type="button" class="btn btn-ghost" id="qpSettingsBtn" title="Paper & Print Options">Paper ▾</button>
                <div class="qp-settings-panel hidden" id="qpSettingsPanel">
                  <div class="qp-filter-group">
                    <div class="qp-filter-title">Print Paper Title</div>
                    <input type="text" class="qp-title-input" id="qpPrintTitleInput" value="${escapeHtml(paperTitle)}" placeholder="Paper Title..." aria-label="Custom Print Title" />
                  </div>
                  <div class="qp-filter-group">
                    <div class="qp-filter-title">Options Layout</div>
                    <select class="qp-filter-select" id="qpOptLayout" aria-label="Options Layout">
                      <option value="auto">Options: Auto Fit</option>
                      <option value="4col">Options: 4 in Row</option>
                      <option value="2col">Options: 2×2 Grid</option>
                      <option value="flow">Options: Consecutive</option>
                    </select>
                  </div>
                  <div class="qp-filter-group">
                    <div class="qp-filter-title">Print Answer Key</div>
                    <select class="qp-filter-select" id="qpPrintMode" aria-label="Print Answer Key Mode">
                      <option value="none">Question Paper Only</option>
                      <option value="key">+ Answer Key Table</option>
                      <option value="key-exp">+ Key &amp; Explanations</option>
                    </select>
                  </div>
                  <button type="button" class="btn btn-primary" id="qpPrintBtn">Print Paper</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;

      container.innerHTML = `
        <div class="qp-paper">
          <div class="qp-print-header" id="qpPrintHeader">
            <div class="qp-print-title">${escapeHtml(paperTitle)}</div>
            <div class="qp-print-meta">
              ${paperTime ? `<span><strong>Time:</strong> ${escapeHtml(paperTime)}</span>` : ''}
              <span><strong>Questions:</strong> <span id="qpPrintCount">${parsedCards.length}</span></span>
            </div>
          </div>
          ${introHtml ? `<div class="qp-intro">${introHtml}</div>` : ''}
          ${controlsHtml}
          <div id="qpTestBar" class="qp-test-bar hidden">
            <div class="qp-test-bar-info">
              <span class="qp-test-badge">Test Mode</span>
              <span id="qpTestAttempted">Attempted: 0 / ${parsedCards.length}</span>
              <span id="qpTestTimer" class="qp-test-timer">00:00</span>
              <button type="button" class="btn btn-ghost qp-pause-btn" id="qpPauseTestBtn" title="Pause or resume test timer">Pause</button>
            </div>
            <div class="qp-test-bar-actions">
              <button type="button" class="btn btn-ghost" id="qpExitTestBtn">Exit Test</button>
              <button type="button" class="btn btn-primary" id="qpSubmitTestBtn">Submit Test</button>
            </div>
          </div>
          <div id="qpTestResult" class="qp-test-result hidden"></div>
          <div class="qp-list-wrap">
            <div class="qp-list" id="qpList">${parsedCards.map((c) => c.html).join('')}</div>
            <div id="qpPauseShield" class="qp-pause-shield hidden">
              <div class="qp-pause-card">
                <div class="qp-result-kicker">Test Paused</div>
                <p>Take a quick break. Tap below when ready to resume.</p>
                <button type="button" class="btn btn-primary" id="qpResumeFromShieldBtn">Resume Test</button>
              </div>
            </div>
          </div>
          <div class="qp-print-key hidden" id="qpPrintKey"></div>
        </div>
      `;

      const filterBtn = container.querySelector('#qpFilterBtn');
      const filterPanel = container.querySelector('#qpFilterPanel');
      const filterLabel = container.querySelector('#qpFilterLabel');
      const searchInput = container.querySelector('#qpSearchInput');
      const clearBtn = container.querySelector('#qpClearFilterBtn');
      const countBadge = container.querySelector('#qpCountBadge');
      const printTitleInput = container.querySelector('#qpPrintTitleInput');
      const printTitleEl = container.querySelector('#qpPrintHeader .qp-print-title');
      const printCountEl = container.querySelector('#qpPrintCount');
      const printModeSel = container.querySelector('#qpPrintMode');
      const optLayoutSel = container.querySelector('#qpOptLayout');
      const printKeyEl = container.querySelector('#qpPrintKey');
      const qpPrintBtn = container.querySelector('#qpPrintBtn');
      const regenBtn = container.querySelector('#qpRegenBtn');
      const shuffleBtn = container.querySelector('#qpShuffleBtn');
      const toggleAllBtn = container.querySelector('#qpToggleAllSolBtn');
      const testModeBtn = container.querySelector('#qpTestModeBtn');
      const testMinsInput = container.querySelector('#qpTestMinsInput');
      const testBar = container.querySelector('#qpTestBar');
      const testAttemptedEl = container.querySelector('#qpTestAttempted');
      const testTimerEl = container.querySelector('#qpTestTimer');
      const pauseTestBtn = container.querySelector('#qpPauseTestBtn');
      const submitTestBtn = container.querySelector('#qpSubmitTestBtn');
      const exitTestBtn = container.querySelector('#qpExitTestBtn');
      const testResultEl = container.querySelector('#qpTestResult');
      const qpPaperEl = container.querySelector('.qp-paper');
      const qpListEl = container.querySelector('#qpList');
      const pauseShieldEl = container.querySelector('#qpPauseShield');
      const resumeFromShieldBtn = container.querySelector('#qpResumeFromShieldBtn');

      let testModeActive = false;
      let testSubmitted = false;
      let testPaused = false;
      let testTimerId = null;
      let testSeconds = 0;
      let testTotalSeconds = 0;
      let testRemainingSeconds = 0;
      let userEditedTestTime = false;

      if (testMinsInput) {
        testMinsInput.oninput = () => { userEditedTestTime = true; };
      }

      const formatTimer = (sec) => {
        const m = String(Math.floor(sec / 60)).padStart(2, '0');
        const s = String(sec % 60).padStart(2, '0');
        return `${m}:${s}`;
      };

      const updateTestAttemptCount = () => {
        const visibleItems = [...container.querySelectorAll('.qp-item:not(.hidden)')];
        const attempted = visibleItems.filter((it) => it.querySelector('.qp-opt.is-selected')).length;
        if (testAttemptedEl) testAttemptedEl.textContent = `Attempted: ${attempted} / ${visibleItems.length}`;
      };

      const stopTestTimer = () => {
        if (testTimerId) {
          clearInterval(testTimerId);
          testTimerId = null;
        }
      };

      const exitTestMode = () => {
        stopTestTimer();
        testModeActive = false;
        testSubmitted = false;
        testPaused = false;
        document.body.classList.remove('is-testing');
        if (qpPaperEl) qpPaperEl.classList.remove('in-test', 'is-paused');
        if (pauseShieldEl) pauseShieldEl.classList.add('hidden');
        if (pauseTestBtn) { pauseTestBtn.classList.add('hidden'); pauseTestBtn.textContent = 'Pause'; }
        if (testBar) testBar.classList.add('hidden');
        if (testResultEl) { testResultEl.classList.add('hidden'); testResultEl.innerHTML = ''; }
        container.querySelectorAll('.qp-opt').forEach((o) => o.classList.remove('is-selected', 'is-correct', 'is-wrong'));
        [filterBtn, searchInput, regenBtn, shuffleBtn, toggleAllBtn].forEach((b) => { if (b) b.disabled = false; });
        if (testModeBtn) testModeBtn.textContent = 'Test Mode';
      };

      const startTestMode = () => {
        const visibleItems = [...container.querySelectorAll('.qp-item:not(.hidden)')];
        if (!visibleItems.length) {
          showToast('No visible questions to start test');
          return;
        }
        stopTestTimer();
        testModeActive = true;
        testSubmitted = false;
        testPaused = false;
        testSeconds = 0;
        const rawMins = testMinsInput ? parseInt(testMinsInput.value, 10) : NaN;
        const mins = Number.isFinite(rawMins) && rawMins >= 1 ? Math.min(300, rawMins) : visibleItems.length;
        if (testMinsInput) testMinsInput.value = String(mins);
        testTotalSeconds = mins * 60;
        testRemainingSeconds = testTotalSeconds;
        document.body.classList.add('is-testing');
        container.querySelectorAll('.qp-opt').forEach((o) => o.classList.remove('is-selected', 'is-correct', 'is-wrong'));
        container.querySelectorAll('.qp-sol').forEach((d) => { d.open = false; });
        if (qpPaperEl) { qpPaperEl.classList.add('in-test'); qpPaperEl.classList.remove('is-paused'); }
        if (pauseShieldEl) pauseShieldEl.classList.add('hidden');
        if (testResultEl) { testResultEl.classList.add('hidden'); testResultEl.innerHTML = ''; }
        if (testBar) testBar.classList.remove('hidden');
        if (pauseTestBtn) { pauseTestBtn.classList.remove('hidden'); pauseTestBtn.textContent = 'Pause'; }
        if (exitTestBtn) exitTestBtn.classList.remove('hidden');
        if (submitTestBtn) submitTestBtn.classList.remove('hidden');
        [filterBtn, searchInput, regenBtn, shuffleBtn, toggleAllBtn].forEach((b) => { if (b) b.disabled = true; });
        if (filterPanel) filterPanel.classList.add('hidden');
        if (testModeBtn) testModeBtn.textContent = 'Restart Test';
        if (testTimerEl) {
          testTimerEl.textContent = formatTimer(testRemainingSeconds);
          testTimerEl.classList.toggle('qp-timer-low', testRemainingSeconds <= 60);
        }
        updateTestAttemptCount();
        testTimerId = setInterval(() => {
          if (testPaused) return;
          testSeconds++;
          testRemainingSeconds = Math.max(0, testRemainingSeconds - 1);
          if (testTimerEl) {
            testTimerEl.textContent = formatTimer(testRemainingSeconds);
            testTimerEl.classList.toggle('qp-timer-low', testRemainingSeconds <= 60);
          }
          if (testRemainingSeconds <= 0) {
            submitTestMode(true);
          }
        }, 1000);
      };

      const submitTestMode = (autoSubmitted = false) => {
        if (!testModeActive || testSubmitted) return;
        stopTestTimer();
        testSubmitted = true;
        testPaused = false;
        if (qpPaperEl) qpPaperEl.classList.remove('in-test', 'is-paused');
        if (pauseShieldEl) pauseShieldEl.classList.add('hidden');
        if (pauseTestBtn) pauseTestBtn.classList.add('hidden');
        if (exitTestBtn) exitTestBtn.classList.add('hidden');
        if (submitTestBtn) submitTestBtn.classList.add('hidden');
        const visibleItems = [...container.querySelectorAll('.qp-item:not(.hidden)')];
        let correctCount = 0;
        let wrongCount = 0;
        let unattemptedCount = 0;

        visibleItems.forEach((item) => {
          const correctKey = (item.dataset.correct || '').trim().toUpperCase();
          const selectedBtn = item.querySelector('.qp-opt.is-selected');
          const picked = selectedBtn ? (selectedBtn.dataset.optKey || '').trim().toUpperCase() : '';
          item.querySelectorAll('.qp-opt').forEach((o) => o.classList.remove('is-selected', 'is-correct', 'is-wrong'));
          if (!picked) {
            unattemptedCount++;
            if (correctKey) {
              const rightBtn = item.querySelector(`.qp-opt[data-opt-key="${correctKey}"]`);
              if (rightBtn) rightBtn.classList.add('is-correct');
            }
          } else if (correctKey && picked === correctKey) {
            correctCount++;
            selectedBtn.classList.add('is-correct');
          } else {
            wrongCount++;
            selectedBtn.classList.add('is-wrong');
            if (correctKey) {
              const rightBtn = item.querySelector(`.qp-opt[data-opt-key="${correctKey}"]`);
              if (rightBtn) rightBtn.classList.add('is-correct');
            }
          }
        });

        const total = visibleItems.length;
        const attempted = correctCount + wrongCount;
        const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;
        const attemptAccuracy = attempted > 0 ? Math.round((correctCount / attempted) * 100) : 0;

        // Record ultra-compact pin-mapped analytics & mistakes (1 write per test, zero bloat)
        try {
          const chId = (state.currentChapter || '').slice(0, 2) || '00';
          const topicMap = new Map();
          const newPins = [];
          const seenPins = [];
          visibleItems.forEach((item) => {
            const qIdx = parseInt(item.dataset.qidx || '-1', 10);
            const cardObj = Number.isFinite(qIdx) && parsedCards[qIdx] ? parsedCards[qIdx] : null;
            const tName = (item.dataset.topic || 'General').trim() || 'General';
            const stName = (item.dataset.subtopic || '').trim();
            const key = `${tName}|||${stName}`;
            if (!topicMap.has(key)) topicMap.set(key, [tName, stName, 0, 0, 0]);
            const stat = topicMap.get(key);
            const cKey = (item.dataset.correct || '').trim().toUpperCase();
            const isWrong = Boolean(item.querySelector('.qp-opt.is-wrong'));
            const isCorrect = !isWrong && Boolean(item.querySelector('.qp-opt.is-correct'));
            const rel = item.dataset.file || state.currentPath || '';
            const shortFile = rel.includes('/') ? rel.split('/').slice(1).join('/') : rel;
            const qNum = cardObj?.qNum || `Q${qIdx + 1}`;
            const pinKey = item.dataset.pin || `${chId}/${shortFile}#${qNum}`;
            let pickedKey = '';
            if (isWrong) {
              pickedKey = (item.querySelector('.qp-opt.is-wrong')?.dataset.optKey || '').toUpperCase();
              stat[3] += 1;
              seenPins.push(pinKey);
            } else if (isCorrect) {
              pickedKey = cKey;
              stat[2] += 1;
              seenPins.push(pinKey);
            } else {
              stat[4] += 1;
            }
            if (isWrong || !pickedKey) {
              const preview = (cardObj?.stemText || item.querySelector('.qp-stmt')?.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 68);
              newPins.push({ pinKey, val: [tName, stName, pickedKey, cKey, 1, preview] });
            }
          });
          const attemptTuple = [
            Math.floor(Date.now() / 1000),
            chId,
            (printTitleInput?.value || paperTitle || 'Test').trim().slice(0, 60),
            total,
            correctCount,
            wrongCount,
            testSeconds,
            [...topicMap.values()],
          ];
          saveCompactTestRecord(attemptTuple, newPins, seenPins);
        } catch {}
        const okPct = total > 0 ? (correctCount / total) * 100 : 0;
        const badPct = total > 0 ? (wrongCount / total) * 100 : 0;
        const isChill = accuracy >= 90;
        const kickerText = accuracy === 100 ? 'Perfect Score' : accuracy >= 90 ? 'Outstanding' : 'Performance Summary';
        const perfTag = accuracy === 100
          ? '100% · Perfect'
          : accuracy >= 90
          ? `${accuracy}% · Outstanding`
          : accuracy >= 75
          ? `${accuracy}% · Great Job`
          : accuracy >= 50
          ? `${accuracy}% · Good Effort`
          : `${accuracy}% · Needs Revision`;
        const cheerText = accuracy === 100
          ? 'Flawless 100% mastery! · '
          : accuracy >= 90
          ? `Strong ${accuracy}% score! · `
          : '';
        if (testResultEl) {
          testResultEl.classList.toggle('qp-result-chill', isChill);
          testResultEl.innerHTML = `
            <div class="qp-result-head">
              <div class="qp-result-title-group">
                <div class="qp-result-badges">
                  <span class="qp-result-kicker">${kickerText}</span>
                  <span class="qp-result-pill">${perfTag}</span>
                </div>
                <h3>${correctCount} <span class="qp-result-of">/ ${total}</span> <span class="qp-result-pct">(${accuracy}%)</span></h3>
                <div class="qp-result-sub">${cheerText}Time Used: ${formatTimer(testSeconds)} / ${formatTimer(testTotalSeconds)} · Attempt Accuracy: ${attemptAccuracy}%</div>
              </div>
              <div class="qp-result-actions">
                <button type="button" class="btn btn-ghost" id="qpRetakeTestBtn">Retake</button>
                <button type="button" class="btn btn-primary" id="qpFinishExitBtn">Exit Test</button>
              </div>
            </div>
            <div class="qp-result-bar" aria-label="Score breakdown">
              <span class="qp-bar-ok" style="width:${okPct.toFixed(1)}%"></span>
              <span class="qp-bar-bad" style="width:${badPct.toFixed(1)}%"></span>
            </div>
            <div class="qp-result-grid">
              <div class="qp-result-stat stat-ok"><strong>${correctCount}</strong><span>Correct</span></div>
              <div class="qp-result-stat stat-bad"><strong>${wrongCount}</strong><span>Wrong</span></div>
              <div class="qp-result-stat"><strong>${unattemptedCount}</strong><span>Skipped</span></div>
              <div class="qp-result-stat"><strong>${formatTimer(testSeconds)}</strong><span>Time</span></div>
            </div>
          `;
          testResultEl.classList.remove('hidden');
          if (isChill) {
            const canvas = document.createElement('canvas');
            canvas.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:99;';
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            document.body.appendChild(canvas);
            const ctx = canvas.getContext('2d');
            const colors = ['#26ccff', '#a25afd', '#ff5e7e', '#88ff5a', '#fcff42', '#ffa62d', '#ff36ff'];
            const originX = canvas.width * 0.5;
            const originY = canvas.height * 0.6;
            const spreadRad = (60 * Math.PI) / 180;
            const particles = Array.from({ length: 75 }, (_, idx) => {
              const angle = -Math.PI / 2 + (Math.random() - 0.5) * spreadRad * 1.4;
              const velocity = 11 + Math.random() * 14;
              return {
                x: originX,
                y: originY,
                vx: Math.cos(angle) * velocity,
                vy: Math.sin(angle) * velocity,
                size: 6 + Math.random() * 5,
                color: colors[idx % colors.length],
                rot: Math.random() * Math.PI * 2,
                vRot: (Math.random() - 0.5) * 0.22,
                life: 1,
              };
            });
            const tick = () => {
              ctx.clearRect(0, 0, canvas.width, canvas.height);
              let alive = false;
              for (const p of particles) {
                p.vx *= 0.96;
                p.vy = p.vy * 0.96 + 0.42;
                p.x += p.vx;
                p.y += p.vy;
                p.rot += p.vRot;
                p.life -= 0.011;
                if (p.life > 0 && p.y < canvas.height + 20) {
                  alive = true;
                  ctx.save();
                  ctx.globalAlpha = Math.max(0, p.life);
                  ctx.translate(p.x, p.y);
                  ctx.rotate(p.rot);
                  ctx.fillStyle = p.color;
                  ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.66);
                  ctx.restore();
                }
              }
              if (alive) requestAnimationFrame(tick);
              else canvas.remove();
            };
            requestAnimationFrame(tick);
            if (!autoSubmitted) showToast(`Outstanding! ${accuracy}% Score`);
          }
          if (autoSubmitted) showToast("Time's up! Test auto-submitted");
          const retakeBtn = testResultEl.querySelector('#qpRetakeTestBtn');
          const finishBtn = testResultEl.querySelector('#qpFinishExitBtn');
          if (retakeBtn) retakeBtn.onclick = startTestMode;
          if (finishBtn) finishBtn.onclick = exitTestMode;
          requestAnimationFrame(() => {
            if (el.contentArea) el.contentArea.scrollTo({ top: 0, behavior: 'smooth' });
            else testResultEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          });
        }
      };

      const togglePauseTest = () => {
        if (!testModeActive || testSubmitted) return;
        testPaused = !testPaused;
        if (pauseTestBtn) pauseTestBtn.textContent = testPaused ? 'Resume' : 'Pause';
        if (qpPaperEl) qpPaperEl.classList.toggle('is-paused', testPaused);
        if (pauseShieldEl) pauseShieldEl.classList.toggle('hidden', !testPaused);
        showToast(testPaused ? 'Test paused' : 'Test resumed');
      };
      if (testModeBtn) testModeBtn.onclick = startTestMode;
      if (pauseTestBtn) pauseTestBtn.onclick = togglePauseTest;
      if (resumeFromShieldBtn) resumeFromShieldBtn.onclick = togglePauseTest;
      if (submitTestBtn) submitTestBtn.onclick = () => submitTestMode(false);
      if (exitTestBtn) exitTestBtn.onclick = exitTestMode;

      const getSelectedFilters = () => {
        const files = new Set();
        const topics = new Set();
        const subtopics = new Set();
        container.querySelectorAll('.qp-filter-cb:checked').forEach((cb) => {
          if (cb.dataset.filterKind === 'file') files.add(cb.value);
          else if (cb.dataset.filterKind === 'topic') topics.add(cb.value);
          else if (cb.dataset.filterKind === 'subtopic') subtopics.add(cb.value);
        });
        return { files, topics, subtopics };
      };

      const wireOptionPractice = () => {
        container.querySelectorAll('[data-mark-pin]').forEach((mBtn) => {
          mBtn.onclick = (e) => {
            e.stopPropagation();
            const nowMarked = toggleBookmarkPin(mBtn.dataset.markPin);
            mBtn.classList.toggle('is-marked', nowMarked);
            const svg = mBtn.querySelector('svg');
            if (svg) svg.setAttribute('fill', nowMarked ? 'currentColor' : 'none');
            showToast(nowMarked ? 'Question marked' : 'Mark removed');
          };
        });
        container.querySelectorAll('.qp-item').forEach((item) => {
          const correctKey = (item.dataset.correct || '').trim().toUpperCase();
          item.querySelectorAll('.qp-opt').forEach((btn) => {
            btn.onclick = () => {
              if (testModeActive) {
                if (testSubmitted) return;
                if (testPaused) { showToast('Resume test to select options'); return; }
                const wasSelected = btn.classList.contains('is-selected');
                item.querySelectorAll('.qp-opt').forEach((o) => o.classList.remove('is-selected'));
                if (!wasSelected) btn.classList.add('is-selected');
                updateTestAttemptCount();
                return;
              }
              if (!correctKey) return;
              const picked = (btn.dataset.optKey || '').trim().toUpperCase();
              item.querySelectorAll('.qp-opt').forEach((o) => o.classList.remove('is-correct', 'is-wrong'));
              if (picked === correctKey) {
                btn.classList.add('is-correct');
              } else {
                btn.classList.add('is-wrong');
                const rightBtn = item.querySelector(`.qp-opt[data-opt-key="${correctKey}"]`);
                if (rightBtn) rightBtn.classList.add('is-correct');
              }
            };
          });
        });
      };

      const updatePrintKey = () => {
        if (!printKeyEl || !printModeSel) return;
        const modeVal = printModeSel.value;
        if (modeVal === 'none') {
          printKeyEl.classList.add('hidden');
          printKeyEl.innerHTML = '';
          return;
        }
        const { files, topics, subtopics } = getSelectedFilters();
        const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
        const visible = parsedCards.filter((c) =>
          (files.size === 0 || files.has(c.sourceFile)) &&
          (topics.size === 0 || topics.has(c.topic)) &&
          (subtopics.size === 0 || subtopics.has(c.subtopic)) &&
          (!q || c.searchText.includes(q))
        );
        const keyCells = visible.map((c) => `<div class="qp-key-cell"><strong>${escapeHtml(c.qNum)}:</strong> ${escapeHtml(c.correct || '—')}</div>`).join('');
        const expItems = modeVal === 'key-exp'
          ? `<div class="qp-key-exps"><h3>Explanations</h3>${visible.map((c) => `<div class="qp-key-exp-item"><strong>${escapeHtml(c.qNum)} (${escapeHtml(c.correct || '—')}):</strong> ${c.explanationHtml || '—'}</div>`).join('')}</div>`
          : '';
        printKeyEl.innerHTML = `
          <h2>Answer Key</h2>
          <div class="qp-key-grid">${keyCells}</div>
          ${expItems}
        `;
        printKeyEl.classList.remove('hidden');
        container.querySelectorAll('h1, h2, h3').forEach((h) => {
    h.dataset.rawHeading = h.textContent.trim();
  });

  if (window.renderMathInElement) {
          window.renderMathInElement(printKeyEl, {
            delimiters: [
              { left: '$$', right: '$$', display: true },
              { left: '$', right: '$', display: false },
            ],
            throwOnError: false,
          });
        }
      };

      if (printTitleInput && printTitleEl) {
        printTitleInput.oninput = () => {
          printTitleEl.textContent = printTitleInput.value.trim() || 'Question Paper';
        };
      }

      const applyQpFilter = () => {
        const { files, topics, subtopics } = getSelectedFilters();
        const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
        let shown = 0;
        container.querySelectorAll('.qp-item').forEach((item) => {
          const matchF = files.size === 0 || files.has(item.dataset.file || '');
          const matchT = topics.size === 0 || topics.has(item.dataset.topic || '');
          const matchS = subtopics.size === 0 || subtopics.has(item.dataset.subtopic || '');
          const matchQ = !q || (item.dataset.search || '').includes(q);
          const ok = matchF && matchT && matchS && matchQ;
          item.classList.toggle('hidden', !ok);
          if (ok) shown++;
        });
        if (printCountEl) printCountEl.textContent = String(shown);
        if (countBadge) countBadge.textContent = `${shown} Question${shown === 1 ? '' : 's'}`;
        if (testMinsInput && !userEditedTestTime) {
          testMinsInput.value = String(Math.max(1, shown));
        }
        if (filterLabel) {
          const activeCount = files.size + topics.size + subtopics.size;
          filterLabel.textContent = activeCount > 0 ? `Filter (${activeCount})` : 'Filter';
        }
        updatePrintKey();
      };

      wireOptionPractice();

      if (regenBtn && qpListEl) {
        regenBtn.onclick = () => {
          parsedCards = buildParsedCards(rawBlocks);
          qpListEl.innerHTML = parsedCards.map((c) => c.html).join('');
          wireOptionPractice();
          applyQpFilter();
          container.querySelectorAll('h1, h2, h3').forEach((h) => {
    h.dataset.rawHeading = h.textContent.trim();
  });

  if (window.renderMathInElement) {
            window.renderMathInElement(qpListEl, {
              delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }],
              throwOnError: false,
            });
          }
          showToast('Generated new question variant');
        };
      }

      if (shuffleBtn && qpListEl) {
        shuffleBtn.onclick = () => {
          for (let k = parsedCards.length - 1; k > 0; k--) {
            const r = Math.floor(Math.random() * (k + 1));
            [parsedCards[k], parsedCards[r]] = [parsedCards[r], parsedCards[k]];
          }
          parsedCards = parsedCards.map((c, idx) => ({
            ...c,
            qNum: `Q${idx + 1}`,
            html: c.html.replace(/<span class="qp-num">[^<]+<\/span>/, `<span class="qp-num">Q${idx + 1}.</span>`),
          }));
          qpListEl.innerHTML = parsedCards.map((c) => c.html).join('');
          wireOptionPractice();
          applyQpFilter();
          container.querySelectorAll('h1, h2, h3').forEach((h) => {
    h.dataset.rawHeading = h.textContent.trim();
  });

  if (window.renderMathInElement) {
            window.renderMathInElement(qpListEl, {
              delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }],
              throwOnError: false,
            });
          }
          showToast('Questions shuffled');
        };
      }

      if (toggleAllBtn) {
        let allOpen = false;
        toggleAllBtn.onclick = () => {
          allOpen = !allOpen;
          container.querySelectorAll('.qp-sol').forEach((d) => { d.open = allOpen; });
          toggleAllBtn.textContent = allOpen ? 'Hide Answers' : 'Show Answers';
        };
      }
      const settingsBtn = container.querySelector('#qpSettingsBtn');
      const settingsPanel = container.querySelector('#qpSettingsPanel');
      if (settingsBtn && settingsPanel) {
        settingsBtn.onclick = (e) => {
          e.stopPropagation();
          if (filterPanel) filterPanel.classList.add('hidden');
          settingsPanel.classList.toggle('hidden');
        };
        settingsPanel.onclick = (e) => e.stopPropagation();
        document.addEventListener('click', () => settingsPanel.classList.add('hidden'));
      }

      if (filterBtn && filterPanel) {
        filterBtn.onclick = (e) => {
          e.stopPropagation();
          const willOpen = filterPanel.classList.contains('hidden');
          filterPanel.classList.toggle('hidden');
          if (willOpen) {
            const rect = filterBtn.getBoundingClientRect();
            const panelW = Math.min(310, window.innerWidth - 24);
            const leftPos = Math.max(12, Math.min(rect.left, window.innerWidth - panelW - 12));
            const topPos = Math.max(12, Math.min(rect.bottom + 6, window.innerHeight - 280));
            filterPanel.style.left = `${leftPos}px`;
            filterPanel.style.top = `${topPos}px`;
            filterPanel.style.width = `${panelW}px`;
          }
        };
        filterPanel.onclick = (e) => e.stopPropagation();
        document.addEventListener('click', () => filterPanel.classList.add('hidden'), { once: false });
      }
      if (searchInput) searchInput.oninput = applyQpFilter;
      container.querySelectorAll('.qp-filter-cb').forEach((cb) => { cb.onchange = applyQpFilter; });
      if (clearBtn) {
        clearBtn.onclick = () => {
          container.querySelectorAll('.qp-filter-cb').forEach((cb) => { cb.checked = false; });
          if (searchInput) searchInput.value = '';
          applyQpFilter();
        };
      }
      if (optLayoutSel) {
        optLayoutSel.onchange = () => {
          const mode = optLayoutSel.value;
          container.querySelectorAll('.qp-options').forEach((elOpts) => {
            elOpts.classList.remove('qp-opts-4col', 'qp-opts-2col', 'qp-opts-1col', 'qp-opts-flow');
            if (mode === 'auto') elOpts.classList.add(elOpts.dataset.autoLayout || 'qp-opts-2col');
            else elOpts.classList.add(`qp-opts-${mode}`);
          });
        };
      }
      if (printModeSel) printModeSel.onchange = updatePrintKey;
      if (qpPrintBtn) qpPrintBtn.onclick = () => { updatePrintKey(); window.print(); };
      container.querySelectorAll('h1, h2, h3').forEach((h) => {
    h.dataset.rawHeading = h.textContent.trim();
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
      return;
    }
    } catch (qpErr) {
      console.error('Question paper parse fallback:', qpErr);
    }
  }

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

  // Enhance draggable/resizable canvas images
  enhancePreviewCanvasImages(container);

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

  container.querySelectorAll('h1, h2, h3').forEach((h) => {
    h.dataset.rawHeading = h.textContent.trim();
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

        const qbTopics = ch.topics.filter((t) => t.isQuestionBank);
        if (qbTopics.length > 0) {
          const qbBtn = document.createElement('button');
          qbBtn.className = `mini-pill ${state.currentPath === `__qbank__/${ch.folder}` || qbTopics.some((t) => t.relPath === state.currentPath) ? 'active' : ''}`;
          qbBtn.textContent = 'Q-Bank';
          qbBtn.title = 'Chapter Question Bank Hub';
          qbBtn.onclick = () => {
            loadChapterQbankHub(ch.folder);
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

function setBreadcrumb(parts) {
  if (!el.breadcrumb) return;
  if (!Array.isArray(parts) || parts.length === 0) {
    el.breadcrumb.textContent = 'Home';
    return;
  }
  el.breadcrumb.innerHTML = parts
    .map((p, idx) => {
      const isLast = idx === parts.length - 1;
      const label = escapeHtml(p.label);
      if (!isLast && p.folder) {
        return `<button class="crumb-link" type="button" data-crumb-folder="${escapeHtml(p.folder)}">${label}</button><span class="crumb-sep">/</span>`;
      }
      if (!isLast && p.home) {
        return `<button class="crumb-link" type="button" data-crumb-home="1">${label}</button><span class="crumb-sep">/</span>`;
      }
      return `<span class="crumb-current">${label}</span>`;
    })
    .join('');

  el.breadcrumb.querySelectorAll('[data-crumb-folder]').forEach((btn) => {
    btn.onclick = () => loadChapterFolder(btn.dataset.crumbFolder, true, 'notes', true);
  });
  el.breadcrumb.querySelectorAll('[data-crumb-home]').forEach((btn) => {
    btn.onclick = () => showHome(true, true);
  });
}

function setSubpageBar({ title, onBack, showFlash = false, showEdit = false, showPrint = true, showExport = false }) {
  if (!el.contentArea || !el.readerView) return;
  let bar = document.getElementById('subpageBar');
  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'subpageBar';
    bar.className = 'subpage-bar hidden';
    el.contentArea.insertBefore(bar, el.readerView);
  }
  const hasMenuItems = true;
  bar.innerHTML = `
    <div class="subpage-left">
      <button type="button" class="icon-btn" id="subpageBackBtn" title="Back" aria-label="Back">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
      </button>
      <div class="subpage-title" title="${escapeHtml(title)}">${escapeHtml(title)}</div>
    </div>
    <div class="subpage-actions">
      ${showFlash ? `<button type="button" class="btn btn-ghost ${state.flashMode ? 'active' : ''}" id="subpageFlashBtn">Flash</button>` : ''}
      ${hasMenuItems ? `
        <div class="subpage-more-wrap">
          <button type="button" class="icon-btn" id="subpageMoreBtn" title="Options" aria-label="Page options">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="5" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="19" r="1.4" fill="currentColor"/></svg>
          </button>
          <div id="subpageMoreMenu" class="more-menu hidden">
            <div class="more-zoom-row" role="group" aria-label="Page Zoom">
              <span class="more-zoom-label">Zoom</span>
              <div class="more-zoom-controls">
                <button type="button" class="more-zoom-btn" data-zoom-act="out" aria-label="Zoom out">−</button>
                <button type="button" class="more-zoom-pct" data-zoom-act="reset" title="Reset to 100%">100%</button>
                <button type="button" class="more-zoom-btn" data-zoom-act="in" aria-label="Zoom in">+</button>
              </div>
            </div>
            <div class="more-divider"></div>
            ${showEdit ? `<button type="button" class="more-item" id="subpageEditBtn">Edit Note</button>` : ''}
            ${showPrint ? `<button type="button" class="more-item" id="subpagePrintBtn">Print / PDF</button>` : ''}
            ${showExport ? `<button type="button" class="more-item" id="subpageExportMdBtn">Export (.md)</button>` : ''}
            ${showExport ? `<button type="button" class="more-item" id="subpageExportHtmlBtn">Export (.html)</button>` : ''}
          </div>
        </div>
      ` : ''}
    </div>
  `;
  syncZoomUI();
  const backBtn = bar.querySelector('#subpageBackBtn');
  if (backBtn) backBtn.onclick = onBack;
  const fBtn = bar.querySelector('#subpageFlashBtn');
  if (fBtn) fBtn.onclick = () => { el.flashModeBtn.click(); fBtn.classList.toggle('active', state.flashMode); };
  const moreBtn = bar.querySelector('#subpageMoreBtn');
  const moreMenu = bar.querySelector('#subpageMoreMenu');
  if (moreBtn && moreMenu) {
    moreBtn.onclick = (e) => {
      e.stopPropagation();
      moreMenu.classList.toggle('hidden');
    };
    moreMenu.onclick = (e) => e.stopPropagation();
    document.addEventListener('click', () => moreMenu.classList.add('hidden'));
  }
  const eBtn = bar.querySelector('#subpageEditBtn');
  if (eBtn) eBtn.onclick = () => { moreMenu?.classList.add('hidden'); openEditor(); };
  const pBtn = bar.querySelector('#subpagePrintBtn');
  if (pBtn) pBtn.onclick = () => { moreMenu?.classList.add('hidden'); window.print(); };
  const exMdBtn = bar.querySelector('#subpageExportMdBtn');
  if (exMdBtn) exMdBtn.onclick = () => { moreMenu?.classList.add('hidden'); exportSingleMarkdown(state.currentPath, state.currentContent); };
  const exHtmlBtn = bar.querySelector('#subpageExportHtmlBtn');
  if (exHtmlBtn) exHtmlBtn.onclick = () => { moreMenu?.classList.add('hidden'); exportSingleHtml(state.currentPath, state.currentContent); };
}

function loadGlobalSyllabusIndex(pushHash = true, restoreScroll = false) {
  saveCurrentScrollPosition();
  const chapters = state.index?.chapters || [];
  state.view = 'reader';
  state.currentPath = 'syllabus-index.md';
  state.currentChapter = null;
  state.currentContent = '';

  if (pushHash) setAppHash('#file=syllabus-index.md');
  setBreadcrumb([{ label: 'Home', home: true }, { label: 'Live Syllabus Index' }]);
  el.editBtn.disabled = true;
  el.exportBtn.disabled = true;
  document.body.classList.remove('is-editing', 'is-qbank', 'is-testing');
  el.contentArea.classList.remove('editing-mode');
  if (el.homeView) el.homeView.classList.add('hidden');
  el.editorView.classList.add('hidden');
  el.readerView.classList.remove('hidden');

  const totalTopics = chapters.reduce((s, c) => s + c.topics.length, 0);
  const totalSubs = chapters.reduce((s, c) => s + c.topics.reduce((a, t) => a + (t.headings?.length || 0), 0), 0);

  const cardsHtml = chapters.map((ch) => {
    const topicsHtml = ch.topics.map((t) => {
      const subs = (t.headings || []).map((h) => `
        <button type="button" class="map-sub-chip ${h.level === 3 ? 'is-h3' : ''}" data-rel="${escapeHtml(t.relPath)}" data-ch="${escapeHtml(ch.folder)}" data-head="${escapeHtml(h.text)}">${escapeHtml(h.text.replace(/`[^`]+`/g, '').trim())}</button>
      `).join('');
      return `
        <div class="map-topic-block">
          <button type="button" class="map-topic-row" data-rel="${escapeHtml(t.relPath)}" data-ch="${escapeHtml(ch.folder)}">
            <span class="map-topic-name">${escapeHtml(t.title)}</span>
            <span class="map-topic-meta">${(t.headings || []).length} →</span>
          </button>
          ${subs ? `<div class="map-sub-chips">${subs}</div>` : ''}
        </div>
      `;
    }).join('');
    return `
      <section class="map-chapter-card">
        <button type="button" class="map-chapter-head" data-open-ch-folder="${escapeHtml(ch.folder)}">
          <span><strong>Ch ${escapeHtml(ch.id)}</strong> · ${escapeHtml(ch.title)}</span>
          <span class="map-topic-meta">${ch.topics.length} files →</span>
        </button>
        <div class="map-chapter-body">${topicsHtml || '<p style="color:var(--muted);margin:0;">No files yet.</p>'}</div>
      </section>
    `;
  }).join('');

  el.readerView.innerHTML = `
    <div class="map-toolbar">
      <div class="map-stats">${chapters.length} Chapters · ${totalTopics} Files · ${totalSubs} Subtopics</div>
      <div class="map-toolbar-actions">
        <input type="search" id="liveIndexSearch" class="qp-search-input" placeholder="Search chapters, topics, subtopics..." />
        <button type="button" class="btn btn-ghost" id="openRawSyllabusBtn">Raw Notes</button>
      </div>
    </div>
    <div id="liveIndexBody" class="map-grid">${cardsHtml}</div>
  `;

  el.readerView.querySelectorAll('[data-open-ch-folder]').forEach((h) => {
    h.onclick = () => loadChapterFolder(h.dataset.openChFolder);
  });
  el.readerView.querySelectorAll('.map-topic-row, .map-sub-chip').forEach((btn) => {
    btn.onclick = () => loadFile(btn.dataset.rel, btn.dataset.ch, btn.dataset.head || null);
  });
  const rawBtn = document.getElementById('openRawSyllabusBtn');
  if (rawBtn) rawBtn.onclick = () => loadFile('syllabus-index.md', null, null, true, true);
  const searchEl = document.getElementById('liveIndexSearch');
  if (searchEl) {
    searchEl.oninput = () => {
      const q = searchEl.value.trim().toLowerCase();
      el.readerView.querySelectorAll('#liveIndexBody > section').forEach((sec) => {
        sec.classList.toggle('hidden', q && !sec.textContent.toLowerCase().includes(q));
      });
    };
  }
  setSubpageBar({
    title: 'Master Syllabus Index',
    onBack: () => showHome(true, true),
    showFlash: false,
    showEdit: false,
    showPrint: true,
  });
  renderSidebar();
  updateMobileNavState();
  applyScrollPolicy({ restoreScroll });
}

async function loadFile(relPath, chapterFolder = null, scrollHeading = null, pushHash = true, forceRefresh = false, restoreScroll = false) {
  if (relPath === 'syllabus-index.md' && !forceRefresh && state.index) {
    loadGlobalSyllabusIndex(pushHash, restoreScroll);
    return;
  }
  saveCurrentScrollPosition();
  let content = !forceRefresh ? getCachedFile(relPath) : null;
  let updatedAt = '';
  try { updatedAt = localStorage.getItem(`tgt-cache:file-meta:${relPath}`) || ''; } catch {}
  if (content === null) {
    const res = await fetch(`/api/file?path=${encodeURIComponent(relPath)}`);
    const data = await res.json();
    if (data.error) {
      showToast(data.error);
      return;
    }
    content = data.content;
    updatedAt = data.updatedAt || updatedAt;
    setCachedFile(relPath, content);
    if (updatedAt) {
      try { localStorage.setItem(`tgt-cache:file-meta:${relPath}`, String(updatedAt)); } catch {}
    }
  }
  const data = { content, updatedAt };

  state.view = 'reader';
  state.currentPath = relPath;
  state.currentChapter = chapterFolder || (relPath.includes('/') ? relPath.split('/')[0] : null);
  state.currentUpdatedAt = data.updatedAt || '';
  state.currentContent = String(data.content || '')
    .replace(/^#\s+[^\n]*All Tricks[^\n]*\n+(?:>\s*[^\n]*\n+)*(?:---\s*\n+)?/i, '')
    .trim();

  const titleMatch = data.content.match(/^#\s+(.+)$/m);
  const docTitle = titleMatch ? titleMatch[1].trim() : relPath;
  try {
    localStorage.setItem('tgt-last-read', JSON.stringify({
      path: relPath,
      chapter: state.currentChapter,
      title: docTitle,
    }));
  } catch {}

  if (pushHash) {
    setAppHash(`#file=${encodeURIComponent(relPath)}`);
  }

  const activeCh = state.currentChapter
    ? state.index?.chapters?.find((c) => c.folder === state.currentChapter)
    : null;
  const cleanDocTitle = docTitle.replace(/^(?:Chapter\s+\d+:\s*|\d{1,3}\s*[—–\-.:]\s*)/i, '').trim() || docTitle;
  if (activeCh) {
    setBreadcrumb([
      { label: `Ch ${activeCh.id}`, folder: activeCh.folder },
      { label: cleanDocTitle },
    ]);
  } else {
    setBreadcrumb([{ label: cleanDocTitle }]);
  }
  el.editBtn.disabled = false;
  el.exportBtn.disabled = !state.currentChapter;

  document.body.classList.remove('is-editing', 'is-testing');
  el.contentArea.classList.remove('editing-mode');
  if (el.homeView) el.homeView.classList.add('hidden');
  el.editorView.classList.add('hidden');
  el.readerView.classList.remove('hidden');

  renderMarkdownInto(el.readerView, state.currentContent, state.currentChapter);
  const isQbFile = relPath.endsWith('99-question-bank.md') || /question-bank|qbank|mock-test/i.test(relPath);
  const fileTitleMeta = state.currentContent.match(/^\s*Title\s*:\s*(.+)$/im)?.[1]?.trim();
  const subTitle = fileTitleMeta || cleanDocTitle;
  setSubpageBar({
    title: subTitle,
    onBack: () => activeCh ? loadChapterFolder(activeCh.folder, true, isQbFile ? 'qbank' : 'notes', true) : showHome(true, true),
    showFlash: !isQbFile && Boolean(activeCh),
    showEdit: true,
    showPrint: true,
    showExport: true,
  });
  renderSidebar();

  if (scrollHeading) {
    const norm = (s) => String(s || '').replace(/`[^`]+`/g, '').replace(/[*_$\\{}]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
    const cleanTarget = norm(scrollHeading);
    const headings = [...el.readerView.querySelectorAll('h1, h2, h3')];
    const targetEl =
      headings.find((h) => norm(h.dataset.rawHeading || h.textContent) === cleanTarget) ||
      headings.find((h) => norm(h.dataset.rawHeading || h.textContent).includes(cleanTarget)) ||
      headings.find((h) => cleanTarget.includes(norm(h.dataset.rawHeading || h.textContent)));
    if (targetEl) {
      requestAnimationFrame(() => {
        setTimeout(() => targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' }), 40);
      });
    }
  } else {
    applyScrollPolicy({ restoreScroll });
  }
  updateMobileNavState();
}

function loadChapterIndex(chapterFolder, restoreScroll = false) {
  saveCurrentScrollPosition();
  const ch = state.index?.chapters.find((c) => c.folder === chapterFolder);
  if (!ch) return;

  state.view = 'reader';
  state.currentPath = `__index__/${chapterFolder}`;
  state.currentChapter = chapterFolder;
  state.currentContent = '';

  setBreadcrumb([
    { label: `Ch ${ch.id}`, folder: ch.folder },
    { label: 'Index' },
  ]);
  el.editBtn.disabled = true;
  el.exportBtn.disabled = false;
  document.body.classList.remove('is-editing', 'is-testing');
  el.contentArea.classList.remove('editing-mode');
  if (el.homeView) el.homeView.classList.add('hidden');
  el.editorView.classList.add('hidden');
  el.readerView.classList.remove('hidden');

  const nonFlash = ch.topics.filter((t) => !t.isFlashTable);
  const html = [];

  if (nonFlash.length === 0) {
    html.push(`<p style="color:var(--muted);">No topic files in this chapter yet. Use <strong>+ New</strong> in the folder view to add one.</p>`);
  } else {
    html.push(`<div class="map-grid">`);
    for (const topic of nonFlash) {
      const subs = (topic.headings || []).map((h) => `
        <button type="button" class="map-sub-chip ${h.level === 3 ? 'is-h3' : ''}" data-rel="${escapeHtml(topic.relPath)}" data-heading="${escapeHtml(h.text)}">${escapeHtml(h.text.replace(/`[^`]+`/g, '').trim())}</button>
      `).join('');
      html.push(`
        <div class="map-chapter-card">
          <button type="button" class="map-chapter-head" data-rel="${escapeHtml(topic.relPath)}">
            <span>${escapeHtml(topic.title)}</span>
            <span class="map-topic-meta">${(topic.headings || []).length} subtopics →</span>
          </button>
          ${subs ? `<div class="map-chapter-body"><div class="map-sub-chips">${subs}</div></div>` : ''}
        </div>
      `);
    }
    html.push(`</div>`);
  }

  el.readerView.innerHTML = html.join('');

  if (window.renderMathInElement) {
    window.renderMathInElement(el.readerView, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false },
      ],
      throwOnError: false,
    });
  }
  el.readerView.querySelectorAll('.map-chapter-head[data-rel]').forEach((btn) => {
    btn.onclick = () => loadFile(btn.dataset.rel, chapterFolder);
  });
  el.readerView.querySelectorAll('.map-sub-chip[data-rel]').forEach((btn) => {
    btn.onclick = () => loadFile(btn.dataset.rel, chapterFolder, btn.dataset.heading);
  });

  setSubpageBar({
    title: `Ch ${ch.id} — Map`,
    onBack: () => loadChapterFolder(ch.folder, true, 'notes', true),
    showFlash: false,
    showEdit: false,
    showPrint: true,
  });
  renderSidebar();
  updateMobileNavState();
  applyScrollPolicy({ restoreScroll });
}

async function loadChapterTricks(chapterFolder, restoreScroll = false) {
  saveCurrentScrollPosition();
  const res = await fetch(`/api/chapter-tricks?chapter=${encodeURIComponent(chapterFolder)}`);
  const data = await res.json();
  if (data.error) {
    showToast(data.error);
    return;
  }

  state.view = 'reader';
  state.currentPath = `__tricks__/${chapterFolder}`;
  state.currentChapter = chapterFolder;
  state.currentContent = String(data.content || '')
    .replace(/^#\s+[^\n]*All Tricks[^\n]*\n+(?:>\s*[^\n]*\n+)*(?:---\s*\n+)?/i, '')
    .trim();

  const chObj = state.index?.chapters?.find((c) => c.folder === chapterFolder);
  setBreadcrumb([
    { label: chObj ? `Ch ${chObj.id}` : chapterFolder, folder: chapterFolder },
    { label: `Tricks (${data.totalTricks})` },
  ]);
  el.editBtn.disabled = true;
  el.exportBtn.disabled = false;

  if (el.homeView) el.homeView.classList.add('hidden');
  el.editorView.classList.add('hidden');
  el.readerView.classList.remove('hidden');

  renderMarkdownInto(el.readerView, state.currentContent, state.currentChapter);
  setSubpageBar({
    title: chObj ? `Ch ${chObj.id} — Tricks (${data.totalTricks})` : `Tricks (${data.totalTricks})`,
    onBack: () => loadChapterFolder(chapterFolder, true, 'notes', true),
    showFlash: false,
    showEdit: false,
    showPrint: true,
  });
  renderSidebar();
  updateMobileNavState();
  applyScrollPolicy({ restoreScroll });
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

if (el.tagFilters) {
  el.tagFilters.onclick = (e) => {
    const btn = e.target.closest('.tag-pill');
    if (!btn) return;
    el.tagFilters.querySelectorAll('.tag-pill').forEach((p) => p.classList.remove('active'));
    btn.classList.add('active');
    state.activeTag = btn.dataset.tag;
    renderSidebar();
  };
}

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

const ZOOM_STEPS = [75, 85, 90, 100, 110, 125, 150, 175];
let pageZoomPct = (() => {
  try {
    const saved = parseInt(localStorage.getItem('tgt-page-zoom') || '100', 10);
    return ZOOM_STEPS.includes(saved) ? saved : 100;
  } catch { return 100; }
})();

function syncZoomUI() {
  document.querySelectorAll('.more-zoom-pct').forEach((b) => { b.textContent = `${pageZoomPct}%`; });
  document.querySelectorAll('[data-zoom-act="out"]').forEach((b) => { b.disabled = pageZoomPct <= ZOOM_STEPS[0]; });
  document.querySelectorAll('[data-zoom-act="in"]').forEach((b) => { b.disabled = pageZoomPct >= ZOOM_STEPS[ZOOM_STEPS.length - 1]; });
}

function applyPageZoom(nextPct, persist = true) {
  pageZoomPct = ZOOM_STEPS.includes(nextPct) ? nextPct : 100;
  if (el.readerView) {
    el.readerView.style.zoom = pageZoomPct === 100 ? '' : String(pageZoomPct / 100);
  }
  if (persist) {
    try { localStorage.setItem('tgt-page-zoom', String(pageZoomPct)); } catch {}
  }
  syncZoomUI();
}

document.addEventListener('click', (e) => {
  const zoomBtn = e.target.closest('[data-zoom-act]');
  if (!zoomBtn) return;
  const act = zoomBtn.dataset.zoomAct;
  const idx = ZOOM_STEPS.indexOf(pageZoomPct);
  if (act === 'in' && idx < ZOOM_STEPS.length - 1) applyPageZoom(ZOOM_STEPS[idx + 1]);
  else if (act === 'out' && idx > 0) applyPageZoom(ZOOM_STEPS[idx - 1]);
  else if (act === 'reset') applyPageZoom(100);
}, true);

applyPageZoom(pageZoomPct, false);

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('tgt-theme', theme);
  if (el.themeColorMeta) {
    el.themeColorMeta.setAttribute('content', theme === 'light' ? '#fafaf9' : '#141518');
  }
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
  if (el.moreMenu) el.moreMenu.onclick = (e) => e.stopPropagation();
  document.addEventListener('click', () => el.moreMenu.classList.add('hidden'));
  if (el.mobileFlashBtn) el.mobileFlashBtn.onclick = () => { el.moreMenu.classList.add('hidden'); el.flashModeBtn.click(); };
  el.mobileEditBtn.onclick = () => { el.moreMenu.classList.add('hidden'); openEditor(); };
  el.mobilePrintBtn.onclick = () => { el.moreMenu.classList.add('hidden'); el.printBtn.click(); };
  if (el.menuImportBtn) el.menuImportBtn.onclick = () => { el.moreMenu.classList.add('hidden'); openImportFlow(); };
  if (el.menuExportMdBtn) el.menuExportMdBtn.onclick = () => { el.moreMenu.classList.add('hidden'); exportSingleMarkdown(state.currentPath, state.currentContent); };
  if (el.menuExportHtmlBtn) el.menuExportHtmlBtn.onclick = () => { el.moreMenu.classList.add('hidden'); exportSingleHtml(state.currentPath, state.currentContent); };
  if (el.menuExportChapterZipBtn) el.menuExportChapterZipBtn.onclick = () => { el.moreMenu.classList.add('hidden'); exportChapterMarkdownZip(state.currentChapter); };
  if (el.menuExportChapterHtmlBtn) el.menuExportChapterHtmlBtn.onclick = () => { el.moreMenu.classList.add('hidden'); exportChapterHtml(state.currentChapter); };
  if (el.menuRenameBtn) el.menuRenameBtn.onclick = () => { el.moreMenu.classList.add('hidden'); renameFileFlow(state.currentPath); };
  if (el.menuDeleteBtn) el.menuDeleteBtn.onclick = () => { el.moreMenu.classList.add('hidden'); deleteFileFlow(state.currentPath); };
}

// Local-First Per-File & Global Undo/Redo History (Zero network calls until Save)
const perFileHistory = new Map();
const globalHistory = { undo: [], redo: [] };
let historyDebounceTimer = null;

function getFileHistory(path, initialContent = '') {
  if (!perFileHistory.has(path)) {
    perFileHistory.set(path, { undo: [], redo: [], lastSnapshot: initialContent });
  }
  return perFileHistory.get(path);
}

function updateUndoRedoButtons() {
  if (!el.undoBtn || !el.redoBtn) return;
  const fh = state.currentPath ? perFileHistory.get(state.currentPath) : null;
  const canUndo = (fh && fh.undo.length > 0) || globalHistory.undo.length > 0;
  const canRedo = (fh && fh.redo.length > 0) || globalHistory.redo.length > 0;
  el.undoBtn.disabled = !canUndo;
  el.redoBtn.disabled = !canRedo;
}

function recordEditSnapshot(path, nextContent) {
  if (!path) return;
  const fh = getFileHistory(path, state.currentContent);
  if (nextContent === fh.lastSnapshot) return;
  fh.undo.push(fh.lastSnapshot);
  if (fh.undo.length > 100) fh.undo.shift();
  fh.redo = [];
  globalHistory.undo.push({ path, before: fh.lastSnapshot, after: nextContent });
  if (globalHistory.undo.length > 150) globalHistory.undo.shift();
  globalHistory.redo = [];
  fh.lastSnapshot = nextContent;
  try { localStorage.setItem(`tgt-draft:${path}`, nextContent); } catch {}
  updateUndoRedoButtons();
}

async function applyHistoryValue(targetPath, value) {
  if (targetPath !== state.currentPath) {
    await loadFile(targetPath, null, null, true);
    openEditor();
  }
  const fh = getFileHistory(targetPath, value);
  fh.lastSnapshot = value;
  el.editorTextarea.value = value;
  try { localStorage.setItem(`tgt-draft:${targetPath}`, value); } catch {}
  renderMarkdownInto(el.editorPreview, value, state.currentChapter);
  updateUndoRedoButtons();
}

async function performUndo() {
  const path = state.currentPath;
  const fh = path ? perFileHistory.get(path) : null;
  if (fh && fh.undo.length > 0) {
    const prev = fh.undo.pop();
    fh.redo.push(el.editorTextarea.value);
    globalHistory.redo.push({ path, before: prev, after: el.editorTextarea.value });
    await applyHistoryValue(path, prev);
    return;
  }
  while (globalHistory.undo.length > 0) {
    const entry = globalHistory.undo.pop();
    globalHistory.redo.push(entry);
    await applyHistoryValue(entry.path, entry.before);
    showToast(`Undid edit in ${entry.path}`);
    return;
  }
}

async function performRedo() {
  const path = state.currentPath;
  const fh = path ? perFileHistory.get(path) : null;
  if (fh && fh.redo.length > 0) {
    const next = fh.redo.pop();
    fh.undo.push(el.editorTextarea.value);
    globalHistory.undo.push({ path, before: el.editorTextarea.value, after: next });
    await applyHistoryValue(path, next);
    return;
  }
  while (globalHistory.redo.length > 0) {
    const entry = globalHistory.redo.pop();
    globalHistory.undo.push(entry);
    await applyHistoryValue(entry.path, entry.after);
    showToast(`Redid edit in ${entry.path}`);
    return;
  }
}

function openEditor() {
  if (!state.currentPath || el.editBtn.disabled) return;
  let initialText = state.currentContent;
  try {
    const draft = localStorage.getItem(`tgt-draft:${state.currentPath}`);
    const draftBase = localStorage.getItem(`tgt-draft-base:${state.currentPath}`) || '';
    if (draft !== null && draft !== state.currentContent) {
      const isStale = draftBase && state.currentUpdatedAt && draftBase !== state.currentUpdatedAt;
      if (!isStale || confirm('This file was updated on the server since your unsaved draft was created.\n\nClick OK to restore your older draft, or Cancel to edit the latest server version.')) {
        initialText = draft;
        showToast('Restored unsaved local draft');
      }
    }
    localStorage.setItem(`tgt-draft-base:${state.currentPath}`, state.currentUpdatedAt || '');
  } catch {}
  getFileHistory(state.currentPath, initialText);
  el.editorTextarea.value = initialText;
  if (el.editorFileLabel) el.editorFileLabel.textContent = state.currentPath || 'Editing';
  if (el.editorSplit) el.editorSplit.classList.remove('show-preview');
  if (el.tabWriteBtn && el.tabPreviewBtn) {
    el.tabWriteBtn.classList.add('active');
    el.tabPreviewBtn.classList.remove('active');
  }
  renderMarkdownInto(el.editorPreview, initialText, state.currentChapter);
  updateUndoRedoButtons();
  document.body.classList.add('is-editing');
  el.contentArea.classList.add('editing-mode');
  if (el.homeView) el.homeView.classList.add('hidden');
  el.readerView.classList.add('hidden');
  el.editorView.classList.remove('hidden');
}

el.editBtn.onclick = openEditor;
if (el.undoBtn) el.undoBtn.onclick = performUndo;
if (el.redoBtn) el.redoBtn.onclick = performRedo;

el.editorTextarea.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && !e.altKey) {
    const k = e.key.toLowerCase();
    if (k === 'z' && !e.shiftKey) {
      e.preventDefault();
      performUndo();
    } else if (k === 'y' || (k === 'z' && e.shiftKey)) {
      e.preventDefault();
      performRedo();
    }
  }
});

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
  const val = el.editorTextarea.value;
  renderMarkdownInto(el.editorPreview, val, state.currentChapter);
  clearTimeout(historyDebounceTimer);
  const activePath = state.currentPath;
  historyDebounceTimer = setTimeout(() => recordEditSnapshot(activePath, val), 350);
};

async function insertUploadedImage(file) {
  if (!file || !file.type.startsWith('image/')) {
    showToast('Please select an image file (.png, .jpg, .webp, .svg)');
    return;
  }
  const chapter = state.currentChapter;
  if (!chapter) {
    showToast('Open a chapter topic to attach images');
    return;
  }
  const dataUrl = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
  const extMatch = (file.name.match(/\.(png|jpe?g|webp|svg)$/i) || ['.png'])[0].toLowerCase();
  const baseName = file.name.replace(/\.[^.]+$/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 32) || 'diagram';
  const stagedName = `local-${Date.now()}-${baseName}${extMatch}`;
  pendingImages.set(stagedName, { chapter, filename: file.name, dataUrl });

  const mdSnippet = `\n![${baseName}|w=75%|align=center](./assets/${stagedName})\n`;
  const ta = el.editorTextarea;
  const start = ta.selectionStart ?? ta.value.length;
  const end = ta.selectionEnd ?? ta.value.length;
  ta.value = ta.value.slice(0, start) + mdSnippet + ta.value.slice(end);
  recordEditSnapshot(state.currentPath, ta.value);
  renderMarkdownInto(el.editorPreview, ta.value, state.currentChapter);
  showToast('Image staged locally (click Save to sync)');
}

if (el.uploadImgBtn && el.imageFileInput) {
  el.uploadImgBtn.onclick = () => el.imageFileInput.click();
  el.imageFileInput.onchange = async () => {
    const file = el.imageFileInput.files?.[0];
    if (file) await insertUploadedImage(file);
    el.imageFileInput.value = '';
  };
}

if (el.editorSplit) {
  el.editorSplit.addEventListener('dragover', (e) => {
    e.preventDefault();
    el.editorSplit.classList.add('drag-over');
  });
  el.editorSplit.addEventListener('dragleave', () => {
    el.editorSplit.classList.remove('drag-over');
  });
  el.editorSplit.addEventListener('drop', async (e) => {
    e.preventDefault();
    el.editorSplit.classList.remove('drag-over');
    const file = e.dataTransfer?.files?.[0];
    if (file) await insertUploadedImage(file);
  });
}

el.editorTextarea.addEventListener('paste', async (e) => {
  const items = [...(e.clipboardData?.items || [])];
  const imgItem = items.find((it) => it.type.startsWith('image/'));
  if (imgItem) {
    e.preventDefault();
    const file = imgItem.getAsFile();
    if (file) await insertUploadedImage(file);
  }
});

if (el.readerView && el.imgLightbox && el.lightboxBody) {
  el.readerView.addEventListener('click', (e) => {
    const frame = e.target.closest('.diagram-frame');
    const img = e.target.closest('img');
    if (frame) {
      el.lightboxBody.innerHTML = frame.innerHTML;
      el.imgLightbox.classList.remove('hidden');
    } else if (img) {
      el.lightboxBody.innerHTML = `<img src="${img.src}" alt="${escapeHtml(img.alt)}" />`;
      el.imgLightbox.classList.remove('hidden');
    }
  });
  el.closeLightboxBtn.onclick = () => el.imgLightbox.classList.add('hidden');
  el.imgLightbox.onclick = (e) => {
    if (e.target === el.imgLightbox) el.imgLightbox.classList.add('hidden');
  };
}

el.cancelEditBtn.onclick = () => {
  clearTimeout(historyDebounceTimer);
  try { localStorage.removeItem(`tgt-draft:${state.currentPath}`); } catch {}
  document.body.classList.remove('is-editing', 'is-testing');
  el.contentArea.classList.remove('editing-mode');
  el.editorView.classList.add('hidden');
  el.readerView.classList.remove('hidden');
};

el.saveEditBtn.onclick = async () => {
  clearTimeout(historyDebounceTimer);
  const origLabel = el.saveEditBtn.textContent;
  el.saveEditBtn.disabled = true;
  el.saveEditBtn.textContent = 'Saving...';
  try {
    let content = el.editorTextarea.value;
    // Upload any locally staged images referenced in this note (only on explicit Save)
    for (const [stagedName, imgObj] of [...pendingImages.entries()]) {
      if (!content.includes(stagedName)) {
        pendingImages.delete(stagedName);
        continue;
      }
      const upRes = await fetch('/api/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chapter: imgObj.chapter, filename: imgObj.filename, dataUrl: imgObj.dataUrl }),
      });
      const upData = await upRes.json();
      if (!upRes.ok || !upData.ok) {
        throw new Error(upData.error || 'Image upload failed');
      }
      content = content.split(`./assets/${stagedName}`).join(`./assets/${upData.filename}`);
      pendingImages.delete(stagedName);
    }

    el.editorTextarea.value = content;
    recordEditSnapshot(state.currentPath, content);

    let res = await fetch('/api/file', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        path: state.currentPath,
        content,
        expectedUpdatedAt: state.currentUpdatedAt || '',
      }),
    });
    let data = await res.json();
    if (res.status === 409 && data.conflict) {
      const overwrite = confirm(
        'Conflict detected: this file was modified on another device while you were editing.\n\nClick OK to overwrite the server with your changes, or Cancel to keep your local draft and load the latest server version.'
      );
      if (overwrite) {
        res = await fetch('/api/file', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ path: state.currentPath, content, forceOverwrite: true }),
        });
        data = await res.json();
      } else {
        if (typeof data.serverContent === 'string') {
          state.currentContent = data.serverContent;
          state.currentUpdatedAt = data.serverUpdatedAt || '';
          setCachedFile(state.currentPath, data.serverContent);
          if (state.currentUpdatedAt) {
            try { localStorage.setItem(`tgt-cache:file-meta:${state.currentPath}`, String(state.currentUpdatedAt)); } catch {}
          }
          document.body.classList.remove('is-editing');
          el.contentArea.classList.remove('editing-mode');
          el.editorView.classList.add('hidden');
          el.readerView.classList.remove('hidden');
          renderMarkdownInto(el.readerView, state.currentContent, state.currentChapter);
          updateMobileNavState();
        }
        showToast('Loaded latest server version (your draft is preserved locally)');
        return;
      }
    }
    if (!res.ok || !data.ok) {
      throw new Error(data.error || 'Failed to save file');
    }

    try {
      localStorage.removeItem(`tgt-draft:${state.currentPath}`);
      localStorage.removeItem(`tgt-draft-base:${state.currentPath}`);
    } catch {}
    const savedContent = typeof data.content === 'string' ? data.content : content;
    state.currentContent = savedContent;
    if (data.updatedAt) {
      state.currentUpdatedAt = data.updatedAt;
      try { localStorage.setItem(`tgt-cache:file-meta:${state.currentPath}`, String(data.updatedAt)); } catch {}
    }
    el.editorTextarea.value = savedContent;
    if (data.index) {
      state.index = data.index;
      setCachedIndex(data.index);
    }
    setCachedFile(state.currentPath, savedContent);

    document.body.classList.remove('is-editing', 'is-testing');
    el.contentArea.classList.remove('editing-mode');
    el.editorView.classList.add('hidden');
    if (el.homeView) el.homeView.classList.add('hidden');
    el.readerView.classList.remove('hidden');
    renderMarkdownInto(el.readerView, savedContent, state.currentChapter);
    renderSidebar();
    showToast(data.mirroredCount > 0 ? `Saved & mirrored ${data.mirroredCount} image(s)!` : 'Saved & synced!');
  } catch (err) {
    showToast(err.message || 'Save failed — local draft preserved');
  } finally {
    el.saveEditBtn.disabled = false;
    el.saveEditBtn.textContent = origLabel;
  }
};

async function renameFileFlow(relPath, currentTitle = '') {
  if (!relPath || !relPath.includes('/') || relPath.startsWith('__')) return;
  const cleanCurrent = currentTitle || relPath.split('/').pop().replace(/^\d+-/, '').replace(/\.md$/i, '');
  const nextTitle = prompt('Enter new file title:', cleanCurrent);
  if (!nextTitle || !nextTitle.trim()) return;
  try {
    const res = await fetch('/api/file/rename', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ oldPath: relPath, newTitle: nextTitle.trim() }),
    });
    const data = await res.json();
    if (!res.ok || data.error) {
      showToast(data.error || 'Rename failed');
      return;
    }
    try { localStorage.removeItem(`tgt-cache:file:${relPath}`); } catch {}
    if (data.content) setCachedFile(data.relPath, data.content);
    state.index = data.index;
    setCachedIndex(data.index);
    renderSidebar();
    if (state.currentPath === relPath) {
      await loadFile(data.relPath, state.currentChapter, null, true, true);
    } else if (state.currentChapter) {
      loadChapterFolder(state.currentChapter, false);
    }
    showToast('File renamed');
  } catch {
    showToast('Rename failed');
  }
}

async function deleteFileFlow(relPath, currentTitle = '') {
  if (!relPath || !relPath.includes('/') || relPath.startsWith('__')) return;
  const label = currentTitle || relPath.split('/').pop();
  if (!confirm(`Delete "${label}"? This cannot be undone.`)) return;
  try {
    const res = await fetch(`/api/file?path=${encodeURIComponent(relPath)}`, { method: 'DELETE' });
    const data = await res.json();
    if (!res.ok || data.error) {
      showToast(data.error || 'Delete failed');
      return;
    }
    try { localStorage.removeItem(`tgt-cache:file:${relPath}`); } catch {}
    state.index = data.index;
    setCachedIndex(data.index);
    renderSidebar();
    if (state.currentPath === relPath) {
      if (state.currentChapter) loadChapterFolder(state.currentChapter, true);
      else showHome(true);
    } else if (state.currentChapter) {
      loadChapterFolder(state.currentChapter, false);
    }
    showToast('File deleted');
  } catch {
    showToast('Delete failed');
  }
}

if (el.menuSyncBtn) {
  el.menuSyncBtn.onclick = async () => {
    el.moreMenu?.classList.add('hidden');
    el.menuSyncBtn.disabled = true;
    try {
      const res = await fetch('/api/index');
      const idx = await res.json();
      invalidateChangedFiles(idx);
      state.index = idx;
      setCachedIndex(idx);
      renderSidebar();
      if (state.view === 'home') renderHome();
      else if (state.currentPath && !state.currentPath.startsWith('__')) {
        await loadFile(state.currentPath, state.currentChapter, null, false, true);
      }
      showToast('Synced from server');
    } catch {
      showToast('Sync failed');
    } finally {
      el.menuSyncBtn.disabled = false;
    }
  };
}

el.printBtn.onclick = () => window.print();

el.exportBtn.onclick = () => {
  if (!state.currentChapter) return;
  exportChapterHtml(state.currentChapter);
};

// ===== Secure File Import (.md / .html) & Full Markdown/HTML/ZIP Export =====
const importContext = { chapter: null, kind: 'note' };

function triggerDownload(filename, blob) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    a.remove();
    URL.revokeObjectURL(url);
  }, 500);
}

async function fetchNoteContentForExport(relPath) {
  const cached = getCachedFile(relPath);
  if (cached !== null) return cached;
  const res = await fetch(`/api/file?path=${encodeURIComponent(relPath)}`);
  if (!res.ok) throw new Error(`Failed to fetch ${relPath}`);
  const data = await res.json();
  const content = String(data.content || '');
  setCachedFile(relPath, content);
  return content;
}

async function exportSingleMarkdown(relPath, contentOverride = null) {
  if (!relPath || relPath.startsWith('__')) return;
  try {
    const content = contentOverride !== null ? String(contentOverride) : await fetchNoteContentForExport(relPath);
    const base = relPath.split('/').pop() || 'note.md';
    const filename = base.endsWith('.md') ? base : `${base}.md`;
    triggerDownload(filename, new Blob([content], { type: 'text/markdown;charset=utf-8' }));
    showToast(`Exported ${filename}`);
  } catch (err) {
    showToast(err.message || 'Export failed');
  }
}

function buildStandaloneHtmlDocument(title, sections) {
  const bodyHtml = sections.map((sec) => {
    const rawHtml = typeof marked !== 'undefined' ? marked.parse(sec.md || '') : `<pre>${escapeHtml(sec.md || '')}</pre>`;
    return `<section class="export-section">${rawHtml}</section>`;
  }).join('\n');
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)} — TGT Math Notebook</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" />
  <style>
    :root { --bg: #ffffff; --surface: #f8fafc; --border: #e2e8f0; --text: #0f172a; --accent: #0284c7; }
    * { box-sizing: border-box; }
    body { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); max-width: 900px; margin: 0 auto; padding: 20px; line-height: 1.65; }
    h1, h2, h3 { color: var(--accent); margin-top: 1.4em; }
    table { width: 100%; border-collapse: collapse; margin: 14px 0; font-size: 0.94rem; }
    th, td { border: 1px solid var(--border); padding: 9px 11px; text-align: left; }
    th { background: var(--surface); font-weight: 600; }
    details { background: var(--surface); border: 1px solid var(--border); border-radius: 10px; padding: 10px 14px; margin: 12px 0; }
    summary { cursor: pointer; font-weight: 600; color: #059669; }
    img, svg { max-width: 100%; height: auto; border-radius: 8px; }
    .export-section { border-bottom: 1px solid var(--border); padding-bottom: 24px; margin-bottom: 28px; }
    .export-section:last-child { border-bottom: none; }
    code { background: var(--surface); padding: 2px 6px; border-radius: 4px; font-size: 0.9em; }
    pre { background: var(--surface); padding: 12px; border-radius: 8px; overflow-x: auto; }
  </style>
</head>
<body>
  ${bodyHtml}
  <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"><\/script>
  <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js" onload="renderMathInElement(document.body,{delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}],throwOnError:false});"><\/script>
</body>
</html>`;
}

async function exportSingleHtml(relPath, contentOverride = null) {
  if (!relPath || relPath.startsWith('__')) return;
  try {
    const content = contentOverride !== null ? String(contentOverride) : await fetchNoteContentForExport(relPath);
    const base = (relPath.split('/').pop() || 'note').replace(/\.md$/i, '');
    const titleMatch = content.match(/^#\s+(.+)$/m);
    const title = titleMatch ? titleMatch[1].trim() : base;
    const html = buildStandaloneHtmlDocument(title, [{ file: base, md: content }]);
    triggerDownload(`${base}.html`, new Blob([html], { type: 'text/html;charset=utf-8' }));
    showToast(`Exported ${base}.html`);
  } catch (err) {
    showToast(err.message || 'HTML export failed');
  }
}

async function exportChapterHtml(chapterFolder) {
  const ch = state.index?.chapters?.find((c) => c.folder === chapterFolder);
  if (!ch) return;
  try {
    showToast('Preparing Chapter HTML...');
    const sections = [];
    for (const t of ch.topics) {
      const md = await fetchNoteContentForExport(t.relPath);
      sections.push({ file: t.file, md });
    }
    const html = buildStandaloneHtmlDocument(`Ch ${ch.id} — ${ch.title}`, sections);
    triggerDownload(`${ch.folder}.html`, new Blob([html], { type: 'text/html;charset=utf-8' }));
    showToast(`Exported ${ch.folder}.html`);
  } catch (err) {
    showToast(err.message || 'Chapter HTML export failed');
  }
}

/** Zero-dependency Store-mode ZIP builder for exporting a full chapter + all its .md files. */
function buildZipBlob(entries) {
  const crcTable = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    crcTable[i] = c >>> 0;
  }
  const crc32 = (bytes) => {
    let c = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) c = crcTable[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  };
  const enc = new TextEncoder();
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBytes = enc.encode(entry.name);
    const dataBytes = enc.encode(entry.content);
    const crc = crc32(dataBytes);

    const lh = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(lh.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(8, 0, true); // Store (no compression)
    lv.setUint32(14, crc, true);
    lv.setUint32(18, dataBytes.length, true);
    lv.setUint32(22, dataBytes.length, true);
    lv.setUint16(26, nameBytes.length, true);
    lh.set(nameBytes, 30);
    localParts.push(lh, dataBytes);

    const ch = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(ch.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(10, 0, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, dataBytes.length, true);
    cv.setUint32(24, dataBytes.length, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint32(42, offset, true);
    ch.set(nameBytes, 46);
    centralParts.push(ch);

    offset += lh.length + dataBytes.length;
  }

  const centralSize = centralParts.reduce((s, p) => s + p.length, 0);
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(8, entries.length, true);
  ev.setUint16(10, entries.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);

  return new Blob([...localParts, ...centralParts, eocd], { type: 'application/zip' });
}

async function exportChapterMarkdownZip(chapterFolder) {
  const ch = state.index?.chapters?.find((c) => c.folder === chapterFolder);
  if (!ch) return;
  try {
    showToast('Bundling chapter Markdown files...');
    const entries = [];
    for (const t of ch.topics) {
      const md = await fetchNoteContentForExport(t.relPath);
      entries.push({ name: `${ch.folder}/${t.file}`, content: md });
    }
    const zipBlob = buildZipBlob(entries);
    triggerDownload(`${ch.folder}.zip`, zipBlob);
    showToast(`Exported ${ch.folder}.zip (${entries.length} files)`);
  } catch (err) {
    showToast(err.message || 'Chapter ZIP export failed');
  }
}

function sanitizeMarkdownClient(raw) {
  let stripped = 0;
  const count = (str, re, rep = '') => str.replace(re, () => { stripped += 1; return rep; });
  let clean = String(raw || '');
  clean = count(clean, /<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  clean = count(clean, /<\/?script\b[^>]*>/gi, '');
  clean = count(clean, /<iframe\b[^>]*>[\s\S]*?<\/iframe>/gi, '');
  clean = count(clean, /<object\b[^>]*>[\s\S]*?<\/object>/gi, '');
  clean = count(clean, /<applet\b[^>]*>[\s\S]*?<\/applet>/gi, '');
  clean = count(clean, /<\/?(?:iframe|object|embed|applet|base|foreignObject)\b[^>]*>/gi, '');
  clean = count(clean, /\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '');
  clean = count(clean, /(href|src|action|formaction)\s*=\s*(["'])\s*(?:javascript|vbscript|data:text\/html)[^"']*\2/gi, '$1="#"');
  return { content: clean.trim(), stripped };
}

function sanitizeAndConvertHtmlToMarkdown(rawHtml, fallbackTitle) {
  const doc = new DOMParser().parseFromString(rawHtml, 'text/html');
  let stripped = 0;
  const blockedTags = 'script,iframe,object,embed,applet,form,input,button,textarea,select,base,meta,link,style,noscript,template,foreignObject';
  doc.querySelectorAll(blockedTags).forEach((node) => {
    stripped += 1;
    node.remove();
  });
  doc.querySelectorAll('*').forEach((node) => {
    for (const attr of Array.from(node.attributes)) {
      const name = attr.name.toLowerCase();
      const val = String(attr.value || '').trim();
      if (name.startsWith('on')) {
        node.removeAttribute(attr.name);
        stripped += 1;
      } else if (['href', 'src', 'action', 'formaction', 'xlink:href'].includes(name)) {
        if (/^(?:javascript|vbscript|data:(?!image\/(?:png|jpeg|jpg|webp)\b))/i.test(val)) {
          node.removeAttribute(attr.name);
          stripped += 1;
        }
      }
    }
  });

  const inlineText = (node) => {
    if (node.nodeType === Node.TEXT_NODE) return node.textContent || '';
    if (node.nodeType !== Node.ELEMENT_NODE) return '';
    const tag = node.tagName.toLowerCase();
    const inner = Array.from(node.childNodes).map(inlineText).join('');
    if (tag === 'br') return '\n';
    if (tag === 'strong' || tag === 'b') return inner.trim() ? `**${inner.trim()}**` : '';
    if (tag === 'em' || tag === 'i') return inner.trim() ? `*${inner.trim()}*` : '';
    if (tag === 'code' && node.parentElement?.tagName.toLowerCase() !== 'pre') return `\`${inner.replace(/`/g, '')}\``;
    if (tag === 'a') {
      const href = node.getAttribute('href') || '';
      return href && !href.startsWith('#blocked') ? `[${inner.trim() || href}](${href})` : inner;
    }
    if (tag === 'img') {
      const src = node.getAttribute('src') || '';
      const alt = (node.getAttribute('alt') || 'image').replace(/[\[\]]/g, '');
      return src ? `![${alt}](${src})` : '';
    }
    return inner;
  };

  const blockToMd = (node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const t = (node.textContent || '').replace(/\s+/g, ' ').trim();
      return t ? `${t}\n\n` : '';
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return '';
    const tag = node.tagName.toLowerCase();
    if (/^h[1-6]$/.test(tag)) {
      const level = Number(tag[1]);
      return `${'#'.repeat(level)} ${inlineText(node).trim()}\n\n`;
    }
    if (tag === 'p') {
      const t = inlineText(node).trim();
      return t ? `${t}\n\n` : '';
    }
    if (tag === 'pre') {
      return `\`\`\`\n${(node.textContent || '').trim()}\n\`\`\`\n\n`;
    }
    if (tag === 'blockquote') {
      const lines = Array.from(node.childNodes).map(blockToMd).join('').trim().split('\n');
      return `${lines.map((l) => `> ${l}`).join('\n')}\n\n`;
    }
    if (tag === 'ul' || tag === 'ol') {
      const items = Array.from(node.children).filter((c) => c.tagName.toLowerCase() === 'li');
      return items.map((li, idx) => `${tag === 'ol' ? `${idx + 1}.` : '-'} ${inlineText(li).trim()}`).join('\n') + '\n\n';
    }
    if (tag === 'table') {
      const rows = Array.from(node.querySelectorAll('tr')).map((tr) =>
        Array.from(tr.children).map((cell) => inlineText(cell).replace(/\|/g, '\\|').replace(/\s+/g, ' ').trim())
      ).filter((r) => r.length > 0);
      if (!rows.length) return '';
      const cols = Math.max(...rows.map((r) => r.length));
      const padRow = (r) => `| ${Array.from({ length: cols }, (_, i) => r[i] || '').join(' | ')} |`;
      const sep = `| ${Array.from({ length: cols }, () => '---').join(' | ')} |`;
      return [padRow(rows[0]), sep, ...rows.slice(1).map(padRow)].join('\n') + '\n\n';
    }
    if (tag === 'details') {
      const summary = node.querySelector('summary')?.textContent?.trim() || 'Details';
      const clone = node.cloneNode(true);
      clone.querySelector('summary')?.remove();
      const body = Array.from(clone.childNodes).map(blockToMd).join('').trim();
      return `<details>\n<summary>${summary}</summary>\n\n${body}\n\n</details>\n\n`;
    }
    if (tag === 'hr') return '---\n\n';
    return Array.from(node.childNodes).map(blockToMd).join('');
  };

  let md = Array.from(doc.body?.childNodes || []).map(blockToMd).join('').replace(/\n{3,}/g, '\n\n').trim();
  if (md && !/^#\s+/m.test(md)) {
    const docTitle = doc.title?.trim() || fallbackTitle;
    md = `# ${docTitle}\n\n${md}`;
  }
  return { content: md, stripped };
}

async function processImportedFiles(fileList, chapterFolder, kind = 'note') {
  const files = Array.from(fileList || []).slice(0, 20);
  if (!files.length) return;
  if (!chapterFolder) {
    showToast('Please select a target chapter first');
    return;
  }

  let imported = 0;
  let totalStripped = 0;
  let lastRelPath = null;
  const rejected = [];

  for (const file of files) {
    const ext = (file.name.split('.').pop() || '').toLowerCase();
    if (!['md', 'markdown', 'txt', 'html', 'htm'].includes(ext)) {
      rejected.push(`${file.name} (unsupported type)`);
      continue;
    }
    if (file.size > 2 * 1024 * 1024) {
      rejected.push(`${file.name} (> 2 MB)`);
      continue;
    }
    const rawText = await file.text();
    if (rawText.includes('\u0000') || /^(MZ\x90\x00|\x7fELF)/.test(rawText)) {
      rejected.push(`${file.name} (binary/executable blocked)`);
      continue;
    }

    const baseTitle = file.name.replace(/\.(md|markdown|txt|html|htm)$/i, '').replace(/[-_]+/g, ' ').trim() || 'Imported Note';
    const converted = (ext === 'html' || ext === 'htm')
      ? sanitizeAndConvertHtmlToMarkdown(rawText, baseTitle)
      : sanitizeMarkdownClient(rawText);
    totalStripped += converted.stripped;
    if (!converted.content.trim()) {
      rejected.push(`${file.name} (empty after sanitization)`);
      continue;
    }

    const res = await fetch('/api/import', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chapter: chapterFolder,
        filename: file.name,
        content: converted.content,
        kind,
      }),
    });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      rejected.push(`${file.name} (${data.error || 'failed'})`);
      continue;
    }
    totalStripped += Number(data.strippedCount || 0);
    state.index = data.index;
    setCachedIndex(data.index);
    setCachedFile(data.relPath, data.content);
    if (data.updatedAt) {
      try { localStorage.setItem(`tgt-cache:file-meta:${data.relPath}`, String(data.updatedAt)); } catch {}
    }
    imported += 1;
    lastRelPath = data.relPath;
  }

  if (imported > 0) {
    renderSidebar();
    if (state.currentPath === `__folder__/${chapterFolder}`) {
      loadChapterFolder(chapterFolder, false, kind === 'qbank' ? 'qbank' : 'notes');
    } else if (imported === 1 && lastRelPath) {
      loadFile(lastRelPath, chapterFolder);
    } else {
      loadChapterFolder(chapterFolder, true, kind === 'qbank' ? 'qbank' : 'notes');
    }
  }

  const notes = [];
  if (imported > 0) notes.push(`Imported ${imported} file${imported > 1 ? 's' : ''}`);
  if (totalStripped > 0) notes.push(`blocked ${totalStripped} unsafe script/event item${totalStripped > 1 ? 's' : ''}`);
  if (rejected.length > 0) notes.push(`rejected: ${rejected[0]}`);
  showToast(notes.join(' · ') || 'No files imported');
}

function openImportFlow(chapterOverride = null, kindOverride = 'note') {
  const targetChapter = chapterOverride || state.currentChapter;
  if (targetChapter) {
    importContext.chapter = targetChapter;
    importContext.kind = kindOverride;
    if (el.importFileInput) {
      el.importFileInput.value = '';
      el.importFileInput.click();
    }
    return;
  }
  const chapters = state.index?.chapters || [];
  if (!chapters.length) {
    showToast('Create a chapter first before importing');
    return;
  }
  if (el.importChapterSelect) {
    el.importChapterSelect.innerHTML = chapters
      .map((c) => `<option value="${escapeHtml(c.folder)}">Ch ${escapeHtml(c.id)} — ${escapeHtml(c.title)}</option>`)
      .join('');
  }
  if (el.importKindSelect) el.importKindSelect.value = kindOverride;
  if (el.importModal) el.importModal.classList.remove('hidden');
}

if (el.closeImportModalBtn) el.closeImportModalBtn.onclick = () => el.importModal?.classList.add('hidden');
if (el.cancelImportModalBtn) el.cancelImportModalBtn.onclick = () => el.importModal?.classList.add('hidden');
if (el.importForm) {
  el.importForm.onsubmit = (e) => {
    e.preventDefault();
    importContext.chapter = el.importChapterSelect?.value || null;
    importContext.kind = el.importKindSelect?.value || 'note';
    el.importModal?.classList.add('hidden');
    if (el.importFileInput) {
      el.importFileInput.value = '';
      el.importFileInput.click();
    }
  };
}
if (el.importFileInput) {
  el.importFileInput.onchange = async (e) => {
    const files = e.target.files;
    if (files && files.length) {
      await processImportedFiles(files, importContext.chapter, importContext.kind);
    }
    el.importFileInput.value = '';
  };
}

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
    setCachedIndex(data.index);
    el.patternModal.classList.add('hidden');
    el.patternForm.reset();
    document.getElementById('modalTags').value = '#10sec #revise';
    await loadFile(data.path, null, null, true, true);
    showToast('Pattern saved (Zero-Rewrite)');
  } else {
    showToast(data.error || 'Failed to save pattern');
  }
};

function getLastRead() {
  try {
    const raw = localStorage.getItem('tgt-last-read');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.path) return parsed;
    }
  } catch {}
  return {
    path: '01-sets-and-relations/01-sets-and-venn-diagrams.md',
    chapter: '01-sets-and-relations',
    title: '01 — Sets, Operations & Venn Diagrams',
  };
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderHome() {
  if (!el.homeView || !state.index) return;
  const chapters = state.index.chapters || [];
  const totalTopics = chapters.reduce((sum, c) => sum + c.topics.length, 0);
  const totalQbanks = chapters.filter((c) => c.topics.some((t) => t.isQuestionBank)).length;
  const lastRead = getLastRead();

  const chapterMap = new Map(chapters.map((c) => [c.id, c]));
  const assignedIds = new Set();

  const clusterSections = CHAPTER_CLUSTERS.map((cluster) => {
    const items = cluster.ids
      .map((id) => {
        assignedIds.add(id);
        return chapterMap.get(id);
      })
      .filter(Boolean);
    return { label: cluster.label, items };
  });

  const extraItems = chapters.filter((c) => !assignedIds.has(c.id));
  if (extraItems.length > 0) {
    clusterSections.push({ label: 'Additional Chapters', items: extraItems });
  }

  const clustersHtml = clusterSections
    .filter((sec) => sec.items.length > 0)
    .map((sec) => {
      const cards = sec.items
        .map((ch) => {
          const primaryTopic =
            ch.topics.find((t) => !t.isFlashTable && !t.isQuestionBank && !/compact/i.test(t.file)) ||
            ch.topics[0];
          const qbankTopic = ch.topics.find((t) => t.isQuestionBank);
          const compactTopic = ch.topics.find((t) => /compact/i.test(t.file));
          const topicCount = ch.topics.length;

          return `
            <div class="chapter-card" data-open-folder="${escapeHtml(ch.folder)}" role="button" tabindex="0">
              <div class="chapter-card-main">
                <div class="chapter-card-head">
                  <div class="chapter-card-title">${escapeHtml(ch.title)}</div>
                  <span class="chapter-count">${topicCount} ${topicCount === 1 ? 'file' : 'files'}</span>
                </div>
              </div>
              <div class="chapter-card-links">
                <button type="button" class="card-link-inline" data-open-index="${escapeHtml(ch.folder)}">Index</button>
                <button type="button" class="card-link-inline" data-open-tricks="${escapeHtml(ch.folder)}">Tricks</button>
                ${compactTopic ? `<button type="button" class="card-link-inline" data-open-file="${escapeHtml(compactTopic.relPath)}" data-chapter="${escapeHtml(ch.folder)}">Compact</button>` : ''}
                ${qbankTopic ? `<button type="button" class="card-link-inline" data-open-qbank="${escapeHtml(ch.folder)}">Q-Bank</button>` : ''}
              </div>
            </div>
          `;
        })
        .join('');

      return `
        <section class="cluster-section">
          <div class="cluster-header">
            <h2>${escapeHtml(sec.label)}</h2>
            <span class="cluster-count">${sec.items.length} chapters</span>
          </div>
          <div class="chapter-cards-grid">${cards}</div>
        </section>
      `;
    })
    .join('');

  el.homeView.innerHTML = `
    <div class="home-hero home-hero-compact">
      <div class="home-hero-text">
        <div class="home-kicker">Master Cadre Mathematics</div>
        <h1>TGT Math Notebook</h1>
      </div>
      <div class="home-meta-inline">${chapters.length} Chapters · ${totalTopics} Files · ${totalQbanks} Q-Banks</div>
    </div>

    <button class="quick-card quick-card-primary home-continue-card" data-open-file="${escapeHtml(lastRead.path)}" data-chapter="${escapeHtml(lastRead.chapter || '')}">
      <div class="home-continue-top">
        <span class="quick-card-label">Continue Studying</span>
        <span class="quick-card-sub">Resume</span>
      </div>
      <strong class="quick-card-title">${escapeHtml(lastRead.title)}</strong>
    </button>

    <div class="home-search-sticky">
      <div class="home-search-row">
        <div class="sidebar-search-wrap home-search-flex">
          <svg class="sidebar-search-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <input id="homeSearchInput" type="search" placeholder="Search chapters..." autocomplete="off" />
        </div>
        <button type="button" class="btn btn-primary home-new-ch-btn" id="homeNewChapterBtn" title="Add New Chapter" aria-label="New Chapter">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          <span>New</span>
        </button>
      </div>
    </div>

    ${clustersHtml}
  `;

  el.homeView.querySelectorAll('[data-open-file]').forEach((btn) => {
    btn.onclick = (e) => {
      e.stopPropagation();
      const path = btn.dataset.openFile;
      const ch = btn.dataset.chapter || null;
      if (path) loadFile(path, ch);
      else if (ch) loadChapterIndex(ch);
    };
  });

  el.homeView.querySelectorAll('[data-open-folder]').forEach((card) => {
    card.onclick = (e) => {
      if (e.target.closest('.card-link-inline')) return;
      loadChapterFolder(card.dataset.openFolder);
    };
    card.onkeydown = (e) => {
      if (e.target !== card) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        loadChapterFolder(card.dataset.openFolder);
      }
    };
  });

  el.homeView.querySelectorAll('[data-open-index]').forEach((btn) => {
    btn.onclick = (e) => {
      e.stopPropagation();
      loadChapterIndex(btn.dataset.openIndex);
    };
  });

  el.homeView.querySelectorAll('[data-open-tricks]').forEach((btn) => {
    btn.onclick = (e) => {
      e.stopPropagation();
      loadChapterTricks(btn.dataset.openTricks);
    };
  });

  el.homeView.querySelectorAll('[data-open-qbank]').forEach((btn) => {
    btn.onclick = (e) => {
      e.stopPropagation();
      loadChapterQbankHub(btn.dataset.openQbank);
    };
  });

  const homeNewBtn = document.getElementById('homeNewChapterBtn');
  if (homeNewBtn) homeNewBtn.onclick = () => el.newChapterBtn.click();

  const homeSearchEl = document.getElementById('homeSearchInput');
  if (homeSearchEl) {
    homeSearchEl.oninput = () => {
      const q = homeSearchEl.value.trim().toLowerCase();
      el.homeView.querySelectorAll('.cluster-section').forEach((sec) => {
        let visibleInCluster = 0;
        sec.querySelectorAll('.chapter-card').forEach((card) => {
          const match = !q || card.textContent.toLowerCase().includes(q);
          card.classList.toggle('hidden', !match);
          if (match) visibleInCluster++;
        });
        sec.classList.toggle('hidden', visibleInCluster === 0);
      });
    };
  }

  el.homeView.querySelectorAll('[data-home-tag]').forEach((btn) => {
    btn.onclick = () => {
      const tag = btn.dataset.homeTag;
      state.activeTag = tag;
      if (el.tagFilters) {
        el.tagFilters.querySelectorAll('.tag-pill').forEach((p) => {
          p.classList.toggle('active', p.dataset.tag === tag);
        });
      }
      renderSidebar();
      if (window.innerWidth <= 767) toggleSidebar(true);
      else {
        const shell = document.querySelector('.app-shell');
        shell.classList.remove('sidebar-collapsed');
      }
      showToast(`Filtered by ${tag}`);
    };
  });
}

function loadChapterFolder(chapterFolder, pushHash = true, initialTab = 'notes', restoreScroll = false) {
  saveCurrentScrollPosition();
  const ch = state.index?.chapters.find((c) => c.folder === chapterFolder);
  if (!ch) return;

  state.view = 'reader';
  state.currentPath = `__folder__/${chapterFolder}`;
  state.currentChapter = chapterFolder;
  state.currentContent = '';

  if (pushHash) setAppHash(`#folder=${encodeURIComponent(chapterFolder)}`);

  setBreadcrumb([
    { label: 'Home', home: true },
    { label: `Ch ${ch.id} — ${ch.title}` },
  ]);
  el.editBtn.disabled = true;
  el.exportBtn.disabled = false;
  document.body.classList.remove('is-editing', 'is-qbank', 'is-testing');
  el.contentArea.classList.remove('editing-mode');
  if (el.homeView) el.homeView.classList.add('hidden');
  el.editorView.classList.add('hidden');
  el.readerView.classList.remove('hidden');

  const noteTopics = ch.topics.filter((t) => !t.isQuestionBank);
  const qbankTopics = ch.topics.filter((t) => t.isQuestionBank);

  const renderFolderCards = (items, isQbankTab) => items.map((t) => {
    const subCount = (t.headings || []).length;
    const qCount = typeof t.questionCount === 'number' ? t.questionCount : 0;
    const metaLabel = isQbankTab
      ? `${qCount} ${qCount === 1 ? 'question' : 'questions'}`
      : `${subCount} ${subCount === 1 ? 'section' : 'sections'}`;
    const cleanTitle = t.title.replace(/^(?:Chapter\s+\d+:\s*|\d{1,3}\s*[—–\-.:]\s*)/i, '').trim() || t.title;
    return `
      <div class="folder-item" data-rel="${escapeHtml(t.relPath)}" role="button" tabindex="0">
        <div class="folder-item-top">
          <div class="folder-item-title">${escapeHtml(cleanTitle)}</div>
          <div class="folder-item-menu-wrap">
            <button type="button" class="folder-action-btn folder-item-more-btn" title="Options" aria-label="Options for ${escapeHtml(cleanTitle)}">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="5" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="19" r="1.4" fill="currentColor"/></svg>
            </button>
            <div class="folder-item-menu hidden">
              <button type="button" class="more-item" data-export-md-rel="${escapeHtml(t.relPath)}">Export (.md)</button>
              <button type="button" class="more-item" data-export-html-rel="${escapeHtml(t.relPath)}">Export (.html)</button>
              <button type="button" class="more-item" data-rename-rel="${escapeHtml(t.relPath)}" data-title="${escapeHtml(cleanTitle)}">Rename</button>
              <button type="button" class="more-item more-item-danger" data-delete-rel="${escapeHtml(t.relPath)}" data-title="${escapeHtml(cleanTitle)}">Delete</button>
            </div>
          </div>
        </div>
        <div class="folder-item-bottom">
          <span class="folder-item-meta">${metaLabel}</span>
        </div>
      </div>
    `;
  }).join('');

  el.readerView.innerHTML = `
    <div class="folder-header-card">
      <div class="folder-title-row">
        <svg class="folder-title-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/></svg>
        <h1>${escapeHtml(ch.title)}</h1>
      </div>
      <div class="folder-header-actions folder-header-actions-right">
        <button type="button" class="btn folder-pill-btn" id="folderIndexBtn">Map</button>
        <button type="button" class="btn folder-pill-btn" id="folderTricksBtn">Tricks</button>
      </div>
    </div>
    <div class="folder-tabs-row">
      <div class="folder-tabs" role="tablist">
        <button type="button" class="folder-tab ${initialTab === 'notes' ? 'active' : ''}" id="tabFolderNotes">Notes (${noteTopics.length})</button>
        <button type="button" class="folder-tab ${initialTab === 'qbank' ? 'active' : ''}" id="tabFolderQbank">Questions (${qbankTopics.length})</button>
      </div>
      <button type="button" class="btn btn-primary" id="folderSmartNewBtn">+ New</button>
    </div>
    <div id="folderNotesPane" class="${initialTab === 'notes' ? '' : 'hidden'}">
      <div class="folder-list">${renderFolderCards(noteTopics, false) || '<p>No notes in this chapter yet.</p>'}</div>
    </div>
    <div id="folderQbankPane" class="${initialTab === 'qbank' ? '' : 'hidden'}">
      <div style="margin-bottom:12px;display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap;">
        <button type="button" class="btn btn-ghost" id="folderCustomTestBtn">Custom Test</button>
        <button type="button" class="btn btn-ghost" id="folderMistakesBtn">Mistakes &amp; Analytics</button>
        <button type="button" class="btn btn-ghost" id="folderGlobalQbankBtn">Show Global Question Bank</button>
      </div>
      <div class="folder-list">${renderFolderCards(qbankTopics, true) || '<p>No question bank files in this chapter yet.</p>'}</div>
    </div>
  `;

  el.readerView.querySelectorAll('.folder-item[data-rel]').forEach((card) => {
    card.onclick = (e) => {
      if (e.target.closest('.folder-item-menu-wrap')) return;
      loadFile(card.dataset.rel, ch.folder);
    };
    card.onkeydown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        loadFile(card.dataset.rel, ch.folder);
      }
    };
  });
  el.readerView.querySelectorAll('.folder-item-more-btn').forEach((btn) => {
    btn.onclick = (e) => {
      e.stopPropagation();
      const menu = btn.nextElementSibling;
      const wasHidden = menu?.classList.contains('hidden');
      el.readerView.querySelectorAll('.folder-item-menu').forEach((m) => m.classList.add('hidden'));
      if (menu && wasHidden) menu.classList.remove('hidden');
    };
  });
  document.addEventListener('click', () => {
    el.readerView?.querySelectorAll('.folder-item-menu').forEach((m) => m.classList.add('hidden'));
    document.getElementById('folderExportMenu')?.classList.add('hidden');
  });
  el.readerView.querySelectorAll('[data-export-md-rel]').forEach((btn) => {
    btn.onclick = (e) => {
      e.stopPropagation();
      el.readerView.querySelectorAll('.folder-item-menu').forEach((m) => m.classList.add('hidden'));
      exportSingleMarkdown(btn.dataset.exportMdRel);
    };
  });
  el.readerView.querySelectorAll('[data-export-html-rel]').forEach((btn) => {
    btn.onclick = (e) => {
      e.stopPropagation();
      el.readerView.querySelectorAll('.folder-item-menu').forEach((m) => m.classList.add('hidden'));
      exportSingleHtml(btn.dataset.exportHtmlRel);
    };
  });
  el.readerView.querySelectorAll('[data-rename-rel]').forEach((btn) => {
    btn.onclick = (e) => {
      e.stopPropagation();
      renameFileFlow(btn.dataset.renameRel, btn.dataset.title);
    };
  });
  el.readerView.querySelectorAll('[data-delete-rel]').forEach((btn) => {
    btn.onclick = (e) => {
      e.stopPropagation();
      deleteFileFlow(btn.dataset.deleteRel, btn.dataset.title);
    };
  });
  let activeFolderTab = initialTab;
  const tabNotesBtn = document.getElementById('tabFolderNotes');
  const tabQbankBtn = document.getElementById('tabFolderQbank');
  const notesPane = document.getElementById('folderNotesPane');
  const qbankPane = document.getElementById('folderQbankPane');
  const smartNewBtn = document.getElementById('folderSmartNewBtn');

  const syncSmartNewLabel = () => {
    if (!smartNewBtn) return;
    smartNewBtn.textContent = '+ New';
  };
  syncSmartNewLabel();

  if (tabNotesBtn && tabQbankBtn && notesPane && qbankPane) {
    tabNotesBtn.onclick = () => {
      activeFolderTab = 'notes';
      tabNotesBtn.classList.add('active');
      tabQbankBtn.classList.remove('active');
      notesPane.classList.remove('hidden');
      qbankPane.classList.add('hidden');
      syncSmartNewLabel();
    };
    tabQbankBtn.onclick = () => {
      activeFolderTab = 'qbank';
      tabQbankBtn.classList.add('active');
      tabNotesBtn.classList.remove('active');
      qbankPane.classList.remove('hidden');
      notesPane.classList.add('hidden');
      syncSmartNewLabel();
    };
  }
  const fGlobalQb = document.getElementById('folderGlobalQbankBtn');
  if (fGlobalQb) fGlobalQb.onclick = () => loadChapterQbankHub(ch.folder);
  const fCustom = document.getElementById('folderCustomTestBtn');
  if (fCustom) fCustom.onclick = () => loadCustomTestBuilder([ch.folder]);
  const fMistakes = document.getElementById('folderMistakesBtn');
  if (fMistakes) fMistakes.onclick = () => loadTestAnalyticsView(ch.folder);

  const fIdx = document.getElementById('folderIndexBtn');
  if (fIdx) fIdx.onclick = () => loadChapterIndex(ch.folder);
  const fTricks = document.getElementById('folderTricksBtn');
  if (fTricks) fTricks.onclick = () => loadChapterTricks(ch.folder);

  if (smartNewBtn) {
    smartNewBtn.onclick = async () => {
      const isQb = activeFolderTab === 'qbank';
      const title = prompt(isQb ? `New Question Bank title in ${ch.title}:` : `New note title in ${ch.title}:`);
      if (!title || !title.trim()) return;
      const res = await fetch('/api/topic', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chapter: ch.folder,
          chapterFolder: ch.folder,
          title: title.trim(),
          type: isQb ? 'qbank' : 'topic',
        }),
      });
      const data = await res.json();
      if (data.ok) {
        state.index = data.index;
        setCachedIndex(data.index);
        renderSidebar();
        populateModalSelectors();
        await loadFile(data.relPath, ch.folder);
        showToast(isQb ? 'Question Bank created' : 'Note created');
      } else {
        showToast(data.error || 'Failed to create');
      }
    };
  }

  renderSidebar();
  updateMobileNavState();
  applyScrollPolicy({ restoreScroll });
}

async function loadChapterQbankHub(chapterFolder, pushHash = true, restoreScroll = false) {
  saveCurrentScrollPosition();
  const ch = state.index?.chapters.find((c) => c.folder === chapterFolder);
  if (!ch) return;

  state.view = 'reader';
  state.currentPath = `__qbank__/${chapterFolder}`;
  state.currentChapter = chapterFolder;
  state.currentContent = '';

  if (pushHash) setAppHash(`#qbank=${encodeURIComponent(chapterFolder)}`);

  setBreadcrumb([
    { label: `Ch ${ch.id}`, folder: ch.folder },
    { label: 'Question Bank' },
  ]);
  el.editBtn.disabled = true;
  el.exportBtn.disabled = false;
  document.body.classList.remove('is-editing', 'is-qbank', 'is-testing');
  el.contentArea.classList.remove('editing-mode');
  if (el.homeView) el.homeView.classList.add('hidden');
  el.editorView.classList.add('hidden');
  el.readerView.classList.remove('hidden');

  const qbFiles = ch.topics.filter((t) => t.isQuestionBank);
  const filesHtml = qbFiles.map((t) => {
    const qCount = typeof t.questionCount === 'number' ? t.questionCount : 0;
    const cleanTitle = t.title.replace(/^(?:Chapter\s+\d+:\s*|\d{1,3}\s*[—–\-.:]\s*)/i, '').trim() || t.title;
    return `
      <div class="folder-item" data-rel="${escapeHtml(t.relPath)}" role="button" tabindex="0">
        <div class="folder-item-top">
          <span class="folder-type-badge folder-type-qbank">📝 Question Bank</span>
          <div class="folder-item-actions">
            <button type="button" class="folder-action-btn" data-rename-rel="${escapeHtml(t.relPath)}" data-title="${escapeHtml(cleanTitle)}" title="Rename file" aria-label="Rename ${escapeHtml(cleanTitle)}">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
            </button>
            <button type="button" class="folder-action-btn danger" data-delete-rel="${escapeHtml(t.relPath)}" data-title="${escapeHtml(cleanTitle)}" title="Delete file" aria-label="Delete ${escapeHtml(cleanTitle)}">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
            </button>
          </div>
        </div>
        <div class="folder-item-title">${escapeHtml(cleanTitle)}</div>
        <div class="folder-item-bottom">
          <span class="folder-item-meta">${qCount} ${qCount === 1 ? 'question' : 'questions'}</span>
        </div>
      </div>
    `;
  }).join('');

  el.readerView.innerHTML = `
    <div class="folder-header-card">
      <div>
        <div class="home-kicker">Chapter ${escapeHtml(ch.id)} Question Bank</div>
        <div class="folder-title-row">
          <svg class="folder-title-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
          <h1>${escapeHtml(ch.title)} — Question Banks</h1>
        </div>
      </div>
      <div class="folder-header-actions">
        <button class="btn btn-ghost" id="qbBackFolderBtn">← Chapter Folder</button>
        <button class="btn btn-ghost" id="qbNewFileBtn">+ New Q-Bank</button>
        <button class="btn btn-primary" id="showGlobalQbankBtn">Show Global Question Bank</button>
      </div>
    </div>
    <div class="folder-list" id="qbFilesGrid">${filesHtml || '<p>No question bank files in this chapter yet.</p>'}</div>
    <div id="globalQbankContainer" class="qbank-global-wrap hidden"></div>
  `;

  el.readerView.querySelectorAll('#qbFilesGrid .folder-item[data-rel]').forEach((card) => {
    card.onclick = (e) => {
      if (e.target.closest('.folder-action-btn')) return;
      loadFile(card.dataset.rel, ch.folder);
    };
    card.onkeydown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        loadFile(card.dataset.rel, ch.folder);
      }
    };
  });
  el.readerView.querySelectorAll('[data-rename-rel]').forEach((btn) => {
    btn.onclick = (e) => {
      e.stopPropagation();
      renameFileFlow(btn.dataset.renameRel, btn.dataset.title);
    };
  });
  el.readerView.querySelectorAll('[data-delete-rel]').forEach((btn) => {
    btn.onclick = (e) => {
      e.stopPropagation();
      deleteFileFlow(btn.dataset.deleteRel, btn.dataset.title);
    };
  });

  const backBtn = document.getElementById('qbBackFolderBtn');
  if (backBtn) backBtn.onclick = () => loadChapterFolder(ch.folder);

  const newQbBtn = document.getElementById('qbNewFileBtn');
  if (newQbBtn) newQbBtn.onclick = async () => {
    const title = prompt(`New Question Bank / Test title in ${ch.title}:`);
    if (!title || !title.trim()) return;
    const res = await fetch('/api/topic', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chapter: ch.folder, chapterFolder: ch.folder, title: title.trim(), type: 'qbank' }),
    });
    const data = await res.json();
    if (data.ok) {
      state.index = data.index;
      setCachedIndex(data.index);
      renderSidebar();
      populateModalSelectors();
      loadFile(data.relPath, ch.folder);
      showToast('Question Bank created');
    } else {
      showToast(data.error || 'Failed to create Question Bank');
    }
  };

  const globalBtn = document.getElementById('showGlobalQbankBtn');
  const globalContainer = document.getElementById('globalQbankContainer');
  if (globalBtn && globalContainer) {
    let loaded = false;
    globalBtn.onclick = async () => {
      if (!globalContainer.classList.contains('hidden')) {
        globalContainer.classList.add('hidden');
        document.body.classList.remove('is-qbank');
        globalBtn.textContent = 'Show Global Question Bank';
        return;
      }
      globalBtn.disabled = true;
      globalBtn.textContent = 'Loading Global Bank...';
      try {
        if (!loaded) {
          const allBlocks = [];
          await Promise.all(qbFiles.map(async (t) => {
            let content = getCachedFile(t.relPath);
            if (content === null) {
              const r = await fetch(`/api/file?path=${encodeURIComponent(t.relPath)}`);
              const d = await r.json();
              content = d.content || '';
              if (content) setCachedFile(t.relPath, content);
            }
            const qMatch = content.match(/(?:^|\n)(?:---\s*\n+)?\s*(?=Q(?:uestion)?\s*\d+\b)/im);
            const body = qMatch ? content.slice(qMatch.index) : '';
            const blocks = body
              .split(/\n\s*---+\s*\n|\n(?=\s*Q(?:uestion)?\s*\d+\s*(?:[:.\-]|\s*$))/im)
              .map((b) => b.trim())
              .filter((b) => b && /(?:^|\n)\s*A[):]\s+/m.test(b));
            const label = t.title.replace(/^Chapter\s+\d+:\s*/i, '').trim() || t.file;
            for (const blk of blocks) {
              allBlocks.push(`__FILE__: ${label}\n${blk}`);
            }
          }));
          if (allBlocks.length === 0) {
            globalContainer.innerHTML = '<p style="color:var(--muted);">No Elevate-format MCQs found across this chapter\'s Question Bank files yet. Open a file and paste questions in Q1 / A: B: C: D: format.</p>';
          } else {
            const combinedMd = `Title: ${ch.title} — Global Question Bank\nTime: 60\n\n` + allBlocks.join('\n\n---\n\n');
            renderMarkdownInto(globalContainer, combinedMd, ch.folder);
          }
          loaded = true;
        } else {
          document.body.classList.add('is-qbank');
        }
        globalContainer.classList.remove('hidden');
        globalBtn.textContent = 'Hide Global Question Bank';
        globalContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } finally {
        globalBtn.disabled = false;
      }
    };
  }

  setSubpageBar({
    title: `${ch.title} — Question Banks`,
    onBack: () => loadChapterFolder(ch.folder, true, 'qbank', true),
    showFlash: false,
    showEdit: false,
    showPrint: true,
  });
  renderSidebar();
  updateMobileNavState();
  applyScrollPolicy({ restoreScroll });
}

function showHome(pushHash = true, restoreScroll = false) {
  saveCurrentScrollPosition();
  state.view = 'home';
  state.currentPath = null;
  state.currentChapter = null;
  state.currentContent = '';

  el.breadcrumb.textContent = 'Home';
  el.editBtn.disabled = true;
  el.exportBtn.disabled = true;

  document.body.classList.remove('is-editing', 'is-testing');
  el.contentArea.classList.remove('editing-mode');
  el.editorView.classList.add('hidden');
  el.readerView.classList.add('hidden');
  if (el.homeView) el.homeView.classList.remove('hidden');

  if (pushHash) setAppHash('#home');

  renderHome();
  renderSidebar();
  updateMobileNavState();
  applyScrollPolicy({ restoreScroll });
}

// ===== Ultra-Compact Pin-Mapped Test Analytics & Mistake Bank =====
const TEST_HISTORY_KEY = 'tgt-test-history-v2';

function getLocalTestHistory() {
  try {
    const raw = localStorage.getItem(TEST_HISTORY_KEY);
    if (!raw) return { a: [], m: {}, x: [], s: [], b: [] };
    const p = JSON.parse(raw);
    return {
      a: Array.isArray(p.a) ? p.a : [],
      m: p.m && typeof p.m === 'object' ? p.m : {},
      x: Array.isArray(p.x) ? p.x : [],
      s: Array.isArray(p.s) ? p.s : [],
      b: Array.isArray(p.b) ? p.b : [],
    };
  } catch {
    return { a: [], m: {}, x: [], s: [], b: [] };
  }
}

function setLocalTestHistory(hist) {
  try {
    localStorage.setItem(TEST_HISTORY_KEY, JSON.stringify(hist));
  } catch {}
}

async function fetchTestHistory() {
  const local = getLocalTestHistory();
  try {
    const res = await fetch('/api/test-history');
    if (res.ok) {
      const remote = await res.json();
      const attMap = new Map();
      [...(remote.a || []), ...local.a].forEach((row) => {
        if (Array.isArray(row) && row[0]) attMap.set(`${row[0]}_${row[1]}`, row);
      });
      const a = [...attMap.values()].sort((x, y) => (y[0] || 0) - (x[0] || 0)).slice(0, 60);
      const m = { ...(remote.m || {}), ...local.m };
      const x = [...new Set([...(remote.x || []), ...local.x])].slice(0, 500);
      const s = [...new Set([...(remote.s || []), ...local.s])].slice(0, 2000);
      const b = [...new Set([...(remote.b || []), ...local.b])].slice(0, 1000);
      const merged = { a, m, x, s, b };
      setLocalTestHistory(merged);
      return merged;
    }
  } catch {}
  return local;
}

async function syncTestHistoryRemote(hist) {
  setLocalTestHistory(hist);
  try {
    await fetch('/api/test-history', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(hist),
    });
  } catch {}
}

async function saveCompactTestRecord(attemptTuple, newPins, seenPins = []) {
  const cur = getLocalTestHistory();
  cur.a = [attemptTuple, ...cur.a].slice(0, 60);
  const xSet = new Set(cur.x || []);
  for (const { pinKey, val } of newPins) {
    xSet.delete(pinKey);
    const prev = cur.m[pinKey];
    cur.m[pinKey] = prev ? [val[0], val[1], val[2], val[3], (prev[4] || 1) + 1, val[5]] : val;
  }
  const keys = Object.keys(cur.m);
  if (keys.length > 300) {
    keys.slice(0, keys.length - 300).forEach((k) => delete cur.m[k]);
  }
  cur.x = [...xSet];
  cur.s = [...new Set([...(cur.s || []), ...seenPins])].slice(0, 2000);
  await syncTestHistoryRemote(cur);
}

function toggleBookmarkPin(pinKey) {
  const cur = getLocalTestHistory();
  const bSet = new Set(cur.b || []);
  const added = !bSet.has(pinKey);
  if (added) bSet.add(pinKey);
  else bSet.delete(pinKey);
  cur.b = [...bSet].slice(0, 1000);
  syncTestHistoryRemote(cur);
  return added;
}

function resolveChapterById(chId) {
  return state.index?.chapters?.find((c) => c.id === chId || c.folder.startsWith(`${chId}-`)) || null;
}

async function hydratePinBlocks(pins) {
  const byRel = new Map();
  for (const p of pins) {
    const [chAndFile, qNum] = p.pinKey.split('#');
    const slash = chAndFile.indexOf('/');
    const chId = slash > 0 ? chAndFile.slice(0, slash) : '';
    const file = slash > 0 ? chAndFile.slice(slash + 1) : chAndFile;
    const ch = resolveChapterById(chId);
    const rel = ch ? `${ch.folder}/${file}` : '';
    if (!rel) continue;
    if (!byRel.has(rel)) byRel.set(rel, []);
    byRel.get(rel).push({ qNum, preview: p.preview || '', chFolder: ch?.folder || '' });
  }
  const blocks = [];
  let firstChapter = null;
  for (const [rel, wanted] of byRel.entries()) {
    let md = getCachedFile(rel);
    if (md === null) {
      try {
        const res = await fetch(`/api/file?path=${encodeURIComponent(rel)}`);
        if (res.ok) {
          const d = await res.json();
          md = d.content || '';
          setCachedFile(rel, md);
        }
      } catch {}
    }
    if (!md) continue;
    const rawBlocks = md.split(/\n-{3,}\n/).map((b) => b.trim()).filter((b) => /^(?:Q(?:uestion)?\s*\d+|Question\s*:)/im.test(b));
    for (const w of wanted) {
      if (!firstChapter) firstChapter = w.chFolder;
      const numDigits = (w.qNum || '').replace(/\D+/g, '');
      let match = numDigits ? rawBlocks.find((b) => new RegExp(`^Q(?:uestion)?\\s*${numDigits}\\b`, 'im').test(b)) : null;
      if (!match && w.preview) {
        const snippet = w.preview.slice(0, 24);
        match = rawBlocks.find((b) => b.includes(snippet));
      }
      if (match) blocks.push(match);
    }
  }
  return { blocks, firstChapter };
}

async function launchRetestFromPins(pins, titleLabel = 'Mistake Bank Re-Test') {
  showToast('Loading missed questions...');
  const { blocks, firstChapter } = await hydratePinBlocks(pins);
  if (!blocks.length) {
    showToast('Could not locate source questions');
    return;
  }
  state.view = 'reader';
  state.currentPath = '__retest__/mistakes';
  state.currentChapter = firstChapter;
  const combinedMd = `Title: ${titleLabel}\nTime: ${blocks.length}\n\n` + blocks.join('\n\n---\n\n');
  state.currentContent = combinedMd;
  document.body.classList.remove('is-editing', 'is-testing');
  if (el.homeView) el.homeView.classList.add('hidden');
  el.editorView.classList.add('hidden');
  el.readerView.classList.remove('hidden');
  renderMarkdownInto(el.readerView, combinedMd, state.currentChapter);
  setSubpageBar({
    title: titleLabel,
    onBack: () => loadTestAnalyticsView(null, true, true),
    showFlash: false,
    showEdit: false,
    showPrint: true,
    showExport: false,
  });
  updateMobileNavState();
  resetContentScroll();
  requestAnimationFrame(() => {
    const startBtn = document.getElementById('qpTestModeBtn');
    if (startBtn) startBtn.click();
  });
}

async function loadTestAnalyticsView(filterChapter = null, pushHash = true, restoreScroll = false) {
  saveCurrentScrollPosition();
  state.view = 'reader';
  state.currentPath = filterChapter ? `__analytics__/${filterChapter}` : '__analytics__';
  state.currentChapter = filterChapter || null;
  state.currentContent = '';

  if (pushHash) setAppHash(filterChapter ? `#analytics=${encodeURIComponent(filterChapter)}` : '#analytics');
  document.body.classList.remove('is-editing', 'is-qbank', 'is-testing');
  el.contentArea.classList.remove('editing-mode');
  if (el.homeView) el.homeView.classList.add('hidden');
  el.editorView.classList.add('hidden');
  el.readerView.classList.remove('hidden');
  el.editBtn.disabled = true;
  el.exportBtn.disabled = true;

  const hist = await fetchTestHistory();
  let selectedChapterId = filterChapter ? filterChapter.slice(0, 2) : 'all';
  let activeTab = 'chapters';

  const renderAnalytics = () => {
    const masteredSet = new Set(hist.x || []);
    const attempts = selectedChapterId === 'all'
      ? (hist.a || [])
      : (hist.a || []).filter((r) => r[1] === selectedChapterId);

    const totalTests = attempts.length;
    const totalQ = attempts.reduce((s, r) => s + (r[3] || 0), 0);
    const totalCorrect = attempts.reduce((s, r) => s + (r[4] || 0), 0);
    const overallAcc = totalQ > 0 ? Math.round((totalCorrect / totalQ) * 100) : 0;

    const topicAgg = new Map();
    for (const r of attempts) {
      const chObj = resolveChapterById(r[1]);
      const chName = chObj ? chObj.title : `Ch ${r[1]}`;
      for (const ts of (r[7] || [])) {
        const [tName, stName, c, w, sk] = ts;
        const key = `${chName}|||${tName || 'General'}|||${stName || ''}`;
        if (!topicAgg.has(key)) {
          topicAgg.set(key, { chapter: chName, topic: tName || 'General', subtopic: stName || '', correct: 0, wrong: 0, skipped: 0, total: 0 });
        }
        const cur = topicAgg.get(key);
        cur.correct += c || 0;
        cur.wrong += w || 0;
        cur.skipped += sk || 0;
        cur.total += (c || 0) + (w || 0) + (sk || 0);
      }
    }

    const topicRows = [...topicAgg.values()].sort((a, b) => (a.correct / (a.total || 1)) - (b.correct / (b.total || 1)));
    const mistakes = Object.entries(hist.m || {})
      .filter(([pinKey]) => !masteredSet.has(pinKey) && (selectedChapterId === 'all' || pinKey.startsWith(`${selectedChapterId}/`)))
      .map(([pinKey, val]) => {
        const [chAndFile, qNum] = pinKey.split('#');
        const chId = chAndFile.split('/')[0];
        const file = chAndFile.split('/').slice(1).join('/');
        const chObj = resolveChapterById(chId);
        return {
          pinKey,
          chId,
          chFolder: chObj?.folder || '',
          chTitle: chObj?.title || `Ch ${chId}`,
          relPath: chObj ? `${chObj.folder}/${file}` : '',
          qNum: qNum || '',
          topic: val[0] || 'General',
          subtopic: val[1] || '',
          pickedKey: val[2] || '',
          correctKey: val[3] || '',
          count: val[4] || 1,
          preview: val[5] || '',
        };
      });

    const chapterOptions = ['<option value="all">All Chapters</option>'];
    const allChapters = (state.index?.chapters || []).filter((c) => selectedChapterId === 'all' || c.id === selectedChapterId);
    (state.index?.chapters || []).forEach((c) => {
      chapterOptions.push(`<option value="${escapeHtml(c.id)}" ${selectedChapterId === c.id ? 'selected' : ''}>${escapeHtml(c.title)}</option>`);
    });

    const seenSet = new Set(hist.s || []);
    const markedSet = new Set(hist.b || []);
    const chaptersHtml = allChapters.map((ch) => {
      const chId = ch.id || ch.folder.slice(0, 2);
      const qbFiles = ch.topics.filter((t) => t.isQuestionBank);
      const totalBankQs = qbFiles.reduce((s, t) => s + (typeof t.questionCount === 'number' ? t.questionCount : 0), 0);
      const noteCount = ch.topics.filter((t) => !t.isQuestionBank).length;
      const chSeen = [...seenSet].filter((k) => k.startsWith(`${chId}/`)).length;
      const chWrong = Object.keys(hist.m || {}).filter((k) => !masteredSet.has(k) && k.startsWith(`${chId}/`)).length;
      const chMarked = [...markedSet].filter((k) => k.startsWith(`${chId}/`)).length;
      const chAttempts = (hist.a || []).filter((r) => r[1] === chId);
      const chQ = chAttempts.reduce((s, r) => s + (r[3] || 0), 0);
      const chCorrect = chAttempts.reduce((s, r) => s + (r[4] || 0), 0);
      const chAcc = chQ > 0 ? Math.round((chCorrect / chQ) * 100) : null;
      const chTopics = [...new Set(
        chAttempts.flatMap((r) => (r[7] || []).map((ts) => ts[0]).filter(Boolean))
      )];
      const unattempted = Math.max(0, totalBankQs - chSeen);
      return `
        <div class="ana-topic-card">
          <div class="ana-topic-top">
            <div>
              <div class="ana-topic-ch">${noteCount} Notes · ${qbFiles.length} Q-Bank${qbFiles.length === 1 ? '' : 's'}</div>
              <div class="ana-topic-name">${escapeHtml(ch.title)}</div>
            </div>
            <div class="ana-topic-pct">${chAcc !== null ? `${chAcc}%` : '—'}</div>
          </div>
          <div class="ana-ch-stats">
            <span>Total Qs: <strong>${totalBankQs}</strong></span>
            <span>Attempted: <strong>${chSeen}</strong></span>
            <span>Unattempted: <strong>${unattempted}</strong></span>
            <span class="ana-picked">Wrong: <strong>${chWrong}</strong></span>
            <span>Marked: <strong>${chMarked}</strong></span>
          </div>
          ${chTopics.length ? `<div class="ana-ch-topics">${chTopics.map((t) => `<span class="ana-ch-pill">${escapeHtml(t)}</span>`).join('')}</div>` : ''}
          <div class="ana-ch-actions">
            <button type="button" class="btn btn-ghost ana-master-btn" data-ana-filter-ch="${escapeHtml(chId)}">Topic Breakdown</button>
            <button type="button" class="btn btn-ghost ana-master-btn" data-ana-custom-ch="${escapeHtml(ch.folder)}">Custom Test</button>
          </div>
        </div>
      `;
    }).join('') || '<p class="ana-empty">No chapters found.</p>';

    const topicsHtml = topicRows.length
      ? topicRows.map((r) => {
          const acc = r.total > 0 ? Math.round((r.correct / r.total) * 100) : 0;
          const barClass = acc >= 75 ? 'ana-bar-ok' : acc >= 50 ? 'ana-bar-mid' : 'ana-bar-bad';
          return `
            <div class="ana-topic-card">
              <div class="ana-topic-top">
                <div>
                  <div class="ana-topic-ch">${escapeHtml(r.chapter)}${r.subtopic ? ` · ${escapeHtml(r.subtopic)}` : ''}</div>
                  <div class="ana-topic-name">${escapeHtml(r.topic)}</div>
                </div>
                <div class="ana-topic-pct">${acc}%</div>
              </div>
              <div class="ana-bar"><span class="${barClass}" style="width:${acc}%"></span></div>
              <div class="ana-topic-meta">${r.correct} correct · ${r.wrong} wrong · ${r.skipped} skipped (${r.total} Qs)</div>
            </div>
          `;
        }).join('')
      : '<p class="ana-empty">No topic data yet. Complete a test in Test Mode to see weak &amp; strong topics.</p>';

    const mistakesHtml = mistakes.length
      ? `
        <div class="ana-mistake-bar">
          <span>${mistakes.length} active mistake pin${mistakes.length === 1 ? '' : 's'}</span>
          <button type="button" class="btn btn-primary" id="anaRetestAllBtn">Re-Test All Mistakes (${mistakes.length})</button>
        </div>
        <div class="ana-mistake-list">
          ${mistakes.map((m) => `
            <div class="ana-mistake-card">
              <div class="ana-mistake-head">
                <span class="ana-topic-ch">${escapeHtml(m.chTitle)} · ${escapeHtml(m.qNum)} · ${escapeHtml(m.topic)}${m.subtopic ? ` (${escapeHtml(m.subtopic)})` : ''}</span>
                <div class="ana-mistake-badges">
                  ${m.count > 1 ? `<span class="ana-repeat-pill">Missed ${m.count}×</span>` : ''}
                  ${m.relPath ? `<button type="button" class="btn btn-ghost ana-master-btn" data-open-pin-rel="${escapeHtml(m.relPath)}" data-open-pin-ch="${escapeHtml(m.chFolder)}">Open</button>` : ''}
                  <button type="button" class="btn btn-ghost ana-master-btn" data-master-id="${escapeHtml(m.pinKey)}">Mastered</button>
                </div>
              </div>
              <div class="ana-mistake-stem">${escapeHtml(m.preview)}${m.preview.length >= 66 ? '…' : ''}</div>
              <div class="ana-mistake-ans">
                <span class="ana-picked">${m.pickedKey ? `Your Ans: <strong>${escapeHtml(m.pickedKey)}</strong>` : 'Skipped'}</span>
                <span class="ana-correct">Correct: <strong>${escapeHtml(m.correctKey || '—')}</strong></span>
              </div>
            </div>
          `).join('')}
        </div>
      `
      : '<p class="ana-empty">Zero active mistakes! Everything here is mastered or no tests submitted yet.</p>';

    const historyHtml = attempts.length
      ? attempts.map((r) => {
          const [ts, chId, title, total, correct, wrong, timeUsed] = r;
          const skipped = Math.max(0, (total || 0) - (correct || 0) - (wrong || 0));
          const acc = total > 0 ? Math.round((correct / total) * 100) : 0;
          const chObj = resolveChapterById(chId);
          const dt = ts ? new Date(ts * 1000).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : '';
          return `
            <div class="ana-history-card">
              <div class="ana-topic-top">
                <div>
                  <div class="ana-topic-ch">${escapeHtml(chObj ? chObj.title : `Ch ${chId}`)} · ${escapeHtml(dt)}</div>
                  <div class="ana-topic-name">${escapeHtml(title || 'Test Attempt')}</div>
                </div>
                <div class="ana-topic-pct">${acc}%</div>
              </div>
              <div class="ana-topic-meta">${correct}/${total} correct · ${wrong} wrong · ${skipped} skipped · Time ${Math.floor((timeUsed || 0) / 60)}m ${(timeUsed || 0) % 60}s</div>
            </div>
          `;
        }).join('')
      : '<p class="ana-empty">No tests recorded yet.</p>';

    el.readerView.innerHTML = `
      <div class="ana-hub">
        <div class="ana-summary-grid">
          <div class="ana-stat-card"><strong>${totalTests}</strong><span>Tests Taken</span></div>
          <div class="ana-stat-card"><strong>${overallAcc}%</strong><span>Overall Accuracy</span></div>
          <div class="ana-stat-card"><strong>${mistakes.length}</strong><span>Active Mistakes</span></div>
        </div>
        <div class="ana-controls-row">
          <div class="folder-tabs" role="tablist">
            <button type="button" class="folder-tab ${activeTab === 'chapters' ? 'active' : ''}" data-ana-tab="chapters">Chapters</button>
            <button type="button" class="folder-tab ${activeTab === 'topics' ? 'active' : ''}" data-ana-tab="topics">Topics</button>
            <button type="button" class="folder-tab ${activeTab === 'mistakes' ? 'active' : ''}" data-ana-tab="mistakes">Mistakes (${mistakes.length})</button>
            <button type="button" class="folder-tab ${activeTab === 'history' ? 'active' : ''}" data-ana-tab="history">History (${attempts.length})</button>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <select id="anaChapterSelect" class="qp-filter-select" aria-label="Filter by chapter">
              ${chapterOptions.join('')}
            </select>
            <button type="button" class="btn btn-primary" id="anaOpenBuilderBtn">Custom Test</button>
          </div>
        </div>
        <div class="ana-body">
          ${activeTab === 'chapters' ? chaptersHtml : activeTab === 'topics' ? topicsHtml : activeTab === 'mistakes' ? mistakesHtml : historyHtml}
        </div>
      </div>
    `;

    el.readerView.querySelectorAll('[data-ana-tab]').forEach((btn) => {
      btn.onclick = () => {
        activeTab = btn.dataset.anaTab;
        renderAnalytics();
      };
    });
    el.readerView.querySelectorAll('[data-ana-filter-ch]').forEach((btn) => {
      btn.onclick = () => {
        selectedChapterId = btn.dataset.anaFilterCh;
        activeTab = 'topics';
        renderAnalytics();
      };
    });
    el.readerView.querySelectorAll('[data-ana-custom-ch]').forEach((btn) => {
      btn.onclick = () => loadCustomTestBuilder([btn.dataset.anaCustomCh]);
    });
    const chSel = el.readerView.querySelector('#anaChapterSelect');
    if (chSel) {
      chSel.onchange = () => {
        selectedChapterId = chSel.value;
        renderAnalytics();
      };
    }
    const retestBtn = el.readerView.querySelector('#anaRetestAllBtn');
    if (retestBtn) {
      retestBtn.onclick = () => launchRetestFromPins(mistakes, 'Mistake Bank Re-Test');
    }
    const builderBtn = el.readerView.querySelector('#anaOpenBuilderBtn');
    if (builderBtn) {
      builderBtn.onclick = () => loadCustomTestBuilder(selectedChapterId !== 'all' ? [resolveChapterById(selectedChapterId)?.folder].filter(Boolean) : []);
    }
    el.readerView.querySelectorAll('[data-open-pin-rel]').forEach((btn) => {
      btn.onclick = () => loadFile(btn.dataset.openPinRel, btn.dataset.openPinCh);
    });
    el.readerView.querySelectorAll('[data-master-id]').forEach((btn) => {
      btn.onclick = async () => {
        const id = btn.dataset.masterId;
        if (!id) return;
        hist.x = [...new Set([...(hist.x || []), id])];
        await syncTestHistoryRemote(hist);
        renderAnalytics();
        showToast('Marked as mastered');
      };
    });
  };

  renderAnalytics();
  setSubpageBar({
    title: 'Test Analytics & Mistakes',
    onBack: () => filterChapter ? loadChapterFolder(filterChapter, true, 'qbank', true) : showHome(true, true),
    showFlash: false,
    showEdit: false,
    showPrint: true,
    showExport: false,
  });
  renderSidebar();
  updateMobileNavState();
  applyScrollPolicy({ restoreScroll });
}

const openAnalyticsBtn = document.getElementById('openAnalyticsBtn');
if (openAnalyticsBtn) {
  openAnalyticsBtn.onclick = () => {
    loadTestAnalyticsView(null, true);
    if (window.innerWidth <= 767) toggleSidebar(false);
  };
}
const openCustomTestBtn = document.getElementById('openCustomTestBtn');
if (openCustomTestBtn) {
  openCustomTestBtn.onclick = () => {
    loadCustomTestBuilder([], true);
    if (window.innerWidth <= 767) toggleSidebar(false);
  };
}

async function loadCustomTestBuilder(initialChapters = [], pushHash = true, restoreScroll = false) {
  saveCurrentScrollPosition();
  state.view = 'reader';
  state.currentPath = '__custom_test__';
  state.currentChapter = initialChapters[0] || null;
  state.currentContent = '';

  if (pushHash) setAppHash('#custom-test');
  document.body.classList.remove('is-editing', 'is-qbank', 'is-testing');
  el.contentArea.classList.remove('editing-mode');
  if (el.homeView) el.homeView.classList.add('hidden');
  el.editorView.classList.add('hidden');
  el.readerView.classList.remove('hidden');
  el.editBtn.disabled = true;
  el.exportBtn.disabled = true;

  const hist = await fetchTestHistory();
  const chaptersWithQb = (state.index?.chapters || []).filter((ch) => ch.topics.some((t) => t.isQuestionBank));
  const selectedFolders = new Set(initialChapters.length ? initialChapters : (chaptersWithQb[0] ? [chaptersWithQb[0].folder] : []));
  const selectedCats = new Set(['all']);
  let shuffleOn = true;
  let maxQs = 0;

  const toggleCat = (cat) => {
    if (cat === 'all') {
      selectedCats.clear();
      selectedCats.add('all');
    } else {
      selectedCats.delete('all');
      if (selectedCats.has(cat)) selectedCats.delete(cat);
      else selectedCats.add(cat);
      if (selectedCats.size === 0) selectedCats.add('all');
    }
  };

  const renderBuilder = () => {
    const chChips = chaptersWithQb.map((ch) => {
      const active = selectedFolders.has(ch.folder);
      return `<button type="button" class="ctb-chip ${active ? 'active' : ''}" data-ctb-ch="${escapeHtml(ch.folder)}">${escapeHtml(ch.title)}</button>`;
    }).join('');

    const cats = [
      { id: 'all', label: 'All' },
      { id: 'wrong', label: 'Wrong' },
      { id: 'marked', label: 'Marked' },
      { id: 'unattempted', label: 'Unattempted' },
    ];
    const catChips = cats.map((c) => `
      <button type="button" class="ctb-chip ${selectedCats.has(c.id) ? 'active' : ''}" data-ctb-cat="${c.id}">${c.label}</button>
    `).join('');

    el.readerView.innerHTML = `
      <div class="ctb-wrap">
        <div class="ctb-section">
          <div class="ctb-head">
            <span>1. Select Chapters (${selectedFolders.size})</span>
            <div class="ctb-head-actions">
              <button type="button" class="btn btn-ghost" id="ctbSelectAllBtn">All</button>
              <button type="button" class="btn btn-ghost" id="ctbClearAllBtn">Clear</button>
            </div>
          </div>
          <div class="ctb-chips">${chChips || '<p class="ana-empty">No Question Banks found.</p>'}</div>
        </div>

        <div class="ctb-section">
          <div class="ctb-head"><span>2. Question Categories</span></div>
          <div class="ctb-chips">${catChips}</div>
        </div>

        <div class="ctb-section ctb-opts-row">
          <label class="ctb-toggle">
            <input type="checkbox" id="ctbShuffleCb" ${shuffleOn ? 'checked' : ''} />
            <span>Shuffle Questions</span>
          </label>
          <select id="ctbLimitSel" class="qp-filter-select" aria-label="Max questions">
            <option value="0" ${maxQs === 0 ? 'selected' : ''}>Questions: All Matched</option>
            <option value="10" ${maxQs === 10 ? 'selected' : ''}>Max: 10 Questions</option>
            <option value="20" ${maxQs === 20 ? 'selected' : ''}>Max: 20 Questions</option>
            <option value="30" ${maxQs === 30 ? 'selected' : ''}>Max: 30 Questions</option>
          </select>
          <button type="button" class="btn btn-primary" id="ctbLaunchBtn">Start Custom Test</button>
        </div>
      </div>
    `;

    el.readerView.querySelectorAll('[data-ctb-ch]').forEach((btn) => {
      btn.onclick = () => {
        const f = btn.dataset.ctbCh;
        if (selectedFolders.has(f)) selectedFolders.delete(f);
        else selectedFolders.add(f);
        renderBuilder();
      };
    });
    el.readerView.querySelector('#ctbSelectAllBtn')?.addEventListener('click', () => {
      chaptersWithQb.forEach((c) => selectedFolders.add(c.folder));
      renderBuilder();
    });
    el.readerView.querySelector('#ctbClearAllBtn')?.addEventListener('click', () => {
      selectedFolders.clear();
      renderBuilder();
    });
    el.readerView.querySelectorAll('[data-ctb-cat]').forEach((btn) => {
      btn.onclick = () => {
        toggleCat(btn.dataset.ctbCat);
        renderBuilder();
      };
    });
    const shCb = el.readerView.querySelector('#ctbShuffleCb');
    if (shCb) shCb.onchange = () => { shuffleOn = shCb.checked; };
    const limSel = el.readerView.querySelector('#ctbLimitSel');
    if (limSel) limSel.onchange = () => { maxQs = parseInt(limSel.value, 10) || 0; };
    const launchBtn = el.readerView.querySelector('#ctbLaunchBtn');
    if (launchBtn) {
      launchBtn.onclick = async () => {
        if (!selectedFolders.size) {
          showToast('Select at least one chapter');
          return;
        }
        launchBtn.disabled = true;
        launchBtn.textContent = 'Building...';
        try {
          const wrongSet = new Set(Object.keys(hist.m || {}).filter((k) => !(hist.x || []).includes(k)));
          const markedSet = new Set(hist.b || []);
          const seenSet = new Set(hist.s || []);
          const useAll = selectedCats.has('all');
          const matchedBlocks = [];

          for (const folder of selectedFolders) {
            const ch = chaptersWithQb.find((c) => c.folder === folder);
            if (!ch) continue;
            const chId = ch.id || folder.slice(0, 2);
            const qbFiles = ch.topics.filter((t) => t.isQuestionBank);
            for (const qf of qbFiles) {
              const md = await fetchNoteContentForExport(qf.relPath);
              const blocks = md.split(/\n-{3,}\n/).map((b) => b.trim()).filter((b) => /^(?:Q(?:uestion)?\s*\d+|Question\s*:)/im.test(b));
              blocks.forEach((blk, idx) => {
                const qHdr = blk.match(/^Q(?:uestion)?\s*(\d+)\b/im);
                const qNum = qHdr ? `Q${qHdr[1]}` : `Q${idx + 1}`;
                const pinKey = `${chId}/${qf.file}#${qNum}`;
                const ok = useAll ||
                  (selectedCats.has('wrong') && wrongSet.has(pinKey)) ||
                  (selectedCats.has('marked') && markedSet.has(pinKey)) ||
                  (selectedCats.has('unattempted') && !seenSet.has(pinKey));
                if (ok) matchedBlocks.push(`__FILE__: ${qf.relPath}\n${blk}`);
              });
            }
          }

          if (!matchedBlocks.length) {
            showToast('No questions matched selected categories');
            launchBtn.disabled = false;
            launchBtn.textContent = 'Start Custom Test';
            return;
          }
          if (shuffleOn) {
            for (let k = matchedBlocks.length - 1; k > 0; k--) {
              const r = Math.floor(Math.random() * (k + 1));
              [matchedBlocks[k], matchedBlocks[r]] = [matchedBlocks[r], matchedBlocks[k]];
            }
          }
          const finalBlocks = maxQs > 0 ? matchedBlocks.slice(0, maxQs) : matchedBlocks;
          const titleLabel = selectedFolders.size === 1
            ? `${resolveChapterById([...selectedFolders][0].slice(0, 2))?.title || 'Chapter'} — Custom Test`
            : `Multi-Chapter Custom Test (${selectedFolders.size} Ch)`;
          state.view = 'reader';
          state.currentPath = '__custom_test__/active';
          state.currentChapter = [...selectedFolders][0];
          const combinedMd = `Title: ${titleLabel}\nTime: ${finalBlocks.length}\n\n` + finalBlocks.join('\n\n---\n\n');
          state.currentContent = combinedMd;
          renderMarkdownInto(el.readerView, combinedMd, state.currentChapter);
          setSubpageBar({
            title: titleLabel,
            onBack: () => loadCustomTestBuilder([...selectedFolders], true, true),
            showFlash: false,
            showEdit: false,
            showPrint: true,
            showExport: false,
          });
          updateMobileNavState();
          resetContentScroll();
          requestAnimationFrame(() => {
            const startBtn = document.getElementById('qpTestModeBtn');
            if (startBtn) startBtn.click();
          });
        } catch (err) {
          showToast(err.message || 'Failed to build test');
          launchBtn.disabled = false;
          launchBtn.textContent = 'Start Custom Test';
        }
      };
    }
  };

  renderBuilder();
  setSubpageBar({
    title: 'Custom Test Builder',
    onBack: () => initialChapters[0] ? loadChapterFolder(initialChapters[0], true, 'qbank', true) : loadTestAnalyticsView(null, true, true),
    showFlash: false,
    showEdit: false,
    showPrint: false,
    showExport: false,
  });
  renderSidebar();
  updateMobileNavState();
  applyScrollPolicy({ restoreScroll });
}

if (el.homeBtn) {
  el.homeBtn.onclick = () => showHome(true);
}
if (el.brandHomeBtn) {
  el.brandHomeBtn.onclick = () => {
    showHome(true);
    if (window.innerWidth <= 767) toggleSidebar(false);
  };
  el.brandHomeBtn.onkeydown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      showHome(true);
    }
  };
}

async function routeFromHash(restoreScroll = false) {
  const h = window.location.hash || '';
  if (h.startsWith('#file=')) {
    const rel = decodeURIComponent(h.slice(6));
    if (rel) {
      await loadFile(rel, null, null, false, false, restoreScroll);
      return;
    }
  }
  if (h.startsWith('#folder=')) {
    const folder = decodeURIComponent(h.slice(8));
    if (folder) {
      loadChapterFolder(folder, false, 'notes', restoreScroll);
      return;
    }
  }
  if (h.startsWith('#qbank=')) {
    const folder = decodeURIComponent(h.slice(7));
    if (folder) {
      await loadChapterQbankHub(folder, false, restoreScroll);
      return;
    }
  }
  if (h.startsWith('#analytics')) {
    const parts = h.split('=');
    const filterCh = parts[1] ? decodeURIComponent(parts[1]) : null;
    await loadTestAnalyticsView(filterCh, false, restoreScroll);
    return;
  }
  if (h === '#custom-test') {
    await loadCustomTestBuilder([], false, restoreScroll);
    return;
  }
  showHome(false, restoreScroll);
}

let ignoreNextHashChange = false;
function setAppHash(targetHash) {
  if (window.location.hash === targetHash) return;
  ignoreNextHashChange = true;
  window.location.hash = targetHash;
}

window.addEventListener('hashchange', () => {
  if (ignoreNextHashChange) {
    ignoreNextHashChange = false;
    return;
  }
  routeFromHash(true);
});

let lastVersionCheckAt = 0;

async function checkForUpdates(force = false) {
  const now = Date.now();
  if (!force && now - lastVersionCheckAt < 30000) return;
  lastVersionCheckAt = now;
  try {
    const vRes = await fetch('/api/version');
    if (!vRes.ok) return;
    const { version } = await vRes.json();
    const localVer = getCachedVersion();
    if (!version || (localVer && version === localVer)) return;

    const idxRes = await fetch('/api/index');
    if (!idxRes.ok) return;
    const newIdx = await idxRes.json();
    const { changedCount, changedPaths } = invalidateChangedFiles(newIdx);
    state.index = newIdx;
    setCachedIndex(newIdx);
    renderSidebar();
    populateModalSelectors();
    if (state.view === 'home') renderHome();
    else if (state.currentPath && changedPaths.has(state.currentPath) && !document.body.classList.contains('is-editing')) {
      await loadFile(state.currentPath, state.currentChapter, null, false, true);
    }
    if (changedCount > 0) showToast(`Synced ${changedCount} updated ${changedCount === 1 ? 'file' : 'files'}`);
  } catch {}
}

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') checkForUpdates(false);
});

async function startNotebookApp() {
  const gate = document.getElementById('authGate');
  const shell = document.getElementById('appShell');
  if (gate) gate.classList.add('hidden');
  if (shell) shell.classList.remove('hidden');

  const cached = getCachedIndex();
  if (cached && Array.isArray(cached.chapters)) {
    state.index = cached;
    renderSidebar();
    populateModalSelectors();
    await routeFromHash();
    checkForUpdates(true);
  } else {
    const res = await fetch('/api/index');
    state.index = await res.json();
    setCachedIndex(state.index);
    renderSidebar();
    populateModalSelectors();
    await routeFromHash();
  }
}

function showAuthGate() {
  const gate = document.getElementById('authGate');
  const shell = document.getElementById('appShell');
  const passInput = document.getElementById('authPassInput');
  const errEl = document.getElementById('authError');
  if (shell) shell.classList.add('hidden');
  if (gate) gate.classList.remove('hidden');
  if (errEl) { errEl.classList.add('hidden'); errEl.textContent = ''; }
  if (passInput) {
    passInput.value = '';
    setTimeout(() => passInput.focus(), 50);
  }
}

function wireAuthGate() {
  const form = document.getElementById('authForm');
  const passInput = document.getElementById('authPassInput');
  const eyeBtn = document.getElementById('authEyeBtn');
  const errEl = document.getElementById('authError');
  const submitBtn = document.getElementById('authSubmitBtn');
  const lockBtn = document.getElementById('menuLockBtn');

  if (eyeBtn && passInput) {
    eyeBtn.onclick = () => {
      passInput.type = passInput.type === 'password' ? 'text' : 'password';
      passInput.focus();
    };
  }
  if (form && passInput) {
    form.onsubmit = async (e) => {
      e.preventDefault();
      if (errEl) errEl.classList.add('hidden');
      if (submitBtn) submitBtn.disabled = true;
      try {
        const res = await fetch('/api/auth/unlock', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ passcode: passInput.value }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.ok) {
          if (errEl) {
            errEl.textContent = data.error || 'Incorrect passcode';
            errEl.classList.remove('hidden');
          }
          passInput.select();
          return;
        }
        await startNotebookApp();
      } catch {
        if (errEl) {
          errEl.textContent = 'Connection error — please try again';
          errEl.classList.remove('hidden');
        }
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    };
  }
  if (lockBtn) {
    lockBtn.onclick = async () => {
      el.moreMenu?.classList.add('hidden');
      try { await fetch('/api/auth/logout', { method: 'POST' }); } catch {}
      showAuthGate();
      showToast('Notebook locked');
    };
  }
}

async function init() {
  applyTheme(localStorage.getItem('tgt-theme') || 'light');
  wireAuthGate();
  try {
    const res = await fetch('/api/auth/status');
    const data = await res.json();
    if (data && data.authenticated) {
      await startNotebookApp();
    } else {
      showAuthGate();
    }
  } catch {
    showAuthGate();
  }
}

init();
