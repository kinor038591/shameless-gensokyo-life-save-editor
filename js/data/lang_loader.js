// === 語系初始化器（v4.11 快速啟動版：僅載入繁中回退基底 ＋ 按需載入當前語系，節省 4 份 ~915 KB 閒置字典） ===

const LANG_STORAGE_KEY = 'sgl_editor_lang';

const SUPPORTED_LANGS = {
  zh_tw: { label: '繁體中文', htmlLang: 'zh-Hant', file: 'js/data/lang_zh_tw.js', dict: () => (typeof LANG_ZH_TW !== 'undefined' ? LANG_ZH_TW : {}) },
  zh_cn: { label: '简体中文', htmlLang: 'zh-Hans', file: 'js/data/lang_zh_cn.js', dict: () => (typeof LANG_ZH_CN !== 'undefined' ? LANG_ZH_CN : {}) },
  ja:    { label: '日本語',   htmlLang: 'ja',      file: 'js/data/lang_ja.js',    dict: () => (typeof LANG_JA !== 'undefined' ? LANG_JA : {}) },
  en:    { label: 'English',  htmlLang: 'en',      file: 'js/data/lang_en.js',    dict: () => (typeof LANG_EN !== 'undefined' ? LANG_EN : {}) },
  ko:    { label: '한국어',   htmlLang: 'ko',      file: 'js/data/lang_ko.js',    dict: () => (typeof LANG_KO !== 'undefined' ? LANG_KO : {}) }
};

// 切換語系確認提示（免載入其他 4 份完整字典即可顯示目標語系確認文）
const LANG_RELOAD_CONFIRM_MSGS = {
  "zh_tw": "切換語言需要重新載入頁面，未匯出的修改將會遺失，確定要切換嗎？",
  "zh_cn": "切换语言需要重新加载页面，未导出的修改将会遗失，确定要切换吗？",
  "ja": "言語を切り替えるためページを再読み込みします。\n未出力の編集内容は失われますがよろしいですか？",
  "en": "Switching language requires reloading the page.\nUnsaved edits will be lost. Continue?",
  "ko": "언어를 변경하려면 페이지를 새로고침해야 하며, 내보내지 않은 수정 사항은 사라집니다. 전환하시겠습니까?"
};

function getLangReloadConfirmMsg(langCode) {
  return LANG_RELOAD_CONFIRM_MSGS[langCode] || LANG_RELOAD_CONFIRM_MSGS.zh_tw || '';
}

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

const _langLoadPromises = {};

function hasLoadedLanguageDict(langCode) {
  const spec = SUPPORTED_LANGS[langCode];
  if (!spec) return false;
  const loadedDict = spec.dict();
  return Boolean(loadedDict && typeof loadedDict === 'object' && Object.keys(loadedDict).length > 0);
}

// 動態按需載入目標語系字典（透過 <script> 標籤同時支援 GitHub Pages 與本機雙擊 file://，零 CORS 限制且支援快取）
function ensureLanguageLoaded(langCode) {
  const spec = SUPPORTED_LANGS[langCode];
  if (!spec) return Promise.resolve(false);
  if (hasLoadedLanguageDict(langCode)) return Promise.resolve(true);
  if (_langLoadPromises[langCode]) return _langLoadPromises[langCode];
  if (typeof document === 'undefined' || !document.createElement) return Promise.resolve(false);

  const promise = new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = spec.file;
    script.async = false;
    script.onload = () => {
      delete _langLoadPromises[langCode];
      resolve(hasLoadedLanguageDict(langCode));
    };
    script.onerror = () => {
      delete _langLoadPromises[langCode];
      if (script.parentNode) script.parentNode.removeChild(script);
      resolve(false);
    };
    (document.head || document.documentElement).appendChild(script);
  });
  _langLoadPromises[langCode] = promise;
  return promise;
}

function finalizeEditorLanguage(targetLangCode = null) {
  const code = (targetLangCode && SUPPORTED_LANGS[targetLangCode])
    ? targetLangCode
    : (window.CURRENT_LANG_CODE || 'zh_tw');
  const spec = SUPPORTED_LANGS[code] || SUPPORTED_LANGS.zh_tw;
  window.CURRENT_LANG_CODE = code;
  if (typeof document !== 'undefined' && document.documentElement) {
    document.documentElement.lang = spec.htmlLang;
  }
  const loadedDict = spec.dict();
  const hasKeys = loadedDict && typeof loadedDict === 'object' && Object.keys(loadedDict).length > 0;
  window.ACTIVE_LANG = hasKeys ? loadedDict : (typeof LANG_ZH_TW !== 'undefined' ? LANG_ZH_TW : {});
}

(function initEditorLanguage() {
  let saved = null;
  try {
    const v = localStorage.getItem(LANG_STORAGE_KEY);
    if (v && SUPPORTED_LANGS[v]) saved = v;
  } catch (_) {}

  const langCode = saved || detectBrowserLanguage();
  const spec = SUPPORTED_LANGS[langCode] || SUPPORTED_LANGS.zh_tw;
  window.CURRENT_LANG_CODE = langCode;
  if (document.documentElement) {
    document.documentElement.lang = spec.htmlLang;
  }

  if (langCode === 'zh_tw') {
    finalizeEditorLanguage();
    return;
  }

  // 先以繁中基底兜底，並於 HTML 解析階段同源同步注入當前語系字典（支援 http/https 與本機 file://）
  window.ACTIVE_LANG = (typeof LANG_ZH_TW !== 'undefined' ? LANG_ZH_TW : {});
  if (typeof document !== 'undefined' && document.readyState === 'loading') {
    document.write('<script src="' + spec.file + '"><' + '/script><script>finalizeEditorLanguage();<' + '/script>');
  } else {
    finalizeEditorLanguage();
  }
})();
