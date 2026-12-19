// === 女主角單一事實來源註冊表（v4.10 Batch 1A+1B：集中管理排序、色碼、自宅、日薪、喜愛禮物、開局範本、體驗版白名單與預設同性親密度） ===

const HEROINE_REGISTRY = [
  {
    id: 'reimu',
    color: '#f38ba8',
    defaultHomeRoom: 'shrine_reimu',
    dailyWage: 10,
    favoriteGifts: ['yokan', 'tea'],
    demoIntimacy: true,
    defaultNewManSide: { affection: 5, mood: 50 },
    defaultPreset: {
      fertility: 'normal',
      traits: { chastity: 'lover_only', fickleness: 'devoted', initiative: 'passive', jealousy: 'jealous', libido: 'modest', loneliness: 'fine', sensitivity: 'slightly_dull', shyness: 'normal', sociability: 'aloof' },
      talents: ['drinker', 'strong_drinker', 'money_weak']
    }
  },
  {
    id: 'marisa',
    color: '#f9e2af',
    defaultHomeRoom: 'forest_marisa',
    dailyWage: 12,
    favoriteGifts: ['mushroom', 'book'],
    demoIntimacy: true,
    defaultNewManSide: { affection: 15, mood: 60 },
    defaultPreset: {
      fertility: 'normal',
      traits: { chastity: 'lover_only', fickleness: 'careful', initiative: 'active', jealousy: 'easygoing', libido: 'high', loneliness: 'lonely', sensitivity: 'sensitive', shyness: 'normal', sociability: 'outgoing' },
      talents: ['flirty', 'night_owl']
    }
  },
  {
    id: 'sanae',
    color: '#a6e3a1',
    defaultHomeRoom: 'mountain_sanae',
    dailyWage: 25,
    favoriteGifts: ['manju', 'ribbon'],
    demoIntimacy: true,
    defaultNewManSide: { affection: 20, mood: 60 },
    defaultPreset: {
      fertility: 'normal',
      traits: { chastity: 'moody', fickleness: 'fickle', initiative: 'active', jealousy: 'easygoing', libido: 'high', loneliness: 'needy', sensitivity: 'sensitive', shyness: 'bold', sociability: 'sociable' },
      talents: ['temperamental', 'guiltless', 'danger_heat']
    }
  },
  {
    id: 'sakuya',
    color: '#89dceb',
    defaultHomeRoom: 'scarlet_sakuya',
    dailyWage: 50,
    favoriteGifts: ['black_tea', 'ribbon'],
    demoIntimacy: true,
    defaultNewManSide: { affection: 5, mood: 50 },
    defaultPreset: {
      fertility: 'normal',
      traits: { chastity: 'cautious', fickleness: 'devoted', initiative: 'passive', jealousy: 'jealous', libido: 'low', loneliness: 'sometimes', sensitivity: 'slightly_dull', shyness: 'shy', sociability: 'reserved' },
      talents: ['cool', 'serious']
    }
  },
  {
    id: 'yukari',
    color: '#b496f0',
    defaultHomeRoom: 'mayohiga_yukari',
    dailyWage: 60,
    favoriteGifts: ['black_tea', 'fine_sake'],
    demoIntimacy: false,
    defaultNewManSide: { affection: 0, mood: 50 },
    defaultPreset: {
      fertility: 'normal',
      traits: { chastity: 'loose', fickleness: 'devoted', initiative: 'active', jealousy: 'indifferent', libido: 'high', loneliness: 'fine', sensitivity: 'slightly_dull', shyness: 'bold', sociability: 'aloof' },
      talents: ['leads', 'night_owl', 'guiltless']
    }
  },
  {
    id: 'ran',
    color: '#d8b888',
    defaultHomeRoom: 'mayohiga_ran',
    dailyWage: 35,
    favoriteGifts: ['tea', 'aburaage'],
    demoIntimacy: false,
    defaultNewManSide: { affection: 5, mood: 50 },
    defaultPreset: {
      fertility: 'normal',
      traits: { chastity: 'lover_only', fickleness: 'devoted', initiative: 'passive', jealousy: 'easygoing', libido: 'high', loneliness: 'sometimes', sensitivity: 'sensitive', shyness: 'shy', sociability: 'reserved' },
      talents: ['serves', 'solo_prone', 'cool'],
      talentArgs: { serves: 'yukari' }
    }
  },
  {
    id: 'alice',
    color: '#94a3f8',
    defaultHomeRoom: 'forest_alice',
    dailyWage: 22,
    favoriteGifts: ['cloth', 'black_tea'],
    demoIntimacy: false,
    defaultNewManSide: { affection: 5, mood: 50 },
    defaultPreset: {
      fertility: 'normal',
      traits: { chastity: 'lover_only', fickleness: 'careful', initiative: 'modest', jealousy: 'possessive', libido: 'modest', loneliness: 'needy', sensitivity: 'sensitive', shyness: 'normal', sociability: 'reserved' },
      talents: ['dependent', 'crybaby', 'shy_stranger']
    }
  },
  {
    id: 'kasen',
    color: '#e8a8d4',
    defaultHomeRoom: 'shrine_kasen',
    dailyWage: 20,
    favoriteGifts: ['manju', 'peach'],
    demoIntimacy: false,
    defaultNewManSide: { affection: 10, mood: 50 },
    defaultPreset: {
      fertility: 'normal',
      traits: { chastity: 'cautious', fickleness: 'careful', initiative: 'modest', jealousy: 'easygoing', libido: 'modest', loneliness: 'sometimes', sensitivity: 'very_sensitive', shyness: 'shy', sociability: 'sociable' },
      talents: ['pushover', 'sensitive_breast', 'wants_led', 'serious']
    }
  },
  {
    id: 'keine',
    color: '#86ccc6',
    defaultHomeRoom: 'village_keine',
    dailyWage: 30,
    favoriteGifts: ['book', 'tea'],
    demoIntimacy: false,
    defaultNewManSide: { affection: 15, mood: 50 },
    defaultPreset: {
      fertility: 'normal',
      traits: { chastity: 'lover_only', fickleness: 'careful', initiative: 'modest', jealousy: 'jealous', libido: 'modest', loneliness: 'sometimes', sensitivity: 'slightly_dull', shyness: 'normal', sociability: 'sociable' },
      talents: ['serious', 'motherly']
    }
  },
  {
    id: 'mokou',
    color: '#f09c76',
    defaultHomeRoom: 'village_mokou',
    dailyWage: 12,
    favoriteGifts: ['fine_sake', 'bamboo_shoot'],
    demoIntimacy: false,
    defaultNewManSide: { affection: 5, mood: 50 },
    defaultPreset: {
      fertility: 'normal',
      traits: { chastity: 'moody', fickleness: 'easy', initiative: 'modest', jealousy: 'indifferent', libido: 'high', loneliness: 'lonely', sensitivity: 'sensitive', shyness: 'bold', sociability: 'aloof' },
      talents: ['drifter', 'drinker', 'wants_led', 'money_weak']
    }
  },
  {
    id: 'nitori',
    color: '#74c7ec',
    defaultHomeRoom: 'mountain_nitori',
    dailyWage: 40,
    favoriteGifts: ['cucumber', 'gear'],
    demoIntimacy: false,
    defaultNewManSide: { affection: 0, mood: 50 },
    defaultPreset: {
      fertility: 'normal',
      traits: { chastity: 'lover_only', fickleness: 'devoted', initiative: 'active', jealousy: 'easygoing', libido: 'modest', loneliness: 'fine', sensitivity: 'sensitive', shyness: 'shy', sociability: 'sociable' },
      talents: ['night_owl', 'money_weak']
    }
  },
  {
    id: 'meiling',
    color: '#6bc297',
    defaultHomeRoom: 'scarlet_meiling',
    dailyWage: 22,
    favoriteGifts: ['manju', 'flowers'],
    demoIntimacy: false,
    defaultNewManSide: { affection: 15, mood: 50 },
    defaultPreset: {
      fertility: 'normal',
      traits: { chastity: 'moody', fickleness: 'devoted', initiative: 'passive', jealousy: 'indifferent', libido: 'insatiable', loneliness: 'fine', sensitivity: 'dull', shyness: 'normal', sociability: 'sociable' },
      talents: ['flirty', 'sensitive_pussy', 'strong_drinker']
    }
  }
];

const HEROINE_REGISTRY_BY_ID = Object.fromEntries(
  HEROINE_REGISTRY.map(entry => [entry.id, entry])
);

// 12×12 開局非 50 預設同性親密度（其餘配對皆預設 50）
const HEROINE_DEFAULT_INTIMACY_PAIRS = [
  ['keine',  'mokou',   90],
  ['ran',    'yukari',  90],
  ['reimu',  'marisa',  70],
  ['reimu',  'yukari',  70],
  ['reimu',  'kasen',   70],
  ['marisa', 'alice',   70],
  ['marisa', 'nitori',  70],
  ['sanae',  'nitori',  70],
  ['sakuya', 'meiling', 70],
  ['reimu',  'sanae',   30],
  ['marisa', 'meiling', 30]
];

const _HEROINE_DEFAULT_INTIMACY_LOOKUP = (() => {
  const map = {};
  HEROINE_DEFAULT_INTIMACY_PAIRS.forEach(([a, b, val]) => {
    map[`${a}|${b}`] = val;
    map[`${b}|${a}`] = val;
  });
  return map;
})();

const _UNKNOWN_HEROINE_META_CACHE = {};

function _hslToHex(h, s, l) {
  const sat = s / 100;
  const lig = l / 100;
  const c = (1 - Math.abs(2 * lig - 1)) * sat;
  const hp = ((h % 360) + 360) % 360 / 60;
  const x = c * (1 - Math.abs((hp % 2) - 1));
  let r1 = 0, g1 = 0, b1 = 0;
  if (hp < 1)      { r1 = c; g1 = x; b1 = 0; }
  else if (hp < 2) { r1 = x; g1 = c; b1 = 0; }
  else if (hp < 3) { r1 = 0; g1 = c; b1 = x; }
  else if (hp < 4) { r1 = 0; g1 = x; b1 = c; }
  else if (hp < 5) { r1 = x; g1 = 0; b1 = c; }
  else             { r1 = c; g1 = 0; b1 = x; }
  const m = lig - c / 2;
  const toHex = (v) => Math.max(0, Math.min(255, Math.round((v + m) * 255))).toString(16).padStart(2, '0');
  return `#${toHex(r1)}${toHex(g1)}${toHex(b1)}`;
}

// 未知新女角之決定性高對比粉彩色碼（固定輸出 7 碼 #rrggbb，相容 HEX 透明尾碼拼接如 `${color}33`）
function _computeFallbackHeroineColor(id) {
  const str = String(id || 'heroine');
  let hash = 2166136261;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const u = hash >>> 0;
  const hue = (u * 137) % 360;
  const sat = 64 + (u % 14); // 64% ~ 77%
  const lig = 72 + ((u >>> 8) % 8); // 72% ~ 79%（深色背景高可讀性）
  return _hslToHex(hue, sat, lig);
}

function isKnownHeroineId(id) {
  return Boolean(id && Object.prototype.hasOwnProperty.call(HEROINE_REGISTRY_BY_ID, id));
}

function getHeroineRegistryList() {
  return HEROINE_REGISTRY;
}

function getHeroineMeta(id) {
  const key = String(id || '').trim();
  if (!key) {
    return {
      id: '',
      color: '#cdd6f4',
      defaultHomeRoom: '',
      dailyWage: 0,
      favoriteGifts: [],
      demoIntimacy: false,
      defaultNewManSide: { affection: 5, mood: 50 },
      defaultPreset: null,
      isUnknown: true
    };
  }
  if (Object.prototype.hasOwnProperty.call(HEROINE_REGISTRY_BY_ID, key)) {
    return HEROINE_REGISTRY_BY_ID[key];
  }
  if (!_UNKNOWN_HEROINE_META_CACHE[key]) {
    _UNKNOWN_HEROINE_META_CACHE[key] = {
      id: key,
      color: _computeFallbackHeroineColor(key),
      defaultHomeRoom: '',
      dailyWage: 0,
      favoriteGifts: [],
      demoIntimacy: false,
      defaultNewManSide: { affection: 5, mood: 50 },
      defaultPreset: null,
      isUnknown: true
    };
  }
  return _UNKNOWN_HEROINE_META_CACHE[key];
}

function getHeroineColor(id) {
  return getHeroineMeta(id).color;
}

// 取得全部女角 ID：依註冊表固定排序，並自動補入存檔中可能出現之未知新女角 ID
// opts.presentOnly = true 時僅回傳 saveRoot.heroines 中實際存在的女角
function getAllHeroineIds(saveRoot = null, opts = null) {
  const root = saveRoot || (typeof saveData !== 'undefined' ? saveData : null);
  const saveHeroines = (root && root.heroines && typeof root.heroines === 'object') ? root.heroines : null;
  const presentOnly = Boolean(opts && opts.presentOnly);

  const ids = [];
  const seen = new Set();

  HEROINE_REGISTRY.forEach(entry => {
    if (presentOnly && saveHeroines && !Object.prototype.hasOwnProperty.call(saveHeroines, entry.id)) {
      return;
    }
    ids.push(entry.id);
    seen.add(entry.id);
  });

  if (saveHeroines) {
    Object.keys(saveHeroines).forEach(k => {
      if (k && !seen.has(k)) {
        ids.push(k);
        seen.add(k);
      }
    });
  }

  return ids;
}

function getHeroineColorMap(saveRoot = null) {
  const ids = getAllHeroineIds(saveRoot);
  const map = {};
  ids.forEach(id => {
    map[id] = getHeroineColor(id);
  });
  return map;
}

function getDemoIntimacyWhitelist() {
  return HEROINE_REGISTRY.filter(entry => entry.demoIntimacy).map(entry => entry.id);
}

function getHeroineDefaultHomeRoomMap() {
  return Object.fromEntries(
    HEROINE_REGISTRY.map(entry => [entry.id, entry.defaultHomeRoom])
  );
}

function getHeroineDailyIncomeMap() {
  return Object.fromEntries(
    HEROINE_REGISTRY.map(entry => [entry.id, entry.dailyWage])
  );
}

function getHeroineFavoriteGiftsMap() {
  return Object.fromEntries(
    HEROINE_REGISTRY.map(entry => [entry.id, [...entry.favoriteGifts]])
  );
}

function getDefaultIntimacyBetween(a, b) {
  if (!a || !b || a === b) return null;
  const key = `${a}|${b}`;
  return Object.prototype.hasOwnProperty.call(_HEROINE_DEFAULT_INTIMACY_LOOKUP, key)
    ? _HEROINE_DEFAULT_INTIMACY_LOOKUP[key]
    : 50;
}

function getHeroineDefaultPreset(id) {
  const meta = getHeroineMeta(id);
  if (!meta || !meta.defaultPreset) return null;
  return JSON.parse(JSON.stringify(meta.defaultPreset));
}

function getHeroineDefaultPresetsMap() {
  const map = {};
  HEROINE_REGISTRY.forEach(entry => {
    if (entry.defaultPreset) {
      map[entry.id] = JSON.parse(JSON.stringify(entry.defaultPreset));
    }
  });
  return map;
}

function getHeroineDefaultNewManSide(id) {
  const meta = getHeroineMeta(id);
  const side = meta && meta.defaultNewManSide ? meta.defaultNewManSide : { affection: 5, mood: 50 };
  return { affection: Number(side.affection ?? 5), mood: Number(side.mood ?? 50) };
}

function getHeroineDefaultNewManSideMap() {
  return Object.fromEntries(
    HEROINE_REGISTRY.map(entry => [
      entry.id,
      entry.defaultNewManSide
        ? { affection: Number(entry.defaultNewManSide.affection ?? 5), mood: Number(entry.defaultNewManSide.mood ?? 50) }
        : { affection: 5, mood: 50 }
    ])
  );
}
