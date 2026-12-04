// === 語系初始化器（必須在 lang_*.js 之後、constants.js 之前載入） ===

const LANG_STORAGE_KEY = 'sgl_editor_lang';

const SUPPORTED_LANGS = {
  zh_tw: { label: '繁體中文', htmlLang: 'zh-Hant', dict: () => (typeof LANG_ZH_TW !== 'undefined' ? LANG_ZH_TW : {}) },
  zh_cn: { label: '简体中文', htmlLang: 'zh-Hans', dict: () => (typeof LANG_ZH_CN !== 'undefined' ? LANG_ZH_CN : {}) },
  ja:    { label: '日本語',   htmlLang: 'ja',      dict: () => (typeof LANG_JA !== 'undefined' ? LANG_JA : {}) },
  en:    { label: 'English',  htmlLang: 'en',      dict: () => (typeof LANG_EN !== 'undefined' ? LANG_EN : {}) },
  ko:    { label: '한국어',   htmlLang: 'ko',      dict: () => (typeof LANG_KO !== 'undefined' ? LANG_KO : {}) }
};

function detectBrowserLanguage() {
  const raw = (navigator.language || (navigator.languages && navigator.languages[0]) || '').toLowerCase();
  if (raw.startsWith('ja')) return 'ja';
  if (raw.startsWith('ko')) return 'ko';
  if (raw.startsWith('zh')) {
    if (raw.includes('cn') || raw.includes('sg') || raw.includes('hans')) return 'zh_cn';
    return 'zh_tw';
  }
  return 'en';
}

(function initEditorLanguage() {
  let saved = null;
  try {
    const v = localStorage.getItem(LANG_STORAGE_KEY);
    if (v && SUPPORTED_LANGS[v]) saved = v;
  } catch (_) {}

  const langCode = saved || detectBrowserLanguage();
  window.CURRENT_LANG_CODE = langCode;
  window.ACTIVE_LANG = SUPPORTED_LANGS[langCode].dict();
  if (document.documentElement) {
    document.documentElement.lang = SUPPORTED_LANGS[langCode].htmlLang;
  }
})();