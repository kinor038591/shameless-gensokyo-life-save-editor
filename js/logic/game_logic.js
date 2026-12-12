// === 共用遊戲邏輯層（純資料運算與跨角色連動，不依賴特定分頁 UI） ===

// 0. 存檔版本檢查（v4.9 起專注 Trial ver 0.5 / Save v52+，方案 A）與動態女主角清單
const MIN_SUPPORTED_SAVE_VERSION = 52; // 52 = 體驗版 ver 0.5（舊版 ver 0.14 請用 v4.8.1 Release；ver 0.13 請用 v4.5.1 Release）
const MAX_VERIFIED_SAVE_VERSION = 52;
const LEGACY_V014_RELEASE_URL = 'https://github.com/kinor038591/shameless-gensokyo-life-save-editor/releases/tag/v4.8.1';
const LEGACY_V013_RELEASE_URL = 'https://github.com/kinor038591/shameless-gensokyo-life-save-editor/releases/tag/v4.5.1';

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
  const heroMap = root?.heroines;
  if (!heroMap || typeof heroMap !== 'object') return [];
  const keys = Object.keys(HEROINE_NAMES || {}).filter(k => Boolean(heroMap[k]));
  Object.keys(heroMap).forEach(k => {
    if (!keys.includes(k)) keys.push(k);
  });
  return keys;
}

// 1. 危險日基準單筆暫存於 localStorage（同檔名且時間前進才沿用；換檔或 SL 回溯自動清除）
const CYCLE_ANCHOR_STORAGE_KEY = 'gensokyo_cycle_anchor_v2';
const CYCLE_SLOT_ORDER = { early: 0, morning: 1, noon: 2, evening: 3, night: 4, late: 5 };
let sessionCycleAnchor = null;

function calcSaveTimeStamp(root = saveData) {
  const d = Number(root?.day) || 1;
  const s = CYCLE_SLOT_ORDER[String(root?.slot || 'early')] ?? 0;
  const t = Math.min(99, Math.max(0, Number(root?.tick) || 0));
  return d * 10000 + s * 100 + t;
}

function readStoredCycleAnchor() {
  try {
    const raw = localStorage.getItem(CYCLE_ANCHOR_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeStoredCycleAnchor(entry) {
  try {
    if (!entry) localStorage.removeItem(CYCLE_ANCHOR_STORAGE_KEY);
    else localStorage.setItem(CYCLE_ANCHOR_STORAGE_KEY, JSON.stringify(entry));
  } catch { /* ignore storage quota errors */ }
}

function loadCycleAnchorForFile(fileName, parsedOrDay) {
  const stored = readStoredCycleAnchor();
  const curStamp = (parsedOrDay && typeof parsedOrDay === 'object')
    ? calcSaveTimeStamp(parsedOrDay)
    : ((Number(parsedOrDay) || 1) * 10000);

  if (stored && fileName && stored.fileName === fileName && curStamp >= Number(stored.lastStamp ?? 0)) {
    sessionCycleAnchor = {
      baseDay: Number(stored.baseDay) || 1,
      dangerPhase: ((Number(stored.dangerPhase) % 4) + 4) % 4
    };
    writeStoredCycleAnchor({
      fileName,
      baseDay: sessionCycleAnchor.baseDay,
      dangerPhase: sessionCycleAnchor.dangerPhase,
      lastStamp: curStamp
    });
  } else {
    sessionCycleAnchor = null;
    writeStoredCycleAnchor(null);
  }
}

function getSavedCycleAnchor() {
  return sessionCycleAnchor;
}

function setSavedCycleAnchor(baseDay, dangerPhase) {
  sessionCycleAnchor = {
    baseDay: Number(baseDay) || 1,
    dangerPhase: ((Number(dangerPhase) % 4) + 4) % 4
  };
  if (typeof originalFileName === 'string' && originalFileName) {
    writeStoredCycleAnchor({
      fileName: originalFileName,
      baseDay: sessionCycleAnchor.baseDay,
      dangerPhase: sessionCycleAnchor.dangerPhase,
      lastStamp: calcSaveTimeStamp(saveData)
    });
  }
}

function clearSessionCycleAnchor() {
  sessionCycleAnchor = null;
  writeStoredCycleAnchor(null);
}

function calcHeroineDangerRemDays(h) {
  const anchor = getSavedCycleAnchor();
  if (!anchor || !h?.self) return null;
  const curDay = Number(saveData?.day) || 1;
  const phase = Number(h.self.cycle_phase) || 0;
  const todayDangerPhase = (((anchor.dangerPhase + (curDay - anchor.baseDay)) % 4) + 4) % 4;
  return (((todayDangerPhase - phase) % 4) + 4) % 4;
}

function calcPhaseFromDangerRemDays(remDays) {
  const anchor = getSavedCycleAnchor();
  if (!anchor) return null;
  const curDay = Number(saveData?.day) || 1;
  const todayDangerPhase = (((anchor.dangerPhase + (curDay - anchor.baseDay)) % 4) + 4) % 4;
  return (((todayDangerPhase - Number(remDays)) % 4) + 4) % 4;
}

// 1.5 宅邸滿房／屋敷裝修自動解鎖稱號（不寫入 title_unread，避免遊戲內跳紅點）與心得點數統計
const MANSION_SINGLE_ROOMS = ['room_1', 'room_2', 'room_3', 'room_4', 'room_5'];
const MANSION_ROOMS_REV = ['room_5', 'room_4', 'room_3', 'room_2', 'room_1'];
const NAGAYA_SINGLE_ROOMS = ['nagaya_room_1', 'nagaya_room_2', 'nagaya_room_3', 'nagaya_room_4', 'nagaya_room_5'];
const MAX_ACTIVE_MEN_CAP = 5;

const HEROINE_DEFAULT_NEW_MAN_SIDE = {
  reimu:   { affection: 5,  mood: 50 },
  marisa:  { affection: 15, mood: 60 },
  sanae:   { affection: 20, mood: 60 },
  sakuya:  { affection: 5,  mood: 50 },
  yukari:  { affection: 0,  mood: 50 },
  ran:     { affection: 5,  mood: 50 },
  alice:   { affection: 5,  mood: 50 },
  kasen:   { affection: 10, mood: 50 },
  keine:   { affection: 15, mood: 50 },
  mokou:   { affection: 5,  mood: 50 },
  nitori:  { affection: 0,  mood: 50 },
  meiling: { affection: 15, mood: 50 }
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
  const activeMenCount = Object.values(root?.men || {}).filter(m => m && !m.gone).length;
  return {
    activeMenCount,
    maxMen: MAX_ACTIVE_MEN_CAP,
    freeHouseRooms: MANSION_ROOMS_REV.filter(r => !used.has(r)),
    freeNagayaRooms: NAGAYA_SINGLE_ROOMS.filter(r => !used.has(r)),
    usedRooms: used
  };
}

function createDefaultHeroineSideForNewMan(hKey, curDay = 1) {
  const preset = HEROINE_DEFAULT_NEW_MAN_SIDE[hKey] || { affection: 5, mood: 50 };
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
function reconcileFullHouseTitle(root = saveData, initRoot = (typeof initialSaveData !== 'undefined' ? initialSaveData : null)) {
  if (!root) return false;
  if (isMansionFull(root)) {
    return syncFullHouseTitle(root);
  }
  const hadGoodLandlord = Array.isArray(initRoot?.titles_open) && initRoot.titles_open.includes('good_landlord');
  if (!hadGoodLandlord) {
    if (Array.isArray(root.titles_open)) {
      root.titles_open = root.titles_open.filter(t => t !== 'good_landlord');
    }
    if (root.pc?.title === 'good_landlord') root.pc.title = 'landlord';
    if (!initRoot?.run_records?.house_full && root.run_records?.house_full) {
      delete root.run_records.house_full;
    }
  }
  return false;
}

// [實驗] 變更本次新增房客的入住房間（同步更新若仍留於原房之即時位置與滿房稱號）
function changeSessionManRoom(mKey, newRoomId, root = saveData, initRoot = (typeof initialSaveData !== 'undefined' ? initialSaveData : null)) {
  if (!isSessionAddedMan(mKey, root, initRoot)) {
    return { ok: false, reason: 'not_session_added' };
  }
  const allValidRooms = [...MANSION_SINGLE_ROOMS, ...NAGAYA_SINGLE_ROOMS];
  if (!allValidRooms.includes(newRoomId)) {
    return { ok: false, reason: 'invalid_room' };
  }
  const man = root.men[mKey];
  if (man.own_room === newRoomId) {
    return { ok: true, unchanged: true, manKey: mKey, name: man.name || mKey, roomId: newRoomId };
  }
  const occ = getRoomOccupantInfo(newRoomId, mKey, root);
  if (occ) {
    return { ok: false, reason: 'room_occupied', occupant: occ };
  }
  const prevRoom = man.own_room || '';
  man.own_room = newRoomId;
  if (!man.room || man.room === prevRoom) {
    man.room = newRoomId;
  }
  reconcileFullHouseTitle(root, initRoot);
  return { ok: true, manKey: mKey, name: man.name || mKey, prevRoom, roomId: newRoomId };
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
        _remapObjectKeysTwoPhase(s.man_ok, idMap, false);
        _remapObjectKeysTwoPhase(s.suspect, idMap, false);
        if (s.best_sex?.actor) s.best_sex.actor = remapStr(s.best_sex.actor);
        if (s.recent_sex?.actor) s.recent_sex.actor = remapStr(s.recent_sex.actor);
      });
    }

    if (hObj.lodge_with) hObj.lodge_with = remapStr(hObj.lodge_with);

    if (hObj.self && typeof hObj.self === 'object') {
      const s = hObj.self;
      if (s.body_lean) s.body_lean = remapStr(s.body_lean);
      if (s.first_partner) s.first_partner = remapStr(s.first_partner);
      if (s.mark?.by) s.mark.by = remapStr(s.mark.by);
      if (s.report_due?.man) s.report_due.man = remapStr(s.report_due.man);
      if (s.report_due?.actor) s.report_due.actor = remapStr(s.report_due.actor);
      if (s.last_sex?.actor) s.last_sex.actor = remapStr(s.last_sex.actor);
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
      ['all', 'aware'].forEach(mode => {
        const sl = s.sexlog?.[mode];
        if (!sl || typeof sl !== 'object') return;
        _remapObjectKeysTwoPhase(sl.partners, idMap, false);
        _remapObjectKeysTwoPhase(sl.by_actor, idMap, false);
        if (sl.pairs && typeof sl.pairs === 'object') {
          _remapObjectKeysTwoPhase(sl.pairs, idMap, false);
          Object.values(sl.pairs).forEach(pair => {
            if (!pair || typeof pair !== 'object') return;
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

    remapKnowledgeArr(hObj.knowledge);
    if (Array.isArray(hObj.date_plans)) {
      hObj.date_plans.forEach(dp => { if (dp?.with) dp.with = remapStr(dp.with); });
    }
    if (root.flags?.start_relations?.[hKey] && typeof root.flags.start_relations[hKey] === 'object') {
      _remapObjectKeysTwoPhase(root.flags.start_relations[hKey], idMap, false);
    }
  });

  // 3. 主角情報、同行、用藥、約會、照片與人里流言、地圖寶珠
  if (root.pc && typeof root.pc === 'object') {
    if (root.pc.companion) root.pc.companion = remapStr(root.pc.companion);
    remapKnowledgeArr(root.pc.knowledge);
    if (Array.isArray(root.pc.date_plans)) {
      root.pc.date_plans.forEach(dp => { if (dp?.with) dp.with = remapStr(dp.with); });
    }
    if (Array.isArray(root.pc.drug_log)) {
      root.pc.drug_log.forEach(dl => {
        if (!dl || typeof dl !== 'object') return;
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

  // 5. 同步編輯器狀態與範本預覽快取鍵
  if (typeof currentSubTab === 'string' && currentSubTab.startsWith('man:')) {
    const curId = currentSubTab.slice(4);
    if (idMap[curId]) currentSubTab = `man:${idMap[curId]}`;
  }
  if (typeof lastSubTabBySection === 'object' && lastSubTabBySection?.dynamic?.startsWith('man:')) {
    const dynId = lastSubTabBySection.dynamic.slice(4);
    if (idMap[dynId]) lastSubTabBySection.dynamic = `man:${idMap[dynId]}`;
  }
  if (typeof remapBlueprintManCacheKeys === 'function') {
    remapBlueprintManCacheKeys(idMap);
  }

  return { ok: true, count: oldKeys.length, idMap, menSeq: root.men_seq };
}

// [實驗] 直接於存檔新增同居房客（補入最小可用空缺號、自動配房 room_5→room_1 滿轉長屋 1→5、標準開局面板）
function addExperimentalResidentMan({ zone = 'auto', roomId: explicitRoomId = '', customName = '', profileMode = 'default', root = saveData, initRoot = (typeof initialSaveData !== 'undefined' ? initialSaveData : null) } = {}) {
  if (!root) return { ok: false, reason: 'no_save' };
  const housing = getResidentHousingStatus(root);
  if (housing.activeMenCount >= housing.maxMen) {
    return { ok: false, reason: 'max_men' };
  }

  let roomId = '';
  const allValidRooms = [...MANSION_SINGLE_ROOMS, ...NAGAYA_SINGLE_ROOMS];
  if (explicitRoomId) {
    if (!allValidRooms.includes(explicitRoomId) || housing.usedRooms.has(explicitRoomId)) {
      return { ok: false, reason: 'room_occupied' };
    }
    roomId = explicitRoomId;
  } else if (zone === 'house') {
    roomId = housing.freeHouseRooms[0] || '';
    if (!roomId) return { ok: false, reason: 'no_house_room' };
  } else if (zone === 'nagaya') {
    roomId = housing.freeNagayaRooms[0] || '';
    if (!roomId) return { ok: false, reason: 'no_nagaya_room' };
  } else {
    roomId = housing.freeHouseRooms[0] || housing.freeNagayaRooms[0] || '';
    if (!roomId) return { ok: false, reason: 'no_room' };
  }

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
  const name = trimmedName || ((typeof pickRandomRecruitName === 'function')
    ? pickRandomRecruitName([])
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
    room: roomId,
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
  return { ok: true, manKey, roomId, name, menSeq: root.men_seq };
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

  // 清除所有女角中指向該房客的關係、暫存事件與情報
  getAllHeroineKeys(root).forEach(hKey => {
    const hObj = root.heroines?.[hKey];
    if (!hObj) return;
    if (hObj.sides && mKey in hObj.sides) delete hObj.sides[mKey];
    if (root.flags?.start_relations?.[hKey] && mKey in root.flags.start_relations[hKey]) {
      delete root.flags.start_relations[hKey][mKey];
    }
    if (hObj.lodge_with === mKey) hObj.lodge_with = '';
    if (hObj.self?.body_lean === mKey) hObj.self.body_lean = '';
    if (hObj.self?.mark?.by === mKey) {
      hObj.self.mark = {};
      hObj.self.mark_seen = false;
    }
    if (hObj.self?.report_due?.man === mKey) delete hObj.self.report_due;
    if (hObj.self?.pregnancy) {
      if (hObj.self.pregnancy.by === mKey) hObj.self.pregnancy.by = '';
      if (hObj.self.pregnancy.believes === mKey) hObj.self.pregnancy.believes = '';
      if (hObj.self.pregnancy.raised_by === mKey) hObj.self.pregnancy.raised_by = '';
    }
    Object.values(hObj.sides || {}).forEach(s => {
      if (s && s.waver_to === mKey) s.waver_to = '';
    });
    if (Array.isArray(hObj.knowledge)) {
      hObj.knowledge = hObj.knowledge.filter(item => item?.actor !== mKey && item?.about !== mKey);
    }
  });

  // 清除其他男角的敵對表與情報
  Object.values(root.men || {}).forEach(other => {
    if (!other) return;
    if (other.hostility && mKey in other.hostility) delete other.hostility[mKey];
    if (Array.isArray(other.knowledge)) {
      other.knowledge = other.knowledge.filter(item => item?.actor !== mKey && item?.about !== mKey);
    }
  });

  if (Array.isArray(root.pc?.knowledge)) {
    root.pc.knowledge = root.pc.knowledge.filter(item => item?.actor !== mKey && item?.about !== mKey);
  }
  if (root.pc?.companion === mKey) root.pc.companion = '';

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

  // 若目前停留於已刪除房客的子分頁，自動切回主角頁防白屏
  if (typeof currentSubTab === 'string' && currentSubTab === `man:${mKey}`) {
    currentSubTab = 'pc';
  }

  return { ok: true, manKey: mKey, name: removedName, roomId: removedRoom, menSeq: root.men_seq };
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

function syncFullHouseTitle(root = saveData) {
  if (!root || !isMansionFull(root)) return false;
  let unlockedNow = false;
  if (!Array.isArray(root.titles_open)) root.titles_open = [];
  if (!root.titles_open.includes('good_landlord')) {
    root.titles_open.push('good_landlord');
    unlockedNow = true;
  }
  if (!root.run_records || typeof root.run_records !== 'object') root.run_records = {};
  if (!root.run_records.house_full) {
    const loopNum = Number(root.flags?.loop) || 1;
    root.run_records.house_full = { count: 1, first_loop: loopNum, last_loop: loopNum };
  }
  return unlockedNow;
}

function syncEstateUpgradeTitles(root = saveData, addedUpgradeIds = null) {
  if (!root) return [];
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

function getPcTitlePointsInfo(root = saveData) {
  const openSet = new Set((Array.isArray(root?.titles_open) ? root.titles_open : []).filter(id => id && id !== 'landlord'));
  const openCount = openSet.size;
  const total = 1 + openCount; // 預設「大家 (landlord)」自帶 1 點 ＋ 已解鎖稱號數
  let spent = 0;
  Object.values(getPcSkillLevelsObj(root, false)).forEach(lv => {
    const n = Number(lv) || 0;
    if (n > 0) spent += n;
  });
  return { total, openCount, spent, rem: total - spent };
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
    if (!Array.isArray(obj.knowledge)) obj.knowledge = [];
    if (isPublic) {
      if (id === hKey || id === actorKey) return;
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
    } else {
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
  h.self.danger_log = h.self.danger_log.filter(d => d.actor === targetActor && d.way !== "inside");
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
      if (awareObj.first_kiss?.actor === aKey) awareObj.first_kiss = {};
      if (awareObj.first_sex?.actor === aKey) awareObj.first_sex = {};
      if (awareObj.best?.actor === aKey) awareObj.best = {};
      if (awareObj.recent?.actor === aKey) awareObj.recent = {};
    }

    if (scope === "aware_only") {
      if (Array.isArray(h.self?.danger_log)) {
        h.self.danger_log.forEach(d => { if (d.actor === aKey) d.aware = false; });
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
      if (allObj.first_kiss?.actor === aKey) allObj.first_kiss = {};
      if (allObj.first_sex?.actor === aKey) allObj.first_sex = {};
      if (allObj.best?.actor === aKey) allObj.best = {};
      if (allObj.recent?.actor === aKey) allObj.recent = {};
    }

    if (aKey !== 'pc' && saveData.men?.[aKey]) {
      const man = saveData.men[aKey];
      if (Array.isArray(man.recent_log)) man.recent_log = man.recent_log.filter(item => item.heroine !== hKey);
      if (man.sexlog) {
        if (man.sexlog.partners) delete man.sexlog.partners[hKey];
        if (man.sexlog.pairs) delete man.sexlog.pairs[hKey];
        if (man.sexlog.first_kiss?.heroine === hKey) man.sexlog.first_kiss = {};
        if (man.sexlog.first_sex?.heroine === hKey) man.sexlog.first_sex = {};
        if (man.sexlog.best?.heroine === hKey) man.sexlog.best = {};
        if (man.sexlog.recent?.heroine === hKey) man.sexlog.recent = {};
      }
    } else if (aKey === 'pc' && Array.isArray(saveData.pc?.recent_log)) {
      saveData.pc.recent_log = saveData.pc.recent_log.filter(item => item.heroine !== hKey);
    }

    if (h.self?.cum_left) delete h.self.cum_left[aKey];
    if (h.self?.mark?.by === aKey) { h.self.mark = {}; h.self.mark_seen = false; }
    if (Array.isArray(h.self?.danger_log)) h.self.danger_log = h.self.danger_log.filter(d => d.actor !== aKey);
    if (h.self?.last_sex?.actor === aKey) h.self.last_sex = {};
  });

  if (scope === "both" && (targetActor === "ALL" || h.self?.first_partner === targetActor)) {
    h.self.first_partner = "";
    if (h.self?.parts) { h.self.parts.mouth = 0; h.self.parts.breast = 0; h.self.parts.pussy = 0; }
  }

  recalcSexTotals(hKey);
}

function recalcSexTotals(hKey) {
  const h = saveData.heroines?.[hKey];
  if (!h || !h.sides) return;
  let totalSex = 0, totalCreampie = 0;
  Object.values(h.sides).forEach(s => {
    totalSex += Number(s.sex_count) || 0;
    totalCreampie += Number(s.creampie_count) || 0;
  });

  ["all", "aware"].forEach(mode => {
    const nObj = h.self?.sexlog?.[mode]?.n;
    if (nObj) {
      nObj.sex = totalSex;
      nObj.creampie = totalCreampie;
      if (totalSex === 0) {
        nObj.orgasms = 0; nObj.cheat = 0; nObj.together = 0;
        nObj.climax_fast = 0; nObj.climax_slow = 0;
        h.self.sexlog[mode].acts = {};
      }
    }
  });
  if (h.talent_counts) {
    h.talent_counts.creampies = totalCreampie;
    if (totalSex === 0) { h.talent_counts.orgasms = 0; h.talent_counts.cheats = 0; }
  }
}