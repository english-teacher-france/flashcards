import { TRANSLATIONS, getCurrentLang, setCurrentLang, t } from './i18n.js';
import { detectDelimiter, parseCSV } from './csv.js';
import { initTree, updateTreeCollator, clearCheckedFiles } from './tree.js';

/* ======================================================
   ÉTAT
   ====================================================== */
let cards = [];
let currentIndex = 0;
let isFlipped = false;
let isNavigating = false;

/* ======================================================
   ÉLÉMENTS UI
   ====================================================== */
const $ = (id) => document.getElementById(id);

const setupView = $('setup-view');
const appView = $('app-view');
const csvInput = $('csv-input');
const uploadFileBtn = $('upload-file-btn');
const csvFileInput = $('csv-file-input');
const shuffleOnStartCheckbox = $('shuffle-on-start');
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

function applyLanguage(lang) {
  const activeLang = setCurrentLang(lang);
  document.documentElement.lang = activeLang;
  if (langSelect) langSelect.value = activeLang;

  themeToggleBtn.title = t('themeToggleTitle');
  clearInputBtn.textContent = t('clearAll');
  $('decks-label').textContent = t('decksLabel');
  $('tree-filter').placeholder = t('treeFilterPlaceholder');
  $('expand-all-btn').textContent = t('expand');
  $('expand-all-btn').title = t('expandTitle');
  $('collapse-all-btn').textContent = t('collapse');
  $('collapse-all-btn').title = t('collapseTitle');
  $('uncheck-all-btn').textContent = t('uncheck');
  $('uncheck-all-btn').title = t('uncheckTitle');
  $('load-selected-btn').textContent = t('loadSelected');
  $('csv-input-label').textContent = t('csvInputLabel');
  uploadFileBtn.textContent = t('uploadFile');
  csvInput.placeholder = t('csvInputPlaceholder');
  $('delimiter-label').textContent = t('delimiterLabel');
  delimiterSelect.options[0].textContent = t('delimAuto');
  delimiterSelect.options[1].textContent = t('delimSemicolon');
  delimiterSelect.options[2].textContent = t('delimSlash');
  delimiterSelect.options[3].textContent = t('delimComma');
  delimiterSelect.options[4].textContent = t('delimTab');
  $('lang-label').textContent = t('langLabel');
  $('shuffle-on-start-label').textContent = t('shuffleOnStart');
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

  updateTreeCollator(activeLang);

  if (cards.length > 0) {
    counter.innerText = t('cardCounter', currentIndex + 1, cards.length);
  } else {
    counter.innerText = t('cardCounter', 0, 0);
  }
}

langSelect.addEventListener('change', (e) => applyLanguage(e.target.value));
applyLanguage(getCurrentLang());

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
   MODE TABLEAU / PROJECTION (avec Fullscreen)
   ====================================================== */
function toggleProjectionMode() {
  const active = document.body.classList.toggle('projection-mode');
  projectionBtn.classList.toggle('active', active);
  projectionBtn.setAttribute('aria-pressed', active ? 'true' : 'false');
  showToast(active ? t('projectionOn') : t('projectionOff'));

  if (active) {
    document.documentElement.requestFullscreen?.().catch(() => {});
  } else if (document.fullscreenElement) {
    document.exitFullscreen?.().catch(() => {});
  }
}

projectionBtn.addEventListener('click', toggleProjectionMode);

/* ======================================================
   IMPORT FICHIER (bouton + glisser-déposer)
   ====================================================== */
async function loadLocalFile(file) {
  if (!file) return;
  let text = await file.text();
  if (text.charCodeAt(0) === 0xFEFF) text = text.slice(1);
  csvInput.value = text.replace(/\r\n?/g, '\n').trim();
  showToast(t('fileLoadedToast', file.name));
}

uploadFileBtn.addEventListener('click', () => csvFileInput.click());
csvFileInput.addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  loadLocalFile(file);
  csvFileInput.value = '';
});

csvInput.addEventListener('dragover', (e) => {
  e.preventDefault();
});

csvInput.addEventListener('drop', (e) => {
  const file = e.dataTransfer?.files?.[0];
  if (file) {
    e.preventDefault();
    loadLocalFile(file);
  }
});

/* ======================================================
   ARBORESCENCE GITHUB
   ====================================================== */
initTree(
  {
    deckTreeEl: $('deck-tree'),
    treeFilter: $('tree-filter'),
    treeSummary: $('tree-summary'),
    expandAllBtn: $('expand-all-btn'),
    collapseAllBtn: $('collapse-all-btn'),
    uncheckAllBtn: $('uncheck-all-btn'),
    loadSelectedBtn: $('load-selected-btn')
  },
  { csvInput, showToast }
);

/* ======================================================
   CARTES
   ====================================================== */
clearInputBtn.addEventListener('click', () => {
  if (confirm(t('confirmClear'))) {
    csvInput.value = '';
    clearCheckedFiles();
    cards = [];
  }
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
  if (!text) return alert(t('alertNoData'));

  const delim = detectDelimiter(text, delimiterSelect.value);
  const rows = parseCSV(text, delim);
  cards = [];

  for (const parts of rows) {
    if (parts.length < 2) continue;
    const front = parts[0];
    const back = parts.slice(1).join(delim === '\t' ? ' ' : delim + ' ').trim();
    if (front && back) cards.push({ front, back });
  }

  if (cards.length === 0) {
    return alert(t('alertNoValidCards'));
  }

  if (shuffleOnStartCheckbox.checked && cards.length > 1) {
    shuffleArray(cards);
  }

  currentIndex = 0;
  showCard();
  setupView.style.display = 'none';
  appView.style.display = 'flex';
}

function resetCardToFrontInstantly() {
  if (!isFlipped && !cardElement.classList.contains('is-flipped')) return;

  cardElement.style.transition = 'none';
  cardElement.classList.remove('is-flipped');
  isFlipped = false;
  void cardElement.offsetWidth;
  cardElement.style.removeProperty('transition');
}

function showCard() {
  resetCardToFrontInstantly();

  const card = cards[currentIndex];
  rectoText.innerText = card.front;
  versoText.innerText = card.back;
  counter.innerText = t('cardCounter', currentIndex + 1, cards.length);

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

startBtn.addEventListener('click', startFromText);
shuffleBtn.addEventListener('click', shuffleCurrentDeck);

editBtn.addEventListener('click', () => {
  appView.style.display = 'none';
  setupView.style.display = 'flex';
});

flipBtn.addEventListener('click', toggleFlip);
nextBtn.addEventListener('click', nextCard);
prevBtn.addEventListener('click', prevCard);

/* ======================================================
   GESTES TACTILES (swipe)
   ====================================================== */
const SWIPE_MIN = 40;
const TAP_MAX = 10;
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

cardScene.addEventListener('click', () => {
  if (swipeHandled) { swipeHandled = false; return; }
  toggleFlip();
});

/* ======================================================
   CLAVIER
   ====================================================== */
window.addEventListener('keydown', (e) => {
  const tag = document.activeElement && document.activeElement.tagName;
  if (tag === 'TEXTAREA' || tag === 'INPUT' || tag === 'SELECT') return;
  if (appView.style.display !== 'flex') return;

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
