// === 共用遊戲邏輯層：scenario_engine.js — 情境設定引擎核心（11 組情境邏輯 ＋ 共用住房指令層 ＋ 偏好記憶 ＋ 跨頁偵測單步復原；嚴格零 DOM／零全域視窗依賴） ===

const MACRO_PREFS_STORAGE_KEY = 'sgl_editor_macro_prefs_v1';

// 純邏輯語系分隔符輔助（透過 globalThis 讀取語系代碼，維持 js/logic/ 嚴格零 DOM 與零瀏覽器視窗依賴）
function _getScenarioListSep() {
  const code = (typeof globalThis !== 'undefined' && globalThis.CURRENT_LANG_CODE) ? globalThis.CURRENT_LANG_CODE : '';
  return code === 'en' ? ', ' : '、';
}

const MACRO_CATALOG = [
  'lover',
  'housing',
  'pregnancy',
  'ntr_fall',
  'harem',
  'starter_boost',
  'caught_drama',
  'pure_reset',
  'peace_reset',
  'depart_man',
  'daily_event'
];

const MACRO_DEFAULTS = {
  lover: {
    affection: 85,
    mood: 80,
    keepMood: true,
    isPublic: true,
    clearNegative: true,
    syncHousing: false,
    pcRoom: 'room_1',
    addFirstKiss: false,
    addFirstSex: false,
    firstSexIntensity: 'gentle' // 'gentle' (溫和初次) | 'passionate' (熱烈初夜)
  },
  pregnancy: {
    days: 7,
    notifyState: 'reveal',  // 'reveal' (待見面攤牌：reveal:true, told:false) | 'told' (已告知生父：reveal:false, told:true)
    alsoLover: true,
    conceiveMode: 'danger', // 'danger' (一般危險日內射) | 'ovul' (排卵藥受孕)
    unawareMethod: 'sleep'  // 'sleep' (趁睡偷襲) | 'drunk' (趁酒醉)，僅實際生父≠以為父親時使用
  },
  ntr_fall: {
    wavering: { affection: 85, dev: 20, surpass: 3, lodgeWith: false, boostCounts: false },
    fallen:   { affection: 100, dev: 60, surpass: 5, lodgeWith: true, boostCounts: true }
  },
  harem: {
    affection: 85,
    mood: 80,
    keepMood: true,
    isPublic: true,
    syncIntimacy: true,
    intimacyVal: 80
  },
  starter_boost: {
    boostMoney: true,
    money: 100000,
    boostStats: true,
    statRank: 'A',
    apOverride: '',
    unlockUpgrades: true,
    boostItems: true,
    giveTools: true,
    giveDrugs: true,
    giveConsumables: true,
    giveGifts: true,
    itemQtyOverride: ''
  },
  caught_drama: {
    nextRelation: 'quarrel', // 'quarrel' | 'wavering' | 'keep'
    addIntel: true,
    setCheatOpen: true,
    dropMood: true,
    maxHostility: true
  },
  pure_reset: {
    mode: 'history_only',
    clearExpPast: true,
    clearHypno: true
  },
  housing: {
    mode: 'pc_room', // 'pc_room' | 'mansion' | 'hero_cohab' | 'man_lodge' | 'checkout'
    targetRoom: 'room_1',
    moveNow: true,
    syncRelation: true,
    boostIntimacy: true,
    clearOwnRoom: true
  },
  peace_reset: {
    menHostility: true,
    heroNegative: true,
    debts: true,
    residuals: true,
    clearHypnoControls: false
  },
  depart_man: {
    mode: 'depart',            // 'depart' (正式請出幻想鄉) | 'away' (外出出差・保留關係) | 'return' (請回已離開房客)
    mKey: '',
    clearOwnRoom: true,
    returnRoomId: 'auto',
    returnSpawnRoom: 'nagaya_living',
    allowOverCap: false,
    allowHomeless: false
  },
  daily_event: {
    targetMode: 'next',        // 'today' | 'next'
    eventId: 'banquet',        // 'sale' | 'banquet' | 'heat' | 'sleepless'
    targetDayOffset: 1,
    setBanquetGuests: false,
    banquetGuests: [],
    applyHeatDawnLust: false,
    clearConflictDates: false
  }
};

const MACRO_HERO_HOME_ROOMS = (typeof HERO_DEFAULT_HOME_ROOMS !== 'undefined') ? HERO_DEFAULT_HOME_ROOMS : {
  reimu: 'shrine_reimu',
  marisa: 'forest_marisa',
  sanae: 'mountain_sanae',
  sakuya: 'scarlet_sakuya',
  yukari: 'mayohiga_yukari',
  ran: 'mayohiga_ran',
  alice: 'forest_alice',
  kasen: 'shrine_kasen',
  keine: 'village_keine',
  mokou: 'village_mokou',
  nitori: 'mountain_nitori',
  meiling: 'scarlet_meiling'
};

// 只持久化通用數值／開關偏好，不儲存特定存檔的角色 ID 或開局時點相關開關
const MACRO_PERSIST_KEYS = {
  lover:         ['affection', 'mood', 'keepMood', 'isPublic', 'clearNegative', 'syncHousing', 'pcRoom', 'addFirstKiss', 'addFirstSex', 'firstSexIntensity'],
  pregnancy:     ['days', 'notifyState', 'alsoLover', 'conceiveMode', 'unawareMethod'],
  ntr_fall:      ['stage', 'affection', 'dev', 'surpass', 'lodgeWith', 'boostCounts'],
  harem:         ['affection', 'mood', 'keepMood', 'isPublic', 'syncIntimacy', 'intimacyVal'],
  starter_boost: ['boostMoney', 'money', 'boostStats', 'statRank', 'apOverride', 'unlockUpgrades', 'boostItems', 'giveTools', 'giveDrugs', 'giveConsumables', 'giveGifts', 'itemQtyOverride'],
  caught_drama:  ['nextRelation', 'addIntel', 'setCheatOpen', 'dropMood', 'maxHostility'],
  housing:       ['mode', 'targetRoom', 'moveNow', 'syncRelation', 'boostIntimacy', 'clearOwnRoom'],
  pure_reset:    ['mode', 'clearExpPast', 'clearHypno'],
  peace_reset:   ['menHostility', 'heroNegative', 'debts', 'residuals', 'clearHypnoControls'],
  depart_man:    [],
  daily_event:   ['targetMode', 'eventId', 'targetDayOffset', 'setBanquetGuests', 'applyHeatDawnLust', 'clearConflictDates']
};

const MACRO_STAT_RANK_ORDER = ['E', 'D', 'C', 'B', 'A', 'S'];
const MACRO_STAT_RANK_PRESETS = {
  E: { stat: 0,   stamina: 1000, ap: 5  },
  D: { stat: 20,  stamina: 1200, ap: 6  },
  C: { stat: 40,  stamina: 1400, ap: 7  },
  B: { stat: 60,  stamina: 1600, ap: 8  },
  A: { stat: 80,  stamina: 1800, ap: 9  },
  S: { stat: 100, stamina: 2000, ap: 10 }
};

// 固定工具上限（不受覆寫數量影響）
const MACRO_STARTER_TOOLS = [
  ['camera', 1],
  ['spy_camera', 3],
  ['master_key', 1],
  ['ring', 1]
];

// 藥品原生商店上限（7 項）
const MACRO_STARTER_DRUGS = [
  ['vigor', 9],
  ['sedative', 3],
  ['aphro', 3],
  ['ovul', 3],
  ['forget', 3],
  ['stamina', 3],
  ['sleep', 3]
];

// 消耗品與薰香原生商店上限（5 項，含信紙）
const MACRO_STARTER_CONSUMABLES = [
  ['letter_paper', 9],
  ['sake', 5],
  ['holed_condom', 9],
  ['aphro_incense', 3],
  ['sleep_incense', 3]
];

// 禮物原生商店上限（15 項，皆為 9）
const MACRO_STARTER_GIFTS = [
  'yokan', 'tea', 'mushroom', 'book', 'manju', 'ribbon', 'black_tea', 'flowers',
  'fine_sake', 'aburaage', 'cloth', 'peach', 'bamboo_shoot', 'cucumber', 'gear'
].map(id => [id, 9]);

function parseMacroOptionalInt(raw, minVal = 0) {
  if (raw === '' || raw === null || raw === undefined) return null;
  const str = String(raw).trim();
  if (!str) return null;
  const n = Number(str);
  if (!Number.isFinite(n)) return null;
  const floored = Math.floor(n);
  return floored < minVal ? minVal : floored;
}

let lastMacroSnapshot = null;
let lastMacroLabel = '';
let macroPostApplyDirty = false;

function readAllMacroPrefs() {
  try {
    return JSON.parse(localStorage.getItem(MACRO_PREFS_STORAGE_KEY) || '{}') || {};
  } catch (_) {
    return {};
  }
}

function loadMacroPref(macroId) {
  const all = readAllMacroPrefs();
  return (all && typeof all[macroId] === 'object' && all[macroId]) ? all[macroId] : null;
}

function saveMacroPref(macroId, params) {
  const keys = MACRO_PERSIST_KEYS[macroId];
  if (!keys || !params) return;
  try {
    const all = readAllMacroPrefs();
    const subset = {};
    keys.forEach(k => {
      if (params[k] !== undefined) subset[k] = params[k];
    });
    all[macroId] = subset;
    localStorage.setItem(MACRO_PREFS_STORAGE_KEY, JSON.stringify(all));
  } catch (_) {}
}

function clearMacroPref(macroId) {
  try {
    const all = readAllMacroPrefs();
    if (all[macroId]) {
      delete all[macroId];
      localStorage.setItem(MACRO_PREFS_STORAGE_KEY, JSON.stringify(all));
    }
  } catch (_) {}
}

function getMacroHeroKeys() {
  if (typeof getAllHeroineKeys === 'function') return getAllHeroineKeys();
  const base = Object.keys(HEROINE_NAMES || {}).filter(k => saveData?.heroines?.[k]);
  Object.keys(saveData?.heroines || {}).forEach(k => {
    if (!base.includes(k)) base.push(k);
  });
  return base;
}

function resetMacroUndo() {
  lastMacroSnapshot = null;
  lastMacroLabel = '';
  macroPostApplyDirty = false;
}

if (typeof registerSessionResetHook === 'function') {
  registerSessionResetHook(() => {
    resetMacroUndo();
  });
}

function markMacroPostApplyDirty() {
  if (lastMacroSnapshot) macroPostApplyDirty = true;
}

function isMacroPostApplyDirty() {
  return Boolean(lastMacroSnapshot && macroPostApplyDirty);
}

function hasMacroUndo() {
  return Boolean(lastMacroSnapshot);
}

function getLastMacroUndoLabel() {
  return lastMacroLabel;
}

function undoLastMacro() {
  if (!lastMacroSnapshot) return false;
  saveData = structuredClone(lastMacroSnapshot);
  resetMacroUndo();
  notifyDataChanged({ fromMacro: true });
  return true;
}

// 偵測目前存檔是否處於第 1 天清晨開局時點且含開局初始關係表
function isScenarioStartPoint(root = saveData) {
  if (!root || typeof root !== 'object') return false;
  if (Number(root.day) !== 1) return false;
  const slot = String(root.slot || 'early');
  if (slot !== 'early') return false;
  if (root.tick !== undefined && Number(root.tick) > 1) return false;
  const sr = root.flags?.start_relations;
  return Boolean(sr && typeof sr === 'object' && !Array.isArray(sr));
}

function _canSyncStartRelation(hKey, actorKey, root = saveData) {
  if (!hKey || !actorKey || !isScenarioStartPoint(root)) return false;
  const heroSr = root.flags?.start_relations?.[hKey];
  return Boolean(heroSr && typeof heroSr === 'object' && !Array.isArray(heroSr));
}

// 稀疏鍵淨化輔助：目標物件無該鍵時絕不憑空寫入零值；原檔無該鍵時剪枝 delete，原檔有該鍵時才歸零
function _resetSparseField(obj, key, zeroVal, initObj = undefined) {
  if (!obj || typeof obj !== 'object') return;
  if (!Object.prototype.hasOwnProperty.call(obj, key)) return;
  const hasInitRoot = (typeof initialSaveData !== 'undefined' && initialSaveData !== null);
  if (hasInitRoot) {
    const hadInInit = Boolean(initObj && typeof initObj === 'object' && Object.prototype.hasOwnProperty.call(initObj, key));
    if (!hadInInit) {
      delete obj[key];
      return;
    }
  }
  obj[key] = (zeroVal && typeof zeroVal === 'object') ? structuredClone(zeroVal) : zeroVal;
}

// 清除單段關係上的稀疏負面鍵（供 lover / pure_reset / peace_reset 共用）
function _clearSideSparseNegatives(s, initSide, includeExtended = false) {
  if (!s || typeof s !== 'object') return;
  ['disdain', 'foul'].forEach(k => _resetSparseField(s, k, false, initSide));
  if (includeExtended) {
    ['cheat_open', 'last_dumped'].forEach(k => _resetSparseField(s, k, false, initSide));
  }
  [
    'avoid_until', 'remembered_assaults', 'remembered_coercions',
    'broken_promise', 'jealous_days', 'atone_days', 'low_mood_days', 'mood_block_days'
  ].forEach(k => _resetSparseField(s, k, 0, initSide));
  if (s.pushed_day !== undefined) delete s.pushed_day;
}

// 確保目標女角存在對應 side：僅在缺鍵新建時套用預設結構（不含實機稀疏鍵 avoid_until 與房客線 was_lover），既有 side 原樣保留避免零值汙染
function ensureMacroSide(hObj, actorKey, hKey = '') {
  if (!hObj.sides) hObj.sides = {};
  if (hObj.sides[actorKey]) return hObj.sides[actorKey];
  const curDay = Number(saveData?.day) || 1;
  const base = (typeof createDefaultHeroineSideForNewMan === 'function')
    ? createDefaultHeroineSideForNewMan(hKey, curDay)
    : {
      relation: 'stranger',
      affection: 0,
      mood: 50,
      dev: 0,
      is_public: false,
      lend_level: 'all',
      accepted: [],
      accept_how: {},
      surpass_count: 0,
      ex_reason: ''
    };
  const nextSide = structuredClone(base);
  if (actorKey !== 'pc' && Object.prototype.hasOwnProperty.call(nextSide, 'was_lover')) {
    delete nextSide.was_lover;
  }
  hObj.sides[actorKey] = nextSide;
  return hObj.sides[actorKey];
}

// B3-ENH-02：統一寫入戀人關係（同步 since_day 與主角線 was_lover）
function setMacroLoverRelation(side, actorKey, curDay) {
  if (!side) return;
  if (side.relation !== 'lover') {
    side.since_day = curDay;
  }
  side.relation = 'lover';
  if (actorKey === 'pc') {
    side.was_lover = true;
  }
}

function fmtMacroVal(v) {
  if (v === '' || v === null || v === undefined) return L('common.none');
  if (typeof v === 'boolean') return v ? L('common.yes') : L('common.no');
  return String(v);
}

function fmtMacroRel(rel) {
  return REL_LABELS[rel] || rel || '—';
}

function fmtMacroActor(id) {
  if (!id) return L('common.none');
  if (id === 'unknown') return L('common.unclear');
  return getShortActorLabel(id);
}

function getMacroHeroinePregBounds(hObj) {
  if (typeof getHeroineBirthDaysInfo === 'function') {
    const info = getHeroineBirthDaysInfo(hObj);
    return {
      birthDays: info.birthDays,
      awareDay: info.awareDay,
      maxDays: Math.max(0, info.birthDays - 1)
    };
  }
  const raw = hObj?.self?.birth_days;
  const parsed = Number(raw);
  const birthDays = (raw !== undefined && raw !== null && raw !== '' && Number.isFinite(parsed) && parsed > 0)
    ? Math.round(parsed)
    : 14;
  return {
    birthDays,
    awareDay: Math.max(1, Math.ceil(birthDays / 2)),
    maxDays: Math.max(0, birthDays - 1)
  };
}

function clampMacroPregDays(v, maxDays = 13) {
  const n = Number(v);
  if (!Number.isFinite(n)) return 0;
  const hi = (Number.isFinite(Number(maxDays)) && Number(maxDays) >= 0) ? Math.floor(Number(maxDays)) : 13;
  return Math.max(0, Math.min(hi, Math.floor(n)));
}

function stripMacroKeySuffix(str) {
  return String(str || '').replace(/\s*\([a-z0-9_.]+\)\s*$/i, '').trim();
}

function resolveMacroPregDayPair(p, curDay = 1, maxDays = 13) {
  const cd = Number(curDay) || 1;
  const hi = (Number.isFinite(Number(maxDays)) && Number(maxDays) >= 0) ? Math.floor(Number(maxDays)) : 13;
  const minCDay = cd - hi;
  const maxCDay = cd;
  const fallbackDays = clampMacroPregDays(p?.days, hi);
  const rawC = Number(p?.conceivedDay);
  const cDay = Number.isFinite(rawC)
    ? Math.max(minCDay, Math.min(maxCDay, Math.floor(rawC)))
    : (cd - fallbackDays);
  const days = clampMacroPregDays(cd - cDay, hi);
  return { days, cDay, minCDay, maxCDay };
}

function evalMacroHeroineDangerOnDay(hObj, targetDay, curDay = 1, maxDays = null) {
  if (!hObj?.self) return null;
  const cd = Number(curDay) || 1;
  const hi = (maxDays !== null && maxDays !== undefined && Number.isFinite(Number(maxDays)) && Number(maxDays) >= 0)
    ? Math.floor(Number(maxDays))
    : getMacroHeroinePregBounds(hObj).maxDays;
  const minDay = cd - hi;
  const maxDay = cd;
  const rawD = Math.floor(Number(targetDay));
  if (!Number.isFinite(rawD)) return null;
  const d = Math.max(minDay, Math.min(maxDay, rawD));
  const phase = Number(hObj.self.cycle_phase) || 0;
  const target = (typeof getEffectiveDangerCycleTarget === 'function')
    ? getEffectiveDangerCycleTarget()
    : 3;
  const remOn = (dayVal) => (((target - (dayVal + phase)) % 4) + 4) % 4;
  const rem = remOn(d);
  const isDanger = rem === 0;

  // 嚴格於 [curDay - maxDays, curDay] 內尋找最近危險日，確保對應懷孕天數恆落於 0..(birthDays - 1) 天
  let nearestDay = null;
  let bestDist = Infinity;
  for (let cand = minDay; cand <= maxDay; cand++) {
    const candDays = cd - cand;
    if (candDays < 0 || candDays > hi) continue;
    if (remOn(cand) !== 0) continue;
    const dist = Math.abs(cand - d);
    if (dist < bestDist || (dist === bestDist && (nearestDay === null || cand > nearestDay))) {
      bestDist = dist;
      nearestDay = cand;
    }
  }
  const nearestDays = nearestDay !== null ? clampMacroPregDays(cd - nearestDay, hi) : null;
  return { day: d, rem, isDanger, nearestDay, nearestDays, minDay, maxDay };
}

// 懷孕劇本策略 B（認知改寫）：僅於未滿 7 天時掃描受孕窗口 [cDay - 3, cDay + 3] 內會混入第 7 天候選的他方有意識內射／體外紀錄
// 實測確認（save_35/53/57/60）：way === 'inside' 或 'outside' 且 aware === true 會進候選，way === 'condom' 排除，cDay ± 4 排除
const MACRO_PREG_CONFLICT_WINDOW_RADIUS = 3;

function collectMacroPregConflictLogs(hObj, cDay, believesActor, isUnknownBelieves) {
  const dlog = Array.isArray(hObj?.self?.danger_log) ? hObj.self.danger_log : [];
  const winStart = cDay - MACRO_PREG_CONFLICT_WINDOW_RADIUS;
  const winEnd = cDay + MACRO_PREG_CONFLICT_WINDOW_RADIUS;
  const conflicts = [];
  dlog.forEach((d, idx) => {
    if (!d || typeof d !== 'object') return;
    if (!d.aware) return;
    if (d.way !== 'inside' && d.way !== 'outside') return;
    const dd = Number(d.day);
    if (!Number.isFinite(dd) || dd < winStart || dd > winEnd) return;
    if (!isUnknownBelieves && d.actor === believesActor) return;
    conflicts.push({ index: idx, entry: d, actor: d.actor || '', day: dd, way: d.way });
  });
  return conflicts;
}

function fmtMacroRoom(rId) {
  if (!rId) return L('common.none');
  if (typeof formatDynamicRoomLabel === 'function') {
    return formatDynamicRoomLabel(rId, { withBuildingPrefix: true });
  }
  const t = L(`map.room.${rId}`);
  return (t && t !== `map.room.${rId}`) ? t : rId;
}

const MACRO_SLOT_ORDER = { early: 0, morning: 1, noon: 2, evening: 3, night: 4, late: 5 };

const MACRO_LOVER_FIRST_SEX_PRESETS = {
  gentle:     { orgasms: 1, together: 1, sat: 80,  pct: 200, rating: 'good',  dev: 10, pussy: 1 },
  passionate: { orgasms: 3, together: 2, sat: 160, pct: 400, rating: 'great', dev: 20, pussy: 3 }
};

function getMacroCurSlotIdx() {
  return MACRO_SLOT_ORDER[String(saveData?.slot || 'early')] ?? 0;
}

function getMacroCurSlotLabel() {
  const sKey = String(saveData?.slot || 'early');
  const t = L(`slot.${sKey}`);
  return (t && t !== `slot.${sKey}`) ? t : sKey;
}

function hasHeroineFirstKiss(h) {
  if (!h) return false;
  const sl = h.self?.sexlog || {};
  if (sl.all?.first_kiss?.actor || sl.aware?.first_kiss?.actor) return true;
  if (sl.all?.kisses && Object.keys(sl.all.kisses).length > 0) return true;
  if (sl.aware?.kisses && Object.keys(sl.aware.kisses).length > 0) return true;
  return Object.values(h.sides || {}).some(s => Boolean(s?.kissed));
}

function hasHeroineFirstSex(h) {
  if (!h) return false;
  const self = h.self || {};
  if (self.first_partner) return true;
  const sl = self.sexlog || {};
  if (sl.all?.first_sex?.actor || sl.aware?.first_sex?.actor) return true;
  if ((Number(sl.all?.n?.sex) || 0) > 0 || (Number(sl.aware?.n?.sex) || 0) > 0) return true;
  return Object.values(h.sides || {}).some(s => (Number(s?.sex_count) || 0) > 0);
}

// 確立戀人劇本專用：補寫初吻（僅於女角尚無任何親吻紀錄時執行，對齊實機 10 鍵結構與房客鏡像）
function applyMacroLoverFirstKiss(h, hKey, actorId, { day, slot, room }) {
  if (!h || !actorId || hasHeroineFirstKiss(h)) return;
  if (!h.self) h.self = {};
  if (!h.self.sexlog) h.self.sexlog = { all: {}, aware: {} };
  if (!h.self.sexlog.all) h.self.sexlog.all = {};
  if (!h.self.sexlog.aware) h.self.sexlog.aware = {};

  const s = ensureMacroSide(h, actorId, hKey);
  s.kissed = true;

  const kissRec = {
    actor: actorId,
    day,
    drunk: false,
    forced: false,
    hypno: false,
    owners: [],
    relation: 'lover',
    room,
    sleeping: false,
    slot
  };

  [h.self.sexlog.all, h.self.sexlog.aware].forEach(track => {
    if (!track.kisses || typeof track.kisses !== 'object') track.kisses = {};
    track.kisses[actorId] = structuredClone(kissRec);
    if (!track.first_kiss || Object.keys(track.first_kiss).length === 0) {
      track.first_kiss = structuredClone(kissRec);
    }
  });

  if (actorId !== 'pc' && saveData.men?.[actorId]) {
    const man = saveData.men[actorId];
    if (!man.sexlog || typeof man.sexlog !== 'object') {
      man.sexlog = { acts: {}, best: {}, first_kiss: {}, first_sex: {}, kisses: {}, n: {}, pairs: {}, partners: {}, recent: {} };
    }
    const mKiss = { ...kissRec, heroine: hKey };
    delete mKiss.actor;
    if (!man.sexlog.kisses || typeof man.sexlog.kisses !== 'object') man.sexlog.kisses = {};
    man.sexlog.kisses[hKey] = structuredClone(mKiss);
    if (!man.sexlog.first_kiss || Object.keys(man.sexlog.first_kiss).length === 0) {
      man.sexlog.first_kiss = structuredClone(mKiss);
    }
  }
}

// B3-BUG-06 / B3-ENH-03：共用親密經歷寫入函式（統一戀人初體驗與懷孕補寫；同步 sides、talent_counts、sexlog 表/裏與房客 man.sexlog 鏡像）
function appendHeroineSexSession(h, hKey, actorId, {
  day,
  slot = 1,
  room = '',
  aware = true,
  condom = false,
  cumInside = 0,
  unawareMethod = 'sleep',
  orgasms = 1,
  together = 1,
  sat = 80,
  pct = 100,
  rating = 'good',
  relation = null,
  devMin = 0,
  pussyMin = 0,
  setLastSex = false
} = {}) {
  if (!h || !actorId || actorId === 'unknown') return;
  if (!h.self) h.self = {};
  if (!h.self.sexlog) h.self.sexlog = { all: {}, aware: {} };
  if (!h.self.sexlog.all) h.self.sexlog.all = {};
  if (!h.self.sexlog.aware) h.self.sexlog.aware = {};

  const s = ensureMacroSide(h, actorId, hKey);
  const isDrunk = !aware && unawareMethod === 'drunk';
  const sizeVal = (actorId !== 'pc' ? saveData.men?.[actorId]?.size : saveData.pc?.size) || 'large';
  const actRoom = room || h.room || 'living';
  const effOrgasms = aware ? Math.max(0, Number(orgasms) || 0) : 0;
  const effTogether = aware ? Math.max(0, Number(together) || 0) : 0;
  const effCumInside = Math.max(0, Number(cumInside) || 0);
  const effSat = aware ? (Number(sat) || 80) : 15;
  const effPct = aware ? (Number(pct) || 100) : 0;
  const effRating = aware ? (rating || 'good') : 'bad';
  const effRel = relation || s.relation || 'stranger';

  const rec = {
    actor: actorId,
    acts: ['missionary'],
    believed_condom: false,
    cheat: false,
    coerced: false,
    condom: Boolean(condom),
    cum_holed: 0,
    cum_inside: effCumInside,
    day,
    drunk: isDrunk,
    faints: 0,
    forced: false,
    forced_level: '',
    hypno: false,
    inserted: true,
    invited: 'him',
    lend: false,
    orgasms: effOrgasms,
    owners: [hKey],
    paid: false,
    pct: effPct,
    position: 'missionary',
    rating: effRating,
    relation: effRel,
    room: actRoom,
    satisfaction: effSat,
    sent: '',
    size: sizeVal,
    sleeping: !aware,
    slot,
    stealth_noticed: false,
    together: effTogether
  };

  // 1. 女角自身初體驗、部位開發、last_sex 與 talent_counts
  if (!h.self.first_partner) h.self.first_partner = actorId;
  if (setLastSex) {
    h.self.last_sex = {
      actor: actorId,
      creampie: effCumInside > 0,
      day,
      forced: false,
      hypno: false,
      room: actRoom,
      seen: Boolean(aware),
      sleeping: !aware,
      slot
    };
  }
  if (pussyMin > 0) {
    if (!h.self.parts || typeof h.self.parts !== 'object') h.self.parts = { mouth: 0, breast: 0, pussy: 0 };
    h.self.parts.pussy = Math.max(Number(h.self.parts.pussy) || 0, pussyMin);
  }
  if (!h.talent_counts || typeof h.talent_counts !== 'object') h.talent_counts = {};
  if (effOrgasms > 0) {
    h.talent_counts.orgasms = (Number(h.talent_counts.orgasms) || 0) + effOrgasms;
  }
  if (effCumInside > 0) {
    h.talent_counts.creampies = (Number(h.talent_counts.creampies) || 0) + effCumInside;
  }

  // 2. 對象側 sides 計數與摘要
  s.sex_count = (Number(s.sex_count) || 0) + 1;
  if (effCumInside > 0) {
    s.creampie_count = (Number(s.creampie_count) || 0) + effCumInside;
  }
  if (!s.acts || typeof s.acts !== 'object') s.acts = {};
  s.acts.missionary = (Number(s.acts.missionary) || 0) + 1;
  if (devMin > 0) {
    s.dev = Math.max(Number(s.dev) || 0, devMin);
  }

  if (aware) {
    s.consensual_count = (Number(s.consensual_count) || 0) + 1;
    s.together_count = (Number(s.together_count) || 0) + effTogether;
    if (setLastSex) {
      s.last_satisfaction = effSat;
      s.last_pct = effPct;
      if (effRating === 'great') s.great_day = day;
    }
    if (!s.max_satisfaction || Number(s.max_satisfaction) < effSat) {
      s.max_satisfaction = effSat;
      s.best_sex = structuredClone(rec);
    } else if (!s.best_sex || Object.keys(s.best_sex).length === 0) {
      s.best_sex = structuredClone(rec);
    }
    if (setLastSex || !s.recent_sex || Object.keys(s.recent_sex).length === 0) {
      s.recent_sex = structuredClone(rec);
    }
  } else {
    s.unaware_sex_count = (Number(s.unaware_sex_count) || 0) + 1;
    if (!s.best_sex || Object.keys(s.best_sex).length === 0) s.best_sex = structuredClone(rec);
    if (!s.recent_sex || Object.keys(s.recent_sex).length === 0) s.recent_sex = structuredClone(rec);
  }

  // 3. 寫入女角 sexlog（有意識同步 all ＋ aware；無自覺嚴格只寫 all）
  const writeTrack = (track, partnerKey, payload, isManMirror) => {
    if (!track.acts || typeof track.acts !== 'object') track.acts = {};
    track.acts.missionary = (Number(track.acts.missionary) || 0) + 1;

    if (!track.n || typeof track.n !== 'object') track.n = {};
    track.n.sex = (Number(track.n.sex) || 0) + 1;
    if (effCumInside > 0) track.n.creampie = (Number(track.n.creampie) || 0) + effCumInside;
    if (aware) {
      if (effOrgasms > 0) track.n.orgasms = (Number(track.n.orgasms) || 0) + effOrgasms;
      if (!isManMirror && effTogether > 0) track.n.together = (Number(track.n.together) || 0) + effTogether;
    } else if (isDrunk) {
      track.n.unaware_drunk = (Number(track.n.unaware_drunk) || 0) + 1;
    } else {
      track.n.unaware_sleep = (Number(track.n.unaware_sleep) || 0) + 1;
    }

    if (!track.partners || typeof track.partners !== 'object') track.partners = {};
    track.partners[partnerKey] = (Number(track.partners[partnerKey]) || 0) + 1;

    if (!track.pairs || typeof track.pairs !== 'object') track.pairs = {};
    if (!track.pairs[partnerKey] || typeof track.pairs[partnerKey] !== 'object') {
      track.pairs[partnerKey] = { best: {}, first_sex: {}, n: {}, recent: [] };
    }
    const pair = track.pairs[partnerKey];
    if (!pair.n || typeof pair.n !== 'object') pair.n = {};
    pair.n.sex = (Number(pair.n.sex) || 0) + 1;
    if (effCumInside > 0) pair.n.creampie = (Number(pair.n.creampie) || 0) + effCumInside;
    if (aware) {
      if (effOrgasms > 0) pair.n.orgasms = (Number(pair.n.orgasms) || 0) + effOrgasms;
      if (!isManMirror && effTogether > 0) pair.n.together = (Number(pair.n.together) || 0) + effTogether;
    } else if (isDrunk) {
      pair.n.unaware_drunk = (Number(pair.n.unaware_drunk) || 0) + 1;
    } else {
      pair.n.unaware_sleep = (Number(pair.n.unaware_sleep) || 0) + 1;
    }

    if (!Array.isArray(pair.recent)) pair.recent = [];
    pair.recent.unshift(structuredClone(payload));
    if (pair.recent.length > 3) pair.recent.length = 3;

    if (!pair.first_sex || Object.keys(pair.first_sex).length === 0) {
      pair.first_sex = structuredClone(payload);
    }
    if (!pair.best || Object.keys(pair.best).length === 0 || (Number(pair.best.satisfaction) || 0) < effSat) {
      pair.best = structuredClone(payload);
    }

    if (!track.first_sex || Object.keys(track.first_sex).length === 0) {
      track.first_sex = structuredClone(payload);
    }
    if (!track.best || Object.keys(track.best).length === 0 || (Number(track.best.satisfaction) || 0) < effSat) {
      track.best = structuredClone(payload);
    }
    if (isManMirror) {
      track.recent = structuredClone(payload);
    }
  };

  writeTrack(h.self.sexlog.all, actorId, rec, false);
  if (aware) writeTrack(h.self.sexlog.aware, actorId, rec, false);

  // 4. 若對象為房客，鏡像寫入 man.sexlog（涵蓋戀人初夜與懷孕補寫）
  if (actorId !== 'pc' && saveData.men?.[actorId]) {
    const man = saveData.men[actorId];
    if (!man.sexlog || typeof man.sexlog !== 'object') {
      man.sexlog = { acts: {}, best: {}, first_kiss: {}, first_sex: {}, kisses: {}, n: {}, pairs: {}, partners: {}, recent: {} };
    }
    const mRec = { ...rec, heroine: hKey };
    delete mRec.actor;
    writeTrack(man.sexlog, hKey, mRec, true);
  }
}

// 確立戀人劇本專用：補寫初體驗（僅於女角尚無任何性經歷時執行，固定戴套）
function applyMacroLoverFirstSex(h, hKey, actorId, { day, slot, room, intensity = 'gentle' }) {
  if (!h || !actorId || hasHeroineFirstSex(h)) return;
  const preset = MACRO_LOVER_FIRST_SEX_PRESETS[intensity === 'passionate' ? 'passionate' : 'gentle'];
  appendHeroineSexSession(h, hKey, actorId, {
    day,
    slot,
    room,
    aware: true,
    condom: true,
    cumInside: 0,
    orgasms: preset.orgasms,
    together: preset.together,
    sat: preset.sat,
    pct: preset.pct,
    rating: preset.rating,
    relation: 'lover',
    devMin: preset.dev,
    pussyMin: preset.pussy,
    setLastSex: true
  });
}

// 懷孕劇本專用：補寫 1 筆對齊實機結構的親密紀錄（支援一般有意識內射 vs 趁睡／趁酒醉無自覺內射）
function appendMacroPregnancySexSession(h, hKey, actorId, { day, aware, unawareMethod = 'sleep' }) {
  appendHeroineSexSession(h, hKey, actorId, {
    day,
    slot: aware ? 1 : 0,
    room: h?.room || 'living',
    aware: Boolean(aware),
    condom: false,
    cumInside: 1,
    unawareMethod,
    orgasms: aware ? 1 : 0,
    together: aware ? 1 : 0,
    sat: aware ? 80 : 15,
    pct: aware ? 100 : 0,
    rating: aware ? 'good' : 'bad',
    setLastSex: false
  });
}

// --- 各情境預覽差異規劃子函式（純唯讀模擬，零 DOM／零全域視窗依賴） ---

// 1) 確立戀人關係
function _planMacroLover(p, pushDiff, diffs, effects) {
  const h = saveData.heroines?.[p.hKey];
  if (!h || !p.actor) return { diffs, effects, valid: false };
  const hName = getHeroineName(p.hKey, true);
  const aName = fmtMacroActor(p.actor);
  const s = h.sides?.[p.actor] || {};

  pushDiff(`${hName} × ${aName}｜${L('rel.relation')}`, fmtMacroRel(s.relation || 'stranger'), fmtMacroRel('lover'));
  pushDiff(`${hName} ➔ ${aName}｜${L('scenario.lbl.aff')}`, Number(s.affection ?? 0), Number(p.affection));
  if (!p.keepMood) {
    pushDiff(`${hName} ➔ ${aName}｜${L('scenario.lbl.mood')}`, Number(s.mood ?? 50), Number(p.mood));
  }
  pushDiff(`${hName} × ${aName}｜${L('side.flag.is_public')}`, Boolean(s.is_public), Boolean(p.isPublic));

  if (p.syncStartRelations && _canSyncStartRelation(p.hKey, p.actor)) {
    const curSr = saveData.flags.start_relations[p.hKey][p.actor] || 'stranger';
    pushDiff(
      `${hName} × ${aName}｜${L('scenario.lbl.start_relation')}`,
      fmtMacroRel(curSr),
      fmtMacroRel('lover'),
      L('common.param_prefix', { param: `flags.start_relations.${p.hKey}.${p.actor}` })
    );
  }

  if (p.isPublic) {
    effects.push(L('scenario.eff.sync_public', { hero: hName, actor: aName }));
  } else if (Boolean(s.is_public)) {
    const unpubLoc = L('scenario.eff.unsync_public', { hero: hName, actor: aName });
    effects.push((unpubLoc && unpubLoc !== 'scenario.eff.unsync_public')
      ? unpubLoc
      : `同步清除全員關於「${hName} × ${aName}」的公開戀人情報`);
  }
  if (p.clearNegative) effects.push(L('scenario.eff.clear_neg', { hero: hName }));
  if (p.syncHousing) {
    if (p.actor !== 'pc') {
      const mRoom = saveData.men?.[p.actor]?.own_room || '';
      pushDiff(`${hName}｜${L('hero.field.lodge_with')}`, fmtMacroActor(h.lodge_with), aName);
      if (saveData.own_rooms?.[p.hKey]) {
        pushDiff(`${hName}｜${L('map_ui.th_own_room')}`, fmtMacroRoom(saveData.own_rooms[p.hKey]), L('common.none'));
      }
      if (mRoom) pushDiff(`${hName}｜${L('ov.status.th_room')}`, fmtMacroRoom(h.room), fmtMacroRoom(mRoom));
    } else if (p.pcRoom) {
      pushDiff(`${hName}｜${L('map_ui.th_own_room')}`, fmtMacroRoom(saveData.own_rooms?.[p.hKey]), fmtMacroRoom(p.pcRoom));
      if (h.lodge_with) {
        pushDiff(`${hName}｜${L('hero.field.lodge_with')}`, fmtMacroActor(h.lodge_with), L('common.none'));
      }
      pushDiff(`${hName}｜${L('ov.status.th_room')}`, fmtMacroRoom(h.room), fmtMacroRoom(p.pcRoom));
    }
  }

  const curDay = Number(saveData.day) || 1;
  const slotLbl = getMacroCurSlotLabel();
  const willFirstKiss = !hasHeroineFirstKiss(h) && Boolean(p.addFirstKiss);
  const willFirstSex = !hasHeroineFirstSex(h) && Boolean(p.addFirstSex);

  if (willFirstKiss) {
    pushDiff(`${hName}｜${L('ov.chart.swim_ev_kiss')}`, L('common.none'), `${aName} (D${curDay})`);
    effects.push(L('scenario.eff.lover_first_kiss', { hero: hName, actor: aName, day: curDay, slot: slotLbl }));
  }
  if (willFirstSex) {
    const intensity = p.firstSexIntensity === 'passionate' ? 'passionate' : 'gentle';
    const preset = MACRO_LOVER_FIRST_SEX_PRESETS[intensity];
    const nextDev = Math.max(Number(s.dev ?? 0), preset.dev);
    const curPussy = Number(h.self?.parts?.pussy ?? 0);
    const nextPussy = Math.max(curPussy, preset.pussy);
    pushDiff(`${hName}｜${L('ov.chart.swim_ev_sex')}`, L('common.none'), `${aName} (D${curDay})`);
    pushDiff(`${hName} × ${aName}｜${L('rel.dev')}`, Number(s.dev ?? 0), nextDev);
    pushDiff(`${hName}｜${L('ov.chart.part_p')}`, curPussy, nextPussy);
    effects.push(L('scenario.eff.lover_first_sex', {
      hero: hName,
      actor: aName,
      day: curDay,
      slot: slotLbl,
      style: intensity === 'passionate' ? L('scenario.lover.sex_passionate') : L('scenario.lover.sex_gentle'),
      org: preset.orgasms,
      tog: preset.together,
      sat: preset.sat
    }));
  }
  return { diffs, effects, valid: true };
}

// 2) 懷孕（0–13 天，受孕日開放 <= 0 並支援非危險日週期提醒、既有懷孕覆寫防呆與候選人預覽）
function _planMacroPregnancy(p, pushDiff, diffs, effects) {
  const h = saveData.heroines?.[p.hKey];
  if (!h) return { diffs, effects, valid: false };
  const hName = getHeroineName(p.hKey, true);
  const preg = h.self?.pregnancy || {};
  const alreadyPregnant = Boolean((Number(preg.days) || 0) > 0 || preg.by);
  if (alreadyPregnant && !p.allowOverwrite) {
    const warnLoc = L('scenario.preg.err_already_pregnant', {
      hero: hName,
      days: Number(preg.days) || 0,
      by: fmtMacroActor(preg.by)
    });
    effects.push((warnLoc && warnLoc !== 'scenario.preg.err_already_pregnant')
      ? warnLoc
      : `⚠️ 【${hName}】目前已處於懷孕第 ${Number(preg.days) || 0} 天（生父：${fmtMacroActor(preg.by)}）。為避免誤蓋現有懷孕狀態，請改至「🤱 現行懷孕與產後」直接微調；若確實要整包覆寫重設，請於左側勾選「強制覆寫現有懷孕狀態」。`);
    return { diffs: [], effects, valid: false, blockedByExistingPreg: true };
  }
  const curDay = Number(saveData.day) || 1;
  const { awareDay, maxDays } = getMacroHeroinePregBounds(h);
  const { days, cDay } = resolveMacroPregDayPair(p, curDay, maxDays);
  const nextKnown = days >= awareDay;
  const isUnknownBelieves = !p.believesActor || p.believesActor === 'unknown';
  const notifyState = p.notifyState === 'told' ? 'told' : 'reveal';
  const nextReveal = nextKnown && !isUnknownBelieves && notifyState === 'reveal';
  const nextTold = nextKnown && !isUnknownBelieves && notifyState === 'told';
  const isOvulMode = p.conceiveMode === 'ovul';
  const isMismatchOrUnknown = Boolean(p.byActor && p.byActor !== p.believesActor);
  const unawareMethod = p.unawareMethod === 'drunk' ? 'drunk' : 'sleep';
  const methodLbl = unawareMethod === 'drunk' ? L('scenario.preg.unaw_drunk') : L('scenario.preg.unaw_sleep');
  const sep = _getScenarioListSep();

  const curCandArr = Array.isArray(preg.candidates) ? preg.candidates.filter(Boolean) : [];
  const nextCandArr = (nextKnown && !isUnknownBelieves) ? [p.believesActor] : [];
  const fmtCandList = (arr) => arr.length > 0 ? arr.map(fmtMacroActor).join(sep) : L('common.none');
  const fmtHow = (val) => {
    if (!val) return L('common.none');
    if (val === 'sleep') return L('scenario.preg.unaw_sleep');
    if (val === 'drunk') return L('scenario.preg.unaw_drunk');
    return String(val);
  };

  const conceivedLbl = stripMacroKeySuffix(L('scenario.preg.conceived_day'));
  const candLblLoc = L('scenario.preg.lbl_candidates');
  const candLbl = (candLblLoc && candLblLoc !== 'scenario.preg.lbl_candidates') ? candLblLoc : '懷孕候選人名單';
  const howLblLoc = L('scenario.preg.lbl_conceived_how');
  const howLbl = (howLblLoc && howLblLoc !== 'scenario.preg.lbl_conceived_how') ? howLblLoc : '無自覺受孕方式';

  pushDiff(`${hName}｜${L('char.hero.preg_days')}`, Number(preg.days || 0), days);
  pushDiff(`${hName}｜${conceivedLbl}`, Number(preg.conceived_day || 0), cDay);
  pushDiff(`${hName}｜${L('char.hero.preg_by')}`, fmtMacroActor(preg.by), fmtMacroActor(p.byActor));
  pushDiff(`${hName}｜${L('char.hero.preg_believes')}`, fmtMacroActor(preg.believes), fmtMacroActor(p.believesActor));
  pushDiff(`${hName}｜${candLbl}`, fmtCandList(curCandArr), fmtCandList(nextCandArr));
  pushDiff(`${hName}｜${L('hero.preg.known')}`, Boolean(preg.known), nextKnown);
  pushDiff(`${hName}｜${L('hero.preg.reveal')}`, Boolean(preg.reveal), nextReveal);
  pushDiff(`${hName}｜${L('hero.preg.told')}`, Boolean(preg.told), nextTold);
  pushDiff(`${hName}｜${L('hero.preg.forced')}`, Boolean(preg.forced), isMismatchOrUnknown);
  pushDiff(`${hName}｜${howLbl}`, fmtHow(preg.conceived_how || ''), fmtHow(isMismatchOrUnknown ? unawareMethod : ''));

  // 滿 7 天依遊戲邏輯強制賦予母乳素質（錯過第 7 天清晨結算後遊戲不會補發）
  if (nextKnown) {
    const hasMilk = Array.isArray(h.talents) && h.talents.some(t => t?.id === 'milk');
    if (!hasMilk) pushDiff(`${hName}｜${L('hero.talent.acq.milk')}`, L('common.no'), L('common.yes'));
  }

  const dangerInfo = evalMacroHeroineDangerOnDay(h, cDay, curDay, maxDays);
  if (!isOvulMode && dangerInfo && !dangerInfo.isDanger) {
    const actorDisp = !isUnknownBelieves ? fmtMacroActor(p.believesActor) : fmtMacroActor(p.byActor);
    const effNonDangerLoc = L('scenario.eff.preg_non_danger_force', {
      hero: hName,
      day: cDay,
      rem: dangerInfo.rem,
      actor: actorDisp,
      aware: awareDay
    });
    effects.push((effNonDangerLoc && effNonDangerLoc !== 'scenario.eff.preg_non_danger_force')
      ? effNonDangerLoc
      : `⚠️ Day ${cDay} 非【${hName}】危險日週期（尚餘 ${dangerInfo.rem} 天），維持一般內射將強制寫入危險日記錄，並於滿 ${awareDay} 天時依設定強制加入懷孕候選人名單。`);
  }

  if (nextReveal) {
    effects.push(L('scenario.eff.preg_reveal_ready', { hero: hName }));
  } else if (nextKnown && isUnknownBelieves) {
    effects.push(L('scenario.eff.preg_unknown_talk', { hero: hName }));
  }

  if (isOvulMode) {
    effects.push(L('scenario.eff.preg_ovul_log', { hero: hName, day: cDay }));
    if (cDay === curDay && !(Array.isArray(h.self?.drugs) && h.self.drugs.includes('ovul'))) {
      effects.push(L('scenario.eff.preg_ovul_today', { hero: hName }));
    }
  }

  const existingDlog = Array.isArray(h.self?.danger_log) ? h.self.danger_log : [];

  // 策略 B 認知改寫預覽：僅於未滿 7 天時，將受孕窗口 [cDay - 3, cDay + 3] 內衝突之他方有意識內射／外射改記為戴套 (condom)
  if (!nextKnown) {
    const conflictLogs = collectMacroPregConflictLogs(h, cDay, p.believesActor, isUnknownBelieves);
    if (conflictLogs.length > 0) {
      const wayInLbl = L('ov.chart.danger_th_inside');
      const wayOutLbl = L('ov.chart.danger_th_outside');
      const conflictListStr = conflictLogs.map(c => {
        const wLbl = c.way === 'outside'
          ? ((wayOutLbl && wayOutLbl !== 'ov.chart.danger_th_outside') ? wayOutLbl : '外射')
          : ((wayInLbl && wayInLbl !== 'ov.chart.danger_th_inside') ? wayInLbl : '內射');
        return `${fmtMacroActor(c.actor)} D${c.day} (${wLbl})`;
      }).join(sep);
      const minW = cDay - MACRO_PREG_CONFLICT_WINDOW_RADIUS;
      const maxW = cDay + MACRO_PREG_CONFLICT_WINDOW_RADIUS;
      const rwLoc = L('scenario.eff.preg_rewrite_condom', {
        hero: hName,
        minDay: minW,
        maxDay: maxW,
        n: conflictLogs.length,
        list: conflictListStr,
        aware: awareDay
      });
      effects.push((rwLoc && rwLoc !== 'scenario.eff.preg_rewrite_condom')
        ? rwLoc
        : `🌀 認知改寫：將受孕窗口（Day ${minW}～${maxW}）內 ${conflictLogs.length} 筆他方有意識內射／外射紀錄（${conflictListStr}）改記為「戴套 (condom)」，保留互動紀錄且避免滿 ${awareDay} 天時混入生父候選`);
    }
  }

  if (!isUnknownBelieves) {
    const hasBelOnCDay = existingDlog.some(d =>
      d && d.actor === p.believesActor && d.aware === true && Number(d.day) === cDay
    );
    if (!hasBelOnCDay) {
      effects.push(isOvulMode
        ? L('scenario.eff.preg_sync_ovul', { hero: hName, actor: fmtMacroActor(p.believesActor), day: cDay })
        : L('scenario.eff.preg_sync', { hero: hName, actor: fmtMacroActor(p.believesActor), day: cDay }));
    }
    if (nextTold && p.alsoLover) {
      const s = h.sides?.[p.believesActor] || {};
      pushDiff(`${hName} × ${fmtMacroActor(p.believesActor)}｜${L('rel.relation')}`, fmtMacroRel(s.relation || 'stranger'), fmtMacroRel('lover'));
      pushDiff(`${hName} × ${fmtMacroActor(p.believesActor)}｜${L('side.flag.is_public')}`, Boolean(s.is_public), true);
      effects.push(L('scenario.eff.sync_public', { hero: hName, actor: fmtMacroActor(p.believesActor) }));
    }
  }

  if (isMismatchOrUnknown) {
    const hasUnawByOnCDay = existingDlog.some(d =>
      d && d.actor === p.byActor && d.aware === false && Number(d.day) === cDay && d.way === 'inside'
    );
    if (!hasUnawByOnCDay) {
      effects.push(L('scenario.eff.preg_unaware_by', {
        hero: hName,
        actor: fmtMacroActor(p.byActor),
        day: cDay,
        method: methodLbl
      }));
    }
  }
  return { diffs, effects, valid: true };
}

// 3) NTR 淪陷
function _planMacroNtrFall(p, pushDiff, diffs, effects) {
  const h = saveData.heroines?.[p.hKey];
  if (!h || !p.intruder) return { diffs, effects, valid: false };
  const hName = getHeroineName(p.hKey, true);
  const iName = fmtMacroActor(p.intruder);
  const s = h.sides?.[p.intruder] || {};
  const isFallen = p.stage === 'fallen';

  if (isFallen) {
    pushDiff(`${hName}｜${L('hero.field.body_lean')}`, fmtMacroActor(h.self?.body_lean), iName);
    pushDiff(`${hName} × ${iName}｜${L('rel.relation')}`, fmtMacroRel(s.relation || 'stranger'), fmtMacroRel('lover'));
  }
  pushDiff(`${hName} ➔ ${iName}｜${L('scenario.lbl.aff')}`, Number(s.affection ?? 0), Number(p.affection));
  pushDiff(`${hName} × ${iName}｜${L('rel.dev')}`, Number(s.dev ?? 0), Number(p.dev));
  pushDiff(`${hName} × ${iName}｜${L('side.field.surpass_count')}`, Number(s.surpass_count ?? 0), Number(p.surpass));

  const otherLovers = Object.entries(h.sides || {})
    .filter(([k, sv]) => k !== p.intruder && sv?.relation === 'lover')
    .map(([k]) => k);
  otherLovers.forEach(oldK => {
    pushDiff(`${hName} × ${fmtMacroActor(oldK)}｜${L('rel.relation')}`, fmtMacroRel('lover'), fmtMacroRel('wavering'));
    pushDiff(`${hName} × ${fmtMacroActor(oldK)}｜${L('side.field.waver_to')}`, fmtMacroActor(h.sides[oldK]?.waver_to), iName);
  });

  if (isFallen && p.lodgeWith && p.intruder !== 'pc') {
    const mRoom = saveData.men?.[p.intruder]?.own_room || '';
    pushDiff(`${hName}｜${L('hero.field.lodge_with')}`, fmtMacroActor(h.lodge_with), iName);
    if (saveData.own_rooms?.[p.hKey]) {
      pushDiff(`${hName}｜${L('map_ui.th_own_room')}`, fmtMacroRoom(saveData.own_rooms[p.hKey]), L('common.none'));
    }
    if (mRoom) {
      pushDiff(`${hName}｜${L('ov.status.th_room')}`, fmtMacroRoom(h.room), fmtMacroRoom(mRoom));
    }
  }
  if (isFallen && p.boostCounts) {
    const curCh = Number(h.talent_counts?.cheats || 0);
    const curCr = Number(h.talent_counts?.creampies || 0);
    pushDiff(`${hName}｜${L('hero.tc.cheats')}`, curCh, Math.max(curCh, 3));
    pushDiff(`${hName}｜${L('hero.tc.creampies')}`, curCr, Math.max(curCr, 5));
    effects.push(L('scenario.eff.ntr_talents', { hero: hName }));
  }
  return { diffs, effects, valid: true };
}

// 4) 後宮默許開局
function _planMacroHarem(p, pushDiff, diffs, effects) {
  const picked = (p.heroines || []).filter(k => saveData.heroines?.[k]);
  if (!p.actor || picked.length < 2) return { diffs, effects, valid: false };
  const aName = fmtMacroActor(p.actor);

  picked.forEach(hKey => {
    const h = saveData.heroines[hKey];
    const hName = getHeroineName(hKey, true);
    const s = h.sides?.[p.actor] || {};
    pushDiff(`${hName} × ${aName}｜${L('rel.relation')}`, fmtMacroRel(s.relation || 'stranger'), fmtMacroRel('lover'));
    pushDiff(`${hName} ➔ ${aName}｜${L('scenario.lbl.aff')}`, Number(s.affection ?? 0), Number(p.affection));
    if (!p.keepMood) {
      pushDiff(`${hName} ➔ ${aName}｜${L('scenario.lbl.mood')}`, Number(s.mood ?? 50), Number(p.mood));
    }
    pushDiff(`${hName} × ${aName}｜${L('side.flag.is_public')}`, Boolean(s.is_public), Boolean(p.isPublic));
    if (p.syncStartRelations && _canSyncStartRelation(hKey, p.actor)) {
      const curSr = saveData.flags.start_relations[hKey][p.actor] || 'stranger';
      pushDiff(
        `${hName} × ${aName}｜${L('scenario.lbl.start_relation')}`,
        fmtMacroRel(curSr),
        fmtMacroRel('lover'),
        L('common.param_prefix', { param: `flags.start_relations.${hKey}.${p.actor}` })
      );
    }
  });

  if (p.syncIntimacy) {
    const targetInt = Math.max(0, Math.min(100, Number(p.intimacyVal ?? 80)));
    let pairCount = 0;
    for (let i = 0; i < picked.length; i++) {
      for (let j = i + 1; j < picked.length; j++) {
        const hA = picked[i];
        const hB = picked[j];
        const curInt = Number(saveData.intimacy?.[hA]?.[hB] ?? 50);
        pushDiff(`${getHeroineName(hA, true)} ↔ ${getHeroineName(hB, true)}｜${L('scenario.housing.intimacy_lbl')}`, curInt, targetInt);
        pairCount++;
      }
    }
    if (pairCount > 0) {
      effects.push(L('scenario.eff.harem_intimacy', { n: picked.length, pairs: pairCount, val: targetInt }));
    }
  }

  effects.push(L('scenario.eff.harem_accept', {
    actor: aName,
    n: picked.length,
    names: picked.map(k => getHeroineName(k, true)).join('、')
  }));
  if (p.isPublic) {
    effects.push(L('scenario.eff.harem_public', { n: picked.length }));
  } else {
    const unpubCnt = picked.filter(hk => Boolean(saveData.heroines?.[hk]?.sides?.[p.actor]?.is_public)).length;
    if (unpubCnt > 0) {
      const unpubHaremLoc = L('scenario.eff.harem_unpublic', { n: unpubCnt });
      effects.push((unpubHaremLoc && unpubHaremLoc !== 'scenario.eff.harem_unpublic')
        ? unpubHaremLoc
        : `同步取消 ${unpubCnt} 位女角的公開戀人狀態並清除對應公開情報`);
    }
  }
  return { diffs, effects, valid: true };
}

// 5) 開局資源與能力強化
function _planMacroStarterBoost(p, pushDiff, diffs, effects) {
  const pc = saveData.pc;
  if (!pc) return { diffs, effects, valid: false };
  const hasAnyItemCat = Boolean(p.boostItems && (p.giveTools || p.giveDrugs || p.giveConsumables || p.giveGifts));
  const anyOn = Boolean(p.boostMoney || p.boostStats || p.unlockUpgrades || hasAnyItemCat);
  if (!anyOn) return { diffs, effects, valid: false };
  const pcName = pc.name || L('common.pc_default');

  if (p.boostMoney) {
    pushDiff(`${pcName}｜${L('stat.money')}`, Number(pc.money ?? 0), Math.max(0, Number(p.money) || 0));
  }
  if (p.boostStats) {
    const preset = MACRO_STAT_RANK_PRESETS[p.statRank] || MACRO_STAT_RANK_PRESETS.A;
    const sv = preset.stat;
    const sm = preset.stamina;
    const apOver = parseMacroOptionalInt(p.apOverride, 0);
    const targetAp = apOver !== null ? apOver : preset.ap;
    pushDiff(`${pcName}｜${L('stat.charm')}`, Number(pc.charm ?? 0), sv);
    pushDiff(`${pcName}｜${L('stat.skill')}`, Number(pc.skill ?? 0), sv);
    pushDiff(`${pcName}｜${L('stat.stealth')}`, Number(pc.stealth ?? 0), sv);
    pushDiff(`${pcName}｜${L('stat.trust')}`, Number(pc.reputation?.trust ?? 0), sv);
    pushDiff(`${pcName}｜${L('stat.stamina_max')}`, Number(pc.stamina_max ?? 1000), sm);
    pushDiff(`${pcName}｜${L('stat.stamina')}`, Number(pc.stamina ?? 0), sm);
    pushDiff(`${pcName}｜${L('stat.ap')}`, Number(saveData.ap ?? 0), targetAp);
  }
  if (p.unlockUpgrades) {
    const curSet = new Set(saveData.estate?.upgrades || []);
    const missing = VERIFIED_UPGRADES.filter(u => !curSet.has(u.id)).length;
    if (missing > 0) {
      effects.push(L('scenario.eff.boost_upgrades', { n: missing, total: VERIFIED_UPGRADES.length }));
    }
    if (typeof hasLegacyTitleSystem !== 'function' || hasLegacyTitleSystem(saveData)) {
      const curTitles = new Set(saveData.titles_open || []);
      const missingTitles = Object.values(ESTATE_UPGRADE_TITLE_MAP || {}).filter(tId => !curTitles.has(tId));
      if (missingTitles.length > 0) {
        effects.push(L('scenario.eff.unlock_estate_titles', { n: missingTitles.length }));
      }
    }
  }
  if (hasAnyItemCat) {
    const items = pc.items || {};
    if (p.giveTools) {
      const needTools = MACRO_STARTER_TOOLS.filter(([id, cap]) => (Number(items[id]) || 0) < cap).length;
      if (needTools > 0) effects.push(L('scenario.eff.boost_tools'));
    }
    const overQty = parseMacroOptionalInt(p.itemQtyOverride, 1);
    const adjSpecs = [];
    const catNames = [];
    if (p.giveDrugs) { adjSpecs.push(...MACRO_STARTER_DRUGS); catNames.push(L('scenario.boost.cat_drugs_short')); }
    if (p.giveConsumables) { adjSpecs.push(...MACRO_STARTER_CONSUMABLES); catNames.push(L('scenario.boost.cat_consumables_short')); }
    if (p.giveGifts) { adjSpecs.push(...MACRO_STARTER_GIFTS); catNames.push(L('scenario.boost.cat_gifts_short')); }
    if (adjSpecs.length > 0) {
      const sep = _getScenarioListSep();
      if (overQty !== null) {
        const chgCnt = adjSpecs.filter(([id]) => (Number(items[id]) || 0) !== overQty).length;
        if (chgCnt > 0) {
          effects.push(L('scenario.eff.boost_items_override', { n: chgCnt, cats: catNames.join(sep), qty: overQty }));
        }
      } else {
        const upCnt = adjSpecs.filter(([id, cap]) => (Number(items[id]) || 0) < cap).length;
        if (upCnt > 0) {
          effects.push(L('scenario.eff.boost_items_cap', { n: upCnt, cats: catNames.join(sep) }));
        }
      }
    }
  }
  return { diffs, effects, valid: true };
}

// 6) 修羅場／抓姦觸發（實驗）
function _planMacroCaughtDrama(p, pushDiff, diffs, effects) {
  const h = saveData.heroines?.[p.hKey];
  if (!h || !p.victim || !p.intruder || p.victim === p.intruder) {
    return { diffs, effects, valid: false };
  }
  const hName = getHeroineName(p.hKey, true);
  const vName = fmtMacroActor(p.victim);
  const iName = fmtMacroActor(p.intruder);
  const sVic = h.sides?.[p.victim] || {};

  if (p.nextRelation === 'quarrel' || p.nextRelation === 'wavering') {
    pushDiff(`${hName} × ${vName}｜${L('rel.relation')}`, fmtMacroRel(sVic.relation || 'stranger'), fmtMacroRel(p.nextRelation));
    if (p.nextRelation === 'wavering') {
      pushDiff(`${hName} × ${vName}｜${L('side.field.waver_to')}`, fmtMacroActor(sVic.waver_to), iName);
    }
  }
  if (p.setCheatOpen) {
    pushDiff(`${hName} × ${vName}｜${L('side.flag.cheat_open')}`, Boolean(sVic.cheat_open), true);
  }
  if (p.dropMood) {
    pushDiff(`${hName} ➔ ${vName}｜${L('scenario.lbl.mood')}`, Number(sVic.mood ?? 50), 15);
    pushDiff(`${hName} × ${vName}｜${L('side.field.jealous_days')}`, Number(sVic.jealous_days ?? 0), Math.max(Number(sVic.jealous_days ?? 0), 3));
    pushDiff(`${hName}｜${L('char.hero.lbl_spite')}`, Number(h.self?.spite_days ?? 0), Math.max(Number(h.self?.spite_days ?? 0), 3));
    effects.push(L('scenario.eff.drama_mood', { hero: hName, victim: vName }));
  }
  if (p.addIntel) {
    effects.push(L('scenario.eff.drama_intel', { victim: vName, intruder: iName, hero: hName }));
  }
  if (p.maxHostility && p.victim !== 'pc' && p.intruder !== 'pc' && saveData.men?.[p.victim] && saveData.men?.[p.intruder]) {
    const hVI = Number(saveData.men[p.victim].hostility?.[p.intruder] ?? 0);
    const hIV = Number(saveData.men[p.intruder].hostility?.[p.victim] ?? 0);
    pushDiff(`${vName} ➔ ${iName}｜${L('diff.sum.hostility')}`, hVI, 100);
    pushDiff(`${iName} ➔ ${vName}｜${L('diff.sum.hostility')}`, hIV, 100);
    effects.push(L('scenario.eff.drama_hos', { victim: vName, intruder: iName }));
  }
  return { diffs, effects, valid: true };
}

// 7) 指定女角純潔還原
function _planMacroPureReset(p, pushDiff, diffs, effects) {
  const h = saveData.heroines?.[p.hKey];
  if (!h) return { diffs, effects, valid: false };
  const hName = getHeroineName(p.hKey, true);

  effects.push(L('scenario.eff.pure_history', { hero: hName }));
  if (p.mode === 'full_factory') {
    effects.push(L('scenario.eff.pure_factory', { hero: hName }));
    if ((Number(h.self?.pregnancy?.days) || 0) > 0 || h.self?.pregnancy?.by) {
      pushDiff(`${hName}｜${L('char.hero.lbl_preg')}`, `${h.self.pregnancy.days || 0}d`, L('common.none'));
    }
    if (h.lodge_with) pushDiff(`${hName}｜${L('hero.field.lodge_with')}`, fmtMacroActor(h.lodge_with), L('common.none'));
    if (h.self?.body_lean) pushDiff(`${hName}｜${L('hero.field.body_lean')}`, fmtMacroActor(h.self.body_lean), L('common.none'));
    if (h.leaving && typeof h.leaving === 'object' && Object.keys(h.leaving).length > 0) {
      pushDiff(`${hName}｜${L('hero.field.leaving')}`, Object.keys(h.leaving).join(', '), L('common.none'));
    }
    if (Array.isArray(h.ask_off) && h.ask_off.length > 0) {
      pushDiff(`${hName}｜${L('hero.field.ask_off')}`, h.ask_off.join(', '), L('common.none'));
    }
    if (Array.isArray(h.self?.drugs) && h.self.drugs.length > 0) {
      const drugLabels = h.self.drugs.map(d => (typeof getDrugDisplayLabel === 'function' ? getDrugDisplayLabel(d) : d)).join('、');
      const drugsLblLoc = L('scenario.pure.lbl_drugs');
      const drugsLbl = (drugsLblLoc && drugsLblLoc !== 'scenario.pure.lbl_drugs') ? drugsLblLoc : '體內藥效';
      pushDiff(`${hName}｜${drugsLbl}`, drugLabels, L('common.none'));
    }
    const followMan = (h.man_follow && typeof h.man_follow === 'object') ? h.man_follow.man : (typeof h.man_follow === 'string' ? h.man_follow : '');
    if (followMan) {
      const followLblLoc = L('scenario.pure.lbl_man_follow');
      const followLbl = (followLblLoc && followLblLoc !== 'scenario.pure.lbl_man_follow') ? followLblLoc : '男角跟隨狀態';
      pushDiff(`${hName}｜${followLbl}`, fmtMacroActor(followMan), L('common.none'));
    }
    if (p.clearExpPast !== false && (Number(h.self?.exp_past) || 0) > 0) {
      pushDiff(`${hName}｜${L('pc.field.exp_past')}`, Number(h.self.exp_past) || 0, 0);
    }
    if (p.clearHypno !== false) {
      const nc = h.pack?.noncon || {};
      const sugCnt = Array.isArray(nc.suggestions) ? nc.suggestions.length : 0;
      const accCnt = Array.isArray(nc.hypno_accepts) ? nc.hypno_accepts.length : 0;
      const percCnt = (nc.perception && typeof nc.perception === 'object') ? Object.keys(nc.perception).length : 0;
      const hasHypnoState = Boolean(nc.hypno || (Number(nc.depth) || 0) > 0 || nc.hypno_used || sugCnt > 0 || accCnt > 0 || percCnt > 0);
      if (hasHypnoState) {
        const hypEffLoc = L('scenario.eff.pure_hypno', { hero: hName, depth: Math.round((Number(nc.depth) || 0) * 10) / 10, sugs: sugCnt });
        effects.push((hypEffLoc && hypEffLoc !== 'scenario.eff.pure_hypno')
          ? hypEffLoc
          : `同步清除 ${hName} 的催眠狀態、深度 (${Math.round((Number(nc.depth) || 0) * 10) / 10})、${sugCnt} 項暗示與認知改寫`);
      }
    }
    if (p.syncStartRelations && isScenarioStartPoint()) {
      const heroSr = saveData.flags?.start_relations?.[p.hKey];
      if (heroSr && typeof heroSr === 'object' && !Array.isArray(heroSr)) {
        Object.entries(heroSr).forEach(([aKey, curSr]) => {
          if (curSr && curSr !== 'stranger') {
            pushDiff(
              `${hName} × ${fmtMacroActor(aKey)}｜${L('scenario.lbl.start_relation')}`,
              fmtMacroRel(curSr),
              fmtMacroRel('stranger'),
              L('common.param_prefix', { param: `flags.start_relations.${p.hKey}.${aKey}` })
            );
          }
        });
      }
    }
  }
  return { diffs, effects, valid: true };
}

// 8) 入住與同居安排（含主角 room_pc／宅邸獨立房／女角×女角同居／房客 lodge_with／退房）
function _planMacroHousing(p, pushDiff, diffs, effects) {
  const h = saveData.heroines?.[p.hKey];
  if (!h) return { diffs, effects, valid: false };
  const hName = getHeroineName(p.hKey, true);
  const curOwn = saveData.own_rooms?.[p.hKey] || '';
  const curLodge = h.lodge_with || '';
  const mode = p.mode || 'pc_room';

  if (mode === 'pc_room') {
    pushDiff(`${hName}｜${L('map_ui.th_own_room')}`, fmtMacroRoom(curOwn), fmtMacroRoom('room_pc'));
    if (curLodge) pushDiff(`${hName}｜${L('hero.field.lodge_with')}`, fmtMacroActor(curLodge), L('common.none'));
    if (p.moveNow) pushDiff(`${hName}｜${L('ov.status.th_room')}`, fmtMacroRoom(h.room), fmtMacroRoom('room_pc'));
    if (p.syncRelation) {
      const s = h.sides?.pc || {};
      const pcName = fmtMacroActor('pc');
      if ((s.relation || 'stranger') !== 'lover') {
        pushDiff(`${hName} × ${pcName}｜${L('rel.relation')}`, fmtMacroRel(s.relation || 'stranger'), fmtMacroRel('lover'));
      }
      if (Number(s.affection ?? 0) < 80) {
        pushDiff(`${hName} ➔ ${pcName}｜${L('scenario.lbl.aff')}`, Number(s.affection ?? 0), 80);
      }
    }
    return { diffs, effects, valid: true };
  }

  const getRoomManNames = (rId) => getActiveManKeys()
    .filter(mk => saveData.men?.[mk]?.own_room === rId)
    .map(mk => fmtMacroActor(mk));

  if (mode === 'mansion') {
    const targetRoom = p.targetRoom || 'room_1';
    pushDiff(`${hName}｜${L('map_ui.th_own_room')}`, fmtMacroRoom(curOwn), fmtMacroRoom(targetRoom));
    if (curLodge) pushDiff(`${hName}｜${L('hero.field.lodge_with')}`, fmtMacroActor(curLodge), L('common.none'));
    if (p.moveNow) pushDiff(`${hName}｜${L('ov.status.th_room')}`, fmtMacroRoom(h.room), fmtMacroRoom(targetRoom));
    const sharedMen = getRoomManNames(targetRoom);
    if (sharedMen.length > 0) {
      const sep = _getScenarioListSep();
      const shLoc = L('scenario.eff.housing_shared_man', { hero: hName, room: fmtMacroRoom(targetRoom), men: sharedMen.join(sep) });
      effects.push((shLoc && shLoc !== 'scenario.eff.housing_shared_man')
        ? shLoc
        : `💡 ${fmtMacroRoom(targetRoom)} 目前有房客【${sharedMen.join(sep)}】入住，套用後 ${hName} 將與其自然同房（共享 own_rooms）`);
    }
    return { diffs, effects, valid: true };
  }

  if (mode === 'hero_cohab') {
    const pKey = p.partnerHeroine;
    const ph = saveData.heroines?.[pKey];
    if (!ph || pKey === p.hKey) return { diffs, effects, valid: false };
    const phName = getHeroineName(pKey, true);
    const partnerOwn = saveData.own_rooms?.[pKey] || '';
    const sharedRoom = partnerOwn || p.targetRoom || 'room_1';

    pushDiff(`${hName}｜${L('map_ui.th_own_room')}`, fmtMacroRoom(curOwn), fmtMacroRoom(sharedRoom));
    if (curLodge) pushDiff(`${hName}｜${L('hero.field.lodge_with')}`, fmtMacroActor(curLodge), L('common.none'));
    if (!partnerOwn) {
      pushDiff(`${phName}｜${L('map_ui.th_own_room')}`, L('common.none'), fmtMacroRoom(sharedRoom));
    }
    if (ph.lodge_with) {
      pushDiff(`${phName}｜${L('hero.field.lodge_with')}`, fmtMacroActor(ph.lodge_with), L('common.none'));
    }
    if (p.moveNow) {
      pushDiff(`${hName}｜${L('ov.status.th_room')}`, fmtMacroRoom(h.room), fmtMacroRoom(sharedRoom));
      if (!partnerOwn) pushDiff(`${phName}｜${L('ov.status.th_room')}`, fmtMacroRoom(ph.room), fmtMacroRoom(sharedRoom));
    }
    if (p.boostIntimacy) {
      const curInt = Number(saveData.intimacy?.[p.hKey]?.[pKey] ?? 50);
      if (curInt < 80) {
        pushDiff(`${hName} × ${phName}｜${L('scenario.housing.intimacy_lbl')}`, curInt, 80);
      }
    }
    effects.push(L('scenario.eff.housing_hero_cohab', { h1: hName, h2: phName, room: fmtMacroRoom(sharedRoom) }));
    if (sharedRoom === 'room_pc') {
      const pcWarnLoc = L('scenario.eff.housing_cohab_pc_room_warn', { h1: hName, h2: phName });
      effects.push((pcWarnLoc && pcWarnLoc !== 'scenario.eff.housing_cohab_pc_room_warn')
        ? pcWarnLoc
        : `⚠️ 提醒：${phName} 目前住在「自己房間 (room_pc)」，套用後 ${hName} 將一併搬入主角房間（三人同居於主角房）`);
    } else {
      const sharedMen = getRoomManNames(sharedRoom);
      if (sharedMen.length > 0) {
        const sep = _getScenarioListSep();
        const shLoc = L('scenario.eff.housing_shared_man', { hero: `${hName}、${phName}`, room: fmtMacroRoom(sharedRoom), men: sharedMen.join(sep) });
        effects.push((shLoc && shLoc !== 'scenario.eff.housing_shared_man')
          ? shLoc
          : `💡 ${fmtMacroRoom(sharedRoom)} 目前有房客【${sharedMen.join(sep)}】入住，套用後將自然同房（共享 own_rooms）`);
      }
    }
    return { diffs, effects, valid: true };
  }

  if (mode === 'man_lodge') {
    const mKey = p.partnerMan;
    const man = saveData.men?.[mKey];
    if (!man || man.gone) return { diffs, effects, valid: false };
    const mName = fmtMacroActor(mKey);

    pushDiff(`${hName}｜${L('hero.field.lodge_with')}`, fmtMacroActor(curLodge), mName);
    if (p.clearOwnRoom && curOwn) {
      pushDiff(`${hName}｜${L('map_ui.th_own_room')}`, fmtMacroRoom(curOwn), L('common.none'));
    }
    if (p.moveNow && man.own_room) {
      pushDiff(`${hName}｜${L('ov.status.th_room')}`, fmtMacroRoom(h.room), fmtMacroRoom(man.own_room));
    }
    if (p.syncRelation) {
      const s = h.sides?.[mKey] || {};
      if ((s.relation || 'stranger') !== 'lover') {
        pushDiff(`${hName} × ${mName}｜${L('rel.relation')}`, fmtMacroRel(s.relation || 'stranger'), fmtMacroRel('lover'));
      }
      if (Number(s.affection ?? 0) < 80) {
        pushDiff(`${hName} ➔ ${mName}｜${L('scenario.lbl.aff')}`, Number(s.affection ?? 0), 80);
      }
    }
    return { diffs, effects, valid: true };
  }

  if (mode === 'checkout') {
    if (curOwn) pushDiff(`${hName}｜${L('map_ui.th_own_room')}`, fmtMacroRoom(curOwn), L('common.none'));
    if (curLodge) pushDiff(`${hName}｜${L('hero.field.lodge_with')}`, fmtMacroActor(curLodge), L('common.none'));
    if ((Number(h.resident_since) || -1) >= 0) {
      pushDiff(`${hName}｜${L('hero.field.resident_since')}`, Number(h.resident_since), -1);
    }
    const homeRoom = MACRO_HERO_HOME_ROOMS[p.hKey];
    if (p.moveNow && homeRoom) {
      pushDiff(`${hName}｜${L('ov.status.th_room')}`, fmtMacroRoom(h.room), fmtMacroRoom(homeRoom));
    }
    return { diffs, effects, valid: true };
  }

  return { diffs, effects, valid: false };
}

// 9) 全宅邸和平重置
function _planMacroPeaceReset(p, pushDiff, diffs, effects) {
  const anyOn = p.menHostility || p.heroNegative || p.debts || p.residuals || p.clearHypnoControls;
  if (!anyOn) return { diffs, effects, valid: false };
  if (p.menHostility) effects.push(L('scenario.eff.peace_men'));
  if (p.heroNegative) effects.push(L('scenario.eff.peace_hero'));
  if (p.debts) effects.push(L('scenario.eff.peace_debts'));
  if (p.residuals) effects.push(L('scenario.eff.peace_residuals'));
  if (p.clearHypnoControls) {
    const hypLoc = L('scenario.eff.peace_hypno');
    effects.push((hypLoc && hypLoc !== 'scenario.eff.peace_hypno')
      ? hypLoc
      : '解除全體女角與房客的催眠中狀態、暗示、認知覆寫與威脅把柄控管（保留裝置階段與累計深度）');
  }
  return { diffs, effects, valid: true };
}

// 10) 請離・外出與回歸房客（正式請出幻想鄉 ⇄ 實驗：外出出差保留關係 ⇄ 實驗：請回已離開房客）
function _planMacroDepartMan(p, pushDiff, diffs, effects) {
  const mode = (p?.mode === 'away' || p?.mode === 'return') ? p.mode : 'depart';
  const sep = _getScenarioListSep();
  const goneLblLoc = L('scenario.depart.lbl_gone');
  const goneLbl = (goneLblLoc && goneLblLoc !== 'scenario.depart.lbl_gone') ? goneLblLoc : '已離開 (gone)';
  const targetLblLoc = L('man.field.target');
  const targetLbl = (targetLblLoc && targetLblLoc !== 'man.field.target') ? targetLblLoc : '攻略目標';

  if (mode === 'away') {
    if (!p?.mKey) return { diffs, effects, valid: false };
    const clearOwnRoom = p.clearOwnRoom !== false;
    const impact = (typeof inspectManTemporaryAwayImpact === 'function')
      ? inspectManTemporaryAwayImpact(p.mKey, { clearOwnRoom, root: saveData })
      : { ok: false };
    if (!impact.ok) return { diffs, effects, valid: false };

    const mName = impact.name;
    pushDiff(`${mName}｜${goneLbl}`, false, true);
    if (impact.prevCurrentRoom) {
      pushDiff(`${mName}｜${L('ov.status.th_room')}`, fmtMacroRoom(impact.prevCurrentRoom), L('common.none'));
    }
    if (clearOwnRoom && impact.prevRoom) {
      pushDiff(`${mName}｜${L('map_ui.th_own_room')}`, fmtMacroRoom(impact.prevRoom), L('common.none'));
    }
    if (impact.prevTarget) {
      pushDiff(`${mName}｜${targetLbl}`, fmtMacroActor(impact.prevTarget), L('common.none'));
    }
    if (clearOwnRoom && impact.lodgeHeroines.length > 0) {
      impact.lodgeHeroines.forEach(hKey => {
        pushDiff(`${getHeroineName(hKey, true)}｜${L('hero.field.lodge_with')}`, mName, L('common.none'));
      });
    }
    if (impact.wasCompanion) {
      pushDiff(`${L('common.pc_default')}｜${L('pc.field.companion')}`, mName, L('common.none'));
    }

    effects.push(L('scenario.eff.away_keep_relations', { lovers: impact.preservedLoverCount }));
    if (!clearOwnRoom && impact.prevRoom) {
      effects.push(L('scenario.eff.away_keep_room', { room: fmtMacroRoom(impact.prevRoom) }));
    }
    if (impact.inOngoingSex || impact.inDateNow) {
      const stParts = [];
      if (impact.inOngoingSex) stParts.push('ongoing_sex');
      if (impact.inDateNow) stParts.push('date_now');
      effects.push(L('scenario.depart.away_live_warn', { states: stParts.join(' / ') }));
    }
    return { diffs, effects, valid: true };
  }

  if (mode === 'return') {
    if (!p?.mKey) return { diffs, effects, valid: false };
    const allowOverCap = Boolean(p.allowOverCap);
    const allowHomeless = Boolean(p.allowHomeless);
    const roomId = p.returnRoomId === '' ? '' : (p.returnRoomId || 'auto');
    const spawnRoom = p.returnSpawnRoom === 'own_room' ? 'own_room' : 'nagaya_living';
    const impact = (typeof inspectManReturnImpact === 'function')
      ? inspectManReturnImpact(p.mKey, { roomId, spawnRoom, allowOverCap, allowHomeless, root: saveData })
      : { ok: false };
    if (!impact.ok) {
      if (impact.reason === 'max_men') {
        effects.push(L('scenario.depart.return_err_max_men', { cur: impact.activeMenCount, max: impact.maxMen }));
      } else if (impact.reason === 'no_room' || impact.reason === 'homeless_disabled') {
        effects.push(L('scenario.depart.return_err_no_room'));
      } else if (impact.reason === 'room_occupied' && impact.occupant) {
        effects.push(L('scenario.depart.return_err_room_occ', { occ: impact.occupant.name }));
      }
      return { diffs, effects, valid: false };
    }

    const mName = impact.name;
    const prevOwn = saveData?.men?.[p.mKey]?.own_room || '';
    const prevCur = saveData?.men?.[p.mKey]?.room || '';
    pushDiff(`${mName}｜${goneLbl}`, true, false);
    if (prevOwn !== impact.resolvedOwnRoom) {
      pushDiff(`${mName}｜${L('map_ui.th_own_room')}`, prevOwn ? fmtMacroRoom(prevOwn) : L('common.none'), impact.resolvedOwnRoom ? fmtMacroRoom(impact.resolvedOwnRoom) : L('common.none'));
    }
    if (prevCur !== impact.resolvedSpawnRoom) {
      pushDiff(`${mName}｜${L('ov.status.th_room')}`, prevCur ? fmtMacroRoom(prevCur) : L('common.none'), fmtMacroRoom(impact.resolvedSpawnRoom));
    }

    if (impact.missingHostilityWith.length > 0) {
      effects.push(L('scenario.eff.return_restore_hos', {
        names: impact.missingHostilityWith.map(k => fmtMacroActor(k)).join(sep)
      }));
    }
    if (impact.missingHeroSides.length > 0) {
      effects.push(L('scenario.eff.return_restore_sides', { n: impact.missingHeroSides.length }));
    }
    if (impact.exFadedCount > 0) {
      effects.push(L('scenario.eff.return_ex_notice', { n: impact.exFadedCount }));
    }
    if (impact.isHomeless) {
      effects.push(L('scenario.eff.return_homeless_warn'));
    }
    if (impact.isOverCap) {
      effects.push(L('scenario.eff.return_over_cap_warn', { next: impact.nextActiveCount }));
    }
    return { diffs, effects, valid: true };
  }

  if (!p?.mKey) return { diffs, effects, valid: false };
  const impact = (typeof inspectManDepartureImpact === 'function')
    ? inspectManDepartureImpact(p.mKey, saveData)
    : { ok: false };
  if (!impact.ok) return { diffs, effects, valid: false };

  const mName = impact.name;
  pushDiff(`${mName}｜${goneLbl}`, false, true);

  if (impact.prevRoom) {
    pushDiff(`${mName}｜${L('map_ui.th_own_room')}`, fmtMacroRoom(impact.prevRoom), L('common.none'));
  }
  if (impact.prevCurrentRoom) {
    pushDiff(`${mName}｜${L('ov.status.th_room')}`, fmtMacroRoom(impact.prevCurrentRoom), L('common.none'));
  }
  if (impact.prevTarget) {
    pushDiff(`${mName}｜${targetLbl}`, fmtMacroActor(impact.prevTarget), L('common.none'));
  }

  if (impact.loverHeroines.length > 0) {
    const fadedLoc = L('side.ex_reason.faded');
    const fadedLbl = (fadedLoc && fadedLoc !== 'side.ex_reason.faded') ? fadedLoc : '不了了之';
    const pubLblLoc = L('side.flag.is_public');
    const pubLbl = (pubLblLoc && pubLblLoc !== 'side.flag.is_public') ? pubLblLoc : '公開';
    impact.loverHeroines.forEach(({ hKey, relation, prevIsPublic }) => {
      const hName = getHeroineName(hKey, true);
      pushDiff(`${hName} × ${mName}｜${L('rel.relation')}`, fmtMacroRel(relation || 'lover'), `${fmtMacroRel('ex')} (${fadedLbl})`);
      if (prevIsPublic) {
        pushDiff(`${hName} × ${mName}｜${pubLbl}`, true, false);
      }
    });
    const loverNames = impact.loverHeroines.map(x => {
      const hName = getHeroineName(x.hKey, true);
      return (x.relation && x.relation !== 'lover') ? `${hName}(${fmtMacroRel(x.relation)})` : hName;
    }).join(sep);
    const effLovLoc = L('scenario.eff.depart_lovers', { man: mName, names: loverNames, n: impact.loverHeroines.length });
    effects.push((effLovLoc && effLovLoc !== 'scenario.eff.depart_lovers')
      ? effLovLoc
      : `💔 交往中女角【${loverNames}】（${impact.loverHeroines.length} 位）轉為前任（ex_reason: faded、關閉公開標記、清空 keep_man 並寫入 rel_sex_base）`);

    const reclaimTargets = impact.loverHeroines.filter(x => Boolean(x.otherLoverKey));
    if (reclaimTargets.length > 0) {
      const recList = reclaimTargets
        .map(x => `${getHeroineName(x.hKey, true)} ➔ ${fmtMacroActor(x.otherLoverKey)}`)
        .join(sep);
      const effRecLoc = L('scenario.eff.depart_reclaim', { man: mName, list: recList });
      effects.push((effRecLoc && effRecLoc !== 'scenario.eff.depart_reclaim')
        ? effRecLoc
        : `🔥 因女角同時另有在場戀人（${recList}），同步寫入 stolen_by / stolen_day、${mName} 之 reclaim = 5 與情敵敵對 +3`);
    }
  }

  if (Array.isArray(impact.clearedKeepManRefs) && impact.clearedKeepManRefs.length > 0) {
    const keepList = impact.clearedKeepManRefs
      .map(x => `${getHeroineName(x.hKey, true)} × ${fmtMacroActor(x.otherKey)}`)
      .join(sep);
    const effKeepLoc = L('scenario.eff.depart_clear_keep_man', { man: mName, list: keepList });
    effects.push((effKeepLoc && effKeepLoc !== 'scenario.eff.depart_clear_keep_man')
      ? effKeepLoc
      : `🧹 同步清空他方關係中指向 ${mName} 的 keep_man 引用（${keepList}）`);
  }

  if (impact.clearedHostilityFrom.length > 0) {
    const otherNames = impact.clearedHostilityFrom.map(k => fmtMacroActor(k)).join(sep);
    const effHosLoc = L('scenario.eff.depart_hostility', { man: mName, names: otherNames, n: impact.clearedHostilityFrom.length });
    effects.push((effHosLoc && effHosLoc !== 'scenario.eff.depart_hostility')
      ? effHosLoc
      : `🧹 自其他男角（${otherNames}）的敵對表移除 ${mName}`);
  }

  if (impact.lodgeHeroines.length > 0) {
    impact.lodgeHeroines.forEach(hKey => {
      pushDiff(`${getHeroineName(hKey, true)}｜${L('hero.field.lodge_with')}`, mName, L('common.none'));
    });
  }

  if (impact.keptOwnRoomHeroines.length > 0) {
    const keptNames = impact.keptOwnRoomHeroines.map(x => getHeroineName(x.hKey, true)).join(sep);
    const effKeptLoc = L('scenario.eff.depart_kept_rooms', { names: keptNames, room: fmtMacroRoom(impact.prevRoom) });
    effects.push((effKeptLoc && effKeptLoc !== 'scenario.eff.depart_kept_rooms')
      ? effKeptLoc
      : `🏠 自然同房女角【${keptNames}】維持保留原房間（${fmtMacroRoom(impact.prevRoom)}）不隨之遷出`);
  }

  if (impact.wasCompanion) {
    const compLoc = L('scenario.eff.depart_companion', { man: mName });
    effects.push((compLoc && compLoc !== 'scenario.eff.depart_companion')
      ? compLoc
      : `同步解除主角與 ${mName} 的同行狀態`);
  }

  return { diffs, effects, valid: true };
}

// 11) 特殊日期事件排程
function _planMacroDailyEvent(p, pushDiff, diffs, effects) {
  const curDay = Number(saveData.day) || 1;
  const sep = _getScenarioListSep();
  const evId = String(p.eventId || '').trim();
  if (!evId) return { diffs, effects, valid: false };
  const mode = p.targetMode === 'today' ? 'today' : 'next';
  const dayOff = Math.max(1, Math.floor(Number(p.targetDayOffset) || 1));
  const targetDay = mode === 'today' ? curDay : (curDay + dayOff);
  const evDef = (typeof getDailyEventDef === 'function')
    ? getDailyEventDef(evId)
    : { id: evId, icon: '📅', label: evId, desc: '' };
  const useGuests = evId === 'banquet' && Boolean(p.setBanquetGuests);
  const guests = (useGuests && Array.isArray(p.banquetGuests))
    ? p.banquetGuests.filter(k => Boolean(saveData.heroines?.[k]))
    : [];

  // 行程衝突與硬阻擋偵測（Save v52 單槽限制與運行中當日事件鎖定）
  const conflicts = (typeof detectDailyEventConflicts === 'function')
    ? detectDailyEventConflicts(saveData, { mode, eventId: evId, targetDay, banquetGuestIds: guests })
    : {
      targetDay,
      blockedReason: '',
      existingEventWarning: null,
      dateConflicts: [],
      liveConflicts: [],
      guestWarnings: [],
      hasAnyConflict: false
    };

  if (conflicts.blockedReason === 'today_event_active') {
    const activeId = String(saveData.flags?.today_event?.id || '').trim();
    const activeDef = (typeof getDailyEventDef === 'function') ? getDailyEventDef(activeId) : { label: activeId };
    const activeName = activeDef.label || activeId;
    const blkLoc = L('scenario.eff.event_blocked_today', { name: activeName });
    effects.push((blkLoc && blkLoc !== 'scenario.eff.event_blocked_today')
      ? blkLoc
      : `⛔ 今日已有進行中事件【${activeName}】，為免影響運行中狀態不可覆蓋；請改選「預約未來日」。`);
    return { diffs, effects, conflicts, valid: false };
  }
  if (conflicts.blockedReason === 'duplicate_same_event') {
    const dupLoc = L('scenario.eff.event_blocked_dup', { day: targetDay, name: evDef.label });
    effects.push((dupLoc && dupLoc !== 'scenario.eff.event_blocked_dup')
      ? dupLoc
      : `ℹ️ 目標日 Day ${targetDay} 已排程相同事件【${evDef.label}】，無須重複建立。`);
    return { diffs, effects, conflicts, valid: false };
  }

  const curTodayId = String(saveData.flags?.today_event?.id || '').trim();
  const curNextObj = saveData.flags?.next_event || null;

  const todayEvLoc = L('modal.events.sec_today');
  const todayEvLbl = (todayEvLoc && todayEvLoc !== 'modal.events.sec_today') ? todayEvLoc : '☀️ 當日進行中事件';
  const nextEvLoc = L('modal.events.sec_next');
  const nextEvLbl = (nextEvLoc && nextEvLoc !== 'modal.events.sec_next') ? nextEvLoc : '📅 已排程之未來事件';
  const guestsLoc = L('modal.events.banquet_guests_lbl');
  const guestsLbl = (guestsLoc && guestsLoc !== 'modal.events.banquet_guests_lbl') ? guestsLoc : '宴會賓客';

  if (mode === 'today') {
    const curStr = curTodayId
      ? ((typeof getDailyEventDef === 'function') ? getDailyEventDef(curTodayId).label : curTodayId)
      : L('common.none');
    pushDiff(todayEvLbl, curStr, `${evDef.icon} ${evDef.label}`, L('common.param_prefix', { param: 'flags.today_event' }));
    if (curNextObj?.id && Number(curNextObj.day) <= curDay) {
      const oldNDef = (typeof getDailyEventDef === 'function') ? getDailyEventDef(curNextObj.id) : { label: curNextObj.id };
      pushDiff(nextEvLbl, `Day ${curNextObj.day} ${oldNDef.label}`, L('common.none'), L('common.param_prefix', { param: 'flags.next_event' }));
    }
  } else {
    const oldNLabel = curNextObj?.id
      ? ((typeof getDailyEventDef === 'function') ? getDailyEventDef(curNextObj.id).label : curNextObj.id)
      : '';
    const curStr = curNextObj?.id ? `Day ${curNextObj.day ?? '?'} ${oldNLabel}` : L('common.none');
    pushDiff(nextEvLbl, curStr, `Day ${targetDay} ${evDef.icon} ${evDef.label}`, L('common.param_prefix', { param: 'flags.next_event' }));
  }

  if (useGuests && guests.length > 0) {
    const prevIds = Array.isArray(saveData.flags?.banquet_guests?.ids) ? saveData.flags.banquet_guests.ids : [];
    const prevDay = saveData.flags?.banquet_guests?.day;
    const prevStr = prevIds.length
      ? `${prevDay ? `Day ${prevDay}: ` : ''}${prevIds.map(k => getHeroineName(k, true)).join(sep)}`
      : L('common.none');
    const nextStr = `Day ${targetDay}: ${guests.map(k => getHeroineName(k, true)).join(sep)}`;
    pushDiff(`🍶 ${guestsLbl}`, prevStr, nextStr, L('common.param_prefix', { param: 'flags.banquet_guests' }));
  }

  if (evDef.desc) {
    effects.push(`${evDef.icon} ${evDef.label}：${evDef.desc}`);
  }

  if (conflicts.existingEventWarning) {
    const w = conflicts.existingEventWarning;
    const oldDef = (typeof getDailyEventDef === 'function') ? getDailyEventDef(w.existingId) : { label: w.existingId };
    const owLoc = L('scenario.eff.event_overwrite_next', { day: w.day, name: oldDef.label });
    effects.push((owLoc && owLoc !== 'scenario.eff.event_overwrite_next')
      ? owLoc
      : `⚠️ 單槽覆蓋提醒：Save v52 僅有單一 next_event 槽位（無法同日並存多個事件），將覆蓋原排程【Day ${w.day} ${oldDef.label}】。`);
  }

  if (mode === 'next' && dayOff >= 2) {
    const mdLoc = L('scenario.eff.event_multi_day_note', { offset: dayOff });
    effects.push((mdLoc && mdLoc !== 'scenario.eff.event_multi_day_note')
      ? mdLoc
      : `💡 實檔常見皆為前一日預告 (+1 天)，設為多日後 (+${dayOff} 天) 請以實機表現為準。`);
  }

  if (mode === 'next' && useGuests && guests.length > 0) {
    const gnLoc = L('scenario.eff.event_guests_note');
    effects.push((gnLoc && gnLoc !== 'scenario.eff.event_guests_note')
      ? gnLoc
      : '💡 提前自訂之宴會賓客在未來日觸發時，仍可能由遊戲引擎依當日狀態重抽。');
  }

  if (mode === 'today' && evId === 'heat' && Boolean(p.applyHeatDawnLust)) {
    const heroCnt = getMacroHeroKeys().length;
    const manCnt = (typeof getActiveManKeys === 'function') ? getActiveManKeys().length : 0;
    const hlLoc = L('scenario.eff.event_heat_lust', { heroes: heroCnt, men: manCnt });
    effects.push((hlLoc && hlLoc !== 'scenario.eff.event_heat_lust')
      ? hlLoc
      : `🔥 同步補套用燥熱之日清晨效果：全體 ${heroCnt} 位女角與 ${manCnt} 位在場房客性慾 +20（上限 100）。`);
  }

  const removableDates = conflicts.dateConflicts.filter(dc => evId !== 'banquet' || dc.severity === 'high');
  if (conflicts.dateConflicts.length > 0) {
    const formatDateList = (arr) => arr.map(dc => {
      const slotTxt = L(`slot.${dc.slot}`);
      const hTxt = getHeroineName(dc.withKey, true);
      const hcLoc = L('scenario.eff.event_high_conflict');
      const hcTag = (hcLoc && hcLoc !== 'scenario.eff.event_high_conflict') ? hcLoc : '·高衝突';
      return `${dc.ownerName}×${hTxt}(Day ${dc.day} ${slotTxt}${dc.severity === 'high' ? hcTag : ''})`;
    }).join(sep);

    if (p.clearConflictDates && removableDates.length > 0) {
      const remListStr = formatDateList(removableDates);
      const rmLoc = L('scenario.eff.event_dates_remove', { n: removableDates.length, list: remListStr });
      effects.push((rmLoc && rmLoc !== 'scenario.eff.event_dates_remove')
        ? rmLoc
        : `🧹 將自動移除 ${removableDates.length} 筆目標日衝突約會（可單步復原）：${remListStr}`);
      const keptDates = conflicts.dateConflicts.filter(dc => !removableDates.includes(dc));
      if (keptDates.length > 0) {
        const keptListStr = formatDateList(keptDates);
        const kpLoc = L('scenario.eff.event_dates_warn', { day: targetDay, n: keptDates.length, list: keptListStr });
        effects.push((kpLoc && kpLoc !== 'scenario.eff.event_dates_warn')
          ? kpLoc
          : `⚠️ 目標日 Day ${targetDay} 存在 ${keptDates.length} 筆約會計畫（維持保留）：${keptListStr}`);
      }
    } else {
      const listStr = formatDateList(conflicts.dateConflicts);
      const dwLoc = L('scenario.eff.event_dates_warn', { day: targetDay, n: conflicts.dateConflicts.length, list: listStr });
      effects.push((dwLoc && dwLoc !== 'scenario.eff.event_dates_warn')
        ? dwLoc
        : `⚠️ 目標日 Day ${targetDay} 存在 ${conflicts.dateConflicts.length} 筆約會計畫（維持保留）：${listStr}`);
    }
  }

  if (conflicts.liveConflicts.length > 0) {
    const sexLoc = L('scenario.eff.event_live_sex');
    const dateLoc = L('scenario.eff.event_live_date');
    const liveSexTxt = (sexLoc && sexLoc !== 'scenario.eff.event_live_sex') ? sexLoc : '親密中';
    const liveDateTxt = (dateLoc && dateLoc !== 'scenario.eff.event_live_date') ? dateLoc : '約會中';
    const liveStr = conflicts.liveConflicts.map(lc => `${fmtMacroActor(lc.actorKey)}×${fmtMacroActor(lc.heroKey)}(${lc.kind === 'ongoing_sex' ? liveSexTxt : liveDateTxt})`).join(sep);
    const lwLoc = L('scenario.eff.event_live_warn', { list: liveStr });
    effects.push((lwLoc && lwLoc !== 'scenario.eff.event_live_warn')
      ? lwLoc
      : `⚠️ 今日現場仍有進行中互動：${liveStr}（不會強制中斷，請留意事件順序）`);
  }

  if (conflicts.guestWarnings.length > 0) {
    const _rLoc = (k, fb) => { const v = L(k); return (v && v !== k) ? v : fb; };
    const reasonMap = {
      asleep:     _rLoc('scenario.eff.event_reason_asleep', '熟睡中'),
      dead_drunk: _rLoc('scenario.eff.event_reason_dead_drunk', '醉倒中'),
      near_birth: _rLoc('scenario.eff.event_reason_near_birth', '臨近預產期'),
      leaving:    _rLoc('scenario.eff.event_reason_leaving', '準備離開')
    };
    const gwStr = conflicts.guestWarnings.map(g => `${getHeroineName(g.hKey, true)}(${g.reasons.map(r => reasonMap[r] || r).join('/')})`).join(sep);
    const gwLoc = L('scenario.eff.event_guest_warn', { list: gwStr });
    effects.push((gwLoc && gwLoc !== 'scenario.eff.event_guest_warn')
      ? gwLoc
      : `⚠️ 宴會賓客狀態提醒：${gwStr}`);
  }

  return { diffs, effects, conflicts, valid: true };
}

const MACRO_PREVIEW_PLANNERS = {
  lover: _planMacroLover,
  pregnancy: _planMacroPregnancy,
  ntr_fall: _planMacroNtrFall,
  harem: _planMacroHarem,
  starter_boost: _planMacroStarterBoost,
  caught_drama: _planMacroCaughtDrama,
  pure_reset: _planMacroPureReset,
  housing: _planMacroHousing,
  peace_reset: _planMacroPeaceReset,
  depart_man: _planMacroDepartMan,
  daily_event: _planMacroDailyEvent
};

// 計算預覽差異清單（純唯讀模擬，不複製整個存檔）
function buildMacroPreviewPlan(macroId, p) {
  const diffs = [];
  const effects = [];

  const pushDiff = (label, curVal, nextVal, tip = '') => {
    if (String(curVal) !== String(nextVal)) {
      diffs.push({ label, cur: fmtMacroVal(curVal), next: fmtMacroVal(nextVal), tip: tip || '' });
    }
  };

  if (!saveData) return { diffs, effects, valid: false };
  const planner = MACRO_PREVIEW_PLANNERS[macroId];
  return planner ? planner(p, pushDiff, diffs, effects) : { diffs, effects, valid: false };
}

// --- 各情境實際執行器（純邏輯，與 MACRO_PREVIEW_PLANNERS 對稱；嚴格零 DOM／零全域視窗依賴） ---

function _applyMacroLover(p, curDay) {
  const h = saveData.heroines[p.hKey];
  const initH = (typeof initialSaveData !== 'undefined') ? initialSaveData?.heroines?.[p.hKey] : undefined;
  const s = ensureMacroSide(h, p.actor, p.hKey);
  const prevPublic = Boolean(s.is_public);
  setMacroLoverRelation(s, p.actor, curDay);
  s.affection = Number(p.affection);
  if (!p.keepMood) {
    s.mood = Number(p.mood);
  }
  s.is_public = Boolean(p.isPublic);
  if (s.is_public || prevPublic !== s.is_public) {
    syncPublicLoverKnowledge(p.hKey, p.actor, s.is_public);
  }

  if (p.syncStartRelations && _canSyncStartRelation(p.hKey, p.actor)) {
    saveData.flags.start_relations[p.hKey][p.actor] = 'lover';
  }

  if (p.clearNegative) {
    _clearSideSparseNegatives(s, initH?.sides?.[p.actor], true);
    if (h.self) {
      _resetSparseField(h.self, 'spite_days', 0, initH?.self);
      _resetSparseField(h.self, 'heartbroken_days', 0, initH?.self);
    }
    if (h.leaving && typeof h.leaving === 'object') {
      _resetSparseField(h, 'leaving', {}, initH);
    }
    if (h.leave_grace_until !== undefined) h.leave_grace_until = -1;
  }

  if (p.syncHousing) {
    if (p.actor !== 'pc') {
      h.lodge_with = p.actor;
      if (typeof checkoutHeroineRoom === 'function') {
        checkoutHeroineRoom(p.hKey, { clearLodgeWith: false, moveToHome: false });
      } else {
        if (saveData.own_rooms?.[p.hKey]) delete saveData.own_rooms[p.hKey];
        if (typeof reconcileFullHouseTitle === 'function') reconcileFullHouseTitle(saveData, initialSaveData);
      }
      const mRoom = saveData.men?.[p.actor]?.own_room;
      if (mRoom) h.room = mRoom;
    } else if (p.pcRoom) {
      if (typeof assignHeroineRoom === 'function') {
        assignHeroineRoom(p.hKey, p.pcRoom, { reason: 'invited', clearLodgeWith: true, moveCurrentRoom: true });
      } else {
        if (!saveData.own_rooms) saveData.own_rooms = {};
        saveData.own_rooms[p.hKey] = p.pcRoom;
        h.room = p.pcRoom;
        h.lodge_with = '';
        if (h.resident_since === undefined || h.resident_since < 0) {
          h.resident_since = curDay;
          h.resident_reason = 'invited';
        }
        if (typeof reconcileFullHouseTitle === 'function') reconcileFullHouseTitle(saveData, initialSaveData);
      }
    }
  }

  const curSlotIdx = getMacroCurSlotIdx();
  const actRoom = h.room || 'living';
  if (!hasHeroineFirstKiss(h) && Boolean(p.addFirstKiss)) {
    applyMacroLoverFirstKiss(h, p.hKey, p.actor, { day: curDay, slot: curSlotIdx, room: actRoom });
  }
  if (!hasHeroineFirstSex(h) && Boolean(p.addFirstSex)) {
    applyMacroLoverFirstSex(h, p.hKey, p.actor, {
      day: curDay,
      slot: curSlotIdx,
      room: actRoom,
      intensity: p.firstSexIntensity === 'passionate' ? 'passionate' : 'gentle'
    });
  }
}

function _applyMacroPregnancy(p, curDay) {
  const h = saveData.heroines[p.hKey];
  const existingPreg = h?.self?.pregnancy || {};
  if (((Number(existingPreg.days) || 0) > 0 || existingPreg.by) && !p.allowOverwrite) {
    return { ok: false, error: 'already_pregnant' };
  }
  if (!h.self) h.self = {};
  if (!h.self.pregnancy) h.self.pregnancy = {};
  const { awareDay, maxDays } = getMacroHeroinePregBounds(h);
  const { days, cDay } = resolveMacroPregDayPair(p, curDay, maxDays);
  const nextKnown = days >= awareDay;
  const isUnknownBelieves = !p.believesActor || p.believesActor === 'unknown';
  const notifyState = p.notifyState === 'told' ? 'told' : 'reveal';
  const nextReveal = nextKnown && !isUnknownBelieves && notifyState === 'reveal';
  const nextTold = nextKnown && !isUnknownBelieves && notifyState === 'told';
  const knownDay = Math.max(1, Math.min(curDay, cDay + awareDay));
  const isOvulMode = p.conceiveMode === 'ovul';
  const isMismatchOrUnknown = Boolean(p.byActor && p.byActor !== p.believesActor);
  const unawareMethod = p.unawareMethod === 'drunk' ? 'drunk' : 'sleep';
  const believedDayType = isOvulMode ? 'normal' : 'danger';

  h.self.pregnancy.days = days;
  h.self.pregnancy.days_frac = 0;
  h.self.pregnancy.conceived_day = cDay;
  h.self.pregnancy.by = p.byActor || '';
  h.self.pregnancy.believes = p.believesActor || '';
  h.self.pregnancy.known = nextKnown;
  h.self.pregnancy.reveal = nextReveal;
  h.self.pregnancy.told = nextTold;
  h.self.pregnancy.alone = false;
  h.self.pregnancy.man_accepts_child = false;
  h.self.pregnancy.raised_by = '';
  h.self.pregnancy.thought = false;
  h.self.pregnancy.denied = false;
  delete h.self.pregnancy.puzzled;
  h.self.pregnancy.forced = isMismatchOrUnknown;
  h.self.pregnancy.aware_forced = false;
  h.self.pregnancy.conceived_how = isMismatchOrUnknown ? unawareMethod : '';
  h.self.pregnancy.candidates = (nextKnown && p.believesActor && p.believesActor !== 'unknown')
    ? [p.believesActor]
    : [];

  if (nextKnown) {
    h.self.pregnancy.known_day = knownDay;
    h.self.pregnancy.known_slot = 0;
    // 實測對齊（save_74/75/78/79、save_91）：告知／承認結案時寫入 pack.noncon.preg_kept_of = cDay；待見面攤牌時清除同日殘留避免跳過詢問
    if (h.pack?.noncon && typeof h.pack.noncon === 'object') {
      if (nextTold) {
        h.pack.noncon.preg_kept_of = cDay;
      } else if (nextReveal && Number(h.pack.noncon.preg_kept_of) === cDay) {
        h.pack.noncon.preg_kept_of = -1;
      }
    }
    // 滿 7 天強制對齊遊戲邏輯賦予母乳素質（已持有則不重複加入）
    if (!Array.isArray(h.talents)) h.talents = [];
    if (!h.talents.some(t => t?.id === 'milk')) {
      h.talents.push({ arg: '', day: knownDay, id: 'milk' });
    }
  } else {
    delete h.self.pregnancy.known_day;
    delete h.self.pregnancy.known_slot;
    if (h.pack?.noncon && typeof h.pack.noncon === 'object' && Number(h.pack.noncon.preg_kept_of) === cDay) {
      h.pack.noncon.preg_kept_of = -1;
    }
  }

  if (isOvulMode) {
    if (saveData.pc) {
      if (!Array.isArray(saveData.pc.drug_log)) saveData.pc.drug_log = [];
      const dup = saveData.pc.drug_log.some(x =>
        x && Number(x.day) === cDay && x.id === p.hKey && x.drug === 'ovul'
      );
      if (!dup) {
        saveData.pc.drug_log.push({ day: cDay, drug: 'ovul', id: p.hKey, slot: 0, via: 'feed' });
      }
    }
    // 僅在受孕日即今日時同步掛載當日排卵藥藥效
    if (cDay === curDay) {
      if (!Array.isArray(h.self.drugs)) h.self.drugs = [];
      if (!h.self.drugs.includes('ovul')) h.self.drugs.push('ovul');
    }
  }

  if (!Array.isArray(h.self.danger_log)) h.self.danger_log = [];

  // 1. 策略 B（認知改寫）：僅於未滿 7 天（尚待遊戲結算 candidates）時，將受孕窗口 [cDay - 3, cDay + 3] 內
  //    會干擾生父判定的他方有意識內射／體外紀錄改寫為 way: 'condom'，保留原互動紀錄且不刪任何歷史條目
  //    （滿 7 天已結算時 100% 不碰他方歷史紀錄）
  if (!nextKnown) {
    const conflictLogs = collectMacroPregConflictLogs(h, cDay, p.believesActor, isUnknownBelieves);
    conflictLogs.forEach(c => {
      c.entry.way = 'condom';
    });
  }

  if (!isUnknownBelieves) {
    let promotedBelieverToLover = false;
    // 2. 僅於「已告知生父」且勾選時，確立「以為的父親」之公開戀人（對齊 save_74/78 補齊 how / how_day；先改 relation 再補寫親密紀錄）
    if (nextTold && p.alsoLover) {
      const s = ensureMacroSide(h, p.believesActor, p.hKey);
      const wasLover = s.relation === 'lover';
      setMacroLoverRelation(s, p.believesActor, curDay);
      if (!wasLover) {
        promotedBelieverToLover = true;
        if (!s.how) s.how = 'straight';
        if (!s.how_day) s.how_day = curDay;
      }
      s.is_public = true;
      s.affection = Math.max(Number(s.affection ?? 0), MACRO_DEFAULTS.lover.affection);
      s.mood = Math.max(Number(s.mood ?? 50), MACRO_DEFAULTS.lover.mood);
      syncPublicLoverKnowledge(p.hKey, p.believesActor, true);
    }

    // 3. 確保「以為的父親」於受孕日 cDay 具備有意識內射證據（若當日已有同對象有意識紀錄則原地對齊，不重複灌水次數）
    const sameDayBelEntry = h.self.danger_log.find(d =>
      d && d.actor === p.believesActor && d.aware === true && Number(d.day) === cDay
    );
    if (sameDayBelEntry) {
      sameDayBelEntry.way = 'inside';
      sameDayBelEntry.believed = believedDayType;
    } else {
      h.self.danger_log.push({
        actor: p.believesActor,
        aware: true,
        believed: believedDayType,
        day: cDay,
        way: 'inside'
      });
      appendMacroPregnancySexSession(h, p.hKey, p.believesActor, { day: cDay, aware: true });
    }

    // 依 save_74/78 實測：因懷孕承認由非戀人晉升為戀人時，rel_sex_base 對齊晉升當下累計 sex_count
    if (promotedBelieverToLover && h.sides?.[p.believesActor]) {
      h.sides[p.believesActor].rel_sex_base = Number(h.sides[p.believesActor].sex_count) || 0;
    }
  }

  // 4. 實際生父 ≠ 以為父親（含不明）：確保受孕日 cDay 具 1 筆實際生父之無自覺內射（固定 5 鍵 aware: false ＋ 僅寫裏層 all）
  if (isMismatchOrUnknown) {
    const sameDayUnawEntry = h.self.danger_log.find(d =>
      d && d.actor === p.byActor && d.aware === false && Number(d.day) === cDay && d.way === 'inside'
    );
    if (sameDayUnawEntry) {
      sameDayUnawEntry.believed = believedDayType;
    } else {
      h.self.danger_log.push({
        actor: p.byActor,
        aware: false,
        believed: believedDayType,
        day: cDay,
        way: 'inside'
      });
      appendMacroPregnancySexSession(h, p.hKey, p.byActor, {
        day: cDay,
        aware: false,
        unawareMethod
      });
    }
  }
}

function _applyMacroNtrFall(p, curDay) {
  const h = saveData.heroines[p.hKey];
  if (!h.self) h.self = {};
  const s = ensureMacroSide(h, p.intruder, p.hKey);
  const isFallen = p.stage === 'fallen';

  s.affection = Number(p.affection);
  s.dev = Number(p.dev);
  s.surpass_count = Number(p.surpass);

  Object.entries(h.sides || {}).forEach(([k, sv]) => {
    if (k !== p.intruder && sv?.relation === 'lover') {
      sv.relation = 'wavering';
      sv.waver_to = p.intruder;
    }
  });

  if (isFallen) {
    h.self.body_lean = p.intruder;
    setMacroLoverRelation(s, p.intruder, curDay);
    if (p.intruder !== 'pc' && saveData.men?.[p.intruder] && p.lodgeWith) {
      h.lodge_with = p.intruder;
      if (typeof checkoutHeroineRoom === 'function') {
        checkoutHeroineRoom(p.hKey, { clearLodgeWith: false, moveToHome: false });
      } else {
        if (saveData.own_rooms?.[p.hKey]) delete saveData.own_rooms[p.hKey];
        if (typeof reconcileFullHouseTitle === 'function') reconcileFullHouseTitle(saveData, initialSaveData);
      }
      if (saveData.men[p.intruder].own_room) h.room = saveData.men[p.intruder].own_room;
    }
    if (p.boostCounts) {
      if (!h.talent_counts) h.talent_counts = {};
      h.talent_counts.cheats = Math.max(Number(h.talent_counts.cheats || 0), 3);
      h.talent_counts.creampies = Math.max(Number(h.talent_counts.creampies || 0), 5);
      if (!Array.isArray(h.talents)) h.talents = [];
      ['cheater', 'creampie_lover'].forEach(tid => {
        if (!h.talents.some(t => t?.id === tid)) h.talents.push({ arg: '', day: curDay, id: tid });
      });
    }
  }
}

function _applyMacroHarem(p, curDay) {
  const picked = (p.heroines || []).filter(k => saveData.heroines?.[k]);
  picked.forEach(hKey => {
    const h = saveData.heroines[hKey];
    const s = ensureMacroSide(h, p.actor, hKey);
    const prevPublic = Boolean(s.is_public);
    setMacroLoverRelation(s, p.actor, curDay);
    s.affection = Number(p.affection);
    if (!p.keepMood) {
      s.mood = Number(p.mood);
    }
    s.is_public = Boolean(p.isPublic);
    if (s.is_public || prevPublic !== s.is_public) {
      syncPublicLoverKnowledge(hKey, p.actor, s.is_public);
    }

    if (p.syncStartRelations && _canSyncStartRelation(hKey, p.actor)) {
      saveData.flags.start_relations[hKey][p.actor] = 'lover';
    }

    if (!Array.isArray(s.accepted)) s.accepted = [];
    if (!s.accept_how || typeof s.accept_how !== 'object') s.accept_how = {};
    picked.forEach(otherH => {
      if (otherH === hKey) return;
      if (!s.accepted.includes(otherH)) s.accepted.push(otherH);
      if (!s.accept_how[otherH]) s.accept_how[otherH] = 'smooth';
    });
  });

  if (p.syncIntimacy && picked.length >= 2) {
    const targetInt = Math.max(0, Math.min(100, Number(p.intimacyVal ?? 80)));
    if (!saveData.intimacy) saveData.intimacy = {};
    for (let i = 0; i < picked.length; i++) {
      for (let j = i + 1; j < picked.length; j++) {
        const hA = picked[i];
        const hB = picked[j];
        if (!saveData.intimacy[hA]) saveData.intimacy[hA] = {};
        if (!saveData.intimacy[hB]) saveData.intimacy[hB] = {};
        saveData.intimacy[hA][hB] = targetInt;
        saveData.intimacy[hB][hA] = targetInt;
      }
    }
  }
}

function _applyMacroStarterBoost(p) {
  const pc = saveData.pc;
  if (p.boostMoney) {
    pc.money = Math.max(0, Number(p.money) || 0);
  }
  if (p.boostStats) {
    const preset = MACRO_STAT_RANK_PRESETS[p.statRank] || MACRO_STAT_RANK_PRESETS.A;
    const sv = preset.stat;
    const sm = preset.stamina;
    const apOver = parseMacroOptionalInt(p.apOverride, 0);
    pc.charm = sv;
    pc.skill = sv;
    pc.stealth = sv;
    if (!pc.reputation) pc.reputation = {};
    pc.reputation.trust = sv;
    pc.stamina_max = sm;
    pc.stamina = sm;
    saveData.ap = apOver !== null ? apOver : preset.ap;
  }
  if (p.unlockUpgrades) {
    if (!saveData.estate) saveData.estate = { upgrades: [] };
    if (!Array.isArray(saveData.estate.upgrades)) saveData.estate.upgrades = [];
    const curSet = new Set(saveData.estate.upgrades);
    VERIFIED_UPGRADES.forEach(u => {
      if (!curSet.has(u.id)) saveData.estate.upgrades.push(u.id);
    });
    if (typeof syncEstateUpgradeTitles === 'function') syncEstateUpgradeTitles(saveData);
  }
  if (p.boostItems) {
    if (!pc.items) pc.items = {};
    if (p.giveTools) {
      MACRO_STARTER_TOOLS.forEach(([id, cap]) => {
        pc.items[id] = Math.max(Number(pc.items[id] || 0), cap);
      });
    }
    const overQty = parseMacroOptionalInt(p.itemQtyOverride, 1);
    const applyList = (specs) => {
      specs.forEach(([id, cap]) => {
        if (overQty !== null) {
          pc.items[id] = overQty;
        } else {
          pc.items[id] = Math.max(Number(pc.items[id] || 0), cap);
        }
      });
    };
    if (p.giveDrugs) applyList(MACRO_STARTER_DRUGS);
    if (p.giveConsumables) applyList(MACRO_STARTER_CONSUMABLES);
    if (p.giveGifts) applyList(MACRO_STARTER_GIFTS);
  }
}

function _applyMacroCaughtDrama(p, curDay) {
  const h = saveData.heroines[p.hKey];
  const sVic = ensureMacroSide(h, p.victim, p.hKey);

  if (p.nextRelation === 'quarrel') {
    sVic.relation = 'quarrel';
    sVic.since_day = curDay;
  } else if (p.nextRelation === 'wavering') {
    sVic.relation = 'wavering';
    sVic.waver_to = p.intruder;
    sVic.since_day = curDay;
  }
  if (p.setCheatOpen) {
    sVic.cheat_open = true;
  }
  if (p.dropMood) {
    sVic.mood = 15;
    sVic.jealous_days = Math.max(Number(sVic.jealous_days || 0), 3);
    if (!h.self) h.self = {};
    h.self.spite_days = Math.max(Number(h.self.spite_days || 0), 3);
  }
  if (p.addIntel) {
    const vicObj = p.victim === 'pc' ? saveData.pc : saveData.men?.[p.victim];
    if (vicObj) {
      if (!Array.isArray(vicObj.knowledge)) vicObj.knowledge = [];
      const dup = vicObj.knowledge.some(k =>
        k && k.day === curDay && k.about === p.hKey && k.actor === p.intruder && k.kind === 'cheat'
      );
      if (!dup) {
        vicObj.knowledge.push({
          about: p.hKey,
          actor: p.intruder,
          day: curDay,
          kind: 'cheat',
          room: h.room || 'living',
          source: 'seen'
        });
      }
    }
  }
  if (p.maxHostility && p.victim !== 'pc' && p.intruder !== 'pc' && saveData.men?.[p.victim] && saveData.men?.[p.intruder]) {
    if (!saveData.men[p.victim].hostility) saveData.men[p.victim].hostility = {};
    if (!saveData.men[p.intruder].hostility) saveData.men[p.intruder].hostility = {};
    saveData.men[p.victim].hostility[p.intruder] = 100;
    saveData.men[p.intruder].hostility[p.victim] = 100;
  }
}

function _applyMacroPureReset(p) {
  const h = saveData.heroines[p.hKey];
  const initH = (typeof initialSaveData !== 'undefined') ? initialSaveData?.heroines?.[p.hKey] : undefined;
  wipeHeroineHistoryScoped(p.hKey, 'ALL', 'both');

  if (p.mode !== 'full_factory') return;

  if (h.self) {
    h.self.pregnancy = {
      alone: false, aware_forced: false, believes: '', by: '', candidates: [],
      conceived_day: 0, conceived_how: '', days: 0, days_frac: 0, denied: false,
      forced: false, known: false, man_accepts_child: false, reveal: false,
      thought: false, told: false
    };
    _resetSparseField(h.self, 'body_lean', '', initH?.self);
    _resetSparseField(h.self, 'spite_days', 0, initH?.self);
    _resetSparseField(h.self, 'heartbroken_days', 0, initH?.self);
    if (Array.isArray(h.self.drugs)) h.self.drugs = [];
    if (h.self.routine_woke !== undefined) h.self.routine_woke = '';
    delete h.self.report_due;
    if (p.clearExpPast !== false && h.self.exp_past !== undefined) {
      _resetSparseField(h.self, 'exp_past', 0, initH?.self);
    }
  }
  if (p.clearHypno !== false && h.pack?.noncon && typeof h.pack.noncon === 'object') {
    const nc = h.pack.noncon;
    const iNc = initH?.pack?.noncon;
    const hypnoKeys = [
      'hypno', 'depth', 'hypno_used', 'hypno_rel', 'perception',
      'rewrite_day', 'rewrite_used', 'depth_done', 'suggestions',
      'sug_days', 'suggest_since', 'hypno_accepts', 'sleep_drug', 'nap_day'
    ];
    hypnoKeys.forEach(fk => { delete nc[fk]; });
    if (Object.keys(nc).length === 0 && iNc === undefined) {
      delete h.pack.noncon;
      if (Object.keys(h.pack).length === 0 && initH?.pack === undefined) {
        delete h.pack;
      }
    }
  }
  if (h.man_follow !== undefined) delete h.man_follow;
  const innateIds = new Set(INNATE_HEROINE_TALENTS.map(t => t.id));
  if (Array.isArray(h.talents)) {
    h.talents = h.talents.filter(t =>
      innateIds.has(t?.id) ||
      (typeof CROSS_POOL_INNATE_TALENT_SET !== 'undefined' &&
        CROSS_POOL_INNATE_TALENT_SET.has(t?.id) &&
        (Number(t?.day) || 0) === 0)
    );
  }
  if (h.talent_counts && typeof h.talent_counts === 'object') {
    Object.keys(h.talent_counts).forEach(tk => { h.talent_counts[tk] = 0; });
  }
  if (h.talent_ask && typeof h.talent_ask === 'object') h.talent_ask = {};
  if (Array.isArray(h.ask_off)) h.ask_off = [];
  if (h.leaving && typeof h.leaving === 'object') _resetSparseField(h, 'leaving', {}, initH);
  if (h.leave_grace_until !== undefined) h.leave_grace_until = -1;
  if (Object.prototype.hasOwnProperty.call(h, 'lodge_with')) h.lodge_with = '';

  Object.entries(h.sides || {}).forEach(([aKey, s]) => {
    const initSide = initH?.sides?.[aKey];
    if (s.is_public) syncPublicLoverKnowledge(p.hKey, aKey, false);
    s.relation = 'stranger';
    s.affection = 0;
    s.mood = 50;
    s.dev = 0;
    s.is_public = false;
    if (aKey === 'pc' || Object.prototype.hasOwnProperty.call(s, 'was_lover')) {
      _resetSparseField(s, 'was_lover', false, initSide);
    }
    _clearSideSparseNegatives(s, initSide, true);
    _resetSparseField(s, 'self_confessed', false, initSide);
    ['waver_to', 'ex_reason', 'how', 'keep_man'].forEach(k => _resetSparseField(s, k, '', initSide));
    if (Object.prototype.hasOwnProperty.call(s, 'accepted')) s.accepted = [];
    if (Object.prototype.hasOwnProperty.call(s, 'accept_how')) s.accept_how = {};
    if (s.hypno_quarrel_day !== undefined) delete s.hypno_quarrel_day;
    if (s.hate_tier !== undefined) delete s.hate_tier;
    _resetSparseField(s, 'unaware_sex_count', 0, initSide);
    // B3-BUG-01：approach_days 在 Save v52 為字典物件，絕不可覆寫為數字 0
    if (s.approach_days && typeof s.approach_days === 'object' && !Array.isArray(s.approach_days)) {
      s.approach_days = {};
    } else if (typeof s.approach_days === 'number') {
      s.approach_days = 0;
    }
    if (s.cheat_days && typeof s.cheat_days === 'object' && !Array.isArray(s.cheat_days)) s.cheat_days = {};
    if (s.cheat_ok && typeof s.cheat_ok === 'object' && !Array.isArray(s.cheat_ok)) s.cheat_ok = {};
  });

  Object.entries(saveData.men || {}).forEach(([mKey, m]) => {
    if (!m) return;
    const initMan = (typeof initialSaveData !== 'undefined') ? initialSaveData?.men?.[mKey] : undefined;
    if (m.affection && Object.prototype.hasOwnProperty.call(m.affection, p.hKey)) {
      _resetSparseField(m.affection, p.hKey, 0, initMan?.affection);
    }
    if (Array.isArray(m.won)) {
      m.won = m.won.filter(hk => hk !== p.hKey);
    } else if (m.won && typeof m.won === 'object' && Object.prototype.hasOwnProperty.call(m.won, p.hKey)) {
      delete m.won[p.hKey];
    }
    if (Array.isArray(m.tossed)) {
      m.tossed = m.tossed.filter(hk => hk !== p.hKey);
    }
  });

  if (p.syncStartRelations && isScenarioStartPoint()) {
    const heroSr = saveData.flags?.start_relations?.[p.hKey];
    if (heroSr && typeof heroSr === 'object' && !Array.isArray(heroSr)) {
      Object.keys(heroSr).forEach(aKey => {
        if (heroSr[aKey] !== 'stranger') heroSr[aKey] = 'stranger';
      });
    }
  }
}

function _applyMacroHousing(p, curDay) {
  const h = saveData.heroines[p.hKey];
  if (!saveData.own_rooms) saveData.own_rooms = {};
  const mode = p.mode || 'pc_room';

  const applyHeroAssign = (targetHKey, rId, moveNow) => {
    if (typeof assignHeroineRoom === 'function') {
      assignHeroineRoom(targetHKey, rId, { reason: 'invited', clearLodgeWith: true, moveCurrentRoom: Boolean(moveNow) });
    } else {
      const th = saveData.heroines[targetHKey];
      saveData.own_rooms[targetHKey] = rId;
      th.lodge_with = '';
      if (th.resident_since === undefined || th.resident_since < 0) {
        th.resident_since = curDay;
        th.resident_reason = 'invited';
      }
      if (moveNow) th.room = rId;
      if (typeof reconcileFullHouseTitle === 'function') reconcileFullHouseTitle(saveData, initialSaveData);
    }
  };

  if (mode === 'pc_room') {
    applyHeroAssign(p.hKey, 'room_pc', p.moveNow);
    if (p.syncRelation) {
      const s = ensureMacroSide(h, 'pc', p.hKey);
      setMacroLoverRelation(s, 'pc', curDay);
      s.affection = Math.max(Number(s.affection ?? 0), 80);
    }
  } else if (mode === 'mansion') {
    const targetRoom = p.targetRoom || 'room_1';
    applyHeroAssign(p.hKey, targetRoom, p.moveNow);
  } else if (mode === 'hero_cohab') {
    const pKey = p.partnerHeroine;
    const ph = saveData.heroines?.[pKey];
    if (ph && pKey !== p.hKey) {
      const partnerOwn = saveData.own_rooms[pKey] || '';
      const sharedRoom = partnerOwn || p.targetRoom || 'room_1';
      applyHeroAssign(p.hKey, sharedRoom, p.moveNow);
      applyHeroAssign(pKey, sharedRoom, Boolean(p.moveNow && !partnerOwn));
      if (p.boostIntimacy) {
        if (!saveData.intimacy) saveData.intimacy = {};
        if (!saveData.intimacy[p.hKey]) saveData.intimacy[p.hKey] = {};
        if (!saveData.intimacy[pKey]) saveData.intimacy[pKey] = {};
        const curInt = Number(saveData.intimacy[p.hKey][pKey] ?? 50);
        const nextInt = Math.max(curInt, 80);
        saveData.intimacy[p.hKey][pKey] = nextInt;
        saveData.intimacy[pKey][p.hKey] = nextInt;
      }
    }
  } else if (mode === 'man_lodge') {
    const mKey = p.partnerMan;
    const man = saveData.men?.[mKey];
    if (man && !man.gone) {
      h.lodge_with = mKey;
      if (p.clearOwnRoom) {
        if (typeof checkoutHeroineRoom === 'function') {
          checkoutHeroineRoom(p.hKey, { clearLodgeWith: false, moveToHome: false });
        } else {
          if (saveData.own_rooms[p.hKey]) delete saveData.own_rooms[p.hKey];
          if (typeof reconcileFullHouseTitle === 'function') reconcileFullHouseTitle(saveData, initialSaveData);
        }
      }
      if (p.moveNow && man.own_room) h.room = man.own_room;
      if (p.syncRelation) {
        const s = ensureMacroSide(h, mKey, p.hKey);
        setMacroLoverRelation(s, mKey, curDay);
        s.affection = Math.max(Number(s.affection ?? 0), 80);
      }
    }
  } else if (mode === 'checkout') {
    if (typeof checkoutHeroineRoom === 'function') {
      checkoutHeroineRoom(p.hKey, { clearLodgeWith: true, moveToHome: Boolean(p.moveNow) });
    } else {
      if (saveData.own_rooms[p.hKey]) delete saveData.own_rooms[p.hKey];
      h.lodge_with = '';
      h.resident_since = -1;
      h.resident_reason = '';
      const homeRoom = MACRO_HERO_HOME_ROOMS[p.hKey];
      if (p.moveNow && homeRoom) h.room = homeRoom;
      if (typeof reconcileFullHouseTitle === 'function') reconcileFullHouseTitle(saveData, initialSaveData);
    }
  }
}

function _applyMacroPeaceReset(p) {
  const activeMen = getActiveManKeys();
  if (p.menHostility) {
    activeMen.forEach(mKey => {
      const m = saveData.men[mKey];
      if (!m.hostility) m.hostility = {};
      Object.keys(m.hostility).forEach(ok => { m.hostility[ok] = 0; });
      m.hands_off = { id: '', days: 0 };
      m.steer = { id: '', days: 0 };
      if (m.pack?.noncon) {
        m.pack.noncon.held = {};
        m.pack.noncon.held_steer = '';
        m.pack.noncon.held_hands_off = '';
      }
    });
  }
  if (p.heroNegative) {
    Object.entries(saveData.heroines || {}).forEach(([hk, h]) => {
      const initH = (typeof initialSaveData !== 'undefined') ? initialSaveData?.heroines?.[hk] : undefined;
      if (h.self) {
        _resetSparseField(h.self, 'spite_days', 0, initH?.self);
        _resetSparseField(h.self, 'heartbroken_days', 0, initH?.self);
        _resetSparseField(h.self, 'mark', {}, initH?.self);
        _resetSparseField(h.self, 'mark_seen', false, initH?.self);
      }
      if (h.leaving && typeof h.leaving === 'object') _resetSparseField(h, 'leaving', {}, initH);
      if (h.leave_grace_until !== undefined) h.leave_grace_until = -1;
      Object.entries(h.sides || {}).forEach(([aKey, s]) => {
        _clearSideSparseNegatives(s, initH?.sides?.[aKey], false);
        if (s.hypno_quarrel_day !== undefined) delete s.hypno_quarrel_day;
        if (s.hate_tier !== undefined) delete s.hate_tier;
      });
    });
  }
  if (p.clearHypnoControls) {
    Object.entries(saveData.heroines || {}).forEach(([hk, h]) => {
      const nc = h?.pack?.noncon;
      if (!nc || typeof nc !== 'object') return;
      const iNc = initialSaveData?.heroines?.[hk]?.pack?.noncon;
      ['hypno', 'sleep_drug', 'suggestions', 'suggest_since', 'perception', 'hypno_accepts'].forEach(fk => {
        delete nc[fk];
      });
      if (Object.keys(nc).length === 0 && iNc === undefined) {
        delete h.pack.noncon;
        if (Object.keys(h.pack).length === 0 && initialSaveData?.heroines?.[hk]?.pack === undefined) {
          delete h.pack;
        }
      }
    });
    activeMen.forEach(mKey => {
      const m = saveData.men[mKey];
      if (!m) return;
      if (m.steer) m.steer = { id: '', days: 0 };
      if (m.taste_pin !== undefined) {
        if (initialSaveData?.men?.[mKey]?.taste_pin === undefined) delete m.taste_pin;
        else m.taste_pin = '';
      }
      const mNc = m.pack?.noncon;
      if (mNc && typeof mNc === 'object') {
        const imNc = initialSaveData?.men?.[mKey]?.pack?.noncon;
        ['hypno', 'sleep_drug', 'suggestions', 'held', 'held_hands_off', 'held_steer'].forEach(fk => {
          delete mNc[fk];
        });
        if (Object.keys(mNc).length === 0 && imNc === undefined) {
          delete m.pack.noncon;
          if (Object.keys(m.pack).length === 0 && initialSaveData?.men?.[mKey]?.pack === undefined) {
            delete m.pack;
          }
        }
      }
    });
  }
  if (p.debts) {
    Object.keys(saveData.heroines || {}).forEach(hKey => {
      saveData.heroines[hKey].owed = 0;
      if (saveData.flags?.unpaid_today && Object.prototype.hasOwnProperty.call(saveData.flags.unpaid_today, hKey)) {
        saveData.flags.unpaid_today[hKey] = 0;
      }
    });
    activeMen.forEach(mKey => { saveData.men[mKey].owed = 0; });
  }
  if (p.residuals && saveData.flags) {
    saveData.flags.incense = {};
    saveData.flags.used_condoms = {};
  }
}

function _applyMacroDepartMan(p) {
  const mode = (p?.mode === 'away' || p?.mode === 'return') ? p.mode : 'depart';
  let res = { ok: false };
  if (mode === 'away') {
    res = (typeof sendManAwayKeepingRelations === 'function')
      ? sendManAwayKeepingRelations(p.mKey, {
          clearOwnRoom: p.clearOwnRoom !== false,
          clearLodgeHeroines: p.clearOwnRoom !== false,
          root: saveData,
          initRoot: initialSaveData
        })
      : { ok: false };
  } else if (mode === 'return') {
    res = (typeof returnGoneManToGensokyo === 'function')
      ? returnGoneManToGensokyo(p.mKey, {
          roomId: p.returnRoomId === '' ? '' : (p.returnRoomId || 'auto'),
          spawnRoom: p.returnSpawnRoom === 'own_room' ? 'own_room' : 'nagaya_living',
          allowOverCap: Boolean(p.allowOverCap),
          allowHomeless: Boolean(p.allowHomeless),
          root: saveData,
          initRoot: initialSaveData
        })
      : { ok: false };
  } else {
    res = (typeof departManFromGensokyo === 'function')
      ? departManFromGensokyo(p.mKey, { root: saveData, initRoot: initialSaveData })
      : { ok: false };
  }
  if (!res.ok) {
    resetMacroUndo();
    return false;
  }
}

function _applyMacroDailyEvent(p, curDay, plan) {
  const evId = String(p.eventId || '').trim();
  const mode = p.targetMode === 'today' ? 'today' : 'next';
  const dayOff = Math.max(1, Math.floor(Number(p.targetDayOffset) || 1));
  const targetDay = mode === 'today' ? curDay : (curDay + dayOff);
  const useGuests = evId === 'banquet' && Boolean(p.setBanquetGuests);
  const guests = (useGuests && Array.isArray(p.banquetGuests))
    ? p.banquetGuests.filter(k => Boolean(saveData.heroines?.[k]))
    : [];

  // 先取得預檢之衝突約會清單，再寫入 flags（避免改寫狀態後才反查）
  const conflictDates = (plan.conflicts && Array.isArray(plan.conflicts.dateConflicts))
    ? plan.conflicts.dateConflicts
    : ((typeof detectDailyEventConflicts === 'function')
      ? detectDailyEventConflicts(saveData, { mode, eventId: evId, targetDay, banquetGuestIds: guests }).dateConflicts
      : []);

  if (!saveData.flags || typeof saveData.flags !== 'object') saveData.flags = {};
  if (mode === 'today') {
    saveData.flags.today_event = { id: evId, who: '' };
    if (saveData.flags.next_event && Number(saveData.flags.next_event.day) <= curDay) {
      delete saveData.flags.next_event;
    }
  } else {
    saveData.flags.next_event = { day: targetDay, id: evId };
  }

  if (useGuests && guests.length > 0) {
    saveData.flags.banquet_guests = { day: targetDay, ids: [...guests] };
  }

  if (mode === 'today' && evId === 'heat' && Boolean(p.applyHeatDawnLust)) {
    getMacroHeroKeys().forEach(hk => {
      const h = saveData.heroines?.[hk];
      if (h?.self) {
        h.self.lust = Math.max(0, Math.min(100, (Number(h.self.lust ?? 0)) + 20));
      }
    });
    if (typeof getActiveManKeys === 'function') {
      getActiveManKeys().forEach(mk => {
        const m = saveData.men?.[mk];
        if (m) {
          m.lust = Math.max(0, Math.min(100, (Number(m.lust ?? 0)) + 20));
        }
      });
    }
  }

  if (p.clearConflictDates && conflictDates.length > 0) {
    const toRemove = conflictDates.filter(dc => evId !== 'banquet' || dc.severity === 'high');
    const byOwner = new Map();
    toRemove.forEach(dc => {
      if (!byOwner.has(dc.ownerKey)) byOwner.set(dc.ownerKey, []);
      byOwner.get(dc.ownerKey).push(dc.planIdx);
    });
    byOwner.forEach((idxs, ownerKey) => {
      const arr = ownerKey === 'pc' ? saveData.pc?.date_plans : saveData.men?.[ownerKey]?.date_plans;
      if (!Array.isArray(arr)) return;
      Array.from(new Set(idxs)).sort((a, b) => b - a).forEach(i => {
        if (i >= 0 && i < arr.length) arr.splice(i, 1);
      });
    });
  }
}

const MACRO_APPLIERS = {
  lover: _applyMacroLover,
  pregnancy: _applyMacroPregnancy,
  ntr_fall: _applyMacroNtrFall,
  harem: _applyMacroHarem,
  starter_boost: _applyMacroStarterBoost,
  caught_drama: _applyMacroCaughtDrama,
  pure_reset: _applyMacroPureReset,
  housing: _applyMacroHousing,
  peace_reset: _applyMacroPeaceReset,
  depart_man: _applyMacroDepartMan,
  daily_event: _applyMacroDailyEvent
};

// 實際套用劇本並自動建立單步復原快照
function applyScenarioMacro(macroId, p, displayLabel) {
  if (!saveData) return false;
  const plan = buildMacroPreviewPlan(macroId, p);
  if (!plan.valid) return false;

  lastMacroSnapshot = structuredClone(saveData);
  lastMacroLabel = displayLabel || macroId;
  const curDay = Number(saveData.day) || 1;

  const applier = MACRO_APPLIERS[macroId];
  if (typeof applier === 'function') {
    const earlyRet = applier(p, curDay, plan);
    if (earlyRet !== undefined) return earlyRet;
  }

  macroPostApplyDirty = false;
  notifyDataChanged({ fromMacro: true });
  return true;
}

// ============================================================================
// Tab 4-2 施藥與薰香工坊純邏輯引擎（嚴格零 DOM／零全域視窗依賴）
// 實測基準：save_62~65 / save_71~80 / save_82~85
// ============================================================================

const APHRO_LUST_BY_LIBIDO = {
  low: 20,
  modest: 32,
  high: 50,
  insatiable: 60
};

const DRUG_WORKSHOP_SLOT_KEYS = ['early', 'morning', 'noon', 'evening', 'night', 'late'];

function getHeroineAphroLustDelta(hObj) {
  const lib = String(hObj?.traits?.libido || 'modest');
  return Object.prototype.hasOwnProperty.call(APHRO_LUST_BY_LIBIDO, lib)
    ? APHRO_LUST_BY_LIBIDO[lib]
    : 32;
}

function getCharacterDefaultHomeRoom(charKey, root = saveData) {
  const r = root || saveData;
  if (!r || !charKey) return '';
  if (charKey === 'pc') return 'room_pc';
  if (r.heroines?.[charKey]) {
    if (r.own_rooms?.[charKey]) return r.own_rooms[charKey];
    if (r.heroines[charKey].home_room) return r.heroines[charKey].home_room;
    if (typeof HERO_DEFAULT_HOME_ROOMS !== 'undefined' && HERO_DEFAULT_HOME_ROOMS[charKey]) {
      return HERO_DEFAULT_HOME_ROOMS[charKey];
    }
    return '';
  }
  if (r.men?.[charKey]) {
    return r.men[charKey].own_room || '';
  }
  return '';
}

function getCharacterActiveDrugBadges(charKey, root = saveData) {
  const r = root || saveData;
  const out = [];
  if (!r || !charKey) return out;
  const curDay = Number(r.day) || 1;

  if (charKey === 'pc') {
    if (Number(r.pc?.stamina_day) === curDay) {
      out.push({ id: 'stamina', icon: '🔥', labelKey: 'item.stamina', tone: 'warn' });
    }
    return out;
  }

  const h = r.heroines?.[charKey];
  if (h) {
    const drugs = Array.isArray(h.self?.drugs) ? h.self.drugs : [];
    if (drugs.includes('aphro')) out.push({ id: 'aphro', icon: '💗', labelKey: 'item.aphro', tone: 'pink' });
    if (drugs.includes('ovul')) out.push({ id: 'ovul', icon: '🥚', labelKey: 'item.ovul', tone: 'purple' });
    if (h.pack?.noncon?.sleep_drug) out.push({ id: 'sleep_drug', icon: '💤', labelKey: 'stat.sleep_drug', tone: 'info' });
    else if (h.self?.asleep) out.push({ id: 'asleep', icon: '💤', labelKey: 'hero.flag.asleep', tone: 'info' });
    if (Number(h.pack?.noncon?.nap_day) === curDay) out.push({ id: 'nap', icon: '😴', labelKey: 'influence.ws.badge_nap', tone: 'info' });
    return out;
  }

  const m = r.men?.[charKey];
  if (m) {
    if (Number(m.numbed_day) === curDay) out.push({ id: 'sedative', icon: '🧊', labelKey: 'item.sedative', tone: 'warn' });
    if (Number(m.stamina_day) === curDay) out.push({ id: 'stamina', icon: '🔥', labelKey: 'item.stamina', tone: 'warn' });
    if (m.pack?.noncon?.sleep_drug) out.push({ id: 'sleep_drug', icon: '💤', labelKey: 'stat.sleep_drug', tone: 'info' });
  }
  return out;
}

function _formatWorkshopRoomLabel(roomId) {
  if (!roomId) return L('common.none');
  if (typeof formatDynamicRoomLabel === 'function') {
    return formatDynamicRoomLabel(roomId, { withBuildingPrefix: true });
  }
  const loc = L(`map.room.${roomId}`);
  return (loc && loc !== `map.room.${roomId}`) ? loc : roomId;
}

function _resolveWorkshopTargetRoom(charKey, moveMode, customRoom, root) {
  if (moveMode === 'home') return getCharacterDefaultHomeRoom(charKey, root);
  if (moveMode === 'pc_room') return 'room_pc';
  if (moveMode === 'custom') return String(customRoom || '').trim();
  return '';
}

function _getRoomNonPcOccupants(roomId, root) {
  const occupants = [];
  if (!roomId || !root) return occupants;
  const activeMen = (typeof getActiveManKeys === 'function')
    ? getActiveManKeys(root)
    : Object.keys(root.men || {}).filter(k => root.men[k] && !root.men[k].gone);
  activeMen.forEach(mk => {
    if (root.men[mk]?.room === roomId) occupants.push(mk);
  });
  const hKeys = (typeof getAllHeroineKeys === 'function') ? getAllHeroineKeys() : Object.keys(root.heroines || {});
  hKeys.forEach(hk => {
    if (root.heroines?.[hk]?.room === roomId) occupants.push(hk);
  });
  return occupants;
}

// 模式 1 單角施藥規劃輔助
function _planDrugWorkshopSingleTarget(charKey, opts, ctx) {
  const { r, curDay, curSlotIdx, pushDiff, effects, actions, logEntries } = ctx;
  const { drugType, aphroBoostLust, sleepMode, moveMode, customRoom, writeDrugLog, drugVia, skippedIncompat, skippedPreg, alreadyAphro } = opts;

  const isPc = charKey === 'pc';
  const h = !isPc ? r.heroines?.[charKey] : null;
  const m = (!isPc && !h && r.men?.[charKey] && !r.men[charKey].gone) ? r.men[charKey] : null;
  if (!isPc && !h && !m) return { hasManSleepNote: false };

  const actorName = fmtMacroActor(charKey);
  let appliedDrug = false;
  let hasManSleepNote = false;

  if (drugType === 'aphro') {
    if (isPc) {
      skippedIncompat.push(actorName);
      return { hasManSleepNote };
    }
    if (h) {
      const curDrugs = Array.isArray(h.self?.drugs) ? h.self.drugs : [];
      if (curDrugs.includes('aphro')) {
        alreadyAphro.push(actorName);
      } else {
        appliedDrug = true;
        const nextDrugs = [...curDrugs, 'aphro'];
        pushDiff(`${actorName} · ${L('item.aphro')}`, L('common.no'), L('common.yes'), L('common.param_prefix', { param: `heroines.${charKey}.self.drugs` }));
        actions.push({ type: 'hero_add_drug', key: charKey, drug: 'aphro', nextDrugs });
        if (aphroBoostLust) {
          const curLust = Number(h.self?.lust ?? 0);
          const delta = getHeroineAphroLustDelta(h);
          const nextLust = Math.min(100, curLust + delta);
          pushDiff(`${actorName} · ${L('stat.lust')}`, curLust, `${nextLust} (+${delta})`, L('common.param_prefix', { param: `heroines.${charKey}.self.lust` }));
          actions.push({ type: 'hero_set_lust', key: charKey, val: nextLust });
        }
        if (writeDrugLog) {
          logEntries.push({ day: curDay, drug: 'aphro', id: charKey, slot: curSlotIdx, via: drugVia });
        }
      }
    } else if (m) {
      appliedDrug = true;
      const curLust = Number(m.lust ?? 0);
      if (aphroBoostLust) {
        const nextLust = Math.min(100, curLust + 40);
        pushDiff(`${actorName} · ${L('stat.lust')}`, curLust, `${nextLust} (+40)`, L('common.param_prefix', { param: `men.${charKey}.lust` }));
        actions.push({ type: 'man_set_lust', key: charKey, val: nextLust });
      } else {
        effects.push(L('influence.ws.eff_man_aphro_no_lust', { name: actorName }));
      }
      if (writeDrugLog) {
        logEntries.push({ day: curDay, drug: 'aphro', id: charKey, slot: curSlotIdx, via: drugVia });
      }
    }
  } else if (drugType === 'ovul') {
    if (!h) {
      skippedIncompat.push(actorName);
      return { hasManSleepNote };
    }
    const isPreg = (Number(h.self?.pregnancy?.days) || 0) > 0 || Boolean(h.self?.pregnancy?.by);
    if (isPreg) {
      skippedPreg.push(actorName);
      return { hasManSleepNote };
    }
    const curDrugs = Array.isArray(h.self?.drugs) ? h.self.drugs : [];
    if (!curDrugs.includes('ovul')) {
      appliedDrug = true;
      pushDiff(`${actorName} · ${L('item.ovul')}`, L('common.no'), L('common.yes'), L('common.param_prefix', { param: `heroines.${charKey}.self.drugs` }));
      actions.push({ type: 'hero_add_drug', key: charKey, drug: 'ovul' });
      if (writeDrugLog) {
        logEntries.push({ day: curDay, drug: 'ovul', id: charKey, slot: curSlotIdx, via: drugVia });
      }
    }
  } else if (drugType === 'sleep') {
    if (isPc) {
      skippedIncompat.push(actorName);
      return { hasManSleepNote };
    }
    if (h) {
      appliedDrug = true;
      if (sleepMode === 'instant') {
        const curSD = Boolean(h.pack?.noncon?.sleep_drug);
        const curAs = Boolean(h.self?.asleep);
        pushDiff(`${actorName} · ${L('stat.sleep_drug')}`, curSD ? L('common.yes') : L('common.no'), L('common.yes'), L('common.param_prefix', { param: `heroines.${charKey}.pack.noncon.sleep_drug` }));
        pushDiff(`${actorName} · ${L('hero.flag.asleep')}`, curAs ? L('common.yes') : L('common.no'), L('common.yes'), L('common.param_prefix', { param: `heroines.${charKey}.self.asleep` }));
        actions.push({ type: 'hero_sleep_instant', key: charKey });
      } else {
        const curNap = Number(h.pack?.noncon?.nap_day ?? -1);
        pushDiff(`${actorName} · ${L('hero.field.nap_day')}`, curNap < 0 ? L('common.none') : `Day ${curNap}`, `Day ${curDay}`, L('common.param_prefix', { param: `heroines.${charKey}.pack.noncon.nap_day` }));
        actions.push({ type: 'hero_sleep_nap', key: charKey, day: curDay });
      }
      if (writeDrugLog) {
        logEntries.push({ day: curDay, drug: 'sleep', id: charKey, slot: curSlotIdx, via: drugVia });
      }
    } else if (m) {
      appliedDrug = true;
      hasManSleepNote = true;
      const curSD = Boolean(m.pack?.noncon?.sleep_drug);
      pushDiff(`${actorName} · ${L('stat.sleep_drug')}`, curSD ? L('common.yes') : L('common.no'), L('common.yes'), L('common.param_prefix', { param: `men.${charKey}.pack.noncon.sleep_drug` }));
      actions.push({ type: 'man_sleep_drug', key: charKey, val: true });
      if (writeDrugLog) {
        logEntries.push({ day: curDay, drug: 'sleep', id: charKey, slot: curSlotIdx, via: drugVia });
      }
    }
  } else if (drugType === 'sedative') {
    if (!m) {
      skippedIncompat.push(actorName);
      return { hasManSleepNote };
    }
    appliedDrug = true;
    const curNumbed = Number(m.numbed_day ?? -1);
    pushDiff(`${actorName} · ${L('man.field.numbed_day')}`, curNumbed < 0 ? L('common.none') : `Day ${curNumbed}`, `Day ${curDay}`, L('common.param_prefix', { param: `men.${charKey}.numbed_day` }));
    actions.push({ type: 'man_sedative', key: charKey, day: curDay });
    if (m.target) {
      pushDiff(`${actorName} · ${L('char.man.lbl_target')}`, fmtMacroActor(m.target), L('common.none'), L('common.param_prefix', { param: `men.${charKey}.target` }));
      actions.push({ type: 'man_clear_target', key: charKey });
    }
    // 實機驗證（save_77）：麻痺藥立即令房客回自己房間；若未另指定移動則自動退回 own_room
    if (moveMode === 'none' && m.own_room && m.room !== m.own_room) {
      pushDiff(`${actorName} · ${L('ov.status.th_room')}`, _formatWorkshopRoomLabel(m.room), _formatWorkshopRoomLabel(m.own_room), L('common.param_prefix', { param: `men.${charKey}.room` }));
      actions.push({ type: 'move_char', key: charKey, room: m.own_room });
    }
    if (writeDrugLog) {
      logEntries.push({ day: curDay, drug: 'sedative', id: charKey, slot: curSlotIdx, via: drugVia });
    }
  } else if (drugType === 'stamina') {
    if (h) {
      skippedIncompat.push(actorName);
      return { hasManSleepNote };
    }
    appliedDrug = true;
    if (isPc) {
      const curDayVal = r.pc.stamina_day;
      pushDiff(`${actorName} · ${L('pc.field.stamina_day')}`, curDayVal === undefined ? L('common.none') : `Day ${curDayVal}`, `Day ${curDay}`, L('common.param_prefix', { param: 'pc.stamina_day' }));
      actions.push({ type: 'pc_stamina', day: curDay });
    } else if (m) {
      const curDayVal = m.stamina_day;
      const curLust = Number(m.lust ?? 0);
      const nextLust = Math.min(100, curLust + 40);
      pushDiff(`${actorName} · ${L('man.field.stamina_day')}`, curDayVal === undefined ? L('common.none') : `Day ${curDayVal}`, `Day ${curDay}`, L('common.param_prefix', { param: `men.${charKey}.stamina_day` }));
      pushDiff(`${actorName} · ${L('stat.lust')}`, curLust, `${nextLust} (+40)`, L('common.param_prefix', { param: `men.${charKey}.lust` }));
      actions.push({ type: 'man_stamina', key: charKey, day: curDay, lust: nextLust });
      if (writeDrugLog) {
        logEntries.push({ day: curDay, drug: 'stamina', id: charKey, slot: curSlotIdx, via: drugVia });
      }
    }
  }

  // 選填同步移動（僅對成功套用此藥或可移動對象執行）
  if (appliedDrug && moveMode !== 'none') {
    const dest = _resolveWorkshopTargetRoom(charKey, moveMode, customRoom, r);
    const curRoom = isPc ? r.pc.room : (h ? h.room : m.room);
    if (dest && curRoom !== dest) {
      pushDiff(`${actorName} · ${L('ov.status.th_room')}`, _formatWorkshopRoomLabel(curRoom), _formatWorkshopRoomLabel(dest), L('common.param_prefix', { param: isPc ? 'pc.room' : (h ? `heroines.${charKey}.room` : `men.${charKey}.room`) }));
      actions.push({ type: 'move_char', key: charKey, room: dest });
    }
  }
  return { hasManSleepNote };
}

// 模式 1：👤 指定角色施藥
function _buildDrugWorkshopApplyPlan(params, ctx) {
  const { diffs, effects, warnings, actions, logEntries, sep } = ctx;
  const rawTargets = Array.isArray(params.targetIds) ? params.targetIds.filter(Boolean) : [];
  if (rawTargets.length === 0) {
    warnings.push(L('influence.ws.warn_no_target'));
    return { valid: false, diffs, effects, warnings, actions, logEntries };
  }

  const opts = {
    drugType: String(params.drugType || 'aphro'),
    aphroBoostLust: params.aphroBoostLust !== false,
    sleepMode: params.sleepMode === 'nap' ? 'nap' : 'instant',
    moveMode: String(params.moveMode || 'none'),
    customRoom: String(params.customRoom || ''),
    writeDrugLog: Boolean(params.writeDrugLog),
    drugVia: String(params.drugVia || 'feed'),
    skippedIncompat: [],
    skippedPreg: [],
    alreadyAphro: []
  };

  let hasManSleepNote = false;
  rawTargets.forEach(charKey => {
    const res = _planDrugWorkshopSingleTarget(charKey, opts, ctx);
    if (res.hasManSleepNote) hasManSleepNote = true;
  });

  if (opts.skippedIncompat.length > 0) {
    warnings.push(L('influence.ws.warn_incompat', { list: opts.skippedIncompat.join(sep) }));
  }
  if (opts.skippedPreg.length > 0) {
    warnings.push(L('influence.ws.warn_preg_ovul', { list: opts.skippedPreg.join(sep) }));
  }
  if (opts.alreadyAphro.length > 0) {
    effects.push(L('influence.ws.eff_already_aphro', { list: opts.alreadyAphro.join(sep) }));
  }
  if (hasManSleepNote) {
    warnings.push(L('influence.ws.warn_man_sleep_noop'));
  }
  if (logEntries.length > 0) {
    effects.push(L('influence.ws.eff_append_log', { n: logEntries.length }));
  }

  return {
    valid: actions.length > 0 || logEntries.length > 0,
    diffs,
    effects,
    warnings,
    actions,
    logEntries
  };
}

// 模式 2：🕯️ 房間放置薰香（連動房內角色生效）
function _buildDrugWorkshopIncensePlan(params, ctx) {
  const { r, curDay, curSlotStr, curSlotIdx, pushDiff, diffs, effects, warnings, actions, logEntries, sep } = ctx;
  const roomId = String(params.roomId || '').trim();
  const incenseItem = params.incenseItem === 'sleep_incense' ? 'sleep_incense' : 'aphro_incense';
  const pullIds = Array.isArray(params.pullActorIds)
    ? params.pullActorIds.filter(k => k && k !== 'pc' && (r.heroines?.[k] || (r.men?.[k] && !r.men[k].gone)))
    : [];
  const applyToOccupants = params.applyToOccupants !== false;
  const writeDrugLog = Boolean(params.writeDrugLog);

  if (!roomId) {
    warnings.push(L('influence.ws.warn_no_room'));
    return { valid: false, diffs, effects, warnings, actions, logEntries };
  }

  const roomLabel = _formatWorkshopRoomLabel(roomId);
  const curIncense = r.flags?.incense?.[roomId] || null;
  if (curIncense) {
    const oldLbl = L(`item.${curIncense.item}`);
    warnings.push(L('influence.ws.warn_incense_overwrite', {
      room: roomLabel,
      item: (oldLbl && oldLbl !== `item.${curIncense.item}`) ? oldLbl : curIncense.item
    }));
  }

  // 1) 選填：將指定角色先移入目標房間
  pullIds.forEach(charKey => {
    const curRoom = r.heroines?.[charKey] ? r.heroines[charKey].room : r.men?.[charKey]?.room;
    if (curRoom !== roomId) {
      pushDiff(`${fmtMacroActor(charKey)} · ${L('ov.status.th_room')}`, _formatWorkshopRoomLabel(curRoom), roomLabel, L('common.param_prefix', { param: r.heroines?.[charKey] ? `heroines.${charKey}.room` : `men.${charKey}.room` }));
      actions.push({ type: 'move_char', key: charKey, room: roomId });
    }
  });

  // 2) 計算最終房內所有非主角、在場對象
  const baseOcc = _getRoomNonPcOccupants(roomId, r);
  const finalOccSet = new Set(baseOcc);
  pullIds.forEach(k => finalOccSet.add(k));
  const finalOcc = Array.from(finalOccSet);

  const hitList = applyToOccupants ? [...finalOcc] : [];
  const dosedList = (applyToOccupants && incenseItem === 'sleep_incense') ? [...finalOcc] : [];
  const nextIncenseObj = {
    dosed: dosedList,
    hit: hitList,
    item: incenseItem,
    stamp: `${curDay}:${curSlotStr}`
  };

  const itemDisp = L(`item.${incenseItem}`);
  const curDesc = curIncense
    ? `${(L(`item.${curIncense.item}`) !== `item.${curIncense.item}` ? L(`item.${curIncense.item}`) : curIncense.item)} (${curIncense.stamp || '?'})`
    : L('common.none');
  pushDiff(
    `🕯️ ${roomLabel}`,
    curDesc,
    `${itemDisp} (Day ${curDay} · ${L(`slot.${curSlotStr}`)})`,
    L('common.param_prefix', { param: `flags.incense.${roomId}` })
  );
  actions.push({ type: 'set_incense', roomId, value: nextIncenseObj });

  // 3) 依實機機制對房內角色套用連動效果
  if (applyToOccupants && finalOcc.length > 0) {
    const alreadyAphro = [];
    let hasManSleepNote = false;

    if (incenseItem === 'aphro_incense') {
      effects.push(L('influence.ws.eff_incense_aphro_struct', { n: hitList.length }));
    } else {
      effects.push(L('influence.ws.eff_incense_sleep_struct', { n: dosedList.length }));
    }

    finalOcc.forEach(charKey => {
      const h = r.heroines?.[charKey];
      const m = (!h && r.men?.[charKey] && !r.men[charKey].gone) ? r.men[charKey] : null;
      const actorName = fmtMacroActor(charKey);

      if (incenseItem === 'aphro_incense') {
        if (h) {
          const curDrugs = Array.isArray(h.self?.drugs) ? h.self.drugs : [];
          if (curDrugs.includes('aphro')) {
            alreadyAphro.push(actorName);
          } else {
            const curLust = Number(h.self?.lust ?? 0);
            const delta = getHeroineAphroLustDelta(h);
            const nextLust = Math.min(100, curLust + delta);
            pushDiff(`${actorName} · ${L('item.aphro')}`, L('common.no'), L('common.yes'), L('common.param_prefix', { param: `heroines.${charKey}.self.drugs` }));
            pushDiff(`${actorName} · ${L('stat.lust')}`, curLust, `${nextLust} (+${delta})`, L('common.param_prefix', { param: `heroines.${charKey}.self.lust` }));
            actions.push({ type: 'hero_add_drug', key: charKey, drug: 'aphro' });
            actions.push({ type: 'hero_set_lust', key: charKey, val: nextLust });
            if (writeDrugLog) {
              logEntries.push({ day: curDay, drug: 'aphro', id: charKey, slot: curSlotIdx, via: 'incense' });
            }
          }
        } else if (m) {
          const curLust = Number(m.lust ?? 0);
          const nextLust = Math.min(100, curLust + 40);
          pushDiff(`${actorName} · ${L('stat.lust')}`, curLust, `${nextLust} (+40)`, L('common.param_prefix', { param: `men.${charKey}.lust` }));
          actions.push({ type: 'man_set_lust', key: charKey, val: nextLust });
          if (writeDrugLog) {
            logEntries.push({ day: curDay, drug: 'aphro', id: charKey, slot: curSlotIdx, via: 'incense' });
          }
        }
      } else {
        if (h) {
          const curSD = Boolean(h.pack?.noncon?.sleep_drug);
          const curAs = Boolean(h.self?.asleep);
          pushDiff(`${actorName} · ${L('stat.sleep_drug')}`, curSD ? L('common.yes') : L('common.no'), L('common.yes'), L('common.param_prefix', { param: `heroines.${charKey}.pack.noncon.sleep_drug` }));
          pushDiff(`${actorName} · ${L('hero.flag.asleep')}`, curAs ? L('common.yes') : L('common.no'), L('common.yes'), L('common.param_prefix', { param: `heroines.${charKey}.self.asleep` }));
          actions.push({ type: 'hero_sleep_instant', key: charKey });
          if (writeDrugLog) {
            logEntries.push({ day: curDay, drug: 'sleep', id: charKey, slot: curSlotIdx, via: 'incense' });
          }
        } else if (m) {
          hasManSleepNote = true;
          const curSD = Boolean(m.pack?.noncon?.sleep_drug);
          pushDiff(`${actorName} · ${L('stat.sleep_drug')}`, curSD ? L('common.yes') : L('common.no'), L('common.yes'), L('common.param_prefix', { param: `men.${charKey}.pack.noncon.sleep_drug` }));
          actions.push({ type: 'man_sleep_drug', key: charKey, val: true });
          if (writeDrugLog) {
            logEntries.push({ day: curDay, drug: 'sleep', id: charKey, slot: curSlotIdx, via: 'incense' });
          }
        }
      }
    });

    if (alreadyAphro.length > 0) {
      effects.push(L('influence.ws.eff_already_aphro', { list: alreadyAphro.join(sep) }));
    }
    if (hasManSleepNote) {
      warnings.push(L('influence.ws.warn_man_sleep_noop'));
    }
  } else if (finalOcc.length === 0) {
    effects.push(L('influence.ws.eff_incense_empty_room'));
  }

  if (logEntries.length > 0) {
    effects.push(L('influence.ws.eff_append_log', { n: logEntries.length }));
  }

  return { valid: true, diffs, effects, warnings, actions, logEntries, finalOcc };
}

// 模式 3：🧹 解除角色藥效狀態
function _buildDrugWorkshopClearPlan(params, ctx) {
  const { r, pushDiff, diffs, effects, warnings, actions, logEntries } = ctx;
  const rawTargets = Array.isArray(params.targetIds) ? params.targetIds.filter(Boolean) : [];
  const clr = params.clearOpts || { aphro: true, ovul: true, sleep: true, nap: true, sedative: true, stamina: true };

  if (rawTargets.length === 0) {
    warnings.push(L('influence.ws.warn_no_target'));
    return { valid: false, diffs, effects, warnings, actions, logEntries };
  }

  rawTargets.forEach(charKey => {
    const isPc = charKey === 'pc';
    const h = !isPc ? r.heroines?.[charKey] : null;
    const m = (!isPc && !h && r.men?.[charKey] && !r.men[charKey].gone) ? r.men[charKey] : null;
    const actorName = fmtMacroActor(charKey);

    if (isPc) {
      if (clr.stamina && r.pc.stamina_day !== undefined) {
        pushDiff(`${actorName} · ${L('pc.field.stamina_day')}`, `Day ${r.pc.stamina_day}`, L('common.none'), L('common.param_prefix', { param: 'pc.stamina_day' }));
        actions.push({ type: 'pc_clear_stamina' });
      }
      return;
    }

    if (h) {
      const curDrugs = Array.isArray(h.self?.drugs) ? h.self.drugs : [];
      if (clr.aphro && curDrugs.includes('aphro')) {
        pushDiff(`${actorName} · ${L('item.aphro')}`, L('common.yes'), L('common.no'), L('common.param_prefix', { param: `heroines.${charKey}.self.drugs` }));
        actions.push({ type: 'hero_rem_drug', key: charKey, drug: 'aphro' });
      }
      if (clr.ovul && curDrugs.includes('ovul')) {
        pushDiff(`${actorName} · ${L('item.ovul')}`, L('common.yes'), L('common.no'), L('common.param_prefix', { param: `heroines.${charKey}.self.drugs` }));
        actions.push({ type: 'hero_rem_drug', key: charKey, drug: 'ovul' });
      }
      if (clr.sleep && (h.pack?.noncon?.sleep_drug || h.self?.asleep)) {
        if (h.pack?.noncon?.sleep_drug) {
          pushDiff(`${actorName} · ${L('stat.sleep_drug')}`, L('common.yes'), L('common.no'), L('common.param_prefix', { param: `heroines.${charKey}.pack.noncon.sleep_drug` }));
        }
        if (h.self?.asleep) {
          pushDiff(`${actorName} · ${L('hero.flag.asleep')}`, L('common.yes'), L('common.no'), L('common.param_prefix', { param: `heroines.${charKey}.self.asleep` }));
        }
        actions.push({ type: 'hero_clear_sleep', key: charKey });
      }
      if (clr.nap && Number(h.pack?.noncon?.nap_day ?? -1) >= 0) {
        pushDiff(`${actorName} · ${L('hero.field.nap_day')}`, `Day ${h.pack.noncon.nap_day}`, L('common.none'), L('common.param_prefix', { param: `heroines.${charKey}.pack.noncon.nap_day` }));
        actions.push({ type: 'hero_clear_nap', key: charKey });
      }
      return;
    }

    if (m) {
      if (clr.sedative && Number(m.numbed_day ?? -1) >= 0) {
        pushDiff(`${actorName} · ${L('man.field.numbed_day')}`, `Day ${m.numbed_day}`, L('common.none'), L('common.param_prefix', { param: `men.${charKey}.numbed_day` }));
        actions.push({ type: 'man_clear_sedative', key: charKey });
      }
      if (clr.stamina && m.stamina_day !== undefined) {
        pushDiff(`${actorName} · ${L('man.field.stamina_day')}`, `Day ${m.stamina_day}`, L('common.none'), L('common.param_prefix', { param: `men.${charKey}.stamina_day` }));
        actions.push({ type: 'man_clear_stamina', key: charKey });
      }
      if (clr.sleep && m.pack?.noncon?.sleep_drug) {
        pushDiff(`${actorName} · ${L('stat.sleep_drug')}`, L('common.yes'), L('common.no'), L('common.param_prefix', { param: `men.${charKey}.pack.noncon.sleep_drug` }));
        actions.push({ type: 'man_sleep_drug', key: charKey, val: false });
      }
    }
  });

  return { valid: actions.length > 0, diffs, effects, warnings, actions, logEntries };
}

const DRUG_WORKSHOP_PLANNERS = {
  apply_drug: _buildDrugWorkshopApplyPlan,
  place_incense: _buildDrugWorkshopIncensePlan,
  clear_status: _buildDrugWorkshopClearPlan
};

function buildDrugWorkshopPlan(params, root = saveData) {
  const r = root || saveData;
  const diffs = [];
  const effects = [];
  const warnings = [];
  const actions = [];
  const logEntries = [];
  const sep = _getScenarioListSep();

  if (!r || !r.pc || !params) {
    return { valid: false, diffs, effects, warnings, actions, logEntries };
  }

  const curDay = Number(r.day) || 1;
  const curSlotStr = DRUG_WORKSHOP_SLOT_KEYS.includes(String(r.slot || '')) ? String(r.slot) : 'early';
  const curSlotIdx = Math.max(0, DRUG_WORKSHOP_SLOT_KEYS.indexOf(curSlotStr));

  const pushDiff = (label, curVal, nextVal, tip = '') => {
    if (String(curVal) !== String(nextVal)) {
      diffs.push({ label, cur: String(curVal), next: String(nextVal), tip: tip || '' });
    }
  };

  const mode = params.mode || 'apply_drug';
  const planner = DRUG_WORKSHOP_PLANNERS[mode];
  if (typeof planner !== 'function') {
    return { valid: false, diffs, effects, warnings, actions, logEntries };
  }
  return planner(params, {
    r, curDay, curSlotStr, curSlotIdx, pushDiff, diffs, effects, warnings, actions, logEntries, sep
  });
}

function applyDrugWorkshopPlan(params, displayLabel = '') {
  if (!saveData) return false;
  const plan = buildDrugWorkshopPlan(params, saveData);
  if (!plan.valid) return false;

  lastMacroSnapshot = structuredClone(saveData);
  lastMacroLabel = displayLabel || L('influence.ws.undo_default_lbl');

  const ensureHeroSelf = (hk) => {
    const h = saveData.heroines?.[hk];
    if (!h) return null;
    if (!h.self || typeof h.self !== 'object') h.self = {};
    return h.self;
  };
  const ensureHeroNoncon = (hk) => {
    const h = saveData.heroines?.[hk];
    if (!h) return null;
    if (!h.pack || typeof h.pack !== 'object') h.pack = {};
    if (!h.pack.noncon || typeof h.pack.noncon !== 'object') h.pack.noncon = {};
    return h.pack.noncon;
  };
  const ensureManNoncon = (mk) => {
    const m = saveData.men?.[mk];
    if (!m) return null;
    if (!m.pack || typeof m.pack !== 'object') m.pack = {};
    if (!m.pack.noncon || typeof m.pack.noncon !== 'object') m.pack.noncon = {};
    return m.pack.noncon;
  };

  plan.actions.forEach(act => {
    switch (act.type) {
      case 'hero_add_drug': {
        const s = ensureHeroSelf(act.key);
        if (!s) break;
        if (!Array.isArray(s.drugs)) s.drugs = [];
        if (!s.drugs.includes(act.drug)) s.drugs.push(act.drug);
        break;
      }
      case 'hero_rem_drug': {
        const s = saveData.heroines?.[act.key]?.self;
        if (s && Array.isArray(s.drugs)) {
          s.drugs = s.drugs.filter(d => d !== act.drug);
        }
        break;
      }
      case 'hero_set_lust': {
        const s = ensureHeroSelf(act.key);
        if (s) s.lust = act.val;
        break;
      }
      case 'hero_sleep_instant': {
        const nc = ensureHeroNoncon(act.key);
        const s = ensureHeroSelf(act.key);
        if (nc) nc.sleep_drug = true;
        if (s) s.asleep = true;
        break;
      }
      case 'hero_sleep_nap': {
        const nc = ensureHeroNoncon(act.key);
        if (nc) nc.nap_day = act.day;
        break;
      }
      case 'hero_clear_sleep': {
        const h = saveData.heroines?.[act.key];
        if (h?.pack?.noncon && Object.prototype.hasOwnProperty.call(h.pack.noncon, 'sleep_drug')) {
          h.pack.noncon.sleep_drug = false;
        }
        if (h?.self && Object.prototype.hasOwnProperty.call(h.self, 'asleep')) {
          h.self.asleep = false;
        }
        break;
      }
      case 'hero_clear_nap': {
        const h = saveData.heroines?.[act.key];
        if (h?.pack?.noncon && Object.prototype.hasOwnProperty.call(h.pack.noncon, 'nap_day')) {
          h.pack.noncon.nap_day = -1;
        }
        break;
      }
      case 'man_set_lust': {
        const m = saveData.men?.[act.key];
        if (m) m.lust = act.val;
        break;
      }
      case 'man_sleep_drug': {
        if (act.val) {
          const nc = ensureManNoncon(act.key);
          if (nc) nc.sleep_drug = true;
        } else if (saveData.men?.[act.key]?.pack?.noncon) {
          saveData.men[act.key].pack.noncon.sleep_drug = false;
        }
        break;
      }
      case 'man_sedative': {
        const m = saveData.men?.[act.key];
        if (m) m.numbed_day = act.day;
        break;
      }
      case 'man_clear_sedative': {
        const m = saveData.men?.[act.key];
        if (m) m.numbed_day = -1;
        break;
      }
      case 'man_clear_target': {
        const m = saveData.men?.[act.key];
        if (m) m.target = '';
        break;
      }
      case 'man_stamina': {
        const m = saveData.men?.[act.key];
        if (m) {
          m.stamina_day = act.day;
          m.lust = act.lust;
        }
        break;
      }
      case 'man_clear_stamina': {
        const m = saveData.men?.[act.key];
        if (m) delete m.stamina_day;
        break;
      }
      case 'pc_stamina': {
        if (saveData.pc) saveData.pc.stamina_day = act.day;
        break;
      }
      case 'pc_clear_stamina': {
        if (saveData.pc) delete saveData.pc.stamina_day;
        break;
      }
      case 'move_char': {
        if (act.key === 'pc' && saveData.pc) {
          saveData.pc.room = act.room;
        } else if (saveData.heroines?.[act.key]) {
          saveData.heroines[act.key].room = act.room;
        } else if (saveData.men?.[act.key]) {
          saveData.men[act.key].room = act.room;
        }
        break;
      }
      case 'set_incense': {
        if (!saveData.flags || typeof saveData.flags !== 'object') saveData.flags = {};
        if (!saveData.flags.incense || typeof saveData.flags.incense !== 'object') saveData.flags.incense = {};
        saveData.flags.incense[act.roomId] = structuredClone(act.value);
        break;
      }
      default:
        break;
    }
  });

  if (plan.logEntries.length > 0 && saveData.pc) {
    if (!Array.isArray(saveData.pc.drug_log)) saveData.pc.drug_log = [];
    plan.logEntries.forEach(entry => {
      const rec = { day: entry.day, drug: entry.drug, id: entry.id, slot: entry.slot };
      if (entry.via) rec.via = entry.via;
      saveData.pc.drug_log.push(rec);
    });
  }

  macroPostApplyDirty = false;
  notifyDataChanged({ fromMacro: true });
  return true;
}
