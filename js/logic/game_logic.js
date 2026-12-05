// === 共用遊戲邏輯層（純資料運算與跨角色連動，不依賴特定分頁 UI） ===

// 0. 跨版本相容檢查與動態女主角清單（支援未來新版自動納入新女角）
const MAX_VERIFIED_SAVE_VERSION = 49; // 49 = 測試體驗版 v0.14（向下相容 45 = v0.13）

function usesKokoroeLevels(root = saveData) {
  if (!root) return false;
  return Number(root.version) >= 49 || (Boolean(root.kokoroe_levels) && typeof root.kokoroe_levels === 'object');
}

function getPcSkillLevelsObj(root = saveData, ensureObj = false) {
  if (!root) return {};
  const prop = usesKokoroeLevels(root) ? 'kokoroe_levels' : 'title_levels';
  if (ensureObj && (!root[prop] || typeof root[prop] !== 'object')) {
    root[prop] = {};
  }
  return (root[prop] && typeof root[prop] === 'object') ? root[prop] : {};
}

function isHighSaveVersion(root = saveData) {
  return Boolean(root && Number(root.version) > MAX_VERIFIED_SAVE_VERSION);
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