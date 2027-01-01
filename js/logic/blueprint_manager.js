// === 角色純淨範本管理器：純資料層（ver 1.00 / 1.01 · 12 女角開局範本 ＋ 官方 3 套性格預設 ＋ 主角／房客 8 素質對齊 ＋ 零 DOM） ===

const BP_MAN_STORAGE_KEY = 'sgl_editor_blueprints_man';
const BP_HERO_STORAGE_KEY = 'sgl_editor_blueprints_hero';
const BP_PC_STORAGE_KEY = 'sgl_editor_blueprints_pc';
const BP_ROSTER_STORAGE_KEY = 'sgl_editor_recruit_rosters';
const PC_EFFECTIVE_TALENT_IDS = ['leads', 'wants_led', 'ntr_hobby', 'grow_charm', 'grow_stealth', 'grow_vitality', 'grow_skill', 'potent'];
const PC_NPC_ONLY_TALENT_IDS = ['night_raid', 'ply_drink', 'blackmail'];
const PC_VALID_BUILDS = ['small', 'medium', 'large', 'femboy'];
const LEGACY_STARTER_IDS = new Set(['starter_tech_master', 'starter_stamina_tank', 'starter_stealth_pro']);
const _bpSessionOrigByObj = new WeakMap(); // 本次新增房客／候選人的初始快照（防無存檔原值導致預覽空白或無法還原）

function captureSessionManOrigin(obj, isRecruit = false) {
  if (!obj || typeof obj !== 'object') return null;
  if (!_bpSessionOrigByObj.has(obj)) {
    _bpSessionOrigByObj.set(obj, extractManBlueprint(obj, isRecruit));
  }
  return _bpSessionOrigByObj.get(obj);
}

// B4-BUG-05：女角範本以 (scope || 'all')::name 作為唯一鍵，房客與組合以 name 為唯一鍵
function getBlueprintUniqueKey(type, bp) {
  const name = String(bp?.name || '').trim();
  if (type === 'hero') return `${bp?.scope || 'all'}::${name}`;
  return name;
}

// B4-BUG-01：彙整避撞名清單（房客、主角與候選人一律同步納入職業介紹所現存名單，雙向防撞名）
function collectBlueprintAvoidNames(targetObj = null, isRecruit = false, extraAvoidNames = []) {
  const names = [];
  if (targetObj?.name) names.push(String(targetObj.name));
  if (Array.isArray(extraAvoidNames)) {
    extraAvoidNames.forEach(item => {
      const n = (typeof item === 'string') ? item : item?.name;
      if (n) names.push(String(n));
    });
  }
  if (Array.isArray(saveData?.flags?.recruits?.men)) {
    saveData.flags.recruits.men.forEach(r => {
      if (r?.name) names.push(String(r.name));
    });
  }
  return names;
}

// B4-BUG-04：安全解析女角帶參素質對象（防止 serves 指向本人）
function resolveSafeHeroTalentArg(talentId, rawArg, heroKey = '', prevArg = '') {
  const cleanRaw = rawArg !== undefined && rawArg !== null ? String(rawArg).trim() : '';
  const cleanPrev = prevArg !== undefined && prevArg !== null ? String(prevArg).trim() : '';
  if (talentId === 'serves') {
    if (cleanRaw && (!heroKey || cleanRaw !== heroKey)) return cleanRaw;
    if (cleanPrev && (!heroKey || cleanPrev !== heroKey)) return cleanPrev;
    return (typeof getDefaultTalentArg === 'function') ? getDefaultTalentArg('serves', heroKey) : '';
  }
  if (cleanRaw) return cleanRaw;
  if (cleanPrev) return cleanPrev;
  return (typeof getDefaultTalentArg === 'function') ? getDefaultTalentArg(talentId, heroKey) : '';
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

// 遊戲預設 12 女角原始人設（由 heroine_registry.js 單一事實來源衍生，唯讀不可刪除）
const DEFAULT_HERO_PRESETS = (typeof getHeroineDefaultPresetsMap === 'function')
  ? getHeroineDefaultPresetsMap()
  : {};

let _lastBlueprintStorageError = null;

function getLastBlueprintStorageError() {
  return _lastBlueprintStorageError;
}

function _tryBpStorageSet(key, val) {
  try {
    localStorage.setItem(key, val);
    _lastBlueprintStorageError = null;
    return true;
  } catch (err) {
    _lastBlueprintStorageError = { key, message: err?.name || err?.message || 'StorageError' };
    return false;
  }
}

function _tryBpStorageRemove(key) {
  try {
    localStorage.removeItem(key);
    return true;
  } catch (err) {
    _lastBlueprintStorageError = { key, message: err?.name || err?.message || 'StorageError' };
    return false;
  }
}

function loadBlueprints(type) {
  const key = type === 'hero' ? BP_HERO_STORAGE_KEY : (type === 'pc' ? BP_PC_STORAGE_KEY : BP_MAN_STORAGE_KEY);
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    if (type === 'man') {
      const cleaned = parsed.filter(b => b && typeof b === 'object' && !LEGACY_STARTER_IDS.has(b.id));
      if (cleaned.length !== parsed.length) {
        _tryBpStorageSet(key, JSON.stringify(cleaned));
      }
      return cleaned;
    }
    return parsed.filter(b => b && typeof b === 'object');
  } catch (_) {
    return [];
  }
}

function saveBlueprints(type, list) {
  const key = type === 'hero' ? BP_HERO_STORAGE_KEY : (type === 'pc' ? BP_PC_STORAGE_KEY : BP_MAN_STORAGE_KEY);
  const ok = _tryBpStorageSet(key, JSON.stringify(list));
  return ok
    ? { ok: true }
    : { ok: false, reason: _lastBlueprintStorageError?.message || 'StorageError' };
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

    const targetKeys = targetKey ? [targetKey] : ((typeof getAllHeroineIds === 'function') ? getAllHeroineIds(origRoot) : Object.keys(DEFAULT_HERO_PRESETS));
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

  if (type === 'pc') {
    const starters = getStarterPcBlueprints();
    const saveOrig = [];
    const origPc = origRoot?.pc || targetObj;
    if (origPc) {
      saveOrig.push({
        id: 'orig_pc_current',
        name: origPc.name || ((typeof L === 'function') ? L('common.pc_default') : '主角'),
        readOnly: true,
        ...extractPcBlueprint(origPc, origRoot)
      });
    }
    return { custom, starters, saveOrig, all: [...custom, ...starters, ...saveOrig] };
  }

  // 房客分群：自訂範本（全房客共用）＋ 僅當前房客／候選人的存檔原值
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
// 1. 抽取與套用：房客純淨範本（含舊版 v0.13 Blueprint JSON 單向升級防呆、natural_ntr 與單項略過）
// ==========================================
function resolveManAxesV14(bpAxes, targetAxes, bpTalents = null) {
  const src = bpAxes || {};
  const cur = targetAxes || {};
  const tSet = new Set(Array.isArray(bpTalents) ? bpTalents : []);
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
    axes,
    talents: filterManBpTalents(talentIds)
  };
  // 決策 6c：移除房客無效死鍵並補入 natural_ntr（候選人若無該鍵則不寫）
  if (!isRecruit) {
    data.natural_ntr = obj.natural_ntr !== undefined ? Boolean(obj.natural_ntr) : true;
  } else if (obj.natural_ntr !== undefined) {
    data.natural_ntr = Boolean(obj.natural_ntr);
  }

  return { charName: (obj.name || '').trim(), data };
}

function applyManBlueprint(target, bp, options = {}) {
  const {
    isRecruit = false,
    applyName = false,
    applyStats = true,
    applyTalents = true,
    skipFields = null,
    skipTalents = null
  } = options;
  if (!target || !bp?.data) return;
  const d = bp.data;
  const isSkipped = (fk) => Boolean(skipFields && skipFields.has(fk));

  if (applyName && bp.charName && !isSkipped('name')) {
    target.name = bp.charName;
    if (!isRecruit && 'short' in target) target.short = bp.charName;
  }

  if (!isSkipped('pattern')) target.pattern = normalizeManBpPattern(d.pattern);
  if (!isSkipped('power')) target.power = d.power || 'mid';
  if (!isSkipped('size')) target.size = d.size || 'small';
  if (!isSkipped('cum_speed')) target.cum_speed = d.cum_speed || 'normal';
  if (!isRecruit && d.natural_ntr !== undefined && !isSkipped('natural_ntr')) {
    target.natural_ntr = Boolean(d.natural_ntr);
  }
  if (!target.axes) target.axes = {};

  const resolvedAxes = resolveManAxesV14(d.axes, target.axes, d.talents);
  Object.entries(resolvedAxes).forEach(([axKey, axVal]) => {
    if (!isSkipped(`axes.${axKey}`)) target.axes[axKey] = axVal;
  });

  if (!isRecruit && applyStats) {
    if (d.charm !== undefined && !isSkipped('charm')) target.charm = Number(d.charm);
    if (d.skill !== undefined && !isSkipped('skill')) target.skill = Number(d.skill);
    if (d.vitality !== undefined && !isSkipped('vitality')) target.vitality = Number(d.vitality);
    if (d.stealth !== undefined && !isSkipped('stealth')) target.stealth = Number(d.stealth);
  }

  if (applyTalents) {
    const curTalentSet = new Set();
    const curById = new Map();
    if (isRecruit) {
      VERIFIED_MEN_TALENTS.forEach(t => { if (target[t.id]) curTalentSet.add(t.id); });
    } else if (Array.isArray(target.talents)) {
      target.talents.forEach(t => {
        if (t?.id) {
          curTalentSet.add(t.id);
          curById.set(t.id, t);
        }
      });
    }
    const desiredTalentSet = new Set(filterManBpTalents(d.talents));
    const finalTalentSet = new Set(desiredTalentSet);
    if (skipTalents && skipTalents.size > 0) {
      skipTalents.forEach(id => {
        if (curTalentSet.has(id)) finalTalentSet.add(id);
        else finalTalentSet.delete(id);
      });
    }

    if (isRecruit) {
      // B4-BUG-03：8 項常規招募素質固定寫布林；其餘 3 項（night_raid / ply_drink / blackmail）為 true 寫入、為 false 則移除，確保與預覽 100% 一致
      const recKeys = (typeof RECRUIT_TALENT_KEYS !== 'undefined') ? RECRUIT_TALENT_KEYS : VERIFIED_MEN_TALENTS.map(t => t.id);
      const recKeySet = new Set(recKeys);
      recKeys.forEach(id => { target[id] = finalTalentSet.has(id); });
      VERIFIED_MEN_TALENTS.forEach(t => {
        if (recKeySet.has(t.id)) return;
        if (finalTalentSet.has(t.id)) {
          target[t.id] = true;
        } else if (Object.prototype.hasOwnProperty.call(target, t.id)) {
          delete target[t.id];
        }
      });
      if (typeof LEGACY_REMOVED_MEN_TALENT_IDS !== 'undefined') {
        LEGACY_REMOVED_MEN_TALENT_IDS.forEach(oldId => { if (oldId in target) delete target[oldId]; });
      }
    } else {
      // B4-ENH-03：保留房客既有素質原本的 day 與 arg
      target.talents = Array.from(finalTalentSet).map(id => {
        const prev = curById.get(id);
        return {
          arg: prev?.arg ? String(prev.arg) : '',
          day: (prev && Number(prev.day) > 0) ? Number(prev.day) : 0,
          id
        };
      });
    }
  }
}

// 依原型產生一筆「重骰預覽 Blueprint」（支援保留重骰模式已鎖定欄位與必留素質）
function buildRerollManBlueprint(mode, targetObj, isRecruit = false, prevHeld = null) {
  if (typeof generateRecruitProfile !== 'function') return null;
  const avoidList = collectBlueprintAvoidNames(targetObj, isRecruit, prevHeld?.bp?.charName ? [prevHeld.bp.charName] : []);
  const nextName = (typeof pickRandomRecruitName === 'function')
    ? pickRandomRecruitName(avoidList)
    : (targetObj?.name || '');
  const rolled = generateRecruitProfile(mode, { name: nextName });
  const rolledArch = (typeof RECRUIT_ARCHETYPE_META !== 'undefined') ? RECRUIT_ARCHETYPE_META.get(rolled) : mode;
  const cachedStats = (typeof RECRUIT_ROLLED_STATS_META !== 'undefined') ? RECRUIT_ROLLED_STATS_META.get(rolled) : null;
  const stats = cachedStats || (typeof rollManFourStats === 'function' ? rollManFourStats(rolled.power, rolledArch) : { charm: 50, skill: 50, vitality: 50, stealth: 50 });

  const tKeys = (typeof RECRUIT_TALENT_KEYS !== 'undefined') ? RECRUIT_TALENT_KEYS : [];
  const talents = tKeys.filter(k => Boolean(rolled[k]));

  const archLabel = rolledArch === 'chaos'
    ? L('recruit.mode_chaos')
    : L(`recruit.arch.${rolledArch}`);

  const data = {
    schema: 'v14',
    pattern: rolled.pattern,
    power: rolled.power,
    size: rolled.size,
    cum_speed: rolled.cum_speed,
    charm: stats.charm,
    skill: stats.skill,
    vitality: stats.vitality,
    stealth: stats.stealth,
    axes: { ...rolled.axes },
    talents
  };
  if (!isRecruit) {
    data.natural_ntr = targetObj?.natural_ntr !== undefined ? Boolean(targetObj.natural_ntr) : true;
  }

  const bp = {
    id: `reroll_preview_${Date.now()}`,
    name: `${L('bp.reroll.preview_badge')} (${archLabel})`,
    charName: nextName,
    rolledArch,
    isRerollPreview: true,
    data
  };

  // 套用「重骰留牌鎖定」：將先前鎖定的欄位值與必留素質保留至新預覽
  if (prevHeld && prevHeld.bp?.data) {
    const srcBp = prevHeld.bp;
    if (prevHeld.lockedFields && prevHeld.lockedFields.size > 0) {
      prevHeld.lockedFields.forEach(fk => {
        if (fk === 'name') {
          bp.charName = srcBp.charName || targetObj?.name || '';
        } else if (fk.startsWith('axes.')) {
          const axProp = fk.slice(5);
          if (srcBp.data.axes && axProp in srcBp.data.axes) {
            bp.data.axes[axProp] = srcBp.data.axes[axProp];
          }
        } else if (fk in srcBp.data) {
          bp.data[fk] = srcBp.data[fk];
        }
      });
    }
    if (prevHeld.lockedTalents && prevHeld.lockedTalents.size > 0) {
      const mergedTalents = new Set(bp.data.talents);
      prevHeld.lockedTalents.forEach(tId => {
        if (tId) mergedTalents.add(tId);
      });
      bp.data.talents = Array.from(mergedTalents);
    }
  }

  return bp;
}

// 僅隨機換名之預覽 Blueprint（保留角色目前所有能力、六軸與素質，確認無誤再套用）
function buildNameOnlyRerollBlueprint(targetObj, isRecruit = false, extraAvoidNames = []) {
  if (!targetObj) return null;
  const avoid = collectBlueprintAvoidNames(targetObj, isRecruit, extraAvoidNames);
  const nextName = (typeof pickRandomRecruitName === 'function')
    ? pickRandomRecruitName(avoid)
    : (targetObj.name || '');
  const extracted = extractManBlueprint(targetObj, isRecruit);
  return {
    id: `reroll_name_${Date.now()}`,
    name: L('bp.reroll.name_preview_title'),
    charName: nextName,
    isRerollPreview: true,
    isNameOnlyPreview: true,
    data: extracted.data
  };
}

// 快速計算房客與指定範本之間的差異數（供判斷開啟彈窗時是否為零差異原值）
function countManBlueprintDiffs(targetObj, bp, { isRecruit = false, applyName = false, applyStats = true, applyTalents = true } = {}) {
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
  if (!isRecruit && d.natural_ntr !== undefined) {
    cmp(Boolean(targetObj.natural_ntr ?? true), Boolean(d.natural_ntr));
  }
  if (!isRecruit && applyStats) {
    cmp(targetObj.charm ?? 0, d.charm ?? 0);
    cmp(targetObj.skill ?? 0, d.skill ?? 0);
    cmp(targetObj.vitality ?? 0, d.vitality ?? 0);
    cmp(targetObj.stealth ?? 0, d.stealth ?? 0);
  }
  cmp(targetObj.axes?.taste_trait, nextAxes.taste_trait);
  cmp(targetObj.axes?.taste_scene, nextAxes.taste_scene);
  cmp(targetObj.axes?.approach, nextAxes.approach);
  cmp(targetObj.axes?.keep, nextAxes.keep);
  cmp(targetObj.axes?.stance, nextAxes.stance);
  cmp(targetObj.axes?.roughness, nextAxes.roughness);

  if (applyTalents) {
    const curTalents = new Set();
    if (isRecruit) {
      VERIFIED_MEN_TALENTS.forEach(t => { if (targetObj[t.id]) curTalents.add(t.id); });
    } else if (Array.isArray(targetObj.talents)) {
      targetObj.talents.forEach(t => { if (t?.id) curTalents.add(t.id); });
    }
    bpTalents.forEach(id => { if (!curTalents.has(id)) diffs++; });
    curTalents.forEach(id => { if (!bpTalents.has(id)) diffs++; });
  }
  return diffs;
}

// ==========================================
// 2. 抽取與套用：女角純淨範本（僅覆蓋先天個性與先天／跨池開局素質，保留後天素質與 arg 參數，支援單項略過）
// ==========================================
function isHeroBlueprintManagedTalent(tObj, innateIds, bpTalentSet = null) {
  if (!tObj || !tObj.id) return false;
  if (innateIds.has(tObj.id)) return true;
  if (typeof CROSS_POOL_INNATE_TALENT_SET !== 'undefined' && CROSS_POOL_INNATE_TALENT_SET.has(tObj.id)) {
    if ((Number(tObj.day) || 0) === 0) return true;
    if (bpTalentSet && bpTalentSet.has(tObj.id)) return true;
  }
  return false;
}

function extractHeroBlueprint(hObj) {
  const innateIds = new Set(INNATE_HEROINE_TALENTS.map(t => t.id));
  const talents = [];
  const talentArgs = {};
  (Array.isArray(hObj?.talents) ? hObj.talents : []).forEach(t => {
    if (!isHeroBlueprintManagedTalent(t, innateIds)) return;
    if (!talents.includes(t.id)) talents.push(t.id);
    if (t.arg) talentArgs[t.id] = String(t.arg);
  });

  const data = {
    fertility: hObj.self?.fertility || 'normal',
    traits: JSON.parse(JSON.stringify(hObj.traits || {})),
    talents
  };
  if (Object.keys(talentArgs).length > 0) data.talentArgs = talentArgs;
  return { data };
}

function applyHeroBlueprint(hObj, bp, options = {}) {
  if (!hObj || !bp?.data) return;
  const { skipFields = null, skipTalents = null, heroKey = '' } = options;
  const isSkipped = (fk) => Boolean(skipFields && skipFields.has(fk));
  const d = bp.data;
  if (!hObj.self) hObj.self = {};
  if (!hObj.traits) hObj.traits = {};

  if (!isSkipped('fertility')) hObj.self.fertility = d.fertility || 'normal';
  Object.entries(d.traits || {}).forEach(([tKey, tVal]) => {
    if (!isSkipped(`traits.${tKey}`)) hObj.traits[tKey] = tVal;
  });

  const innateIds = new Set(INNATE_HEROINE_TALENTS.map(t => t.id));
  const bpTalentSet = new Set(Array.isArray(d.talents) ? d.talents : []);
  const curList = Array.isArray(hObj.talents) ? hObj.talents : [];
  const curById = new Map(curList.filter(t => t?.id).map(t => [t.id, t]));

  const curManagedSet = new Set(
    curList.filter(t => isHeroBlueprintManagedTalent(t, innateIds, bpTalentSet)).map(t => t.id)
  );
  const keptAcquired = curList.filter(t => !isHeroBlueprintManagedTalent(t, innateIds, bpTalentSet));

  const finalInnateSet = new Set(bpTalentSet);
  if (skipTalents && skipTalents.size > 0) {
    skipTalents.forEach(id => {
      if (curManagedSet.has(id)) finalInnateSet.add(id);
      else finalInnateSet.delete(id);
    });
  }

  const keptAcqIds = new Set(keptAcquired.map(t => t?.id));
  const nextInnate = Array.from(finalInnateSet)
    .filter(id => id && !keptAcqIds.has(id))
    .map(id => {
      const prevObj = curById.get(id);
      const isSkippedT = Boolean(skipTalents && skipTalents.has(id));
      const prevArg = prevObj?.arg ? String(prevObj.arg) : '';
      const bpArg = d.talentArgs?.[id];
      const nextArg = isSkippedT
        ? resolveSafeHeroTalentArg(id, prevArg, heroKey, prevArg)
        : resolveSafeHeroTalentArg(id, bpArg, heroKey, prevArg);
      const preservedDay = (prevObj && Number(prevObj.day) > 0) ? Number(prevObj.day) : 0;
      return { arg: nextArg, day: preservedDay, id };
    });
  hObj.talents = [...nextInnate, ...keptAcquired];
}

// 套用遊戲官方 3 套女主角「性格類型」局部預設（僅覆寫官方對應個性欄位，保留其餘個性）
function applyHeroineOfficialPreset(hObj, presetId) {
  if (!hObj || typeof hObj !== 'object' || typeof HEROINE_OFFICIAL_PERSONALITY_PRESETS === 'undefined') return false;
  const preset = HEROINE_OFFICIAL_PERSONALITY_PRESETS.find(p => p.id === presetId);
  if (!preset || !preset.traits) return false;
  if (!hObj.traits || typeof hObj.traits !== 'object') hObj.traits = {};
  Object.entries(preset.traits).forEach(([k, v]) => {
    hObj.traits[k] = v;
  });
  return true;
}

// 偵測女主角目前個性是否完全符合任一套官方性格類型預設
function detectHeroineOfficialPresetId(hObj) {
  if (!hObj?.traits || typeof HEROINE_OFFICIAL_PERSONALITY_PRESETS === 'undefined') return '';
  for (let i = 0; i < HEROINE_OFFICIAL_PERSONALITY_PRESETS.length; i++) {
    const p = HEROINE_OFFICIAL_PERSONALITY_PRESETS[i];
    const ok = Object.entries(p.traits || {}).every(([k, v]) => hObj.traits[k] === v);
    if (ok) return p.id;
  }
  return '';
}

// ==========================================
// 2.5. 主角純淨範本與重骰引擎（v4.11.9：支援分區套用、單項保留／留牌鎖定與零靜默汙染）
// ==========================================
function _bpPcL(key, fallback) {
  if (typeof L !== 'function') return fallback;
  const v = L(key);
  return (v && v !== key) ? v : fallback;
}

function getStarterPcBlueprints() {
  return [
    {
      id: 'starter_pc_balanced',
      name: _bpPcL('bp.starter.pc_balanced', '🌱 均衡標準開局'),
      readOnly: true,
      data: {
        build: 'medium',
        size: 'small',
        cum_speed: 'normal',
        charm: 30,
        skill: 30,
        stealth: 30,
        stamina: 250,
        stamina_max: 250,
        ap: 5,
        money: 5000,
        condoms: 5,
        trust: 30,
        talents: ['grow_vitality']
      }
    },
    {
      id: 'starter_pc_growth',
      name: _bpPcL('bp.starter.pc_growth', '📈 四維高速成長型'),
      readOnly: true,
      data: {
        build: 'medium',
        size: 'large',
        cum_speed: 'normal',
        charm: 50,
        skill: 50,
        stealth: 50,
        stamina: 400,
        stamina_max: 400,
        ap: 6,
        money: 10000,
        condoms: 10,
        trust: 50,
        talents: ['grow_vitality', 'grow_charm', 'grow_stealth', 'grow_skill']
      }
    },
    {
      id: 'starter_pc_potent',
      name: _bpPcL('bp.starter.pc_potent', '🔥 精力強勢主導型'),
      readOnly: true,
      data: {
        build: 'large',
        size: 'huge',
        cum_speed: 'late',
        charm: 75,
        skill: 80,
        stealth: 60,
        stamina: 600,
        stamina_max: 600,
        ap: 6,
        money: 30000,
        condoms: 15,
        trust: 75,
        talents: ['potent', 'leads', 'grow_vitality', 'grow_skill']
      }
    }
  ];
}

function extractPcBlueprint(pcObj, rootObj = null) {
  const r = rootObj || (typeof saveData !== 'undefined' ? saveData : null);
  const p = pcObj || r?.pc || {};
  const tIds = Array.isArray(p.talents)
    ? Array.from(new Set(p.talents.map(t => (typeof t === 'string' ? t : t?.id)).filter(Boolean)))
    : [];
  return {
    charName: p.name || '',
    data: {
      build: typeof p.build === 'string' ? p.build : 'medium',
      size: typeof p.size === 'string' && p.size ? p.size : 'small',
      cum_speed: typeof p.cum_speed === 'string' && p.cum_speed ? p.cum_speed : 'normal',
      charm: Number(p.charm ?? 0),
      skill: Number(p.skill ?? 0),
      stealth: Number(p.stealth ?? 0),
      stamina: Number(p.stamina ?? 100),
      stamina_max: Number(p.stamina_max ?? 100),
      ap: Number(r?.ap ?? 5),
      money: Number(p.money ?? 0),
      condoms: Number(p.condoms ?? 0),
      trust: Number(p.reputation?.trust ?? 0),
      talents: tIds
    }
  };
}

function applyPcBlueprint(pcObj, bp, {
  rootObj = null,
  applyName = false,
  applyResources = false,
  applyStats = true,
  applyTalents = true,
  skipFields = null,
  skipTalents = null
} = {}) {
  if (!pcObj || !bp?.data) return;
  const r = rootObj || (typeof saveData !== 'undefined' ? saveData : null);
  const d = bp.data;
  const skipF = skipFields instanceof Set ? skipFields : null;
  const skipT = skipTalents instanceof Set ? skipTalents : null;
  const isFSkipped = (k) => Boolean(skipF && skipF.has(k));

  if (applyName && bp.charName && !isFSkipped('name')) {
    pcObj.name = bp.charName;
  }
  if (d.build !== undefined && !isFSkipped('build')) {
    pcObj.build = String(d.build);
  }
  if (d.size !== undefined && !isFSkipped('size')) {
    pcObj.size = d.size;
  }
  if (d.cum_speed !== undefined && !isFSkipped('cum_speed')) {
    pcObj.cum_speed = d.cum_speed;
  }

  if (applyStats) {
    if (d.charm !== undefined && !isFSkipped('charm')) pcObj.charm = Number(d.charm);
    if (d.skill !== undefined && !isFSkipped('skill')) pcObj.skill = Number(d.skill);
    if (d.stealth !== undefined && !isFSkipped('stealth')) pcObj.stealth = Number(d.stealth);
    if (d.stamina_max !== undefined && !isFSkipped('stamina_max')) pcObj.stamina_max = Number(d.stamina_max);
    if (d.stamina !== undefined && !isFSkipped('stamina')) {
      const cap = Number(pcObj.stamina_max ?? d.stamina_max ?? d.stamina);
      pcObj.stamina = Math.min(Number(d.stamina), Math.max(cap, 0));
    }
  }

  if (applyResources) {
    if (r && d.ap !== undefined && !isFSkipped('ap')) r.ap = Number(d.ap);
    if (d.money !== undefined && !isFSkipped('money')) pcObj.money = Number(d.money);
    if (d.condoms !== undefined && !isFSkipped('condoms')) pcObj.condoms = Number(d.condoms);
    if (d.trust !== undefined && !isFSkipped('trust')) {
      if (!pcObj.reputation || typeof pcObj.reputation !== 'object') pcObj.reputation = {};
      pcObj.reputation.trust = Number(d.trust);
    }
  }

  if (applyTalents && Array.isArray(d.talents)) {
    const bpIds = filterManBpTalents(d.talents);
    const bpSet = new Set(bpIds);
    const existingList = Array.isArray(pcObj.talents) ? pcObj.talents : [];
    const existingById = new Map();
    existingList.forEach(t => {
      const id = (typeof t === 'string') ? t : t?.id;
      if (id) existingById.set(id, (typeof t === 'object' && t) ? { ...t } : { id, day: 0 });
    });

    const allKnownIds = new Set([...existingById.keys(), ...bpIds]);
    const nextList = [];
    allKnownIds.forEach(id => {
      const curHas = existingById.has(id);
      const bpHas = bpSet.has(id);
      const shouldHave = (skipT && skipT.has(id)) ? curHas : bpHas;
      if (shouldHave) {
        nextList.push(curHas ? existingById.get(id) : { id, day: 0 });
      }
    });
    pcObj.talents = nextList;
  }
}

function buildPcNameOnlyRerollBlueprint(pcObj, rootObj = null, extraAvoidNames = []) {
  const r = rootObj || (typeof saveData !== 'undefined' ? saveData : null);
  const p = pcObj || r?.pc;
  if (!p) return null;
  const avoid = collectBlueprintAvoidNames(p, false, extraAvoidNames);
  const nextName = (typeof pickRandomRecruitName === 'function')
    ? pickRandomRecruitName(avoid)
    : (p.name || '');
  const extracted = extractPcBlueprint(p, r);
  return {
    id: `reroll_pc_name_${Date.now()}`,
    name: _bpPcL('bp.reroll.name_preview_title', '🎲 隨機換名預覽'),
    charName: nextName,
    isRerollPreview: true,
    isNameOnlyPreview: true,
    readOnly: true,
    data: extracted.data
  };
}

function buildRerollPcBlueprint(mode = 'balanced', pcObj = null, rootObj = null, prevHeld = null) {
  const r = rootObj || (typeof saveData !== 'undefined' ? saveData : null);
  const p = pcObj || r?.pc || {};
  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const pickWeightedLocal = (entries) => {
    const total = entries.reduce((acc, x) => acc + x[1], 0);
    let roll = Math.random() * total;
    for (let i = 0; i < entries.length; i++) {
      roll -= entries[i][1];
      if (roll <= 0) return entries[i][0];
    }
    return entries[entries.length - 1][0];
  };

  let statRange = [20, 65];
  let stamRange = [180, 420];
  let growCountRange = [1, 2];
  let potentProb = 0.25;
  let leadProb = 0.45;
  let sizeWeights = [['tiny', 8], ['small', 32], ['large', 42], ['huge', 18]];
  let speedWeights = [['early', 20], ['normal', 50], ['late', 30]];

  if (mode === 'growth') {
    statRange = [35, 75];
    stamRange = [260, 520];
    growCountRange = [2, 4];
    potentProb = 0.35;
  } else if (mode === 'potent') {
    statRange = [55, 95];
    stamRange = [400, 750];
    growCountRange = [1, 3];
    potentProb = 0.90;
    leadProb = 0.70;
    sizeWeights = [['tiny', 0], ['small', 10], ['large', 45], ['huge', 45]];
    speedWeights = [['early', 10], ['normal', 35], ['late', 55]];
  } else if (mode === 'all') {
    statRange = [10, 100];
    stamRange = [120, 800];
    growCountRange = [0, 4];
    potentProb = 0.40;
    sizeWeights = [['tiny', 25], ['small', 25], ['large', 25], ['huge', 25]];
    speedWeights = [['early', 33], ['normal', 34], ['late', 33]];
  }

  const build = pickWeightedLocal([['small', 20], ['medium', 46], ['large', 24], ['femboy', 10]]);
  const size = pickWeightedLocal(sizeWeights);
  const cum_speed = pickWeightedLocal(speedWeights);
  const charm = randInt(statRange[0], statRange[1]);
  const skill = randInt(statRange[0], statRange[1]);
  const stealth = randInt(statRange[0], statRange[1]);
  const stamina_max = Math.round(randInt(stamRange[0], stamRange[1]) / 10) * 10;

  // 從官方 8 項主角素質抽樣（不隨機塞入舊版 3 項）
  const growPool = ['grow_vitality', 'grow_charm', 'grow_stealth', 'grow_skill'];
  for (let i = growPool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [growPool[i], growPool[j]] = [growPool[j], growPool[i]];
  }
  const growN = randInt(growCountRange[0], growCountRange[1]);
  const rolledTalents = growPool.slice(0, growN);
  if (Math.random() < potentProb) rolledTalents.push('potent');
  if (Math.random() < leadProb) {
    rolledTalents.push(Math.random() < 0.6 ? 'leads' : 'wants_led');
  }
  if (Math.random() < (mode === 'all' ? 0.25 : 0.12)) {
    rolledTalents.push('ntr_hobby');
  }

  const avoidNames = collectBlueprintAvoidNames(p, false);
  const randName = (typeof pickRandomRecruitName === 'function')
    ? pickRandomRecruitName(avoidNames)
    : (p.name || '');

  const data = {
    build,
    size,
    cum_speed,
    charm,
    skill,
    stealth,
    stamina: stamina_max,
    stamina_max,
    ap: Number(r?.ap ?? 5),
    money: Number(p.money ?? 0),
    condoms: Number(p.condoms ?? 0),
    trust: Number(p.reputation?.trust ?? 0),
    talents: rolledTalents
  };

  let finalCharName = randName || p.name || '';
  if (prevHeld && prevHeld.prevBp && prevHeld.prevBp.data) {
    const lf = prevHeld.lockedFields instanceof Set ? prevHeld.lockedFields : new Set();
    const lt = prevHeld.lockedTalents instanceof Set ? prevHeld.lockedTalents : new Set();
    const prevD = prevHeld.prevBp.data;

    if (lf.has('name') && prevHeld.prevBp.charName) finalCharName = prevHeld.prevBp.charName;
    ['build', 'size', 'cum_speed', 'charm', 'skill', 'stealth', 'stamina', 'stamina_max', 'ap', 'money', 'condoms', 'trust'].forEach(fk => {
      if (lf.has(fk) && prevD[fk] !== undefined) data[fk] = prevD[fk];
    });
    if (lt.size > 0) {
      const prevTSet = new Set(Array.isArray(prevD.talents) ? prevD.talents : []);
      const curTSet = new Set(data.talents);
      lt.forEach(tid => {
        if (prevTSet.has(tid)) curTSet.add(tid);
        else curTSet.delete(tid);
      });
      data.talents = Array.from(curTSet);
    }
  }

  return {
    id: `reroll_pc_${Date.now()}`,
    name: _bpPcL('bp.pc_reroll_label', '🎲 隨機重骰預覽'),
    charName: finalCharName,
    isRerollPreview: true,
    rerollMode: mode,
    readOnly: true,
    data
  };
}

function countPcBlueprintDiffs(pcObj, bp, { rootObj = null, applyName = false, applyResources = false, applyStats = true, applyTalents = true } = {}) {
  if (!pcObj || !bp?.data) return 0;
  const r = rootObj || (typeof saveData !== 'undefined' ? saveData : null);
  const d = bp.data;
  let diffs = 0;
  const cmp = (a, b) => { if (String(a ?? '') !== String(b ?? '')) diffs++; };

  if (applyName && bp.charName) cmp(pcObj.name || '', bp.charName);
  if (d.build !== undefined) cmp(pcObj.build ?? '', d.build);
  if (d.size !== undefined) cmp(pcObj.size ?? '', d.size);
  if (d.cum_speed !== undefined) cmp(pcObj.cum_speed ?? '', d.cum_speed);

  if (applyStats) {
    if (d.charm !== undefined) cmp(pcObj.charm ?? 0, d.charm);
    if (d.skill !== undefined) cmp(pcObj.skill ?? 0, d.skill);
    if (d.stealth !== undefined) cmp(pcObj.stealth ?? 0, d.stealth);
    if (d.stamina_max !== undefined) cmp(pcObj.stamina_max ?? 0, d.stamina_max);
    if (d.stamina !== undefined) cmp(pcObj.stamina ?? 0, d.stamina);
  }
  if (applyResources) {
    if (r && d.ap !== undefined) cmp(r.ap ?? 0, d.ap);
    if (d.money !== undefined) cmp(pcObj.money ?? 0, d.money);
    if (d.condoms !== undefined) cmp(pcObj.condoms ?? 0, d.condoms);
    if (d.trust !== undefined) cmp(pcObj.reputation?.trust ?? 0, d.trust);
  }
  if (applyTalents && Array.isArray(d.talents)) {
    const bpSet = new Set(filterManBpTalents(d.talents));
    const curSet = new Set((Array.isArray(pcObj.talents) ? pcObj.talents : []).map(t => (typeof t === 'string' ? t : t?.id)).filter(Boolean));
    bpSet.forEach(id => { if (!curSet.has(id)) diffs++; });
    curSet.forEach(id => { if (!bpSet.has(id)) diffs++; });
  }
  return diffs;
}

// ==========================================
// 3. 整包 JSON 備份建構與驗證合併（純資料層；檔案下載／挑選對話框位於 modal_blueprint.js）
// ==========================================
function buildAllBlueprintsExportPayload() {
  let rosters = [];
  try {
    rosters = JSON.parse(localStorage.getItem(BP_ROSTER_STORAGE_KEY) || '[]');
  } catch (_) {}

  return {
    format: 'sgl_editor_blueprints_v1',
    exported_at: new Date().toISOString(),
    manBlueprints: loadBlueprints('man'),
    heroBlueprints: loadBlueprints('hero'),
    pcBlueprints: loadBlueprints('pc'),
    recruitRosters: Array.isArray(rosters) ? rosters : []
  };
}

function importAllBlueprintsPayload(parsed) {
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed) ||
      (!Array.isArray(parsed.manBlueprints) && !Array.isArray(parsed.heroBlueprints) && !Array.isArray(parsed.pcBlueprints) && !Array.isArray(parsed.recruitRosters))) {
    return { ok: false, reason: 'invalid_format' };
  }

  const ts = Date.now();

  const normalizeEntries = (type, inList) => {
    const out = [];
    (inList || []).forEach((item, idx) => {
      if (!item || typeof item !== 'object' || Array.isArray(item)) return;
      const cleanName = String(item.name || '').trim();
      if (!cleanName) return;
      if (type === 'man' || type === 'hero' || type === 'pc') {
        if (!item.data || typeof item.data !== 'object' || Array.isArray(item.data)) return;
        if (type === 'man' && LEGACY_STARTER_IDS.has(item.id)) return;
        const nextItem = {
          ...item,
          id: (typeof item.id === 'string' && item.id.trim()) ? item.id.trim() : `bp_${type}_${ts}_${idx}`,
          name: cleanName
        };
        if (type === 'hero' && !nextItem.scope) nextItem.scope = 'all';
        out.push(nextItem);
      } else {
        if (!Array.isArray(item.men)) return;
        out.push({
          ...item,
          id: (typeof item.id === 'string' && item.id.trim()) ? item.id.trim() : `roster_${ts}_${idx}`,
          name: cleanName
        });
      }
    });
    return out;
  };

  const mergeByKey = (type, curList, inList) => {
    const map = new Map();
    (curList || []).forEach(x => {
      if (x?.name) map.set(getBlueprintUniqueKey(type, x), x);
    });
    (inList || []).forEach(item => {
      if (item?.name) map.set(getBlueprintUniqueKey(type, item), item);
    });
    return Array.from(map.values());
  };

  let manCount = 0;
  let heroCount = 0;
  let pcCount = 0;
  let rosterCount = 0;

  let storageFailed = false;
  let lastFailReason = '';
  const trackRes = (res) => {
    if (res && res.ok === false) {
      storageFailed = true;
      lastFailReason = res.reason || lastFailReason || 'StorageError';
    }
  };

  if (Array.isArray(parsed.manBlueprints)) {
    const validMen = normalizeEntries('man', parsed.manBlueprints);
    trackRes(saveBlueprints('man', mergeByKey('man', loadBlueprints('man'), validMen)));
    manCount = validMen.length;
  }
  if (Array.isArray(parsed.heroBlueprints)) {
    const validHeroes = normalizeEntries('hero', parsed.heroBlueprints);
    trackRes(saveBlueprints('hero', mergeByKey('hero', loadBlueprints('hero'), validHeroes)));
    heroCount = validHeroes.length;
  }
  if (Array.isArray(parsed.pcBlueprints)) {
    const validPc = normalizeEntries('pc', parsed.pcBlueprints);
    trackRes(saveBlueprints('pc', mergeByKey('pc', loadBlueprints('pc'), validPc)));
    pcCount = validPc.length;
  }
  if (Array.isArray(parsed.recruitRosters)) {
    let curR = [];
    try { curR = JSON.parse(localStorage.getItem(BP_ROSTER_STORAGE_KEY) || '[]'); } catch (_) {}
    const validRosters = normalizeEntries('roster', parsed.recruitRosters);
    const rosterOk = _tryBpStorageSet(BP_ROSTER_STORAGE_KEY, JSON.stringify(mergeByKey('roster', Array.isArray(curR) ? curR : [], validRosters)));
    if (!rosterOk) {
      storageFailed = true;
      lastFailReason = _lastBlueprintStorageError?.message || lastFailReason || 'StorageError';
    }
    rosterCount = validRosters.length;
  }

  if (storageFailed) {
    return { ok: false, storageError: true, reason: lastFailReason || 'StorageError', manCount, heroCount, pcCount, rosterCount };
  }
  return { ok: true, manCount, heroCount, pcCount, rosterCount };
}

// v4.9.3 共用契約：清除全部範本與候選人組合（含防禦性清理遺留鍵 sgl_editor_blueprints_v1；供 Batch 4 設定中心呼叫，嚴格零 DOM）
function resetAllBlueprintsAndRosters() {
  const keys = [
    BP_MAN_STORAGE_KEY,
    BP_HERO_STORAGE_KEY,
    BP_PC_STORAGE_KEY,
    BP_ROSTER_STORAGE_KEY,
    'sgl_editor_blueprints_v1'
  ];
  _lastBlueprintStorageError = null;
  let allOk = true;
  keys.forEach(k => {
    if (!_tryBpStorageRemove(k)) allOk = false;
  });
  return {
    cleared: allOk,
    ok: allOk,
    reason: allOk ? '' : (_lastBlueprintStorageError?.message || 'StorageError')
  };
}
