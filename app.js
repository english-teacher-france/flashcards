/* ======================================================
   CONFIGURATION GITHUB (facultative, utile en local)
   ====================================================== */
const MANUAL_GITHUB_USER = '';
const MANUAL_GITHUB_REPO = '';
const MANUAL_GITHUB_BRANCH = ''; // empty = detected default branch
const DECKS_ROOT = 'decks';

/* ======================================================
   I18N (EN / FR)
   ====================================================== */
const TRANSLATIONS = {
  en: {
    themeToggleTitle: 'Toggle theme',
    clearAll: 'Clear all',
    cancel: 'Cancel',
    confirm: 'Clear',
    reverseMode: 'Answer → Question',
    questionBadge: 'Question',
    answerBadge: 'Answer',
    shuffleOnStart: 'Shuffle on start',
    uploadFile: '📁 Open file',
    fileLoaded: (name) => `${name} loaded ✓`,
    fileReadError: 'Unable to read that file.',
    decksLabel: 'GitHub repository decks (select one or more files / folders):',
    treeFilterPlaceholder: 'Filter decks…',
    expand: 'Expand',
    expandTitle: 'Expand all',
    collapse: 'Collapse',
    collapseTitle: 'Collapse all',
    uncheck: 'Uncheck',
    uncheckTitle: 'Uncheck all',
    searchingFiles: 'Searching for files...',
    loadSelected: 'Load selection into text area',
    csvInputLabel: 'Or paste your CSV / text list below:',
    csvInputPlaceholder: 'Question 1 ; Answer 1\nQuestion 2 ; Answer 2\n"Question, with comma" ; "Answer on\ntwo lines"',
    delimiterLabel: 'Delimiter: ',
    delimAuto: 'Auto-detect',
    delimSemicolon: 'Semicolon ( ; )',
    delimSlash: 'Slash ( / )',
    delimComma: 'Comma ( , )',
    delimTab: 'Tab',
    langLabel: 'Language: ',
    start: 'Start',
    changeList: 'Change list',
    changeListTitle: 'Clear and change list',
    cardCounter: (i, total) => `Card ${i} / ${total}`,
    projectionBtn: '🖥️ Board',
    projectionBtnTitle: 'Enlarge card for board projection',
    shuffleBtn: '🔀 Shuffle',
    shuffleBtnTitle: 'Shuffle card order',
    prevBtn: '← Previous',
    flipBtn: 'Flip (Space)',
    nextBtn: 'Next →',
    kbdHint: 'Navigation: <kbd>←</kbd> Previous | <kbd>→</kbd> Next | <kbd>↑</kbd> <kbd>↓</kbd> or <kbd>Space</kbd> Flip · <kbd>B</kbd>/<kbd>F</kbd> Board · <kbd>S</kbd> Shuffle · <kbd>Esc</kbd> Exit',
    touchHint: 'Swipe ← → to navigate, ↑ ↓ to flip the card. Use B/F for Board, S to shuffle, Esc to exit.',
    projectionOn: 'Board mode enabled 🖥️',
    projectionOff: 'Board mode disabled',
    fullscreenUnavailable: 'Fullscreen is unavailable in this browser.',
    sharedDeckNotFound: 'The shared deck could not be found.',
    noRepoDetected: '(Detection active on GitHub Pages — or set MANUAL_GITHUB_USER / REPO in the script)',
    noCsvFound: '(No .csv files found in /decks)',
    repoLoadError: '(Unable to load repository files)',
    noDeckMatches: 'No deck matches the filter.',
    noDeckSelected: 'No deck selected.',
    decksSelected: (n) => `${n} deck${n > 1 ? 's' : ''} selected.`,
    loading: 'Loading...',
    decksLoadedToast: (n) => `${n} deck${n > 1 ? 's' : ''} loaded ✓`,
    downloadError: (msg) => 'Error downloading: ' + msg,
    confirmClear: 'Do you want to clear the current content?',
    shuffledToast: 'Cards shuffled! 🔀',
    alertNoData: 'Please paste data or select a file.',
    alertNoValidCards: 'No valid cards found. Please check that your delimiter matches.',
    clearConfirmMessage: 'Do you want to clear the current content?'
  },
  fr: {
    themeToggleTitle: 'Basculer le thème',
    clearAll: 'Tout effacer',
    cancel: 'Annuler',
    confirm: 'Effacer',
    reverseMode: 'Réponse → Question',
    questionBadge: 'Question',
    answerBadge: 'Réponse',
    shuffleOnStart: 'Mélanger au démarrage',
    uploadFile: '📁 Ouvrir un fichier',
    fileLoaded: (name) => `${name} chargé ✓`,
    fileReadError: 'Impossible de lire ce fichier.',
    decksLabel: 'Decks du dépôt GitHub (cochez un ou plusieurs fichiers / dossiers) :',
    treeFilterPlaceholder: 'Filtrer les decks…',
    expand: 'Déplier',
    expandTitle: 'Tout déplier',
    collapse: 'Replier',
    collapseTitle: 'Tout replier',
    uncheck: 'Décocher',
    uncheckTitle: 'Tout décocher',
    searchingFiles: 'Recherche des fichiers...',
    loadSelected: 'Charger la sélection dans la zone de texte',
    csvInputLabel: 'Ou collez votre liste CSV / texte ci-dessous :',
    csvInputPlaceholder: 'Question 1 ; Réponse 1\nQuestion 2 ; Réponse 2\n"Question, avec virgule" ; "Réponse sur\ndeux lignes"',
    delimiterLabel: 'Séparateur : ',
    delimAuto: 'Détection automatique',
    delimSemicolon: 'Point-virgule ( ; )',
    delimSlash: 'Slash ( / )',
    delimComma: 'Virgule ( , )',
    delimTab: 'Tabulation',
    langLabel: 'Langue : ',
    start: 'Démarrer',
    changeList: 'Changer de liste',
    changeListTitle: 'Vider et changer de liste',
    cardCounter: (i, total) => `Carte ${i} / ${total}`,
    projectionBtn: '🖥️ Tableau',
    projectionBtnTitle: 'Agrandir la carte pour projection sur tableau',
    shuffleBtn: '🔀 Mélanger',
    shuffleBtnTitle: "Mélanger l'ordre des cartes",
    prevBtn: '← Précédent',
    flipBtn: 'Retourner (Espace)',
    nextBtn: 'Suivant →',
    kbdHint: 'Navigation : <kbd>←</kbd> Précédente | <kbd>→</kbd> Suivante | <kbd>↑</kbd> <kbd>↓</kbd> ou <kbd>Espace</kbd> Retourner · <kbd>B</kbd>/<kbd>F</kbd> Tableau · <kbd>S</kbd> Mélanger · <kbd>Échap</kbd> Quitter',
    touchHint: 'Glissez ← → pour naviguer, ↑ ↓ pour retourner. B/F : tableau, S : mélanger, Échap : quitter.',
    projectionOn: 'Mode tableau activé 🖥️',
    projectionOff: 'Mode tableau désactivé',
    fullscreenUnavailable: 'Le plein écran n’est pas disponible dans ce navigateur.',
    sharedDeckNotFound: 'Le deck partagé est introuvable.',
    noRepoDetected: '(Détection active sur GitHub Pages — ou renseignez MANUAL_GITHUB_USER / REPO dans le script)',
    noCsvFound: '(Aucun fichier .csv trouvé dans /decks)',
    repoLoadError: '(Impossible de charger les fichiers du dépôt)',
    noDeckMatches: 'Aucun deck ne correspond au filtre.',
    noDeckSelected: 'Aucun deck sélectionné.',
    decksSelected: (n) => `${n} deck${n > 1 ? 's' : ''} sélectionné${n > 1 ? 's' : ''}.`,
    loading: 'Chargement en cours...',
    decksLoadedToast: (n) => `${n} deck${n > 1 ? 's' : ''} chargé${n > 1 ? 's' : ''} ✓`,
    downloadError: (msg) => 'Erreur lors du téléchargement de : ' + msg,
    confirmClear: 'Voulez-vous effacer le contenu actuel ?',
    shuffledToast: 'Cartes mélangées ! 🔀',
    alertNoData: 'Veuillez coller des données ou sélectionner un fichier.',
    alertNoValidCards: 'Aucune carte valide trouvée. Vérifiez que votre séparateur correspond bien.',
    clearConfirmMessage: 'Voulez-vous effacer le contenu actuel ?'
  }
};

let currentLang = localStorage.getItem('fc_lang') || 'en';
if (!TRANSLATIONS[currentLang]) currentLang = 'en';

function t(key, ...args) {
  const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  const val = dict[key];
  return typeof val === 'function' ? val(...args) : val;
}

/* ======================================================
   ÉTAT
   ====================================================== */
let cards = [];
let currentIndex = 0;
let isFlipped = false;
let isNavigating = false;
let reverseMode = false;
let modalResolve = null;
const shareParams = new URLSearchParams(window.location.search);

// Arbre : racine { folders: Map, files: [] }
let treeRoot = null;
let ghInfo = null;                 // { user, repo, branch }
const checkedFiles = new Set();    // chemins complets (decks/xx/yy.csv)

/* ======================================================
   ÉLÉMENTS UI
   ====================================================== */
const $ = (id) => document.getElementById(id);

const setupView = $('setup-view');
const appView = $('app-view');
const csvInput = $('csv-input');
const startBtn = $('start-btn');
const editBtn = $('edit-btn');
const clearInputBtn = $('clear-input-btn');
const cardElement = $('card');
const cardScene = $('card-scene');
const rectoText = $('recto-text');
const versoText = $('verso-text');
const prevBtn = $('prev-btn');
const nextBtn = $('next-btn');
const flipBtn = $('flip-btn');
const shuffleBtn = $('shuffle-btn');
const projectionBtn = $('projection-btn');
const counter = $('counter');
const progressFill = $('progress-fill');
const progressTrack = $('progress-track');
const delimiterSelect = $('delimiter');
const langSelect = $('lang-select');
const toast = $('toast');
const themeToggleBtn = $('theme-toggle');
const themeIcon = $('theme-icon');
const uploadFileBtn = $('upload-file-btn');
const csvFileInput = $('csv-file-input');
const shuffleOnStart = $('shuffle-on-start');
const reverseModeToggle = $('reverse-mode-toggle');
const reverseModeBtn = $('reverse-mode-btn');
const confirmOverlay = $('confirm-overlay');
const confirmMessage = $('confirm-message');

const deckTreeEl = $('deck-tree');
const treeFilter = $('tree-filter');
const treeSummary = $('tree-summary');
const expandAllBtn = $('expand-all-btn');
const collapseAllBtn = $('collapse-all-btn');
const uncheckAllBtn = $('uncheck-all-btn');
const loadSelectedBtn = $('load-selected-btn');

function applyLanguage(lang) {
  currentLang = TRANSLATIONS[lang] ? lang : 'en';
  localStorage.setItem('fc_lang', currentLang);
  document.documentElement.lang = currentLang;
  if (langSelect) langSelect.value = currentLang;

  themeToggleBtn.title = t('themeToggleTitle');
  clearInputBtn.textContent = t('clearAll');
  $('decks-label').textContent = t('decksLabel');
  treeFilter.placeholder = t('treeFilterPlaceholder');
  expandAllBtn.textContent = t('expand');
  expandAllBtn.title = t('expandTitle');
  collapseAllBtn.textContent = t('collapse');
  collapseAllBtn.title = t('collapseTitle');
  uncheckAllBtn.textContent = t('uncheck');
  uncheckAllBtn.title = t('uncheckTitle');
  loadSelectedBtn.textContent = t('loadSelected');
  $('csv-input-label').textContent = t('csvInputLabel');
  csvInput.placeholder = t('csvInputPlaceholder');
  $('delimiter-label').textContent = t('delimiterLabel');
  delimiterSelect.options[0].textContent = t('delimAuto');
  delimiterSelect.options[1].textContent = t('delimSemicolon');
  delimiterSelect.options[2].textContent = t('delimSlash');
  delimiterSelect.options[3].textContent = t('delimComma');
  delimiterSelect.options[4].textContent = t('delimTab');
  $('lang-label').textContent = t('langLabel');
  $('shuffle-on-start-label').textContent = t('shuffleOnStart');
  uploadFileBtn.textContent = t('uploadFile');
  reverseModeToggle.textContent = t('reverseMode');
  reverseModeBtn.textContent = t('reverseMode');
  $('front-badge').textContent = reverseMode ? t('answerBadge') : t('questionBadge');
  $('back-badge').textContent = reverseMode ? t('questionBadge') : t('answerBadge');
  $('confirm-title').textContent = t('clearAll');
  confirmMessage.textContent = t('clearConfirmMessage');
  $('confirm-cancel').textContent = t('cancel');
  $('confirm-accept').textContent = t('confirm');
  startBtn.textContent = t('start');
  editBtn.textContent = t('changeList');
  editBtn.title = t('changeListTitle');
  projectionBtn.textContent = t('projectionBtn');
  projectionBtn.title = t('projectionBtnTitle');
  shuffleBtn.textContent = t('shuffleBtn');
  shuffleBtn.title = t('shuffleBtnTitle');
  prevBtn.textContent = t('prevBtn');
  flipBtn.textContent = t('flipBtn');
  nextBtn.textContent = t('nextBtn');
  $('kbd-hint').innerHTML = t('kbdHint');
  $('touch-hint').textContent = t('touchHint');

  if (treeRoot) {
    refreshCheckStates();
  }
  if (cards.length > 0) {
    counter.innerText = t('cardCounter', currentIndex + 1, cards.length);
  } else {
    counter.innerText = t('cardCounter', 0, 0);
  }
}

langSelect.addEventListener('change', (e) => applyLanguage(e.target.value));
applyLanguage(currentLang);

/* ======================================================
   THÈME
   ====================================================== */
function initTheme() {
  const saved = localStorage.getItem('fc_theme');
  if (saved) return setTheme(saved);
  const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
  setTheme(prefersLight ? 'light' : 'dark');
}

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('fc_theme', theme);
  themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
}

themeToggleBtn.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  setTheme(current === 'dark' ? 'light' : 'dark');
});

initTheme();

/* ======================================================
   MODE TABLEAU / PROJECTION
   ====================================================== */
async function setProjectionMode(active, requestFullscreen = true) {
  document.body.classList.toggle('projection-mode', active);
  projectionBtn.classList.toggle('active', active);
  projectionBtn.setAttribute('aria-pressed', String(active));
  if (active && requestFullscreen && document.documentElement.requestFullscreen && !document.fullscreenElement) {
    try { await document.documentElement.requestFullscreen(); }
    catch (error) { showToast(t('fullscreenUnavailable')); }
  } else if (!active && document.fullscreenElement && document.exitFullscreen) {
    try { await document.exitFullscreen(); } catch (error) { /* Browser may already be leaving fullscreen. */ }
  }
  showToast(active ? t('projectionOn') : t('projectionOff'));
}

function toggleProjectionMode() {
  return setProjectionMode(!document.body.classList.contains('projection-mode'));
}

projectionBtn.addEventListener('click', toggleProjectionMode);
document.addEventListener('fullscreenchange', () => {
  const active = Boolean(document.fullscreenElement);
  document.body.classList.toggle('projection-mode', active);
  projectionBtn.classList.toggle('active', active);
  projectionBtn.setAttribute('aria-pressed', String(active));
});

/* ======================================================
   TOAST
   ====================================================== */
let toastTimeout;
function showToast(message) {
  toast.innerText = message;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 2000);
}

/* ======================================================
   UTILITAIRES
   ====================================================== */
const collator = new Intl.Collator(currentLang, { numeric: true, sensitivity: 'base' });

function encodePath(path) {
  return path.split('/').map(encodeURIComponent).join('/');
}

function displayName(filename) {
  return filename.replace(/\.[^/.]+$/, '');
}

function normalize(str) {
  return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

/* ======================================================
   ARBORESCENCE GITHUB (récursive)
   ====================================================== */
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
  deckTreeEl.innerHTML = '';
  const div = document.createElement('div');
  div.className = 'tree-message';
  div.textContent = msg;
  deckTreeEl.appendChild(div);
  expandAllBtn.disabled = collapseAllBtn.disabled = uncheckAllBtn.disabled = true;
  treeFilter.disabled = true;
}

async function loadGitHubDecks() {
  const detected = detectRepo();
  if (!detected) {
    setTreeMessage(t('noRepoDetected'));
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

    // Un seul appel pour tout l'arbre (récursif)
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

    if (csvPaths.length === 0) {
      setTreeMessage(t('noCsvFound'));
      return;
    }

    treeRoot = buildTree(csvPaths);
    renderTree();
    await applySharedDeck();
  } catch (err) {
    console.error(err);
    setTreeMessage(t('repoLoadError'));
  }
}

/* ======================================================
   ARBRE : RENDU, SÉLECTION, FILTRE
   ====================================================== */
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

// Retourne true si le noeud (ou un descendant) correspond au filtre
function nodeMatches(node, query) {
  if (!query) return true;
  if (normalize(node.name || '').includes(query)) return true;
  if (node.files.some(f => normalize(f.path).includes(query))) return true;
  for (const sub of node.folders.values()) {
    if (nodeMatches(sub, query)) return true;
  }
  return false;
}

function renderTree() {
  const query = normalize(treeFilter.value.trim());
  const openState = captureOpenState();

  deckTreeEl.innerHTML = '';
  expandAllBtn.disabled = collapseAllBtn.disabled = uncheckAllBtn.disabled = false;
  treeFilter.disabled = false;

  const rootUl = document.createElement('ul');
  rootUl.style.listStyle = 'none';
  renderChildren(treeRoot, rootUl, query, openState, 0);

  if (!rootUl.children.length) {
    setTreeMessage(t('noDeckMatches'));
    treeFilter.disabled = false;
    expandAllBtn.disabled = collapseAllBtn.disabled = false;
    return;
  }

  deckTreeEl.appendChild(rootUl);
  refreshCheckStates();
}

function captureOpenState() {
  const state = new Set();
  deckTreeEl.querySelectorAll('.tree-node[data-folder]').forEach(li => {
    const ch = li.querySelector(':scope > .tree-children');
    if (ch && !ch.classList.contains('collapsed')) state.add(li.dataset.folder);
  });
  return state;
}

function renderChildren(node, ul, query, openState, depth) {
  for (const folder of sortedFolders(node)) {
    if (!nodeMatches(folder, query)) continue;
    ul.appendChild(renderFolder(folder, query, openState, depth));
  }
  for (const file of sortedFiles(node)) {
    if (query && !normalize(file.path).includes(query) && !folderNameMatchesPath(file.path, query)) continue;
    ul.appendChild(renderFile(file));
  }
}

function folderNameMatchesPath(path, query) {
  return normalize(path).includes(query);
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

  // Ouvert si : filtre actif, ou déjà ouvert avant re-rendu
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

// Met à jour les cases (état coché / indéterminé) et le résumé
function refreshCheckStates() {
  deckTreeEl.querySelectorAll('input[data-file-path]').forEach(cb => {
    cb.checked = checkedFiles.has(cb.dataset.filePath);
  });

  deckTreeEl.querySelectorAll('input[data-folder-cb]').forEach(cb => {
    const folder = findFolder(treeRoot, cb.dataset.folderCb);
    if (!folder) return;
    const files = collectFiles(folder);
    const n = files.filter(p => checkedFiles.has(p)).length;
    cb.checked = n > 0 && n === files.length;
    cb.indeterminate = n > 0 && n < files.length;
  });

  const n = checkedFiles.size;
  treeSummary.textContent = n === 0
    ? t('noDeckSelected')
    : t('decksSelected', n);
  loadSelectedBtn.disabled = n === 0;
}

function findFolder(node, path) {
  if (node.path === path) return node;
  for (const sub of node.folders.values()) {
    const found = findFolder(sub, path);
    if (found) return found;
  }
  return null;
}

function setAllOpen(open) {
  deckTreeEl.querySelectorAll('.tree-children').forEach(ul => ul.classList.toggle('collapsed', !open));
  deckTreeEl.querySelectorAll('.tree-toggle:not(.leaf)').forEach(t => t.classList.toggle('open', open));
}

treeFilter.addEventListener('input', () => { if (treeRoot) renderTree(); });
expandAllBtn.addEventListener('click', () => setAllOpen(true));
collapseAllBtn.addEventListener('click', () => setAllOpen(false));
uncheckAllBtn.addEventListener('click', () => {
  checkedFiles.clear();
  refreshCheckStates();
});

// Charge les fichiers cochés et réutilise le même chemin pour les URL partagées.
async function loadCheckedDecks(paths = [...checkedFiles]) {
  if (!ghInfo || paths.length === 0) return false;
  loadSelectedBtn.disabled = true;
  csvInput.value = t('loading');
  try {
    const texts = await Promise.all(paths.map(async (p) => {
      const url = `https://raw.githubusercontent.com/${ghInfo.user}/${ghInfo.repo}/${encodeURIComponent(ghInfo.branch)}/${encodePath(p)}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(p);
      let text = await res.text();
      if (text.charCodeAt(0) === 0xFEFF) text = text.slice(1);
      return text.replace(/\r\n?/g, '\n').trim();
    }));
    csvInput.value = texts.filter(Boolean).join('\n');
    showToast(t('decksLoadedToast', paths.length));
    return true;
  } catch (e) {
    showToast(t('downloadError', e.message));
    csvInput.value = '';
    return false;
  } finally {
    loadSelectedBtn.disabled = checkedFiles.size === 0;
  }
}

loadSelectedBtn.addEventListener('click', () => loadCheckedDecks());

async function applySharedDeck() {
  const requested = shareParams.get('deck');
  if (!requested || !treeRoot) return;
  let decoded;
  try { decoded = decodeURIComponent(requested).replace(/^\/+/, ''); }
  catch { decoded = requested.replace(/^\/+/, ''); }
  const wanted = decoded.split(',').map(path => path.trim()).filter(Boolean);
  const allPaths = collectFiles(treeRoot);
  const matches = allPaths.filter(path => wanted.some(item => path === item || path.startsWith(item.replace(/\/$/, '') + '/')));
  matches.forEach(path => checkedFiles.add(path));
  if (!matches.length) {
    showToast(t('sharedDeckNotFound'));
    return;
  }
  refreshCheckStates();
  const loaded = await loadCheckedDecks(matches);
  if (loaded && (shareParams.get('autostart') === '1' || shareParams.get('board') === '1')) startFromText();
}
loadGitHubDecks();

/* ======================================================
   PARSEUR CSV (guillemets, séparateurs dans les cellules,
   retours à la ligne dans les cellules, "" échappés)
   ====================================================== */
function detectDelimiter(text) {
  if (delimiterSelect.value !== 'auto') {
    return delimiterSelect.value === '\\t' ? '\t' : delimiterSelect.value;
  }

  // Choisir le séparateur qui produit le plus de lignes cohérentes,
  // en laissant parseCSV ignorer les séparateurs dans les champs cités.
  const candidates = [';', '\t', ',', '/'];
  let best = ';';
  let bestScore = null;

  for (const candidate of candidates) {
    const rows = parseCSV(text, candidate);
    if (rows.length === 0) continue;

    const widths = new Map();
    for (const row of rows) {
      if (row.length >= 2) widths.set(row.length, (widths.get(row.length) || 0) + 1);
    }
    if (widths.size === 0) continue;

    // En cas d'égalité de fréquence, préférer le plus petit nombre de
    // colonnes (moins de risques de prendre un séparateur de contenu).
    let modalWidth = Infinity;
    let matchingRows = 0;
    for (const [width, count] of widths) {
      if (count > matchingRows || (count === matchingRows && width < modalWidth)) {
        modalWidth = width;
        matchingRows = count;
      }
    }

    const score = [matchingRows / rows.length, matchingRows, -modalWidth];
    if (bestScore === null || score.some((value, i) =>
      value > bestScore[i] && score.slice(0, i).every((v, j) => v === bestScore[j]))) {
      best = candidate;
      bestScore = score;
    }
  }

  // Semicolon is the deterministic fallback for no evidence or a tie.
  return best;
}

// Retourne un tableau de lignes, chaque ligne = tableau de cellules
function parseCSV(text, delim) {
  const rows = [];
  let row = [];
  let cell = '';
  let inQuotes = false;
  let wasQuoted = false;

  const endCell = () => {
    row.push(wasQuoted ? cell : cell.trim());
    cell = '';
    wasQuoted = false;
  };
  const endRow = () => {
    endCell();
    if (row.some(c => c !== '')) rows.push(row);
    row = [];
  };

  text = text.replace(/\r\n?/g, '\n');

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];

    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') { cell += '"'; i++; }
        else inQuotes = false;
      } else {
        cell += ch;
      }
      continue;
    }

    if (ch === '"' && cell.trim() === '') {
      // Début de cellule entre guillemets
      inQuotes = true;
      wasQuoted = true;
      cell = '';
    } else if (ch === delim) {
      endCell();
    } else if (ch === '\n') {
      endRow();
    } else {
      cell += ch;
    }
  }

  // Dernière ligne sans saut de ligne final
  if (cell !== '' || row.length > 0 || wasQuoted) endRow();

  return rows;
}

/* ======================================================
   CARTES
   ====================================================== */
function askToClear() {
  confirmOverlay.hidden = false;
  $('confirm-cancel').focus();
  return new Promise(resolve => { modalResolve = resolve; });
}
function resolveClear(answer) {
  confirmOverlay.hidden = true;
  if (modalResolve) { modalResolve(answer); modalResolve = null; }
}
$('confirm-cancel').addEventListener('click', () => resolveClear(false));
$('confirm-accept').addEventListener('click', () => resolveClear(true));
confirmOverlay.addEventListener('click', (event) => { if (event.target === confirmOverlay) resolveClear(false); });
window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !confirmOverlay.hidden) { event.preventDefault(); event.stopImmediatePropagation(); resolveClear(false); }
});
clearInputBtn.addEventListener('click', async () => {
  if (await askToClear()) {
    csvInput.value = '';
    checkedFiles.clear();
    if (treeRoot) refreshCheckStates();
    cards = [];
  }
});

uploadFileBtn.addEventListener('click', () => csvFileInput.click());
csvFileInput.addEventListener('change', async () => {
  const file = csvFileInput.files && csvFileInput.files[0];
  if (!file) return;
  try {
    csvInput.value = (await file.text()).replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
    showToast(t('fileLoaded', file.name));
  } catch { showToast(t('fileReadError')); }
  finally { csvFileInput.value = ''; }
});

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function shuffleCurrentDeck() {
  if (cards.length <= 1) return;
  shuffleArray(cards);
  currentIndex = 0;
  showCard();
  showToast(t('shuffledToast'));
}

function startFromText() {
  const text = csvInput.value.trim();
  if (!text) { showToast(t('alertNoData')); return; }

  const delim = detectDelimiter(text);
  const rows = parseCSV(text, delim);
  cards = [];

  for (const parts of rows) {
    if (parts.length < 2) continue;
    const front = parts[0];
    const back = parts.slice(1).join(delim === '\t' ? ' ' : delim + ' ').trim();
    if (front && back) cards.push({ front, back });
  }

  if (cards.length === 0) {
    showToast(t('alertNoValidCards'));
    return;
  }

  currentIndex = 0;
  if (shuffleOnStart.checked || shareParams.get('shuffle') === '1') shuffleArray(cards);
  showCard();
  setupView.style.display = 'none';
  appView.style.display = 'flex';
  if (shareParams.get('board') === '1') setProjectionMode(true);
}

function resetCardToFrontInstantly() {
  if (!isFlipped && !cardElement.classList.contains('is-flipped')) return;

  // La navigation change le contenu : revenir au recto sans laisser la
  // transition 3D afficher l'ancien verso (ou le verso de la nouvelle carte).
  cardElement.style.transition = 'none';
  cardElement.classList.remove('is-flipped');
  isFlipped = false;
  void cardElement.offsetWidth;
  cardElement.style.removeProperty('transition');
}

function showCard() {
  resetCardToFrontInstantly();

  const card = cards[currentIndex];
  rectoText.innerText = reverseMode ? card.back : card.front;
  versoText.innerText = reverseMode ? card.front : card.back;
  counter.innerText = t('cardCounter', currentIndex + 1, cards.length);

  // Barre de progression
  const pct = cards.length > 0 ? ((currentIndex + 1) / cards.length) * 100 : 0;
  progressFill.style.width = pct + '%';
  progressTrack.setAttribute('aria-valuenow', Math.round(pct));

  prevBtn.disabled = currentIndex === 0;
  nextBtn.disabled = currentIndex === cards.length - 1;
}

function toggleFlip() {
  isFlipped = !isFlipped;
  cardElement.classList.toggle('is-flipped', isFlipped);
}

function animateCardChange(direction, updateIndex) {
  if (isNavigating) return;
  isNavigating = true;
  const exitClass = direction === 'left' ? 'is-exiting-left' : 'is-exiting-right';
  const enterClass = direction === 'left' ? 'is-entering-right' : 'is-entering-left';
  const animationClasses = [
    'is-exiting-left', 'is-exiting-right', 'is-entering-left', 'is-entering-right'
  ];

  const runAnimation = (className, onComplete) => {
    cardScene.classList.remove(...animationClasses);
    // Force le recalcul pour pouvoir rejouer proprement la même animation.
    void cardScene.offsetWidth;
    let finished = false;
    let fallbackTimer;
    const finish = (event) => {
      if (finished || (event && event.target !== cardScene)) return;
      finished = true;
      clearTimeout(fallbackTimer);
      cardScene.removeEventListener('animationend', finish);
      cardScene.classList.remove(className);
      onComplete();
    };
    cardScene.addEventListener('animationend', finish);
    cardScene.classList.add(className);
    // Secours pour les navigateurs qui n'émettent pas animationend.
    fallbackTimer = setTimeout(() => finish(), 350);
  };

  runAnimation(exitClass, () => {
    updateIndex();
    showCard();
    runAnimation(enterClass, () => { isNavigating = false; });
  });
}

function nextCard() {
  if (currentIndex < cards.length - 1) {
    animateCardChange('left', () => { currentIndex++; });
  }
}

function prevCard() {
  if (currentIndex > 0) {
    animateCardChange('right', () => { currentIndex--; });
  }
}

function setReverseMode(active) {
  reverseMode = Boolean(active);
  cardElement.classList.toggle('reverse-mode', reverseMode);
  reverseModeToggle.setAttribute('aria-pressed', String(reverseMode));
  reverseModeBtn.setAttribute('aria-pressed', String(reverseMode));
  $('front-badge').textContent = reverseMode ? t('answerBadge') : t('questionBadge');
  $('back-badge').textContent = reverseMode ? t('questionBadge') : t('answerBadge');
  if (isFlipped) { isFlipped = false; cardElement.classList.remove('is-flipped'); }
}
reverseModeToggle.addEventListener('click', () => setReverseMode(!reverseMode));
reverseModeBtn.addEventListener('click', () => setReverseMode(!reverseMode));
setReverseMode(shareParams.get('reverse') === '1');
shuffleOnStart.checked = shareParams.get('shuffle') === '0' ? false : shuffleOnStart.checked;

startBtn.addEventListener('click', startFromText);
shuffleBtn.addEventListener('click', shuffleCurrentDeck);

editBtn.addEventListener('click', () => {
  if (document.body.classList.contains('projection-mode')) setProjectionMode(false);
  appView.style.display = 'none';
  setupView.style.display = 'flex';
});

flipBtn.addEventListener('click', toggleFlip);
nextBtn.addEventListener('click', nextCard);
prevBtn.addEventListener('click', prevCard);

/* ======================================================
   GESTES TACTILES (swipe)
   - gauche/droite : navigation
   - haut/bas : retourner
   - simple tap : retourner
   ====================================================== */
const SWIPE_MIN = 40;      // distance minimale (px)
const TAP_MAX = 10;        // déplacement max pour un "tap"
let touchStart = null;
let swipeHandled = false;

cardScene.addEventListener('touchstart', (e) => {
  if (e.touches.length !== 1) { touchStart = null; return; }
  const t = e.touches[0];
  touchStart = { x: t.clientX, y: t.clientY, time: Date.now() };
}, { passive: true });

cardScene.addEventListener('touchmove', (e) => {
  if (!touchStart) return;
  const t = e.touches[0];
  const dx = Math.abs(t.clientX - touchStart.x);
  const dy = Math.abs(t.clientY - touchStart.y);
  // Empêche le scroll de la page pendant un swipe vertical franc
  if (dy > dx && dy > 15 && e.cancelable) e.preventDefault();
}, { passive: false });

cardScene.addEventListener('touchend', (e) => {
  if (!touchStart) return;
  const t = e.changedTouches[0];
  const dx = t.clientX - touchStart.x;
  const dy = t.clientY - touchStart.y;
  const absX = Math.abs(dx);
  const absY = Math.abs(dy);
  touchStart = null;

  if (absX < TAP_MAX && absY < TAP_MAX) {
    // Tap : géré ici pour éviter le double déclenchement avec "click"
    swipeHandled = true;
    toggleFlip();
    return;
  }

  if (Math.max(absX, absY) < SWIPE_MIN) return;

  swipeHandled = true;
  if (absX > absY) {
    dx < 0 ? nextCard() : prevCard();
  } else {
    toggleFlip();
  }
}, { passive: true });

cardScene.addEventListener('touchcancel', () => { touchStart = null; }, { passive: true });

// Clic souris (ignoré si le toucher vient d'être traité)
cardScene.addEventListener('click', () => {
  if (swipeHandled) { swipeHandled = false; return; }
  toggleFlip();
});

/* ======================================================
   CLAVIER
   ====================================================== */
window.addEventListener('keydown', (e) => {
  const tag = document.activeElement && document.activeElement.tagName;
  if (tag === 'TEXTAREA' || tag === 'INPUT' || tag === 'SELECT' || document.activeElement?.isContentEditable) return;
  if (e.key === 'Escape') {
    if (document.body.classList.contains('projection-mode')) setProjectionMode(false);
    else if (appView.style.display === 'flex') { appView.style.display = 'none'; setupView.style.display = 'flex'; }
    return;
  }
  if (appView.style.display !== 'flex') return;
  if (e.key.toLowerCase() === 'b' || e.key.toLowerCase() === 'f') { e.preventDefault(); toggleProjectionMode(); return; }
  if (e.key.toLowerCase() === 's') { e.preventDefault(); shuffleCurrentDeck(); return; }

  if (e.key === 'ArrowUp' || e.key === 'ArrowDown' || e.code === 'Space') {
    e.preventDefault();
    toggleFlip();
  } else if (e.key === 'ArrowRight') {
    e.preventDefault();
    nextCard();
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault();
    prevCard();
  }
});
