// === 共用遊戲邏輯層（純資料運算與跨角色連動，不依賴特定分頁 UI） ===

// 0. 存檔版本檢查（統一繼承 js/core/core.js APP_VERSION_CONFIG）與動態女主角清單
const MIN_SUPPORTED_SAVE_VERSION = (typeof APP_VERSION_CONFIG !== 'undefined' && Number.isFinite(Number(APP_VERSION_CONFIG.saveMin)))
  ? Number(APP_VERSION_CONFIG.saveMin)
  : 54;
const MAX_VERIFIED_SAVE_VERSION = (typeof APP_VERSION_CONFIG !== 'undefined' && Number.isFinite(Number(APP_VERSION_CONFIG.saveMax)))
  ? Number(APP_VERSION_CONFIG.saveMax)
  : 54;

// Save v54 起正式移除舊稱號欄位 (pc.title / titles_open / title_unread)，全面改由實績 (achievements) 驅動房東等級與心得點數
function hasLegacyTitleSystem(root = saveData) {
  if (!root || typeof root !== 'object') return false;
  if (Array.isArray(root.titles_open) || (root.pc && Object.prototype.hasOwnProperty.call(root.pc, 'title'))) {
    return true;
  }
  const v = Number(root.version);
  return Number.isFinite(v) && v > 0 && v < 54;
}

function getPcSkillLevelsObj(root = saveData, ensureObj = false) {
  if (!root) return {};
  if (ensureObj && (!root.kokoroe_levels || typeof root.kokoroe_levels !== 'object')) {
    root.kokoroe_levels = {};
  }
  return (root.kokoroe_levels && typeof root.kokoroe_levels === 'object') ? root.kokoroe_levels : {};
}

function isLegacySaveVersion(root = saveData) {
  if (!root || root.version === undefined || root.version === null || root.version === '') return false;
  const v = Number(root.version);
  return Number.isFinite(v) && v > 0 && v < MIN_SUPPORTED_SAVE_VERSION;
}

function isHighSaveVersion(root = saveData) {
  if (!root || root.version === undefined || root.version === null || root.version === '') return false;
  const v = Number(root.version);
  return Number.isFinite(v) && v > MAX_VERIFIED_SAVE_VERSION;
}

function getAllHeroineKeys(root = saveData) {
  const r = root || saveData;
  const heroMap = r?.heroines;
  if (!heroMap || typeof heroMap !== 'object') return [];
  if (typeof getAllHeroineIds === 'function') {
    return getAllHeroineIds(r, { presentOnly: true });
  }
  const keys = Object.keys(HEROINE_NAMES || {}).filter(k => Boolean(heroMap[k]));
  Object.keys(heroMap).forEach(k => {
    if (!keys.includes(k)) keys.push(k);
  });
  return keys;
}

function _compareManKeysLogic(a, b) {
  const na = parseInt(String(a).replace(/\D+/g, ''), 10);
  const nb = parseInt(String(b).replace(/\D+/g, ''), 10);
  if (!Number.isNaN(na) && !Number.isNaN(nb) && na !== nb) return na - nb;
  return String(a).localeCompare(String(b));
}

function getActiveManKeys(root = saveData) {
  const r = root || saveData;
  const cmp = (typeof compareManKeys === 'function') ? compareManKeys : _compareManKeysLogic;
  return Object.keys(r?.men || {})
    .filter(k => r.men[k] && !r.men[k].gone)
    .sort(cmp);
}

function getGoneManKeys(root = saveData) {
  const r = root || saveData;
  const cmp = (typeof compareManKeys === 'function') ? compareManKeys : _compareManKeysLogic;
  return Object.keys(r?.men || {})
    .filter(k => Boolean(r.men[k]?.gone))
    .sort(cmp);
}

// 1. 危險日公式（實測驗證：daysLeft = 3 - ((day + cycle_phase) % 4)）
// 預設為自動推算模式；手動校準僅存於當次記憶體，載入新存檔時自動歸回預設自動模式
const DEFAULT_DANGER_CYCLE_TARGET = 3;
let sessionManualCycleMode = false;
let sessionManualCycleTarget = DEFAULT_DANGER_CYCLE_TARGET;
let sessionManualCycleDay = null;

function resetCycleCalibrationToAuto() {
  sessionManualCycleMode = false;
  sessionManualCycleTarget = DEFAULT_DANGER_CYCLE_TARGET;
  sessionManualCycleDay = null;
}

function isCycleManualMode() {
  return Boolean(sessionManualCycleMode);
}

function setCycleManualMode(enabled) {
  sessionManualCycleMode = Boolean(enabled);
  if (!sessionManualCycleMode) {
    sessionManualCycleTarget = DEFAULT_DANGER_CYCLE_TARGET;
    sessionManualCycleDay = null;
  }
}

function getEffectiveDangerCycleTarget() {
  return sessionManualCycleMode ? sessionManualCycleTarget : DEFAULT_DANGER_CYCLE_TARGET;
}

function setManualCycleCalibration(curDay, refPhase, remDays) {
  const d = Number(curDay) || 1;
  const p = Number(refPhase) || 0;
  const r = Number(remDays) || 0;
  sessionManualCycleMode = true;
  sessionManualCycleTarget = (((d + p + r) % 4) + 4) % 4;
  sessionManualCycleDay = d;
}

function getManualCycleCalibrationInfo() {
  if (!sessionManualCycleMode) return null;
  return {
    target: sessionManualCycleTarget,
    baseDay: sessionManualCycleDay,
    isDefaultFormula: sessionManualCycleTarget === DEFAULT_DANGER_CYCLE_TARGET
  };
}

function calcHeroineDangerRemDays(h) {
  if (!h?.self) return null;
  const curDay = Number(saveData?.day) || 1;
  const phase = Number(h.self.cycle_phase) || 0;
  const target = getEffectiveDangerCycleTarget();
  return (((target - (curDay + phase)) % 4) + 4) % 4;
}

function calcPhaseFromDangerRemDays(remDays) {
  const curDay = Number(saveData?.day) || 1;
  const target = getEffectiveDangerCycleTarget();
  return (((target - curDay - Number(remDays)) % 4) + 4) % 4;
}

// 1.12 戰況動作鍵名解析（優先查 lang_*.js 的 ov.chart.act_{key}，確保 oral / cunni / paizuri 等新舊鍵皆正確本地化）
function resolveChartActLabel(actKey) {
  if (!actKey) return '';
  const t = L(`ov.chart.act_${actKey}`);
  if (t && t !== `ov.chart.act_${actKey}`) return t;
  if (typeof getChartActLabel === 'function') return getChartActLabel(actKey);
  return actKey;
}

// 1.13 房客對主角好感狀態分級（ver 0.5/0.51 實測鎖定 5 階：≤-41 討厭 / -40~-1 反感 / 0~39 有距離感 / 40~79 被吸引著 / ≥80 喜歡）
function getManToPcAffTier(val) {
  const n = Number(val) || 0;
  if (n < -40) return { tier: 'hate',    label: L('char.rel.hate_deep') };
  if (n < 0)   return { tier: 'wary',    label: L('char.rel.hate_mild') };
  if (n < 40)  return { tier: 'distant', label: L('ov.m2pc.distant') };
  if (n < 80)  return { tier: 'drawn',   label: L('ov.m2pc.drawn') };
  return { tier: 'love', label: L('ov.m2pc.love') };
}

// 1.15 夜間散步中判定（實測：當日觸發 exhibit_day、全裸且於晚上／深夜；同行帶進密室仍保留，手動脫衣不觸發）
function isHeroineNightStrolling(h) {
  if (!h || !h.self) return false;
  const curDay = Number(saveData?.day) || 1;
  const slot = String(saveData?.slot || '');
  if (slot !== 'night' && slot !== 'late') return false;
  return h.self.clothing === 'nude' && Number(h.exhibit_day) === curDay;
}

// 1.16 共用藥物名稱解析（供總覽、戰況、進階等分頁統一顯示 self.drugs / 男角藥效）
function getDrugDisplayLabel(drugId) {
  if (!drugId) return '';
  const t = L(`item.${drugId}`);
  return (t && t !== `item.${drugId}`) ? t : String(drugId);
}

// 1.17 共用即時狀態與位置互動引擎（統一供 Tab 0 狀態總覽、Tab 4 地圖與其他分頁複用）
function buildCharLiveIcons(id, type, obj, liveCtx) {
  const icons = [];
  if (liveCtx?.isSex) icons.push('💕');
  if (liveCtx?.isDating) icons.push('☕');
  if (type === 'heroine') {
    if (obj?.self?.asleep) icons.push('💤');
    if (obj?.self?.bathing_home) icons.push('🛁');
    if (obj?.self?.solo) icons.push('💓');
    if (typeof isHeroineNightStrolling === 'function' && isHeroineNightStrolling(obj)) icons.push('🌌');
    if (obj?.self?.clothing === 'nude') icons.push('👙');
    const dLv = Number(obj?.self?.drunk) || 0;
    if (dLv >= 1) icons.push(`🍺${dLv}`);
  } else if (type === 'man') {
    if (obj?.sedated) icons.push('💤');
    const dLv = Number(obj?.drunk) || 0;
    if (dLv >= 1) icons.push(`🍺${dLv}`);
  }
  return icons.join('');
}

function collectLiveWorldStatus(root = null) {
  const r = root || saveData;
  const curDay = Number(r?.day) || 1;
  const curSlot = String(r?.slot || '');

  const byRoom = new Map();
  const charMeta = new Map();
  const sexPartners = new Map();
  const datePartners = new Map();
  const sexIds = new Set();
  const datingIds = new Set();

  const addPair = (map, a, b) => {
    if (!a || !b || a === b) return;
    if (!map.has(a)) map.set(a, new Set());
    if (!map.has(b)) map.set(b, new Set());
    map.get(a).add(b);
    map.get(b).add(a);
  };

  const regChar = (id, type, name, obj) => {
    if (!obj) return;
    const roomId = String(obj.room || '');
    const entry = { id, type, name, room: roomId, obj };
    charMeta.set(id, entry);
    if (roomId) {
      if (!byRoom.has(roomId)) byRoom.set(roomId, []);
      byRoom.get(roomId).push(entry);
    }
  };

  if (r?.pc) {
    regChar('pc', 'pc', r.pc.name || L('common.pc_default'), r.pc);
  }
  getAllHeroineKeys(r).forEach(hKey => {
    const h = r?.heroines?.[hKey];
    if (h) regChar(hKey, 'heroine', getHeroineName(hKey, true), h);
  });
  getActiveManKeys(r).forEach(mKey => {
    const m = r?.men?.[mKey];
    if (m) regChar(mKey, 'man', m.name || mKey, m);
  });

  // 1) 進行中的親密互動（ongoing_sex，即使位於多人場所亦能精準抓出）
  Object.values(r?.ongoing_sex || {}).forEach(entry => {
    if (!entry || typeof entry !== 'object') return;
    if (entry.actor) sexIds.add(entry.actor);
    if (entry.id) sexIds.add(entry.id);
    if (entry.actor && entry.id) addPair(sexPartners, entry.actor, entry.id);
  });

  // 2) 進行中的約會：
  //    - 房客實測：約會被打斷或自然結束時 date_now 立即刪除，而 date_plans(met:true) 會殘留至跨時段，故房客只認 date_now.with
  //    - 主角實測：無 date_now 且結束後立即清空 date_plans，故主角只認同日同時段尚未結束 (!met) 之排程
  Object.entries(r?.men || {}).forEach(([mId, mObj]) => {
    if (!mObj || mObj.gone) return;
    if (mObj.date_now?.with) {
      datingIds.add(mId);
      datingIds.add(mObj.date_now.with);
      addPair(datePartners, mId, mObj.date_now.with);
    }
  });
  (r?.pc?.date_plans || []).forEach(dp => {
    if (dp && Number(dp.day) === curDay && String(dp.slot) === curSlot && dp.with && !dp.met) {
      datingIds.add('pc');
      datingIds.add(dp.with);
      addPair(datePartners, 'pc', dp.with);
    }
  });

  const pcCompanion = String(r?.pc?.companion || '');
  const locksObj = (r?.locks && typeof r.locks === 'object') ? r.locks : {};

  const getCharLiveContext = (id) => {
    const meta = charMeta.get(id);
    const roomId = meta?.room || '';
    const roomAll = roomId ? (byRoom.get(roomId) || []) : [];
    const roomPeers = roomAll.filter(c => c.id !== id);
    const sexWith = [...(sexPartners.get(id) || [])];
    const dateWith = [...(datePartners.get(id) || [])];
    const aloneWith = (roomId && roomAll.length === 2 && roomPeers.length === 1) ? roomPeers[0] : null;
    const companionWith = (id === 'pc' && pcCompanion)
      ? pcCompanion
      : (pcCompanion === id ? 'pc' : '');
    const roomMeta = (roomId && typeof getRoomMetaById === 'function') ? getRoomMetaById(roomId) : null;
    const roomSight = roomMeta?.sight || '';
    const isPrivateRoom = roomSight === 'private' || roomSight === 'sealed' || roomSight === 'private_sound';

    return {
      id,
      roomId,
      roomSight,
      isPrivateRoom,
      roomCount: roomAll.length,
      roomPeers,
      roomLocked: Boolean(roomId && locksObj[roomId]),
      isSex: sexIds.has(id) || sexWith.length > 0,
      isDating: datingIds.has(id) || dateWith.length > 0,
      sexWith,
      dateWith,
      aloneWith,
      companionWith
    };
  };

  return {
    byRoom,
    charMeta,
    sexIds,
    datingIds,
    sexPartners,
    datePartners,
    getCharLiveContext
  };
}

// 1.2 房客偏好 ⇄ 女角命中推估（ver 1.00–1.02 完整 7 性格偏好 OR 6 情境偏好）
const TASTE_LONELY_THRESHOLD = 50;
const TASTE_ESTRANGED_MOOD_MAX = 30;
const TASTE_GREEN_SEX_MAX = 3;
const TASTE_DEVELOPED_MIN = 50;

function evalManTasteMatchForHeroine(manObj, heroineObj) {
  if (!manObj || !heroineObj) return { matched: false, both: false, traitHit: false, sceneHit: false, traitKey: '', sceneKey: '' };
  const axes = manObj.axes || {};
  const traits = heroineObj.traits || {};
  const traitKey = String(axes.taste_trait || '');
  const sceneKey = String(axes.taste_scene || '');

  let traitHit = false;
  if (traitKey === 'quiet') {
    traitHit = traits.sociability === 'aloof' || traits.sociability === 'reserved';
  } else if (traitKey === 'shy') {
    traitHit = traits.shyness === 'shy';
  } else if (traitKey === 'bold') {
    traitHit = traits.initiative === 'active' || traits.initiative === 'aggressive';
  } else if (traitKey === 'devoted') {
    traitHit = traits.fickleness === 'devoted' || traits.fickleness === 'careful';
  } else if (traitKey === 'fickle') {
    traitHit = traits.fickleness === 'easy' || traits.fickleness === 'fickle';
  } else if (traitKey === 'sensitive') {
    traitHit = traits.sensitivity === 'sensitive' || traits.sensitivity === 'very_sensitive';
  } else if (traitKey === 'lusty') {
    traitHit = traits.libido === 'high' || traits.libido === 'insatiable';
  }

  let sceneHit = false;
  if (sceneKey === 'taken' || sceneKey === 'single') {
    const hasLover = Object.values(heroineObj.sides || {}).some(s => s && s.relation === 'lover');
    sceneHit = sceneKey === 'taken' ? hasLover : !hasLover;
  } else if (sceneKey === 'lonely') {
    const loneVal = Number(heroineObj.self?.loneliness) || 0;
    sceneHit = loneVal >= TASTE_LONELY_THRESHOLD;
  } else if (sceneKey === 'estranged') {
    const pcSide = heroineObj.sides?.pc || {};
    const rel = String(pcSide.relation || 'stranger');
    const moodVal = Number(pcSide.mood ?? 50);
    sceneHit = rel === 'quarrel' || rel === 'ex' || rel === 'hate' || moodVal <= TASTE_ESTRANGED_MOOD_MAX;
  } else if (sceneKey === 'green') {
    const pastSex = Number(heroineObj.exp_past?.count) || 0;
    const logSex = Number(heroineObj.self?.sexlog?.all?.n?.sex) || 0;
    let sideSex = 0;
    Object.values(heroineObj.sides || {}).forEach(s => { sideSex += Number(s?.sex_count) || 0; });
    sceneHit = (pastSex + Math.max(logSex, sideSex)) <= TASTE_GREEN_SEX_MAX;
  } else if (sceneKey === 'developed') {
    // ver 1.02 實測鎖定：僅判定任一男方（主角或任一房客）對該女角 sides.<actor>.dev >= 50，與 self.parts（口／胸／穴）無關
    let maxDev = 0;
    Object.values(heroineObj.sides || {}).forEach(s => {
      const d = Number(s?.dev) || 0;
      if (d > maxDev) maxDev = d;
    });
    sceneHit = maxDev >= TASTE_DEVELOPED_MIN;
  }

  return {
    matched: traitHit || sceneHit,
    both: traitHit && sceneHit,
    traitHit,
    sceneHit,
    traitKey,
    sceneKey
  };
}

function getTasteMatchRank(info) {
  if (!info) return -1;
  return info.both ? 2 : (info.traitHit ? 1 : 0);
}

function getManTasteMatchedHeroines(mKey) {
  const m = saveData?.men?.[mKey];
  if (!m) return [];
  const res = [];
  getAllHeroineKeys().forEach(hKey => {
    const h = saveData?.heroines?.[hKey];
    if (!h) return;
    const info = evalManTasteMatchForHeroine(m, h);
    if (info.matched) res.push({ hKey, ...info });
  });
  res.sort((a, b) => getTasteMatchRank(b) - getTasteMatchRank(a));
  return res;
}

function getHeroineTasteMatchedMen(hKey) {
  const h = saveData?.heroines?.[hKey];
  if (!h) return [];
  const res = [];
  getActiveManKeys().forEach(mKey => {
    const m = saveData?.men?.[mKey];
    if (!m) return;
    const info = evalManTasteMatchForHeroine(m, h);
    if (info.matched) res.push({ mKey, ...info });
  });
  res.sort((a, b) => getTasteMatchRank(b) - getTasteMatchRank(a));
  return res;
}

function formatTasteMatchTooltip(info) {
  if (!info) return '';
  const parts = [];
  if (info.traitHit && info.traitKey) {
    const lbl = L(`man.axes.taste_trait.${info.traitKey}`);
    parts.push(`✓ ${(lbl && lbl !== `man.axes.taste_trait.${info.traitKey}`) ? lbl : info.traitKey}`);
  }
  if (info.sceneHit && info.sceneKey) {
    const lbl = L(`man.axes.taste_scene.${info.sceneKey}`);
    parts.push(`✓ ${(lbl && lbl !== `man.axes.taste_scene.${info.sceneKey}`) ? lbl : info.sceneKey}`);
  }
  if (info.both) {
    parts.unshift(L('char.hero.taste_both_tag'));
  }
  return parts.join(' · ');
}

function getTasteChipStyle(info, isPotential = false) {
  if (isPotential) {
    return 'border:1px dashed #6c708688; background:transparent; opacity:0.55;';
  }
  if (info?.both) {
    return 'border:1px solid #f9e2afaa; background:#f9e2af18; font-weight:bold;';
  }
  if (info?.traitHit) {
    return 'border:1px solid #585b70; background:#181825;';
  }
  // 僅狀況喜好（動態條件）：虛線框區分
  return 'border:1px dashed #89b4fa99; background:#181825;';
}

// 1.5 宅邸滿房／屋敷裝修自動解鎖稱號（不寫入 title_unread，避免遊戲內跳紅點）與心得點數統計
const MANSION_SINGLE_ROOMS = (typeof MANSION_GUEST_ROOM_IDS !== 'undefined' && Array.isArray(MANSION_GUEST_ROOM_IDS))
  ? [...MANSION_GUEST_ROOM_IDS]
  : ['room_1', 'room_2', 'room_3', 'room_4', 'room_5'];
const MANSION_ROOMS_REV = [...MANSION_SINGLE_ROOMS].reverse();
const NAGAYA_SINGLE_ROOMS = (typeof NAGAYA_ROOM_IDS !== 'undefined' && Array.isArray(NAGAYA_ROOM_IDS))
  ? [...NAGAYA_ROOM_IDS]
  : ['nagaya_room_1', 'nagaya_room_2', 'nagaya_room_3', 'nagaya_room_4', 'nagaya_room_5'];
const NAGAYA_ROOMS_REV = [...NAGAYA_SINGLE_ROOMS].reverse();
const MAX_ACTIVE_MEN_CAP = 5;
const MAX_EXPERIMENTAL_MEN_CAP = 10;
const DEFAULT_RETURN_MAN_ROOM = 'nagaya_living';

// 各女角對新房客開局預設好感／心情（由 heroine_registry.js 單一事實來源衍生）
const HEROINE_DEFAULT_NEW_MAN_SIDE = (typeof getHeroineDefaultNewManSideMap === 'function')
  ? getHeroineDefaultNewManSideMap()
  : {
      reimu: { affection: 5, mood: 50 }, marisa: { affection: 15, mood: 60 }, sanae: { affection: 20, mood: 60 },
      sakuya: { affection: 5, mood: 50 }, yukari: { affection: 0, mood: 50 }, ran: { affection: 5, mood: 50 },
      alice: { affection: 5, mood: 50 }, kasen: { affection: 10, mood: 50 }, keine: { affection: 15, mood: 50 },
      mokou: { affection: 5, mood: 50 }, nitori: { affection: 0, mood: 50 }, meiling: { affection: 15, mood: 50 }
    };

function getResidentHousingStatus(root = saveData) {
  const used = new Set();
  if (root) {
    Object.entries(root.own_rooms || {}).forEach(([hKey, rId]) => {
      if (rId && root.heroines?.[hKey]) used.add(rId);
    });
    Object.values(root.men || {}).forEach(m => {
      if (m && !m.gone && m.own_room) used.add(m.own_room);
    });
  }
  const activeMenEntries = Object.entries(root?.men || {}).filter(([, m]) => m && !m.gone);
  const activeMenCount = activeMenEntries.length;
  const homelessMenKeys = activeMenEntries.filter(([, m]) => !m.own_room).map(([k]) => k).sort(_compareManKeysLogic);
  return {
    activeMenCount,
    maxMen: MAX_ACTIVE_MEN_CAP,
    expMaxMen: MAX_EXPERIMENTAL_MEN_CAP,
    isOverCap: activeMenCount > MAX_ACTIVE_MEN_CAP,
    homelessMenKeys,
    freeHouseRooms: MANSION_ROOMS_REV.filter(r => !used.has(r)),
    freeNagayaRooms: NAGAYA_SINGLE_ROOMS.filter(r => !used.has(r)),
    freeNagayaRoomsRev: NAGAYA_ROOMS_REV.filter(r => !used.has(r)),
    usedRooms: used
  };
}

function createDefaultHeroineSideForNewMan(hKey, curDay = 1) {
  const preset = (typeof getHeroineDefaultNewManSide === 'function') ? getHeroineDefaultNewManSide(hKey) : (HEROINE_DEFAULT_NEW_MAN_SIDE[hKey] || { affection: 5, mood: 50 });
  return {
    accept_how: {},
    accepted: [],
    acts: {},
    affection: preset.affection,
    affection_carry: 0,
    atone_days: 0,
    best_sex: {},
    carried: false,
    cheat_confronted: [],
    cheat_count: 0,
    cheat_days: {},
    cheat_ok: {},
    cheat_open: false,
    confess_failed_day: 0,
    confront: '',
    confronted: [],
    consensual_count: 0,
    creampie_count: 0,
    date_at_lover: 0,
    date_count: 0,
    denied: [],
    dev: 0,
    disdain: false,
    dodged: [],
    ex_reason: '',
    explain_days: 0,
    explain_other: '',
    foul: false,
    friend_sex: 0,
    great_day: -99,
    hate_sex: 0,
    is_public: false,
    jealous_days: 0,
    kissed: false,
    last_cheat_day: 0,
    last_dumped: false,
    last_met_day: curDay,
    last_satisfaction: 0,
    lend_day: -99,
    lend_level: 'all',
    low_mood_days: 0,
    man_ok: {},
    man_sex_at_lover: 0,
    max_satisfaction: 0,
    met: false,
    met_slots_today: [],
    mood: preset.mood,
    mood_block_days: 0,
    promise_broken_day: -99,
    recent_sex: {},
    rel_sex_base: 0,
    relation: 'stranger',
    remark: '',
    remark_other: '',
    remark_shared: false,
    remembered_assaults: 0,
    remembered_coercions: 0,
    scene_carry: {},
    self_confessed: false,
    sex_count: 0,
    since_day: curDay,
    surpass_count: 0,
    suspect: {},
    talked: false,
    tiff_day: 0,
    together_count: 0,
    told_seen: '',
    trio_with: [],
    unaware_sex_count: 0,
    was_lover: false
  };
}

function parseManNum(mKey) {
  const m = /^man(\d+)$/.exec(String(mKey || ''));
  return m ? (Number(m[1]) || 0) : Number.MAX_SAFE_INTEGER;
}

function isSessionAddedMan(mKey, root = saveData, initRoot = (typeof initialSaveData !== 'undefined' ? initialSaveData : null)) {
  if (!mKey || !root?.men?.[mKey] || !initRoot) return false;
  return !Boolean(initRoot?.men?.[mKey]);
}

// 取得最小可用房客編號（排除現存、已離開 gone 與原存檔既有編號）
function getNextAvailableManNum(root = saveData, initRoot = (typeof initialSaveData !== 'undefined' ? initialSaveData : null)) {
  const usedNums = new Set();
  const collect = (menObj) => {
    Object.keys(menObj || {}).forEach(k => {
      const m = /^man(\d+)$/.exec(k);
      if (m) usedNums.add(Number(m[1]));
    });
  };
  collect(root?.men);
  collect(initRoot?.men);
  let n = 1;
  while (usedNums.has(n)) n++;
  return n;
}

// 查詢指定房間目前的佔用者（供房客管理彈窗房間選單標示已佔用與防搶房）
function getRoomOccupantInfo(roomId, excludeManKey = '', root = saveData) {
  if (!roomId || !root) return null;
  for (const [hKey, rId] of Object.entries(root.own_rooms || {})) {
    if (rId === roomId && root.heroines?.[hKey]) {
      const hName = (typeof getHeroineName === 'function') ? getHeroineName(hKey, true) : hKey;
      return { kind: 'hero', key: hKey, name: hName };
    }
  }
  for (const [mKey, mObj] of Object.entries(root.men || {})) {
    if (mKey === excludeManKey) continue;
    if (mObj && !mObj.gone && mObj.own_room === roomId) {
      return { kind: 'man', key: mKey, name: mObj.name || mKey };
    }
  }
  return null;
}

// 統一同步或安全撤回因本次編輯觸發的滿 5 房稱號 (good_landlord)
function reconcileFullHouseTitle(root = saveData, initRoot = (typeof initialSaveData !== 'undefined' ? initialSaveData : null), opts = null) {
  if (!root) return false;
  if (isMansionFull(root)) {
    const incrementExisting = Boolean(opts && opts.wasFull === false);
    return syncFullHouseTitle(root, { incrementExisting });
  }
  const hadGoodLandlord = Array.isArray(initRoot?.titles_open) && initRoot.titles_open.includes('good_landlord');
  if (!hadGoodLandlord) {
    if (Array.isArray(root.titles_open)) {
      root.titles_open = root.titles_open.filter(t => t !== 'good_landlord');
    }
    if (root.pc && Object.prototype.hasOwnProperty.call(root.pc, 'title') && root.pc.title === 'good_landlord') {
      root.pc.title = 'landlord';
    }
    if (!initRoot?.run_records?.house_full && root.run_records?.house_full) {
      delete root.run_records.house_full;
    }
  }
  return false;
}

// === 共用住房與房客狀態轉移指令層（B2-ARCH-01：單一寫入入口，對齊 save_22 -> 23 -> 24 / 25 實測） ===

// 指令 1：女角入住／調整宅邸或長屋房間（支援自然與房客同享 own_rooms；自動維護 resident_since / reason 與滿房稱號）
function assignHeroineRoom(hKey, roomId, {
  root = saveData,
  initRoot = (typeof initialSaveData !== 'undefined' ? initialSaveData : null),
  reason = 'invited',
  forceReason = false,
  clearLodgeWith = true,
  moveCurrentRoom = false
} = {}) {
  const h = root?.heroines?.[hKey];
  if (!h || !roomId) return { ok: false, reason: 'invalid_args' };
  const validRooms = ['room_pc', ...MANSION_SINGLE_ROOMS, ...NAGAYA_SINGLE_ROOMS];
  if (!validRooms.includes(roomId)) return { ok: false, reason: 'invalid_room' };

  const wasFull = isMansionFull(root);
  const curDay = Number(root.day) || 1;
  if (!root.own_rooms || typeof root.own_rooms !== 'object') root.own_rooms = {};
  const prevRoom = root.own_rooms[hKey] || '';
  root.own_rooms[hKey] = roomId;

  if (h.resident_since === undefined || h.resident_since < 0) {
    h.resident_since = curDay;
  }
  if (forceReason || !h.resident_reason) {
    h.resident_reason = reason;
  }

  let clearedLodgeWith = '';
  if (clearLodgeWith && h.lodge_with) {
    clearedLodgeWith = h.lodge_with;
    h.lodge_with = '';
  }
  if (moveCurrentRoom) {
    h.room = roomId;
  }

  reconcileFullHouseTitle(root, initRoot, { wasFull });
  return { ok: true, hKey, prevRoom, roomId, clearedLodgeWith };
}

// 指令 2：女角退房（移除 own_rooms、視需要清 lodge_with、自動撤回本次誤觸之滿房稱號）
function checkoutHeroineRoom(hKey, {
  root = saveData,
  initRoot = (typeof initialSaveData !== 'undefined' ? initialSaveData : null),
  clearLodgeWith = false,
  moveToHome = false
} = {}) {
  const h = root?.heroines?.[hKey];
  if (!h) return { ok: false, reason: 'invalid_heroine' };

  const prevRoom = root.own_rooms?.[hKey] || '';
  if (root.own_rooms && Object.prototype.hasOwnProperty.call(root.own_rooms, hKey)) {
    delete root.own_rooms[hKey];
  }
  let clearedLodgeWith = '';
  if (clearLodgeWith && h.lodge_with) {
    clearedLodgeWith = h.lodge_with;
    h.lodge_with = '';
  }
  if (!h.lodge_with) {
    h.resident_since = -1;
    h.resident_reason = '';
  }
  if (moveToHome) {
    const homeId = (typeof getHeroineMeta === 'function' ? getHeroineMeta(hKey).defaultHomeRoom : '') || (typeof HERO_DEFAULT_HOME_ROOMS !== 'undefined' && HERO_DEFAULT_HOME_ROOMS[hKey]) || h.home_room || '';
    if (homeId) h.room = homeId;
  }

  reconcileFullHouseTitle(root, initRoot);
  return { ok: true, hKey, prevRoom, clearedLodgeWith };
}

// 指令 3：房客換房／搬至長屋 ⇄ 邀回宅邸（嚴禁配入 room_pc；完全對齊 save_22 -> 23 -> 25 實測鍵位）
function moveManRoom(mKey, roomId, {
  root = saveData,
  initRoot = (typeof initialSaveData !== 'undefined' ? initialSaveData : null),
  markLeftManor = null,
  moveCurrentRoom = null,
  clearLodgeHeroines = false
} = {}) {
  const man = root?.men?.[mKey];
  if (!man || man.gone) return { ok: false, reason: 'invalid_man' };
  if (roomId === 'room_pc') return { ok: false, reason: 'pc_room_forbidden' };

  const targetRoom = String(roomId || '');
  const validRooms = [...MANSION_SINGLE_ROOMS, ...NAGAYA_SINGLE_ROOMS];
  if (targetRoom && !validRooms.includes(targetRoom)) {
    return { ok: false, reason: 'invalid_room' };
  }

  const wasFull = isMansionFull(root);
  const curDay = Number(root.day) || 1;
  const prevRoom = man.own_room || '';
  const isTargetNagaya = NAGAYA_SINGLE_ROOMS.includes(targetRoom);
  const isTargetMansion = MANSION_SINGLE_ROOMS.includes(targetRoom);
  const isFromMansion = MANSION_SINGLE_ROOMS.includes(prevRoom);
  const isFromNagaya = NAGAYA_SINGLE_ROOMS.includes(prevRoom);
  const isMovingToNagaya = isTargetNagaya && (markLeftManor === true || (markLeftManor === null && isFromMansion));

  man.own_room = targetRoom;

  const clearedLodgeHeroines = [];
  if (isMovingToNagaya) {
    // 實測 save_22 -> 23：搬至長屋寫入 own_room / room / left_manor: true / since_day；同房女角 own_rooms 維持不動
    man.left_manor = true;
    man.since_day = curDay;
    if (moveCurrentRoom !== false) {
      man.room = targetRoom;
      if (root.sightings && typeof root.sightings === 'object' && Object.prototype.hasOwnProperty.call(root.sightings, mKey)) {
        root.sightings[mKey] = targetRoom;
      }
    }
  } else if (isTargetMansion) {
    // 實測 save_23 -> 25：邀回宅邸僅更新 own_room（left_manor 維持 true 不清除、since_day 不變）
    if (moveCurrentRoom === true || (moveCurrentRoom === 'if_same' && (!man.room || man.room === prevRoom))) {
      man.room = targetRoom;
    }
  } else if (isTargetNagaya) {
    if (moveCurrentRoom === true || (moveCurrentRoom === 'if_same' && (!man.room || man.room === prevRoom))) {
      man.room = targetRoom;
    }
  } else if (!targetRoom) {
    if (clearLodgeHeroines) {
      getAllHeroineKeys(root).forEach(hKey => {
        const h = root.heroines?.[hKey];
        if (h && h.lodge_with === mKey) {
          h.lodge_with = '';
          clearedLodgeHeroines.push(hKey);
        }
      });
    }
    if (typeof moveCurrentRoom === 'string' && moveCurrentRoom && moveCurrentRoom !== 'if_same') {
      if (!man.room || man.room === prevRoom) man.room = moveCurrentRoom;
    } else if (moveCurrentRoom === true && (!man.room || man.room === prevRoom)) {
      man.room = DEFAULT_RETURN_MAN_ROOM;
    }
  }

  reconcileFullHouseTitle(root, initRoot, { wasFull });
  return {
    ok: true,
    mKey,
    name: man.name || mKey,
    prevRoom,
    roomId: targetRoom,
    movedToNagaya: isMovingToNagaya,
    invitedToMansion: isTargetMansion && isFromNagaya,
    clearedLodgeHeroines
  };
}

// 實測驗證（save_23->24、save_92->93、save_94->95）：請離時 lover / wavering / quarrel 一律視同戀人轉為 ex/faded；submit 維持不變
const DEPART_LOVER_RELATIONS = new Set(['lover', 'wavering', 'quarrel']);

function _findOtherActiveLoverForHeroine(h, excludeActor, root = saveData) {
  if (!h?.sides || typeof h.sides !== 'object') return '';
  const candidates = [];
  Object.entries(h.sides).forEach(([oKey, oSide]) => {
    if (!oSide || oKey === excludeActor) return;
    if (oKey !== 'pc' && root?.men?.[oKey]?.gone) return;
    if (!DEPART_LOVER_RELATIONS.has(oSide.relation)) return;
    const prio = oSide.relation === 'lover' ? 2 : 1;
    candidates.push({ oKey, prio, aff: Number(oSide.affection) || 0 });
  });
  if (candidates.length === 0) return '';
  candidates.sort((a, b) => (b.prio - a.prio) || (b.aff - a.aff) || a.oKey.localeCompare(b.oKey));
  return candidates[0].oKey;
}

// 預檢「請出幻想鄉」對全員之影響（供第 10 組劇本差異預覽與執行共用）
function inspectManDepartureImpact(mKey, root = saveData) {
  const man = root?.men?.[mKey];
  if (!man) return { ok: false, reason: 'not_found' };
  if (man.gone) return { ok: false, reason: 'already_gone' };

  const prevRoom = man.own_room || '';
  const clearedHostilityFrom = [];
  Object.entries(root.men || {}).forEach(([oKey, oMan]) => {
    if (oKey !== mKey && oMan && oMan.hostility && Object.prototype.hasOwnProperty.call(oMan.hostility, mKey)) {
      clearedHostilityFrom.push(oKey);
    }
  });

  const loverHeroines = [];
  const conservativeRelations = [];
  const clearedKeepManRefs = [];
  const lodgeHeroines = [];
  const keptOwnRoomHeroines = [];

  getAllHeroineKeys(root).forEach(hKey => {
    const h = root.heroines?.[hKey];
    if (!h) return;
    const side = h.sides?.[mKey];
    if (side && DEPART_LOVER_RELATIONS.has(side.relation)) {
      loverHeroines.push({
        hKey,
        relation: side.relation,
        prevIsPublic: Boolean(side.is_public),
        sexCount: Number(side.sex_count) || 0,
        prevRelSexBase: Number(side.rel_sex_base) || 0,
        otherLoverKey: _findOtherActiveLoverForHeroine(h, mKey, root)
      });
    }
    Object.entries(h.sides || {}).forEach(([oKey, oSide]) => {
      if (oKey !== mKey && oSide && oSide.keep_man === mKey) {
        clearedKeepManRefs.push({ hKey, otherKey: oKey });
      }
    });
    if (h.lodge_with === mKey) {
      lodgeHeroines.push(hKey);
    }
    if (prevRoom && root.own_rooms?.[hKey] === prevRoom) {
      keptOwnRoomHeroines.push({ hKey, roomId: prevRoom });
    }
  });

  return {
    ok: true,
    mKey,
    name: man.name || mKey,
    prevRoom,
    prevCurrentRoom: man.room || '',
    prevTarget: man.target || '',
    clearedHostilityFrom,
    loverHeroines,
    conservativeRelations,
    clearedKeepManRefs,
    lodgeHeroines,
    keptOwnRoomHeroines,
    wasCompanion: root.pc?.companion === mKey
  };
}

// 指令 4：房客請出幻想鄉（對齊 save_23->24、save_92->93、save_94->95 實測）
// - lover / wavering / quarrel 均轉 ex / faded、is_public: false、清空 keep_man、寫入 rel_sex_base 與 since_day
// - 僅當女角同時另有在場戀人時，寫入 stolen_by / stolen_day、men[mKey].reclaim[hKey] = 5、他男敵對 +3 與另一戀人 how_day
// - 同步清理其他對象 sides.*.keep_man === mKey；submit 與非戀人關係維持原狀
function departManFromGensokyo(mKey, {
  root = saveData,
  initRoot = (typeof initialSaveData !== 'undefined' ? initialSaveData : null)
} = {}) {
  const impact = inspectManDepartureImpact(mKey, root);
  if (!impact.ok) return impact;

  const man = root.men[mKey];
  const curDay = Number(root.day) || 1;

  man.gone = true;
  man.own_room = '';
  man.room = '';
  man.target = '';

  impact.clearedHostilityFrom.forEach(oKey => {
    if (root.men?.[oKey]?.hostility) {
      delete root.men[oKey].hostility[mKey];
    }
  });

  const convertedLovers = [];
  const reclaimedHeroines = [];
  impact.loverHeroines.forEach(({ hKey, sexCount, otherLoverKey }) => {
    const h = root.heroines?.[hKey];
    const side = h?.sides?.[mKey];
    if (!side) return;
    side.relation = 'ex';
    side.ex_reason = 'faded';
    side.is_public = false;
    side.since_day = curDay;
    side.rel_sex_base = sexCount;
    side.keep_man = '';
    if (Array.isArray(side.confront_also) && side.confront_also.length > 0) {
      side.confront_also = [];
    }
    if (side.farewell) {
      side.farewell = '';
    }
    if (otherLoverKey) {
      side.stolen_by = otherLoverKey;
      side.stolen_day = curDay;
      if (!man.reclaim || typeof man.reclaim !== 'object') man.reclaim = {};
      man.reclaim[hKey] = 5;
      if (otherLoverKey !== 'pc' && man.hostility && typeof man.hostility === 'object'
        && Object.prototype.hasOwnProperty.call(man.hostility, otherLoverKey)) {
        man.hostility[otherLoverKey] = Math.min(100, (Number(man.hostility[otherLoverKey]) || 0) + 3);
      }
      if (h?.sides?.[otherLoverKey]) {
        h.sides[otherLoverKey].how_day = curDay;
      }
      reclaimedHeroines.push(hKey);
    }
    convertedLovers.push(hKey);
  });

  impact.clearedKeepManRefs.forEach(({ hKey, otherKey }) => {
    const oSide = root.heroines?.[hKey]?.sides?.[otherKey];
    if (oSide && oSide.keep_man === mKey) {
      oSide.keep_man = '';
    }
  });

  const clearedLodgeHeroines = [];
  impact.lodgeHeroines.forEach(hKey => {
    const h = root.heroines?.[hKey];
    if (h && h.lodge_with === mKey) {
      h.lodge_with = '';
      clearedLodgeHeroines.push(hKey);
    }
  });

  if (root.pc?.companion === mKey) {
    root.pc.companion = '';
  }

  reconcileFullHouseTitle(root, initRoot);

  const routeSync = { changed: false, nextSubTab: null };
  if (root === saveData) {
    if (typeof currentSubTab === 'string' && currentSubTab === `man:${mKey}`) {
      currentSubTab = 'pc';
      routeSync.changed = true;
      routeSync.nextSubTab = 'pc';
    }
    if (typeof lastDynamicSubTab === 'string' && lastDynamicSubTab === `man:${mKey}`) {
      lastDynamicSubTab = 'pc';
    }
  }

  return {
    ok: true,
    mKey,
    name: impact.name,
    prevRoom: impact.prevRoom,
    convertedLovers,
    reclaimedHeroines,
    clearedHostilityFrom: impact.clearedHostilityFrom,
    clearedKeepManRefs: impact.clearedKeepManRefs,
    clearedLodgeHeroines,
    keptOwnRoomHeroines: impact.keptOwnRoomHeroines,
    conservativeRelations: impact.conservativeRelations,
    routeSync
  };
}

// 指令 4B（實驗）：房客暫離／外出出差（設為 gone: true、自地圖移除、住房可選留房或騰出，完全不改動女角關係與男角敵對）
function inspectManTemporaryAwayImpact(mKey, {
  clearOwnRoom = true,
  root = saveData
} = {}) {
  const man = root?.men?.[mKey];
  if (!man) return { ok: false, reason: 'not_found' };
  if (man.gone) return { ok: false, reason: 'already_gone' };

  const prevRoom = man.own_room || '';
  const lodgeHeroines = [];
  const keptOwnRoomHeroines = [];
  let preservedLoverCount = 0;

  getAllHeroineKeys(root).forEach(hKey => {
    const h = root.heroines?.[hKey];
    if (!h) return;
    const side = h.sides?.[mKey];
    if (side && DEPART_LOVER_RELATIONS.has(side.relation)) {
      preservedLoverCount++;
    }
    if (h.lodge_with === mKey) {
      lodgeHeroines.push(hKey);
    }
    if (prevRoom && root.own_rooms?.[hKey] === prevRoom) {
      keptOwnRoomHeroines.push({ hKey, roomId: prevRoom });
    }
  });

  const inOngoingSex = Boolean(
    root.ongoing_sex && Object.values(root.ongoing_sex).some(e => e && (e.actor === mKey || e.man === mKey))
  );
  const inDateNow = Boolean(man.date_now && man.date_now.with);

  return {
    ok: true,
    mKey,
    name: man.name || mKey,
    prevRoom,
    prevCurrentRoom: man.room || '',
    prevTarget: man.target || '',
    clearOwnRoom: Boolean(clearOwnRoom),
    lodgeHeroines,
    keptOwnRoomHeroines,
    preservedLoverCount,
    wasCompanion: root.pc?.companion === mKey,
    inOngoingSex,
    inDateNow
  };
}

function sendManAwayKeepingRelations(mKey, {
  clearOwnRoom = true,
  clearLodgeHeroines = true,
  root = saveData,
  initRoot = (typeof initialSaveData !== 'undefined' ? initialSaveData : null)
} = {}) {
  const impact = inspectManTemporaryAwayImpact(mKey, { clearOwnRoom, root });
  if (!impact.ok) return impact;

  const man = root.men[mKey];
  man.gone = true;
  man.room = '';
  man.target = '';
  if (clearOwnRoom) {
    man.own_room = '';
  }

  const clearedLodgeHeroines = [];
  if (clearOwnRoom && clearLodgeHeroines) {
    impact.lodgeHeroines.forEach(hKey => {
      const h = root.heroines?.[hKey];
      if (h && h.lodge_with === mKey) {
        h.lodge_with = '';
        clearedLodgeHeroines.push(hKey);
      }
    });
  }

  if (root.pc?.companion === mKey) {
    root.pc.companion = '';
  }

  reconcileFullHouseTitle(root, initRoot);

  const routeSync = { changed: false, nextSubTab: null };
  if (root === saveData) {
    if (typeof currentSubTab === 'string' && currentSubTab === `man:${mKey}`) {
      currentSubTab = 'pc';
      routeSync.changed = true;
      routeSync.nextSubTab = 'pc';
    }
    if (typeof lastDynamicSubTab === 'string' && lastDynamicSubTab === `man:${mKey}`) {
      lastDynamicSubTab = 'pc';
    }
  }

  return {
    ok: true,
    mKey,
    name: impact.name,
    prevRoom: impact.prevRoom,
    clearedOwnRoom: Boolean(clearOwnRoom),
    keptOwnRoom: clearOwnRoom ? '' : impact.prevRoom,
    clearedLodgeHeroines,
    preservedLoverCount: impact.preservedLoverCount,
    routeSync
  };
}

// 指令 4C（實驗）：請回已離開房客（檢查房客空間上限、分配住房、預設出現在長屋起居室 nagaya_living、補齊缺漏雙向敵對與女角 sides）
function inspectManReturnImpact(mKey, {
  roomId = 'auto',
  spawnRoom = DEFAULT_RETURN_MAN_ROOM,
  allowOverCap = false,
  allowHomeless = false,
  root = saveData
} = {}) {
  const man = root?.men?.[mKey];
  if (!man) return { ok: false, reason: 'not_found' };
  if (!man.gone) return { ok: false, reason: 'not_gone' };

  const housing = getResidentHousingStatus(root);
  const effCap = allowOverCap ? housing.expMaxMen : housing.maxMen;
  if (housing.activeMenCount >= effCap) {
    return {
      ok: false,
      reason: 'max_men',
      activeMenCount: housing.activeMenCount,
      maxMen: effCap,
      nativeMaxMen: housing.maxMen
    };
  }

  const allValidRooms = [...MANSION_SINGLE_ROOMS, ...NAGAYA_SINGLE_ROOMS];
  const preservedRoom = allValidRooms.includes(man.own_room) ? man.own_room : '';
  const preservedRoomFree = Boolean(preservedRoom && !housing.usedRooms.has(preservedRoom));

  let resolvedOwnRoom = '';
  if (roomId === '' || roomId === 'homeless') {
    if (!allowHomeless) {
      return { ok: false, reason: 'homeless_disabled' };
    }
    resolvedOwnRoom = '';
  } else if (!roomId || roomId === 'auto') {
    if (preservedRoomFree) {
      resolvedOwnRoom = preservedRoom;
    } else {
      resolvedOwnRoom = housing.freeHouseRooms[0] || housing.freeNagayaRoomsRev[0] || '';
      if (!resolvedOwnRoom) {
        if (!allowHomeless) return { ok: false, reason: 'no_room' };
        resolvedOwnRoom = '';
      }
    }
  } else {
    if (!allValidRooms.includes(roomId)) {
      return { ok: false, reason: 'invalid_room' };
    }
    const occ = getRoomOccupantInfo(roomId, mKey, root);
    if (occ) {
      return { ok: false, reason: 'room_occupied', occupant: occ };
    }
    resolvedOwnRoom = roomId;
  }

  const resolvedSpawnRoom = (spawnRoom === 'own_room' && resolvedOwnRoom)
    ? resolvedOwnRoom
    : (spawnRoom && spawnRoom !== 'own_room' ? String(spawnRoom) : DEFAULT_RETURN_MAN_ROOM);

  const missingHostilityWith = [];
  getActiveManKeys(root).forEach(otherKey => {
    if (otherKey === mKey) return;
    const otherMan = root.men?.[otherKey];
    if (!otherMan) return;
    const selfMissing = !man.hostility || !Object.prototype.hasOwnProperty.call(man.hostility, otherKey);
    const otherMissing = !otherMan.hostility || !Object.prototype.hasOwnProperty.call(otherMan.hostility, mKey);
    if (selfMissing || otherMissing) missingHostilityWith.push(otherKey);
  });

  const missingHeroSides = [];
  let loverCount = 0;
  let exFadedCount = 0;
  getAllHeroineKeys(root).forEach(hKey => {
    const h = root.heroines?.[hKey];
    if (!h) return;
    const side = h.sides?.[mKey];
    if (!side) {
      missingHeroSides.push(hKey);
    } else {
      if (DEPART_LOVER_RELATIONS.has(side.relation)) loverCount++;
      if (side.relation === 'ex' && side.ex_reason === 'faded') exFadedCount++;
    }
  });

  const nextActiveCount = housing.activeMenCount + 1;

  return {
    ok: true,
    mKey,
    name: man.name || mKey,
    preservedRoom,
    preservedRoomFree,
    resolvedOwnRoom,
    resolvedSpawnRoom,
    isHomeless: !resolvedOwnRoom,
    isOverCap: nextActiveCount > housing.maxMen,
    activeMenCount: housing.activeMenCount,
    nextActiveCount,
    maxMen: effCap,
    nativeMaxMen: housing.maxMen,
    missingHostilityWith,
    missingHeroSides,
    loverCount,
    exFadedCount
  };
}

function returnGoneManToGensokyo(mKey, {
  roomId = 'auto',
  spawnRoom = DEFAULT_RETURN_MAN_ROOM,
  allowOverCap = false,
  allowHomeless = false,
  root = saveData,
  initRoot = (typeof initialSaveData !== 'undefined' ? initialSaveData : null)
} = {}) {
  const impact = inspectManReturnImpact(mKey, { roomId, spawnRoom, allowOverCap, allowHomeless, root });
  if (!impact.ok) return impact;

  const man = root.men[mKey];
  const curDay = Number(root.day) || 1;
  const wasFull = isMansionFull(root);

  man.gone = false;
  man.own_room = impact.resolvedOwnRoom;
  man.room = impact.resolvedSpawnRoom;
  man.target = '';

  if (!man.hostility || typeof man.hostility !== 'object') man.hostility = {};
  impact.missingHostilityWith.forEach(otherKey => {
    const otherMan = root.men?.[otherKey];
    if (!otherMan) return;
    if (!Object.prototype.hasOwnProperty.call(man.hostility, otherKey)) man.hostility[otherKey] = 0;
    if (!otherMan.hostility || typeof otherMan.hostility !== 'object') otherMan.hostility = {};
    if (!Object.prototype.hasOwnProperty.call(otherMan.hostility, mKey)) otherMan.hostility[mKey] = 0;
  });

  impact.missingHeroSides.forEach(hKey => {
    const h = root.heroines?.[hKey];
    if (!h) return;
    if (!h.sides || typeof h.sides !== 'object') h.sides = {};
    h.sides[mKey] = createDefaultHeroineSideForNewMan(hKey, curDay);
  });

  reconcileFullHouseTitle(root, initRoot, { wasFull });

  return {
    ok: true,
    mKey,
    name: impact.name,
    ownRoom: impact.resolvedOwnRoom,
    spawnRoom: impact.resolvedSpawnRoom,
    isHomeless: impact.isHomeless,
    isOverCap: impact.isOverCap,
    addedHostilityWith: impact.missingHostilityWith,
    addedHeroSides: impact.missingHeroSides
  };
}

// [實驗] 變更本次新增房客的入住房間（同步更新若仍留於原房之即時位置與滿房稱號；allowHomeless 時允許切為無住房流浪漢）
function changeSessionManRoom(mKey, newRoomId, root = saveData, initRoot = (typeof initialSaveData !== 'undefined' ? initialSaveData : null), opts = null) {
  if (!isSessionAddedMan(mKey, root, initRoot)) {
    return { ok: false, reason: 'not_session_added' };
  }
  const allowHomeless = Boolean(opts && opts.allowHomeless);
  const targetRoom = String(newRoomId || '');
  const allValidRooms = [...MANSION_SINGLE_ROOMS, ...NAGAYA_SINGLE_ROOMS];
  if (targetRoom === '') {
    if (!allowHomeless) return { ok: false, reason: 'invalid_room' };
  } else if (!allValidRooms.includes(targetRoom)) {
    return { ok: false, reason: 'invalid_room' };
  }
  const man = root.men[mKey];
  if ((man.own_room || '') === targetRoom) {
    return { ok: true, unchanged: true, manKey: mKey, name: man.name || mKey, roomId: targetRoom };
  }
  if (targetRoom) {
    const occ = getRoomOccupantInfo(targetRoom, mKey, root);
    if (occ) {
      return { ok: false, reason: 'room_occupied', occupant: occ };
    }
  }
  const prevRoom = man.own_room || '';
  man.own_room = targetRoom;
  if (!targetRoom) {
    if (!man.room || man.room === prevRoom) man.room = DEFAULT_RETURN_MAN_ROOM;
  } else if (!man.room || man.room === prevRoom || man.room === DEFAULT_RETURN_MAN_ROOM) {
    man.room = targetRoom;
  }
  reconcileFullHouseTitle(root, initRoot);
  return { ok: true, manKey: mKey, name: man.name || mKey, prevRoom, roomId: targetRoom };
}

// 計算「補齊缺號」後的目標編號映射（跳過既有與已離開鎖定編號，依傳入順序從最小空號依序分配）
function computeCompactSessionManMap(orderedSessionKeys, root = saveData, initRoot = (typeof initialSaveData !== 'undefined' ? initialSaveData : null)) {
  const sessionSet = new Set(orderedSessionKeys || []);
  const lockedNums = new Set();
  Object.keys(root?.men || {}).forEach(k => {
    if (sessionSet.has(k)) return;
    const m = /^man(\d+)$/.exec(k);
    if (m) lockedNums.add(Number(m[1]));
  });
  Object.keys(initRoot?.men || {}).forEach(k => {
    if (sessionSet.has(k)) return;
    const m = /^man(\d+)$/.exec(k);
    if (m) lockedNums.add(Number(m[1]));
  });

  const pairs = [];
  let cursor = 1;
  let changedCount = 0;
  (orderedSessionKeys || []).forEach(origKey => {
    while (lockedNums.has(cursor)) cursor++;
    const targetKey = `man${cursor}`;
    cursor++;
    if (origKey !== targetKey) changedCount++;
    pairs.push({ origKey, targetKey });
  });
  return { pairs, changedCount };
}

// 安全兩階段物件鍵名重映射（支援互換 A↔B 與連鎖前移 3→2, 4→3，保留原本物件參考）
function _remapObjectKeysTwoPhase(obj, idMap, sortManKeys = false) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return;
  const matched = Object.keys(idMap).filter(oldK => Object.prototype.hasOwnProperty.call(obj, oldK));
  if (matched.length === 0) return;

  const tmpHold = [];
  matched.forEach((oldK, idx) => {
    const tmpK = `__remap_tmp_${idx}_${oldK}__`;
    obj[tmpK] = obj[oldK];
    delete obj[oldK];
    tmpHold.push({ tmpK, newK: idMap[oldK] });
  });
  tmpHold.forEach(({ tmpK, newK }) => {
    obj[newK] = obj[tmpK];
    delete obj[tmpK];
  });

  if (sortManKeys) {
    const sortedEntries = Object.entries(obj).sort((a, b) => parseManNum(a[0]) - parseManNum(b[0]));
    Object.keys(obj).forEach(k => delete obj[k]);
    sortedEntries.forEach(([k, v]) => { obj[k] = v; });
  }
}

// [實驗] 安全批次調整「本次新增房客」編號並全面同步關聯資料（原存檔既有／已離開房客絕對鎖定）
function remapSessionManKeys(rawIdMap, root = saveData, initRoot = (typeof initialSaveData !== 'undefined' ? initialSaveData : null)) {
  if (!root?.men || !rawIdMap || typeof rawIdMap !== 'object') {
    return { ok: false, reason: 'invalid_args' };
  }

  const idMap = {};
  Object.entries(rawIdMap).forEach(([oldK, newK]) => {
    if (oldK && newK && oldK !== newK) idMap[oldK] = newK;
  });
  const oldKeys = Object.keys(idMap);
  if (oldKeys.length === 0) return { ok: true, count: 0, menSeq: root.men_seq || 0 };

  // 嚴格驗證：所有來源鍵皆須為本次新增房客，所有目標鍵格式正確、不重複、且不撞到鎖定房客
  const oldSet = new Set(oldKeys);
  const newSet = new Set();
  for (const oldK of oldKeys) {
    if (!isSessionAddedMan(oldK, root, initRoot)) {
      return { ok: false, reason: 'locked_source', key: oldK };
    }
    const newK = idMap[oldK];
    if (!/^man\d+$/.test(newK) || newSet.has(newK)) {
      return { ok: false, reason: 'invalid_target', key: newK };
    }
    if ((Object.prototype.hasOwnProperty.call(root.men, newK) && !oldSet.has(newK))
      || Object.prototype.hasOwnProperty.call(initRoot?.men || {}, newK)) {
      return { ok: false, reason: 'target_collision', key: newK };
    }
    newSet.add(newK);
  }

  const remapStr = (val) => (typeof val === 'string' && idMap[val]) ? idMap[val] : val;
  const remapStrArr = (arr) => {
    if (!Array.isArray(arr)) return;
    for (let i = 0; i < arr.length; i++) {
      if (typeof arr[i] === 'string' && idMap[arr[i]]) arr[i] = idMap[arr[i]];
    }
  };
  const remapKnowledgeArr = (arr) => {
    if (!Array.isArray(arr)) return;
    arr.forEach(item => {
      if (!item || typeof item !== 'object') return;
      if (item.actor) item.actor = remapStr(item.actor);
      if (item.about) item.about = remapStr(item.about);
    });
  };

  // 1. 全體男角內部欄位（含既有／gone 男角之 hostility 與 knowledge）
  Object.values(root.men).forEach(mObj => {
    if (!mObj || typeof mObj !== 'object') return;
    _remapObjectKeysTwoPhase(mObj.hostility, idMap, true);
    remapKnowledgeArr(mObj.knowledge);
    if (Array.isArray(mObj.recent_log)) {
      mObj.recent_log.forEach(r => {
        if (r && typeof r === 'object') {
          if (r.actor) r.actor = remapStr(r.actor);
          if (r.man) r.man = remapStr(r.man);
        }
      });
    }
    if (mObj.pack?.noncon?.held && typeof mObj.pack.noncon.held === 'object') {
      if (mObj.pack.noncon.held.by) mObj.pack.noncon.held.by = remapStr(mObj.pack.noncon.held.by);
      if (mObj.pack.noncon.held.actor) mObj.pack.noncon.held.actor = remapStr(mObj.pack.noncon.held.actor);
    }
    if (mObj.stolen && typeof mObj.stolen === 'object') {
      if (mObj.stolen.frame) mObj.stolen.frame = remapStr(mObj.stolen.frame);
      remapStrArr(mObj.stolen.trail);
    }
    if (mObj.searched && typeof mObj.searched === 'object') {
      remapStrArr(mObj.searched.trail);
    }
  });
  _remapObjectKeysTwoPhase(root.men, idMap, true);

  // 2. 全女主角之 sides、生理狀態、懷孕、性交紀錄、約會與情報
  getAllHeroineKeys(root).forEach(hKey => {
    const hObj = root.heroines?.[hKey];
    if (!hObj) return;

    if (hObj.sides && typeof hObj.sides === 'object') {
      _remapObjectKeysTwoPhase(hObj.sides, idMap, false);
      Object.values(hObj.sides).forEach(s => {
        if (!s || typeof s !== 'object') return;
        if (s.waver_to) s.waver_to = remapStr(s.waver_to);
        if (s.explain_other) s.explain_other = remapStr(s.explain_other);
        if (s.remark_other) s.remark_other = remapStr(s.remark_other);
        if (s.told_seen) s.told_seen = remapStr(s.told_seen);
        if (s.confront) s.confront = remapStr(s.confront);
        remapStrArr(s.trio_with);
        remapStrArr(s.accepted);
        _remapObjectKeysTwoPhase(s.accept_how, idMap, false);
        _remapObjectKeysTwoPhase(s.cheat_days, idMap, false);
        _remapObjectKeysTwoPhase(s.cheat_ok, idMap, false);
        _remapObjectKeysTwoPhase(s.man_ok, idMap, false);
        _remapObjectKeysTwoPhase(s.suspect, idMap, false);
        if (s.best_sex?.actor) s.best_sex.actor = remapStr(s.best_sex.actor);
        if (s.recent_sex?.actor) s.recent_sex.actor = remapStr(s.recent_sex.actor);
      });
    }

    if (hObj.lodge_with) hObj.lodge_with = remapStr(hObj.lodge_with);
    if (typeof hObj.night_invite === 'string' && hObj.night_invite) hObj.night_invite = remapStr(hObj.night_invite);

    if (hObj.self && typeof hObj.self === 'object') {
      const s = hObj.self;
      if (s.body_lean) s.body_lean = remapStr(s.body_lean);
      if (s.first_partner) s.first_partner = remapStr(s.first_partner);
      if (s.mark?.by) s.mark.by = remapStr(s.mark.by);
      if (s.report_due?.man) s.report_due.man = remapStr(s.report_due.man);
      if (s.report_due?.actor) s.report_due.actor = remapStr(s.report_due.actor);
      if (s.last_sex?.actor) s.last_sex.actor = remapStr(s.last_sex.actor);
      remapStrArr(s.undressed_seen_by);
      if (s.pregnancy && typeof s.pregnancy === 'object') {
        if (s.pregnancy.by) s.pregnancy.by = remapStr(s.pregnancy.by);
        if (s.pregnancy.believes) s.pregnancy.believes = remapStr(s.pregnancy.believes);
        if (s.pregnancy.raised_by) s.pregnancy.raised_by = remapStr(s.pregnancy.raised_by);
      }
      _remapObjectKeysTwoPhase(s.cum_left, idMap, false);
      if (Array.isArray(s.danger_log)) {
        s.danger_log.forEach(d => { if (d?.actor) d.actor = remapStr(d.actor); });
      }
      if (Array.isArray(s.children)) {
        s.children.forEach(c => {
          if (!c || typeof c !== 'object') return;
          if (c.father) c.father = remapStr(c.father);
          if (c.believes) c.believes = remapStr(c.believes);
          if (c.raised_by) c.raised_by = remapStr(c.raised_by);
        });
      }
      if (s.pregnancy?.candidates) {
        if (Array.isArray(s.pregnancy.candidates)) {
          remapStrArr(s.pregnancy.candidates);
        } else if (typeof s.pregnancy.candidates === 'object') {
          _remapObjectKeysTwoPhase(s.pregnancy.candidates, idMap, false);
        }
      }
      if (s.stat_locks && typeof s.stat_locks === 'object') {
        _remapObjectKeysTwoPhase(s.stat_locks, idMap, false);
      }
      ['all', 'aware'].forEach(mode => {
        const sl = s.sexlog?.[mode];
        if (!sl || typeof sl !== 'object') return;
        _remapObjectKeysTwoPhase(sl.partners, idMap, false);
        _remapObjectKeysTwoPhase(sl.by_actor, idMap, false);
        if (sl.kisses && typeof sl.kisses === 'object') {
          _remapObjectKeysTwoPhase(sl.kisses, idMap, false);
          Object.values(sl.kisses).forEach(ko => {
            if (ko && typeof ko === 'object' && ko.actor) ko.actor = remapStr(ko.actor);
          });
        }
        if (sl.pairs && typeof sl.pairs === 'object') {
          _remapObjectKeysTwoPhase(sl.pairs, idMap, false);
          Object.values(sl.pairs).forEach(pair => {
            if (!pair || typeof pair !== 'object') return;
            if (pair.first_sex?.actor) pair.first_sex.actor = remapStr(pair.first_sex.actor);
            if (pair.best?.actor) pair.best.actor = remapStr(pair.best.actor);
            if (Array.isArray(pair.recent)) {
              pair.recent.forEach(rec => { if (rec?.actor) rec.actor = remapStr(rec.actor); });
            }
          });
        }
        if (sl.first_kiss?.actor) sl.first_kiss.actor = remapStr(sl.first_kiss.actor);
        if (sl.first_sex?.actor) sl.first_sex.actor = remapStr(sl.first_sex.actor);
        if (sl.best?.actor) sl.best.actor = remapStr(sl.best.actor);
        if (sl.recent?.actor) sl.recent.actor = remapStr(sl.recent.actor);
      });
    }

    if (hObj.man_follow && typeof hObj.man_follow === 'object' && hObj.man_follow.man) {
      hObj.man_follow.man = remapStr(hObj.man_follow.man);
    } else if (typeof hObj.man_follow === 'string') {
      hObj.man_follow = remapStr(hObj.man_follow);
    }
    if (typeof hObj.called_man === 'string') {
      hObj.called_man = remapStr(hObj.called_man);
    } else if (hObj.called_man && typeof hObj.called_man === 'object' && hObj.called_man.man) {
      hObj.called_man.man = remapStr(hObj.called_man.man);
    }
    if (hObj.sent_to_man && typeof hObj.sent_to_man === 'object' && hObj.sent_to_man.man) {
      hObj.sent_to_man.man = remapStr(hObj.sent_to_man.man);
    } else if (typeof hObj.sent_to_man === 'string') {
      hObj.sent_to_man = remapStr(hObj.sent_to_man);
    }

    remapKnowledgeArr(hObj.knowledge);
    if (Array.isArray(hObj.date_plans)) {
      hObj.date_plans.forEach(dp => { if (dp?.with) dp.with = remapStr(dp.with); });
    }
    if (root.flags?.start_relations?.[hKey] && typeof root.flags.start_relations[hKey] === 'object') {
      _remapObjectKeysTwoPhase(root.flags.start_relations[hKey], idMap, false);
    }
  });

  // 3. 主角情報、同行、用藥、約會、照片與人里流言、即時互動、目擊、道具旗標、地圖寶珠
  if (root.pc && typeof root.pc === 'object') {
    if (root.pc.companion) root.pc.companion = remapStr(root.pc.companion);
    remapKnowledgeArr(root.pc.knowledge);
    if (Array.isArray(root.pc.date_plans)) {
      root.pc.date_plans.forEach(dp => { if (dp?.with) dp.with = remapStr(dp.with); });
    }
    if (Array.isArray(root.pc.drug_log)) {
      root.pc.drug_log.forEach(dl => {
        if (!dl || typeof dl !== 'object') return;
        if (dl.id) dl.id = remapStr(dl.id);
        if (dl.target) dl.target = remapStr(dl.target);
        if (dl.actor) dl.actor = remapStr(dl.actor);
        if (dl.who) dl.who = remapStr(dl.who);
      });
    }
    ['photos', 'spy_shots'].forEach(pKey => {
      if (Array.isArray(root.pc[pKey])) {
        root.pc[pKey].forEach(p => {
          if (!p || typeof p !== 'object') return;
          if (p.with) p.with = remapStr(p.with);
          if (p.actor) p.actor = remapStr(p.actor);
          if (p.about) p.about = remapStr(p.about);
        });
      }
    });
    if (root.pc.steal_trail && typeof root.pc.steal_trail === 'object') {
      if (root.pc.steal_trail.owner) root.pc.steal_trail.owner = remapStr(root.pc.steal_trail.owner);
      remapStrArr(root.pc.steal_trail.rolled);
    }
  }

  if (root.run_records && typeof root.run_records === 'object') {
    const stealKeyMap = {};
    Object.entries(idMap).forEach(([oldK, newK]) => {
      stealKeyMap[`steal.${oldK}`] = `steal.${newK}`;
    });
    _remapObjectKeysTwoPhase(root.run_records, stealKeyMap, false);
  }

  if (root.ongoing_sex && typeof root.ongoing_sex === 'object') {
    _remapObjectKeysTwoPhase(root.ongoing_sex, idMap, false);
    Object.values(root.ongoing_sex).forEach(entry => {
      if (!entry || typeof entry !== 'object') return;
      if (entry.actor) entry.actor = remapStr(entry.actor);
      if (entry.man) entry.man = remapStr(entry.man);
      if (entry.id) entry.id = remapStr(entry.id);
    });
  }

  if (root.sightings && typeof root.sightings === 'object') {
    _remapObjectKeysTwoPhase(root.sightings, idMap, false);
  }

  if (root.flags?.used_condoms && typeof root.flags.used_condoms === 'object') {
    Object.values(root.flags.used_condoms).forEach(uc => {
      if (uc && typeof uc === 'object' && uc.actor) uc.actor = remapStr(uc.actor);
    });
  }

  if (root.flags?.incense && typeof root.flags.incense === 'object') {
    Object.values(root.flags.incense).forEach(inc => {
      if (!inc || typeof inc !== 'object') return;
      if (Array.isArray(inc.dosed)) remapStrArr(inc.dosed);
      else if (inc.dosed && typeof inc.dosed === 'object') _remapObjectKeysTwoPhase(inc.dosed, idMap, false);
      if (Array.isArray(inc.hit)) remapStrArr(inc.hit);
      else if (inc.hit && typeof inc.hit === 'object') _remapObjectKeysTwoPhase(inc.hit, idMap, false);
    });
  }

  if (Array.isArray(root.flags?.town_rumors)) {
    root.flags.town_rumors.forEach(r => {
      if (!r || typeof r !== 'object') return;
      if (r.actor) r.actor = remapStr(r.actor);
      if (r.about) r.about = remapStr(r.about);
    });
  }

  if (Array.isArray(root.orbs)) {
    root.orbs.forEach(orb => {
      if (!orb || typeof orb !== 'object') return;
      if (orb.man) orb.man = remapStr(orb.man);
      if (orb.actor) orb.actor = remapStr(orb.actor);
    });
  }

  // 4. 重算 men_seq（不低於原存檔既有值或目前最大編號）
  let maxRem = 0;
  Object.keys(root.men).forEach(k => {
    const m = /^man(\d+)$/.exec(k);
    if (m) maxRem = Math.max(maxRem, Number(m[1]) || 0);
  });
  const origSeq = Number(initRoot?.men_seq) || 0;
  root.men_seq = Math.max(origSeq, maxRem);

  // 5. 同步編輯器狀態與範本預覽快取鍵（同步 currentSubTab 與 lastDynamicSubTab，並回傳 routeSync）
  const routeSync = { changed: false, nextSubTab: null, nextLastDynamicSubTab: null };
  if (root === saveData) {
    if (typeof currentSubTab === 'string' && currentSubTab.startsWith('man:')) {
      const curId = currentSubTab.slice(4);
      if (idMap[curId]) {
        currentSubTab = `man:${idMap[curId]}`;
        routeSync.changed = true;
        routeSync.nextSubTab = currentSubTab;
      }
    }
    if (typeof lastDynamicSubTab === 'string' && lastDynamicSubTab.startsWith('man:')) {
      const dynId = lastDynamicSubTab.slice(4);
      if (idMap[dynId]) {
        lastDynamicSubTab = `man:${idMap[dynId]}`;
        routeSync.nextLastDynamicSubTab = lastDynamicSubTab;
      }
    }
  }
  if (typeof remapBlueprintManCacheKeys === 'function') {
    remapBlueprintManCacheKeys(idMap);
  }

  return { ok: true, count: oldKeys.length, idMap, menSeq: root.men_seq, routeSync };
}

// [實驗] 直接於存檔新增同居房客（補入最小可用空缺號、自動配房對齊實機：宅邸 room_5→room_1、長屋 nagaya_room_5→nagaya_room_1；支援實驗超額上限與無住房流浪漢）
function addExperimentalResidentMan({ zone = 'auto', roomId: explicitRoomId = '', customName = '', profileMode = 'default', allowOverCap = false, allowHomeless = false, root = saveData, initRoot = (typeof initialSaveData !== 'undefined' ? initialSaveData : null) } = {}) {
  if (!root) return { ok: false, reason: 'no_save' };
  const housing = getResidentHousingStatus(root);
  const effCap = allowOverCap ? housing.expMaxMen : housing.maxMen;
  if (housing.activeMenCount >= effCap) {
    return { ok: false, reason: 'max_men', maxMen: effCap };
  }

  let roomId = '';
  const allValidRooms = [...MANSION_SINGLE_ROOMS, ...NAGAYA_SINGLE_ROOMS];
  if (zone === 'homeless') {
    if (!allowHomeless) return { ok: false, reason: 'homeless_disabled' };
    roomId = '';
  } else if (explicitRoomId) {
    if (!allValidRooms.includes(explicitRoomId) || housing.usedRooms.has(explicitRoomId)) {
      return { ok: false, reason: 'room_occupied' };
    }
    roomId = explicitRoomId;
  } else if (zone === 'house') {
    roomId = housing.freeHouseRooms[0] || '';
    if (!roomId) return { ok: false, reason: 'no_house_room' };
  } else if (zone === 'nagaya') {
    roomId = housing.freeNagayaRoomsRev[0] || '';
    if (!roomId) return { ok: false, reason: 'no_nagaya_room' };
  } else {
    roomId = housing.freeHouseRooms[0] || housing.freeNagayaRoomsRev[0] || '';
    if (!roomId) {
      if (!allowHomeless) return { ok: false, reason: 'no_room' };
      roomId = '';
    }
  }
  const initialLocationRoom = roomId || DEFAULT_RETURN_MAN_ROOM;

  if (!root.men || typeof root.men !== 'object') root.men = {};
  const nextNum = getNextAvailableManNum(root, initRoot);
  const manKey = `man${nextNum}`;
  let maxIdNum = nextNum;
  Object.keys(root.men).forEach(k => {
    const m = /^man(\d+)$/.exec(k);
    if (m) maxIdNum = Math.max(maxIdNum, Number(m[1]) || 0);
  });
  root.men_seq = Math.max(Number(root.men_seq) || 0, Number(initRoot?.men_seq) || 0, maxIdNum);

  const curDay = Number(root.day) || 1;
  const trimmedName = String(customName || '').trim();
  const recAvoid = Array.isArray(root?.flags?.recruits?.men) ? root.flags.recruits.men : [];
  const name = trimmedName || ((typeof pickRandomRecruitName === 'function')
    ? pickRandomRecruitName(recAvoid, root)
    : `Resident ${nextNum}`);

  let pattern = 'chara';
  let power = 'mid';
  let size = 'large';
  let cum_speed = 'normal';
  let axes = {
    approach: 'court',
    keep: 'harem',
    roughness: 'normal',
    stance: 'normal',
    taste_scene: 'lonely',
    taste_trait: 'shy'
  };
  let talents = [];
  let rolledStats = { charm: 50, skill: 50, vitality: 50, stealth: 50 };
  let startMoney = 300;
  let startMood = 50;
  let startInitiative = 5;

  if (profileMode && profileMode !== 'default' && typeof generateRecruitProfile === 'function') {
    const rolled = generateRecruitProfile(profileMode, { name });
    pattern = rolled.pattern || pattern;
    power = rolled.power || power;
    size = rolled.size || size;
    cum_speed = rolled.cum_speed || cum_speed;
    if (rolled.axes && typeof rolled.axes === 'object') axes = rolled.axes;
    const tKeys = (typeof getActiveRecruitTalentKeys === 'function')
      ? getActiveRecruitTalentKeys()
      : (typeof RECRUIT_TALENT_KEYS !== 'undefined' ? RECRUIT_TALENT_KEYS : []);
    talents = tKeys.filter(k => Boolean(rolled[k])).map(id => ({ arg: '', day: 0, id }));

    const cachedStats = (typeof RECRUIT_ROLLED_STATS_META !== 'undefined') ? RECRUIT_ROLLED_STATS_META.get(rolled) : null;
    if (cachedStats) {
      rolledStats = {
        charm: cachedStats.charm ?? 50,
        skill: cachedStats.skill ?? 50,
        vitality: cachedStats.vitality ?? 50,
        stealth: cachedStats.stealth ?? 50
      };
      if (cachedStats.openingPenalty) {
        if (cachedStats.openingPenalty.money !== undefined) startMoney = cachedStats.openingPenalty.money;
        if (cachedStats.openingPenalty.mood !== undefined) startMood = cachedStats.openingPenalty.mood;
        if (cachedStats.openingPenalty.initiative !== undefined) startInitiative = cachedStats.openingPenalty.initiative;
      }
    } else if (typeof rollManFourStats === 'function') {
      const archKey = (typeof RECRUIT_ARCHETYPE_META !== 'undefined') ? RECRUIT_ARCHETYPE_META.get(rolled) : profileMode;
      rolledStats = rollManFourStats(power, archKey);
    }
  }

  // 與現存所有男角雙向初始化 hostility
  const hostility = {};
  Object.entries(root.men).forEach(([otherKey, otherMan]) => {
    if (!otherMan || otherMan.gone) return;
    hostility[otherKey] = 0;
    if (!otherMan.hostility || typeof otherMan.hostility !== 'object') otherMan.hostility = {};
    if (otherMan.hostility[manKey] === undefined) otherMan.hostility[manKey] = 0;
  });

  const newMan = {
    affection: { pc: 0 },
    apology_tried: false,
    art: '',
    axes,
    charm: rolledStats.charm,
    cum_speed,
    date_plans: [],
    drunk: 0,
    exp_past: { count: 1, partners: 1 },
    gave_up: false,
    gone: false,
    hands_off: { days: 0, id: '' },
    hostility,
    idle_day: curDay,
    idle_n: 1,
    idle_slots: 1,
    initiative: startInitiative,
    knowledge: [],
    line_shown: {},
    lust: 20,
    money: startMoney,
    mood: startMood,
    name,
    natural_ntr: true,
    night_visitor: '',
    numbed_day: -1,
    owed: 0,
    own_room: roomId,
    pack: {
      noncon: {
        gave_up: [],
        held: {},
        held_hands_off: '',
        held_steer: '',
        hypno: false,
        sleep_drug: false,
        suggestions: []
      }
    },
    pattern,
    plying: '',
    power,
    recent_log: [],
    refused_steps: [],
    reputation: { trust: 20 },
    room: initialLocationRoom,
    sexlog: {
      acts: {}, best: {}, first_kiss: {}, first_sex: {},
      kisses: {}, n: {}, pairs: {}, partners: {}, recent: {}
    },
    short: name,
    since_day: curDay,
    size,
    skill: rolledStats.skill,
    stat_locks: {},
    stay_room: '',
    stealth: rolledStats.stealth,
    steer: { days: 0, id: '' },
    steps: 0,
    talents,
    target: '',
    today: '',
    today_day: curDay,
    train_at: '',
    trained: false,
    turns: 0,
    vitality: rolledStats.vitality,
    work_at: '',
    work_helped: {},
    worked: false
  };

  newMan.tossed = [];
  newMan.won = {};

  root.men[manKey] = newMan;
  if (typeof captureSessionManOrigin === 'function') captureSessionManOrigin(newMan, false);

  // 為每位女主角補上初始 stranger 關係與 start_relations
  getAllHeroineKeys(root).forEach(hKey => {
    const hObj = root.heroines?.[hKey];
    if (!hObj) return;
    if (!hObj.sides || typeof hObj.sides !== 'object') hObj.sides = {};
    hObj.sides[manKey] = createDefaultHeroineSideForNewMan(hKey, curDay);
    if (root.flags?.start_relations?.[hKey] && typeof root.flags.start_relations[hKey] === 'object') {
      root.flags.start_relations[hKey][manKey] = 'stranger';
    }
  });

  syncFullHouseTitle(root);
  return { ok: true, manKey, roomId, spawnRoom: initialLocationRoom, isHomeless: !roomId, name, menSeq: root.men_seq };
}

// 僅允許安全刪除「本次編輯器新增」的房客（原存檔既有房客鎖定不予刪除）
function removeSessionAddedResidentMan(mKey, root = saveData, initRoot = (typeof initialSaveData !== 'undefined' ? initialSaveData : null)) {
  if (!isSessionAddedMan(mKey, root, initRoot)) {
    return { ok: false, reason: 'not_session_added' };
  }

  const target = root.men[mKey];
  const removedName = target?.name || mKey;
  const removedRoom = target?.own_room || '';

  delete root.men[mKey];

  // 清除所有女角中指向該房客的關係、暫存事件、性交紀錄、跟隨呼叫與情報
  getAllHeroineKeys(root).forEach(hKey => {
    const hObj = root.heroines?.[hKey];
    if (!hObj) return;
    if (hObj.sides && mKey in hObj.sides) delete hObj.sides[mKey];
    if (root.flags?.start_relations?.[hKey] && mKey in root.flags.start_relations[hKey]) {
      delete root.flags.start_relations[hKey][mKey];
    }
    if (hObj.lodge_with === mKey) hObj.lodge_with = '';
    if (hObj.night_invite === mKey) hObj.night_invite = '';
    if (hObj.man_follow && typeof hObj.man_follow === 'object' && hObj.man_follow.man === mKey) {
      delete hObj.man_follow;
    } else if (hObj.man_follow === mKey) {
      hObj.man_follow = '';
    }
    if (hObj.called_man === mKey) {
      hObj.called_man = '';
    } else if (hObj.called_man && typeof hObj.called_man === 'object' && hObj.called_man.man === mKey) {
      delete hObj.called_man;
    }
    if (hObj.sent_to_man && typeof hObj.sent_to_man === 'object' && hObj.sent_to_man.man === mKey) {
      delete hObj.sent_to_man;
    } else if (hObj.sent_to_man === mKey) {
      hObj.sent_to_man = '';
    }

    if (hObj.self && typeof hObj.self === 'object') {
      const s = hObj.self;
      if (s.body_lean === mKey) s.body_lean = '';
      if (s.first_partner === mKey) s.first_partner = '';
      if (s.mark?.by === mKey) {
        s.mark = {};
        s.mark_seen = false;
      }
      if (s.report_due?.man === mKey || s.report_due?.actor === mKey) delete s.report_due;
      if (s.last_sex?.actor === mKey) s.last_sex = {};
      if (Array.isArray(s.undressed_seen_by)) s.undressed_seen_by = s.undressed_seen_by.filter(x => x !== mKey);
      if (s.cum_left && mKey in s.cum_left) delete s.cum_left[mKey];
      if (s.stat_locks && typeof s.stat_locks === 'object' && Object.prototype.hasOwnProperty.call(s.stat_locks, mKey)) {
        delete s.stat_locks[mKey];
        if (Object.keys(s.stat_locks).length === 0 && initRoot?.heroines?.[hKey]?.self?.stat_locks === undefined) {
          delete s.stat_locks;
        }
      }
      if (Array.isArray(s.danger_log)) {
        s.danger_log = s.danger_log.filter(d => d?.actor !== mKey);
      }
      if (s.pregnancy) {
        if (s.pregnancy.by === mKey) s.pregnancy.by = '';
        if (s.pregnancy.believes === mKey) s.pregnancy.believes = '';
        if (s.pregnancy.raised_by === mKey) s.pregnancy.raised_by = '';
        if (Array.isArray(s.pregnancy.candidates)) {
          s.pregnancy.candidates = s.pregnancy.candidates.filter(c => c !== mKey);
        } else if (s.pregnancy.candidates && typeof s.pregnancy.candidates === 'object') {
          delete s.pregnancy.candidates[mKey];
        }
      }
      ['all', 'aware'].forEach(mode => {
        const sl = s.sexlog?.[mode];
        if (!sl || typeof sl !== 'object') return;
        if (sl.partners) delete sl.partners[mKey];
        if (sl.by_actor) delete sl.by_actor[mKey];
        if (sl.pairs) delete sl.pairs[mKey];
        if (sl.kisses && typeof sl.kisses === 'object') {
          delete sl.kisses[mKey];
          Object.keys(sl.kisses).forEach(k => {
            if (sl.kisses[k]?.actor === mKey) delete sl.kisses[k];
          });
        }
        if (sl.first_kiss?.actor === mKey) sl.first_kiss = {};
        if (sl.first_sex?.actor === mKey) sl.first_sex = {};
        if (sl.best?.actor === mKey) sl.best = {};
        if (sl.recent?.actor === mKey) sl.recent = {};
      });
    }

    Object.values(hObj.sides || {}).forEach(side => {
      if (!side || typeof side !== 'object') return;
      if (side.waver_to === mKey) side.waver_to = '';
      if (side.explain_other === mKey) side.explain_other = '';
      if (side.remark_other === mKey) side.remark_other = '';
      if (side.told_seen === mKey) side.told_seen = '';
      if (side.confront === mKey) side.confront = '';
      if (Array.isArray(side.trio_with)) side.trio_with = side.trio_with.filter(x => x !== mKey);
      if (Array.isArray(side.accepted)) side.accepted = side.accepted.filter(x => x !== mKey);
      if (side.accept_how && mKey in side.accept_how) delete side.accept_how[mKey];
      if (side.cheat_days && mKey in side.cheat_days) delete side.cheat_days[mKey];
      if (side.cheat_ok && mKey in side.cheat_ok) delete side.cheat_ok[mKey];
      if (side.man_ok && mKey in side.man_ok) delete side.man_ok[mKey];
      if (side.suspect && mKey in side.suspect) delete side.suspect[mKey];
    });
    if (Array.isArray(hObj.date_plans)) {
      hObj.date_plans = hObj.date_plans.filter(dp => dp?.with !== mKey);
    }
    if (Array.isArray(hObj.knowledge)) {
      hObj.knowledge = hObj.knowledge.filter(item => item?.actor !== mKey && item?.about !== mKey);
    }
  });

  // 清除其他男角的敵對表、情報與行竊／搜查線索
  Object.values(root.men || {}).forEach(other => {
    if (!other) return;
    if (other.hostility && mKey in other.hostility) delete other.hostility[mKey];
    if (Array.isArray(other.knowledge)) {
      other.knowledge = other.knowledge.filter(item => item?.actor !== mKey && item?.about !== mKey);
    }
    if (other.stolen && typeof other.stolen === 'object') {
      if (other.stolen.frame === mKey) other.stolen.frame = '';
      if (Array.isArray(other.stolen.trail)) other.stolen.trail = other.stolen.trail.filter(x => x !== mKey);
    }
    if (other.searched && typeof other.searched === 'object' && Array.isArray(other.searched.trail)) {
      other.searched.trail = other.searched.trail.filter(x => x !== mKey);
    }
  });

  // 清除主角情報、同行、用藥歷史、約會與行竊蹤跡
  if (root.pc && typeof root.pc === 'object') {
    if (Array.isArray(root.pc.knowledge)) {
      root.pc.knowledge = root.pc.knowledge.filter(item => item?.actor !== mKey && item?.about !== mKey);
    }
    if (root.pc.companion === mKey) root.pc.companion = '';
    if (Array.isArray(root.pc.date_plans)) {
      root.pc.date_plans = root.pc.date_plans.filter(dp => dp?.with !== mKey);
    }
    if (Array.isArray(root.pc.drug_log)) {
      root.pc.drug_log = root.pc.drug_log.filter(dl =>
        dl?.id !== mKey && dl?.target !== mKey && dl?.actor !== mKey && dl?.who !== mKey
      );
    }
    if (root.pc.steal_trail && typeof root.pc.steal_trail === 'object') {
      if (root.pc.steal_trail.owner === mKey) {
        delete root.pc.steal_trail;
      } else if (Array.isArray(root.pc.steal_trail.rolled)) {
        root.pc.steal_trail.rolled = root.pc.steal_trail.rolled.filter(x => x !== mKey);
      }
    }
  }

  if (root.run_records && typeof root.run_records === 'object' && (`steal.${mKey}` in root.run_records)) {
    delete root.run_records[`steal.${mKey}`];
  }

  // 清除即時親密互動、目擊、使用保險套、薰香與人里流言
  if (root.ongoing_sex && typeof root.ongoing_sex === 'object') {
    delete root.ongoing_sex[mKey];
    Object.keys(root.ongoing_sex).forEach(k => {
      const entry = root.ongoing_sex[k];
      if (entry && (entry.actor === mKey || entry.man === mKey || entry.id === mKey)) {
        delete root.ongoing_sex[k];
      }
    });
  }
  if (root.sightings && typeof root.sightings === 'object') {
    delete root.sightings[mKey];
  }
  if (root.flags?.used_condoms && typeof root.flags.used_condoms === 'object') {
    Object.keys(root.flags.used_condoms).forEach(rKey => {
      if (root.flags.used_condoms[rKey]?.actor === mKey) delete root.flags.used_condoms[rKey];
    });
  }
  if (root.flags?.incense && typeof root.flags.incense === 'object') {
    Object.values(root.flags.incense).forEach(inc => {
      if (!inc || typeof inc !== 'object') return;
      if (Array.isArray(inc.dosed)) inc.dosed = inc.dosed.filter(x => x !== mKey);
      else if (inc.dosed && typeof inc.dosed === 'object') delete inc.dosed[mKey];
      if (Array.isArray(inc.hit)) inc.hit = inc.hit.filter(x => x !== mKey);
      else if (inc.hit && typeof inc.hit === 'object') delete inc.hit[mKey];
    });
  }
  if (Array.isArray(root.flags?.town_rumors)) {
    root.flags.town_rumors = root.flags.town_rumors.filter(r => r?.actor !== mKey && r?.about !== mKey);
  }

  // 安全回退 men_seq（不低於原存檔值或剩餘最大編號）
  let maxRem = 0;
  Object.keys(root.men || {}).forEach(k => {
    const m = /^man(\d+)$/.exec(k);
    if (m) maxRem = Math.max(maxRem, Number(m[1]) || 0);
  });
  const origSeq = Number(initRoot?.men_seq) || 0;
  root.men_seq = Math.max(origSeq, maxRem);

  // 若本次新增恰好觸發滿房稱號且原存檔原本沒有，刪除後若已不滿房則同步撤回
  reconcileFullHouseTitle(root, initRoot);

  // 清除該房客之範本預覽快取（若有註冊清理鉤子）
  if (typeof clearBlueprintManCacheKey === 'function') {
    clearBlueprintManCacheKey(mKey);
  }

  // 若目前停留於已刪除房客的子分頁，同步切回主角頁防白屏並回傳 routeSync
  const routeSync = { changed: false, nextSubTab: null, nextLastDynamicSubTab: null };
  if (root === saveData) {
    if (typeof currentSubTab === 'string' && currentSubTab === `man:${mKey}`) {
      currentSubTab = 'pc';
      routeSync.changed = true;
      routeSync.nextSubTab = 'pc';
    }
    if (typeof lastDynamicSubTab === 'string' && lastDynamicSubTab === `man:${mKey}`) {
      lastDynamicSubTab = 'pc';
      routeSync.nextLastDynamicSubTab = 'pc';
    }
  }

  return { ok: true, manKey: mKey, name: removedName, roomId: removedRoom, menSeq: root.men_seq, routeSync };
}

const ESTATE_UPGRADE_TITLE_MAP = {
  gold_statue: 'nouveau_landlord',
  signboard: 'famous_house',
  koi_pond: 'elegant_landlord'
};

function isMansionFull(root = saveData) {
  if (!root) return false;
  const used = new Set();
  Object.entries(root.own_rooms || {}).forEach(([hKey, rId]) => {
    if (rId && root.heroines?.[hKey]) used.add(rId);
  });
  Object.values(root.men || {}).forEach(m => {
    if (m && !m.gone && m.own_room) used.add(m.own_room);
  });
  return MANSION_SINGLE_ROOMS.every(r => used.has(r));
}

function syncFullHouseTitle(root = saveData, opts = null) {
  if (!root || !isMansionFull(root)) return false;
  let unlockedNow = false;
  if (hasLegacyTitleSystem(root)) {
    if (!Array.isArray(root.titles_open)) root.titles_open = [];
    if (!root.titles_open.includes('good_landlord')) {
      root.titles_open.push('good_landlord');
      unlockedNow = true;
    }
  }
  if (!root.run_records || typeof root.run_records !== 'object') root.run_records = {};
  const loopNum = Number(root.flags?.loop) || 1;
  if (!root.run_records.house_full) {
    root.run_records.house_full = { count: 1, first_loop: loopNum, last_loop: loopNum };
  } else if (opts?.incrementExisting) {
    root.run_records.house_full.count = (Number(root.run_records.house_full.count) || 0) + 1;
    root.run_records.house_full.last_loop = loopNum;
  }
  return unlockedNow;
}

function syncEstateUpgradeTitles(root = saveData, addedUpgradeIds = null) {
  if (!root || !hasLegacyTitleSystem(root)) return [];
  const srcList = Array.isArray(addedUpgradeIds) ? addedUpgradeIds : (root.estate?.upgrades || []);
  if (!Array.isArray(srcList) || srcList.length === 0) return [];
  if (!Array.isArray(root.titles_open)) root.titles_open = [];

  const newlyUnlocked = [];
  srcList.forEach(upId => {
    const tId = ESTATE_UPGRADE_TITLE_MAP[upId];
    if (tId && !root.titles_open.includes(tId)) {
      root.titles_open.push(tId);
      newlyUnlocked.push(tId);
    }
  });
  return newlyUnlocked;
}

// 計算單一心得條目之消耗點數（Save v54+ 採逐階獨立耗點：2 階 1+2=3pt、3 階 1+2+3=6pt、多子多福/空包彈 3pt、番外 15/1/15/20pt；舊版 Save < 54 維持每級 1pt）
function calcKokoroeSkillSpent(skillId, level, legacyMode = false) {
  const n = Math.max(0, Math.floor(Number(level) || 0));
  if (n <= 0) return 0;
  if (legacyMode) return n;
  const spec = (typeof KOKOROE_SKILL_MAP !== 'undefined' && KOKOROE_SKILL_MAP)
    ? KOKOROE_SKILL_MAP.get(skillId)
    : null;
  if (!spec || !Array.isArray(spec.levels) || spec.levels.length === 0) return n;
  let sum = 0;
  let matchedCount = 0;
  spec.levels.forEach(st => {
    if (st.lv <= n) {
      sum += Number(st.cost) || 1;
      matchedCount += 1;
    }
  });
  if (n > matchedCount) {
    sum += (n - matchedCount);
  }
  return sum;
}

// 計算房東等級與可用心得點數（ver 1.00–1.02 實測鎖定：每 5 項成就升 1 級、每級 +9pt、上限 Lv 20＝180pt）
function getLandlordLevelInfo(achCount) {
  const maxLevel = (typeof LANDLORD_MAX_LEVEL === 'number') ? LANDLORD_MAX_LEVEL : 20;
  const perLevel = (typeof LANDLORD_ACH_PER_LEVEL === 'number') ? LANDLORD_ACH_PER_LEVEL : 5;
  const ptsPerLevel = (typeof LANDLORD_POINTS_PER_LEVEL === 'number') ? LANDLORD_POINTS_PER_LEVEL : 9;
  const gameTotal = (typeof ACHIEVEMENT_GAME_TOTAL === 'number') ? ACHIEVEMENT_GAME_TOTAL : 157;
  const cnt = Math.max(0, Math.floor(Number(achCount) || 0));
  const level = Math.min(maxLevel, 1 + Math.floor(cnt / perLevel));
  const totalPoints = level * ptsPerLevel;
  const isMax = level >= maxLevel;
  const nextNeed = isMax ? 0 : (level * perLevel - cnt);
  const segFilled = isMax ? perLevel : (cnt % perLevel);
  const pct = gameTotal > 0 ? Math.min(100, Math.floor((cnt / gameTotal) * 100)) : 0;
  return { level, maxLevel, totalPoints, nextNeed, segFilled, perLevel, ptsPerLevel, isMax, pct, gameTotal };
}

function setAchievementUnlocked(root, achId, unlocked) {
  if (!root || typeof root !== 'object' || !achId) return false;
  if (!unlocked) {
    if (root.achievements && typeof root.achievements === 'object' && Object.prototype.hasOwnProperty.call(root.achievements, achId)) {
      delete root.achievements[achId];
      return true;
    }
    return false;
  }
  if (!root.achievements || typeof root.achievements !== 'object' || Array.isArray(root.achievements)) {
    root.achievements = {};
  }
  if (Object.prototype.hasOwnProperty.call(root.achievements, achId)) return false;
  let maxSeq = 0;
  Object.values(root.achievements).forEach(entry => {
    const sq = Number(entry?.seq) || 0;
    if (sq > maxSeq) maxSeq = sq;
  });
  const loopNum = Math.max(1, Number(root.flags?.loop) || 1);
  root.achievements[achId] = { loop: loopNum, new: false, seq: maxSeq + 1 };
  return true;
}

function setKokoroeSkillLevel(root, skillId, lv) {
  if (!root || typeof root !== 'object' || !skillId) return false;
  if (!root.kokoroe_levels || typeof root.kokoroe_levels !== 'object' || Array.isArray(root.kokoroe_levels)) {
    root.kokoroe_levels = {};
  }
  const n = Math.max(0, Math.floor(Number(lv) || 0));
  if (n === 0) {
    if (Object.prototype.hasOwnProperty.call(root.kokoroe_levels, skillId)) {
      delete root.kokoroe_levels[skillId];
      return true;
    }
    return false;
  }
  const spec = (typeof KOKOROE_SKILL_MAP !== 'undefined' && KOKOROE_SKILL_MAP)
    ? KOKOROE_SKILL_MAP.get(skillId)
    : null;
  if (Array.isArray(spec?.excludes)) {
    spec.excludes.forEach(exId => { delete root.kokoroe_levels[exId]; });
  }
  root.kokoroe_levels[skillId] = n;
  return true;
}

function getPcTitlePointsInfo(root = saveData) {
  const legacyMode = hasLegacyTitleSystem(root);
  let spent = 0;
  Object.entries(getPcSkillLevelsObj(root, false)).forEach(([skillId, lv]) => {
    spent += calcKokoroeSkillSpent(skillId, lv, legacyMode);
  });
  const achCount = (root?.achievements && typeof root.achievements === 'object' && !Array.isArray(root.achievements))
    ? Object.keys(root.achievements).length
    : 0;
  if (!legacyMode) {
    const lvInfo = getLandlordLevelInfo(achCount);
    const total = lvInfo.totalPoints;
    return {
      total,
      openCount: 0,
      spent,
      rem: total - spent,
      isAchievementMode: true,
      achCount,
      landlordLevel: lvInfo.level,
      maxLandlordLevel: lvInfo.maxLevel,
      nextLevelNeed: lvInfo.nextNeed,
      achTotal: lvInfo.gameTotal,
      achPct: lvInfo.pct
    };
  }
  const openSet = new Set((Array.isArray(root?.titles_open) ? root.titles_open : []).filter(id => id && id !== 'landlord'));
  const openCount = openSet.size;
  const total = 1 + openCount; // 預設「大家 (landlord)」自帶 1 點 ＋ 已解鎖稱號數
  return { total, openCount, spent, rem: total - spent, isAchievementMode: false, achCount };
}

// 2. 公開戀人 (is_public) 雙向連動全員 knowledge
function syncPublicLoverKnowledge(hKey, actorKey, isPublic) {
  if (!saveData || !hKey || !actorKey) return;
  const curDay = Number(saveData.day) || 1;

  const isTargetEntry = (item) =>
    item &&
    item.about === hKey &&
    item.actor === actorKey &&
    item.kind === "lover" &&
    item.source === "public";

  const holders = [];
  if (saveData.pc) holders.push({ id: "pc", obj: saveData.pc });
  Object.entries(saveData.heroines || {}).forEach(([k, obj]) => holders.push({ id: k, obj }));
  Object.entries(saveData.men || {}).forEach(([k, obj]) => holders.push({ id: k, obj }));

  holders.forEach(({ id, obj }) => {
    if (!obj || typeof obj !== 'object') return;
    if (isPublic) {
      if (obj.gone) return;
      if (id === hKey || id === actorKey) return;
      if (!Array.isArray(obj.knowledge)) obj.knowledge = [];
      if (!obj.knowledge.some(isTargetEntry)) {
        obj.knowledge.push({
          about: hKey,
          actor: actorKey,
          day: curDay,
          kind: "lover",
          room: obj.room || "",
          source: "public"
        });
      }
    } else if (Array.isArray(obj.knowledge)) {
      obj.knowledge = obj.knowledge.filter(item => !isTargetEntry(item));
    }
  });
}

// 3. 懷孕證據鏈補齊與親密經歷清理
function syncPregnancyEvidenceChain(hKey, targetActor) {
  const h = saveData.heroines?.[hKey];
  if (!h || !h.self) return;
  const cDay = h.self.pregnancy?.conceived_day || saveData.day || 1;

  if (!Array.isArray(h.self.danger_log)) h.self.danger_log = [];
  // B2-BUG-01：保留所有其他對象紀錄，僅移除同對象既有 inside 條目後重新補入
  h.self.danger_log = h.self.danger_log.filter(d => !(d && d.actor === targetActor && d.way === "inside"));
  h.self.danger_log.push({
    actor: targetActor,
    aware: true,
    believed: "danger",
    day: cDay,
    way: "inside"
  });

  const aware = h.self.sexlog?.aware;
  if (aware) {
    if (!aware.pairs) aware.pairs = {};
    if (!aware.pairs[targetActor]) aware.pairs[targetActor] = { best: {}, recent: [] };
    const recArr = aware.pairs[targetActor].recent;
    if (Array.isArray(recArr) && recArr.length > 0) {
      recArr[0].condom = false;
      recArr[0].believed_condom = false;
      recArr[0].cum_inside = Math.max(1, recArr[0].cum_inside || 1);
      recArr[0].day = cDay;
    } else {
      aware.pairs[targetActor].recent = [{
        actor: targetActor, acts: ["missionary"], believed_condom: false, cheat: false,
        coerced: false, condom: false, cum_holed: 0, cum_inside: 1, day: cDay,
        drunk: false, faints: 0, forced: false, hypno: false, inserted: true,
        invited: "him", orgasms: 1, pct: 300, position: "missionary", rating: "good",
        room: h.room || "living", satisfaction: 80, seq: 1, sleeping: false, slot: 1, together: 1
      }];
    }
  }
}

function wipeHeroineHistoryScoped(hKey, targetActor, scope = "both") {
  const h = saveData.heroines?.[hKey];
  if (!h) return;
  const targets = targetActor === "ALL" ? ['pc', ...Object.keys(saveData.men || {})] : [targetActor];

  targets.forEach(aKey => {
    const awareObj = h.self?.sexlog?.aware;
    if (awareObj) {
      if (awareObj.partners) delete awareObj.partners[aKey];
      if (awareObj.pairs) delete awareObj.pairs[aKey];
      if (awareObj.kisses) delete awareObj.kisses[aKey];
      if (awareObj.first_kiss?.actor === aKey) awareObj.first_kiss = {};
      if (awareObj.first_sex?.actor === aKey) awareObj.first_sex = {};
      if (awareObj.best?.actor === aKey) awareObj.best = {};
      if (awareObj.recent?.actor === aKey) awareObj.recent = {};
    }

    if (scope === "aware_only") {
      if (Array.isArray(h.self?.danger_log)) {
        h.self.danger_log.forEach(d => { if (d && d.actor === aKey) d.aware = false; });
      }
      return;
    }

    const side = h.sides?.[aKey];
    if (side) {
      side.kissed = false; side.sex_count = 0; side.consensual_count = 0; side.creampie_count = 0;
      side.cheat_count = 0; side.faint_count = 0; side.friend_sex = 0; side.hate_sex = 0;
      side.unaware_sex_count = 0; side.rel_sex_base = 0; side.surpass_count = 0; side.dev = 0;
      side.last_pct = 0; side.last_satisfaction = 0; side.max_satisfaction = 0;
      side.great_day = -99; side.last_cheat_day = 0;
      side.acts = {}; side.best_sex = {}; side.recent_sex = {}; side.scene_carry = {};
    }

    const allObj = h.self?.sexlog?.all;
    if (allObj) {
      if (allObj.partners) delete allObj.partners[aKey];
      if (allObj.pairs) delete allObj.pairs[aKey];
      if (allObj.kisses) delete allObj.kisses[aKey];
      if (allObj.first_kiss?.actor === aKey) allObj.first_kiss = {};
      if (allObj.first_sex?.actor === aKey) allObj.first_sex = {};
      if (allObj.best?.actor === aKey) allObj.best = {};
      if (allObj.recent?.actor === aKey) allObj.recent = {};
    }

    if (aKey !== 'pc' && saveData.men?.[aKey]) {
      const man = saveData.men[aKey];
      if (Array.isArray(man.recent_log)) man.recent_log = man.recent_log.filter(item => item?.heroine !== hKey);
      if (man.sexlog) {
        if (man.sexlog.partners) delete man.sexlog.partners[hKey];
        if (man.sexlog.pairs) delete man.sexlog.pairs[hKey];
        if (man.sexlog.kisses) delete man.sexlog.kisses[hKey];
        if (man.sexlog.first_kiss?.heroine === hKey) man.sexlog.first_kiss = {};
        if (man.sexlog.first_sex?.heroine === hKey) man.sexlog.first_sex = {};
        if (man.sexlog.best?.heroine === hKey) man.sexlog.best = {};
        if (man.sexlog.recent?.heroine === hKey) man.sexlog.recent = {};
      }
    } else if (aKey === 'pc' && Array.isArray(saveData.pc?.recent_log)) {
      saveData.pc.recent_log = saveData.pc.recent_log.filter(item => item?.heroine !== hKey);
    }

    if (h.self?.cum_left) delete h.self.cum_left[aKey];
    if (h.self?.mark?.by === aKey) { h.self.mark = {}; h.self.mark_seen = false; }
    if (Array.isArray(h.self?.danger_log)) h.self.danger_log = h.self.danger_log.filter(d => d?.actor !== aKey);
    if (h.self?.last_sex?.actor === aKey) h.self.last_sex = {};
  });

  if (scope === "both") {
    let remTotalSex = 0;
    Object.values(h.sides || {}).forEach(s => { remTotalSex += Number(s?.sex_count) || 0; });
    if (targetActor === "ALL" || remTotalSex === 0) {
      if (h.self) {
        const keepPastFirst = targetActor !== "ALL" && h.self.first_partner === "past" && (Number(h.exp_past?.count) > 0);
        if (!keepPastFirst) h.self.first_partner = "";
      }
      if (h.self?.parts) { h.self.parts.mouth = 0; h.self.parts.breast = 0; h.self.parts.pussy = 0; }
    } else if (h.self?.first_partner === targetActor) {
      // B2-BUG-02：仍有其他對象經驗時保留部位開發度，僅重算 first_partner
      const allObj = h.self?.sexlog?.all;
      let nextFirst = allObj?.first_sex?.actor || "";
      if (!nextFirst && allObj?.pairs) {
        let bestDay = Infinity;
        Object.entries(allObj.pairs).forEach(([ak, pair]) => {
          const d = Number(pair?.first_sex?.day);
          if (Number.isFinite(d) && d > 0 && d < bestDay) {
            bestDay = d;
            nextFirst = ak;
          }
        });
      }
      if (!nextFirst) {
        const foundEntry = Object.entries(h.sides || {}).find(([, s]) => (Number(s?.sex_count) || 0) > 0);
        nextFirst = foundEntry ? foundEntry[0] : "";
      }
      h.self.first_partner = nextFirst;
    }
  }

  recalcSexTotals(hKey, { scope });
}

function recalcSexTotals(hKey, opts = null) {
  const h = saveData.heroines?.[hKey];
  if (!h || !h.sides) return;

  let totalSexAll = 0;
  let totalCreampieAll = 0;
  Object.values(h.sides).forEach(s => {
    totalSexAll += Number(s?.sex_count) || 0;
    totalCreampieAll += Number(s?.creampie_count) || 0;
  });

  // 1) 裏層（all）：依各對象 sides 加總
  const allObj = h.self?.sexlog?.all;
  if (allObj?.n) {
    allObj.n.sex = totalSexAll;
    allObj.n.creampie = totalCreampieAll;
    if (totalSexAll === 0) {
      allObj.n.orgasms = 0;
      allObj.n.cheat = 0;
      allObj.n.together = 0;
      allObj.n.climax_fast = 0;
      allObj.n.climax_slow = 0;
      allObj.n.creampie_wanted = 0;
      allObj.acts = {};
    }
  }

  // 2) 表層（aware）：獨立依 aware.partners / aware.pairs 重算，絕不把 all 覆蓋進 aware（修復 B2-BUG-02）
  const awareObj = h.self?.sexlog?.aware;
  if (awareObj?.n) {
    const awarePartners = (awareObj.partners && typeof awareObj.partners === 'object') ? awareObj.partners : {};
    const awarePairs = (awareObj.pairs && typeof awareObj.pairs === 'object') ? awareObj.pairs : {};
    const awareActorKeys = new Set([...Object.keys(awarePartners), ...Object.keys(awarePairs)]);

    let awareSex = 0;
    awareActorKeys.forEach(ak => {
      if (Object.prototype.hasOwnProperty.call(awarePartners, ak)) {
        awareSex += Number(awarePartners[ak]) || 0;
      } else {
        awareSex += Number(awarePairs[ak]?.n?.sex) || 0;
      }
    });
    if (awareSex > totalSexAll) awareSex = totalSexAll;
    awareObj.n.sex = awareSex;

    if (awareSex === 0) {
      awareObj.n.creampie = 0;
      awareObj.n.creampie_wanted = 0;
      awareObj.n.orgasms = 0;
      awareObj.n.cheat = 0;
      awareObj.n.together = 0;
      awareObj.n.climax_fast = 0;
      awareObj.n.climax_slow = 0;
      awareObj.acts = {};
    } else {
      const pairEntries = Object.values(awarePairs).filter(p => p && p.n && typeof p.n === 'object');
      if (pairEntries.length > 0) {
        const sumField = (field) => pairEntries.reduce((acc, p) => acc + (Number(p.n[field]) || 0), 0);
        awareObj.n.creampie = Math.min(sumField('creampie'), totalCreampieAll);
        if (opts?.scope === 'aware_only' || opts?.scope === 'both') {
          awareObj.n.orgasms = sumField('orgasms');
          awareObj.n.cheat = sumField('cheat');
          awareObj.n.together = sumField('together');
          awareObj.n.climax_fast = sumField('climax_fast');
          awareObj.n.climax_slow = sumField('climax_slow');
          if ('creampie_wanted' in awareObj.n) awareObj.n.creampie_wanted = sumField('creampie_wanted');
        }
      } else {
        awareObj.n.creampie = Math.min(Number(awareObj.n.creampie) || 0, totalCreampieAll);
      }
    }
  }

  if (h.talent_counts) {
    h.talent_counts.creampies = totalCreampieAll;
    if (totalSexAll === 0) {
      h.talent_counts.orgasms = 0;
      h.talent_counts.cheats = 0;
    }
  }
}

// ==========================================
// 共用純邏輯契約：全存檔約會彙整與特殊日期事件行程衝突偵測（嚴格零 DOM）
// ==========================================

function collectAllDatePlans(root = null) {
  const r = root || saveData;
  if (!r || typeof r !== 'object') return [];
  const out = [];

  const pcPlans = Array.isArray(r.pc?.date_plans) ? r.pc.date_plans : [];
  const pcName = r.pc?.name || (typeof L === 'function' ? L('common.pc_default') : '主角');
  pcPlans.forEach((plan, idx) => {
    if (!plan || typeof plan !== 'object') return;
    out.push({
      uid: `pc:${idx}`,
      ownerType: 'pc',
      ownerKey: 'pc',
      ownerName: pcName,
      plan,
      planIdx: idx,
      day: Number(plan.day) || 0,
      slot: String(plan.slot || ''),
      withKey: String(plan.with || ''),
      met: Boolean(plan.met)
    });
  });

  const activeMen = (typeof getActiveManKeys === 'function')
    ? getActiveManKeys(r)
    : Object.keys(r.men || {}).filter(k => !r.men?.[k]?.gone);
  activeMen.forEach(mKey => {
    const m = r.men?.[mKey];
    if (!m || !Array.isArray(m.date_plans)) return;
    const mName = m.name || mKey;
    m.date_plans.forEach((plan, idx) => {
      if (!plan || typeof plan !== 'object') return;
      out.push({
        uid: `${mKey}:${idx}`,
        ownerType: 'man',
        ownerKey: mKey,
        ownerName: mName,
        plan,
        planIdx: idx,
        day: Number(plan.day) || 0,
        slot: String(plan.slot || ''),
        withKey: String(plan.with || ''),
        met: Boolean(plan.met)
      });
    });
  });

  return out;
}

function detectDailyEventConflicts(root = null, opts = {}) {
  const r = root || saveData;
  const curDay = Number(r?.day) || 1;
  const mode = opts.mode === 'today' ? 'today' : 'next';
  const eventId = String(opts.eventId || '').trim();
  const targetDay = mode === 'today' ? curDay : Math.max(1, Math.floor(Number(opts.targetDay) || (curDay + 1)));
  const guestSet = new Set(Array.isArray(opts.banquetGuestIds) ? opts.banquetGuestIds.filter(Boolean) : []);

  let blockedReason = '';
  let existingEventWarning = null;
  const dateConflicts = [];
  const liveConflicts = [];
  const guestWarnings = [];

  if (!r || typeof r !== 'object') {
    return { targetDay, blockedReason, existingEventWarning, dateConflicts, liveConflicts, guestWarnings, hasAnyConflict: false };
  }

  // 1) 硬阻擋與單槽覆蓋判定（Save v52 僅單一 today_event / next_event 物件槽位；當日運行中事件禁止覆蓋）
  const activeTodayId = String(r.flags?.today_event?.id || '').trim();
  const existingNextId = String(r.flags?.next_event?.id || '').trim();
  const existingNextDay = Number(r.flags?.next_event?.day) || 0;

  if (mode === 'today' && activeTodayId) {
    blockedReason = 'today_event_active';
  } else if (mode === 'next' && existingNextId) {
    if (eventId && existingNextId === eventId && existingNextDay === targetDay) {
      blockedReason = 'duplicate_same_event';
    } else {
      existingEventWarning = {
        kind: 'next_overwrite',
        existingId: existingNextId,
        day: existingNextDay || targetDay,
        sameDay: existingNextDay === targetDay,
        sameType: existingNextId === eventId
      };
    }
  }

  // 2) 檢查目標日之約會計畫衝突（宴會特別標示傍晚／夜晚／深夜或受邀女角）
  const eveningSlots = new Set(['evening', 'night', 'late']);
  const allPlans = collectAllDatePlans(r);
  allPlans.forEach(entry => {
    if (entry.day !== targetDay) return;
    const isEvening = eveningSlots.has(entry.slot);
    const involvesGuest = guestSet.size > 0 && guestSet.has(entry.withKey);
    const isHigh = eventId === 'banquet' ? (isEvening || involvesGuest) : false;
    dateConflicts.push({
      ...entry,
      isEvening,
      involvesGuest,
      severity: isHigh ? 'high' : 'info'
    });
  });

  // 3) 若目標日即今日，檢查進行中的即時親密與約會狀態
  if (targetDay === curDay) {
    Object.values(r.ongoing_sex || {}).forEach(sEntry => {
      if (!sEntry || typeof sEntry !== 'object') return;
      const hId = sEntry.id || sEntry.scene?.id || '';
      const aId = sEntry.actor || sEntry.scene?.actor || '';
      if (hId || aId) {
        liveConflicts.push({ kind: 'ongoing_sex', heroKey: hId, actorKey: aId, room: sEntry.room || '' });
      }
    });
    const activeMen = (typeof getActiveManKeys === 'function')
      ? getActiveManKeys(r)
      : Object.keys(r.men || {}).filter(k => !r.men?.[k]?.gone);
    activeMen.forEach(mKey => {
      const dn = r.men?.[mKey]?.date_now;
      if (dn && dn.with) {
        const curRoom = (Array.isArray(dn.course) && dn.course[Number(dn.at)])
          ? dn.course[Number(dn.at)]
          : (r.men?.[mKey]?.room || '');
        liveConflicts.push({ kind: 'date_now', heroKey: dn.with, actorKey: mKey, room: curRoom });
      }
    });
  }

  // 4) 若為宴會且有選取賓客，檢查女角目前狀態（熟睡 / 醉倒 / 臨盆 / 準備離開）
  if (eventId === 'banquet' && guestSet.size > 0) {
    guestSet.forEach(hKey => {
      const h = r.heroines?.[hKey];
      if (!h) return;
      const reasons = [];
      if (targetDay === curDay && h.self?.asleep) reasons.push('asleep');
      if (targetDay === curDay && (Number(h.self?.drunk) || 0) >= 3) reasons.push('dead_drunk');
      const pregDays = Number(h.self?.pregnancy?.days) || 0;
      if (pregDays > 0 && (pregDays + Math.max(0, targetDay - curDay)) >= 13) reasons.push('near_birth');
      if (h.leaving && typeof h.leaving === 'object' && Object.keys(h.leaving).length > 0) reasons.push('leaving');
      if (reasons.length > 0) {
        guestWarnings.push({ hKey, reasons });
      }
    });
  }

  const hasAnyConflict = Boolean(
    blockedReason ||
    existingEventWarning ||
    dateConflicts.length > 0 ||
    liveConflicts.length > 0 ||
    guestWarnings.length > 0
  );

  return { targetDay, blockedReason, existingEventWarning, dateConflicts, liveConflicts, guestWarnings, hasAnyConflict };
}

function detectDatePlanConflicts(allPlans = []) {
  const list = Array.isArray(allPlans) ? allPlans : [];
  const heroBuckets = new Map();
  const ownerBuckets = new Map();

  list.forEach(entry => {
    if (!entry || typeof entry !== 'object') return;
    const day = Number(entry.day) || 0;
    const slot = String(entry.slot || '').trim();
    if (day <= 0 || !slot) return;

    const withKey = String(entry.withKey || '').trim();
    if (withKey) {
      const hBucketKey = `${day}|${slot}|${withKey}`;
      if (!heroBuckets.has(hBucketKey)) heroBuckets.set(hBucketKey, []);
      heroBuckets.get(hBucketKey).push(entry);
    }

    const ownerKey = String(entry.ownerKey || '').trim();
    if (ownerKey) {
      const oBucketKey = `${day}|${slot}|${ownerKey}`;
      if (!ownerBuckets.has(oBucketKey)) ownerBuckets.set(oBucketKey, []);
      ownerBuckets.get(oBucketKey).push(entry);
    }
  });

  const heroConflictGroups = new Map();
  const ownerConflictGroups = new Map();
  const byUid = new Map();

  const ensureUidRec = (uid) => {
    if (!byUid.has(uid)) {
      byUid.set(uid, {
        heroConflict: false,
        ownerConflict: false,
        heroConflictPartners: [],
        ownerConflictHeroines: []
      });
    }
    return byUid.get(uid);
  };

  heroBuckets.forEach((group, key) => {
    if (group.length < 2) return;
    heroConflictGroups.set(key, group);
    group.forEach(entry => {
      const rec = ensureUidRec(entry.uid);
      rec.heroConflict = true;
      const partners = [];
      const seen = new Set();
      group.forEach(other => {
        if (other.uid === entry.uid) return;
        const label = other.ownerName || other.ownerKey || '';
        if (label && !seen.has(label)) {
          seen.add(label);
          partners.push(label);
        }
      });
      rec.heroConflictPartners = partners;
    });
  });

  ownerBuckets.forEach((group, key) => {
    if (group.length < 2) return;
    ownerConflictGroups.set(key, group);
    group.forEach(entry => {
      const rec = ensureUidRec(entry.uid);
      rec.ownerConflict = true;
      const heroines = [];
      const seen = new Set();
      group.forEach(other => {
        if (other.uid === entry.uid) return;
        const wk = String(other.withKey || '').trim();
        const hLabel = wk
          ? ((typeof getHeroineName === 'function') ? getHeroineName(wk, true) : wk)
          : '—';
        if (!seen.has(hLabel)) {
          seen.add(hLabel);
          heroines.push(hLabel);
        }
      });
      rec.ownerConflictHeroines = heroines;
    });
  });

  const totalConflictPlans = byUid.size;
  return {
    heroConflictGroups,
    ownerConflictGroups,
    byUid,
    totalConflictPlans,
    hasAnyConflict: totalConflictPlans > 0
  };
}

function moveDatePlanOwner(root, fromOwnerType, fromOwnerKey, planIdx, toOwnerType, toOwnerKey, initRoot = null) {
  const r = root || saveData;
  if (!r || typeof r !== 'object') return { ok: false, reason: 'invalid_target' };

  const fType = fromOwnerType === 'pc' ? 'pc' : 'man';
  const fKey = fType === 'pc' ? 'pc' : String(fromOwnerKey || '');
  const tType = toOwnerType === 'pc' ? 'pc' : 'man';
  const tKey = tType === 'pc' ? 'pc' : String(toOwnerKey || '');

  if (!fKey || !tKey) return { ok: false, reason: 'invalid_target' };
  if (fKey === tKey) return { ok: false, reason: 'same_owner' };

  const fromOwner = fType === 'pc' ? r.pc : r.men?.[fKey];
  const toOwner = tType === 'pc' ? r.pc : r.men?.[tKey];
  if (!fromOwner || !Array.isArray(fromOwner.date_plans)) {
    return { ok: false, reason: 'invalid_target' };
  }
  if (!Number.isInteger(planIdx) || planIdx < 0 || planIdx >= fromOwner.date_plans.length) {
    return { ok: false, reason: 'invalid_target' };
  }
  if (!toOwner || typeof toOwner !== 'object' || (tType === 'man' && toOwner.gone)) {
    return { ok: false, reason: 'invalid_target' };
  }

  // 原物件完整搬移，保留 broke / broke_sex / with_pc 等所有附加條件鍵與未知屬性
  const [moved] = fromOwner.date_plans.splice(planIdx, 1);

  if (fromOwner.date_plans.length === 0) {
    const ir = initRoot !== null ? initRoot : (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
    const hadInitKey = fType === 'pc'
      ? (ir?.pc?.date_plans !== undefined)
      : (ir?.men?.[fKey]?.date_plans !== undefined);
    if (!hadInitKey) {
      delete fromOwner.date_plans;
    }
  }

  if (tType === 'pc') {
    if (!moved.made) {
      moved.made = `${Number(r.day) || 1}:${r.slot || 'early'}`;
    }
  } else if (moved.made !== undefined) {
    delete moved.made;
  }

  if (!Array.isArray(toOwner.date_plans)) toOwner.date_plans = [];
  toOwner.date_plans.push(moved);
  return { ok: true, newIdx: toOwner.date_plans.length - 1 };
}

function getHeroineDateSpotStats(hKey, root = null) {
  const r = root || saveData;
  const key = String(hKey || '');
  const rawDates = r?.heroines?.[key]?.dates;
  const visited = [];

  if (rawDates && typeof rawDates === 'object' && !Array.isArray(rawDates)) {
    Object.entries(rawDates).forEach(([roomId, info]) => {
      if (!roomId || !info || typeof info !== 'object') return;
      visited.push({
        roomId,
        count: Number(info.count) || 0,
        day: Number(info.day) || 0
      });
    });
  }

  visited.sort((a, b) => (b.count - a.count) || (b.day - a.day) || a.roomId.localeCompare(b.roomId));

  const visitedSet = new Set(visited.map(v => v.roomId));
  const knownSpots = (typeof KNOWN_DATE_SPOT_IDS !== 'undefined' && Array.isArray(KNOWN_DATE_SPOT_IDS))
    ? KNOWN_DATE_SPOT_IDS
    : [];
  const unvisited = knownSpots.filter(id => !visitedSet.has(id));
  const totalVisits = visited.reduce((acc, v) => acc + v.count, 0);

  return {
    hKey: key,
    visited,
    unvisited,
    totalVisits,
    visitedSpotCount: visited.length
  };
}


// ============================================================================
// 進行中約會 (men.<man>.date_now) 純邏輯層（嚴格零 DOM／零全域視窗依賴）
// ============================================================================
const ONGOING_DATE_SPOT_POOL = [
  'village_market', 'village_street', 'village_bamboo',
  'shrine_grounds', 'shrine_woods',
  'forest_path', 'forest_mushroom',
  'mountain_trail', 'mountain_river', 'mountain_moriya',
  'scarlet_gate', 'scarlet_hall', 'scarlet_library', 'scarlet_lake',
  'mayohiga_garden', 'mayohiga_engawa'
];

function _cloneDateNowVal(val) {
  if (val === null || val === undefined || typeof val !== 'object') return val;
  if (typeof structuredClone === 'function') {
    try { return structuredClone(val); } catch (_) {}
  }
  return JSON.parse(JSON.stringify(val));
}

function _stableDateNowJson(val) {
  if (val === undefined) return '__UNDEF__';
  if (val === null || typeof val !== 'object') return JSON.stringify(val);
  if (Array.isArray(val)) return '[' + val.map(_stableDateNowJson).join(',') + ']';
  const ks = Object.keys(val).sort();
  return '{' + ks.map(k => JSON.stringify(k) + ':' + _stableDateNowJson(val[k])).join(',') + '}';
}

function collectOngoingDates(root = null, initRoot = null) {
  const r = root || saveData;
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  if (!r || !r.men || typeof r.men !== 'object') return [];

  const activeMen = (typeof getActiveManKeys === 'function')
    ? getActiveManKeys(r)
    : Object.keys(r.men).filter(k => r.men[k] && !r.men[k].gone).sort(_compareManKeysLogic);

  const list = [];
  activeMen.forEach(mKey => {
    const m = r.men[mKey];
    const dn = m?.date_now;
    if (!dn || typeof dn !== 'object' || !dn.with) return;

    const course = Array.isArray(dn.course) ? dn.course.slice() : [];
    const at = Number.isFinite(Number(dn.at)) ? Math.max(0, Math.round(Number(dn.at))) : 0;
    const clampedIdx = course.length > 0 ? Math.min(at, course.length - 1) : -1;
    const currentRoom = clampedIdx >= 0 ? String(course[clampedIdx] || '') : '';
    const heroKey = String(dn.with);
    const manRoom = String(m.room || '');
    const heroRoom = String(r.heroines?.[heroKey]?.room || '');
    const initDn = ir?.men?.[mKey]?.date_now;

    list.push({
      manKey: mKey,
      heroKey,
      dateNow: dn,
      course,
      at,
      isPastLastStop: course.length > 0 && at >= course.length,
      currentRoom,
      manRoom,
      heroRoom,
      isLocationSynced: Boolean(currentRoom && manRoom === currentRoom && (!r.heroines?.[heroKey] || heroRoom === currentRoom)),
      fun: Number.isFinite(Number(dn.fun)) ? Number(dn.fun) : 0,
      seenPc: Boolean(dn.seen_pc),
      initDateNow: initDn,
      hasChanges: _stableDateNowJson(initDn) !== _stableDateNowJson(dn)
    });
  });

  return list;
}

function isOngoingDateFieldChanged(initRoot, curRoot, manKey, field) {
  const iDn = initRoot?.men?.[manKey]?.date_now;
  const cDn = curRoot?.men?.[manKey]?.date_now;
  return _stableDateNowJson(iDn?.[field]) !== _stableDateNowJson(cDn?.[field]);
}

function setOngoingDateAt(root, manKey, nextAt) {
  const r = root || saveData;
  const dn = r?.men?.[manKey]?.date_now;
  if (!dn || typeof dn !== 'object') return false;
  const maxAt = Array.isArray(dn.course) ? dn.course.length : 10;
  const n = Math.round(Number(nextAt));
  if (!Number.isFinite(n)) return false;
  dn.at = Math.max(0, Math.min(maxAt, n));
  return true;
}

function setOngoingDateFun(root, manKey, val) {
  const r = root || saveData;
  const dn = r?.men?.[manKey]?.date_now;
  if (!dn || typeof dn !== 'object') return false;
  const n = Math.round(Number(val));
  if (!Number.isFinite(n)) return false;
  dn.fun = Math.max(-99, Math.min(999, n));
  return true;
}

function setOngoingDateSeenPc(root, manKey, seen) {
  const r = root || saveData;
  const dn = r?.men?.[manKey]?.date_now;
  if (!dn || typeof dn !== 'object') return false;
  dn.seen_pc = Boolean(seen);
  return true;
}

function setOngoingDateCourseStop(root, manKey, stopIdx, roomId) {
  const r = root || saveData;
  const dn = r?.men?.[manKey]?.date_now;
  const idx = Number(stopIdx);
  const rid = String(roomId || '').trim();
  if (!dn || !Array.isArray(dn.course) || !Number.isInteger(idx) || idx < 0 || idx >= dn.course.length || !rid) {
    return false;
  }
  dn.course[idx] = rid;
  return true;
}

function addOngoingDateCourseStop(root, manKey, roomId = '') {
  const r = root || saveData;
  const dn = r?.men?.[manKey]?.date_now;
  if (!dn || typeof dn !== 'object') return false;
  if (!Array.isArray(dn.course)) dn.course = [];
  let nextSpot = String(roomId || '').trim();
  if (!nextSpot) {
    const lastSpot = dn.course[dn.course.length - 1] || '';
    const candidate = ONGOING_DATE_SPOT_POOL.find(sp => !dn.course.includes(sp))
      || ONGOING_DATE_SPOT_POOL.find(sp => sp !== lastSpot)
      || 'village_market';
    nextSpot = candidate;
  }
  dn.course.push(nextSpot);
  return true;
}

function removeOngoingDateCourseStop(root, manKey, stopIdx) {
  const r = root || saveData;
  const dn = r?.men?.[manKey]?.date_now;
  const idx = Number(stopIdx);
  if (!dn || !Array.isArray(dn.course) || dn.course.length <= 1 || !Number.isInteger(idx) || idx < 0 || idx >= dn.course.length) {
    return false;
  }
  dn.course.splice(idx, 1);
  if (Number(dn.at) > dn.course.length) {
    dn.at = dn.course.length;
  }
  return true;
}

function syncOngoingDateParticipantsRoom(root, manKey) {
  const r = root || saveData;
  const m = r?.men?.[manKey];
  const dn = m?.date_now;
  if (!dn || typeof dn !== 'object' || !Array.isArray(dn.course) || dn.course.length === 0) return false;
  const idx = Math.max(0, Math.min(Math.round(Number(dn.at) || 0), dn.course.length - 1));
  const targetRoom = String(dn.course[idx] || '');
  if (!targetRoom) return false;
  m.room = targetRoom;
  if (dn.with && r.heroines?.[dn.with]) {
    r.heroines[dn.with].room = targetRoom;
  }
  return true;
}

function cancelOngoingDate(root, manKey) {
  const r = root || saveData;
  const m = r?.men?.[manKey];
  if (!m || !m.date_now) return false;
  delete m.date_now;
  return true;
}

function revertOngoingDateField(root, initRoot, manKey, field) {
  const r = root || saveData;
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  const dn = r?.men?.[manKey]?.date_now;
  if (!dn || typeof dn !== 'object' || !field) return false;
  const initDn = ir?.men?.[manKey]?.date_now;
  if (initDn && Object.prototype.hasOwnProperty.call(initDn, field)) {
    dn[field] = _cloneDateNowVal(initDn[field]);
  } else {
    delete dn[field];
  }
  return true;
}

function revertOngoingDate(root, initRoot, manKey) {
  const r = root || saveData;
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  const m = r?.men?.[manKey];
  if (!m) return false;
  const initDn = ir?.men?.[manKey]?.date_now;
  if (initDn === undefined) {
    delete m.date_now;
  } else {
    m.date_now = _cloneDateNowVal(initDn);
  }
  return true;
}


// ============================================================================
// 全站動態房名與建築前綴統一引擎（嚴格零 DOM／零全域視窗依賴）
// - 宅邸空房 (room_1~5) 與長屋 (nagaya_room_1~5) 依實際住戶動態顯示（room_pc 固定不變）
// - 支援「區域名稱內脈絡 (withBuildingPrefix: false)」與「獨立地點脈絡 (withBuildingPrefix: true)」
// - 獨立地點脈絡亦自動區分宅邸起居室 (living) 與長屋起居室 (nagaya_living)
// - 3 人以上自動截斷為前 2 人 ＋ "+N" 防爆版，並提供完整名單懸停提示
// ============================================================================
function _dynRoomL(key, fallback, vars = null) {
  if (typeof L === 'function') {
    const val = L(key, vars);
    if (val && val !== key) return val;
  }
  let out = String(fallback || '');
  if (vars && typeof vars === 'object') {
    Object.entries(vars).forEach(([k, v]) => {
      out = out.replaceAll(`{${k}}`, String(v ?? ''));
    });
  }
  return out;
}

function parseDynamicGuestRoomId(roomId) {
  const id = String(roomId || '');
  let m = id.match(/^room_([1-5])$/);
  if (m) return { building: 'house', num: Number(m[1]), id };
  m = id.match(/^nagaya_room_([1-5])$/);
  if (m) return { building: 'nagaya', num: Number(m[1]), id };
  return null;
}

function isDynamicGuestRoomId(roomId) {
  return parseDynamicGuestRoomId(roomId) !== null;
}

function getRoomResidentsList(roomId, root = null, opts = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const rid = String(roomId || '');
  if (!rid || !r || typeof r !== 'object') return [];

  const exHero = opts?.excludeHeroKey ? String(opts.excludeHeroKey) : '';
  const exMan = opts?.excludeManKey ? String(opts.excludeManKey) : '';
  const exTag = opts?.excludeTag ? String(opts.excludeTag) : '';

  const list = [];
  const heroKeys = (typeof getAllHeroineKeys === 'function')
    ? getAllHeroineKeys(r)
    : Object.keys(r.heroines || {});

  heroKeys.forEach(hKey => {
    if (hKey === exHero || `hero:${hKey}` === exTag) return;
    if (r.own_rooms?.[hKey] === rid && r.heroines?.[hKey]) {
      const name = (typeof getHeroineName === 'function') ? getHeroineName(hKey, true) : hKey;
      list.push({ kind: 'hero', key: hKey, name });
    }
  });

  const activeMen = (typeof getActiveManKeys === 'function')
    ? getActiveManKeys(r)
    : Object.keys(r.men || {}).filter(k => r.men[k] && !r.men[k].gone).sort(_compareManKeysLogic);

  activeMen.forEach(mKey => {
    if (mKey === exMan || `man:${mKey}` === exTag) return;
    const m = r.men?.[mKey];
    if (m && !m.gone && m.own_room === rid) {
      list.push({ kind: 'man', key: mKey, name: m.name || mKey });
    }
  });

  return list;
}

function formatDynamicRoomLabel(roomId, opts = null) {
  const rid = String(roomId || '');
  if (!rid) return '';

  const o = opts || {};
  const r = o.root || (typeof saveData !== 'undefined' ? saveData : null);
  const withZonePrefix = Boolean(o.withZonePrefix);
  const withBuildingPrefix = withZonePrefix ? false : Boolean(o.withBuildingPrefix);
  const maxNames = Number.isFinite(Number(o.maxNames)) ? Math.max(1, Math.round(Number(o.maxNames))) : 2;
  const sep = _dynRoomL('map.dyn.sep', '、');

  const getBldgShort = (bldg) => (
    bldg === 'nagaya'
      ? _dynRoomL('map.bldg.nagaya_short', '長屋')
      : _dynRoomL('map.bldg.house_short', '宅邸')
  );

  let coreLabel = '';
  const guestInfo = parseDynamicGuestRoomId(rid);
  if (guestInfo) {
    const residents = getRoomResidentsList(rid, r, o);
    const bldg = getBldgShort(guestInfo.building);
    if (residents.length === 0) {
      coreLabel = withBuildingPrefix
        ? _dynRoomL('map.dyn.bldg_empty', '{bldg} 空{n}', { bldg, n: guestInfo.num })
        : _dynRoomL('map.dyn.room_empty', '空房 {n}', { n: guestInfo.num });
    } else {
      const shown = residents.slice(0, maxNames).map(x => x.name).join(sep);
      const rest = residents.length - maxNames;
      const namesText = rest > 0 ? `${shown} +${rest}` : shown;
      coreLabel = withBuildingPrefix
        ? _dynRoomL('map.dyn.bldg_occ', '{bldg}{n} ({names})', { bldg, n: guestInfo.num, names: namesText })
        : _dynRoomL('map.dyn.room_occ', '房{n} ({names})', { n: guestInfo.num, names: namesText });
    }
  } else {
    const rawLoc = (typeof L === 'function') ? L(`map.room.${rid}`) : '';
    const baseName = (rawLoc && rawLoc !== `map.room.${rid}`) ? rawLoc : rid;
    if (withBuildingPrefix && (rid === 'living' || rid === 'nagaya_living')) {
      const bldg = getBldgShort(rid === 'nagaya_living' ? 'nagaya' : 'house');
      coreLabel = _dynRoomL('map.dyn.bldg_room', '{bldg}·{room}', { bldg, room: baseName });
    } else {
      coreLabel = baseName;
    }
  }

  if (withZonePrefix) {
    const rMeta = (typeof getRoomMetaById === 'function') ? getRoomMetaById(rid) : null;
    const zId = rMeta?.zoneId || '';
    if (zId && typeof getMapZoneLabel === 'function') {
      return `${getMapZoneLabel(zId, true)}｜${coreLabel}`;
    }
  }
  return coreLabel;
}

function getDynamicRoomTooltip(roomId, root = null) {
  const rid = String(roomId || '');
  if (!rid) return '';
  const guestInfo = parseDynamicGuestRoomId(rid);
  if (!guestInfo) {
    const lbl = formatDynamicRoomLabel(rid, { root, withBuildingPrefix: true });
    return `${lbl} (${rid})`;
  }
  const residents = getRoomResidentsList(rid, root);
  const sep = _dynRoomL('map.dyn.sep', '、');
  const bldg = guestInfo.building === 'nagaya'
    ? _dynRoomL('map.bldg.nagaya_short', '長屋')
    : _dynRoomL('map.bldg.house_short', '宅邸');
  if (residents.length === 0) {
    return `${_dynRoomL('map.dyn.bldg_empty', '{bldg} 空{n}', { bldg, n: guestInfo.num })} (${rid})`;
  }
  const allNames = residents.map(x => x.name).join(sep);
  return `${_dynRoomL('map.dyn.bldg_occ', '{bldg}{n} ({names})', { bldg, n: guestInfo.num, names: allNames })} (${rid})`;
}


// ==========================================
// 主角與房客強精劑生效判定、尺寸升階計算與開關懶寫入（嚴格零 DOM）
// ==========================================
const PENIS_SIZE_ORDER = ['tiny', 'small', 'large', 'huge'];

function isActorStaminaBoostActive(actor, root = null) {
  if (!actor || typeof actor !== 'object') return false;
  if (actor.stamina_day === undefined || actor.stamina_day === null || actor.stamina_day === '') return false;
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const curDay = Number(r?.day) || 1;
  return Number(actor.stamina_day) === curDay;
}

function getEffectiveSizeInfo(actor, root = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const curDay = Number(r?.day) || 1;
  const rawSize = (actor && typeof actor.size === 'string' && actor.size.trim()) ? actor.size.trim() : 'small';
  const boosted = isActorStaminaBoostActive(actor, r);
  const idx = PENIS_SIZE_ORDER.indexOf(rawSize);
  let effectiveSize = rawSize;
  let upgraded = false;
  let capped = false;

  if (boosted && idx >= 0) {
    if (idx < PENIS_SIZE_ORDER.length - 1) {
      effectiveSize = PENIS_SIZE_ORDER[idx + 1];
      upgraded = true;
    } else {
      effectiveSize = PENIS_SIZE_ORDER[idx];
      capped = true;
    }
  }

  return {
    baseSize: rawSize,
    effectiveSize,
    boosted,
    upgraded,
    capped,
    curDay
  };
}

function toggleActorStaminaDay(actor, enable, initActor = null, root = null) {
  if (!actor || typeof actor !== 'object') return { active: false, value: undefined };
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const curDay = Number(r?.day) || 1;

  if (enable) {
    actor.stamina_day = curDay;
    return { active: true, value: curDay };
  }

  const hasInitVal = initActor && initActor.stamina_day !== undefined && initActor.stamina_day !== null && initActor.stamina_day !== '';
  if (hasInitVal && Number(initActor.stamina_day) !== curDay) {
    actor.stamina_day = initActor.stamina_day;
    return { active: false, value: actor.stamina_day, restoredInit: true };
  }

  delete actor.stamina_day;
  return { active: false, value: undefined, restoredInit: false };
}


// ==========================================
// 「和他可以」出借許可 (sides.pc.man_ok) 與人里流言建構純邏輯（嚴格零 DOM）
// ==========================================
const MAN_OK_LEVELS = ['', 'oral', 'condom', 'all'];

function getHeroineManOkLevel(root, hKey, mKey) {
  const val = root?.heroines?.[hKey]?.sides?.pc?.man_ok?.[mKey];
  return (typeof val === 'string') ? val : '';
}

function setHeroineManOkLevel(root, initRoot, hKey, mKey, nextLevel) {
  const h = root?.heroines?.[hKey];
  if (!h || !mKey) return false;
  if (!h.sides || typeof h.sides !== 'object') h.sides = {};
  if (!h.sides.pc || typeof h.sides.pc !== 'object') h.sides.pc = {};
  const pcSide = h.sides.pc;
  const cleanLv = String(nextLevel || '').trim();
  const hadInitMap = initRoot?.heroines?.[hKey]?.sides?.pc?.man_ok !== undefined;

  if (!cleanLv) {
    if (pcSide.man_ok && Object.prototype.hasOwnProperty.call(pcSide.man_ok, mKey)) {
      delete pcSide.man_ok[mKey];
    }
    if (!hadInitMap && pcSide.man_ok && Object.keys(pcSide.man_ok).length === 0) {
      delete pcSide.man_ok;
    }
    return true;
  }

  if (!pcSide.man_ok || typeof pcSide.man_ok !== 'object' || Array.isArray(pcSide.man_ok)) {
    pcSide.man_ok = {};
  }
  pcSide.man_ok[mKey] = cleanLv;
  return true;
}

function countTotalManOkPermissions(root) {
  const heroines = root?.heroines;
  if (!heroines || typeof heroines !== 'object') return 0;
  let total = 0;
  Object.values(heroines).forEach(h => {
    const map = h?.sides?.pc?.man_ok;
    if (map && typeof map === 'object') {
      Object.values(map).forEach(v => {
        if (v) total++;
      });
    }
  });
  return total;
}

function appendTownRumorEntry(root, {
  actor = '',
  about = '',
  kind = 'sex',
  fake = false,
  place = '',
  power = 10,
  via = 'pc',
  day = null,
  deductActorTrust = false
} = {}) {
  if (!root || !actor || !about) return null;
  if (!root.flags || typeof root.flags !== 'object') root.flags = {};
  if (!Array.isArray(root.flags.town_rumors)) root.flags.town_rumors = [];
  const isFake = Boolean(fake);
  const entry = {
    about: String(about),
    actor: String(actor),
    day: Number.isFinite(Number(day)) && Number(day) > 0 ? Number(day) : (Number(root.day) || 1),
    fake: isFake,
    kind: String(kind || 'sex'),
    place: isFake ? '' : String(place || ''),
    power: Math.max(0, parseInt(power, 10) || 10),
    via: String(via || 'pc')
  };
  root.flags.town_rumors.push(entry);
  if (deductActorTrust && root.men?.[actor]?.reputation && typeof root.men[actor].reputation.trust === 'number') {
    root.men[actor].reputation.trust = Math.max(0, root.men[actor].reputation.trust - 10);
  }
  return entry;
}

// 辨識遊戲存檔資料夾內非編輯對象之設定／預設輔助檔（options.json / presets.json / last_settings.json），避免誤跳泛用錯誤
function detectUnsupportedGameFileKind(obj, fileName = '') {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return '';
  const fn = String(fileName || '').trim().toLowerCase();

  // 1. last_settings.json：含 pc 與 heroines，但不具 day / slot 與女角 self / sides 運行結構
  if (
    obj.pc && typeof obj.pc === 'object' && !Array.isArray(obj.pc) &&
    obj.heroines && typeof obj.heroines === 'object' && !Array.isArray(obj.heroines)
  ) {
    const hasRuntimeHeroine = Object.values(obj.heroines).some(h => h && typeof h === 'object' && (h.self || h.sides));
    if (obj.day === undefined && obj.slot === undefined && !hasRuntimeHeroine) {
      if (obj.difficulty !== undefined || obj.house !== undefined || obj.orb_days !== undefined || fn === 'last_settings.json') {
        return 'last_settings';
      }
    }
    return '';
  }

  // 2. presets.json：頂層無 pc / heroines，具數值 version 且包含帶 settings.{pc, heroines} 之預設槽位（或空預設檔 presets.json）
  if (!obj.pc && !obj.heroines) {
    const entries = Object.entries(obj).filter(([k]) => k !== 'version');
    const hasPresetSlot = entries.some(([, v]) => (
      v && typeof v === 'object' && !Array.isArray(v) &&
      v.settings && typeof v.settings === 'object' && !Array.isArray(v.settings) &&
      v.settings.pc && typeof v.settings.pc === 'object' &&
      v.settings.heroines && typeof v.settings.heroines === 'object'
    ));
    if (hasPresetSlot) return 'presets';
    if (fn === 'presets.json' && obj.version !== undefined && Number.isFinite(Number(obj.version))) {
      return 'presets';
    }

    // 3. options.json：非記憶寶珠與進度檔，具多項遊戲系統設定鍵（音量／顯示／語言／快捷鍵等）
    if (!Array.isArray(obj.steps) && !Array.isArray(obj.orbs) && typeof obj.gallery_all !== 'boolean' && !obj.records) {
      const optMarkers = [
        'display_mode', 'window_size', 'volume_master', 'volume_bgm', 'volume_se',
        'volume_ero', 'volume_voice', 'scene_numbers', 'success_rate',
        'alert_strength', 'cross_section', 'keybinds', 'text_size', 'language'
      ];
      let hits = 0;
      for (let i = 0; i < optMarkers.length; i++) {
        if (Object.prototype.hasOwnProperty.call(obj, optMarkers[i])) hits++;
      }
      if (hits >= 2 || (fn === 'options.json' && hits >= 1)) {
        return 'options';
      }
    }
  }

  return '';
}

// ============================================================================
// 角色狀態數值鎖定（stat_locks，100% 依實機 save_43→44 / save_45→46 驗證結構）
// - 女角：heroines.<h>.self.stat_locks.{lust, loneliness, <actor>.{relation, affection, mood, dev}, intimacy.<otherH>}
//   （同性親密度鎖定採雙向對稱寫入；解鎖即 delete 並剪枝空父物件）
// - 男房客：men.<m>.stat_locks.lust
// ============================================================================
const HEROINE_SELF_STAT_LOCK_KEYS = ['lust', 'loneliness'];
const HEROINE_SIDE_STAT_LOCK_KEYS = ['relation', 'affection', 'mood', 'dev'];
const MAN_STAT_LOCK_KEYS = ['lust'];

function _pruneHeroineStatLocksEmpty(hKey, root, initRoot) {
  const h = root?.heroines?.[hKey];
  const sl = h?.self?.stat_locks;
  if (!sl || typeof sl !== 'object') return;
  const initSl = initRoot?.heroines?.[hKey]?.self?.stat_locks;
  Object.keys(sl).forEach(subK => {
    const subVal = sl[subK];
    if (subVal && typeof subVal === 'object' && !Array.isArray(subVal) && Object.keys(subVal).length === 0) {
      if (initSl?.[subK] === undefined) delete sl[subK];
    }
  });
  if (Object.keys(sl).length === 0 && initSl === undefined) {
    delete h.self.stat_locks;
  }
}

function isHeroineSelfStatLocked(hKey, statKey, root = saveData) {
  return Boolean(root?.heroines?.[hKey]?.self?.stat_locks?.[statKey]);
}

function setHeroineSelfStatLock(hKey, statKey, locked, {
  root = saveData,
  initRoot = (typeof initialSaveData !== 'undefined' ? initialSaveData : null)
} = {}) {
  const h = root?.heroines?.[hKey];
  if (!h || !statKey) return false;
  if (locked) {
    if (!h.self || typeof h.self !== 'object') h.self = {};
    if (!h.self.stat_locks || typeof h.self.stat_locks !== 'object') h.self.stat_locks = {};
    h.self.stat_locks[statKey] = true;
    return true;
  }
  if (h.self?.stat_locks && Object.prototype.hasOwnProperty.call(h.self.stat_locks, statKey)) {
    delete h.self.stat_locks[statKey];
    _pruneHeroineStatLocksEmpty(hKey, root, initRoot);
  }
  return true;
}

function isHeroineSideStatLocked(hKey, actorKey, statKey, root = saveData) {
  return Boolean(root?.heroines?.[hKey]?.self?.stat_locks?.[actorKey]?.[statKey]);
}

function setHeroineSideStatLock(hKey, actorKey, statKey, locked, {
  root = saveData,
  initRoot = (typeof initialSaveData !== 'undefined' ? initialSaveData : null)
} = {}) {
  const h = root?.heroines?.[hKey];
  if (!h || !actorKey || !statKey) return false;
  if (locked) {
    if (!h.self || typeof h.self !== 'object') h.self = {};
    if (!h.self.stat_locks || typeof h.self.stat_locks !== 'object') h.self.stat_locks = {};
    if (!h.self.stat_locks[actorKey] || typeof h.self.stat_locks[actorKey] !== 'object') {
      h.self.stat_locks[actorKey] = {};
    }
    h.self.stat_locks[actorKey][statKey] = true;
    return true;
  }
  const actorObj = h.self?.stat_locks?.[actorKey];
  if (actorObj && typeof actorObj === 'object' && Object.prototype.hasOwnProperty.call(actorObj, statKey)) {
    delete actorObj[statKey];
    _pruneHeroineStatLocksEmpty(hKey, root, initRoot);
  }
  return true;
}

function isHeroineIntimacyLocked(hKeyA, hKeyB, root = saveData) {
  if (!hKeyA || !hKeyB || hKeyA === hKeyB) return false;
  return Boolean(
    root?.heroines?.[hKeyA]?.self?.stat_locks?.intimacy?.[hKeyB] ||
    root?.heroines?.[hKeyB]?.self?.stat_locks?.intimacy?.[hKeyA]
  );
}

function setHeroineIntimacyLock(hKeyA, hKeyB, locked, {
  root = saveData,
  initRoot = (typeof initialSaveData !== 'undefined' ? initialSaveData : null)
} = {}) {
  if (!hKeyA || !hKeyB || hKeyA === hKeyB) return false;
  const applyOne = (src, dst) => {
    const h = root?.heroines?.[src];
    if (!h) return;
    if (locked) {
      if (!h.self || typeof h.self !== 'object') h.self = {};
      if (!h.self.stat_locks || typeof h.self.stat_locks !== 'object') h.self.stat_locks = {};
      if (!h.self.stat_locks.intimacy || typeof h.self.stat_locks.intimacy !== 'object') {
        h.self.stat_locks.intimacy = {};
      }
      h.self.stat_locks.intimacy[dst] = true;
    } else {
      const intObj = h.self?.stat_locks?.intimacy;
      if (intObj && typeof intObj === 'object' && Object.prototype.hasOwnProperty.call(intObj, dst)) {
        delete intObj[dst];
        _pruneHeroineStatLocksEmpty(src, root, initRoot);
      }
    }
  };
  applyOne(hKeyA, hKeyB);
  applyOne(hKeyB, hKeyA);
  return true;
}

function countHeroineStatLocks(hKey, root = saveData) {
  const h = root?.heroines?.[hKey];
  if (!h) return { total: 0, locked: 0, selfLocked: 0, sideLocked: 0, intimacyLocked: 0 };
  const actors = ['pc', ...getActiveManKeys(root)];
  const otherHeroines = getAllHeroineKeys(root).filter(k => k !== hKey);

  let selfLocked = 0;
  HEROINE_SELF_STAT_LOCK_KEYS.forEach(sk => {
    if (isHeroineSelfStatLocked(hKey, sk, root)) selfLocked++;
  });

  let sideLocked = 0;
  actors.forEach(ak => {
    HEROINE_SIDE_STAT_LOCK_KEYS.forEach(sk => {
      if (isHeroineSideStatLocked(hKey, ak, sk, root)) sideLocked++;
    });
  });

  let intimacyLocked = 0;
  otherHeroines.forEach(oh => {
    if (isHeroineIntimacyLocked(hKey, oh, root)) intimacyLocked++;
  });

  const total = HEROINE_SELF_STAT_LOCK_KEYS.length
    + (actors.length * HEROINE_SIDE_STAT_LOCK_KEYS.length)
    + otherHeroines.length;
  return {
    total,
    locked: selfLocked + sideLocked + intimacyLocked,
    selfLocked,
    sideLocked,
    intimacyLocked
  };
}

function setAllHeroineStatLocks(hKey, locked, {
  root = saveData,
  initRoot = (typeof initialSaveData !== 'undefined' ? initialSaveData : null)
} = {}) {
  const h = root?.heroines?.[hKey];
  if (!h) return false;
  const opts = { root, initRoot };
  const actors = ['pc', ...getActiveManKeys(root)];
  const otherHeroines = getAllHeroineKeys(root).filter(k => k !== hKey);

  HEROINE_SELF_STAT_LOCK_KEYS.forEach(sk => setHeroineSelfStatLock(hKey, sk, locked, opts));

  const targetActors = new Set(actors);
  if (!locked && h.self?.stat_locks && typeof h.self.stat_locks === 'object') {
    Object.keys(h.self.stat_locks).forEach(k => {
      if (k !== 'intimacy' && !HEROINE_SELF_STAT_LOCK_KEYS.includes(k) && typeof h.self.stat_locks[k] === 'object') {
        targetActors.add(k);
      }
    });
  }
  targetActors.forEach(ak => {
    HEROINE_SIDE_STAT_LOCK_KEYS.forEach(sk => setHeroineSideStatLock(hKey, ak, sk, locked, opts));
  });

  otherHeroines.forEach(oh => setHeroineIntimacyLock(hKey, oh, locked, opts));
  return true;
}

function isManStatLocked(mKey, statKey = 'lust', root = saveData) {
  return Boolean(root?.men?.[mKey]?.stat_locks?.[statKey]);
}

function setManStatLock(mKey, statKey = 'lust', locked, {
  root = saveData,
  initRoot = (typeof initialSaveData !== 'undefined' ? initialSaveData : null)
} = {}) {
  const man = root?.men?.[mKey];
  if (!man || !statKey) return false;
  if (locked) {
    if (!man.stat_locks || typeof man.stat_locks !== 'object') man.stat_locks = {};
    man.stat_locks[statKey] = true;
    return true;
  }
  if (man.stat_locks && Object.prototype.hasOwnProperty.call(man.stat_locks, statKey)) {
    delete man.stat_locks[statKey];
    if (Object.keys(man.stat_locks).length === 0 && initRoot?.men?.[mKey]?.stat_locks === undefined) {
      delete man.stat_locks;
    }
  }
  return true;
}
