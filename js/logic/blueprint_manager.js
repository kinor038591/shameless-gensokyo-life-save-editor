// === 角色純淨範本管理器（v4.9：Trial ver 0.5 / 12 女角開局範本 ＋ 跨池先天素質去重 ＋ arg 參數保護） ===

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
// 1. 抽取與套用：房客純淨範本（純 v0.14+，保留舊版 v0.13 Blueprint JSON 單向升級防呆，支援單項略過與素質開關）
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
    initiative: isRecruit ? 5 : (obj.initiative ?? 5),
    axes,
    talents: filterManBpTalents(talentIds)
  };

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
    if (isRecruit) {
      VERIFIED_MEN_TALENTS.forEach(t => { if (target[t.id]) curTalentSet.add(t.id); });
    } else if (Array.isArray(target.talents)) {
      target.talents.forEach(t => { if (t?.id) curTalentSet.add(t.id); });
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
      const recKeys = (typeof RECRUIT_TALENT_KEYS !== 'undefined') ? RECRUIT_TALENT_KEYS : VERIFIED_MEN_TALENTS.map(t => t.id);
      recKeys.forEach(id => { target[id] = finalTalentSet.has(id); });
      if (typeof LEGACY_REMOVED_MEN_TALENT_IDS !== 'undefined') {
        LEGACY_REMOVED_MEN_TALENT_IDS.forEach(oldId => { if (oldId in target) delete target[oldId]; });
      }
    } else {
      target.talents = Array.from(finalTalentSet).map(id => ({ arg: '', day: 0, id }));
    }
  }
}

// 依原型產生一筆「重骰預覽 Blueprint」（支援保留重骰模式已鎖定欄位與必留素質）
function buildRerollManBlueprint(mode, targetObj, isRecruit = false, prevHeld = null) {
  if (typeof generateRecruitProfile !== 'function') return null;
  const nextName = (typeof pickRandomRecruitName === 'function')
    ? pickRandomRecruitName(targetObj?.name ? [targetObj.name] : [])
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

  const bp = {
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
  const avoid = [targetObj.name || '', ...(Array.isArray(extraAvoidNames) ? extraAvoidNames : [])].filter(Boolean);
  const nextName = (typeof pickRandomRecruitName === 'function')
    ? pickRandomRecruitName(avoid)
    : (targetObj.name || '');
  const extracted = extractManBlueprint(targetObj, isRecruit);
  return {
    id: `reroll_name_${Date.now()}`,
    name: _bpText('bp.reroll.name_preview_title', '🎲 隨機換名預覽'),
    charName: nextName,
    isRerollPreview: true,
    isNameOnlyPreview: true,
    data: extracted.data
  };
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
      const bpArg = d.talentArgs?.[id];
      let nextArg = '';
      if (isSkippedT && prevObj && prevObj.arg) {
        nextArg = String(prevObj.arg);
      } else if (bpArg !== undefined && bpArg !== '') {
        nextArg = String(bpArg);
      } else if (prevObj && prevObj.arg) {
        nextArg = String(prevObj.arg);
      } else if (typeof getDefaultTalentArg === 'function') {
        nextArg = getDefaultTalentArg(id, heroKey);
      }
      const preservedDay = (prevObj && Number(prevObj.day) > 0) ? Number(prevObj.day) : 0;
      return { arg: nextArg, day: preservedDay, id };
    });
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
const _bpPendingRerollByKey = {}; // { [selKey]: { bp, saveRef, objRef, lockedFields: Set, lockedTalents: Set } }
let _bpApplyName = false;
let _bpHeroUniversal = false;
let _bpRerollMode = 'random_archetype';
let _bpRerollStats = true;
let _bpRerollTalents = true;
let _bpRerollName = false;

function getBpSelKey(type, effectiveKey, isRecruit = false) {
  return (effectiveKey !== null && effectiveKey !== undefined)
    ? `${type}_${isRecruit ? 'rec_' : ''}${effectiveKey}`
    : type;
}

// 當房客管理彈窗調整編號時，同步搬移範本選取與重骰快取鍵
function remapBlueprintManCacheKeys(idMap) {
  if (!idMap || typeof idMap !== 'object') return;
  const keyMap = {};
  Object.entries(idMap).forEach(([oldK, newK]) => {
    if (oldK && newK && oldK !== newK) {
      keyMap[getBpSelKey('man', oldK, false)] = getBpSelKey('man', newK, false);
    }
  });
  const remapCacheObj = (cache) => {
    const tmp = [];
    Object.keys(keyMap).forEach((ok, idx) => {
      if (Object.prototype.hasOwnProperty.call(cache, ok)) {
        const tk = `__bp_tmp_${idx}__`;
        cache[tk] = cache[ok];
        delete cache[ok];
        tmp.push({ tk, nk: keyMap[ok] });
      }
    });
    tmp.forEach(({ tk, nk }) => {
      cache[nk] = cache[tk];
      delete cache[tk];
    });
  };
  remapCacheObj(_bpSelectedId);
  remapCacheObj(_bpPendingRerollByKey);
}

function getStoredPendingEntry(selKey, targetObj = null) {
  const entry = _bpPendingRerollByKey[selKey];
  if (!entry) return null;
  if (entry.saveRef !== saveData || (targetObj && entry.objRef && entry.objRef !== targetObj)) {
    delete _bpPendingRerollByKey[selKey];
    return null;
  }
  if (!(entry.lockedFields instanceof Set)) entry.lockedFields = new Set();
  if (!(entry.lockedTalents instanceof Set)) entry.lockedTalents = new Set();
  return entry;
}

function getStoredPendingReroll(selKey, targetObj = null) {
  return getStoredPendingEntry(selKey, targetObj)?.bp || null;
}

function setStoredPendingReroll(selKey, bp, targetObj = null, preserveLocks = false) {
  if (!bp) {
    delete _bpPendingRerollByKey[selKey];
    return;
  }
  const prev = preserveLocks ? getStoredPendingEntry(selKey, targetObj) : null;
  _bpPendingRerollByKey[selKey] = {
    bp,
    saveRef: saveData,
    objRef: targetObj,
    lockedFields: prev ? new Set(prev.lockedFields) : new Set(),
    lockedTalents: prev ? new Set(prev.lockedTalents) : new Set()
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

function openBlueprintModal({ type, title, hint, targetObj, heroKey = null, targetKey = null, isRecruit = false }) {
  const effectiveKey = targetKey ?? heroKey;
  const selKey = getBpSelKey(type, effectiveKey, isRecruit);

  if (type === 'man' && !getStoredPendingReroll(selKey, targetObj) && typeof generateRecruitProfile === 'function') {
    const grouped = getGroupedBlueprints('man', effectiveKey, isRecruit, targetObj);
    const chosenId = (_bpSelectedId[selKey] && grouped.all.some(b => b.id === _bpSelectedId[selKey]))
      ? _bpSelectedId[selKey]
      : (grouped.all[0]?.id || '');
    const selectedBp = grouped.all.find(b => b.id === chosenId) || null;
    const diffCount = selectedBp
      ? countManBlueprintDiffs(targetObj, selectedBp, { isRecruit, applyName: _bpApplyName, applyStats: true, applyTalents: true })
      : 0;
    if (!selectedBp || diffCount === 0) {
      const autoPreview = buildRerollManBlueprint(_bpRerollMode, targetObj, isRecruit);
      if (autoPreview) setStoredPendingReroll(selKey, autoPreview, targetObj, false);
    }
  }

  openModal(title, (body) => {
    // 範本模式專用的「單項保留原值」集合（與重骰模式的留牌鎖定徹底獨立、互不衝突）
    const templateSkipped = { fields: new Set(), talents: new Set() };
    const clearTemplateSkipped = () => {
      templateSkipped.fields.clear();
      templateSkipped.talents.clear();
    };
    const renderBody = () => {
      body.innerHTML = '';
      const bpWrap = document.createElement('div');
      bpWrap.className = 'bp-modal-body';
      if (hint) {
        const hintDiv = document.createElement('div');
        hintDiv.className = 'hint';
        hintDiv.style.marginBottom = '10px';
        hintDiv.textContent = hint;
        bpWrap.appendChild(hintDiv);
      }
      bpWrap.appendChild(buildBlueprintToolbar({
        type,
        targetObj,
        heroKey,
        targetKey: effectiveKey,
        isRecruit,
        pendingEntry: getStoredPendingEntry(selKey, targetObj),
        templateSkipped,
        onClearTemplateSkipped: clearTemplateSkipped,
        onSetPendingReroll: (nextBp, preserveLocks = false) => {
          clearTemplateSkipped();
          setStoredPendingReroll(selKey, nextBp, targetObj, preserveLocks);
          renderBody();
        },
        onRefresh: (dataChanged) => {
          clearTemplateSkipped();
          setStoredPendingReroll(selKey, null);
          renderBody();
          if (dataChanged) notifyDataChanged();
        }
      }));
      body.appendChild(bpWrap);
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
  pendingEntry = null,
  templateSkipped = null,
  onClearTemplateSkipped = null,
  onSetPendingReroll = null,
  onRefresh
}) {
  const pendingRerollBp = pendingEntry?.bp || null;
  const rerollLockedFields = pendingEntry?.lockedFields || null;
  const rerollLockedTalents = pendingEntry?.lockedTalents || null;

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
    const useSkip = !pendingRerollBp;
    const skipFields = useSkip ? (templateSkipped?.fields || null) : null;
    const skipTalents = useSkip ? (templateSkipped?.talents || null) : null;
    if (type === 'man') {
      applyManBlueprint(targetObj, bp, {
        isRecruit,
        applyName: _bpApplyName,
        applyStats: true,
        applyTalents: true,
        skipFields,
        skipTalents
      });
      if (typeof renderSubNav === 'function' && _bpApplyName && !(skipFields && skipFields.has('name'))) renderSubNav();
    } else {
      applyHeroBlueprint(targetObj, bp, { skipFields, skipTalents, heroKey });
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

  let applyRollBtnRef = null;

  const revertSingleRerollField = (fieldKey) => {
    if (!pendingRerollBp?.data || !targetObj) return;
    if (fieldKey === 'name') {
      pendingRerollBp.charName = targetObj.name || '';
    } else if (fieldKey.startsWith('axes.')) {
      const axProp = fieldKey.slice(5);
      if (!pendingRerollBp.data.axes) pendingRerollBp.data.axes = {};
      pendingRerollBp.data.axes[axProp] = targetObj.axes?.[axProp];
    } else {
      pendingRerollBp.data[fieldKey] = targetObj[fieldKey];
    }
    if (rerollLockedFields) rerollLockedFields.delete(fieldKey);
    updatePreview();
  };

  const revertSingleRerollTalent = (tId, isAdded) => {
    if (!pendingRerollBp?.data) return;
    const curList = Array.isArray(pendingRerollBp.data.talents) ? [...pendingRerollBp.data.talents] : [];
    if (isAdded) {
      pendingRerollBp.data.talents = curList.filter(x => x !== tId);
      if (rerollLockedTalents) rerollLockedTalents.delete(tId);
    } else if (!curList.includes(tId)) {
      curList.push(tId);
      pendingRerollBp.data.talents = curList;
    }
    updatePreview();
  };

  const updatePreview = () => {
    const activeBp = pendingRerollBp || getSelected();
    const isReroll = Boolean(pendingRerollBp);
    const diffCount = renderBlueprintDiffPreview(previewBox, {
      type,
      targetObj,
      heroKey,
      bp: activeBp,
      isRecruit,
      isReroll,
      applyName: isReroll ? _bpRerollName : _bpApplyName,
      applyStats: isReroll ? _bpRerollStats : true,
      applyTalents: isReroll ? _bpRerollTalents : true,
      lockedFields: isReroll ? rerollLockedFields : templateSkipped?.fields,
      lockedTalents: isReroll ? rerollLockedTalents : templateSkipped?.talents,
      onToggleLockField: (fieldKey) => {
        if (isReroll && rerollLockedFields) {
          if (rerollLockedFields.has(fieldKey)) rerollLockedFields.delete(fieldKey);
          else rerollLockedFields.add(fieldKey);
          updatePreview();
        } else if (!isReroll && templateSkipped) {
          if (templateSkipped.fields.has(fieldKey)) templateSkipped.fields.delete(fieldKey);
          else templateSkipped.fields.add(fieldKey);
          updatePreview();
        }
      },
      onToggleLockTalent: (tId, isRemovedInPreview) => {
        if (isReroll && rerollLockedTalents && pendingRerollBp?.data) {
          if (rerollLockedTalents.has(tId)) {
            rerollLockedTalents.delete(tId);
          } else {
            // 若在「- 被移除」膠囊上點 🔒，一次恢復該素質並標記為必留
            if (isRemovedInPreview) {
              const curList = Array.isArray(pendingRerollBp.data.talents) ? [...pendingRerollBp.data.talents] : [];
              if (!curList.includes(tId)) {
                curList.push(tId);
                pendingRerollBp.data.talents = curList;
              }
            }
            rerollLockedTalents.add(tId);
          }
          updatePreview();
        } else if (!isReroll && templateSkipped) {
          if (templateSkipped.talents.has(tId)) templateSkipped.talents.delete(tId);
          else templateSkipped.talents.add(tId);
          updatePreview();
        }
      },
      onRevertField: isReroll ? (fieldKey) => revertSingleRerollField(fieldKey) : null,
      onRevertTalent: isReroll ? (tId, isAdded) => revertSingleRerollTalent(tId, isAdded) : null,
      onUnlockAll: () => {
        if (isReroll) {
          if (rerollLockedFields) rerollLockedFields.clear();
          if (rerollLockedTalents) rerollLockedTalents.clear();
        } else if (typeof onClearTemplateSkipped === 'function') {
          onClearTemplateSkipped();
        }
        updatePreview();
      }
    });

    if (applyRollBtnRef) {
      applyRollBtnRef.disabled = diffCount === 0;
      applyRollBtnRef.title = diffCount === 0 ? _bpText('bp.preview.no_changes_tip', '目前預覽與角色設定完全相同，無需套用') : '';
    }
    if (!isReroll) {
      applyBtn.disabled = grouped.all.length === 0 || diffCount === 0;
      applyBtn.title = (grouped.all.length > 0 && diffCount === 0) ? _bpText('bp.preview.no_changes_tip', '目前預覽與角色設定完全相同，無需套用') : '';
    } else {
      applyBtn.disabled = grouped.all.length === 0;
      applyBtn.title = '';
    }
  };

  sel.onchange = (e) => {
    _bpSelectedId[selKey] = e.target.value;
    if (typeof onClearTemplateSkipped === 'function') onClearTemplateSkipped();
    syncDelBtnState();
    if (pendingRerollBp && typeof onSetPendingReroll === 'function') {
      onSetPendingReroll(null, false);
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

  // 房客專屬：🎲 依原型隨機重骰列 ＋ 🎲 隨機換名預覽 ＋ 四維／素質／換名獨立開關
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
      const prevHeld = pendingEntry
        ? { bp: pendingRerollBp, lockedFields: rerollLockedFields, lockedTalents: rerollLockedTalents }
        : null;
      const nextPreview = buildRerollManBlueprint(_bpRerollMode, targetObj, isRecruit, prevHeld);
      if (nextPreview) onSetPendingReroll(nextPreview, true);
    };
    rerollBar.appendChild(rollBtn);

    const rollNameBtn = document.createElement('button');
    rollNameBtn.type = 'button';
    rollNameBtn.className = 'small-btn secondary';
    rollNameBtn.textContent = _bpText('bp.reroll.btn_roll_name', '🎲 隨機換名');
    rollNameBtn.title = _bpText('bp.reroll.btn_roll_name_tip', '僅隨機抽選一個不撞名的新名字放入下方預覽（不更動其他數值，確認後再套用）');
    rollNameBtn.onclick = () => {
      _bpRerollName = true;
      if (pendingRerollBp) {
        if (rerollLockedFields) rerollLockedFields.delete('name');
        const avoid = [targetObj?.name || '', pendingRerollBp.charName || ''].filter(Boolean);
        const nextName = (typeof pickRandomRecruitName === 'function')
          ? pickRandomRecruitName(avoid)
          : (targetObj?.name || '');
        pendingRerollBp.charName = nextName;
        onSetPendingReroll(pendingRerollBp, true);
      } else {
        const namePreview = buildNameOnlyRerollBlueprint(targetObj, isRecruit);
        if (namePreview) onSetPendingReroll(namePreview, false);
      }
    };
    rerollBar.appendChild(rollNameBtn);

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

    const tlLbl = document.createElement('label');
    tlLbl.style.cssText = 'display:inline-flex; align-items:center; gap:4px; font-size:0.82em; color:#cdd6f4; cursor:pointer; user-select:none;';
    const tlChk = document.createElement('input');
    tlChk.type = 'checkbox';
    tlChk.checked = _bpRerollTalents;
    tlChk.onchange = (e) => { _bpRerollTalents = e.target.checked; updatePreview(); };
    tlLbl.append(tlChk, document.createTextNode(_bpText('bp.reroll.chk_talents', '連同隨機素質')));
    rerollBar.appendChild(tlLbl);

    const nmLbl = document.createElement('label');
    nmLbl.style.cssText = 'display:inline-flex; align-items:center; gap:4px; font-size:0.82em; color:#cdd6f4; cursor:pointer; user-select:none;';
    const nmChk = document.createElement('input');
    nmChk.type = 'checkbox';
    nmChk.checked = _bpRerollName;
    nmChk.onchange = (e) => { _bpRerollName = e.target.checked; updatePreview(); };
    nmLbl.append(nmChk, document.createTextNode(_bpText('bp.reroll.chk_name', '連同隨機換名')));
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
          applyStats: _bpRerollStats,
          applyTalents: _bpRerollTalents
        });
        if (isRecruit && typeof RECRUIT_ARCHETYPE_META !== 'undefined' && pendingRerollBp.rolledArch) {
          RECRUIT_ARCHETYPE_META.set(targetObj, pendingRerollBp.rolledArch);
        }
        if (typeof renderSubNav === 'function' && _bpRerollName) renderSubNav();
        if (typeof onRefresh === 'function') onRefresh(true);
      };
      applyRollBtnRef = applyRollBtn;

      const cancelRollBtn = document.createElement('button');
      cancelRollBtn.type = 'button';
      cancelRollBtn.className = 'small-btn secondary';
      cancelRollBtn.textContent = _bpText('bp.reroll.btn_cancel', '↺ 切回範本預覽');
      cancelRollBtn.onclick = () => onSetPendingReroll(null, false);

      rerollBar.append(applyRollBtn, cancelRollBtn);
    }

    wrap.appendChild(rerollBar);
  }

  updatePreview();
  wrap.appendChild(previewBox);
  return wrap;
}

// ==========================================
// 5. 範本／重骰內容預覽與「當前 vs. 目標」分區固定全顯示差異比較元件
// ==========================================
function renderBlueprintDiffPreview(container, {
  type,
  targetObj,
  heroKey = '',
  bp,
  isRecruit = false,
  isReroll = false,
  applyName = false,
  applyStats = true,
  applyTalents = true,
  lockedFields = null,
  lockedTalents = null,
  onToggleLockField = null,
  onToggleLockTalent = null,
  onRevertField = null,
  onRevertTalent = null,
  onUnlockAll = null
}) {
  container.innerHTML = '';
  if (!bp || !bp.data || !targetObj) {
    container.innerHTML = `<div style="font-size:0.84em; color:#6c7086; padding:6px 0;">${L('bp.preview.empty')}</div>`;
    return 0;
  }

  const d = bp.data;
  const pillLbl = (prefix, val) => {
    if (val === undefined || val === null || val === '') return L('common.none');
    const key = `${prefix}.${val}`;
    const text = L(key);
    return (text && text !== key) ? text : String(val);
  };

  let diffCount = 0;
  const sections = [];

  const makeRow = (fieldKey, label, curRaw, bpRaw, { formatter = (v) => String(v ?? ''), active = true, fullWidth = false } = {}) => {
    const isLocked = Boolean(lockedFields && lockedFields.has(fieldKey));
    const hasTemplateDiff = String(curRaw ?? '') !== String(bpRaw ?? '');
    // 重骰模式：🔒＝鎖定目前預覽值不參與下次重骰；範本模式：🔒＝保留原值不覆蓋
    const effectiveNext = (!active || (!isReroll && isLocked)) ? curRaw : bpRaw;
    const isDiff = String(curRaw ?? '') !== String(effectiveNext ?? '');
    if (isDiff) diffCount++;
    return {
      fieldKey,
      label,
      curText: formatter(curRaw),
      bpText: formatter(effectiveNext),
      rawBpText: formatter(bpRaw),
      isDiff,
      hasTemplateDiff,
      isLocked,
      active,
      fullWidth
    };
  };

  let curTalents = new Set();
  let bpTalents = new Set(Array.isArray(d.talents) ? d.talents : []);
  let talentPrefix = '';

  if (type === 'man') {
    const nextPat = normalizeManBpPattern(d.pattern);
    const nextAxes = resolveManAxesV14(d.axes, targetObj.axes, d.talents);
    bpTalents = new Set(filterManBpTalents(d.talents));
    talentPrefix = 'man.talent.';

    const baseRows = [
      makeRow('name', L('stat.name'), targetObj.name || '', bp.charName || targetObj.name || '', { active: Boolean(applyName && bp.charName), fullWidth: true }),
      makeRow('pattern', L('man.field.pattern'), targetObj.pattern, nextPat, { formatter: v => pillLbl('man.field.pattern', v) }),
      makeRow('power', L('man.field.power'), targetObj.power, d.power, { formatter: v => pillLbl('man.field.power', v) }),
      makeRow('size', L('man.field.size'), targetObj.size, d.size, { formatter: v => pillLbl('man.field.size', v) }),
      makeRow('cum_speed', L('man.field.cum_speed'), targetObj.cum_speed, d.cum_speed, { formatter: v => pillLbl('man.field.cum_speed', v) })
    ];
    sections.push({
      title: _bpText('bp.preview.sec_base', '📌 基礎設定'),
      active: true,
      rows: baseRows
    });

    if (!isRecruit) {
      sections.push({
        title: _bpText('bp.preview.sec_stats', '📊 四維數值'),
        active: applyStats,
        inactiveNote: _bpText('bp.preview.sec_skipped_note', '（未勾選，維持現值）'),
        rows: [
          makeRow('charm', L('stat.charm'), targetObj.charm ?? 0, d.charm ?? 0, { active: applyStats }),
          makeRow('skill', L('stat.skill'), targetObj.skill ?? 0, d.skill ?? 0, { active: applyStats }),
          makeRow('vitality', L('stat.vitality'), targetObj.vitality ?? 0, d.vitality ?? 0, { active: applyStats }),
          makeRow('stealth', L('stat.stealth'), targetObj.stealth ?? 0, d.stealth ?? 0, { active: applyStats })
        ]
      });
    }

    sections.push({
      title: _bpText('bp.preview.sec_axes', '🎭 偏好與行為六軸'),
      active: true,
      rows: [
        makeRow('axes.taste_trait', L('man.axes.taste_trait'), targetObj.axes?.taste_trait, nextAxes.taste_trait, { formatter: v => pillLbl('man.axes.taste_trait', v) }),
        makeRow('axes.taste_scene', L('man.axes.taste_scene'), targetObj.axes?.taste_scene, nextAxes.taste_scene, { formatter: v => pillLbl('man.axes.taste_scene', v) }),
        makeRow('axes.approach', L('man.axes.approach'), targetObj.axes?.approach, nextAxes.approach, { formatter: v => pillLbl('man.axes.approach', v) }),
        makeRow('axes.keep', L('man.axes.keep'), targetObj.axes?.keep, nextAxes.keep, { formatter: v => pillLbl('man.axes.keep', v) }),
        makeRow('axes.stance', L('man.axes.stance'), targetObj.axes?.stance, nextAxes.stance, { formatter: v => pillLbl('man.axes.stance', v) }),
        makeRow('axes.roughness', L('man.axes.roughness'), targetObj.axes?.roughness, nextAxes.roughness, { formatter: v => pillLbl('man.axes.roughness', v) })
      ]
    });

    if (isRecruit) {
      VERIFIED_MEN_TALENTS.forEach(t => { if (targetObj[t.id]) curTalents.add(t.id); });
    } else if (Array.isArray(targetObj.talents)) {
      targetObj.talents.forEach(t => { if (t?.id) curTalents.add(t.id); });
    }
  } else {
    talentPrefix = 'hero.talent.innate.';
    const heroRows = [
      makeRow('fertility', L('hero.field.fertility'), targetObj.self?.fertility, d.fertility, { formatter: v => pillLbl('hero.field.fertility', v) })
    ];
    const traitList = [
      'sociability', 'chastity', 'fickleness',
      'jealousy', 'initiative', 'sensitivity',
      'loneliness', 'libido', 'shyness'
    ];
    traitList.forEach((prop) => {
      heroRows.push(makeRow(`traits.${prop}`, L(`hero.traits.${prop}`), targetObj.traits?.[prop], d.traits?.[prop], { formatter: v => pillLbl(`hero.traits.${prop}`, v) }));
    });
    sections.push({
      title: _bpText('bp.preview.sec_hero_traits', '🧠 個性維度與體質'),
      active: true,
      rows: heroRows
    });

    const innateIds = new Set(INNATE_HEROINE_TALENTS.map(t => t.id));
    if (Array.isArray(targetObj.talents)) {
      targetObj.talents.forEach(t => {
        if (isHeroBlueprintManagedTalent(t, innateIds, bpTalents)) curTalents.add(t.id);
      });
    }
  }

  const curArgMap = new Map();
  if (type === 'hero' && Array.isArray(targetObj?.talents)) {
    targetObj.talents.forEach(t => { if (t?.id && t.arg) curArgMap.set(t.id, String(t.arg)); });
  }
  const getBpArgVal = (id) => {
    if (type !== 'hero') return '';
    if (d?.talentArgs?.[id]) return String(d.talentArgs[id]);
    if (curArgMap.has(id)) return curArgMap.get(id);
    return (typeof getDefaultTalentArg === 'function') ? getDefaultTalentArg(id, heroKey) : '';
  };

  // 計算素質增減與帶參素質對象變更（考慮重骰素質開關與範本模式單項鎖定）
  const rawAdded = [...bpTalents].filter(id => !curTalents.has(id));
  const rawRemoved = [...curTalents].filter(id => !bpTalents.has(id));
  const sharedIds = [...bpTalents].filter(id => curTalents.has(id));

  let added = [];
  let removed = [];
  let changedArgs = [];
  let skippedChangedArgs = [];
  let kept = [];
  let skippedAdded = [];
  let skippedRemoved = [];

  if (!applyTalents) {
    kept = [...curTalents];
  } else if (isReroll) {
    added = rawAdded;
    removed = rawRemoved;
    kept = sharedIds;
  } else {
    const skipT = lockedTalents || new Set();
    rawAdded.forEach(id => {
      if (skipT.has(id)) skippedAdded.push(id);
      else added.push(id);
    });
    rawRemoved.forEach(id => {
      if (skipT.has(id)) skippedRemoved.push(id);
      else removed.push(id);
    });
    sharedIds.forEach(id => {
      const curA = curArgMap.get(id) || '';
      const bpA = (type === 'hero' && d?.talentArgs?.[id]) ? String(d.talentArgs[id]) : curA;
      if (type === 'hero' && curA !== bpA) {
        if (skipT.has(id)) skippedChangedArgs.push(id);
        else changedArgs.push(id);
      } else {
        kept.push(id);
      }
    });
  }
  if (added.length > 0 || removed.length > 0 || changedArgs.length > 0) {
    diffCount += (added.length + removed.length + changedArgs.length);
  }

  // 標題列、鎖定解鎖鈕與差異統計
  const header = document.createElement('div');
  header.style.cssText = 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:8px;';
  const titleColor = bp.isRerollPreview ? '#cba6f7' : '#89b4fa';
  const titleText = bp.isRerollPreview ? bp.name : L('bp.preview.title');

  const titleEl = document.createElement('strong');
  titleEl.style.cssText = `font-size:0.88em; color:${titleColor};`;
  titleEl.textContent = titleText;

  const rightSlot = document.createElement('div');
  rightSlot.style.cssText = 'display:inline-flex; align-items:center; gap:6px; flex-wrap:wrap;';

  const totalLocked = (lockedFields ? lockedFields.size : 0) + (lockedTalents ? lockedTalents.size : 0);
  if (totalLocked > 0 && typeof onUnlockAll === 'function') {
    const unlockBtn = document.createElement('button');
    unlockBtn.type = 'button';
    unlockBtn.className = 'small-btn secondary';
    unlockBtn.style.cssText = 'padding:2px 8px; font-size:0.78em; color:#fab387; border:1px solid #fab38766;';
    unlockBtn.textContent = _bpText('bp.preview.unlock_all', '🔓 全部解鎖 ({n})', { n: totalLocked });
    unlockBtn.onclick = () => onUnlockAll();
    rightSlot.appendChild(unlockBtn);
  }

  const badge = document.createElement('span');
  if (diffCount === 0) {
    badge.style.cssText = 'font-size:0.8em; padding:2px 8px; border-radius:999px; background:rgba(166,227,161,0.15); color:#a6e3a1; border:1px solid #a6e3a1;';
    badge.textContent = L('bp.preview.same');
  } else {
    badge.style.cssText = 'font-size:0.8em; padding:2px 8px; border-radius:999px; background:rgba(249,226,175,0.15); color:#f9e2af; border:1px solid #f9e2af;';
    badge.textContent = L('bp.preview.diff_count', { n: diffCount });
  }
  rightSlot.appendChild(badge);
  header.append(titleEl, rightSlot);
  container.appendChild(header);

  const tipHoldLock = _bpText('bp.preview.lock_reroll_tip', '鎖定目前預覽值（下次重骰保留此項不動）');
  const tipHoldUnlock = _bpText('bp.preview.unlock_reroll_tip', '已鎖定：下次重骰會保留此項，點擊解鎖');
  const tipSkipLock = _bpText('bp.preview.lock_tpl_tip', '鎖定保留原值（套用範本時略過此項）');
  const tipSkipUnlock = _bpText('bp.preview.unlock_tpl_tip', '已鎖定保留原值（點擊取消鎖定以套用範本值）');
  const tipRevert = _bpText('bp.preview.revert_item_tip', '還原此項（不變更此項）');
  const tipInactive = _bpText('bp.preview.inactive_lock_tip', '未勾選此項目群組，套用時原即維持現值');

  // 逐區渲染固定 2 欄差異網格
  sections.forEach(sec => {
    const secDiv = document.createElement('div');
    secDiv.className = 'bp-diff-section';

    const secTitle = document.createElement('div');
    secTitle.className = `bp-diff-sec-title${sec.active ? '' : ' is-inactive'}`;
    secTitle.textContent = sec.title;
    if (!sec.active && sec.inactiveNote) {
      const noteSpan = document.createElement('span');
      noteSpan.className = 'bp-diff-sec-note';
      noteSpan.textContent = sec.inactiveNote;
      secTitle.appendChild(noteSpan);
    }
    secDiv.appendChild(secTitle);

    const grid = document.createElement('div');
    grid.className = 'bp-diff-grid';

    sec.rows.forEach(r => {
      const item = document.createElement('div');
      const cls = ['bp-diff-item'];
      if (r.isDiff) cls.push('is-diff');
      if (r.isLocked && r.active) cls.push('is-locked');
      if (!r.active) cls.push('is-inactive');
      if (r.fullWidth) cls.push('is-full');
      item.className = cls.join(' ');

      const lblSpan = document.createElement('span');
      lblSpan.className = 'bp-lbl';
      lblSpan.textContent = r.label;
      item.appendChild(lblSpan);

      const actWrap = document.createElement('span');
      actWrap.className = 'bp-item-actions';

      if (r.isDiff) {
        const curSpan = document.createElement('span');
        curSpan.className = 'bp-cur';
        curSpan.textContent = r.curText;
        const nextSpan = document.createElement('span');
        nextSpan.className = 'bp-next';
        nextSpan.textContent = `➔ ${r.bpText}`;
        actWrap.append(curSpan, nextSpan);
      } else {
        const sameSpan = document.createElement('span');
        sameSpan.className = 'bp-same';
        sameSpan.textContent = r.curText;
        actWrap.appendChild(sameSpan);
      }

      // 重骰模式：有變更時附 ↺ 還原原值；所有啟用欄位皆附 🔒 留牌鎖定
      if (isReroll) {
        if (r.isDiff && typeof onRevertField === 'function') {
          const revBtn = document.createElement('button');
          revBtn.type = 'button';
          revBtn.className = 'revert-btn';
          revBtn.style.cssText = 'padding:0 5px; font-size:0.82em; line-height:1.35;';
          revBtn.textContent = '↺';
          revBtn.title = tipRevert;
          revBtn.onclick = (e) => { e.stopPropagation(); onRevertField(r.fieldKey); };
          actWrap.appendChild(revBtn);
        }
        if (typeof onToggleLockField === 'function') {
          const lockBtn = document.createElement('button');
          lockBtn.type = 'button';
          lockBtn.className = `bp-lock-btn${(r.isLocked && r.active) ? ' is-locked' : ''}`;
          lockBtn.textContent = (r.isLocked && r.active) ? '🔒' : '🔓';
          lockBtn.disabled = !r.active;
          lockBtn.title = !r.active ? tipInactive : (r.isLocked ? tipHoldUnlock : tipHoldLock);
          lockBtn.onclick = (e) => {
            e.stopPropagation();
            if (r.active) onToggleLockField(r.fieldKey);
          };
          actWrap.appendChild(lockBtn);
        }
      } else {
        // 範本模式：僅對「範本與原值有差異」的啟用項目提供可切換的 🔒 保留原值鈕
        if (r.active && r.hasTemplateDiff && typeof onToggleLockField === 'function') {
          const lockBtn = document.createElement('button');
          lockBtn.type = 'button';
          lockBtn.className = `bp-lock-btn${r.isLocked ? ' is-locked' : ''}`;
          lockBtn.textContent = r.isLocked ? '🔒' : '🔓';
          lockBtn.title = r.isLocked ? tipSkipUnlock : tipSkipLock;
          lockBtn.onclick = (e) => { e.stopPropagation(); onToggleLockField(r.fieldKey); };
          actWrap.appendChild(lockBtn);
        }
      }

      item.appendChild(actWrap);
      grid.appendChild(item);
    });

    secDiv.appendChild(grid);
    container.appendChild(secDiv);
  });

  // ✨ 素質區塊（固定顯示；支援重骰素質開關、單顆 🔒 必留、單顆 ↺ 還原與範本單顆 🔒 保留原值）
  const tWrap = document.createElement('div');
  tWrap.style.cssText = 'margin-top:10px; padding-top:8px; border-top:1px dashed #313244; display:flex; flex-wrap:wrap; align-items:center; gap:6px; font-size:0.82em;';
  if (!applyTalents) tWrap.style.opacity = '0.58';

  const tTitle = document.createElement('span');
  tTitle.style.color = '#a6adc8';
  tTitle.textContent = !applyTalents
    ? `${L('bp.preview.talents')} ${_bpText('bp.preview.sec_skipped_note', '（未勾選，維持現值）')}：`
    : `${L('bp.preview.talents')}：`;
  tWrap.appendChild(tTitle);

  const tName = (id, source = 'bp') => {
    const k = talentPrefix + id;
    let lbl = L(k);
    if ((!lbl || lbl === k) && type === 'hero') {
      const acqK = `hero.talent.acq.${id}`;
      const acqLbl = L(acqK);
      if (acqLbl && acqLbl !== acqK) lbl = acqLbl;
    }
    const baseLbl = (lbl && lbl !== k) ? lbl : id;
    if (type === 'hero' && typeof formatTalentDisplayLabel === 'function') {
      const argVal = source === 'cur' ? (curArgMap.get(id) || '') : getBpArgVal(id);
      if (argVal) return formatTalentDisplayLabel({ id, arg: argVal }, baseLbl);
    }
    return baseLbl;
  };

  const tipTalentHoldLock = _bpText('bp.preview.lock_talent_tip', '鎖定必留：下次重骰會強制保留此素質');
  const tipTalentHoldUnlock = _bpText('bp.preview.unlock_talent_tip', '已鎖定必留（點擊解鎖）');
  const tipTalentRemLock = _bpText('bp.preview.lock_talent_rem_tip', '恢復此素質並鎖定必留（下次重骰不再移除）');
  const tipTalentRevert = _bpText('bp.preview.revert_talent_tip', '點擊還原此素質變更（保持目前狀態）');

  const makeTalentChip = ({ id, text, cls, isLocked = false, showRevert = false, revertIsAdded = false, showLock = false, lockIsRemoved = false }) => {
    const chip = document.createElement('span');
    chip.className = `bp-chip ${cls}${isLocked ? ' is-locked' : ''}`;
    const txt = document.createElement('span');
    txt.className = 'bp-chip-txt';
    txt.textContent = text;
    chip.appendChild(txt);

    if (showRevert && typeof onRevertTalent === 'function') {
      const rb = document.createElement('button');
      rb.type = 'button';
      rb.className = 'bp-chip-act';
      rb.textContent = '↺';
      rb.title = tipTalentRevert;
      rb.onclick = (e) => { e.stopPropagation(); onRevertTalent(id, revertIsAdded); };
      chip.appendChild(rb);
    }

    if (showLock && typeof onToggleLockTalent === 'function') {
      const lb = document.createElement('button');
      lb.type = 'button';
      lb.className = `bp-chip-act${isLocked ? ' is-locked' : ''}`;
      lb.textContent = isLocked ? '🔒' : '🔓';
      if (isReroll) {
        lb.title = isLocked ? tipTalentHoldUnlock : (lockIsRemoved ? tipTalentRemLock : tipTalentHoldLock);
      } else {
        lb.title = isLocked ? tipSkipUnlock : tipSkipLock;
      }
      lb.onclick = (e) => { e.stopPropagation(); onToggleLockTalent(id, lockIsRemoved); };
      chip.appendChild(lb);
    }
    return chip;
  };

  const hasAnyChip = added.length + removed.length + changedArgs.length + skippedChangedArgs.length + kept.length + skippedAdded.length + skippedRemoved.length > 0;
  if (!hasAnyChip) {
    const emptyChip = document.createElement('span');
    emptyChip.className = 'bp-chip empty';
    emptyChip.textContent = L('bp.preview.no_talents');
    tWrap.appendChild(emptyChip);
  } else if (!applyTalents) {
    kept.forEach(id => tWrap.appendChild(makeTalentChip({ id, text: tName(id), cls: 'keep' })));
  } else if (isReroll) {
    added.forEach(id => tWrap.appendChild(makeTalentChip({
      id,
      text: `+ ${tName(id)}`,
      cls: 'add',
      isLocked: Boolean(lockedTalents && lockedTalents.has(id)),
      showRevert: true,
      revertIsAdded: true,
      showLock: true
    })));
    removed.forEach(id => tWrap.appendChild(makeTalentChip({
      id,
      text: `- ${tName(id)}`,
      cls: 'rem',
      isLocked: false,
      showRevert: true,
      revertIsAdded: false,
      showLock: true,
      lockIsRemoved: true
    })));
    kept.forEach(id => tWrap.appendChild(makeTalentChip({
      id,
      text: tName(id),
      cls: 'keep',
      isLocked: Boolean(lockedTalents && lockedTalents.has(id)),
      showLock: true
    })));
  } else {
    // 範本模式：新增／移除／對象變更可切換 🔒 保留原值；已鎖定保留原值者保留顯示以便再點一次取消
    added.forEach(id => tWrap.appendChild(makeTalentChip({
      id, text: `+ ${tName(id, 'bp')}`, cls: 'add', isLocked: false, showLock: true
    })));
    removed.forEach(id => tWrap.appendChild(makeTalentChip({
      id, text: `- ${tName(id, 'cur')}`, cls: 'rem', isLocked: false, showLock: true
    })));
    changedArgs.forEach(id => tWrap.appendChild(makeTalentChip({
      id, text: `${tName(id, 'cur')} ➔ ${tName(id, 'bp')}`, cls: 'mod', isLocked: false, showLock: true
    })));
    skippedChangedArgs.forEach(id => tWrap.appendChild(makeTalentChip({
      id, text: `${tName(id, 'cur')}`, cls: 'keep', isLocked: true, showLock: true
    })));
    skippedAdded.forEach(id => tWrap.appendChild(makeTalentChip({
      id, text: `${tName(id, 'bp')}`, cls: 'keep', isLocked: true, showLock: true
    })));
    skippedRemoved.forEach(id => tWrap.appendChild(makeTalentChip({
      id, text: `${tName(id, 'cur')}`, cls: 'keep', isLocked: true, showLock: true
    })));
    kept.forEach(id => tWrap.appendChild(makeTalentChip({
      id, text: tName(id, 'cur'), cls: 'keep'
    })));
  }

  container.appendChild(tWrap);
  return diffCount;
}
