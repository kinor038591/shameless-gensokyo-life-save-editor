// === 角色純淨範本管理器（v4.7：純 v0.14+ 結構 ＋ 整合房客依原型重骰預覽 ＋ 保留舊版 JSON 單向匯入轉換） ===

const BP_MAN_STORAGE_KEY = 'sgl_editor_blueprints_man';
const BP_HERO_STORAGE_KEY = 'sgl_editor_blueprints_hero';
const BP_ROSTER_STORAGE_KEY = 'sgl_editor_recruit_rosters';
const LEGACY_STARTER_IDS = new Set(['starter_tech_master', 'starter_stamina_tank', 'starter_stealth_pro']);
const _bpSessionOrigByObj = new WeakMap(); // 本次新增房客／候選人的初始快照（防無存檔原值導致預覽空白或無法還原）

function captureSessionManOrigin(obj, isRecruit = false) {
  if (!obj || typeof obj !== 'object') return null;
  if (!_bpSessionOrigByObj.has(obj)) {
    _bpSessionOrigByObj.set(obj, extractManBlueprint(obj, isRecruit));
  }
  return _bpSessionOrigByObj.get(obj);
}

function _bpText(key, fallback, params = null) {
  const txt = L(key, params || undefined);
  return (txt && txt !== key) ? txt : fallback;
}

// 內建 3 組「全女角通用」唯讀示範範本（動態隨目前語系翻譯）
function getStarterHeroBlueprints() {
  return [
    {
      id: 'starter_hero_pure',
      name: L('bp.starter.hero_pure'),
      readOnly: true,
      data: {
        fertility: 'normal',
        traits: {
          sociability: 'reserved', chastity: 'lover_only', fickleness: 'devoted',
          jealousy: 'jealous', initiative: 'passive', sensitivity: 'slightly_dull',
          loneliness: 'fine', libido: 'low', shyness: 'shy'
        },
        talents: ['cool', 'serious']
      }
    },
    {
      id: 'starter_hero_active',
      name: L('bp.starter.hero_active'),
      readOnly: true,
      data: {
        fertility: 'high',
        traits: {
          sociability: 'outgoing', chastity: 'moody', fickleness: 'fickle',
          jealousy: 'easygoing', initiative: 'active', sensitivity: 'sensitive',
          loneliness: 'needy', libido: 'high', shyness: 'bold'
        },
        talents: ['flirty', 'danger_heat', 'guiltless', 'night_owl']
      }
    },
    {
      id: 'starter_hero_needy',
      name: L('bp.starter.hero_needy'),
      readOnly: true,
      data: {
        fertility: 'normal',
        traits: {
          sociability: 'aloof', chastity: 'cautious', fickleness: 'careful',
          jealousy: 'possessive', initiative: 'modest', sensitivity: 'sensitive',
          loneliness: 'needy', libido: 'modest', shyness: 'normal'
        },
        talents: ['dependent', 'crybaby', 'shy_stranger']
      }
    }
  ];
}

// 遊戲預設 6 女角原始人設（唯讀不可刪除）
const DEFAULT_HERO_PRESETS = {
  reimu: {
    fertility: 'normal',
    traits: { chastity: 'lover_only', fickleness: 'devoted', initiative: 'passive', jealousy: 'jealous', libido: 'modest', loneliness: 'fine', sensitivity: 'slightly_dull', shyness: 'normal', sociability: 'aloof' },
    talents: ['drinker', 'strong_drinker', 'money_weak']
  },
  marisa: {
    fertility: 'normal',
    traits: { chastity: 'lover_only', fickleness: 'careful', initiative: 'active', jealousy: 'easygoing', libido: 'high', loneliness: 'lonely', sensitivity: 'sensitive', shyness: 'normal', sociability: 'outgoing' },
    talents: ['flirty', 'night_owl']
  },
  sanae: {
    fertility: 'normal',
    traits: { chastity: 'moody', fickleness: 'fickle', initiative: 'active', jealousy: 'easygoing', libido: 'high', loneliness: 'needy', sensitivity: 'sensitive', shyness: 'bold', sociability: 'sociable' },
    talents: ['temperamental', 'guiltless', 'danger_heat']
  },
  sakuya: {
    fertility: 'normal',
    traits: { chastity: 'cautious', fickleness: 'devoted', initiative: 'passive', jealousy: 'jealous', libido: 'low', loneliness: 'sometimes', sensitivity: 'slightly_dull', shyness: 'shy', sociability: 'reserved' },
    talents: ['cool', 'serious']
  },
  alice: {
    fertility: 'normal',
    traits: { chastity: 'lover_only', fickleness: 'careful', initiative: 'modest', jealousy: 'possessive', libido: 'modest', loneliness: 'needy', sensitivity: 'sensitive', shyness: 'normal', sociability: 'reserved' },
    talents: ['dependent', 'crybaby', 'shy_stranger']
  },
  nitori: {
    fertility: 'normal',
    traits: { chastity: 'lover_only', fickleness: 'devoted', initiative: 'active', jealousy: 'easygoing', libido: 'modest', loneliness: 'fine', sensitivity: 'sensitive', shyness: 'shy', sociability: 'sociable' },
    talents: ['night_owl', 'money_weak']
  }
};

function loadBlueprints(type) {
  const key = type === 'hero' ? BP_HERO_STORAGE_KEY : BP_MAN_STORAGE_KEY;
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    if (type === 'man') {
      const cleaned = parsed.filter(b => !LEGACY_STARTER_IDS.has(b?.id));
      if (cleaned.length !== parsed.length) {
        localStorage.setItem(key, JSON.stringify(cleaned));
      }
      return cleaned;
    }
    return parsed;
  } catch (_) {
    return [];
  }
}

function saveBlueprints(type, list) {
  const key = type === 'hero' ? BP_HERO_STORAGE_KEY : BP_MAN_STORAGE_KEY;
  try {
    localStorage.setItem(key, JSON.stringify(list));
  } catch (_) {}
}

// 取得分群清單（女角：專屬 / 通用 / 示範 / 當前預設與存檔；房客：自訂 / 當前存檔或本次新增初始值）
function getGroupedBlueprints(type, targetKey = null, isRecruit = false, targetObj = null) {
  const custom = loadBlueprints(type).map(b => ({ ...b, readOnly: false }));
  const origRoot = (typeof initialSaveData !== 'undefined' && initialSaveData) ? initialSaveData : saveData;

  if (type === 'hero') {
    const customExclusive = targetKey ? custom.filter(b => b.scope === targetKey) : [];
    const customUniversal = custom.filter(b => !b.scope || b.scope === 'all');
    const starters = getStarterHeroBlueprints();
    const readOnlyList = [];

    const targetKeys = targetKey ? [targetKey] : Object.keys(DEFAULT_HERO_PRESETS);
    targetKeys.forEach(k => {
      if (DEFAULT_HERO_PRESETS[k]) {
        readOnlyList.push({
          id: `builtin_hero_${k}`,
          name: getHeroineName(k, true),
          kind: 'default',
          readOnly: true,
          data: JSON.parse(JSON.stringify(DEFAULT_HERO_PRESETS[k]))
        });
      }
      const hObj = origRoot?.heroines?.[k];
      if (hObj) {
        readOnlyList.push({
          id: `orig_hero_${k}`,
          name: getHeroineName(k, true),
          kind: 'save',
          readOnly: true,
          ...extractHeroBlueprint(hObj)
        });
      }
    });

    return {
      customExclusive,
      customUniversal,
      starters,
      readOnlyList,
      all: [...customExclusive, ...customUniversal, ...starters, ...readOnlyList]
    };
  }

  // 房客分群：自訂範本（全房客共用）＋ 僅當前房客／候選人的存檔原值（已移除示範範本，改由依原型重骰取代）
  const starters = [];
  const saveOrig = [];
  if (targetKey !== null && targetKey !== undefined) {
    if (isRecruit) {
      const cand = origRoot?.flags?.recruits?.men?.[targetKey];
      if (cand) {
        saveOrig.push({
          id: `orig_rec_${targetKey}`,
          name: `${cand.name || ('#' + (targetKey + 1))} (Recruit #${targetKey + 1})`,
          readOnly: true,
          ...extractManBlueprint(cand, true)
        });
      } else if (targetObj) {
        const snap = captureSessionManOrigin(targetObj, true);
        if (snap) {
          saveOrig.push({
            id: `orig_rec_${targetKey}`,
            name: `${snap.charName || targetObj.name || ('#' + (targetKey + 1))} (Recruit #${targetKey + 1})`,
            readOnly: true,
            ...snap
          });
        }
      }
    } else {
      const mObj = origRoot?.men?.[targetKey];
      if (mObj) {
        saveOrig.push({
          id: `orig_man_${targetKey}`,
          name: `${mObj.name || targetKey} (${targetKey})`,
          readOnly: true,
          ...extractManBlueprint(mObj, false)
        });
      } else if (targetObj) {
        const snap = captureSessionManOrigin(targetObj, false);
        if (snap) {
          saveOrig.push({
            id: `orig_man_${targetKey}`,
            name: `${snap.charName || targetObj.name || targetKey} (${targetKey})`,
            readOnly: true,
            ...snap
          });
        }
      }
    }
  }

  return { custom, starters, saveOrig, all: [...custom, ...starters, ...saveOrig] };
}

// ==========================================
// 1. 抽取與套用：房客純淨範本（純 v0.14+，保留舊版 v0.13 Blueprint JSON 單向升級防呆）
// ==========================================
function resolveManAxesV14(bpAxes, targetAxes, bpTalents = null) {
  const src = bpAxes || {};
  const cur = targetAxes || {};
  const tSet = new Set(Array.isArray(bpTalents) ? bpTalents : []);
  // 單向升級防呆：若匯入舊版 v0.13 Blueprint JSON，自動由舊軸／舊素質推估 v0.14 六軸
  const inferredScene = tSet.has('backs_off')
    ? 'single'
    : (tSet.has('lend_demand') ? 'taken' : (cur.taste_scene || 'lonely'));
  const inferredApproach = tSet.has('buys_sex')
    ? 'body'
    : (src.pushiness === 'forceful' ? 'body' : (cur.approach || 'court'));
  const inferredKeep = tSet.has('elope')
    ? 'devoted'
    : (tSet.has('womanizer') ? 'harem' : (src.levity === 'stiff' ? 'devoted' : (cur.keep || 'harem')));

  return {
    taste_trait: src.taste_trait || cur.taste_trait || 'quiet',
    taste_scene: src.taste_scene || inferredScene,
    approach: src.approach || inferredApproach,
    keep: src.keep || inferredKeep,
    stance: src.stance || cur.stance || 'normal',
    roughness: src.roughness || cur.roughness || 'normal'
  };
}

function normalizeManBpPattern(pat) {
  const p = pat || 'naive';
  return p === 'futanari' ? 'femboy' : p;
}

function filterManBpTalents(rawTalents) {
  const list = Array.isArray(rawTalents) ? rawTalents : [];
  if (typeof LEGACY_REMOVED_MEN_TALENT_IDS !== 'undefined') {
    return list.filter(id => id && !LEGACY_REMOVED_MEN_TALENT_IDS.has(id));
  }
  return list.filter(Boolean);
}

function extractManBlueprint(obj, isRecruit = false) {
  const talentIds = [];
  if (isRecruit) {
    VERIFIED_MEN_TALENTS.forEach(t => { if (obj[t.id]) talentIds.push(t.id); });
  } else if (Array.isArray(obj.talents)) {
    obj.talents.forEach(t => { if (t?.id) talentIds.push(t.id); });
  }

  const baseStat = (typeof POWER_STAT_CENTERS !== 'undefined' ? POWER_STAT_CENTERS[obj.power] : POWER_STAT_MAP[obj.power]) ?? 50;
  const axes = resolveManAxesV14(obj.axes, null, talentIds);

  const data = {
    schema: 'v14',
    pattern: normalizeManBpPattern(obj.pattern),
    power: obj.power || 'mid',
    size: obj.size || 'small',
    cum_speed: obj.cum_speed || 'normal',
    charm: isRecruit ? baseStat : (obj.charm ?? baseStat),
    skill: isRecruit ? baseStat : (obj.skill ?? baseStat),
    vitality: isRecruit ? baseStat : (obj.vitality ?? baseStat),
    stealth: isRecruit ? baseStat : (obj.stealth ?? baseStat),
    initiative: isRecruit ? 5 : (obj.initiative ?? 5),
    axes,
    talents: filterManBpTalents(talentIds)
  };

  return { charName: (obj.name || '').trim(), data };
}

function applyManBlueprint(target, bp, options = {}) {
  const { isRecruit = false, applyName = false, applyStats = true } = options;
  if (!target || !bp?.data) return;
  const d = bp.data;

  if (applyName && bp.charName) {
    target.name = bp.charName;
    if (!isRecruit && 'short' in target) target.short = bp.charName;
  }

  target.pattern = normalizeManBpPattern(d.pattern);
  target.power = d.power || 'mid';
  target.size = d.size || 'small';
  target.cum_speed = d.cum_speed || 'normal';
  if (!target.axes) target.axes = {};

  Object.assign(target.axes, resolveManAxesV14(d.axes, target.axes, d.talents));

  const tSet = new Set(filterManBpTalents(d.talents));
  if (isRecruit) {
    const recKeys = (typeof RECRUIT_TALENT_KEYS !== 'undefined') ? RECRUIT_TALENT_KEYS : VERIFIED_MEN_TALENTS.map(t => t.id);
    recKeys.forEach(id => { target[id] = tSet.has(id); });
    // 清理可能殘留的舊招募布林鍵
    if (typeof LEGACY_REMOVED_MEN_TALENT_IDS !== 'undefined') {
      LEGACY_REMOVED_MEN_TALENT_IDS.forEach(oldId => { if (oldId in target) delete target[oldId]; });
    }
  } else {
    if (applyStats) {
      if (d.charm !== undefined) target.charm = Number(d.charm);
      if (d.skill !== undefined) target.skill = Number(d.skill);
      if (d.vitality !== undefined) target.vitality = Number(d.vitality);
      if (d.stealth !== undefined) target.stealth = Number(d.stealth);
      if (d.initiative !== undefined) target.initiative = Number(d.initiative);
    }
    target.talents = Array.from(tSet).map(id => ({ arg: '', day: 0, id }));
  }
}

// 依原型產生一筆「重骰預覽 Blueprint」（不改動原物件，供差異預覽確認後再套用）
function buildRerollManBlueprint(mode, targetObj, isRecruit = false) {
  if (typeof generateRecruitProfile !== 'function') return null;
  const nextName = (typeof pickRandomRecruitName === 'function')
    ? pickRandomRecruitName([])
    : (targetObj?.name || '');
  const rolled = generateRecruitProfile(mode, { name: nextName });
  const rolledArch = (typeof RECRUIT_ARCHETYPE_META !== 'undefined') ? RECRUIT_ARCHETYPE_META.get(rolled) : mode;
  const cachedStats = (typeof RECRUIT_ROLLED_STATS_META !== 'undefined') ? RECRUIT_ROLLED_STATS_META.get(rolled) : null;
  const stats = cachedStats || (typeof rollManFourStats === 'function' ? rollManFourStats(rolled.power, rolledArch) : { charm: 50, skill: 50, vitality: 50, stealth: 50 });

  const tKeys = (typeof RECRUIT_TALENT_KEYS !== 'undefined') ? RECRUIT_TALENT_KEYS : [];
  const talents = tKeys.filter(k => Boolean(rolled[k]));

  const archLabel = rolledArch === 'chaos'
    ? L('tab2.recruits.mode_chaos')
    : L(`tab2.recruits.arch.${rolledArch}`);

  return {
    id: `reroll_preview_${Date.now()}`,
    name: `${_bpText('bp.reroll.preview_badge', '🎲 隨機預覽')} (${archLabel})`,
    charName: nextName,
    rolledArch,
    isRerollPreview: true,
    data: {
      schema: 'v14',
      pattern: rolled.pattern,
      power: rolled.power,
      size: rolled.size,
      cum_speed: rolled.cum_speed,
      charm: stats.charm,
      skill: stats.skill,
      vitality: stats.vitality,
      stealth: stats.stealth,
      initiative: isRecruit ? 5 : (cachedStats?.openingPenalty?.initiative ?? targetObj?.initiative ?? 5),
      axes: { ...rolled.axes },
      talents
    }
  };
}

// ==========================================
// 2. 抽取與套用：女角純淨範本（僅覆蓋先天個性與先天素質，保留後天素質）
// ==========================================
function extractHeroBlueprint(hObj) {
  const innateIds = new Set(INNATE_HEROINE_TALENTS.map(t => t.id));
  const talents = Array.isArray(hObj.talents)
    ? hObj.talents.filter(t => innateIds.has(t.id)).map(t => t.id)
    : [];

  return {
    data: {
      fertility: hObj.self?.fertility || 'normal',
      traits: JSON.parse(JSON.stringify(hObj.traits || {})),
      talents
    }
  };
}

function applyHeroBlueprint(hObj, bp) {
  if (!hObj || !bp?.data) return;
  const d = bp.data;
  if (!hObj.self) hObj.self = {};
  if (!hObj.traits) hObj.traits = {};

  hObj.self.fertility = d.fertility || 'normal';
  Object.assign(hObj.traits, d.traits || {});

  const innateIds = new Set(INNATE_HEROINE_TALENTS.map(t => t.id));
  const keptAcquired = Array.isArray(hObj.talents)
    ? hObj.talents.filter(t => !innateIds.has(t.id))
    : [];
  const nextInnate = (Array.isArray(d.talents) ? d.talents : []).map(id => ({ arg: '', day: 0, id }));
  hObj.talents = [...nextInnate, ...keptAcquired];
}

// ==========================================
// 3. 整包 JSON 備份匯出與匯入（單角範本 ＋ 職業介紹所組合紀錄）
// ==========================================
function exportAllBlueprintsJSON() {
  let rosters = [];
  try {
    rosters = JSON.parse(localStorage.getItem(BP_ROSTER_STORAGE_KEY) || '[]');
  } catch (_) {}

  const payload = {
    format: 'sgl_editor_blueprints_v1',
    exported_at: new Date().toISOString(),
    manBlueprints: loadBlueprints('man'),
    heroBlueprints: loadBlueprints('hero'),
    recruitRosters: Array.isArray(rosters) ? rosters : []
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const dateStr = new Date().toISOString().slice(0, 10);
  a.href = url;
  a.download = `sgl_blueprints_backup_${dateStr}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function triggerImportBlueprintsJSON(onImported) {
  const inp = document.createElement('input');
  inp.type = 'file';
  inp.accept = '.json,application/json';
  inp.onchange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (!parsed || (!Array.isArray(parsed.manBlueprints) && !Array.isArray(parsed.heroBlueprints) && !Array.isArray(parsed.recruitRosters))) {
          alert(L('bp.import_invalid'));
          return;
        }
        const mergeByName = (curList, inList) => {
          const map = new Map(curList.map(x => [x.name, x]));
          inList.forEach(item => { if (item?.name) map.set(item.name, item); });
          return Array.from(map.values());
        };

        let manCount = 0, heroCount = 0, rosterCount = 0;
        if (Array.isArray(parsed.manBlueprints)) {
          saveBlueprints('man', mergeByName(loadBlueprints('man'), parsed.manBlueprints));
          manCount = parsed.manBlueprints.length;
        }
        if (Array.isArray(parsed.heroBlueprints)) {
          saveBlueprints('hero', mergeByName(loadBlueprints('hero'), parsed.heroBlueprints));
          heroCount = parsed.heroBlueprints.length;
        }
        if (Array.isArray(parsed.recruitRosters)) {
          let curR = [];
          try { curR = JSON.parse(localStorage.getItem(BP_ROSTER_STORAGE_KEY) || '[]'); } catch (_) {}
          localStorage.setItem(BP_ROSTER_STORAGE_KEY, JSON.stringify(mergeByName(curR, parsed.recruitRosters)));
          rosterCount = parsed.recruitRosters.length;
        }
        alert(L('bp.import_ok', { man: manCount, hero: heroCount, roster: rosterCount }));
        if (typeof onImported === 'function') onImported();
      } catch (err) {
        alert(L('msg.json_parse_err', { err: err.message }));
      }
    };
    reader.readAsText(file);
  };
  inp.click();
}

// ==========================================
// 4. 共用範本與依原型重骰彈窗（供 Tab 2 設計總表、單角彈窗與職業介紹所共用）
// ==========================================
const _bpSelectedId = {};
const _bpPendingRerollByKey = {}; // { [selKey]: { bp, saveRef } } 跨彈窗開關記憶重骰結果防誤關遺失
let _bpApplyName = false;
let _bpHeroUniversal = false;
let _bpRerollMode = 'random_archetype';
let _bpRerollStats = true;
let _bpRerollName = false;

function getBpSelKey(type, effectiveKey, isRecruit = false) {
  return (effectiveKey !== null && effectiveKey !== undefined)
    ? `${type}_${isRecruit ? 'rec_' : ''}${effectiveKey}`
    : type;
}

function getStoredPendingReroll(selKey, targetObj = null) {
  const entry = _bpPendingRerollByKey[selKey];
  if (!entry) return null;
  if (entry.saveRef !== saveData || (targetObj && entry.objRef && entry.objRef !== targetObj)) {
    delete _bpPendingRerollByKey[selKey];
    return null;
  }
  return entry.bp || null;
}

function setStoredPendingReroll(selKey, bp, targetObj = null) {
  if (!bp) delete _bpPendingRerollByKey[selKey];
  else _bpPendingRerollByKey[selKey] = { bp, saveRef: saveData, objRef: targetObj };
}

// 快速計算房客與指定範本之間的差異數（供判斷開啟彈窗時是否為零差異原值）
function countManBlueprintDiffs(targetObj, bp, { isRecruit = false, applyName = false, applyStats = true } = {}) {
  if (!targetObj || !bp?.data) return 0;
  const d = bp.data;
  const nextPat = normalizeManBpPattern(d.pattern);
  const nextAxes = resolveManAxesV14(d.axes, targetObj.axes, d.talents);
  const bpTalents = new Set(filterManBpTalents(d.talents));
  let diffs = 0;
  const cmp = (a, b) => { if (String(a ?? '') !== String(b ?? '')) diffs++; };

  if (applyName && bp.charName) cmp(targetObj.name || '', bp.charName);
  cmp(targetObj.pattern, nextPat);
  cmp(targetObj.power, d.power);
  cmp(targetObj.size, d.size);
  cmp(targetObj.cum_speed, d.cum_speed);
  if (!isRecruit && applyStats) {
    cmp(targetObj.charm ?? 0, d.charm ?? 0);
    cmp(targetObj.skill ?? 0, d.skill ?? 0);
    cmp(targetObj.vitality ?? 0, d.vitality ?? 0);
    cmp(targetObj.stealth ?? 0, d.stealth ?? 0);
    cmp(targetObj.initiative ?? 0, d.initiative ?? 0);
  }
  cmp(targetObj.axes?.taste_trait, nextAxes.taste_trait);
  cmp(targetObj.axes?.taste_scene, nextAxes.taste_scene);
  cmp(targetObj.axes?.approach, nextAxes.approach);
  cmp(targetObj.axes?.keep, nextAxes.keep);
  cmp(targetObj.axes?.stance, nextAxes.stance);
  cmp(targetObj.axes?.roughness, nextAxes.roughness);

  const curTalents = new Set();
  if (isRecruit) {
    VERIFIED_MEN_TALENTS.forEach(t => { if (targetObj[t.id]) curTalents.add(t.id); });
  } else if (Array.isArray(targetObj.talents)) {
    targetObj.talents.forEach(t => { if (t?.id) curTalents.add(t.id); });
  }
  bpTalents.forEach(id => { if (!curTalents.has(id)) diffs++; });
  curTalents.forEach(id => { if (!bpTalents.has(id)) diffs++; });
  return diffs;
}

function openBlueprintModal({ type, title, hint, targetObj, heroKey = null, targetKey = null, isRecruit = false }) {
  const effectiveKey = targetKey ?? heroKey;
  const selKey = getBpSelKey(type, effectiveKey, isRecruit);

  // 房客彈窗開啟時：
  // 1. 若先前已骰過尚未套用（防誤點外部關閉），自動還原上次的暫存重骰預覽
  // 2. 若尚無暫存預覽、且目前預選的範本與角色完全一致（0 差異，例如無自訂範本且數值仍為存檔原值），自動預骰一次隨機原型展示變化呈現方式
  if (type === 'man' && !getStoredPendingReroll(selKey, targetObj) && typeof generateRecruitProfile === 'function') {
    const grouped = getGroupedBlueprints('man', effectiveKey, isRecruit, targetObj);
    const chosenId = (_bpSelectedId[selKey] && grouped.all.some(b => b.id === _bpSelectedId[selKey]))
      ? _bpSelectedId[selKey]
      : (grouped.all[0]?.id || '');
    const selectedBp = grouped.all.find(b => b.id === chosenId) || null;
    const diffCount = selectedBp
      ? countManBlueprintDiffs(targetObj, selectedBp, { isRecruit, applyName: _bpApplyName, applyStats: true })
      : 0;
    if (!selectedBp || diffCount === 0) {
      const autoPreview = buildRerollManBlueprint(_bpRerollMode, targetObj, isRecruit);
      if (autoPreview) setStoredPendingReroll(selKey, autoPreview, targetObj);
    }
  }

  openModal(title, (body) => {
    const renderBody = () => {
      body.innerHTML = '';
      if (hint) {
        const hintDiv = document.createElement('div');
        hintDiv.className = 'hint';
        hintDiv.style.marginBottom = '10px';
        hintDiv.textContent = hint;
        body.appendChild(hintDiv);
      }
      body.appendChild(buildBlueprintToolbar({
        type,
        targetObj,
        heroKey,
        targetKey: effectiveKey,
        isRecruit,
        pendingRerollBp: getStoredPendingReroll(selKey, targetObj),
        onSetPendingReroll: (nextBp) => {
          setStoredPendingReroll(selKey, nextBp, targetObj);
          renderBody();
        },
        onRefresh: (dataChanged) => {
          setStoredPendingReroll(selKey, null);
          renderBody();
          if (dataChanged) notifyDataChanged();
        }
      }));
    };
    renderBody();
  });
}

function buildBlueprintToolbar({
  type,
  targetObj,
  heroKey = null,
  targetKey = null,
  isRecruit = false,
  pendingRerollBp = null,
  onSetPendingReroll = null,
  onRefresh
}) {
  const wrap = document.createElement('div');
  const previewBox = document.createElement('div');
  previewBox.style.cssText = 'margin-top:10px; padding-top:10px; border-top:1px solid #313244;';
  wrap.className = 'card';
  wrap.style.cssText = 'margin-bottom:12px; padding:10px 12px; background:#11111b; border:1px solid #313244;';

  const row = document.createElement('div');
  row.style.cssText = 'display:flex; flex-wrap:wrap; align-items:center; gap:8px;';

  const effectiveKey = targetKey ?? heroKey;
  const selKey = getBpSelKey(type, effectiveKey, isRecruit);
  const grouped = getGroupedBlueprints(type, effectiveKey, isRecruit, targetObj);
  if (_bpSelectedId[selKey] && !grouped.all.some(b => b.id === _bpSelectedId[selKey])) {
    _bpSelectedId[selKey] = grouped.all[0]?.id || '';
  } else if (!_bpSelectedId[selKey] && grouped.all.length > 0) {
    _bpSelectedId[selKey] = grouped.all[0].id;
  }

  // 儲存為自訂範本
  const nameInp = document.createElement('input');
  nameInp.type = 'text';
  nameInp.placeholder = L('bp.name_ph');
  nameInp.style.cssText = 'width:155px; padding:5px 8px;';

  const saveBtn = document.createElement('button');
  saveBtn.className = 'small-btn secondary';
  saveBtn.textContent = L('bp.btn_save');
  saveBtn.onclick = () => {
    const curList = loadBlueprints(type);
    const defaultName = type === 'man'
      ? (targetObj.name || L('bp.default_man_name', { idx: curList.length + 1 }))
      : L('bp.default_hero_name', { idx: curList.length + 1 });
    const bpName = (nameInp.value || '').trim() || defaultName;
    const extracted = type === 'man'
      ? extractManBlueprint(targetObj, isRecruit)
      : { ...extractHeroBlueprint(targetObj), scope: (_bpHeroUniversal || !heroKey) ? 'all' : heroKey };

    const existIdx = curList.findIndex(b => b.name === bpName);
    if (existIdx >= 0) {
      if (!confirm(L('bp.overwrite_confirm', { name: bpName }))) return;
      curList[existIdx] = { ...curList[existIdx], ...extracted, name: bpName };
      _bpSelectedId[selKey] = curList[existIdx].id;
    } else {
      const newId = `bp_${type}_${Date.now()}`;
      curList.push({ id: newId, name: bpName, ...extracted });
      _bpSelectedId[selKey] = newId;
    }
    saveBlueprints(type, curList);
    if (typeof onRefresh === 'function') onRefresh(false);
  };

  row.appendChild(nameInp);
  row.appendChild(saveBtn);

  // 女角專屬：「設為全女角通用」勾選框（預設不勾＝存為當前女角專屬）
  if (type === 'hero' && heroKey) {
    const uniLbl = document.createElement('label');
    uniLbl.style.cssText = 'display:inline-flex; align-items:center; gap:4px; font-size:0.82em; color:#cdd6f4; cursor:help; user-select:none;';
    uniLbl.title = L('bp.scope_universal_tip');
    const uniChk = document.createElement('input');
    uniChk.type = 'checkbox';
    uniChk.checked = _bpHeroUniversal;
    uniChk.onchange = (e) => { _bpHeroUniversal = e.target.checked; };
    uniLbl.appendChild(uniChk);
    uniLbl.appendChild(document.createTextNode(L('bp.scope_universal')));
    row.appendChild(uniLbl);
  }

  const sep1 = document.createElement('span');
  sep1.style.color = '#585b70';
  sep1.textContent = '|';
  row.appendChild(sep1);

  // 分群下拉選單
  const sel = document.createElement('select');
  sel.style.cssText = 'width:auto; min-width:190px; padding:5px 8px;';

  const appendOptGroup = (label, items, formatter) => {
    if (!items || items.length === 0) return;
    const og = document.createElement('optgroup');
    og.label = label;
    items.forEach(b => {
      const opt = document.createElement('option');
      opt.value = b.id;
      opt.textContent = formatter(b);
      og.appendChild(opt);
    });
    sel.appendChild(og);
  };

  if (grouped.all.length === 0) {
    const opt = document.createElement('option');
    opt.value = '';
    opt.textContent = L('bp.select_empty');
    sel.appendChild(opt);
    sel.disabled = true;
  } else if (type === 'hero') {
    const hShort = heroKey ? getHeroineName(heroKey, true) : '';
    appendOptGroup(L('bp.group_hero_exclusive', { name: hShort }), grouped.customExclusive, b => `🎀 ${b.name}`);
    appendOptGroup(L('bp.group_hero_universal'), grouped.customUniversal, b => `🌐 ${b.name}`);
    appendOptGroup(L('bp.group_starters'), grouped.starters, b => b.name);
    appendOptGroup(L('bp.group_hero_readonly', { name: hShort }), grouped.readOnlyList, b => (
      b.kind === 'default' ? L('bp.opt_default_fmt', { name: b.name }) : L('bp.opt_orig_fmt', { name: b.name })
    ));
    sel.value = _bpSelectedId[selKey];
  } else {
    appendOptGroup(L('bp.group_custom'), grouped.custom, b => `📋 ${b.name}`);
    appendOptGroup(L('bp.group_save_orig'), grouped.saveOrig, b => L('bp.opt_orig_fmt', { name: b.name }));
    sel.value = _bpSelectedId[selKey];
  }

  const getSelected = () => getGroupedBlueprints(type, effectiveKey, isRecruit, targetObj).all.find(b => b.id === _bpSelectedId[selKey]);

  const applyBtn = document.createElement('button');
  applyBtn.className = 'small-btn';
  applyBtn.textContent = L('bp.btn_apply');
  applyBtn.disabled = grouped.all.length === 0;
  applyBtn.onclick = () => {
    const bp = getSelected();
    if (!bp) return;
    if (type === 'man') {
      applyManBlueprint(targetObj, bp, { isRecruit, applyName: _bpApplyName, applyStats: true });
    } else {
      applyHeroBlueprint(targetObj, bp);
    }
    if (typeof onRefresh === 'function') onRefresh(true);
  };

  const delBtn = document.createElement('button');
  delBtn.className = 'danger-btn';
  delBtn.style.padding = '5px 10px';
  delBtn.textContent = L('bp.btn_del');

  const syncDelBtnState = () => {
    const cur = getSelected();
    const isRO = !cur || !!cur.readOnly;
    delBtn.disabled = isRO;
    delBtn.title = (cur && cur.readOnly) ? L('bp.readonly_del_tip') : '';
    delBtn.style.opacity = isRO ? '0.45' : '1';
  };
  syncDelBtnState();

  const updatePreview = () => {
    const activeBp = pendingRerollBp || getSelected();
    const isReroll = Boolean(pendingRerollBp);
    renderBlueprintDiffPreview(previewBox, {
      type,
      targetObj,
      bp: activeBp,
      isRecruit,
      applyName: isReroll ? _bpRerollName : _bpApplyName,
      applyStats: isReroll ? _bpRerollStats : true
    });
  };
  updatePreview();

  sel.onchange = (e) => {
    _bpSelectedId[selKey] = e.target.value;
    syncDelBtnState();
    if (pendingRerollBp && typeof onSetPendingReroll === 'function') {
      onSetPendingReroll(null);
    } else {
      updatePreview();
    }
  };

  delBtn.onclick = () => {
    const bp = getSelected();
    if (!bp || bp.readOnly) return;
    if (!confirm(L('bp.del_confirm', { name: bp.name }))) return;
    const next = loadBlueprints(type).filter(b => b.id !== bp.id);
    saveBlueprints(type, next);
    _bpSelectedId[selKey] = getGroupedBlueprints(type, effectiveKey, isRecruit, targetObj).all[0]?.id || '';
    if (typeof onRefresh === 'function') onRefresh(false);
  };

  row.appendChild(sel);
  row.appendChild(applyBtn);

  if (type === 'man') {
    const chkLbl = document.createElement('label');
    chkLbl.style.cssText = 'display:inline-flex; align-items:center; gap:4px; font-size:0.82em; color:#cdd6f4; cursor:pointer; user-select:none;';
    const chk = document.createElement('input');
    chk.type = 'checkbox';
    chk.checked = _bpApplyName;
    chk.onchange = (e) => { _bpApplyName = e.target.checked; updatePreview(); };
    chkLbl.appendChild(chk);
    chkLbl.appendChild(document.createTextNode(L('bp.apply_name')));
    row.appendChild(chkLbl);
  }

  row.appendChild(delBtn);

  const sep2 = document.createElement('span');
  sep2.style.color = '#585b70';
  sep2.textContent = '|';

  const expBtn = document.createElement('button');
  expBtn.className = 'small-btn secondary';
  expBtn.textContent = L('bp.btn_export_all');
  expBtn.title = L('bp.btn_export_all_tip');
  expBtn.onclick = () => exportAllBlueprintsJSON();

  const impBtn = document.createElement('button');
  impBtn.className = 'small-btn secondary';
  impBtn.textContent = L('bp.btn_import_all');
  impBtn.title = L('bp.btn_import_all_tip');
  impBtn.onclick = () => triggerImportBlueprintsJSON(() => {
    if (typeof onRefresh === 'function') onRefresh(false);
  });

  row.appendChild(sep2);
  row.appendChild(expBtn);
  row.appendChild(impBtn);

  wrap.appendChild(row);

  // 房客專屬：🎲 依原型隨機重骰列（複用下方 2 欄差異預覽，確認無誤再套用）
  if (type === 'man' && typeof generateRecruitProfile === 'function' && typeof onSetPendingReroll === 'function') {
    const rerollBar = document.createElement('div');
    rerollBar.style.cssText = 'display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin-top:10px; padding-top:10px; border-top:1px dashed #313244;';

    const titleSpan = document.createElement('span');
    titleSpan.style.cssText = 'font-size:0.84em; font-weight:bold; color:#cba6f7;';
    titleSpan.textContent = _bpText('bp.reroll.title', '🎲 依原型重骰：');
    rerollBar.appendChild(titleSpan);

    const archSel = document.createElement('select');
    archSel.style.cssText = 'width:auto; min-width:170px; padding:5px 8px;';
    const availArch = (typeof getAvailableRecruitArchetypeKeys === 'function')
      ? getAvailableRecruitArchetypeKeys()
      : Object.keys(RECRUIT_ARCHETYPES || {});
    const validReroll = new Set(['random_archetype', 'chaos', ...availArch]);
    if (!validReroll.has(_bpRerollMode)) _bpRerollMode = 'random_archetype';

    [
      ['random_archetype', L('tab2.recruits.mode_random_arch')],
      ['chaos', L('tab2.recruits.mode_chaos')],
      ...availArch.map(k => [k, L(`tab2.recruits.arch.${k}`)])
    ].forEach(([val, lbl]) => {
      const o = document.createElement('option');
      o.value = val;
      o.textContent = lbl;
      archSel.appendChild(o);
    });
    archSel.value = _bpRerollMode;
    archSel.onchange = (e) => { _bpRerollMode = e.target.value; };
    rerollBar.appendChild(archSel);

    const rollBtn = document.createElement('button');
    rollBtn.type = 'button';
    rollBtn.className = 'small-btn purple-btn';
    rollBtn.textContent = _bpText('bp.reroll.btn_roll', '🎲 預覽重骰');
    rollBtn.onclick = () => {
      const nextPreview = buildRerollManBlueprint(_bpRerollMode, targetObj, isRecruit);
      if (nextPreview) onSetPendingReroll(nextPreview);
    };
    rerollBar.appendChild(rollBtn);

    if (!isRecruit) {
      const stLbl = document.createElement('label');
      stLbl.style.cssText = 'display:inline-flex; align-items:center; gap:4px; font-size:0.82em; color:#cdd6f4; cursor:pointer; user-select:none;';
      const stChk = document.createElement('input');
      stChk.type = 'checkbox';
      stChk.checked = _bpRerollStats;
      stChk.onchange = (e) => { _bpRerollStats = e.target.checked; updatePreview(); };
      stLbl.append(stChk, document.createTextNode(_bpText('bp.reroll.chk_stats', '連同四維數值')));
      rerollBar.appendChild(stLbl);
    }

    const nmLbl = document.createElement('label');
    nmLbl.style.cssText = 'display:inline-flex; align-items:center; gap:4px; font-size:0.82em; color:#cdd6f4; cursor:pointer; user-select:none;';
    const nmChk = document.createElement('input');
    nmChk.type = 'checkbox';
    nmChk.checked = _bpRerollName;
    nmChk.onchange = (e) => { _bpRerollName = e.target.checked; updatePreview(); };
    nmLbl.append(nmChk, document.createTextNode(L('bp.apply_name')));
    rerollBar.appendChild(nmLbl);

    if (pendingRerollBp) {
      const applyRollBtn = document.createElement('button');
      applyRollBtn.type = 'button';
      applyRollBtn.className = 'small-btn green-btn';
      applyRollBtn.textContent = _bpText('bp.reroll.btn_apply', '✓ 套用重骰結果');
      applyRollBtn.onclick = () => {
        applyManBlueprint(targetObj, pendingRerollBp, {
          isRecruit,
          applyName: _bpRerollName,
          applyStats: _bpRerollStats
        });
        if (isRecruit && typeof RECRUIT_ARCHETYPE_META !== 'undefined' && pendingRerollBp.rolledArch) {
          RECRUIT_ARCHETYPE_META.set(targetObj, pendingRerollBp.rolledArch);
        }
        if (typeof renderSubNav === 'function' && _bpRerollName) renderSubNav();
        if (typeof onRefresh === 'function') onRefresh(true);
      };

      const cancelRollBtn = document.createElement('button');
      cancelRollBtn.type = 'button';
      cancelRollBtn.className = 'small-btn secondary';
      cancelRollBtn.textContent = _bpText('bp.reroll.btn_cancel', '↺ 切回範本預覽');
      cancelRollBtn.onclick = () => onSetPendingReroll(null);

      rerollBar.append(applyRollBtn, cancelRollBtn);
    }

    wrap.appendChild(rerollBar);
  }

  wrap.appendChild(previewBox);
  return wrap;
}

// ==========================================
// 5. 範本／重骰內容預覽與「當前 vs. 目標」差異比較元件
// ==========================================
function renderBlueprintDiffPreview(container, { type, targetObj, bp, isRecruit = false, applyName = false, applyStats = true }) {
  container.innerHTML = '';
  if (!bp || !bp.data || !targetObj) {
    container.innerHTML = `<div style="font-size:0.84em; color:#6c7086; padding:6px 0;">${L('bp.preview.empty')}</div>`;
    return;
  }

  const d = bp.data;
  const pillLbl = (group, val) => {
    if (val === undefined || val === null || val === '') return L('common.none');
    const key = `const.pill.${group}.${val}`;
    const text = L(key);
    return (text && text !== key) ? text : String(val);
  };

  const rows = [];
  let diffCount = 0;

  const pushRow = (label, curRaw, bpRaw, formatter = (v) => String(v ?? '')) => {
    const isDiff = String(curRaw ?? '') !== String(bpRaw ?? '');
    if (isDiff) diffCount++;
    rows.push({ label, curText: formatter(curRaw), bpText: formatter(bpRaw), isDiff });
  };

  let curTalents = new Set();
  let bpTalents = new Set(Array.isArray(d.talents) ? d.talents : []);
  let talentPrefix = '';

  if (type === 'man') {
    const nextPat = normalizeManBpPattern(d.pattern);
    const nextAxes = resolveManAxesV14(d.axes, targetObj.axes, d.talents);
    bpTalents = new Set(filterManBpTalents(d.talents));

    talentPrefix = 'const.talent.men.';
    if (applyName && bp.charName) {
      pushRow(L('stat.name'), targetObj.name || '', bp.charName);
    }
    pushRow(L('tab2.man.pattern'), targetObj.pattern, nextPat, v => pillLbl('pattern', v));
    pushRow(L('tab2.man.power'), targetObj.power, d.power, v => pillLbl('power', v));
    pushRow(L('tab2.man.size'), targetObj.size, d.size, v => pillLbl('size', v));
    pushRow(L('tab2.man.cum_speed'), targetObj.cum_speed, d.cum_speed, v => pillLbl('cum_speed', v));
    if (!isRecruit && applyStats) {
      pushRow(L('stat.charm'), targetObj.charm ?? 0, d.charm ?? 0);
      pushRow(L('stat.skill'), targetObj.skill ?? 0, d.skill ?? 0);
      pushRow(L('stat.vitality'), targetObj.vitality ?? 0, d.vitality ?? 0);
      pushRow(L('stat.stealth'), targetObj.stealth ?? 0, d.stealth ?? 0);
      pushRow(L('tab2.man.initiative'), targetObj.initiative ?? 0, d.initiative ?? 0);
    }
    pushRow(L('tab2.man.taste_trait'), targetObj.axes?.taste_trait, nextAxes.taste_trait, v => pillLbl('m_taste_trait', v));
    pushRow(L('tab2.man.taste_scene'), targetObj.axes?.taste_scene, nextAxes.taste_scene, v => pillLbl('m_taste_scene', v));
    pushRow(L('tab2.man.approach'), targetObj.axes?.approach, nextAxes.approach, v => pillLbl('m_approach', v));
    pushRow(L('tab2.man.keep'), targetObj.axes?.keep, nextAxes.keep, v => pillLbl('m_keep', v));
    pushRow(L('tab2.man.stance'), targetObj.axes?.stance, nextAxes.stance, v => pillLbl('m_stance', v));
    pushRow(L('tab2.man.roughness'), targetObj.axes?.roughness, nextAxes.roughness, v => pillLbl('roughness', v));

    if (isRecruit) {
      VERIFIED_MEN_TALENTS.forEach(t => { if (targetObj[t.id]) curTalents.add(t.id); });
    } else if (Array.isArray(targetObj.talents)) {
      targetObj.talents.forEach(t => { if (t?.id) curTalents.add(t.id); });
    }
  } else {
    talentPrefix = 'const.talent.hero.';
    pushRow(L('tab2.trait.fertility'), targetObj.self?.fertility, d.fertility, v => pillLbl('fertility', v));
    const traitList = [
      ['sociability', 'h_sociability'], ['chastity', 'h_chastity'], ['fickleness', 'h_fickleness'],
      ['jealousy', 'h_jealousy'], ['initiative', 'h_initiative'], ['sensitivity', 'h_sensitivity'],
      ['loneliness', 'h_loneliness'], ['libido', 'h_libido'], ['shyness', 'h_shyness']
    ];
    traitList.forEach(([prop, pillGroup]) => {
      pushRow(L(`tab2.trait.${prop}`), targetObj.traits?.[prop], d.traits?.[prop], v => pillLbl(pillGroup, v));
    });

    const innateIds = new Set(INNATE_HEROINE_TALENTS.map(t => t.id));
    if (Array.isArray(targetObj.talents)) {
      targetObj.talents.forEach(t => { if (t?.id && innateIds.has(t.id)) curTalents.add(t.id); });
    }
  }

  // 計算素質增減
  const added = [...bpTalents].filter(id => !curTalents.has(id));
  const removed = [...curTalents].filter(id => !bpTalents.has(id));
  const kept = [...bpTalents].filter(id => curTalents.has(id));
  if (added.length > 0 || removed.length > 0) diffCount += (added.length + removed.length);

  // 標題列與差異統計
  const header = document.createElement('div');
  header.style.cssText = 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:8px;';
  const titleColor = bp.isRerollPreview ? '#cba6f7' : '#89b4fa';
  const titleText = bp.isRerollPreview ? bp.name : L('bp.preview.title');
  const badgeHtml = diffCount === 0
    ? `<span style="font-size:0.8em; padding:2px 8px; border-radius:999px; background:rgba(166,227,161,0.15); color:#a6e3a1; border:1px solid #a6e3a1;">${L('bp.preview.same')}</span>`
    : `<span style="font-size:0.8em; padding:2px 8px; border-radius:999px; background:rgba(249,226,175,0.15); color:#f9e2af; border:1px solid #f9e2af;">${L('bp.preview.diff_count', { n: diffCount })}</span>`;
  header.innerHTML = `<strong style="font-size:0.88em; color:${titleColor};">${titleText}</strong>${badgeHtml}`;
  container.appendChild(header);

  // 固定 2 欄緊湊差異網格（項目名靠左，當前 ➔ 範本靠右緊鄰）
  const grid = document.createElement('div');
  grid.className = 'bp-diff-grid';

  rows.forEach(r => {
    const item = document.createElement('div');
    item.className = `bp-diff-item ${r.isDiff ? 'is-diff' : ''}`;
    const valHtml = r.isDiff
      ? `<span><span class="bp-cur">${r.curText}</span> <span class="bp-next">➔ ${r.bpText}</span></span>`
      : `<span class="bp-same">${r.curText}</span>`;
    item.innerHTML = `<span class="bp-lbl">${r.label}</span>${valHtml}`;
    grid.appendChild(item);
  });
  container.appendChild(grid);

  // 素質增減區塊
  const tWrap = document.createElement('div');
  tWrap.style.cssText = 'margin-top:10px; padding-top:8px; border-top:1px dashed #313244; display:flex; flex-wrap:wrap; align-items:center; gap:6px; font-size:0.82em;';
  const tTitle = document.createElement('span');
  tTitle.style.color = '#a6adc8';
  tTitle.textContent = `${L('bp.preview.talents')}：`;
  tWrap.appendChild(tTitle);

  const tName = (id) => {
    const k = talentPrefix + id;
    const lbl = L(k);
    return (lbl && lbl !== k) ? lbl : id;
  };
  const makeChip = (text, cls) => {
    const s = document.createElement('span');
    s.className = `bp-chip ${cls}`;
    s.textContent = text;
    return s;
  };

  if (added.length === 0 && removed.length === 0 && kept.length === 0) {
    tWrap.appendChild(makeChip(L('bp.preview.no_talents'), 'empty'));
  } else {
    added.forEach(id => tWrap.appendChild(makeChip(`+ ${tName(id)}`, 'add')));
    removed.forEach(id => tWrap.appendChild(makeChip(`- ${tName(id)}`, 'rem')));
    kept.forEach(id => tWrap.appendChild(makeChip(tName(id), 'keep')));
  }
  container.appendChild(tWrap);
}
