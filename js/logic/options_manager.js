// === 共用遊戲邏輯層：options_manager.js（v4.11.4：options.json 系統設定檔純邏輯引擎，嚴格零 DOM／零全域視窗依賴／零 alert・confirm） ===

let optionsData = null;
let initialOptionsData = null;
let optionsFileName = 'options.json';

const OPTIONS_KNOWN_TOP_KEYS = [
  'version',
  'language', 'text_size', 'display_mode', 'window_size', 'side_tab',
  'quickload_confirm', 'success_rate', 'op_skip',
  'volume_master', 'volume_bgm', 'volume_se', 'volume_ero', 'volume_voice',
  'fade', 'fade_skip', 'effects', 'alert_strength',
  'erostat_alert', 'cross_section', 'scene_text', 'scene_numbers', 'scene_auto_speed',
  'keybinds'
];

// 100% 依實機 5 份 options.json 驗證鎖定之枚舉代碼清單
const OPTIONS_ENUM_VALUES = {
  language:         ['ja', 'en', 'ko', 'zh_CN'],
  text_size:        ['xs', 's', 'm', 'l', 'xl'],
  display_mode:     ['windowed', 'fullscreen'],
  window_size:      ['1280x720', '1600x900'],
  side_tab:         ['work', 'train', 'both', 'none'],
  fade:             ['normal', 'fast', 'day_only'],
  effects:          ['normal', 'reduced', 'none'],
  alert_strength:   ['none', 'hint', 'clear'],
  scene_text:       ['normal', 'fast', 'all'],
  scene_auto_speed: ['normal'] // 實檔僅觀測到 normal，UI 採自由輸入＋datalist 供測試
};

const OPTIONS_VOLUME_KEYS = ['volume_master', 'volume_bgm', 'volume_se', 'volume_ero', 'volume_voice'];

const OPTIONS_BOOL_KEYS = [
  'quickload_confirm', 'success_rate', 'op_skip',
  'fade_skip', 'erostat_alert', 'cross_section', 'scene_numbers'
];

const OPTIONS_MARKER_KEYS = [
  'display_mode', 'window_size', 'volume_master', 'volume_bgm', 'volume_se', 'volume_ero',
  'scene_numbers', 'success_rate', 'alert_strength', 'cross_section', 'keybinds', 'text_size', 'language'
];

function _optionsDeepClone(obj) {
  if (obj === null || obj === undefined) return obj;
  if (typeof structuredClone === 'function') {
    try { return structuredClone(obj); } catch (_) {}
  }
  return JSON.parse(JSON.stringify(obj));
}

function _optionsStableJson(val) {
  if (val === null || val === undefined) return String(val);
  if (typeof val !== 'object') return JSON.stringify(val);
  if (Array.isArray(val)) {
    return '[' + val.map(v => _optionsStableJson(v)).join(',') + ']';
  }
  const keys = Object.keys(val).sort();
  return '{' + keys.map(k => JSON.stringify(k) + ':' + _optionsStableJson(val[k])).join(',') + '}';
}

function validateOptionsJson(obj) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) {
    return { ok: false, version: null, error: '檔案必須為 JSON 物件格式。' };
  }
  if (obj.pc && typeof obj.pc === 'object' && obj.heroines && typeof obj.heroines === 'object') {
    return { ok: false, version: null, error: '這是遊戲主存檔 (save_*.json)，並非系統設定檔 (options.json)。' };
  }
  if (obj.heroine && Array.isArray(obj.steps)) {
    return { ok: false, version: null, error: '這是記憶寶珠檔 (orbs/*.json)，並非系統設定檔 (options.json)。' };
  }
  if (Array.isArray(obj.orbs) || (obj.records && typeof obj.records === 'object') || typeof obj.gallery_all === 'boolean') {
    return { ok: false, version: null, error: '這是跨周目進度檔 (progress.json)，並非系統設定檔 (options.json)。' };
  }

  let markerHits = 0;
  for (let i = 0; i < OPTIONS_MARKER_KEYS.length; i++) {
    if (Object.prototype.hasOwnProperty.call(obj, OPTIONS_MARKER_KEYS[i])) {
      markerHits += 1;
    }
  }
  const hasVersion = obj.version !== undefined && obj.version !== null && Number.isFinite(Number(obj.version));

  if (markerHits >= 3 || (hasVersion && markerHits >= 2)) {
    return { ok: true, version: hasVersion ? Number(obj.version) : null, error: '' };
  }
  return { ok: false, version: null, error: '缺少 options.json 關鍵設定欄位（display_mode / volume_master / language / scene_numbers 等）。' };
}

function hasOptionsData() {
  return Boolean(optionsData && typeof optionsData === 'object');
}

function getOptionsState() {
  return {
    loaded: hasOptionsData(),
    data: optionsData,
    initial: initialOptionsData,
    fileName: optionsFileName
  };
}

function resetOptionsDataState() {
  optionsData = null;
  initialOptionsData = null;
  optionsFileName = 'options.json';
}

function loadOptionsDataIntoState(parsed, fileName = 'options.json') {
  const check = validateOptionsJson(parsed);
  if (!check.ok) {
    return { ok: false, error: check.error, version: null };
  }
  optionsData = parsed;
  initialOptionsData = _optionsDeepClone(parsed);
  optionsFileName = String(fileName || 'options.json').trim() || 'options.json';
  return {
    ok: true,
    version: check.version,
    fileName: optionsFileName,
    summary: summarizeOptionsData(optionsData)
  };
}

function revertOptionsDataToInitial() {
  if (!initialOptionsData) return false;
  optionsData = _optionsDeepClone(initialOptionsData);
  return true;
}

function setOptionsFieldValue(optObj, key, value) {
  const target = optObj || optionsData;
  if (!target || typeof target !== 'object' || !key || key === 'version') return false;

  if (OPTIONS_VOLUME_KEYS.includes(key)) {
    const n = Math.round(Number(value));
    target[key] = Number.isFinite(n) ? Math.max(0, Math.min(100, n)) : 0;
    return true;
  }
  if (OPTIONS_BOOL_KEYS.includes(key)) {
    target[key] = Boolean(value);
    return true;
  }
  target[key] = value;
  return true;
}

function revertOptionsField(optObj, key) {
  const target = optObj || optionsData;
  if (!target || typeof target !== 'object' || !initialOptionsData || !key) return false;
  if (Object.prototype.hasOwnProperty.call(initialOptionsData, key)) {
    target[key] = _optionsDeepClone(initialOptionsData[key]);
  } else {
    delete target[key];
  }
  return true;
}

function enableOptionsTestingHelpers(optObj = null) {
  const target = optObj || optionsData;
  if (!target || typeof target !== 'object') return false;
  target.scene_numbers = true;
  target.success_rate = true;
  return true;
}

function clearOptionsKeybind(optObj, actionId) {
  const target = optObj || optionsData;
  if (!target || typeof target !== 'object' || !target.keybinds || typeof target.keybinds !== 'object') return false;
  if (!Object.prototype.hasOwnProperty.call(target.keybinds, actionId)) return false;
  delete target.keybinds[actionId];
  return true;
}

function clearAllOptionsKeybinds(optObj = null) {
  const target = optObj || optionsData;
  if (!target || typeof target !== 'object') return false;
  target.keybinds = {};
  return true;
}

function _formatOptionsBriefVal(key, val) {
  if (val === undefined) return '（未設定）';
  if (typeof val === 'boolean') return val ? 'true' : 'false';
  if (typeof val === 'number' || typeof val === 'string') return String(val);
  if (val && typeof val === 'object' && !Array.isArray(val)) {
    return `${Object.keys(val).length} 項`;
  }
  try { return JSON.stringify(val); } catch (_) { return String(val); }
}

function getOptionsDiffSummary(initOpt = null, curOpt = null) {
  const base = initOpt || initialOptionsData;
  const cur = curOpt || optionsData;
  if (!base || !cur) {
    return { hasChanges: false, changedCount: 0, items: [] };
  }

  const allKeys = [];
  const seen = new Set();
  OPTIONS_KNOWN_TOP_KEYS.forEach(k => {
    if (k in base || k in cur) {
      allKeys.push(k);
      seen.add(k);
    }
  });
  Object.keys(base).concat(Object.keys(cur)).forEach(k => {
    if (!seen.has(k)) {
      allKeys.push(k);
      seen.add(k);
    }
  });

  const items = [];
  allKeys.forEach(k => {
    if (_optionsStableJson(base[k]) !== _optionsStableJson(cur[k])) {
      items.push({
        key: k,
        beforeSummary: _formatOptionsBriefVal(k, base[k]),
        afterSummary: _formatOptionsBriefVal(k, cur[k])
      });
    }
  });

  return {
    hasChanges: items.length > 0,
    changedCount: items.length,
    items
  };
}

function getOptionsUnknownKeys(optObj = null) {
  const target = optObj || optionsData;
  if (!target || typeof target !== 'object') return [];
  const known = new Set(OPTIONS_KNOWN_TOP_KEYS);
  return Object.keys(target).filter(k => !known.has(k)).sort();
}

function summarizeOptionsData(optObj = null) {
  const target = optObj || optionsData;
  if (!target || typeof target !== 'object') return null;

  const diff = (target === optionsData && initialOptionsData)
    ? getOptionsDiffSummary(initialOptionsData, target)
    : { hasChanges: false, changedCount: 0, items: [] };

  const keybindEntries = (target.keybinds && typeof target.keybinds === 'object' && !Array.isArray(target.keybinds))
    ? Object.keys(target.keybinds)
    : [];

  return {
    fileName: (target === optionsData) ? optionsFileName : 'options.json',
    version: target.version !== undefined ? Number(target.version) : null,
    language: String(target.language || ''),
    displayMode: String(target.display_mode || ''),
    windowSize: String(target.window_size || ''),
    sceneNumbers: Boolean(target.scene_numbers),
    successRate: Boolean(target.success_rate),
    testingBothOn: Boolean(target.scene_numbers && target.success_rate),
    keybindsCount: keybindEntries.length,
    unknownKeys: getOptionsUnknownKeys(target),
    hasChanges: diff.hasChanges,
    changedCount: diff.changedCount,
    diffItems: diff.items
  };
}

function serializeOptionsJson(optObj = null) {
  const target = optObj || optionsData;
  if (!target || typeof target !== 'object') return '{}';
  return JSON.stringify(target, null, '\t');
}

if (typeof registerSessionResetHook === 'function') {
  registerSessionResetHook(() => {
    resetOptionsDataState();
  });
}
