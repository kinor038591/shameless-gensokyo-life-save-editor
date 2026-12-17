// === 角色純淨範本管理器：純資料層（v4.9.2：Trial ver 0.5 / 12 女角開局範本 ＋ 跨池先天素質去重 ＋ arg 保護 ＋ 零 DOM） ===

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

// B4-BUG-05：女角範本以 (scope || 'all')::name 作為唯一鍵，房客與組合以 name 為唯一鍵
function getBlueprintUniqueKey(type, bp) {
  const name = String(bp?.name || '').trim();
  if (type === 'hero') return `${bp?.scope || 'all'}::${name}`;
  return name;
}

// B4-BUG-01：彙整避撞名清單（若為候選人同步納入職業介紹所現存名單）
function collectBlueprintAvoidNames(targetObj = null, isRecruit = false, extraAvoidNames = []) {
  const names = [];
  if (targetObj?.name) names.push(String(targetObj.name));
  if (Array.isArray(extraAvoidNames)) {
    extraAvoidNames.forEach(item => {
      const n = (typeof item === 'string') ? item : item?.name;
      if (n) names.push(String(n));
    });
  }
  if (isRecruit && Array.isArray(saveData?.flags?.recruits?.men)) {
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

// 遊戲預設 12 女角原始人設（對齊 Trial ver 0.5 / Save v52 實檔，唯讀不可刪除）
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
  yukari: {
    fertility: 'normal',
    traits: { chastity: 'loose', fickleness: 'devoted', initiative: 'active', jealousy: 'indifferent', libido: 'high', loneliness: 'fine', sensitivity: 'slightly_dull', shyness: 'bold', sociability: 'aloof' },
    talents: ['leads', 'night_owl', 'guiltless']
  },
  ran: {
    fertility: 'normal',
    traits: { chastity: 'lover_only', fickleness: 'devoted', initiative: 'passive', jealousy: 'easygoing', libido: 'high', loneliness: 'sometimes', sensitivity: 'sensitive', shyness: 'shy', sociability: 'reserved' },
    talents: ['serves', 'solo_prone', 'cool'],
    talentArgs: { serves: 'yukari' }
  },
  alice: {
    fertility: 'normal',
    traits: { chastity: 'lover_only', fickleness: 'careful', initiative: 'modest', jealousy: 'possessive', libido: 'modest', loneliness: 'needy', sensitivity: 'sensitive', shyness: 'normal', sociability: 'reserved' },
    talents: ['dependent', 'crybaby', 'shy_stranger']
  },
  kasen: {
    fertility: 'normal',
    traits: { chastity: 'cautious', fickleness: 'careful', initiative: 'modest', jealousy: 'easygoing', libido: 'modest', loneliness: 'sometimes', sensitivity: 'very_sensitive', shyness: 'shy', sociability: 'sociable' },
    talents: ['pushover', 'sensitive_breast', 'wants_led', 'serious']
  },
  keine: {
    fertility: 'normal',
    traits: { chastity: 'lover_only', fickleness: 'careful', initiative: 'modest', jealousy: 'jealous', libido: 'modest', loneliness: 'sometimes', sensitivity: 'slightly_dull', shyness: 'normal', sociability: 'sociable' },
    talents: ['serious', 'motherly']
  },
  mokou: {
    fertility: 'normal',
    traits: { chastity: 'moody', fickleness: 'easy', initiative: 'modest', jealousy: 'indifferent', libido: 'high', loneliness: 'lonely', sensitivity: 'sensitive', shyness: 'bold', sociability: 'aloof' },
    talents: ['drifter', 'drinker', 'wants_led', 'money_weak']
  },
  nitori: {
    fertility: 'normal',
    traits: { chastity: 'lover_only', fickleness: 'devoted', initiative: 'active', jealousy: 'easygoing', libido: 'modest', loneliness: 'fine', sensitivity: 'sensitive', shyness: 'shy', sociability: 'sociable' },
    talents: ['night_owl', 'money_weak']
  },
  meiling: {
    fertility: 'normal',
    traits: { chastity: 'moody', fickleness: 'devoted', initiative: 'passive', jealousy: 'indifferent', libido: 'insatiable', loneliness: 'fine', sensitivity: 'dull', shyness: 'normal', sociability: 'sociable' },
    talents: ['flirty', 'sensitive_pussy', 'strong_drinker']
  }
};

function loadBlueprints(type) {
  const key = type === 'hero' ? BP_HERO_STORAGE_KEY : BP_MAN_STORAGE_KEY;
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    if (type === 'man') {
      const cleaned = parsed.filter(b => b && typeof b === 'object' && !LEGACY_STARTER_IDS.has(b.id));
      if (cleaned.length !== parsed.length) {
        localStorage.setItem(key, JSON.stringify(cleaned));
      }
      return cleaned;
    }
    return parsed.filter(b => b && typeof b === 'object');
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
    ? L('tab2.recruits.mode_chaos')
    : L(`tab2.recruits.arch.${rolledArch}`);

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
    recruitRosters: Array.isArray(rosters) ? rosters : []
  };
}

function importAllBlueprintsPayload(parsed) {
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed) ||
      (!Array.isArray(parsed.manBlueprints) && !Array.isArray(parsed.heroBlueprints) && !Array.isArray(parsed.recruitRosters))) {
    return { ok: false, reason: 'invalid_format' };
  }

  const ts = Date.now();

  const normalizeEntries = (type, inList) => {
    const out = [];
    (inList || []).forEach((item, idx) => {
      if (!item || typeof item !== 'object' || Array.isArray(item)) return;
      const cleanName = String(item.name || '').trim();
      if (!cleanName) return;
      if (type === 'man' || type === 'hero') {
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
  let rosterCount = 0;

  if (Array.isArray(parsed.manBlueprints)) {
    const validMen = normalizeEntries('man', parsed.manBlueprints);
    saveBlueprints('man', mergeByKey('man', loadBlueprints('man'), validMen));
    manCount = validMen.length;
  }
  if (Array.isArray(parsed.heroBlueprints)) {
    const validHeroes = normalizeEntries('hero', parsed.heroBlueprints);
    saveBlueprints('hero', mergeByKey('hero', loadBlueprints('hero'), validHeroes));
    heroCount = validHeroes.length;
  }
  if (Array.isArray(parsed.recruitRosters)) {
    let curR = [];
    try { curR = JSON.parse(localStorage.getItem(BP_ROSTER_STORAGE_KEY) || '[]'); } catch (_) {}
    const validRosters = normalizeEntries('roster', parsed.recruitRosters);
    try {
      localStorage.setItem(BP_ROSTER_STORAGE_KEY, JSON.stringify(mergeByKey('roster', Array.isArray(curR) ? curR : [], validRosters)));
    } catch (_) {}
    rosterCount = validRosters.length;
  }

  return { ok: true, manCount, heroCount, rosterCount };
}

// v4.9.3 共用契約：清除全部範本與候選人組合（含防禦性清理遺留鍵 sgl_editor_blueprints_v1；供 Batch 4 設定中心呼叫，嚴格零 DOM）
function resetAllBlueprintsAndRosters() {
  const keys = [
    BP_MAN_STORAGE_KEY,
    BP_HERO_STORAGE_KEY,
    BP_ROSTER_STORAGE_KEY,
    'sgl_editor_blueprints_v1'
  ];
  keys.forEach(k => {
    try {
      localStorage.removeItem(k);
    } catch (_) {}
  });
  return { cleared: true };
}
