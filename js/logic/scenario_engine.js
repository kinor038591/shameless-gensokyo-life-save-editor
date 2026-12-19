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
    affection: 100,
    mood: 80,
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
    affection: 100,
    mood: 80,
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
    mode: 'history_only'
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
    residuals: true
  },
  depart_man: {
    mKey: ''
  },
  daily_event: {
    targetMode: 'next',        // 'today' | 'next'
    eventId: 'banquet',        // 'sale' | 'banquet' | 'heat'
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

// 只持久化通用數值／開關偏好，不儲存特定存檔的角色 ID
const MACRO_PERSIST_KEYS = {
  lover:         ['affection', 'mood', 'isPublic', 'clearNegative', 'syncHousing', 'pcRoom', 'addFirstKiss', 'addFirstSex', 'firstSexIntensity'],
  pregnancy:     ['days', 'notifyState', 'alsoLover', 'conceiveMode', 'unawareMethod'],
  ntr_fall:      ['stage', 'affection', 'dev', 'surpass', 'lodgeWith', 'boostCounts'],
  harem:         ['affection', 'mood', 'isPublic', 'syncIntimacy', 'intimacyVal'],
  starter_boost: ['boostMoney', 'money', 'boostStats', 'statRank', 'apOverride', 'unlockUpgrades', 'boostItems', 'giveTools', 'giveDrugs', 'giveConsumables', 'giveGifts', 'itemQtyOverride'],
  caught_drama:  ['nextRelation', 'addIntel', 'setCheatOpen', 'dropMood', 'maxHostility'],
  housing:       ['mode', 'targetRoom', 'moveNow', 'syncRelation', 'boostIntimacy', 'clearOwnRoom'],
  pure_reset:    ['mode'],
  peace_reset:   ['menHostility', 'heroNegative', 'debts', 'residuals'],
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

// B3-ENH-01：複用 createDefaultHeroineSideForNewMan 基底補齊缺鍵（維持完整 Save v52 side 結構）
function ensureMacroSide(hObj, actorKey, hKey = '') {
  if (!hObj.sides) hObj.sides = {};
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
  if (!hObj.sides[actorKey]) {
    hObj.sides[actorKey] = {
      ...base,
      avoid_until: 0,
      waver_to: '',
      how: ''
    };
  } else {
    const s = hObj.sides[actorKey];
    Object.entries(base).forEach(([bk, bv]) => {
      if (s[bk] === undefined) s[bk] = structuredClone(bv);
    });
  }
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

function clampMacroPregDays(v) {
  const n = Number(v);
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(13, Math.floor(n)));
}

function stripMacroKeySuffix(str) {
  return String(str || '').replace(/\s*\([a-z0-9_.]+\)\s*$/i, '').trim();
}

function resolveMacroPregDayPair(p, curDay = 1) {
  const cd = Number(curDay) || 1;
  const minCDay = cd - 13;
  const maxCDay = cd;
  const fallbackDays = clampMacroPregDays(p?.days);
  const rawC = Number(p?.conceivedDay);
  const cDay = Number.isFinite(rawC)
    ? Math.max(minCDay, Math.min(maxCDay, Math.floor(rawC)))
    : (cd - fallbackDays);
  const days = clampMacroPregDays(cd - cDay);
  return { days, cDay, minCDay, maxCDay };
}

function evalMacroHeroineDangerOnDay(hObj, targetDay, curDay = 1) {
  if (!hObj?.self) return null;
  const cd = Number(curDay) || 1;
  const minDay = cd - 13;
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

  // 嚴格於 [curDay - 13, curDay] 內尋找最近危險日，確保對應懷孕天數恆落於 0–13 天
  let nearestDay = null;
  let bestDist = Infinity;
  for (let cand = minDay; cand <= maxDay; cand++) {
    const candDays = cd - cand;
    if (candDays < 0 || candDays > 13) continue;
    if (remOn(cand) !== 0) continue;
    const dist = Math.abs(cand - d);
    if (dist < bestDist || (dist === bestDist && (nearestDay === null || cand > nearestDay))) {
      bestDist = dist;
      nearestDay = cand;
    }
  }
  const nearestDays = nearestDay !== null ? clampMacroPregDays(cd - nearestDay) : null;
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

// 計算預覽差異清單（純唯讀模擬，不複製整個存檔）
function buildMacroPreviewPlan(macroId, p) {
  const diffs = [];
  const effects = [];

  const pushDiff = (label, curVal, nextVal) => {
    if (String(curVal) !== String(nextVal)) {
      diffs.push({ label, cur: fmtMacroVal(curVal), next: fmtMacroVal(nextVal) });
    }
  };

  if (!saveData) return { diffs, effects, valid: false };

  // 1) 確立戀人關係
  if (macroId === 'lover') {
    const h = saveData.heroines?.[p.hKey];
    if (!h || !p.actor) return { diffs, effects, valid: false };
    const hName = getHeroineName(p.hKey, true);
    const aName = fmtMacroActor(p.actor);
    const s = h.sides?.[p.actor] || {};

    pushDiff(`${hName} × ${aName}｜${L('rel.relation')}`, fmtMacroRel(s.relation || 'stranger'), fmtMacroRel('lover'));
    pushDiff(`${hName} ➔ ${aName}｜${L('scenario.lbl.aff')}`, Number(s.affection ?? 0), Number(p.affection));
    pushDiff(`${hName} ➔ ${aName}｜${L('scenario.lbl.mood')}`, Number(s.mood ?? 50), Number(p.mood));
    pushDiff(`${hName} × ${aName}｜${L('side.flag.is_public')}`, Boolean(s.is_public), Boolean(p.isPublic));

    if (p.actor !== 'pc' && saveData.men?.[p.actor]) {
      const mAff = Number(saveData.men[p.actor].affection?.[p.hKey] ?? 0);
      pushDiff(`${aName} ➔ ${hName}｜${L('scenario.lbl.aff')}`, mAff, 100);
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

  // 2) 懷孕（0–13 天，受孕日開放 <= 0 並支援非危險日週期提醒與候選人預覽）
  if (macroId === 'pregnancy') {
    const h = saveData.heroines?.[p.hKey];
    if (!h) return { diffs, effects, valid: false };
    const hName = getHeroineName(p.hKey, true);
    const preg = h.self?.pregnancy || {};
    const curDay = Number(saveData.day) || 1;
    const { days, cDay } = resolveMacroPregDayPair(p, curDay);
    const nextKnown = days >= 7;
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

    const dangerInfo = evalMacroHeroineDangerOnDay(h, cDay, curDay);
    if (!isOvulMode && dangerInfo && !dangerInfo.isDanger) {
      const actorDisp = !isUnknownBelieves ? fmtMacroActor(p.believesActor) : fmtMacroActor(p.byActor);
      const effNonDangerLoc = L('scenario.eff.preg_non_danger_force', {
        hero: hName,
        day: cDay,
        rem: dangerInfo.rem,
        actor: actorDisp
      });
      effects.push((effNonDangerLoc && effNonDangerLoc !== 'scenario.eff.preg_non_danger_force')
        ? effNonDangerLoc
        : `⚠️ Day ${cDay} 非【${hName}】危險日週期（尚餘 ${dangerInfo.rem} 天），維持一般內射將強制寫入危險日記錄，並於滿 7 天時依設定強制加入懷孕候選人名單。`);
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
          list: conflictListStr
        });
        effects.push((rwLoc && rwLoc !== 'scenario.eff.preg_rewrite_condom')
          ? rwLoc
          : `🌀 認知改寫：將受孕窗口（Day ${minW}～${maxW}）內 ${conflictLogs.length} 筆他方有意識內射／外射紀錄（${conflictListStr}）改記為「戴套 (condom)」，保留互動紀錄且避免滿 7 天時混入生父候選`);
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
  if (macroId === 'ntr_fall') {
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

    if (isFallen && p.intruder !== 'pc' && saveData.men?.[p.intruder]) {
      const mAff = Number(saveData.men[p.intruder].affection?.[p.hKey] ?? 0);
      pushDiff(`${iName} ➔ ${hName}｜${L('scenario.lbl.aff')}`, mAff, 100);
    }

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
  if (macroId === 'harem') {
    const picked = (p.heroines || []).filter(k => saveData.heroines?.[k]);
    if (!p.actor || picked.length < 2) return { diffs, effects, valid: false };
    const aName = fmtMacroActor(p.actor);

    picked.forEach(hKey => {
      const h = saveData.heroines[hKey];
      const hName = getHeroineName(hKey, true);
      const s = h.sides?.[p.actor] || {};
      pushDiff(`${hName} × ${aName}｜${L('rel.relation')}`, fmtMacroRel(s.relation || 'stranger'), fmtMacroRel('lover'));
      pushDiff(`${hName} ➔ ${aName}｜${L('scenario.lbl.aff')}`, Number(s.affection ?? 0), Number(p.affection));
      pushDiff(`${hName} ➔ ${aName}｜${L('scenario.lbl.mood')}`, Number(s.mood ?? 50), Number(p.mood));
      pushDiff(`${hName} × ${aName}｜${L('side.flag.is_public')}`, Boolean(s.is_public), Boolean(p.isPublic));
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
  if (macroId === 'starter_boost') {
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
      const curTitles = new Set(saveData.titles_open || []);
      const missingTitles = Object.values(ESTATE_UPGRADE_TITLE_MAP || {}).filter(tId => !curTitles.has(tId));
      if (missingTitles.length > 0) {
        effects.push(L('scenario.eff.unlock_estate_titles', { n: missingTitles.length }));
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
  if (macroId === 'caught_drama') {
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
  if (macroId === 'pure_reset') {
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
    }
    return { diffs, effects, valid: true };
  }

  // 8) 入住與同居安排（含主角 room_pc／宅邸獨立房／女角×女角同居／房客 lodge_with／退房）
  if (macroId === 'housing') {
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
        const mAff = Number(man.affection?.[p.hKey] ?? 0);
        if (mAff < 80) {
          pushDiff(`${mName} ➔ ${hName}｜${L('scenario.lbl.aff')}`, mAff, 80);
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
  if (macroId === 'peace_reset') {
    const anyOn = p.menHostility || p.heroNegative || p.debts || p.residuals;
    if (!anyOn) return { diffs, effects, valid: false };
    if (p.menHostility) effects.push(L('scenario.eff.peace_men'));
    if (p.heroNegative) effects.push(L('scenario.eff.peace_hero'));
    if (p.debts) effects.push(L('scenario.eff.peace_debts'));
    if (p.residuals) effects.push(L('scenario.eff.peace_residuals'));
    return { diffs, effects, valid: true };
  }

  // 10) 請離房客（請出幻想鄉；決策 3，完全對齊 save_23 -> 24 實測鍵位）
  if (macroId === 'depart_man') {
    if (!p?.mKey) return { diffs, effects, valid: false };
    const impact = (typeof inspectManDepartureImpact === 'function')
      ? inspectManDepartureImpact(p.mKey, saveData)
      : { ok: false };
    if (!impact.ok) return { diffs, effects, valid: false };

    const sep = _getScenarioListSep();
    const mName = impact.name;
    const goneLblLoc = L('scenario.depart.lbl_gone');
    const goneLbl = (goneLblLoc && goneLblLoc !== 'scenario.depart.lbl_gone') ? goneLblLoc : '已離開 (gone)';
    pushDiff(`${mName}｜${goneLbl}`, false, true);

    if (impact.prevRoom) {
      pushDiff(`${mName}｜${L('map_ui.th_own_room')}`, fmtMacroRoom(impact.prevRoom), L('common.none'));
    }
    if (impact.prevCurrentRoom) {
      pushDiff(`${mName}｜${L('ov.status.th_room')}`, fmtMacroRoom(impact.prevCurrentRoom), L('common.none'));
    }
    if (impact.prevTarget) {
      const targetLblLoc = L('man.field.target');
      const targetLbl = (targetLblLoc && targetLblLoc !== 'man.field.target') ? targetLblLoc : '攻略目標';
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

  if (macroId === 'daily_event') {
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

    if (mode === 'today') {
      const curStr = curTodayId
        ? ((typeof getDailyEventDef === 'function') ? getDailyEventDef(curTodayId).label : curTodayId)
        : L('common.none');
      pushDiff('flags.today_event', curStr, `${evDef.icon} ${evDef.label}`);
      if (curNextObj?.id && Number(curNextObj.day) <= curDay) {
        const oldNDef = (typeof getDailyEventDef === 'function') ? getDailyEventDef(curNextObj.id) : { label: curNextObj.id };
        pushDiff('flags.next_event', `Day ${curNextObj.day} ${oldNDef.label}`, L('common.none'));
      }
    } else {
      const oldNLabel = curNextObj?.id
        ? ((typeof getDailyEventDef === 'function') ? getDailyEventDef(curNextObj.id).label : curNextObj.id)
        : '';
      const curStr = curNextObj?.id ? `Day ${curNextObj.day ?? '?'} ${oldNLabel}` : L('common.none');
      pushDiff('flags.next_event', curStr, `Day ${targetDay} ${evDef.icon} ${evDef.label}`);
    }

    if (useGuests && guests.length > 0) {
      const prevIds = Array.isArray(saveData.flags?.banquet_guests?.ids) ? saveData.flags.banquet_guests.ids : [];
      const prevDay = saveData.flags?.banquet_guests?.day;
      const prevStr = prevIds.length
        ? `${prevDay ? `Day ${prevDay}: ` : ''}${prevIds.map(k => getHeroineName(k, true)).join(sep)}`
        : L('common.none');
      const nextStr = `Day ${targetDay}: ${guests.map(k => getHeroineName(k, true)).join(sep)}`;
      pushDiff('flags.banquet_guests', prevStr, nextStr);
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
        return `${dc.ownerName}×${hTxt}(Day ${dc.day} ${slotTxt}${dc.severity === 'high' ? '·高衝突' : ''})`;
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
      const liveStr = conflicts.liveConflicts.map(lc => `${fmtMacroActor(lc.actorKey)}×${fmtMacroActor(lc.heroKey)}(${lc.kind === 'ongoing_sex' ? '親密中' : '約會中'})`).join(sep);
      const lwLoc = L('scenario.eff.event_live_warn', { list: liveStr });
      effects.push((lwLoc && lwLoc !== 'scenario.eff.event_live_warn')
        ? lwLoc
        : `⚠️ 今日現場仍有進行中互動：${liveStr}（不會強制中斷，請留意事件順序）`);
    }

    if (conflicts.guestWarnings.length > 0) {
      const reasonMap = { asleep: '熟睡中', dead_drunk: '醉倒中', near_birth: '臨近預產期', leaving: '準備離開' };
      const gwStr = conflicts.guestWarnings.map(g => `${getHeroineName(g.hKey, true)}(${g.reasons.map(r => reasonMap[r] || r).join('/')})`).join(sep);
      const gwLoc = L('scenario.eff.event_guest_warn', { list: gwStr });
      effects.push((gwLoc && gwLoc !== 'scenario.eff.event_guest_warn')
        ? gwLoc
        : `⚠️ 宴會賓客狀態提醒：${gwStr}`);
    }

    return { diffs, effects, conflicts, valid: true };
  }

  return { diffs, effects, valid: false };
}

// 實際套用劇本並自動建立單步復原快照
function applyScenarioMacro(macroId, p, displayLabel) {
  if (!saveData) return false;
  const plan = buildMacroPreviewPlan(macroId, p);
  if (!plan.valid) return false;

  lastMacroSnapshot = structuredClone(saveData);
  lastMacroLabel = displayLabel || macroId;
  const curDay = Number(saveData.day) || 1;

  if (macroId === 'lover') {
    const h = saveData.heroines[p.hKey];
    const s = ensureMacroSide(h, p.actor, p.hKey);
    const prevPublic = Boolean(s.is_public);
    setMacroLoverRelation(s, p.actor, curDay);
    s.affection = Number(p.affection);
    s.mood = Number(p.mood);
    s.is_public = Boolean(p.isPublic);
    if (s.is_public || prevPublic !== s.is_public) {
      syncPublicLoverKnowledge(p.hKey, p.actor, s.is_public);
    }

    if (p.actor !== 'pc' && saveData.men?.[p.actor]) {
      if (!saveData.men[p.actor].affection) saveData.men[p.actor].affection = {};
      saveData.men[p.actor].affection[p.hKey] = 100;
    }

    if (p.clearNegative) {
      s.disdain = false; s.foul = false; s.cheat_open = false; s.last_dumped = false;
      s.avoid_until = 0; s.remembered_assaults = 0; s.remembered_coercions = 0;
      s.jealous_days = 0; s.atone_days = 0; s.low_mood_days = 0; s.mood_block_days = 0;
      if (h.self) { h.self.spite_days = 0; h.self.heartbroken_days = 0; }
      if (h.leaving && typeof h.leaving === 'object') h.leaving = {};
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
  } else if (macroId === 'pregnancy') {
    const h = saveData.heroines[p.hKey];
    if (!h.self) h.self = {};
    if (!h.self.pregnancy) h.self.pregnancy = {};
    const { days, cDay } = resolveMacroPregDayPair(p, curDay);
    const nextKnown = days >= 7;
    const isUnknownBelieves = !p.believesActor || p.believesActor === 'unknown';
    const notifyState = p.notifyState === 'told' ? 'told' : 'reveal';
    const nextReveal = nextKnown && !isUnknownBelieves && notifyState === 'reveal';
    const nextTold = nextKnown && !isUnknownBelieves && notifyState === 'told';
    const knownDay = Math.max(1, Math.min(curDay, cDay + 7));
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
        if (p.believesActor !== 'pc' && saveData.men?.[p.believesActor]) {
          if (!saveData.men[p.believesActor].affection) saveData.men[p.believesActor].affection = {};
          saveData.men[p.believesActor].affection[p.hKey] = 100;
        }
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
  } else if (macroId === 'ntr_fall') {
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
      if (p.intruder !== 'pc' && saveData.men?.[p.intruder]) {
        if (!saveData.men[p.intruder].affection) saveData.men[p.intruder].affection = {};
        saveData.men[p.intruder].affection[p.hKey] = 100;
        if (p.lodgeWith) {
          h.lodge_with = p.intruder;
          if (typeof checkoutHeroineRoom === 'function') {
            checkoutHeroineRoom(p.hKey, { clearLodgeWith: false, moveToHome: false });
          } else {
            if (saveData.own_rooms?.[p.hKey]) delete saveData.own_rooms[p.hKey];
            if (typeof reconcileFullHouseTitle === 'function') reconcileFullHouseTitle(saveData, initialSaveData);
          }
          if (saveData.men[p.intruder].own_room) h.room = saveData.men[p.intruder].own_room;
        }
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
  } else if (macroId === 'harem') {
    const picked = (p.heroines || []).filter(k => saveData.heroines?.[k]);
    picked.forEach(hKey => {
      const h = saveData.heroines[hKey];
      const s = ensureMacroSide(h, p.actor, hKey);
      const prevPublic = Boolean(s.is_public);
      setMacroLoverRelation(s, p.actor, curDay);
      s.affection = Number(p.affection);
      s.mood = Number(p.mood);
      s.is_public = Boolean(p.isPublic);
      if (s.is_public || prevPublic !== s.is_public) {
        syncPublicLoverKnowledge(hKey, p.actor, s.is_public);
      }

      if (!Array.isArray(s.accepted)) s.accepted = [];
      if (!s.accept_how || typeof s.accept_how !== 'object') s.accept_how = {};
      picked.forEach(otherH => {
        if (otherH === hKey) return;
        if (!s.accepted.includes(otherH)) s.accepted.push(otherH);
        if (!s.accept_how[otherH]) s.accept_how[otherH] = 'smooth';
      });

      if (p.actor !== 'pc' && saveData.men?.[p.actor]) {
        if (!saveData.men[p.actor].affection) saveData.men[p.actor].affection = {};
        saveData.men[p.actor].affection[hKey] = 100;
      }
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
  } else if (macroId === 'starter_boost') {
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
  } else if (macroId === 'caught_drama') {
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
  } else if (macroId === 'pure_reset') {
    const h = saveData.heroines[p.hKey];
    wipeHeroineHistoryScoped(p.hKey, 'ALL', 'both');

    if (p.mode === 'full_factory') {
      if (h.self) {
        h.self.pregnancy = {
          alone: false, aware_forced: false, believes: '', by: '', candidates: [],
          conceived_day: 0, conceived_how: '', days: 0, days_frac: 0, denied: false,
          forced: false, known: false, man_accepts_child: false, reveal: false,
          thought: false, told: false
        };
        h.self.body_lean = '';
        h.self.spite_days = 0;
        h.self.heartbroken_days = 0;
        if (Array.isArray(h.self.drugs)) h.self.drugs = [];
        if (h.self.routine_woke !== undefined) h.self.routine_woke = '';
        delete h.self.report_due;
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
      if (h.leaving && typeof h.leaving === 'object') h.leaving = {};
      if (h.leave_grace_until !== undefined) h.leave_grace_until = -1;
      h.lodge_with = '';
      Object.entries(h.sides || {}).forEach(([aKey, s]) => {
        if (s.is_public) syncPublicLoverKnowledge(p.hKey, aKey, false);
        s.relation = 'stranger'; s.affection = 0; s.mood = 50; s.dev = 0;
        s.is_public = false; s.was_lover = false; s.disdain = false; s.foul = false;
        s.cheat_open = false; s.self_confessed = false; s.last_dumped = false;
        s.avoid_until = 0; s.waver_to = ''; s.ex_reason = ''; s.how = '';
        s.accepted = []; s.accept_how = {};
        s.jealous_days = 0; s.atone_days = 0; s.low_mood_days = 0; s.mood_block_days = 0;
        s.remembered_assaults = 0; s.remembered_coercions = 0;
        s.unaware_sex_count = 0;
        // B3-BUG-01：approach_days 在 Save v52 為字典物件，絕不可覆寫為數字 0
        if (s.approach_days && typeof s.approach_days === 'object' && !Array.isArray(s.approach_days)) {
          s.approach_days = {};
        } else if (typeof s.approach_days === 'number') {
          s.approach_days = 0;
        }
        if (s.keep_man !== undefined) s.keep_man = '';
        if (s.cheat_days && typeof s.cheat_days === 'object' && !Array.isArray(s.cheat_days)) s.cheat_days = {};
        if (s.cheat_ok && typeof s.cheat_ok === 'object' && !Array.isArray(s.cheat_ok)) s.cheat_ok = {};
      });
      Object.values(saveData.men || {}).forEach(m => {
        if (!m) return;
        if (m.affection && Object.prototype.hasOwnProperty.call(m.affection, p.hKey)) {
          m.affection[p.hKey] = 0;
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
    }
  } else if (macroId === 'housing') {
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
          if (!man.affection) man.affection = {};
          man.affection[p.hKey] = Math.max(Number(man.affection[p.hKey] ?? 0), 80);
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
  } else if (macroId === 'peace_reset') {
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
      Object.values(saveData.heroines || {}).forEach(h => {
        if (h.self) {
          h.self.spite_days = 0;
          h.self.heartbroken_days = 0;
          h.self.mark = {};
          h.self.mark_seen = false;
        }
        if (h.leaving && typeof h.leaving === 'object') h.leaving = {};
        if (h.leave_grace_until !== undefined) h.leave_grace_until = -1;
        Object.values(h.sides || {}).forEach(s => {
          s.avoid_until = 0; s.jealous_days = 0; s.atone_days = 0;
          s.low_mood_days = 0; s.mood_block_days = 0;
          s.remembered_assaults = 0; s.remembered_coercions = 0;
          s.disdain = false; s.foul = false;
        });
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
  } else if (macroId === 'depart_man') {
    const res = (typeof departManFromGensokyo === 'function')
      ? departManFromGensokyo(p.mKey, { root: saveData, initRoot: initialSaveData })
      : { ok: false };
    if (!res.ok) {
      resetMacroUndo();
      return false;
    }
  } else if (macroId === 'daily_event') {
    const curDay = Number(saveData.day) || 1;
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

  macroPostApplyDirty = false;
  notifyDataChanged({ fromMacro: true });
  return true;
}