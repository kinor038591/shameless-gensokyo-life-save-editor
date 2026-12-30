// === 共用遊戲邏輯層：progress_manager.js（v4.10 Batch 2：progress.json 雙檔純邏輯引擎，嚴格零 DOM／零 alert・confirm） ===

let progressData = null;
let initialProgressData = null;
let progressFileName = 'progress.json';

const PROGRESS_KNOWN_TOP_KEYS = [
  'version', 'cleared', 'gallery_all',
  'achievements', 'bonded', 'gallery', 'episodes',
  'carry', 'max_abilities', 'max_skill', 'peaks',
  'orbs', 'records'
];

const PROGRESS_MAX_ABILITY_KEYS = ['charm', 'stealth', 'skill', 'stamina_max'];
const PROGRESS_PEAK_KEYS = ['money_reached'];

function _progressDeepClone(obj) {
  if (obj === null || obj === undefined) return obj;
  if (typeof structuredClone === 'function') {
    try { return structuredClone(obj); } catch (_) {}
  }
  return JSON.parse(JSON.stringify(obj));
}

function _progressStableJson(val) {
  if (val === null || val === undefined) return String(val);
  if (typeof val !== 'object') return JSON.stringify(val);
  if (Array.isArray(val)) {
    return '[' + val.map(v => _progressStableJson(v)).join(',') + ']';
  }
  const keys = Object.keys(val).sort();
  return '{' + keys.map(k => JSON.stringify(k) + ':' + _progressStableJson(val[k])).join(',') + '}';
}

function validateProgressJson(obj) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) {
    return { ok: false, version: null, error: '檔案必須為 JSON 物件格式。' };
  }
  if (obj.pc && typeof obj.pc === 'object' && obj.heroines && typeof obj.heroines === 'object') {
    return { ok: false, version: null, error: '這是遊戲主存檔 (save_*.json)，並非跨周目進度檔 (progress.json)。' };
  }
  if (obj.heroine && Array.isArray(obj.steps)) {
    return { ok: false, version: null, error: '這是單顆記憶寶珠檔 (orbs/*.json)，並非 progress.json。' };
  }

  const hasOrbs = Array.isArray(obj.orbs);
  const hasProgressMarkers = (
    (obj.records && typeof obj.records === 'object' && !Array.isArray(obj.records)) ||
    typeof obj.gallery_all === 'boolean' ||
    (obj.achievements && typeof obj.achievements === 'object' && !Array.isArray(obj.achievements)) ||
    (obj.gallery && typeof obj.gallery === 'object' && !Array.isArray(obj.gallery)) ||
    (obj.episodes && typeof obj.episodes === 'object' && !Array.isArray(obj.episodes))
  );
  const hasVersion = obj.version !== undefined && obj.version !== null && Number.isFinite(Number(obj.version));

  if ((hasOrbs && (hasProgressMarkers || hasVersion)) || (hasVersion && hasProgressMarkers)) {
    return { ok: true, version: hasVersion ? Number(obj.version) : null, error: '' };
  }
  return { ok: false, version: null, error: '缺少 progress.json 關鍵欄位（orbs / records / achievements / gallery / gallery_all）。' };
}

function hasProgressData() {
  return Boolean(progressData && typeof progressData === 'object');
}

function getProgressState() {
  return {
    loaded: hasProgressData(),
    data: progressData,
    initial: initialProgressData,
    fileName: progressFileName
  };
}

function resetProgressDataState() {
  progressData = null;
  initialProgressData = null;
  progressFileName = 'progress.json';
}

function loadProgressDataIntoState(parsed, fileName = 'progress.json') {
  const check = validateProgressJson(parsed);
  if (!check.ok) {
    return { ok: false, error: check.error, version: null };
  }
  progressData = parsed;
  initialProgressData = _progressDeepClone(parsed);
  progressFileName = String(fileName || 'progress.json').trim() || 'progress.json';
  return {
    ok: true,
    version: check.version,
    fileName: progressFileName,
    summary: summarizeProgressData(progressData)
  };
}

function revertProgressDataToInitial() {
  if (!initialProgressData) return false;
  progressData = _progressDeepClone(initialProgressData);
  return true;
}

function setProgressGalleryAll(prog, enabled) {
  const target = prog || progressData;
  if (!target || typeof target !== 'object') return false;
  target.gallery_all = Boolean(enabled);
  return true;
}

function _progressSafeNonNegInt(val) {
  const n = Math.round(Number(val));
  return Number.isFinite(n) ? Math.max(0, n) : 0;
}

function setProgressCleared(prog, value) {
  const target = prog || progressData;
  if (!target || typeof target !== 'object') return false;
  target.cleared = _progressSafeNonNegInt(value);
  return true;
}

function setProgressMaxSkill(prog, value) {
  const target = prog || progressData;
  if (!target || typeof target !== 'object') return false;
  target.max_skill = _progressSafeNonNegInt(value);
  return true;
}

function setProgressMaxAbility(prog, key, value) {
  const target = prog || progressData;
  const k = String(key || '').trim();
  if (!target || typeof target !== 'object' || !k) return false;
  if (!target.max_abilities || typeof target.max_abilities !== 'object' || Array.isArray(target.max_abilities)) {
    target.max_abilities = {};
  }
  target.max_abilities[k] = _progressSafeNonNegInt(value);
  return true;
}

function setProgressPeakValue(prog, peakKey, value) {
  const target = prog || progressData;
  const k = String(peakKey || '').trim();
  if (!target || typeof target !== 'object' || !k) return false;
  if (!target.peaks || typeof target.peaks !== 'object' || Array.isArray(target.peaks)) {
    target.peaks = {};
  }
  target.peaks[k] = _progressSafeNonNegInt(value);
  return true;
}

function deleteProgressPeakKey(prog, peakKey) {
  const target = prog || progressData;
  const k = String(peakKey || '').trim();
  if (!target || !target.peaks || typeof target.peaks !== 'object' || !k) return false;
  if (!Object.prototype.hasOwnProperty.call(target.peaks, k)) return false;
  delete target.peaks[k];
  if (initialProgressData?.peaks === undefined && Object.keys(target.peaks).length === 0) {
    delete target.peaks;
  }
  return true;
}

function setProgressCarryValue(prog, key, rawValue, valType = null) {
  const target = prog || progressData;
  const k = String(key || '').trim();
  if (!target || typeof target !== 'object' || !k) return false;
  if (!target.carry || typeof target.carry !== 'object' || Array.isArray(target.carry)) {
    target.carry = {};
  }
  const existingType = Object.prototype.hasOwnProperty.call(target.carry, k) ? typeof target.carry[k] : '';
  const effType = valType || existingType || 'number';
  if (effType === 'boolean') {
    target.carry[k] = Boolean(rawValue === true || rawValue === 'true' || rawValue === 1 || rawValue === '1');
  } else if (effType === 'string') {
    target.carry[k] = String(rawValue ?? '');
  } else {
    const num = Number(rawValue);
    target.carry[k] = Number.isFinite(num) ? Math.round(num * 10000) / 10000 : 0;
  }
  return true;
}

function deleteProgressCarryKey(prog, key) {
  const target = prog || progressData;
  const k = String(key || '').trim();
  if (!target || !target.carry || typeof target.carry !== 'object' || !k) return false;
  if (!Object.prototype.hasOwnProperty.call(target.carry, k)) return false;
  delete target.carry[k];
  if (initialProgressData?.carry === undefined && Object.keys(target.carry).length === 0) {
    delete target.carry;
  }
  return true;
}

function revertProgressTopField(prog, fieldKey) {
  const target = prog || progressData;
  if (!target || typeof target !== 'object' || !initialProgressData || !fieldKey) return false;
  if (Object.prototype.hasOwnProperty.call(initialProgressData, fieldKey)) {
    target[fieldKey] = _progressDeepClone(initialProgressData[fieldKey]);
  } else {
    delete target[fieldKey];
  }
  return true;
}

function revertProgressNestedField(prog, parentKey, childKey) {
  const target = prog || progressData;
  if (!target || typeof target !== 'object' || !initialProgressData || !parentKey || !childKey) return false;
  const initParent = initialProgressData[parentKey];
  if (initParent && typeof initParent === 'object' && Object.prototype.hasOwnProperty.call(initParent, childKey)) {
    if (!target[parentKey] || typeof target[parentKey] !== 'object' || Array.isArray(target[parentKey])) {
      target[parentKey] = {};
    }
    target[parentKey][childKey] = _progressDeepClone(initParent[childKey]);
  } else if (target[parentKey] && typeof target[parentKey] === 'object') {
    delete target[parentKey][childKey];
    if (initParent === undefined && Object.keys(target[parentKey]).length === 0) {
      delete target[parentKey];
    }
  }
  return true;
}

function getProgressOrbs(prog = null) {
  const target = prog || progressData;
  return (target && Array.isArray(target.orbs)) ? target.orbs : [];
}

function addOrbsToProgress(prog, orbList) {
  const target = prog || progressData;
  if (!target || typeof target !== 'object') return 0;
  const list = Array.isArray(orbList) ? orbList : [orbList];
  let added = 0;
  list.forEach(item => {
    if (item && typeof item === 'object' && item.heroine && Array.isArray(item.steps)) {
      if (!Array.isArray(target.orbs)) target.orbs = [];
      target.orbs.push(_progressDeepClone(item));
      added++;
    }
  });
  return added;
}

function removeProgressOrbAt(prog, idx) {
  const target = prog || progressData;
  if (!target || !Array.isArray(target.orbs)) return false;
  const i = Number(idx);
  if (!Number.isInteger(i) || i < 0 || i >= target.orbs.length) return false;
  target.orbs.splice(i, 1);
  return true;
}

function _countObjEntriesSafe(obj) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return 0;
  return Object.keys(obj).length;
}

function _countNestedRecords(recordsObj) {
  if (!recordsObj || typeof recordsObj !== 'object' || Array.isArray(recordsObj)) {
    return { categories: 0, leafCount: 0, totalHits: 0 };
  }
  const categories = Object.keys(recordsObj).length;
  let leafCount = 0;
  let totalHits = 0;

  const walk = (node) => {
    if (!node || typeof node !== 'object') {
      leafCount++;
      if (typeof node === 'number' && Number.isFinite(node)) totalHits += node;
      return;
    }
    if (Array.isArray(node)) {
      leafCount++;
      totalHits += node.length;
      return;
    }
    if (typeof node.count === 'number' && ('first_loop' in node || 'last_loop' in node || Object.keys(node).length <= 3)) {
      leafCount++;
      totalHits += node.count;
      return;
    }
    const ks = Object.keys(node);
    if (ks.length === 0) return;
    ks.forEach(k => walk(node[k]));
  };

  Object.values(recordsObj).forEach(v => walk(v));
  return { categories, leafCount, totalHits };
}

function _formatProgressBriefValue(key, val) {
  if (val === undefined) return '（未設定）';
  if (typeof val === 'boolean') return val ? 'true' : 'false';
  if (typeof val === 'number' || typeof val === 'string') return String(val);
  if (Array.isArray(val)) return `${val.length} 筆`;
  if (val && typeof val === 'object') {
    if (key === 'records') {
      const rc = _countNestedRecords(val);
      return `${rc.leafCount} 項（${rc.categories} 類）`;
    }
    return `${Object.keys(val).length} 項`;
  }
  return String(val);
}

function getProgressDiffSummary(initProg = null, curProg = null) {
  const base = initProg || initialProgressData;
  const cur = curProg || progressData;
  if (!base || !cur) {
    return { hasChanges: false, changedCount: 0, items: [] };
  }

  const allKeys = [];
  const seen = new Set();
  PROGRESS_KNOWN_TOP_KEYS.forEach(k => {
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
    if (_progressStableJson(base[k]) !== _progressStableJson(cur[k])) {
      items.push({
        key: k,
        beforeSummary: _formatProgressBriefValue(k, base[k]),
        afterSummary: _formatProgressBriefValue(k, cur[k])
      });
    }
  });

  return {
    hasChanges: items.length > 0,
    changedCount: items.length,
    items
  };
}

function summarizeProgressData(prog = null) {
  const target = prog || progressData;
  if (!target || typeof target !== 'object') {
    return null;
  }
  const recStats = _countNestedRecords(target.records);
  const diff = (target === progressData && initialProgressData)
    ? getProgressDiffSummary(initialProgressData, target)
    : { hasChanges: false, changedCount: 0, items: [] };

  const peaksEntriesCount = _countObjEntriesSafe(target.peaks)
    + _countObjEntriesSafe(target.max_abilities)
    + (target.max_skill !== undefined ? 1 : 0);

  return {
    fileName: (target === progressData) ? progressFileName : 'progress.json',
    version: target.version !== undefined ? Number(target.version) : null,
    cleared: Number(target.cleared) || 0,
    galleryAll: Boolean(target.gallery_all),
    achievementsCount: _countObjEntriesSafe(target.achievements),
    galleryCount: _countObjEntriesSafe(target.gallery),
    episodesCount: _countObjEntriesSafe(target.episodes),
    orbsCount: Array.isArray(target.orbs) ? target.orbs.length : 0,
    carryCount: _countObjEntriesSafe(target.carry),
    peaksCount: peaksEntriesCount,
    recordsCategories: recStats.categories,
    recordsLeafCount: recStats.leafCount,
    recordsTotalHits: recStats.totalHits,
    maxSkill: Number(target.max_skill) || 0,
    maxAbilities: (target.max_abilities && typeof target.max_abilities === 'object') ? { ...target.max_abilities } : {},
    peaksObj: (target.peaks && typeof target.peaks === 'object' && !Array.isArray(target.peaks)) ? { ...target.peaks } : {},
    carryObj: (target.carry && typeof target.carry === 'object' && !Array.isArray(target.carry)) ? { ...target.carry } : {},
    hasChanges: diff.hasChanges,
    changedCount: diff.changedCount,
    diffItems: diff.items
  };
}

function _formatViewerValue(val) {
  if (val === null) return 'null';
  if (val === undefined) return 'undefined';
  if (typeof val === 'boolean') return val ? 'true' : 'false';
  if (typeof val === 'number') return String(val);
  if (typeof val === 'string') return val;
  if (Array.isArray(val)) return `[Array: ${val.length}] ${JSON.stringify(val).slice(0, 120)}`;
  if (typeof val === 'object') {
    if (typeof val.count === 'number' && ('first_loop' in val || 'last_loop' in val)) {
      const f = val.first_loop !== undefined ? `首輪:${val.first_loop}` : '';
      const l = val.last_loop !== undefined ? `末輪:${val.last_loop}` : '';
      const meta = [f, l].filter(Boolean).join(' · ');
      return `次數 ${val.count}${meta ? ` (${meta})` : ''}`;
    }
    const raw = JSON.stringify(val);
    return raw.length > 140 ? raw.slice(0, 140) + '…' : raw;
  }
  return String(val);
}

function extractProgressSectionEntries(prog = null, section = 'achievements') {
  const target = prog || progressData;
  if (!target || typeof target !== 'object') return [];

  const rows = [];
  const pushFlat = (obj, prefix = '', maxDepth = 4) => {
    if (!obj || typeof obj !== 'object') return;
    Object.keys(obj).sort().forEach(k => {
      const fullKey = prefix ? `${prefix}.${k}` : k;
      const v = obj[k];
      const isCounter = Boolean(v && typeof v === 'object' && !Array.isArray(v) && typeof v.count === 'number' && ('first_loop' in v || 'last_loop' in v || Object.keys(v).length <= 3));
      if (v && typeof v === 'object' && !Array.isArray(v) && !isCounter && maxDepth > 0 && Object.keys(v).length > 0) {
        pushFlat(v, fullKey, maxDepth - 1);
      } else {
        rows.push({
          key: fullKey,
          category: prefix ? prefix.split('.')[0] : k,
          valueText: _formatViewerValue(v),
          rawValue: v
        });
      }
    });
  };

  if (section === 'achievements') {
    pushFlat(target.achievements, '', 2);
  } else if (section === 'gallery') {
    pushFlat(target.gallery, '', 2);
  } else if (section === 'episodes') {
    pushFlat(target.episodes, '', 2);
  } else if (section === 'carry') {
    pushFlat(target.carry, '', 3);
  } else if (section === 'peaks') {
    if (target.max_skill !== undefined) {
      rows.push({ key: 'max_skill', category: 'max_skill', valueText: String(target.max_skill), rawValue: target.max_skill });
    }
    if (target.max_abilities && typeof target.max_abilities === 'object') {
      pushFlat(target.max_abilities, 'max_abilities', 2);
    }
    if (target.peaks && typeof target.peaks === 'object') {
      pushFlat(target.peaks, 'peaks', 3);
    }
  } else if (section === 'records') {
    pushFlat(target.records, '', 4);
  }

  return rows;
}

function serializeProgressJson(prog = null) {
  const target = prog || progressData;
  if (!target || typeof target !== 'object') return '{}';
  return JSON.stringify(target, null, '\t');
}

if (typeof registerSessionResetHook === 'function') {
  registerSessionResetHook(() => {
    resetProgressDataState();
  });
}
