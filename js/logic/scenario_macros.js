// === 共用遊戲邏輯層：[實驗性] 情境劇本巨集核心（9 組劇本 ＋ 偏好記憶 ＋ 差異模擬 ＋ 單步復原） ===

const MACRO_PREFS_STORAGE_KEY = 'sgl_editor_macro_prefs_v1';

const MACRO_DEFAULTS = {
  lover: {
    affection: 100,
    mood: 80,
    isPublic: true,
    clearNegative: true,
    syncHousing: false,
    pcRoom: 'room_1'
  },
  pregnancy: {
    days: 7,
    told: true,
    addMilk: true,
    alsoLover: true
  },
  ntr_fall: {
    wavering: { affection: 85, dev: 20, surpass: 3, lodgeWith: false, boostCounts: false },
    fallen:   { affection: 100, dev: 60, surpass: 5, lodgeWith: true, boostCounts: true }
  },
  harem: {
    affection: 100,
    mood: 80,
    isPublic: true
  },
  starter_boost: {
    boostMoney: true,
    money: 100000,
    boostStats: true,
    statVal: 80,
    staminaMax: 1800,
    unlockUpgrades: true,
    giveTools: true,
    giveConsumables: true,
    consumableQty: 10
  },
  all_residents: {
    usePcRoom: false,
    moveNow: true,
    clearLodge: true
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
  peace_reset: {
    menHostility: true,
    heroNegative: true,
    debts: true,
    residuals: true
  }
};

// 只持久化通用數值／開關偏好，不儲存特定存檔的角色 ID
const MACRO_PERSIST_KEYS = {
  lover:         ['affection', 'mood', 'isPublic', 'clearNegative', 'syncHousing', 'pcRoom'],
  pregnancy:     ['days', 'told', 'addMilk', 'alsoLover'],
  ntr_fall:      ['stage', 'affection', 'dev', 'surpass', 'lodgeWith', 'boostCounts'],
  harem:         ['affection', 'mood', 'isPublic'],
  starter_boost: ['boostMoney', 'money', 'boostStats', 'statVal', 'staminaMax', 'unlockUpgrades', 'giveTools', 'giveConsumables', 'consumableQty'],
  all_residents: ['usePcRoom', 'moveNow', 'clearLodge'],
  caught_drama:  ['nextRelation', 'addIntel', 'setCheatOpen', 'dropMood', 'maxHostility'],
  pure_reset:    ['mode'],
  peace_reset:   ['menHostility', 'heroNegative', 'debts', 'residuals']
};

const MACRO_STARTER_TOOLS = [
  ['camera', 1],
  ['spy_camera', 3],
  ['master_key', 1],
  ['letter_paper', 5],
  ['ring', 3]
];

const MACRO_STARTER_CONSUMABLES = [
  'vigor', 'sedative', 'aphro', 'ovul', 'forget', 'stamina', 'sleep',
  'sake', 'holed_condom', 'aphro_incense', 'sleep_incense'
];

let lastMacroSnapshot = null;
let lastMacroLabel = '';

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
  notifyDataChanged();
  return true;
}

function ensureMacroSide(hObj, actorKey) {
  if (!hObj.sides) hObj.sides = {};
  if (!hObj.sides[actorKey]) {
    hObj.sides[actorKey] = {
      relation: 'stranger',
      affection: 0,
      mood: 50,
      dev: 0,
      is_public: false,
      avoid_until: 0,
      lend_level: 'all',
      accepted: [],
      accept_how: {},
      surpass_count: 0,
      waver_to: '',
      ex_reason: '',
      how: ''
    };
  }
  return hObj.sides[actorKey];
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
  if (id === 'unknown') return L('modal.ev.opt_unknown');
  return getShortActorLabel(id);
}

function fmtMacroRoom(rId) {
  if (!rId) return L('common.none');
  const k = `map.room.${rId}`;
  const t = L(k);
  return (t && t !== k) ? t : rId;
}

// 計算「全員入住宅邸」的空房指派表（優先挑無男角佔用的房間）
function computeResidentRoomPlan(pickedHeroines, usePcRoom = false) {
  const baseRooms = ['room_1', 'room_2', 'room_3', 'room_4', 'room_5'];
  const manRooms = new Set(
    getActiveManKeys().map(mk => saveData?.men?.[mk]?.own_room).filter(Boolean)
  );
  const freeFirst = [
    ...baseRooms.filter(r => !manRooms.has(r)),
    ...baseRooms.filter(r => manRooms.has(r))
  ];
  const pool = usePcRoom ? [...freeFirst, 'room_pc'] : freeFirst;
  const assignments = [];
  pickedHeroines.forEach((hKey, idx) => {
    assignments.push({ hKey, room: pool[idx % pool.length] });
  });
  return assignments;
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
    pushDiff(`${hName} ➔ ${aName}｜${L('macro.lbl.aff')}`, Number(s.affection ?? 0), Number(p.affection));
    pushDiff(`${hName} ➔ ${aName}｜${L('macro.lbl.mood')}`, Number(s.mood ?? 50), Number(p.mood));
    pushDiff(`${hName} × ${aName}｜${L('const.flag.side.is_public')}`, Boolean(s.is_public), Boolean(p.isPublic));

    if (p.actor !== 'pc' && saveData.men?.[p.actor]) {
      const mAff = Number(saveData.men[p.actor].affection?.[p.hKey] ?? 0);
      pushDiff(`${aName} ➔ ${hName}｜${L('macro.lbl.aff')}`, mAff, 100);
    }

    if (p.isPublic) effects.push(L('macro.eff.sync_public', { hero: hName, actor: aName }));
    if (p.clearNegative) effects.push(L('macro.eff.clear_neg', { hero: hName }));
    if (p.syncHousing) {
      if (p.actor !== 'pc') {
        const mRoom = saveData.men?.[p.actor]?.own_room || '';
        pushDiff(`${hName}｜${L('modal.adv.hero_lodge_with')}`, fmtMacroActor(h.lodge_with), aName);
        if (mRoom) pushDiff(`${hName}｜${L('ov.status.th_room')}`, fmtMacroRoom(h.room), fmtMacroRoom(mRoom));
      } else if (p.pcRoom) {
        pushDiff(`${hName}｜${L('tab4.map.th_own_room')}`, fmtMacroRoom(saveData.own_rooms?.[p.hKey]), fmtMacroRoom(p.pcRoom));
        pushDiff(`${hName}｜${L('ov.status.th_room')}`, fmtMacroRoom(h.room), fmtMacroRoom(p.pcRoom));
      }
    }
    return { diffs, effects, valid: true };
  }

  // 2) 懷孕
  if (macroId === 'pregnancy') {
    const h = saveData.heroines?.[p.hKey];
    if (!h) return { diffs, effects, valid: false };
    const hName = getHeroineName(p.hKey, true);
    const preg = h.self?.pregnancy || {};
    const days = Math.max(1, Number(p.days) || 1);
    const cDay = Number(p.conceivedDay);
    const nextKnown = days >= 7;

    pushDiff(`${hName}｜${L('tab1.hero.preg_days')}`, Number(preg.days || 0), days);
    pushDiff(`${hName}｜${L('macro.preg.conceived_day')}`, Number(preg.conceived_day || 0), cDay);
    pushDiff(`${hName}｜${L('tab1.hero.preg_by')}`, fmtMacroActor(preg.by), fmtMacroActor(p.byActor));
    pushDiff(`${hName}｜${L('tab1.hero.preg_believes')}`, fmtMacroActor(preg.believes), fmtMacroActor(p.believesActor));
    pushDiff(`${hName}｜${L('const.flag.hpreg.known')}`, Boolean(preg.known), nextKnown);
    pushDiff(`${hName}｜${L('const.flag.hpreg.told')}`, Boolean(preg.told), Boolean(p.told));

    if (p.addMilk) {
      const hasMilk = Array.isArray(h.talents) && h.talents.some(t => t?.id === 'milk');
      if (!hasMilk) pushDiff(`${hName}｜${L('const.talent.acq.milk')}`, L('common.no'), L('common.yes'));
    }
    if (p.believesActor && p.believesActor !== 'unknown') {
      effects.push(L('macro.eff.preg_sync', { hero: hName, actor: fmtMacroActor(p.believesActor), day: cDay }));
      if (p.alsoLover) {
        const s = h.sides?.[p.believesActor] || {};
        pushDiff(`${hName} × ${fmtMacroActor(p.believesActor)}｜${L('rel.relation')}`, fmtMacroRel(s.relation || 'stranger'), fmtMacroRel('lover'));
        pushDiff(`${hName} × ${fmtMacroActor(p.believesActor)}｜${L('const.flag.side.is_public')}`, Boolean(s.is_public), true);
        effects.push(L('macro.eff.sync_public', { hero: hName, actor: fmtMacroActor(p.believesActor) }));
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
      pushDiff(`${hName}｜${L('modal.adv.hero_body_lean')}`, fmtMacroActor(h.self?.body_lean), iName);
      pushDiff(`${hName} × ${iName}｜${L('rel.relation')}`, fmtMacroRel(s.relation || 'stranger'), fmtMacroRel('lover'));
    }
    pushDiff(`${hName} ➔ ${iName}｜${L('macro.lbl.aff')}`, Number(s.affection ?? 0), Number(p.affection));
    pushDiff(`${hName} × ${iName}｜${L('rel.dev')}`, Number(s.dev ?? 0), Number(p.dev));
    pushDiff(`${hName} × ${iName}｜${L('modal.adv.side_surpass_count')}`, Number(s.surpass_count ?? 0), Number(p.surpass));

    if (isFallen && p.intruder !== 'pc' && saveData.men?.[p.intruder]) {
      const mAff = Number(saveData.men[p.intruder].affection?.[p.hKey] ?? 0);
      pushDiff(`${iName} ➔ ${hName}｜${L('macro.lbl.aff')}`, mAff, 100);
    }

    const otherLovers = Object.entries(h.sides || {})
      .filter(([k, sv]) => k !== p.intruder && sv?.relation === 'lover')
      .map(([k]) => k);
    otherLovers.forEach(oldK => {
      pushDiff(`${hName} × ${fmtMacroActor(oldK)}｜${L('rel.relation')}`, fmtMacroRel('lover'), fmtMacroRel('wavering'));
      pushDiff(`${hName} × ${fmtMacroActor(oldK)}｜${L('modal.adv.side_waver_to')}`, fmtMacroActor(h.sides[oldK]?.waver_to), iName);
    });

    if (isFallen && p.lodgeWith && p.intruder !== 'pc') {
      pushDiff(`${hName}｜${L('modal.adv.hero_lodge_with')}`, fmtMacroActor(h.lodge_with), iName);
    }
    if (isFallen && p.boostCounts) {
      const curCh = Number(h.talent_counts?.cheats || 0);
      const curCr = Number(h.talent_counts?.creampies || 0);
      pushDiff(`${hName}｜${L('modal.adv.tc_cheats')}`, curCh, Math.max(curCh, 3));
      pushDiff(`${hName}｜${L('modal.adv.tc_creampies')}`, curCr, Math.max(curCr, 5));
      effects.push(L('macro.eff.ntr_talents', { hero: hName }));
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
      pushDiff(`${hName} ➔ ${aName}｜${L('macro.lbl.aff')}`, Number(s.affection ?? 0), Number(p.affection));
      pushDiff(`${hName} ➔ ${aName}｜${L('macro.lbl.mood')}`, Number(s.mood ?? 50), Number(p.mood));
      pushDiff(`${hName} × ${aName}｜${L('const.flag.side.is_public')}`, Boolean(s.is_public), Boolean(p.isPublic));
    });

    effects.push(L('macro.eff.harem_accept', {
      actor: aName,
      n: picked.length,
      names: picked.map(k => getHeroineName(k, true)).join('、')
    }));
    if (p.isPublic) effects.push(L('macro.eff.harem_public', { n: picked.length }));
    return { diffs, effects, valid: true };
  }

  // 5) 開局資源與能力強化
  if (macroId === 'starter_boost') {
    const pc = saveData.pc;
    if (!pc) return { diffs, effects, valid: false };
    const anyOn = p.boostMoney || p.boostStats || p.unlockUpgrades || p.giveTools || p.giveConsumables;
    if (!anyOn) return { diffs, effects, valid: false };
    const pcName = pc.name || L('common.pc_default');

    if (p.boostMoney) {
      pushDiff(`${pcName}｜${L('stat.money')}`, Number(pc.money ?? 0), Math.max(0, Number(p.money) || 0));
    }
    if (p.boostStats) {
      const sv = Math.max(0, Math.min(100, Number(p.statVal) || 0));
      const sm = Math.max(1000, Number(p.staminaMax) || 1000);
      pushDiff(`${pcName}｜${L('stat.charm')}`, Number(pc.charm ?? 0), sv);
      pushDiff(`${pcName}｜${L('stat.skill')}`, Number(pc.skill ?? 0), sv);
      pushDiff(`${pcName}｜${L('stat.stealth')}`, Number(pc.stealth ?? 0), sv);
      pushDiff(`${pcName}｜${L('stat.trust')}`, Number(pc.reputation?.trust ?? 0), sv);
      pushDiff(`${pcName}｜${L('stat.stamina_max')}`, Number(pc.stamina_max ?? 1000), sm);
    }
    if (p.unlockUpgrades) {
      const curSet = new Set(saveData.estate?.upgrades || []);
      const missing = VERIFIED_UPGRADES.filter(u => !curSet.has(u.id)).length;
      if (missing > 0) {
        effects.push(L('macro.eff.boost_upgrades', { n: missing, total: VERIFIED_UPGRADES.length }));
      }
      const curTitles = new Set(saveData.titles_open || []);
      const missingTitles = Object.values(ESTATE_UPGRADE_TITLE_MAP || {}).filter(tId => !curTitles.has(tId));
      if (missingTitles.length > 0) {
        effects.push(L('macro.eff.unlock_estate_titles', { n: missingTitles.length }));
      }
    }
    if (p.giveTools) {
      const items = pc.items || {};
      const needAdd = MACRO_STARTER_TOOLS.some(([id, qty]) => (Number(items[id]) || 0) < qty);
      if (needAdd) effects.push(L('macro.eff.boost_tools'));
    }
    if (p.giveConsumables) {
      const qty = Math.max(1, Number(p.consumableQty) || 1);
      const items = pc.items || {};
      const countUp = MACRO_STARTER_CONSUMABLES.filter(id => (Number(items[id]) || 0) < qty).length;
      if (countUp > 0) effects.push(L('macro.eff.boost_consumables', { n: countUp, qty }));
    }
    return { diffs, effects, valid: true };
  }

  // 6) 全員入住宅邸
  if (macroId === 'all_residents') {
    const picked = (p.heroines || []).filter(k => saveData.heroines?.[k]);
    if (picked.length === 0) return { diffs, effects, valid: false };
    const plan = computeResidentRoomPlan(picked, Boolean(p.usePcRoom));

    plan.forEach(({ hKey, room }) => {
      const h = saveData.heroines[hKey];
      const hName = getHeroineName(hKey, true);
      pushDiff(`${hName}｜${L('tab4.map.th_own_room')}`, fmtMacroRoom(saveData.own_rooms?.[hKey]), fmtMacroRoom(room));
      if (p.moveNow) {
        pushDiff(`${hName}｜${L('ov.status.th_room')}`, fmtMacroRoom(h.room), fmtMacroRoom(room));
      }
      if (p.clearLodge && h.lodge_with) {
        pushDiff(`${hName}｜${L('modal.adv.hero_lodge_with')}`, fmtMacroActor(h.lodge_with), L('common.none'));
      }
    });
    effects.push(L('macro.eff.res_assign', { n: picked.length }));
    if (!(saveData.titles_open || []).includes('good_landlord')) {
      const simUsed = new Set();
      Object.entries(saveData.own_rooms || {}).forEach(([hk, r]) => { if (r && saveData.heroines?.[hk]) simUsed.add(r); });
      Object.values(saveData.men || {}).forEach(m => { if (m && !m.gone && m.own_room) simUsed.add(m.own_room); });
      plan.forEach(({ room }) => simUsed.add(room));
      if (['room_1', 'room_2', 'room_3', 'room_4', 'room_5'].every(r => simUsed.has(r))) {
        effects.push(L('macro.eff.unlock_good_landlord'));
      }
    }
    return { diffs, effects, valid: true };
  }

  // 7) 修羅場／抓姦觸發（實驗）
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
        pushDiff(`${hName} × ${vName}｜${L('modal.adv.side_waver_to')}`, fmtMacroActor(sVic.waver_to), iName);
      }
    }
    if (p.setCheatOpen) {
      pushDiff(`${hName} × ${vName}｜${L('const.flag.side.cheat_open')}`, Boolean(sVic.cheat_open), true);
    }
    if (p.dropMood) {
      pushDiff(`${hName} ➔ ${vName}｜${L('macro.lbl.mood')}`, Number(sVic.mood ?? 50), 15);
      pushDiff(`${hName} × ${vName}｜${L('modal.adv.side_jealous_days')}`, Number(sVic.jealous_days ?? 0), Math.max(Number(sVic.jealous_days ?? 0), 3));
      pushDiff(`${hName}｜${L('tab1.hero.lbl_spite')}`, Number(h.self?.spite_days ?? 0), Math.max(Number(h.self?.spite_days ?? 0), 3));
      effects.push(L('macro.eff.drama_mood', { hero: hName, victim: vName }));
    }
    if (p.addIntel) {
      effects.push(L('macro.eff.drama_intel', { victim: vName, intruder: iName, hero: hName }));
    }
    if (p.maxHostility && p.victim !== 'pc' && p.intruder !== 'pc' && saveData.men?.[p.victim] && saveData.men?.[p.intruder]) {
      const hVI = Number(saveData.men[p.victim].hostility?.[p.intruder] ?? 0);
      const hIV = Number(saveData.men[p.intruder].hostility?.[p.victim] ?? 0);
      pushDiff(`${vName} ➔ ${iName}｜${L('diff.sum.hostility')}`, hVI, 100);
      pushDiff(`${iName} ➔ ${vName}｜${L('diff.sum.hostility')}`, hIV, 100);
      effects.push(L('macro.eff.drama_hos', { victim: vName, intruder: iName }));
    }
    return { diffs, effects, valid: true };
  }

  // 8) 指定女角純潔還原
  if (macroId === 'pure_reset') {
    const h = saveData.heroines?.[p.hKey];
    if (!h) return { diffs, effects, valid: false };
    const hName = getHeroineName(p.hKey, true);

    effects.push(L('macro.eff.pure_history', { hero: hName }));
    if (p.mode === 'full_factory') {
      effects.push(L('macro.eff.pure_factory', { hero: hName }));
      if ((Number(h.self?.pregnancy?.days) || 0) > 0 || h.self?.pregnancy?.by) {
        pushDiff(`${hName}｜${L('tab1.hero.lbl_preg')}`, `${h.self.pregnancy.days || 0}d`, L('common.none'));
      }
      if (h.lodge_with) pushDiff(`${hName}｜${L('modal.adv.hero_lodge_with')}`, fmtMacroActor(h.lodge_with), L('common.none'));
      if (h.self?.body_lean) pushDiff(`${hName}｜${L('modal.adv.hero_body_lean')}`, fmtMacroActor(h.self.body_lean), L('common.none'));
    }
    return { diffs, effects, valid: true };
  }

  // 9) 全宅邸和平重置
  if (macroId === 'peace_reset') {
    const anyOn = p.menHostility || p.heroNegative || p.debts || p.residuals;
    if (!anyOn) return { diffs, effects, valid: false };
    if (p.menHostility) effects.push(L('macro.eff.peace_men'));
    if (p.heroNegative) effects.push(L('macro.eff.peace_hero'));
    if (p.debts) effects.push(L('macro.eff.peace_debts'));
    if (p.residuals) effects.push(L('macro.eff.peace_residuals'));
    return { diffs, effects, valid: true };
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
    const s = ensureMacroSide(h, p.actor);
    s.relation = 'lover';
    s.affection = Number(p.affection);
    s.mood = Number(p.mood);
    s.is_public = Boolean(p.isPublic);
    if (p.isPublic) syncPublicLoverKnowledge(p.hKey, p.actor, true);

    if (p.actor !== 'pc' && saveData.men?.[p.actor]) {
      if (!saveData.men[p.actor].affection) saveData.men[p.actor].affection = {};
      saveData.men[p.actor].affection[p.hKey] = 100;
    }

    if (p.clearNegative) {
      s.disdain = false; s.foul = false; s.cheat_open = false; s.last_dumped = false;
      s.avoid_until = 0; s.remembered_assaults = 0; s.remembered_coercions = 0;
      s.jealous_days = 0; s.atone_days = 0; s.low_mood_days = 0; s.mood_block_days = 0;
      if (h.self) { h.self.spite_days = 0; h.self.heartbroken_days = 0; }
    }

    if (p.syncHousing) {
      if (p.actor !== 'pc') {
        h.lodge_with = p.actor;
        const mRoom = saveData.men?.[p.actor]?.own_room;
        if (mRoom) h.room = mRoom;
      } else if (p.pcRoom) {
        if (!saveData.own_rooms) saveData.own_rooms = {};
        saveData.own_rooms[p.hKey] = p.pcRoom;
        h.room = p.pcRoom;
        h.lodge_with = '';
        if (h.resident_since === undefined || h.resident_since < 0) {
          h.resident_since = curDay;
          h.resident_reason = 'invited';
        }
        if (typeof syncFullHouseTitle === 'function') syncFullHouseTitle(saveData);
      }
    }
  } else if (macroId === 'pregnancy') {
    const h = saveData.heroines[p.hKey];
    if (!h.self) h.self = {};
    if (!h.self.pregnancy) h.self.pregnancy = {};
    const days = Math.max(1, Number(p.days) || 1);
    const cDay = Number(p.conceivedDay);

    h.self.pregnancy.days = days;
    h.self.pregnancy.days_frac = 0;
    h.self.pregnancy.conceived_day = cDay;
    h.self.pregnancy.by = p.byActor || '';
    h.self.pregnancy.believes = p.believesActor || '';
    h.self.pregnancy.known = days >= 7;
    h.self.pregnancy.told = Boolean(p.told);
    h.self.pregnancy.denied = false;
    h.self.pregnancy.candidates = (days >= 7 && p.believesActor && p.believesActor !== 'unknown')
      ? [p.believesActor]
      : [];

    if (p.addMilk) {
      if (!Array.isArray(h.talents)) h.talents = [];
      if (!h.talents.some(t => t?.id === 'milk')) {
        h.talents.push({ arg: '', day: curDay, id: 'milk' });
      }
    }

    if (p.believesActor && p.believesActor !== 'unknown') {
      if (!h.self.sexlog) h.self.sexlog = { all: {}, aware: {} };
      if (!h.self.sexlog.aware) h.self.sexlog.aware = {};
      syncPregnancyEvidenceChain(p.hKey, p.believesActor);

      if (p.alsoLover) {
        const s = ensureMacroSide(h, p.believesActor);
        s.relation = 'lover';
        s.is_public = true;
        s.affection = Math.max(Number(s.affection ?? 0), MACRO_DEFAULTS.lover.affection);
        s.mood = Math.max(Number(s.mood ?? 50), MACRO_DEFAULTS.lover.mood);
        syncPublicLoverKnowledge(p.hKey, p.believesActor, true);
        if (p.believesActor !== 'pc' && saveData.men?.[p.believesActor]) {
          if (!saveData.men[p.believesActor].affection) saveData.men[p.believesActor].affection = {};
          saveData.men[p.believesActor].affection[p.hKey] = 100;
        }
      }
    }
  } else if (macroId === 'ntr_fall') {
    const h = saveData.heroines[p.hKey];
    if (!h.self) h.self = {};
    const s = ensureMacroSide(h, p.intruder);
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
      s.relation = 'lover';
      if (p.intruder !== 'pc' && saveData.men?.[p.intruder]) {
        if (!saveData.men[p.intruder].affection) saveData.men[p.intruder].affection = {};
        saveData.men[p.intruder].affection[p.hKey] = 100;
        if (p.lodgeWith) {
          h.lodge_with = p.intruder;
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
      const s = ensureMacroSide(h, p.actor);
      s.relation = 'lover';
      s.affection = Number(p.affection);
      s.mood = Number(p.mood);
      s.is_public = Boolean(p.isPublic);
      if (p.isPublic) syncPublicLoverKnowledge(hKey, p.actor, true);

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
  } else if (macroId === 'starter_boost') {
    const pc = saveData.pc;
    if (p.boostMoney) {
      pc.money = Math.max(0, Number(p.money) || 0);
    }
    if (p.boostStats) {
      const sv = Math.max(0, Math.min(100, Number(p.statVal) || 0));
      const sm = Math.max(1000, Number(p.staminaMax) || 1000);
      pc.charm = sv;
      pc.skill = sv;
      pc.stealth = sv;
      if (!pc.reputation) pc.reputation = {};
      pc.reputation.trust = sv;
      pc.stamina_max = sm;
      pc.stamina = Math.max(Number(pc.stamina || 0), sm);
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
    if (p.giveTools) {
      if (!pc.items) pc.items = {};
      MACRO_STARTER_TOOLS.forEach(([id, qty]) => {
        pc.items[id] = Math.max(Number(pc.items[id] || 0), qty);
      });
    }
    if (p.giveConsumables) {
      if (!pc.items) pc.items = {};
      const qty = Math.max(1, Number(p.consumableQty) || 1);
      MACRO_STARTER_CONSUMABLES.forEach(id => {
        pc.items[id] = Math.max(Number(pc.items[id] || 0), qty);
      });
    }
  } else if (macroId === 'all_residents') {
    const picked = (p.heroines || []).filter(k => saveData.heroines?.[k]);
    if (!saveData.own_rooms) saveData.own_rooms = {};
    const assignments = computeResidentRoomPlan(picked, Boolean(p.usePcRoom));
    assignments.forEach(({ hKey, room }) => {
      const h = saveData.heroines[hKey];
      saveData.own_rooms[hKey] = room;
      if (h.resident_since === undefined || h.resident_since < 0) {
        h.resident_since = curDay;
        h.resident_reason = 'invited';
      }
      if (p.moveNow) h.room = room;
      if (p.clearLodge) h.lodge_with = '';
    });
    if (typeof syncFullHouseTitle === 'function') syncFullHouseTitle(saveData);
  } else if (macroId === 'caught_drama') {
    const h = saveData.heroines[p.hKey];
    const sVic = ensureMacroSide(h, p.victim);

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
        delete h.self.report_due;
      }
      const innateIds = new Set(INNATE_HEROINE_TALENTS.map(t => t.id));
      if (Array.isArray(h.talents)) {
        h.talents = h.talents.filter(t => innateIds.has(t?.id));
      }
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
      });
      getActiveManKeys().forEach(mKey => {
        if (saveData.men[mKey]?.affection) saveData.men[mKey].affection[p.hKey] = 0;
      });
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
        if (saveData.flags?.unpaid_today) saveData.flags.unpaid_today[hKey] = 0;
      });
      activeMen.forEach(mKey => { saveData.men[mKey].owed = 0; });
    }
    if (p.residuals && saveData.flags) {
      saveData.flags.incense = {};
      saveData.flags.used_condoms = {};
    }
  }

  notifyDataChanged();
  return true;
}