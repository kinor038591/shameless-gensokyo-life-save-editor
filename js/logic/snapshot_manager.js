// === 共用純資料層：數值快照與全域偏好管理引擎（v4.9.3：嚴格零 DOM ／ 零 alert/confirm ／ 雙向對稱與剪枝還原） ===

const EDITOR_GLOBAL_PREFS_KEY = 'sgl_editor_prefs_v1';
const SNAPSHOTS_STORAGE_KEY = 'sgl_editor_snapshots_v1';

// 全站現行介面與篩選偏好鍵（共 8 鍵，單一事實來源：供統計、完整備份與偏好重置共用）
const ALL_EDITOR_PREF_KEYS = [
  'sgl_editor_prefs_v1',
  'sgl_editor_lang',
  'sgl_editor_ui_prefs_v1',
  'sgl_editor_macro_prefs_v1',
  'sgl_editor_ov_rel_prefs_v1',
  'sgl_editor_tab1_prefs_v1',
  'sgl_editor_diff_prefs_v1',
  'sgl_editor_map_cols_v1'
];

const EDITOR_GLOBAL_PREFS_DEFAULT = {
  chartRivalryFilter: 'all', // 'all' | 'active' | 'sex'
  chartActiveHeroinesOnly: false,
  confirmChangesBeforeExport: false,
  snapshotAutoApply: true,
  snapshotAutoReminderMode: 'banner', // 'banner' | 'confirm' | 'silent'
  showLabSandbox: false // v0.9：實驗室「🔬 實機測試沙盒」子頁預設隱藏，需於設定中心手動開啟
};

const CHART_RIVALRY_FILTERS = new Set(['all', 'active', 'sex']);
const SNAPSHOT_REMINDER_MODES = new Set(['banner', 'confirm', 'silent']);
const SNAPSHOT_FORBIDDEN_SEGMENTS = new Set(['__proto__', 'constructor', 'prototype']);

const SNAPSHOT_SIDE_HIGH_COUPLING_KEYS = new Set([
  'recent_sex', 'best_sex', 'acts', 'scene_carry',
  'sex_count', 'creampie_count', 'consensual_count', 'unaware_sex_count',
  'cheat_count', 'max_satisfaction', 'last_satisfaction', 'together_count',
  'kissed', 'faint_count', 'friend_sex', 'hate_sex', 'rel_sex_base', 'last_pct'
]);

function _snapIsPlainObj(v) {
  return Boolean(v && typeof v === 'object' && !Array.isArray(v));
}

function _snapDeepEqual(a, b) {
  if (a === b) return true;
  if (a === null || b === null || a === undefined || b === undefined) return false;
  if (typeof a !== typeof b) return false;
  if (typeof a === 'number' && Number.isNaN(a) && Number.isNaN(b)) return true;
  if (typeof a !== 'object') return false;
  const aArr = Array.isArray(a);
  const bArr = Array.isArray(b);
  if (aArr !== bArr) return false;
  if (aArr) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
      if (!_snapDeepEqual(a[i], b[i])) return false;
    }
    return true;
  }
  const ka = Object.keys(a);
  const kb = Object.keys(b);
  if (ka.length !== kb.length) return false;
  for (let i = 0; i < ka.length; i++) {
    const k = ka[i];
    if (!Object.prototype.hasOwnProperty.call(b, k)) return false;
    if (!_snapDeepEqual(a[k], b[k])) return false;
  }
  return true;
}

function _snapReadByTokens(root, tokens) {
  if (!root || !Array.isArray(tokens) || tokens.length === 0) {
    return { hadKey: false, val: undefined };
  }
  let cur = root;
  for (let i = 0; i < tokens.length - 1; i++) {
    if (cur === null || cur === undefined || typeof cur !== 'object') {
      return { hadKey: false, val: undefined };
    }
    cur = cur[tokens[i]];
  }
  if (cur === null || cur === undefined || typeof cur !== 'object') {
    return { hadKey: false, val: undefined };
  }
  const last = tokens[tokens.length - 1];
  const hadKey = Object.prototype.hasOwnProperty.call(cur, last);
  return { hadKey, val: hadKey ? cur[last] : undefined };
}

function _snapWriteByTokens(root, tokens, val, isDelete = false) {
  if (typeof applySaveDiffWriteBack === 'function') {
    return applySaveDiffWriteBack(root, tokens, isDelete ? undefined : val, true);
  }
  if (!root || !Array.isArray(tokens) || tokens.length === 0) return false;
  let cur = root;
  for (let i = 0; i < tokens.length - 1; i++) {
    const t = tokens[i];
    if (cur[t] === undefined || cur[t] === null || typeof cur[t] !== 'object') {
      if (isDelete) return false;
      cur[t] = typeof tokens[i + 1] === 'number' ? [] : {};
    }
    cur = cur[t];
  }
  const last = tokens[tokens.length - 1];
  if (isDelete) {
    if (cur && typeof cur === 'object') delete cur[last];
    return true;
  }
  cur[last] = structuredClone(val);
  return true;
}

function _snapPruneEmptyParents(root, initRoot, tokens) {
  if (!root || !Array.isArray(tokens) || tokens.length < 2) return;
  for (let depth = tokens.length - 1; depth >= 1; depth--) {
    const pTokens = tokens.slice(0, depth);
    const pRead = _snapReadByTokens(root, pTokens);
    if (!pRead.hadKey || !_snapIsPlainObj(pRead.val) || Object.keys(pRead.val).length > 0) break;
    if (initRoot) {
      const initRead = _snapReadByTokens(initRoot, pTokens);
      if (initRead.hadKey) break;
    }
    const gpTokens = tokens.slice(0, depth - 1);
    const gpObj = gpTokens.length === 0 ? root : _snapReadByTokens(root, gpTokens).val;
    if (_snapIsPlainObj(gpObj)) {
      delete gpObj[tokens[depth - 1]];
    }
  }
}

function _snapNowStamp() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

function _snapGenId(prefix = 'snap') {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
}

// ==========================================
// 1. 全域偏好讀寫（sgl_editor_prefs_v1）
// ==========================================
function loadEditorGlobalPrefs() {
  try {
    const raw = localStorage.getItem(EDITOR_GLOBAL_PREFS_KEY);
    if (!raw) return { ...EDITOR_GLOBAL_PREFS_DEFAULT };
    const parsed = JSON.parse(raw);
    if (!_snapIsPlainObj(parsed)) return { ...EDITOR_GLOBAL_PREFS_DEFAULT };
    return {
      chartRivalryFilter: CHART_RIVALRY_FILTERS.has(parsed.chartRivalryFilter)
        ? parsed.chartRivalryFilter
        : EDITOR_GLOBAL_PREFS_DEFAULT.chartRivalryFilter,
      chartActiveHeroinesOnly: parsed.chartActiveHeroinesOnly !== undefined
        ? Boolean(parsed.chartActiveHeroinesOnly)
        : EDITOR_GLOBAL_PREFS_DEFAULT.chartActiveHeroinesOnly,
      confirmChangesBeforeExport: parsed.confirmChangesBeforeExport !== undefined ? Boolean(parsed.confirmChangesBeforeExport) : EDITOR_GLOBAL_PREFS_DEFAULT.confirmChangesBeforeExport,
      snapshotAutoApply: parsed.snapshotAutoApply !== undefined ? Boolean(parsed.snapshotAutoApply) : EDITOR_GLOBAL_PREFS_DEFAULT.snapshotAutoApply,
      snapshotAutoReminderMode: SNAPSHOT_REMINDER_MODES.has(parsed.snapshotAutoReminderMode)
        ? parsed.snapshotAutoReminderMode
        : EDITOR_GLOBAL_PREFS_DEFAULT.snapshotAutoReminderMode,
      showLabSandbox: parsed.showLabSandbox !== undefined ? Boolean(parsed.showLabSandbox) : EDITOR_GLOBAL_PREFS_DEFAULT.showLabSandbox
    };
  } catch (_) {
    return { ...EDITOR_GLOBAL_PREFS_DEFAULT };
  }
}

let _lastSnapshotStorageError = null;

function getLastSnapshotStorageError() {
  return _lastSnapshotStorageError;
}

function _trySnapStorageSet(key, val) {
  try {
    localStorage.setItem(key, val);
    _lastSnapshotStorageError = null;
    return true;
  } catch (err) {
    _lastSnapshotStorageError = { key, message: err?.name || err?.message || 'StorageError' };
    return false;
  }
}

function _trySnapStorageRemove(key) {
  try {
    localStorage.removeItem(key);
    return true;
  } catch (err) {
    _lastSnapshotStorageError = { key, message: err?.name || err?.message || 'StorageError' };
    return false;
  }
}

function saveEditorGlobalPrefs(patch = {}) {
  const cur = loadEditorGlobalPrefs();
  const merged = { ...cur, ...(patch && typeof patch === 'object' ? patch : {}) };
  const clean = {
    chartRivalryFilter: CHART_RIVALRY_FILTERS.has(merged.chartRivalryFilter)
      ? merged.chartRivalryFilter
      : EDITOR_GLOBAL_PREFS_DEFAULT.chartRivalryFilter,
    chartActiveHeroinesOnly: Boolean(merged.chartActiveHeroinesOnly),
    confirmChangesBeforeExport: Boolean(merged.confirmChangesBeforeExport),
    snapshotAutoApply: Boolean(merged.snapshotAutoApply),
    snapshotAutoReminderMode: SNAPSHOT_REMINDER_MODES.has(merged.snapshotAutoReminderMode)
      ? merged.snapshotAutoReminderMode
      : EDITOR_GLOBAL_PREFS_DEFAULT.snapshotAutoReminderMode,
    showLabSandbox: merged.showLabSandbox !== undefined ? Boolean(merged.showLabSandbox) : EDITOR_GLOBAL_PREFS_DEFAULT.showLabSandbox
  };
  _trySnapStorageSet(EDITOR_GLOBAL_PREFS_KEY, JSON.stringify(clean));
  return clean;
}

// ==========================================
// 2. 路徑安全檢查與正規化（嚴格攔截原型鏈汙染與高耦合禁區）
// ==========================================
function isHighCouplingSnapshotPath(tokens) {
  if (!Array.isArray(tokens) || tokens.length === 0) return true;
  const [t0, t1, t2, t3, t4] = tokens;
  if (t0 === 'heroines' && t2 === 'self' && (t3 === 'pregnancy' || t3 === 'sexlog' || t3 === 'danger_log')) return true;
  if (t0 === 'heroines' && t2 === 'talent_counts') return true;
  if (t0 === 'men' && (t2 === 'sexlog' || t2 === 'gone' || t2 === 'reclaim' || t2 === 'recent_log')) return true;
  if (t0 === 'pc' && t1 === 'recent_log') return true;
  if (t0 === 'heroines' && t2 === 'sides' && t4 && SNAPSHOT_SIDE_HIGH_COUPLING_KEYS.has(t4)) return true;
  return false;
}

function parseSnapshotPathTokens(pathStr) {
  if (typeof pathStr !== 'string') return { ok: false, reason: 'invalid_path' };
  const cleaned = pathStr.trim();
  if (!cleaned) return { ok: false, reason: 'empty_path' };
  const parts = cleaned.split('.');
  const tokens = [];
  for (let i = 0; i < parts.length; i++) {
    const seg = parts[i].trim();
    if (!seg) return { ok: false, reason: 'empty_segment' };
    if (SNAPSHOT_FORBIDDEN_SEGMENTS.has(seg)) return { ok: false, reason: 'forbidden_segment' };
    tokens.push(seg);
  }
  if (isHighCouplingSnapshotPath(tokens)) {
    return { ok: false, reason: 'high_coupling' };
  }
  return { ok: true, tokens };
}

function _validateSnapshotTokens(tokens) {
  if (!Array.isArray(tokens) || tokens.length === 0) return false;
  for (let i = 0; i < tokens.length; i++) {
    const seg = String(tokens[i] ?? '').trim();
    if (!seg || SNAPSHOT_FORBIDDEN_SEGMENTS.has(seg)) return false;
  }
  return !isHighCouplingSnapshotPath(tokens);
}

function hasSnapshotParentEntity(root, tokens) {
  if (!root || typeof root !== 'object' || !Array.isArray(tokens) || tokens.length === 0) return false;
  const [t0, t1, t2, t3] = tokens;
  if (t0 === 'pc') return Boolean(root.pc && typeof root.pc === 'object');
  if (t0 === 'men' && t1) {
    return Boolean(root.men && root.men[t1] && typeof root.men[t1] === 'object');
  }
  if (t0 === 'heroines' && t1) {
    if (!root.heroines || !root.heroines[t1] || typeof root.heroines[t1] !== 'object') return false;
    if (t2 === 'sides' && t3) {
      const actorOk = t3 === 'pc' ? Boolean(root.pc) : Boolean(root.men?.[t3]);
      if (!actorOk || !root.heroines[t1].sides?.[t3]) return false;
    }
    return true;
  }
  if (t0 === 'intimacy' && t1 && t2) {
    return Boolean(root.heroines?.[t1] && root.heroines?.[t2]);
  }
  return true;
}

function _canonicalSnapshotPathKey(tokens) {
  if (tokens.length === 3 && tokens[0] === 'intimacy') {
    const pair = [String(tokens[1]), String(tokens[2])].sort();
    return `intimacy:${pair[0]}|${pair[1]}`;
  }
  return tokens.join('.');
}

function _normalizeSnapshotItem(rawItem, idx = 0) {
  if (!_snapIsPlainObj(rawItem)) return null;
  let tokens = Array.isArray(rawItem.tokens) && rawItem.tokens.length > 0
    ? rawItem.tokens.map(t => String(t))
    : null;
  if (!tokens && typeof rawItem.path === 'string') {
    const pRes = parseSnapshotPathTokens(rawItem.path);
    if (!pRes.ok) return null;
    tokens = pRes.tokens;
  }
  if (!tokens || !_validateSnapshotTokens(tokens)) return null;
  const op = rawItem.op === 'delete' ? 'delete' : 'set';
  const pathStr = tokens.join('.');
  return {
    id: (typeof rawItem.id === 'string' && rawItem.id.trim()) ? rawItem.id.trim() : `it_${idx + 1}`,
    path: pathStr,
    tokens,
    op,
    value: op === 'delete' ? null : (rawItem.value === undefined ? null : structuredClone(rawItem.value)),
    enabled: rawItem.enabled !== false,
    label: String(rawItem.label || pathStr)
  };
}

function _normalizeSnapshotRecord(rawSnap, idx = 0) {
  if (!_snapIsPlainObj(rawSnap)) return null;
  const name = String(rawSnap.name || '').trim();
  if (!name) return null;
  const rawItems = Array.isArray(rawSnap.items) ? rawSnap.items : [];
  const items = [];
  rawItems.forEach((it, i) => {
    const norm = _normalizeSnapshotItem(it, i);
    if (norm) items.push(norm);
  });
  const srcHint = _snapIsPlainObj(rawSnap.sourceHint)
    ? {
        fileName: String(rawSnap.sourceHint.fileName || ''),
        day: Number.isFinite(Number(rawSnap.sourceHint.day)) ? Number(rawSnap.sourceHint.day) : null
      }
    : null;
  return {
    id: (typeof rawSnap.id === 'string' && rawSnap.id.trim()) ? rawSnap.id.trim() : _snapGenId(`snap_${idx}`),
    name,
    note: String(rawSnap.note || ''),
    sourceHint: srcHint,
    autoApply: Boolean(rawSnap.autoApply),
    oneShot: Boolean(rawSnap.oneShot),
    appliedCount: Math.max(0, Math.floor(Number(rawSnap.appliedCount) || 0)),
    createdAt: String(rawSnap.createdAt || _snapNowStamp()),
    items
  };
}

// ==========================================
// 3. 快照 CRUD 與排序（sgl_editor_snapshots_v1）
// ==========================================
function loadSnapshots() {
  try {
    const raw = localStorage.getItem(SNAPSHOTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    const arr = Array.isArray(parsed) ? parsed : (Array.isArray(parsed?.snapshots) ? parsed.snapshots : []);
    const out = [];
    arr.forEach((s, idx) => {
      const norm = _normalizeSnapshotRecord(s, idx);
      if (norm) out.push(norm);
    });
    return out;
  } catch (_) {
    return [];
  }
}

function saveSnapshots(list) {
  const arr = Array.isArray(list) ? list : [];
  const clean = [];
  arr.forEach((s, idx) => {
    const norm = _normalizeSnapshotRecord(s, idx);
    if (norm) clean.push(norm);
  });
  _trySnapStorageSet(SNAPSHOTS_STORAGE_KEY, JSON.stringify({ version: 1, snapshots: clean }));
  return clean;
}

function upsertSnapshot(snapObj) {
  const norm = _normalizeSnapshotRecord(snapObj, 0);
  if (!norm) return null;
  const list = loadSnapshots();
  const idx = list.findIndex(s => s.id === norm.id);
  if (idx >= 0) list[idx] = norm;
  else list.push(norm);
  saveSnapshots(list);
  return norm;
}

function deleteSnapshot(id) {
  if (!id) return false;
  const list = loadSnapshots();
  const next = list.filter(s => s.id !== id);
  if (next.length === list.length) return false;
  saveSnapshots(next);
  return true;
}

function moveSnapshotOrder(id, delta) {
  const list = loadSnapshots();
  const idx = list.findIndex(s => s.id === id);
  if (idx < 0) return false;
  const nextIdx = idx + (delta < 0 ? -1 : 1);
  if (nextIdx < 0 || nextIdx >= list.length) return false;
  const [moved] = list.splice(idx, 1);
  list.splice(nextIdx, 0, moved);
  saveSnapshots(list);
  return true;
}

function resetAllSnapshots() {
  _lastSnapshotStorageError = null;
  const ok = _trySnapStorageRemove(SNAPSHOTS_STORAGE_KEY);
  return { cleared: ok, ok, reason: ok ? '' : (_lastSnapshotStorageError?.message || 'StorageError') };
}

function getAutoApplySnapshots() {
  return loadSnapshots().filter(s =>
    Boolean(s.autoApply) &&
    Array.isArray(s.items) &&
    s.items.some(it => it && it.enabled !== false)
  );
}

// ==========================================
// 4. 三軌建立來源（本次異動前／後 ＋ 常用模板）
// ==========================================
function captureSnapshotFromChanges(changesSummary, mode = 'before', meta = {}) {
  const isBefore = mode === 'before';
  const allItems = Array.isArray(changesSummary?.allItems) ? changesSummary.allItems : [];
  const items = [];
  let seq = 0;

  allItems.forEach(it => {
    if (!it || !it.snapshotEligible) return;
    const tokens = Array.isArray(it.tokens) ? it.tokens.map(t => String(t)) : [];
    if (!_validateSnapshotTokens(tokens)) return;
    const rawVal = isBefore ? it.oldVal : it.newVal;
    const isDelete = rawVal === undefined;
    seq++;
    items.push({
      id: `it_${seq}`,
      path: tokens.join('.'),
      tokens,
      op: isDelete ? 'delete' : 'set',
      value: isDelete ? null : structuredClone(rawVal),
      enabled: true,
      label: String(it.label || tokens.join('.'))
    });
  });

  const fileName = String(meta.fileName || '');
  const day = Number.isFinite(Number(meta.day)) ? Number(meta.day) : null;
  const befLoc = (typeof L === 'function') ? L('modal.snapshots.def_name_before') : '';
  const aftLoc = (typeof L === 'function') ? L('modal.snapshots.def_name_after') : '';
  const befBase = (befLoc && befLoc !== 'modal.snapshots.def_name_before') ? befLoc : '修改前原始快照';
  const aftBase = (aftLoc && aftLoc !== 'modal.snapshots.def_name_after') ? aftLoc : '修改後目標快照';
  const defName = String(meta.name || '').trim() || (
    isBefore
      ? `${befBase}${day !== null ? ` (Day ${day})` : ''}`
      : `${aftBase}${day !== null ? ` (Day ${day})` : ''}`
  );

  return {
    id: _snapGenId('snap'),
    name: defName,
    note: String(meta.note || ''),
    sourceHint: { fileName, day },
    autoApply: false,
    oneShot: isBefore,
    appliedCount: 0,
    createdAt: _snapNowStamp(),
    items
  };
}

function captureSnapshotFromPreset(presetId, curRoot, opts = {}) {
  if (!curRoot || typeof curRoot !== 'object') return null;
  const items = [];
  let seq = 0;
  const pushExisting = (tokens, fallbackLabel) => {
    if (!_validateSnapshotTokens(tokens)) return;
    const read = _snapReadByTokens(curRoot, tokens);
    if (!read.hadKey || read.val === undefined) return;
    seq++;
    const label = (typeof translateSessionChangeLabel === 'function')
      ? translateSessionChangeLabel(tokens, curRoot, curRoot)
      : (fallbackLabel || tokens.join('.'));
    items.push({
      id: `it_${seq}`,
      path: tokens.join('.'),
      tokens: [...tokens],
      op: 'set',
      value: structuredClone(read.val),
      enabled: true,
      label
    });
  };

  let defaultName = 'Snapshot';
  if (presetId === 'pc_resources') {
    const nLoc = (typeof L === 'function') ? L('modal.snapshots.def_name_pc_res') : '';
    defaultName = (nLoc && nLoc !== 'modal.snapshots.def_name_pc_res') ? nLoc : '主角資源快照';
    pushExisting(['ap'], 'ap');
    pushExisting(['pc', 'stamina'], 'pc.stamina');
    pushExisting(['pc', 'stamina_max'], 'pc.stamina_max');
    pushExisting(['pc', 'money'], 'pc.money');
    pushExisting(['pc', 'condoms'], 'pc.condoms');
  } else if (presetId === 'pc_items') {
    const nLoc = (typeof L === 'function') ? L('modal.snapshots.def_name_pc_items') : '';
    defaultName = (nLoc && nLoc !== 'modal.snapshots.def_name_pc_items') ? nLoc : '主角持有道具快照';
    const itemsObj = _snapIsPlainObj(curRoot.pc?.items) ? curRoot.pc.items : {};
    Object.keys(itemsObj).forEach(ik => {
      if (Number(itemsObj[ik]) > 0) {
        pushExisting(['pc', 'items', ik], `pc.items.${ik}`);
      }
    });
  } else if (presetId === 'hero_pre_sex') {
    const hKey = String(opts.hKey || '');
    if (!hKey || !curRoot.heroines?.[hKey]) return null;
    const hName = (typeof getHeroineName === 'function') ? getHeroineName(hKey, true) : hKey;
    const nLoc = (typeof L === 'function') ? L('modal.snapshots.def_name_hero_pre', { name: hName }) : '';
    defaultName = (nLoc && nLoc !== 'modal.snapshots.def_name_hero_pre') ? nLoc : `${hName} 互動前狀態`;
    pushExisting(['heroines', hKey, 'self', 'drunk'], `${hKey}.self.drunk`);
    pushExisting(['heroines', hKey, 'self', 'lust'], `${hKey}.self.lust`);
    pushExisting(['heroines', hKey, 'self', 'fertility'], `${hKey}.self.fertility`);
    pushExisting(['heroines', hKey, 'self', 'drugs'], `${hKey}.self.drugs`);
    pushExisting(['heroines', hKey, 'pack', 'noncon', 'sleep_drug'], `${hKey}.pack.noncon.sleep_drug`);
    pushExisting(['heroines', hKey, 'sides', 'pc', 'mood'], `${hKey}.sides.pc.mood`);
  } else if (presetId === 'all_hero_fertility') {
    const nLoc = (typeof L === 'function') ? L('modal.snapshots.def_name_all_fert') : '';
    defaultName = (nLoc && nLoc !== 'modal.snapshots.def_name_all_fert') ? nLoc : '全女角受孕難易度';
    const hKeys = (typeof getAllHeroineKeys === 'function')
      ? getAllHeroineKeys(curRoot)
      : Object.keys(curRoot.heroines || {});
    hKeys.forEach(hk => {
      pushExisting(['heroines', hk, 'self', 'fertility'], `${hk}.self.fertility`);
    });
  } else {
    return null;
  }

  const day = Number.isFinite(Number(curRoot.day)) ? Number(curRoot.day) : null;
  return {
    id: _snapGenId('snap'),
    name: String(opts.name || '').trim() || `${defaultName}${day !== null ? ` (Day ${day})` : ''}`,
    note: String(opts.note || ''),
    sourceHint: { fileName: String(opts.fileName || ''), day },
    autoApply: false,
    oneShot: false,
    appliedCount: 0,
    createdAt: _snapNowStamp(),
    items
  };
}

// ==========================================
// 5. 模擬預覽、套用與完美撤銷（含對稱鍵與刪空父物件剪枝）
// ==========================================
function _isItemSelectedInMap(enabledItemIdMap, snapId, itemId) {
  if (!enabledItemIdMap) return true;
  const pick = (enabledItemIdMap instanceof Map)
    ? enabledItemIdMap.get(snapId)
    : enabledItemIdMap[snapId];
  if (!pick) return true;
  if (pick instanceof Set) return pick.has(itemId);
  if (Array.isArray(pick)) return pick.includes(itemId);
  return true;
}

function previewSnapshotsApplication(root, snapshotList, enabledItemIdMap = null) {
  const snaps = Array.isArray(snapshotList) ? snapshotList : [];
  const curDay = Number(root?.day) || 1;
  const simState = new Map();
  const entries = [];
  const dayGapWarnings = [];
  let applyCount = 0;
  let sameCount = 0;
  let skipCount = 0;

  snaps.forEach(snap => {
    if (!snap || !Array.isArray(snap.items)) return;
    if (snap.sourceHint && Number.isFinite(Number(snap.sourceHint.day))) {
      const srcDay = Number(snap.sourceHint.day);
      const gap = Math.abs(curDay - srcDay);
      if (gap >= 5) {
        dayGapWarnings.push({ snapId: snap.id, snapName: snap.name, srcDay, curDay, gap });
      }
    }

    snap.items.forEach(item => {
      if (!item || item.enabled === false) return;
      if (!_isItemSelectedInMap(enabledItemIdMap, snap.id, item.id)) return;
      const tokens = Array.isArray(item.tokens) ? item.tokens : [];
      if (!_validateSnapshotTokens(tokens) || !hasSnapshotParentEntity(root, tokens)) {
        skipCount++;
        entries.push({
          snapId: snap.id, snapName: snap.name, itemId: item.id,
          path: item.path, tokens, label: item.label || item.path,
          op: item.op, curVal: undefined, nextVal: item.op === 'delete' ? undefined : item.value,
          status: 'skip_missing_parent'
        });
        return;
      }

      const cKey = _canonicalSnapshotPathKey(tokens);
      let curState = simState.get(cKey);
      if (!curState) {
        const read = _snapReadByTokens(root, tokens);
        curState = { hadKey: read.hadKey, val: read.val };
        simState.set(cKey, curState);
      }

      const nextVal = item.op === 'delete' ? undefined : item.value;
      const isSame = item.op === 'delete'
        ? !curState.hadKey
        : (curState.hadKey && _snapDeepEqual(curState.val, item.value));

      const status = isSame ? 'same' : 'apply';
      if (status === 'apply') {
        applyCount++;
        simState.set(cKey, { hadKey: item.op !== 'delete', val: nextVal });
      } else {
        sameCount++;
      }

      entries.push({
        snapId: snap.id, snapName: snap.name, itemId: item.id,
        path: item.path, tokens, label: item.label || item.path,
        op: item.op, curVal: curState.hadKey ? curState.val : undefined, nextVal,
        status
      });
    });
  });

  return { entries, applyCount, sameCount, skipCount, dayGapWarnings };
}

function _triggerSnapshotLinkers(root, tokens, val, isDelete, initRoot) {
  if (!Array.isArray(tokens) || tokens.length === 0) return;
  if (
    tokens.length === 5 &&
    tokens[0] === 'heroines' &&
    tokens[2] === 'sides' &&
    tokens[4] === 'is_public' &&
    typeof saveData !== 'undefined' && root === saveData &&
    typeof syncPublicLoverKnowledge === 'function'
  ) {
    syncPublicLoverKnowledge(tokens[1], tokens[3], isDelete ? false : Boolean(val));
  }
  if (tokens[0] === 'own_rooms' && typeof reconcileFullHouseTitle === 'function') {
    reconcileFullHouseTitle(root, initRoot);
  }
  if (tokens[0] === 'estate' && tokens[1] === 'upgrades' && typeof reconcileEstateUpgradeTitles === 'function') {
    reconcileEstateUpgradeTitles(root, initRoot);
  }
}

function applySnapshotsToSave(root, snapshotList, opts = {}) {
  const snaps = Array.isArray(snapshotList) ? snapshotList : [];
  const enabledItemIdMap = opts?.enabledItemIdMap || null;
  const ir = opts?.initRoot !== undefined
    ? opts.initRoot
    : (typeof initialSaveData !== 'undefined' ? initialSaveData : null);

  let appliedCount = 0;
  let skippedCount = 0;
  const touchedSnapshotNames = [];
  const undoBackup = [];
  const recordedKeys = new Set();
  const touchedSnapIds = new Map();

  if (!root || typeof root !== 'object') {
    return { appliedCount: 0, skippedCount: 0, touchedSnapshotNames, undoBackup };
  }

  snaps.forEach(snap => {
    if (!snap || !Array.isArray(snap.items)) return;
    let snapApplied = 0;

    snap.items.forEach(item => {
      if (!item || item.enabled === false) return;
      if (!_isItemSelectedInMap(enabledItemIdMap, snap.id, item.id)) return;
      const tokens = Array.isArray(item.tokens) ? item.tokens.map(t => String(t)) : [];
      if (!_validateSnapshotTokens(tokens) || !hasSnapshotParentEntity(root, tokens)) {
        skippedCount++;
        return;
      }

      const isDelete = item.op === 'delete';
      const isIntimacy = tokens.length === 3 && tokens[0] === 'intimacy';
      const mirrorTokens = isIntimacy ? ['intimacy', tokens[2], tokens[1]] : null;
      const curRead = _snapReadByTokens(root, tokens);
      const mirRead = isIntimacy ? _snapReadByTokens(root, mirrorTokens) : null;

      let needsWrite = false;
      if (isDelete) {
        needsWrite = curRead.hadKey || Boolean(mirRead && mirRead.hadKey);
      } else {
        needsWrite = !curRead.hadKey || !_snapDeepEqual(curRead.val, item.value);
        if (isIntimacy && !needsWrite && mirRead) {
          needsWrite = !mirRead.hadKey || !_snapDeepEqual(mirRead.val, item.value);
        }
      }
      if (!needsWrite) return;

      const cKey = _canonicalSnapshotPathKey(tokens);
      if (!recordedKeys.has(cKey)) {
        recordedKeys.add(cKey);
        const rec = {
          tokens: [...tokens],
          hadKey: curRead.hadKey,
          prevVal: curRead.hadKey ? structuredClone(curRead.val) : undefined
        };
        if (isIntimacy && mirRead) {
          rec.mirrorTokens = [...mirrorTokens];
          rec.mirrorHadKey = mirRead.hadKey;
          rec.mirrorPrevVal = mirRead.hadKey ? structuredClone(mirRead.val) : undefined;
        }
        undoBackup.push(rec);
      }

      if (isIntimacy) {
        if (isDelete) {
          _snapWriteByTokens(root, tokens, undefined, true);
          _snapWriteByTokens(root, mirrorTokens, undefined, true);
          _snapPruneEmptyParents(root, ir, tokens);
          _snapPruneEmptyParents(root, ir, mirrorTokens);
        } else {
          const numVal = Number(item.value);
          _snapWriteByTokens(root, tokens, numVal, false);
          _snapWriteByTokens(root, mirrorTokens, numVal, false);
        }
      } else {
        _snapWriteByTokens(root, tokens, isDelete ? undefined : item.value, isDelete);
        if (isDelete) {
          _snapPruneEmptyParents(root, ir, tokens);
        }
        _triggerSnapshotLinkers(root, tokens, item.value, isDelete, ir);
      }

      snapApplied++;
      appliedCount++;
    });

    if (snapApplied > 0) {
      if (snap.name) touchedSnapshotNames.push(snap.name);
      snap.appliedCount = (Number(snap.appliedCount) || 0) + 1;
      if (snap.oneShot) snap.autoApply = false;
      if (snap.id) touchedSnapIds.set(snap.id, { oneShot: Boolean(snap.oneShot) });
    }
  });

  if (touchedSnapIds.size > 0) {
    const stored = loadSnapshots();
    let changed = false;
    stored.forEach(s => {
      if (!touchedSnapIds.has(s.id)) return;
      s.appliedCount = (Number(s.appliedCount) || 0) + 1;
      if (s.oneShot) s.autoApply = false;
      changed = true;
    });
    if (changed) saveSnapshots(stored);
  }

  return { appliedCount, skippedCount, touchedSnapshotNames, undoBackup };
}

function revertSnapshotUndoBackup(root, undoBackup, initRoot = null) {
  if (!root || typeof root !== 'object' || !Array.isArray(undoBackup) || undoBackup.length === 0) {
    return { ok: false, restoredCount: 0 };
  }
  const ir = initRoot !== null ? initRoot : (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  let restoredCount = 0;

  for (let i = undoBackup.length - 1; i >= 0; i--) {
    const rec = undoBackup[i];
    if (!rec || !Array.isArray(rec.tokens)) continue;

    if (Array.isArray(rec.mirrorTokens)) {
      if (rec.hadKey) _snapWriteByTokens(root, rec.tokens, rec.prevVal, false);
      else _snapWriteByTokens(root, rec.tokens, undefined, true);
      if (rec.mirrorHadKey) _snapWriteByTokens(root, rec.mirrorTokens, rec.mirrorPrevVal, false);
      else _snapWriteByTokens(root, rec.mirrorTokens, undefined, true);
      if (!rec.hadKey) _snapPruneEmptyParents(root, ir, rec.tokens);
      if (!rec.mirrorHadKey) _snapPruneEmptyParents(root, ir, rec.mirrorTokens);
    } else {
      if (rec.hadKey) {
        _snapWriteByTokens(root, rec.tokens, rec.prevVal, false);
        _triggerSnapshotLinkers(root, rec.tokens, rec.prevVal, false, ir);
      } else {
        _snapWriteByTokens(root, rec.tokens, undefined, true);
        _snapPruneEmptyParents(root, ir, rec.tokens);
        _triggerSnapshotLinkers(root, rec.tokens, undefined, true, ir);
      }
    }
    restoredCount++;
  }

  return { ok: true, restoredCount };
}

// ==========================================
// 6. 獨立匯出／匯入與全站偏好備份封裝
// ==========================================
function buildSnapshotsExportPayload() {
  return {
    format: 'sgl_editor_snapshots_v1',
    version: 1,
    exportedAt: new Date().toISOString(),
    snapshots: loadSnapshots()
  };
}

function importSnapshotsPayload(parsed) {
  if (!_snapIsPlainObj(parsed)) return { ok: false, reason: 'invalid_format' };
  const inArr = Array.isArray(parsed.snapshots) ? parsed.snapshots : null;
  if (!inArr) return { ok: false, reason: 'invalid_format' };

  const curList = loadSnapshots();
  const byId = new Map(curList.map(s => [s.id, s]));
  const byName = new Map(curList.map(s => [s.name, s]));
  let importedCount = 0;

  inArr.forEach((raw, idx) => {
    const norm = _normalizeSnapshotRecord(raw, idx);
    if (!norm) return;
    if (byId.has(norm.id)) {
      const target = byId.get(norm.id);
      const pos = curList.indexOf(target);
      if (pos >= 0) curList[pos] = norm;
      byId.set(norm.id, norm);
      byName.set(norm.name, norm);
    } else if (byName.has(norm.name)) {
      const target = byName.get(norm.name);
      const pos = curList.indexOf(target);
      if (pos >= 0) curList[pos] = { ...norm, id: target.id };
      byName.set(norm.name, curList[pos]);
    } else {
      curList.push(norm);
      byId.set(norm.id, norm);
      byName.set(norm.name, norm);
    }
    importedCount++;
  });

  saveSnapshots(curList);
  if (_lastSnapshotStorageError) {
    return { ok: false, storageError: true, reason: _lastSnapshotStorageError.message || 'StorageError', count: importedCount };
  }
  return { ok: true, count: importedCount };
}

function getStoredEditorPrefsCount() {
  let count = 0;
  ALL_EDITOR_PREF_KEYS.forEach(k => {
    try {
      if (localStorage.getItem(k) !== null) count++;
    } catch (_) {}
  });
  return count;
}

function collectAllEditorPrefsBackup() {
  const out = {};
  ALL_EDITOR_PREF_KEYS.forEach(k => {
    try {
      const raw = localStorage.getItem(k);
      if (raw !== null) out[k] = raw;
    } catch (_) {}
  });
  return out;
}

function restoreAllEditorPrefsBackup(prefsMap) {
  if (!_snapIsPlainObj(prefsMap)) return { ok: false, count: 0 };
  const allowed = new Set(ALL_EDITOR_PREF_KEYS);
  _lastSnapshotStorageError = null;
  let count = 0;
  let failed = 0;
  Object.entries(prefsMap).forEach(([k, v]) => {
    if (!allowed.has(k) || v === undefined || v === null) return;
    const raw = typeof v === 'string' ? v : JSON.stringify(v);
    if (_trySnapStorageSet(k, raw)) {
      count++;
    } else {
      failed++;
    }
  });
  if (failed > 0) {
    return { ok: false, storageError: true, reason: _lastSnapshotStorageError?.message || 'StorageError', count };
  }
  return { ok: true, count };
}

function resetAllEditorPrefsStorage() {
  _lastSnapshotStorageError = null;
  let allOk = true;
  ALL_EDITOR_PREF_KEYS.forEach(k => {
    if (!_trySnapStorageRemove(k)) allOk = false;
  });
  return { cleared: allOk, ok: allOk, reason: allOk ? '' : (_lastSnapshotStorageError?.message || 'StorageError') };
}

function listEditorPrefStorageItems() {
  return ALL_EDITOR_PREF_KEYS.map(key => {
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) return { key, stored: false, bytes: 0 };
      return { key, stored: true, bytes: (key.length + raw.length) * 2 };
    } catch (_) {
      return { key, stored: false, bytes: 0 };
    }
  });
}

function removeEditorPrefKey(key) {
  if (!ALL_EDITOR_PREF_KEYS.includes(key)) {
    return { ok: false, key: String(key || ''), reason: 'invalid_key' };
  }
  _lastSnapshotStorageError = null;
  const ok = _trySnapStorageRemove(key);
  return { ok, key, reason: ok ? '' : (_lastSnapshotStorageError?.message || 'StorageError') };
}

function estimateEditorStorageBytes() {
  const measureKeys = (keys) => {
    let bytes = 0;
    let count = 0;
    keys.forEach(k => {
      try {
        const raw = localStorage.getItem(k);
        if (raw !== null) {
          bytes += (k.length + raw.length) * 2;
          count++;
        }
      } catch (_) {}
    });
    return { bytes, count };
  };
  const bpKeys = [
    typeof BP_MAN_STORAGE_KEY !== 'undefined' ? BP_MAN_STORAGE_KEY : 'sgl_editor_blueprints_man',
    typeof BP_HERO_STORAGE_KEY !== 'undefined' ? BP_HERO_STORAGE_KEY : 'sgl_editor_blueprints_hero',
    typeof BP_PC_STORAGE_KEY !== 'undefined' ? BP_PC_STORAGE_KEY : 'sgl_editor_blueprints_pc',
    typeof BP_ROSTER_STORAGE_KEY !== 'undefined' ? BP_ROSTER_STORAGE_KEY : 'sgl_editor_recruit_rosters'
  ];
  const prefStat = measureKeys(ALL_EDITOR_PREF_KEYS);
  const snapStat = measureKeys([SNAPSHOTS_STORAGE_KEY]);
  const bpStat = measureKeys(bpKeys);
  return {
    totalBytes: prefStat.bytes + snapStat.bytes + bpStat.bytes,
    prefBytes: prefStat.bytes,
    snapBytes: snapStat.bytes,
    bpBytes: bpStat.bytes,
    keyCount: prefStat.count + snapStat.count + bpStat.count
  };
}
