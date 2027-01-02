// === 核心層：唯一版本來源、全域狀態、語系查詢、彈窗堆疊、通用元件 ===

// 唯一版本事實來源（Single Source of Truth）：
// 改版或支援新遊戲／存檔版本時，只需更新此物件；最低與最高相同時自動折疊顯示單一版本，
// 全站介面與多語提示皆透過 L() 自動代換 {editorVer} / {gameVer} / {saveVer} / {saveVerNum}。
const APP_VERSION_CONFIG = Object.freeze({
  editor: 'v0.9',
  gameMin: '1.00',
  gameMax: '1.02',
  saveMin: 54,
  saveMax: 54
});
const EDITOR_VERSION = APP_VERSION_CONFIG.editor;

function formatGameVerRange(cfg = APP_VERSION_CONFIG) {
  const min = String(cfg?.gameMin ?? '').trim();
  const max = String(cfg?.gameMax ?? '').trim();
  if (!min && !max) return '';
  if (!max || min === max) return `ver ${min || max}`;
  if (!min) return `ver ${max}`;
  return `ver ${min}–${max}`;
}

function formatSaveVerNumRange(cfg = APP_VERSION_CONFIG) {
  const min = Number(cfg?.saveMin);
  const max = Number(cfg?.saveMax);
  if (!Number.isFinite(min) && !Number.isFinite(max)) return '';
  if (!Number.isFinite(max) || min === max) return String(Number.isFinite(min) ? min : max);
  if (!Number.isFinite(min)) return String(max);
  return `${min}–${max}`;
}

function formatSaveVerRange(cfg = APP_VERSION_CONFIG) {
  const min = Number(cfg?.saveMin);
  const max = Number(cfg?.saveMax);
  if (!Number.isFinite(min) && !Number.isFinite(max)) return '';
  if (!Number.isFinite(max) || min === max) return `Save v${Number.isFinite(min) ? min : max}`;
  if (!Number.isFinite(min)) return `Save v${max}`;
  return `Save v${min}–v${max}`;
}

function getAppVersionTokens(cfg = APP_VERSION_CONFIG) {
  return {
    editorVer: String(cfg?.editor || ''),
    gameVer: formatGameVerRange(cfg),
    saveVer: formatSaveVerRange(cfg),
    saveVerNum: formatSaveVerNumRange(cfg),
    saveMin: String(cfg?.saveMin ?? ''),
    saveMax: String(cfg?.saveMax ?? '')
  };
}

const APP_VERSION_TOKENS = Object.freeze(getAppVersionTokens());

let saveData = null;
let initialSaveData = null;
let originalFileName = "save.json";
let currentSection = "dynamic";
let currentSubTab = "rel_matrix";
let activeModalRenderer = null;
let activeModalEntry = null;
let modalStack = [];
let _modalReturnFocusEl = null;
const SESSION_RESET_HOOKS = [];

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function registerSessionResetHook(fn) {
  if (typeof fn !== 'function') return;
  if (!SESSION_RESET_HOOKS.includes(fn)) {
    SESSION_RESET_HOOKS.push(fn);
  }
}

const TOAST_DEFAULT_DURATION_MS = Object.freeze({
  info: 3200,
  success: 3200,
  warn: 4500,
  error: 6500
});
const TOAST_MAX_VISIBLE = 5;

function _getToastContainer() {
  if (typeof document === 'undefined' || !document.body) return null;
  let container = document.getElementById('globalToastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'globalToastContainer';
    container.className = 'toast-container';
    container.setAttribute('aria-live', 'polite');
    container.setAttribute('aria-atomic', 'false');
    document.body.appendChild(container);
  }
  return container;
}

// 統一非阻塞通知 Toast（支援 info / success / warn / error、滑鼠懸停暫停倒數、多行純文字防 XSS）
function showToast(message, opts = null) {
  const container = _getToastContainer();
  if (!container) return null;
  const text = String(message ?? '').trim();
  if (!text) return null;

  const rawType = opts?.type || opts?.tone || 'info';
  const type = (rawType === 'success' || rawType === 'warn' || rawType === 'error') ? rawType : 'info';
  const hasExplicitDuration = opts && Object.prototype.hasOwnProperty.call(opts, 'duration') && opts.duration !== undefined && opts.duration !== null;
  const durationMs = opts?.sticky === true
    ? 0
    : (hasExplicitDuration ? Math.max(0, Number(opts.duration) || 0) : TOAST_DEFAULT_DURATION_MS[type]);
  const isSticky = durationMs <= 0;

  while (container.children.length >= TOAST_MAX_VISIBLE) {
    const removable = Array.from(container.children).find(el => el.dataset.sticky !== '1') || container.firstElementChild;
    if (!removable) break;
    if (typeof removable._dismissImmediate === 'function') removable._dismissImmediate();
    else removable.remove();
  }

  const item = document.createElement('div');
  item.className = `toast-item is-${type}`;
  item.dataset.sticky = isSticky ? '1' : '0';
  item.setAttribute('role', (type === 'error' || type === 'warn') ? 'alert' : 'status');

  const msgEl = document.createElement('div');
  msgEl.className = 'toast-text';
  msgEl.textContent = text;

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'small-btn secondary toast-close-btn';
  closeBtn.textContent = '✕';
  const closeLbl = L('common.close');
  closeBtn.title = closeLbl;
  closeBtn.setAttribute('aria-label', closeLbl);

  let timer = null;
  let remaining = durationMs;
  let startedAt = 0;
  let dismissed = false;

  const dismissImmediate = () => {
    if (dismissed) return;
    dismissed = true;
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
    item.remove();
  };

  const dismiss = () => {
    if (dismissed) return;
    dismissed = true;
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
    item.classList.add('is-leaving');
    setTimeout(() => item.remove(), 170);
  };

  item._dismissImmediate = dismissImmediate;
  closeBtn.addEventListener('click', dismissImmediate);

  if (!isSticky) {
    const startTimer = () => {
      if (dismissed || remaining <= 0) return;
      startedAt = Date.now();
      timer = setTimeout(dismiss, remaining);
    };
    const pauseTimer = () => {
      if (!timer) return;
      clearTimeout(timer);
      timer = null;
      const elapsed = Date.now() - startedAt;
      remaining = Math.max(400, remaining - elapsed);
    };
    item.addEventListener('mouseenter', pauseTimer);
    item.addEventListener('mouseleave', startTimer);
    startTimer();
  }

  item.append(msgEl, closeBtn);
  container.appendChild(item);
  return { dismiss: dismissImmediate, el: item };
}

// 共用非阻塞警示橫幅（向後相容既有呼叫點，轉接至 #globalToastContainer 統一垂直堆疊避免右下角重疊）
function showEditorNoticeBanner(message, opts = null) {
  const text = String(message || '').trim();
  if (!text) return null;
  const tone = (opts && (opts.tone === 'warn' || opts.tone === 'info' || opts.tone === 'success')) ? opts.tone : 'error';
  const autoHideMs = Number(opts?.autoHideMs) || 0;
  return showToast(text, {
    type: tone,
    duration: autoHideMs > 0 ? autoHideMs : 0,
    sticky: !(autoHideMs > 0)
  });
}

function notifyStorageWriteFailure(errDetail = '') {
  const baseLoc = L('msg.storage_write_failed');
  const base = (baseLoc && baseLoc !== 'msg.storage_write_failed')
    ? baseLoc
    : '⚠️ 瀏覽器儲存失敗（空間已滿或無痕／隱私模式受限），本次變更未能持久保存，請改用「匯出 JSON」備份。';
  const detail = String(errDetail || '').trim();
  const fullMsg = detail ? `${base}\n(${detail})` : base;
  showEditorNoticeBanner(fullMsg, { tone: 'error' });
}

let _lastHeroineColorStyleSig = '';

// 由 js/data/heroine_registry.js 動態注入女角代表色 CSS 變數 (--hc-<id>) 與 .hc-<id> 類別（相容未知新女角自動上色）
function injectHeroineColorStyles(saveRoot = null) {
  if (typeof document === 'undefined' || !document.head) return;
  const root = saveRoot || (typeof saveData !== 'undefined' ? saveData : null);
  const ids = (typeof getAllHeroineIds === 'function')
    ? getAllHeroineIds(root)
    : ((typeof HEROINE_IDS !== 'undefined' && Array.isArray(HEROINE_IDS)) ? HEROINE_IDS : []);
  if (ids.length === 0) return;

  const validEntries = [];
  ids.forEach(rawId => {
    const id = String(rawId || '').trim();
    if (!id || !/^[a-zA-Z0-9_-]+$/.test(id)) return;
    const color = (typeof getHeroineColor === 'function') ? getHeroineColor(id) : '#f38ba8';
    validEntries.push([id, color]);
  });

  const sig = validEntries.map(([id, c]) => `${id}:${c}`).join('|');
  let styleEl = document.getElementById('heroineColorStyles');
  if (styleEl && sig === _lastHeroineColorStyleSig) return;

  if (!styleEl) {
    styleEl = document.createElement('style');
    styleEl.id = 'heroineColorStyles';
    document.head.appendChild(styleEl);
  }

  const varLines = validEntries.map(([id, color]) => `  --hc-${id}: ${color};`);
  const clsLines = validEntries.map(([id, color]) => `.hc-${id} { color: var(--hc-${id}, ${color}) !important; }`);
  styleEl.textContent = [
    '/* Auto-generated from js/data/heroine_registry.js */',
    ':root {',
    ...varLines,
    '}',
    ...clsLines
  ].join('\n');
  _lastHeroineColorStyleSig = sig;
}

function resetSessionUiState() {
  if (typeof UI_FOLD_STATE !== 'undefined' && UI_FOLD_STATE && typeof UI_FOLD_STATE === 'object') {
    Object.keys(UI_FOLD_STATE).forEach(k => { delete UI_FOLD_STATE[k]; });
  }
  injectHeroineColorStyles(saveData);
  SESSION_RESET_HOOKS.forEach(fn => {
    try { fn(); } catch (_) {}
  });
}

const SAVE_VERSION_MAP = {
  40: "Alpha ver 0.11",
  41: "Alpha ver 0.12",
  42: "Alpha ver 0.12",
  43: "Alpha ver 0.12",
  44: "Alpha ver 0.12",
  45: "Alpha ver 0.13",
  49: "Alpha ver 0.14",
  52: "ver 0.5 / 0.51"
};
for (let _sv = APP_VERSION_CONFIG.saveMin; _sv <= APP_VERSION_CONFIG.saveMax; _sv++) {
  SAVE_VERSION_MAP[_sv] = formatGameVerRange();
}

// 極簡多語查詢函式（支援明確參數與全域版本標記 {editorVer}/{gameVer}/{saveVer}/{saveVerNum} 自動代換）
function L(key, vars = null) {
  let str = (window.ACTIVE_LANG && window.ACTIVE_LANG[key] !== undefined)
    ? window.ACTIVE_LANG[key]
    : ((typeof LANG_ZH_TW !== 'undefined' && LANG_ZH_TW[key] !== undefined) ? LANG_ZH_TW[key] : key);
  if (typeof str === 'string' && str.includes('{')) {
    if (vars) {
      Object.entries(vars).forEach(([k, v]) => {
        str = str.replaceAll(`{${k}}`, String(v));
      });
    }
    if (str.includes('{')) {
      Object.entries(APP_VERSION_TOKENS).forEach(([k, v]) => {
        if (str.includes(`{${k}}`)) str = str.replaceAll(`{${k}}`, v);
      });
    }
  }
  return str;
}

function applyStaticI18n() {
  const metaVer = document.querySelector('meta[name="app-version"]');
  if (metaVer && EDITOR_VERSION) metaVer.setAttribute('content', EDITOR_VERSION);
  const pageTitle = L("app.page_title");
  if (pageTitle && pageTitle !== "app.page_title") document.title = pageTitle;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.getAttribute('data-i18n');
    const val = k ? L(k) : '';
    if (val && val !== k) el.textContent = val;
  });
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    const k = el.getAttribute('data-i18n-title');
    const val = k ? L(k) : '';
    if (val && val !== k) el.title = val;
  });
  document.querySelectorAll('[data-i18n-aria-label]').forEach(el => {
    const k = el.getAttribute('data-i18n-aria-label');
    const val = k ? L(k) : '';
    if (val && val !== k) el.setAttribute('aria-label', val);
  });
}

function getInitialByPath(pathArr) {
  let cur = initialSaveData;
  for (const key of pathArr) {
    if (cur === undefined || cur === null) return undefined;
    cur = cur[key];
  }
  return cur;
}

const MODAL_FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])'
].join(', ');

function getModalFocusableElements(container) {
  if (!container || typeof container.querySelectorAll !== 'function') return [];
  return Array.from(container.querySelectorAll(MODAL_FOCUSABLE_SELECTOR)).filter(el => (
    el.offsetParent !== null || el.getClientRects().length > 0
  ));
}

function _safeFocusEl(el) {
  if (!el || typeof el.focus !== 'function') return;
  try {
    el.focus({ preventScroll: true });
  } catch (_) {
    try { el.focus(); } catch (__) {}
  }
}

function _focusInsideModal(forceFirst = false) {
  if (typeof document === 'undefined') return;
  const overlay = document.getElementById('globalModalOverlay');
  if (!overlay || overlay.style.display === 'none') return;
  const modalWin = overlay.querySelector('.modal-window');
  if (!modalWin) return;
  if (!forceFirst && modalWin.contains(document.activeElement)) return;
  const focusables = getModalFocusableElements(modalWin);
  _safeFocusEl(focusables[0] || modalWin);
}

function _restoreModalReturnFocus() {
  const target = _modalReturnFocusEl;
  _modalReturnFocusEl = null;
  if (target && target.isConnected) {
    _safeFocusEl(target);
  }
}

let _activeDialog = null;
const _dialogQueue = [];
let _dialogBindingsReady = false;
let _modalBeforeCloseBusy = false;

function isGlobalDialogOpen() {
  return Boolean(_activeDialog);
}

function _ensureDialogDom() {
  if (typeof document === 'undefined' || !document.body) return null;
  let overlay = document.getElementById('globalDialogOverlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'globalDialogOverlay';
    overlay.className = 'dialog-overlay';
    overlay.style.display = 'none';

    const win = document.createElement('div');
    win.className = 'dialog-window';
    win.setAttribute('role', 'alertdialog');
    win.setAttribute('aria-modal', 'true');
    win.setAttribute('aria-labelledby', 'globalDialogTitle');
    win.setAttribute('aria-describedby', 'globalDialogMessage');
    win.tabIndex = -1;

    const head = document.createElement('div');
    head.className = 'dialog-header';
    const titleEl = document.createElement('strong');
    titleEl.id = 'globalDialogTitle';
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.id = 'globalDialogCloseBtn';
    closeBtn.className = 'small-btn secondary dialog-close-btn';
    closeBtn.textContent = '✕';
    head.append(titleEl, closeBtn);

    const body = document.createElement('div');
    body.id = 'globalDialogBody';
    body.className = 'dialog-body';
    const msgEl = document.createElement('div');
    msgEl.id = 'globalDialogMessage';
    msgEl.className = 'dialog-message';
    const extraEl = document.createElement('div');
    extraEl.id = 'globalDialogExtra';
    extraEl.className = 'dialog-extra';
    extraEl.style.display = 'none';
    body.append(msgEl, extraEl);

    const actionsEl = document.createElement('div');
    actionsEl.id = 'globalDialogActions';
    actionsEl.className = 'dialog-actions';

    win.append(head, body, actionsEl);
    overlay.appendChild(win);
    document.body.appendChild(overlay);
  }

  if (!_dialogBindingsReady) {
    _dialogBindingsReady = true;
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay && _activeDialog) {
        _resolveActiveDialog(_activeDialog.cancelValue);
      }
    });
    const closeBtn = document.getElementById('globalDialogCloseBtn');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        if (_activeDialog) _resolveActiveDialog(_activeDialog.cancelValue);
      });
    }
  }
  return overlay;
}

function _resolveActiveDialog(value) {
  const cur = _activeDialog;
  if (!cur) return;
  _activeDialog = null;

  const overlay = document.getElementById('globalDialogOverlay');
  const extraEl = document.getElementById('globalDialogExtra');
  const actionsEl = document.getElementById('globalDialogActions');
  if (extraEl) {
    extraEl.innerHTML = '';
    extraEl.style.display = 'none';
  }
  if (actionsEl) actionsEl.innerHTML = '';

  const nextReq = _dialogQueue.shift();
  if (nextReq) {
    _presentDialogRequest(nextReq, cur.returnFocusEl);
  } else {
    if (overlay) overlay.style.display = 'none';
    const retEl = cur.returnFocusEl;
    if (retEl && retEl.isConnected) {
      _safeFocusEl(retEl);
    } else if (activeModalRenderer) {
      _focusInsideModal(false);
    }
  }

  cur.resolve(value);
}

function _presentDialogRequest(req, inheritedReturnFocusEl = null) {
  const overlay = _ensureDialogDom();
  if (!overlay) {
    req.resolve(req.cancelValue);
    return;
  }
  const win = overlay.querySelector('.dialog-window');
  const titleEl = document.getElementById('globalDialogTitle');
  const closeBtn = document.getElementById('globalDialogCloseBtn');
  const msgEl = document.getElementById('globalDialogMessage');
  const extraEl = document.getElementById('globalDialogExtra');
  const actionsEl = document.getElementById('globalDialogActions');
  if (!win || !titleEl || !msgEl || !extraEl || !actionsEl) {
    req.resolve(req.cancelValue);
    return;
  }

  const returnFocusEl = inheritedReturnFocusEl !== null
    ? inheritedReturnFocusEl
    : ((typeof document !== 'undefined' && document.activeElement && !overlay.contains(document.activeElement))
      ? document.activeElement
      : null);

  win.classList.remove('is-danger', 'is-copy');
  if (req.danger) win.classList.add('is-danger');
  if (req.kind === 'copy') win.classList.add('is-copy');
  win.setAttribute('role', req.kind === 'confirm' ? 'alertdialog' : 'dialog');

  titleEl.textContent = req.title;
  if (closeBtn) {
    const closeLbl = L('common.close');
    closeBtn.title = closeLbl;
    closeBtn.setAttribute('aria-label', closeLbl);
  }

  const msgText = String(req.message ?? '').trim();
  msgEl.textContent = msgText;
  msgEl.style.display = msgText ? '' : 'none';
  if (msgText) win.setAttribute('aria-describedby', 'globalDialogMessage');
  else win.removeAttribute('aria-describedby');

  extraEl.innerHTML = '';
  extraEl.style.display = 'none';
  actionsEl.innerHTML = '';

  const state = {
    kind: req.kind,
    cancelValue: req.cancelValue,
    returnFocusEl,
    resolve: req.resolve,
    getValue: null,
    onEnter: null
  };

  let initialFocusEl = null;

  if (req.kind === 'confirm') {
    const cancelBtn = document.createElement('button');
    cancelBtn.type = 'button';
    cancelBtn.className = 'secondary dialog-cancel-btn';
    cancelBtn.textContent = req.cancelText;
    cancelBtn.addEventListener('click', () => _resolveActiveDialog(false));

    const okBtn = document.createElement('button');
    okBtn.type = 'button';
    okBtn.className = req.danger ? 'danger-btn dialog-confirm-btn' : 'dialog-confirm-btn';
    okBtn.textContent = req.confirmText;
    okBtn.addEventListener('click', () => _resolveActiveDialog(true));

    actionsEl.append(cancelBtn, okBtn);
    const focusPref = req.defaultFocus || (req.danger ? 'cancel' : 'confirm');
    initialFocusEl = (focusPref === 'cancel') ? cancelBtn : okBtn;
    state.onEnter = () => _resolveActiveDialog(focusPref !== 'cancel');
  } else if (req.kind === 'prompt') {
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'dialog-input';
    input.value = req.defaultVal;
    if (req.placeholder) input.placeholder = req.placeholder;
    if (req.maxLength > 0) input.maxLength = req.maxLength;
    extraEl.appendChild(input);
    extraEl.style.display = 'flex';

    const cancelBtn = document.createElement('button');
    cancelBtn.type = 'button';
    cancelBtn.className = 'secondary dialog-cancel-btn';
    cancelBtn.textContent = req.cancelText;
    cancelBtn.addEventListener('click', () => _resolveActiveDialog(null));

    const okBtn = document.createElement('button');
    okBtn.type = 'button';
    okBtn.className = 'dialog-confirm-btn';
    okBtn.textContent = req.confirmText;
    okBtn.addEventListener('click', () => _resolveActiveDialog(input.value));

    actionsEl.append(cancelBtn, okBtn);
    state.getValue = () => input.value;
    state.onEnter = () => _resolveActiveDialog(input.value);
    initialFocusEl = input;
  } else if (req.kind === 'copy') {
    const ta = document.createElement('textarea');
    ta.className = 'dialog-copy-area';
    ta.readOnly = true;
    ta.value = req.copyText;
    const lineCount = req.copyText.split('\n').length;
    ta.rows = lineCount > 1 ? Math.min(12, Math.max(4, lineCount + 1)) : (req.copyText.length > 72 ? 3 : 2);
    extraEl.appendChild(ta);
    extraEl.style.display = 'flex';

    const selectBtn = document.createElement('button');
    selectBtn.type = 'button';
    selectBtn.className = 'secondary dialog-select-btn';
    selectBtn.textContent = L('common.select_all');
    selectBtn.addEventListener('click', () => {
      _safeFocusEl(ta);
      ta.select();
    });

    const okCloseBtn = document.createElement('button');
    okCloseBtn.type = 'button';
    okCloseBtn.className = 'dialog-confirm-btn';
    okCloseBtn.textContent = L('common.close');
    okCloseBtn.addEventListener('click', () => _resolveActiveDialog(undefined));

    actionsEl.append(selectBtn, okCloseBtn);
    state.onEnter = () => _resolveActiveDialog(undefined);
    initialFocusEl = ta;
  }

  _activeDialog = state;
  overlay.style.display = 'flex';

  _safeFocusEl(initialFocusEl || win);
  if (initialFocusEl && typeof initialFocusEl.select === 'function') {
    try { initialFocusEl.select(); } catch (_) {}
  }
}

function _enqueueDialog(req) {
  return new Promise((resolve) => {
    const fullReq = { ...req, resolve };
    if (_activeDialog) {
      _dialogQueue.push(fullReq);
    } else {
      _presentDialogRequest(fullReq, null);
    }
  });
}

// 統一非阻塞確認視窗（獨立於 #globalModalOverlay，絕不破壞底層主彈窗堆疊與 beforeClose）
function showConfirmDialog(message, opts = null) {
  if (typeof document === 'undefined' || !document.body) return Promise.resolve(false);
  return _enqueueDialog({
    kind: 'confirm',
    title: String(opts?.title || '').trim() || L('common.dialog_confirm_title'),
    message: String(message ?? ''),
    confirmText: String(opts?.confirmText || '').trim() || L('common.confirm'),
    cancelText: String(opts?.cancelText || '').trim() || L('common.cancel'),
    danger: Boolean(opts?.danger),
    defaultFocus: opts?.defaultFocus || '',
    cancelValue: false
  });
}

// 統一文字輸入對話框（自動全選預設值，Enter 確認、Esc 取消回傳 null）
function showPromptDialog(message, defaultVal = '', opts = null) {
  if (typeof document === 'undefined' || !document.body) return Promise.resolve(null);
  return _enqueueDialog({
    kind: 'prompt',
    title: String(opts?.title || '').trim() || L('common.dialog_prompt_title'),
    message: String(message ?? ''),
    defaultVal: String(defaultVal ?? ''),
    placeholder: String(opts?.placeholder || ''),
    maxLength: Number(opts?.maxLength) || 0,
    confirmText: String(opts?.confirmText || '').trim() || L('common.confirm'),
    cancelText: String(opts?.cancelText || '').trim() || L('common.cancel'),
    danger: false,
    cancelValue: null
  });
}

// 統一手動複製備援對話框（剪貼簿 API 不可用或受限時提供唯讀自動全選框）
function showCopyFallbackDialog(title, text, opts = null) {
  if (typeof document === 'undefined' || !document.body) return Promise.resolve();
  return _enqueueDialog({
    kind: 'copy',
    title: String(title || '').trim() || L('common.dialog_copy_title'),
    message: String(opts?.hint ?? opts?.message ?? ''),
    copyText: String(text ?? ''),
    danger: false,
    cancelValue: undefined
  });
}

if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
  // 頂層確認對話框鍵盤管理（capture 階段優先於 #globalModalOverlay 與全域快捷鍵）
  document.addEventListener('keydown', (e) => {
    if (!_activeDialog) return;
    const overlay = document.getElementById('globalDialogOverlay');
    if (!overlay || overlay.style.display === 'none') return;
    const win = overlay.querySelector('.dialog-window');
    if (!win) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopImmediatePropagation();
      _resolveActiveDialog(_activeDialog.cancelValue);
      return;
    }

    if (e.key === 'Tab') {
      const focusables = getModalFocusableElements(win);
      if (focusables.length === 0) {
        e.preventDefault();
        e.stopImmediatePropagation();
        _safeFocusEl(win);
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;
      if (!win.contains(active)) {
        e.preventDefault();
        e.stopImmediatePropagation();
        _safeFocusEl(e.shiftKey ? last : first);
      } else if (e.shiftKey && (active === first || active === win)) {
        e.preventDefault();
        e.stopImmediatePropagation();
        _safeFocusEl(last);
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        e.stopImmediatePropagation();
        _safeFocusEl(first);
      }
      return;
    }

    if (e.key === 'Enter') {
      if (e.isComposing || e.keyCode === 229) return;
      const activeTag = (document.activeElement?.tagName || '').toLowerCase();
      if (activeTag === 'button' || activeTag === 'textarea') return;
      if (_activeDialog.kind === 'prompt' && activeTag === 'input') {
        e.preventDefault();
        e.stopImmediatePropagation();
        _resolveActiveDialog(_activeDialog.getValue ? _activeDialog.getValue() : '');
        return;
      }
      if (document.activeElement === win && typeof _activeDialog.onEnter === 'function') {
        e.preventDefault();
        e.stopImmediatePropagation();
        _activeDialog.onEnter();
        return;
      }
    }

    // 防止背景分頁快捷鍵（1~9 / Q / E）於頂層確認視窗開啟時穿透觸發
    const targetTag = (e.target?.tagName || '').toLowerCase();
    if (!e.ctrlKey && !e.altKey && !e.metaKey && targetTag !== 'input' && targetTag !== 'textarea' && /^[1-9qe]$/i.test(e.key)) {
      e.stopImmediatePropagation();
    }
  }, true);

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab' || !activeModalRenderer || isGlobalDialogOpen()) return;
    const overlay = document.getElementById('globalModalOverlay');
    if (!overlay || overlay.style.display === 'none') return;
    const modalWin = overlay.querySelector('.modal-window');
    if (!modalWin) return;

    const focusables = getModalFocusableElements(modalWin);
    if (focusables.length === 0) {
      e.preventDefault();
      _safeFocusEl(modalWin);
      return;
    }

    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement;

    if (!modalWin.contains(active)) {
      e.preventDefault();
      _safeFocusEl(e.shiftKey ? last : first);
    } else if (e.shiftKey && (active === first || active === modalWin)) {
      e.preventDefault();
      _safeFocusEl(last);
    } else if (!e.shiftKey && active === last) {
      e.preventDefault();
      _safeFocusEl(first);
    }
  });
}

function applyModalRender(entry) {
  const overlay = document.getElementById('globalModalOverlay');
  const titleEl = document.getElementById('globalModalTitle');
  const bodyEl = document.getElementById('globalModalBody');
  if (!overlay || !titleEl || !bodyEl || !entry) return;
  titleEl.textContent = entry.title;
  bodyEl.innerHTML = '';
  entry.renderFn(bodyEl);
  overlay.style.display = 'flex';
  _focusInsideModal(false);
}

function openModal(title, renderFn, opts = null) {
  const overlay = document.getElementById('globalModalOverlay');
  const bodyEl = document.getElementById('globalModalBody');
  if (!overlay || !bodyEl) return;

  const wasOpen = Boolean(activeModalRenderer && overlay.style.display !== 'none');
  if (wasOpen) {
    modalStack.push({ renderer: activeModalRenderer, entry: activeModalEntry });
  } else if (typeof document !== 'undefined' && document.activeElement && !overlay.contains(document.activeElement)) {
    _modalReturnFocusEl = document.activeElement;
  }

  const entry = {
    title,
    renderFn,
    beforeClose: (opts && typeof opts.beforeClose === 'function') ? opts.beforeClose : null
  };
  activeModalEntry = entry;
  activeModalRenderer = () => applyModalRender(entry);
  applyModalRender(entry);
  bodyEl.scrollTop = 0;
  _focusInsideModal(true);
}

function _finalizeCloseModalStep() {
  const overlay = document.getElementById('globalModalOverlay');
  const bodyEl = document.getElementById('globalModalBody');

  if (modalStack.length > 0) {
    const prev = modalStack.pop();
    if (prev && typeof prev === 'object' && 'renderer' in prev) {
      activeModalRenderer = prev.renderer;
      activeModalEntry = prev.entry || null;
    } else {
      activeModalRenderer = prev;
      activeModalEntry = null;
    }
    if (activeModalRenderer) activeModalRenderer();
    _focusInsideModal(true);
    return true;
  }

  if (overlay) overlay.style.display = 'none';
  if (bodyEl) {
    bodyEl.innerHTML = '';
    bodyEl.scrollTop = 0;
  }
  activeModalRenderer = null;
  activeModalEntry = null;
  modalStack = [];
  _restoreModalReturnFocus();
  return true;
}

function _finalizeCloseAllModals() {
  const overlay = document.getElementById('globalModalOverlay');
  const bodyEl = document.getElementById('globalModalBody');
  if (overlay) overlay.style.display = 'none';
  if (bodyEl) {
    bodyEl.innerHTML = '';
    bodyEl.scrollTop = 0;
  }
  activeModalRenderer = null;
  activeModalEntry = null;
  modalStack = [];
  _restoreModalReturnFocus();
  return true;
}

function closeModal(force = false) {
  if (!force && _modalBeforeCloseBusy) return false;
  if (!force && activeModalEntry && typeof activeModalEntry.beforeClose === 'function') {
    const check = activeModalEntry.beforeClose();
    if (check === false) return false;
    if (check && typeof check.then === 'function') {
      _modalBeforeCloseBusy = true;
      Promise.resolve(check).then((ok) => {
        _modalBeforeCloseBusy = false;
        if (ok !== false) _finalizeCloseModalStep();
      }, () => {
        _modalBeforeCloseBusy = false;
      });
      return false;
    }
  }
  return _finalizeCloseModalStep();
}

async function closeAllModalsAsync(force = false) {
  if (!force) {
    if (_modalBeforeCloseBusy) return false;
    _modalBeforeCloseBusy = true;
    try {
      if (activeModalEntry && typeof activeModalEntry.beforeClose === 'function') {
        const topOk = await activeModalEntry.beforeClose();
        if (topOk === false) return false;
      }
      for (let i = modalStack.length - 1; i >= 0; i--) {
        const item = modalStack[i];
        const entry = (item && typeof item === 'object' && 'entry' in item) ? item.entry : null;
        if (entry && typeof entry.beforeClose === 'function') {
          const ok = await entry.beforeClose();
          if (ok === false) {
            const kept = modalStack.splice(i);
            const target = kept[0];
            activeModalRenderer = target?.renderer || null;
            activeModalEntry = target?.entry || null;
            if (activeModalRenderer) activeModalRenderer();
            _focusInsideModal(true);
            return false;
          }
        }
      }
    } finally {
      _modalBeforeCloseBusy = false;
    }
  }
  return _finalizeCloseAllModals();
}

function closeAllModals(force = false) {
  if (!force) {
    if (_modalBeforeCloseBusy) return false;
    if (activeModalEntry && typeof activeModalEntry.beforeClose === 'function') {
      const topRes = activeModalEntry.beforeClose();
      if (topRes === false) return false;
      if (topRes && typeof topRes.then === 'function') {
        _modalBeforeCloseBusy = true;
        Promise.resolve(topRes).then(async (ok) => {
          _modalBeforeCloseBusy = false;
          if (ok !== false) {
            activeModalEntry = { ...activeModalEntry, beforeClose: null };
            await closeAllModalsAsync(false);
          }
        }, () => {
          _modalBeforeCloseBusy = false;
        });
        return false;
      }
    }
    for (let i = modalStack.length - 1; i >= 0; i--) {
      const item = modalStack[i];
      const entry = (item && typeof item === 'object' && 'entry' in item) ? item.entry : null;
      if (entry && typeof entry.beforeClose === 'function') {
        const res = entry.beforeClose();
        if (res === false) {
          const kept = modalStack.splice(i);
          const target = kept[0];
          activeModalRenderer = target?.renderer || null;
          activeModalEntry = target?.entry || null;
          if (activeModalRenderer) activeModalRenderer();
          _focusInsideModal(true);
          return false;
        }
        if (res && typeof res.then === 'function') {
          _modalBeforeCloseBusy = true;
          Promise.resolve(res).then(async (ok) => {
            _modalBeforeCloseBusy = false;
            if (ok === false) {
              const kept = modalStack.splice(i);
              const target = kept[0];
              activeModalRenderer = target?.renderer || null;
              activeModalEntry = target?.entry || null;
              if (activeModalRenderer) activeModalRenderer();
              _focusInsideModal(true);
            } else {
              if (item && typeof item === 'object' && item.entry) {
                item.entry = { ...item.entry, beforeClose: null };
              }
              await closeAllModalsAsync(false);
            }
          }, () => {
            _modalBeforeCloseBusy = false;
          });
          return false;
        }
      }
    }
  }
  return _finalizeCloseAllModals();
}

function updateMetaBar(fileName) {
  injectHeroineColorStyles(saveData);
  const meta = document.getElementById('metaInfo');
  if (!meta || !saveData) return;
  const savedAt = saveData.saved_at || "-";
  const summary = saveData.summary || `Day ${saveData.day ?? '?'}`;
  const saveVer = saveData.version !== undefined ? saveData.version : "?";
  const gameVerLabel = SAVE_VERSION_MAP[saveVer] || `v${saveVer}`;

  meta.innerHTML = `<strong>${escapeHtml(fileName)}</strong> <span class="ver-badge">Save v${escapeHtml(saveVer)}｜${escapeHtml(gameVerLabel)}</span><br>${escapeHtml(savedAt)} ｜ ${escapeHtml(summary)}`;
}

function notifyDataChanged(opts = null) {
  if (!opts?.fromMacro && typeof markMacroPostApplyDirty === 'function') {
    markMacroPostApplyDirty();
  }
  updateMetaBar(originalFileName);
  if (typeof renderSubNav === 'function') renderSubNav();
  renderEditor();
  if (activeModalRenderer) activeModalRenderer();
  if (typeof scheduleChangesBadgeRefresh === 'function') scheduleChangesBadgeRefresh();
}

// 統一角色卡片頂部功能按鈕列（置於標題分隔線下方）
function buildActionBar(buttonsSpec = []) {
  const bar = document.createElement('div');
  bar.className = 'action-bar';
  buttonsSpec.forEach(spec => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = spec.className || 'small-btn secondary';
    btn.textContent = spec.label;
    if (spec.title) btn.title = spec.title;
    if (spec.style) btn.style.cssText = spec.style;
    btn.onclick = spec.onClick;
    bar.appendChild(btn);
  });
  return bar;
}

const NUM_TONE_CLASSES = [
  'num-tone-orange',
  'num-tone-pink',
  'num-tone-blue',
  'num-tone-red',
  'num-tone-int-hostile',
  'num-tone-int-distant',
  'num-tone-int-friendly',
  'num-tone-int-best'
];

function getNumericToneCategory(prop, initPath) {
  const p = Array.isArray(initPath) ? initPath : [];
  if (p[0] === 'intimacy') return 'intimacy';
  if (p[0] === 'men' && p[2] === 'hostility') return 'hostility';
  if (p[0] === 'men' && p[2] === 'affection') return 'affection';
  if (prop === 'affection') return 'affection';
  if (prop === 'mood') return 'mood';
  if (prop === 'lust') return 'lust';
  if (prop === 'loneliness') return 'loneliness';
  if (prop === 'dev') return 'dev';
  return null;
}

function resolveNumericInputTone(category, rawVal) {
  if (!category) return '';
  const n = Number(rawVal);
  if (!Number.isFinite(n)) return '';
  switch (category) {
    case 'affection':
      if (n < -40) return 'num-tone-red';
      if (n < 0) return 'num-tone-blue';
      if (n >= 80) return 'num-tone-pink';
      if (n >= 40) return 'num-tone-orange';
      return '';
    case 'mood':
      if (n < 40) return 'num-tone-blue';
      if (n >= 80) return 'num-tone-orange';
      return '';
    case 'lust':
      if (n >= 80) return 'num-tone-pink';
      if (n >= 60) return 'num-tone-orange';
      return '';
    case 'loneliness':
      return n >= 60 ? 'num-tone-blue' : '';
    case 'dev':
      return n >= 60 ? 'num-tone-orange' : '';
    case 'intimacy':
      if (n < 20) return 'num-tone-int-hostile';
      if (n < 40) return 'num-tone-int-distant';
      if (n >= 80) return 'num-tone-int-best';
      if (n >= 60) return 'num-tone-int-friendly';
      return '';
    case 'hostility':
      if (n >= 70) return 'num-tone-red';
      if (n >= 30) return 'num-tone-orange';
      return '';
    default:
      return '';
  }
}

function applyNumericInputTone(inputEl, prop, initPath) {
  if (!inputEl) return;
  const cat = getNumericToneCategory(prop, initPath);
  if (!cat) return;
  inputEl.classList.remove(...NUM_TONE_CLASSES);
  // 清除外部舊式 inline 警戒色（如 mood 舊紅框），統一交由 CSS 階梯類接管
  if (inputEl.style.borderColor) inputEl.style.borderColor = '';
  if (inputEl.style.color) inputEl.style.color = '';
  const toneCls = resolveNumericInputTone(cat, inputEl.value);
  if (toneCls) inputEl.classList.add(toneCls);
}

function createInput(obj, prop, type = "text", optionKey = null, onChangeCallback = null, readOnly = false, initPath = null) {
  const wrap = document.createElement('div');
  wrap.className = 'ctrl-wrap';

  const val = obj[prop];
  const initVal = initPath ? getInitialByPath(initPath) : undefined;
  let mainEl;

  if (optionKey && VERIFIED_OPTIONS[optionKey]) {
    const select = document.createElement('select');
    if (readOnly) select.disabled = true;
    const knownList = VERIFIED_OPTIONS[optionKey];
    const exists = knownList.some(item => String(item.val) === String(val));

    if (!exists && val !== undefined) {
      const unknownOpt = document.createElement('option');
      unknownOpt.value = val;
      unknownOpt.textContent = L("common.raw_val", { val });
      unknownOpt.selected = true;
      select.appendChild(unknownOpt);
    }

    knownList.forEach(item => {
      const o = document.createElement('option');
      o.value = item.val;
      o.textContent = item.label;
      o.title = L("common.value_prefix", { val: item.val });
      if (String(item.val) === String(val)) o.selected = true;
      select.appendChild(o);
    });
    const keyPathStr = initPath ? initPath.join('.') : prop;
    const syncSelTitle = (curV) => {
      if (!keyPathStr) return;
      select.title = L("common.param_prefix", { param: `${keyPathStr} = ${curV === undefined || curV === null || curV === '' ? '""' : curV}` });
    };
    syncSelTitle(val);
    select.onchange = (e) => {
      const finalVal = type === "number" ? Number(e.target.value) : e.target.value;
      obj[prop] = finalVal;
      syncSelTitle(finalVal);
      if (onChangeCallback) onChangeCallback(finalVal);
      notifyDataChanged();
    };
    mainEl = select;
  } else {
    const input = document.createElement('input');
    if (readOnly) input.readOnly = true;
    const inpPathStr = initPath ? initPath.join('.') : prop;
    if (inpPathStr) input.title = L("common.param_prefix", { param: inpPathStr });

    if (type === "boolean") {
      input.type = "checkbox";
      if (readOnly) input.disabled = true;
      input.checked = Boolean(val);
      input.onchange = (e) => {
        obj[prop] = e.target.checked;
        if (onChangeCallback) onChangeCallback(e.target.checked);
        notifyDataChanged();
      };
    } else if (type === "number") {
      input.type = "number";
      input.value = val ?? 0;
      applyNumericInputTone(input, prop, initPath);
      input.oninput = () => applyNumericInputTone(input, prop, initPath);
      input.onchange = (e) => {
        obj[prop] = Number(e.target.value);
        if (onChangeCallback) onChangeCallback(Number(e.target.value));
        notifyDataChanged();
      };
    } else {
      input.type = "text";
      input.value = val ?? "";
      input.onchange = (e) => {
        obj[prop] = e.target.value;
        if (onChangeCallback) onChangeCallback(e.target.value);
        notifyDataChanged();
      };
    }
    mainEl = input;
  }

  const normCompareVal = (v) => {
    if (optionKey && VERIFIED_OPTIONS[optionKey]) return v === undefined || v === null ? "" : String(v);
    if (type === "boolean") return String(Boolean(v));
    if (type === "number") return String(v ?? 0);
    return String(v ?? "");
  };

  if (!readOnly && initPath && initVal !== undefined && normCompareVal(val) !== normCompareVal(initVal)) {
    const revBtn = document.createElement('button');
    revBtn.type = 'button';
    revBtn.className = 'revert-btn';
    revBtn.title = L("common.revert_to", { val: initVal });
    revBtn.textContent = '↺';
    revBtn.onclick = () => {
      obj[prop] = structuredClone(initVal);
      if (onChangeCallback) onChangeCallback(obj[prop]);
      notifyDataChanged();
    };
    wrap.appendChild(revBtn);
  }

  wrap.appendChild(mainEl);

  return wrap;
}

// v4.12：懶建立子物件代理（純渲染零寫入，點選時才建父鍵、復原回空且原檔缺鍵時自動剪枝）
function makeLazySubObj(parentObj, childKey, parentInitPath = null) {
  return {
    __lazySubObj: true,
    get: () => (parentObj && parentObj[childKey] && typeof parentObj[childKey] === 'object') ? parentObj[childKey] : null,
    ensure: () => {
      if (!parentObj || typeof parentObj !== 'object') return null;
      if (!parentObj[childKey] || typeof parentObj[childKey] !== 'object') parentObj[childKey] = {};
      return parentObj[childKey];
    },
    pruneIfEmpty: () => {
      if (!parentObj || typeof parentObj !== 'object') return;
      const hadInitParent = parentInitPath ? (getInitialByPath(parentInitPath) !== undefined) : true;
      const sub = parentObj[childKey];
      if (!hadInitParent && sub && typeof sub === 'object' && Object.keys(sub).length === 0) {
        delete parentObj[childKey];
      }
    }
  };
}

function createPillGroup(obj, prop, optionKey, onSelectCallback = null, initPath = null) {
  const wrap = document.createElement('div');
  wrap.className = 'pill-group';

  const isLazy = Boolean(obj && obj.__lazySubObj);
  const readObj = isLazy ? (obj.get() || {}) : (obj || {});
  const list = PILL_OPTIONS[optionKey] || [];
  const currentVal = readObj[prop];
  const initVal = initPath ? getInitialByPath(initPath) : undefined;

  list.forEach(opt => {
    const pill = document.createElement('span');
    pill.className = `pill ${currentVal === opt.val ? 'selected' : ''}`;
    pill.textContent = opt.label;
    const valTip = L("common.value_prefix", { val: opt.val });
    pill.title = opt.desc ? `${opt.desc}｜${valTip}` : valTip;
    pill.onclick = () => {
      const target = isLazy ? obj.ensure() : obj;
      if (!target) return;
      target[prop] = opt.val;
      if (onSelectCallback) onSelectCallback(opt.val);
      notifyDataChanged();
    };
    wrap.appendChild(pill);
  });

  const hasDiff = Boolean(initPath && (initVal !== undefined ? currentVal !== initVal : currentVal !== undefined));
  if (hasDiff) {
    const revBtn = document.createElement('button');
    revBtn.type = 'button';
    revBtn.className = 'revert-btn';
    revBtn.title = L("common.revert_to", { val: initVal !== undefined ? initVal : L('common.none') });
    revBtn.textContent = '↺';
    revBtn.onclick = () => {
      if (initVal !== undefined) {
        const target = isLazy ? obj.ensure() : obj;
        if (target) {
          target[prop] = structuredClone(initVal);
          if (onSelectCallback) onSelectCallback(target[prop]);
        }
      } else {
        const target = isLazy ? obj.get() : obj;
        if (target && Object.prototype.hasOwnProperty.call(target, prop)) {
          delete target[prop];
        }
        if (isLazy) obj.pruneIfEmpty();
        if (onSelectCallback) onSelectCallback(undefined);
      }
      notifyDataChanged();
    };
    wrap.appendChild(revBtn);
  }

  return wrap;
}

function applyMultiToggleFlagValue(targetObj, prop, nextVal, sparse = false) {
  if (!targetObj || typeof targetObj !== 'object') return;
  const flag = Boolean(nextVal);
  if (!flag && sparse) {
    delete targetObj[prop];
  } else {
    targetObj[prop] = flag;
  }
}

function revertMultiToggleFlagValue(targetObj, prop, initVal, sparse = false) {
  if (!targetObj || typeof targetObj !== 'object') return false;
  if (initVal === undefined && sparse) {
    delete targetObj[prop];
    return false;
  }
  const nextVal = initVal === undefined ? false : structuredClone(initVal);
  targetObj[prop] = nextVal;
  return Boolean(nextVal);
}

function createMultiTogglePills(targetObj, flagSpecs, basePath, onToggleCallback = null) {
  const wrap = document.createElement('div');
  wrap.className = 'pill-group';
  let hasChanged = false;

  flagSpecs.forEach(({ prop, label, tooltip, sparse = false, pillClass = '' }) => {
    const isOn = Boolean(targetObj?.[prop]);
    const rawInit = basePath ? getInitialByPath([...basePath, prop]) : undefined;
    const initOn = rawInit === undefined ? false : Boolean(rawInit);
    const hasSpuriousSparse = Boolean(sparse && rawInit === undefined && targetObj && Object.prototype.hasOwnProperty.call(targetObj, prop));
    if (basePath && (isOn !== initOn || hasSpuriousSparse)) hasChanged = true;

    const pill = document.createElement('span');
    pill.className = `pill${isOn ? ' selected' : ''}${pillClass ? ` ${pillClass}` : ''}`;
    pill.textContent = label;
    const keyTip = L("common.param_prefix", { param: prop });
    pill.title = tooltip ? `${tooltip}｜${keyTip}` : keyTip;
    pill.onclick = () => {
      const nextVal = !isOn;
      applyMultiToggleFlagValue(targetObj, prop, nextVal, sparse);
      if (onToggleCallback) onToggleCallback(prop, nextVal);
      notifyDataChanged();
    };
    wrap.appendChild(pill);
  });

  if (hasChanged && basePath) {
    const revBtn = document.createElement('button');
    revBtn.type = 'button';
    revBtn.className = 'revert-btn';
    revBtn.title = L("common.revert_group");
    revBtn.textContent = '↺';
    revBtn.onclick = () => {
      flagSpecs.forEach(({ prop, sparse = false }) => {
        const initVal = getInitialByPath([...basePath, prop]);
        const prevVal = Boolean(targetObj?.[prop]);
        const nextBool = revertMultiToggleFlagValue(targetObj, prop, initVal, sparse);
        if (onToggleCallback && prevVal !== nextBool) {
          onToggleCallback(prop, nextBool);
        }
      });
      notifyDataChanged();
    };
    wrap.appendChild(revBtn);
  }

  return wrap;
}

function createArrayTogglePills(arrOwner, arrProp, itemSpecs, initPath, isTalentObj = false, onChangeCallback = null) {
  const arr = Array.isArray(arrOwner?.[arrProp]) ? arrOwner[arrProp] : [];
  const rawInit = initPath ? getInitialByPath(initPath) : undefined;
  const hadInitArr = rawInit !== undefined;
  const initArr = Array.isArray(rawInit) ? rawInit : [];

  const wrap = document.createElement('div');
  wrap.className = 'pill-group';

  const hasItem = (list, id) => isTalentObj ? list.some(x => x?.id === id) : list.includes(id);
  const heroKey = (Array.isArray(initPath) && initPath[0] === 'heroines') ? (initPath[1] || '') : '';

  let changed = false;
  itemSpecs.forEach(({ id, label, desc }) => {
    const isOn = hasItem(arr, id);
    const wasOn = hasItem(initArr, id);
    const curObj = isTalentObj ? arr.find(x => x?.id === id) : null;
    const initObj = isTalentObj ? initArr.find(x => x?.id === id) : null;
    if (isOn !== wasOn) {
      changed = true;
    } else if (isTalentObj && isOn && String(curObj?.arg ?? '') !== String(initObj?.arg ?? '')) {
      changed = true;
    }
    const dispLabel = (isTalentObj && curObj?.arg && typeof formatTalentDisplayLabel === 'function')
      ? formatTalentDisplayLabel(curObj, label)
      : label;
    const argNote = (isTalentObj && curObj?.arg) ? ` (arg: ${curObj.arg})` : '';

    const pill = document.createElement('span');
    pill.className = `pill ${isOn ? 'selected' : ''}`;
    pill.textContent = dispLabel;
    const valTip = L("common.value_prefix", { val: `${id}${argNote}` });
    pill.title = desc ? `${desc}｜${valTip}` : valTip;
    pill.onclick = () => {
      const curList = Array.isArray(arrOwner?.[arrProp]) ? arrOwner[arrProp] : [];
      if (isOn) {
        const nextArr = isTalentObj ? curList.filter(x => x?.id !== id) : curList.filter(x => x !== id);
        if (!hadInitArr && nextArr.length === 0) {
          delete arrOwner[arrProp];
        } else {
          arrOwner[arrProp] = nextArr;
        }
      } else {
        const nextArr = [...curList];
        if (isTalentObj) {
          const nextArg = (initObj && initObj.arg)
            ? initObj.arg
            : (typeof getDefaultTalentArg === 'function' ? getDefaultTalentArg(id, heroKey) : "");
          nextArr.push({ arg: nextArg, day: saveData.day || 0, id: id });
        } else {
          nextArr.push(id);
        }
        arrOwner[arrProp] = nextArr;
      }
      if (onChangeCallback) onChangeCallback(id, !isOn);
      notifyDataChanged();
    };
    wrap.appendChild(pill);
  });

  if (changed && initPath) {
    const revBtn = document.createElement('button');
    revBtn.type = 'button';
    revBtn.className = 'revert-btn';
    revBtn.title = L("common.revert_group");
    revBtn.textContent = '↺';
    revBtn.onclick = () => {
      const prevArr = Array.isArray(arrOwner?.[arrProp]) ? arrOwner[arrProp] : [];
      if (!hadInitArr) {
        delete arrOwner[arrProp];
      } else {
        arrOwner[arrProp] = structuredClone(initArr);
      }
      if (onChangeCallback) {
        const nextArr = Array.isArray(arrOwner?.[arrProp]) ? arrOwner[arrProp] : [];
        let notified = false;
        itemSpecs.forEach(({ id }) => {
          const prevOn = hasItem(prevArr, id);
          const nextOn = hasItem(nextArr, id);
          if (prevOn !== nextOn) {
            onChangeCallback(id, nextOn, { isRevert: true });
            notified = true;
          } else if (isTalentObj && prevOn) {
            const pObj = prevArr.find(x => x?.id === id);
            const nObj = nextArr.find(x => x?.id === id);
            if (String(pObj?.arg ?? '') !== String(nObj?.arg ?? '')) {
              onChangeCallback(id, true, { isRevert: true });
              notified = true;
            }
          }
        });
        if (!notified) onChangeCallback(null, null, { isRevert: true });
      }
      notifyDataChanged();
    };
    wrap.appendChild(revBtn);
  }

  return wrap;
}

// rows 支援：[labelText, inputEl, tooltip, isBlock, paramKey]
function buildCard(title, rows, hintText = null) {
  const card = document.createElement('div');
  card.className = 'card';
  const h3 = document.createElement('h3');
  h3.textContent = title;
  card.appendChild(h3);
  if (hintText) {
    const hint = document.createElement('div');
    hint.className = 'hint';
    hint.textContent = hintText;
    card.appendChild(hint);
  }
  rows.forEach(([labelText, inputEl, tooltip = null, isBlock = false, paramKey = null, labelClass = null]) => {
    const row = document.createElement('div');
    row.className = isBlock ? 'field block-field' : 'field';
    const label = document.createElement('label');
    label.textContent = labelText;
    if (labelClass) label.classList.add(labelClass);

    const tipParts = [];
    if (tooltip) tipParts.push(tooltip);
    if (paramKey) tipParts.push(L("common.param_prefix", { param: paramKey }));
    if (tipParts.length > 0) label.title = tipParts.join("｜");

    row.appendChild(label);
    row.appendChild(inputEl);
    card.appendChild(row);
  });
  return card;
}

if (typeof document !== 'undefined') {
  injectHeroineColorStyles();
}
