import { getCurrentLang, t } from './i18n.js';

const MANUAL_GITHUB_USER = '';
const MANUAL_GITHUB_REPO = '';
const MANUAL_GITHUB_BRANCH = '';
const DECKS_ROOT = 'decks';
const TREE_CACHE_TTL_MS = 10 * 60 * 1000;

let treeRoot = null;
let ghInfo = null;
const checkedFiles = new Set();
let collator = new Intl.Collator(getCurrentLang(), { numeric: true, sensitivity: 'base' });

let ui = null;

export function updateTreeCollator(lang) {
  collator = new Intl.Collator(lang, { numeric: true, sensitivity: 'base' });
  if (treeRoot && ui) {
    renderTree();
  }
}

export function clearCheckedFiles() {
  checkedFiles.clear();
  if (treeRoot && ui) refreshCheckStates();
}

function encodePath(path) {
  return path.split('/').map(encodeURIComponent).join('/');
}

function displayName(filename) {
  return filename.replace(/\.[^/.]+$/, '');
}

function normalize(str) {
  return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function detectRepo() {
  let user = MANUAL_GITHUB_USER;
  let repo = MANUAL_GITHUB_REPO;

  if (!user || !repo) {
    const host = window.location.hostname;
    const pathParts = window.location.pathname.split('/').filter(Boolean);
    if (host.endsWith('.github.io') && pathParts.length > 0) {
      user = host.replace('.github.io', '');
      repo = pathParts[0];
    }
  }
  return (user && repo) ? { user, repo } : null;
}

function buildTree(filePaths) {
  const root = { name: '', path: DECKS_ROOT, folders: new Map(), files: [] };
  const prefix = DECKS_ROOT + '/';

  for (const fullPath of filePaths) {
    const rel = fullPath.slice(prefix.length);
    const parts = rel.split('/');
    const filename = parts.pop();

    let node = root;
    let acc = DECKS_ROOT;
    for (const part of parts) {
      acc += '/' + part;
      if (!node.folders.has(part)) {
        node.folders.set(part, { name: part, path: acc, folders: new Map(), files: [] });
      }
      node = node.folders.get(part);
    }
    node.files.push({ name: filename, path: fullPath });
  }
  return root;
}

function setTreeMessage(msg) {
  ui.deckTreeEl.innerHTML = '';
  const div = document.createElement('div');
  div.className = 'tree-message';
  div.textContent = msg;
  ui.deckTreeEl.appendChild(div);
  ui.expandAllBtn.disabled = ui.collapseAllBtn.disabled = ui.uncheckAllBtn.disabled = true;
  ui.treeFilter.disabled = true;
}

function getCachedTree(cacheKey) {
  try {
    const raw = sessionStorage.getItem(cacheKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (Date.now() - parsed.timestamp > TREE_CACHE_TTL_MS) {
      sessionStorage.removeItem(cacheKey);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function setCachedTree(cacheKey, payload) {
  try {
    sessionStorage.setItem(cacheKey, JSON.stringify({ ...payload, timestamp: Date.now() }));
  } catch {
    // Ignore storage quota errors
  }
}

async function loadGitHubDecks() {
  const detected = detectRepo();
  if (!detected) {
    setTreeMessage(t('noRepoDetected'));
    return;
  }

  const cacheKey = `fc_tree_${detected.user}_${detected.repo}_${MANUAL_GITHUB_BRANCH || 'default'}`;
  const cached = getCachedTree(cacheKey);
  if (cached) {
    ghInfo = cached.ghInfo;
    if (cached.csvPaths.length === 0) {
      setTreeMessage(t('noCsvFound'));
      return;
    }
    treeRoot = buildTree(cached.csvPaths);
    renderTree();
    return;
  }

  try {
    let branch = MANUAL_GITHUB_BRANCH;
    if (!branch) {
      const repoRes = await fetch(`https://api.github.com/repos/${detected.user}/${detected.repo}`);
      if (!repoRes.ok) throw new Error('repo');
      branch = (await repoRes.json()).default_branch;
    }

    ghInfo = { user: detected.user, repo: detected.repo, branch };

    const treeRes = await fetch(
      `https://api.github.com/repos/${ghInfo.user}/${ghInfo.repo}/git/trees/${encodeURIComponent(branch)}?recursive=1`
    );
    if (!treeRes.ok) throw new Error('tree');
    const data = await treeRes.json();

    if (data.truncated) {
      console.warn('Arborescence tronquée par GitHub : certains decks peuvent manquer.');
    }

    const prefix = DECKS_ROOT + '/';
    const csvPaths = data.tree
      .filter(n => n.type === 'blob' && n.path.startsWith(prefix) && n.path.toLowerCase().endsWith('.csv'))
      .map(n => n.path);

    setCachedTree(cacheKey, { ghInfo, csvPaths });

    if (csvPaths.length === 0) {
      setTreeMessage(t('noCsvFound'));
      return;
    }

    treeRoot = buildTree(csvPaths);
    renderTree();
  } catch (err) {
    console.error(err);
    setTreeMessage(t('repoLoadError'));
  }
}

function collectFiles(node, out = []) {
  node.files.forEach(f => out.push(f.path));
  node.folders.forEach(sub => collectFiles(sub, out));
  return out;
}

function sortedFolders(node) {
  return [...node.folders.values()].sort((a, b) => collator.compare(a.name, b.name));
}

function sortedFiles(node) {
  return [...node.files].sort((a, b) => collator.compare(a.name, b.name));
}

function nodeMatches(node, query) {
  if (!query) return true;
  if (normalize(node.name || '').includes(query)) return true;
  if (node.files.some(f => normalize(f.path).includes(query))) return true;
  for (const sub of node.folders.values()) {
    if (nodeMatches(sub, query)) return true;
  }
  return false;
}

function captureOpenState() {
  const state = new Set();
  ui.deckTreeEl.querySelectorAll('.tree-node[data-folder]').forEach(li => {
    const ch = li.querySelector(':scope > .tree-children');
    if (ch && !ch.classList.contains('collapsed')) state.add(li.dataset.folder);
  });
  return state;
}

function renderTree() {
  const query = normalize(ui.treeFilter.value.trim());
  const openState = captureOpenState();

  ui.deckTreeEl.innerHTML = '';
  ui.expandAllBtn.disabled = ui.collapseAllBtn.disabled = ui.uncheckAllBtn.disabled = false;
  ui.treeFilter.disabled = false;

  const rootUl = document.createElement('ul');
  rootUl.style.listStyle = 'none';
  renderChildren(treeRoot, rootUl, query, openState, 0);

  if (!rootUl.children.length) {
    setTreeMessage(t('noDeckMatches'));
    ui.treeFilter.disabled = false;
    ui.expandAllBtn.disabled = ui.collapseAllBtn.disabled = false;
    return;
  }

  ui.deckTreeEl.appendChild(rootUl);
  refreshCheckStates();
}

function renderChildren(node, ul, query, openState, depth) {
  for (const folder of sortedFolders(node)) {
    if (!nodeMatches(folder, query)) continue;
    ul.appendChild(renderFolder(folder, query, openState, depth));
  }
  for (const file of sortedFiles(node)) {
    if (query && !normalize(file.path).includes(query)) continue;
    ul.appendChild(renderFile(file));
  }
}

function renderFolder(folder, query, openState, depth) {
  const li = document.createElement('li');
  li.className = 'tree-node';
  li.dataset.folder = folder.path;

  const row = document.createElement('div');
  row.className = 'tree-row';

  const toggle = document.createElement('span');
  toggle.className = 'tree-toggle';
  toggle.textContent = '▶';

  const cb = document.createElement('input');
  cb.type = 'checkbox';
  cb.dataset.folderCb = folder.path;

  const label = document.createElement('span');
  label.className = 'tree-label folder';
  label.textContent = '📁 ' + folder.name;

  const total = collectFiles(folder).length;
  const count = document.createElement('span');
  count.className = 'tree-count';
  count.textContent = total;

  row.append(toggle, cb, label, count);

  const childrenUl = document.createElement('ul');
  childrenUl.className = 'tree-children';
  childrenUl.style.listStyle = 'none';
  renderChildren(folder, childrenUl, query, openState, depth + 1);

  const shouldOpen = !!query || openState.has(folder.path);
  if (!shouldOpen) childrenUl.classList.add('collapsed');
  toggle.classList.toggle('open', shouldOpen);

  const toggleOpen = () => {
    const collapsed = childrenUl.classList.toggle('collapsed');
    toggle.classList.toggle('open', !collapsed);
  };

  toggle.addEventListener('click', (e) => { e.stopPropagation(); toggleOpen(); });
  label.addEventListener('click', (e) => { e.stopPropagation(); toggleOpen(); });
  count.addEventListener('click', (e) => { e.stopPropagation(); toggleOpen(); });

  cb.addEventListener('click', (e) => e.stopPropagation());
  cb.addEventListener('change', () => {
    const files = collectFiles(folder);
    files.forEach(p => cb.checked ? checkedFiles.add(p) : checkedFiles.delete(p));
    refreshCheckStates();
  });

  row.addEventListener('click', toggleOpen);

  li.append(row, childrenUl);
  return li;
}

function renderFile(file) {
  const li = document.createElement('li');
  li.className = 'tree-node';

  const row = document.createElement('div');
  row.className = 'tree-row';

  const spacer = document.createElement('span');
  spacer.className = 'tree-toggle leaf';
  spacer.textContent = '▶';

  const cb = document.createElement('input');
  cb.type = 'checkbox';
  cb.dataset.filePath = file.path;
  cb.addEventListener('click', (e) => e.stopPropagation());
  cb.addEventListener('change', () => {
    cb.checked ? checkedFiles.add(file.path) : checkedFiles.delete(file.path);
    refreshCheckStates();
  });

  const label = document.createElement('span');
  label.className = 'tree-label';
  label.textContent = '📄 ' + displayName(file.name);
  label.title = file.path;

  row.addEventListener('click', () => cb.click());

  row.append(spacer, cb, label);
  li.appendChild(row);
  return li;
}

function findFolder(node, path) {
  if (node.path === path) return node;
  for (const sub of node.folders.values()) {
    const found = findFolder(sub, path);
    if (found) return found;
  }
  return null;
}

export function refreshCheckStates() {
  if (!ui) return;
  ui.deckTreeEl.querySelectorAll('input[data-file-path]').forEach(cb => {
    cb.checked = checkedFiles.has(cb.dataset.filePath);
  });

  ui.deckTreeEl.querySelectorAll('input[data-folder-cb]').forEach(cb => {
    const folder = findFolder(treeRoot, cb.dataset.folderCb);
    if (!folder) return;
    const files = collectFiles(folder);
    const n = files.filter(p => checkedFiles.has(p)).length;
    cb.checked = n > 0 && n === files.length;
    cb.indeterminate = n > 0 && n < files.length;
  });

  const n = checkedFiles.size;
  ui.treeSummary.textContent = n === 0
    ? t('noDeckSelected')
    : t('decksSelected', n);
  ui.loadSelectedBtn.disabled = n === 0;
}

function setAllOpen(open) {
  ui.deckTreeEl.querySelectorAll('.tree-children').forEach(ul => ul.classList.toggle('collapsed', !open));
  ui.deckTreeEl.querySelectorAll('.tree-toggle:not(.leaf)').forEach(el => el.classList.toggle('open', open));
}

export function initTree(elements, { csvInput, showToast }) {
  ui = elements;

  ui.treeFilter.addEventListener('input', () => { if (treeRoot) renderTree(); });
  ui.expandAllBtn.addEventListener('click', () => setAllOpen(true));
  ui.collapseAllBtn.addEventListener('click', () => setAllOpen(false));
  ui.uncheckAllBtn.addEventListener('click', clearCheckedFiles);

  ui.loadSelectedBtn.addEventListener('click', async () => {
    if (!ghInfo || checkedFiles.size === 0) return;

    const paths = [...checkedFiles].sort(collator.compare);
    ui.loadSelectedBtn.disabled = true;
    csvInput.value = t('loading');

    try {
      const texts = await Promise.all(paths.map(async (p) => {
        const url = `https://raw.githubusercontent.com/${ghInfo.user}/${ghInfo.repo}/${encodeURIComponent(ghInfo.branch)}/${encodePath(p)}`;
        const res = await fetch(url);
        if (!res.ok) throw new Error(p);
        let txt = await res.text();
        if (txt.charCodeAt(0) === 0xFEFF) txt = txt.slice(1);
        return txt.replace(/\r\n?/g, '\n').trim();
      }));

      csvInput.value = texts.filter(Boolean).join('\n');
      showToast(t('decksLoadedToast', paths.length));
    } catch (e) {
      alert(t('downloadError', e.message));
      csvInput.value = '';
    } finally {
      ui.loadSelectedBtn.disabled = checkedFiles.size === 0;
    }
  });

  loadGitHubDecks();
}
