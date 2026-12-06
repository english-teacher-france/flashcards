export const TRANSLATIONS = {
  en: {
    themeToggleTitle: 'Toggle theme',
    clearAll: 'Clear all',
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
    uploadFile: '📁 Open file',
    fileLoadedToast: (name) => `Loaded ${name} ✓`,
    csvInputPlaceholder: 'Question 1 ; Answer 1\nQuestion 2 ; Answer 2\n"Question, with comma" ; "Answer on\ntwo lines"',
    delimiterLabel: 'Delimiter: ',
    delimAuto: 'Auto-detect',
    delimSemicolon: 'Semicolon ( ; )',
    delimSlash: 'Slash ( / )',
    delimComma: 'Comma ( , )',
    delimTab: 'Tab',
    langLabel: 'Language: ',
    shuffleOnStart: 'Shuffle on start',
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
    kbdHint: 'Navigation: <kbd>←</kbd> Previous | <kbd>→</kbd> Next | <kbd>↑</kbd> <kbd>↓</kbd> or <kbd>Space</kbd> Flip',
    touchHint: 'Swipe ← → to navigate, ↑ ↓ to flip the card',
    projectionOn: 'Board mode enabled 🖥️',
    projectionOff: 'Board mode disabled',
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
    alertNoValidCards: 'No valid cards found. Please check that your delimiter matches.'
  },
  fr: {
    themeToggleTitle: 'Basculer le thème',
    clearAll: 'Tout effacer',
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
    uploadFile: '📁 Ouvrir un fichier',
    fileLoadedToast: (name) => `${name} chargé ✓`,
    csvInputPlaceholder: 'Question 1 ; Réponse 1\nQuestion 2 ; Réponse 2\n"Question, avec virgule" ; "Réponse sur\ndeux lignes"',
    delimiterLabel: 'Séparateur : ',
    delimAuto: 'Détection automatique',
    delimSemicolon: 'Point-virgule ( ; )',
    delimSlash: 'Slash ( / )',
    delimComma: 'Virgule ( , )',
    delimTab: 'Tabulation',
    langLabel: 'Langue : ',
    shuffleOnStart: 'Mélanger au démarrage',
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
    kbdHint: 'Navigation : <kbd>←</kbd> Précédente | <kbd>→</kbd> Suivante | <kbd>↑</kbd> <kbd>↓</kbd> ou <kbd>Espace</kbd> Retourner',
    touchHint: 'Glissez ← → pour naviguer, ↑ ↓ pour retourner la carte',
    projectionOn: 'Mode tableau activé 🖥️',
    projectionOff: 'Mode tableau désactivé',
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
    alertNoValidCards: 'Aucune carte valide trouvée. Vérifiez que votre séparateur correspond bien.'
  }
};

let currentLang = localStorage.getItem('fc_lang') || 'en';
if (!TRANSLATIONS[currentLang]) currentLang = 'en';

export function getCurrentLang() {
  return currentLang;
}

export function setCurrentLang(lang) {
  currentLang = TRANSLATIONS[lang] ? lang : 'en';
  localStorage.setItem('fc_lang', currentLang);
  return currentLang;
}

export function t(key, ...args) {
  const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  const val = dict[key];
  return typeof val === 'function' ? val(...args) : val;
}
