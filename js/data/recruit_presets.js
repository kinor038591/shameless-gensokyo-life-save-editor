// === 職業介紹所與房客隨機引擎（5 原型、分層獨立素質抽樣、四維浮動與共用五語名稱池） ===
// 調整說明：所有權重皆為「相對權重」，不需湊滿 100；將某項改為 0 或移除即可停用。
// 排除高破壞性素質（night_raid / ply_drink / blackmail），僅保留手動勾選。

const RECRUIT_ARCHETYPE_META = new WeakMap();
const RECRUIT_ROLLED_STATS_META = new WeakMap();
const RECRUIT_SEEN_NAMES = new WeakMap();

// 分層素質池（有效招募／隨機素質，共 8 項；另 3 項高破壞性素質僅供手動稀疏鍵開關）
const RECRUIT_TRAIT_TALENT_KEYS = ["ntr_hobby", "leads", "wants_led"];
const RECRUIT_GROW_TALENT_KEYS = ["grow_charm", "grow_skill", "grow_vitality", "grow_stealth"];
const RECRUIT_SPECIAL_TALENT_KEY = "potent";
const RECRUIT_MANUAL_ONLY_TALENT_KEYS = ["night_raid", "ply_drink", "blackmail"];

const RECRUIT_TALENT_KEYS = [
  ...RECRUIT_TRAIT_TALENT_KEYS,
  ...RECRUIT_GROW_TALENT_KEYS,
  RECRUIT_SPECIAL_TALENT_KEY
];
const RECRUIT_TALENT_KEYS_V14 = RECRUIT_TALENT_KEYS;

function getActiveRecruitTalentKeys() {
  return RECRUIT_TALENT_KEYS;
}

// 預設分層抽樣數量權重
// 性質素質 (3項)：1 個最高、0 個偏低、2 與 3 個極低
const RECRUIT_DEFAULT_TRAIT_COUNT_WEIGHTS = { 0: 20, 1: 68, 2: 10, 3: 2 };
// 成長素質 (4項)：一般原型 1 個最高、0 個次低、2 個偏低，3 與 4 個為 0
const RECRUIT_DEFAULT_GROW_COUNT_WEIGHTS = { 0: 25, 1: 58, 2: 17 };

// 依強度 (power) 對應的四維中心基準值
const POWER_STAT_CENTERS = {
  weak: 24,
  mid: 50,
  strong: 74,
  strongest: 90
};

// 5 組內建原型（4 基本套餐 ＋ 1 特殊項目「潛力成長股」）
const RECRUIT_ARCHETYPES = {
  // 🌱 純愛專一型：偏認真追求、專一、溫柔、偏向單身或文靜／害羞女角
  naive: {
    pattern: { naive: 100 },
    power: { weak: 35, mid: 50, strong: 12, strongest: 3 },
    size: { tiny: 10, small: 45, large: 35, huge: 10 },
    cum_speed: { early: 25, normal: 55, late: 20 },
    axes: {
      taste_trait: { quiet: 50, shy: 35, bold: 15 },
      taste_scene: { single: 60, lonely: 32, taken: 8 },
      approach:    { court: 88, body: 12 },
      keep:        { devoted: 85, harem: 15 },
      stance:      { hide: 60, normal: 35, flaunt: 5 },
      roughness:   { gentle: 70, normal: 25, rough: 5 }
    },
    traitCountWeights: RECRUIT_DEFAULT_TRAIT_COUNT_WEIGHTS,
    traitTalents: { wants_led: 55, leads: 32, ntr_hobby: 13 },
    growCountWeights: RECRUIT_DEFAULT_GROW_COUNT_WEIGHTS,
    growTalents: { grow_vitality: 30, grow_charm: 26, grow_skill: 24, grow_stealth: 20 },
    potentChance: 0.05,
    statOffsets: { charm: 0, skill: 0, vitality: 6, stealth: -4 }
  },

  // 🥂 輕浮後宮型：偏後宮、魅力與性技突出，偏好怕寂寞或已有戀人的對象
  chara: {
    pattern: { chara: 100 },
    power: { weak: 10, mid: 45, strong: 35, strongest: 10 },
    size: { tiny: 5, small: 28, large: 50, huge: 17 },
    cum_speed: { early: 20, normal: 50, late: 30 },
    axes: {
      taste_trait: { quiet: 20, shy: 35, bold: 45 },
      taste_scene: { single: 18, lonely: 42, taken: 40 },
      approach:    { court: 45, body: 55 },
      keep:        { devoted: 12, harem: 88 },
      stance:      { hide: 33, normal: 33, flaunt: 33 },
      roughness:   { gentle: 35, normal: 50, rough: 15 }
    },
    traitCountWeights: RECRUIT_DEFAULT_TRAIT_COUNT_WEIGHTS,
    traitTalents: { leads: 44, ntr_hobby: 38, wants_led: 18 },
    growCountWeights: RECRUIT_DEFAULT_GROW_COUNT_WEIGHTS,
    growTalents: { grow_charm: 38, grow_skill: 32, grow_stealth: 18, grow_vitality: 12 },
    potentChance: 0.08,
    statOffsets: { charm: 14, skill: 8, vitality: -4, stealth: 4 }
  },

  // 🔥 肉體強勢型：高強度、大尺寸、從身體開始與激烈玩法，體力明顯偏高
  pushy: {
    pattern: { pushy: 100 },
    power: { weak: 3, mid: 17, strong: 50, strongest: 30 },
    size: { tiny: 2, small: 13, large: 48, huge: 37 },
    cum_speed: { early: 10, normal: 42, late: 48 },
    axes: {
      taste_trait: { quiet: 22, shy: 25, bold: 53 },
      taste_scene: { single: 10, lonely: 30, taken: 60 },
      approach:    { court: 20, body: 80 },
      keep:        { devoted: 22, harem: 78 },
      stance:      { hide: 5, normal: 35, flaunt: 60 },
      roughness:   { gentle: 10, normal: 32, rough: 58 }
    },
    traitCountWeights: RECRUIT_DEFAULT_TRAIT_COUNT_WEIGHTS,
    traitTalents: { leads: 58, ntr_hobby: 34, wants_led: 8 },
    growCountWeights: RECRUIT_DEFAULT_GROW_COUNT_WEIGHTS,
    growTalents: { grow_vitality: 38, grow_skill: 26, grow_stealth: 20, grow_charm: 16 },
    potentChance: 0.14,
    statOffsets: { charm: -4, skill: 6, vitality: 16, stealth: -4 }
  },

  // 🎀 溫柔男娘型：偏小尺寸、溫柔、想被主導；體力偏低但魅力與隱密突出
  femboy: {
    pattern: { femboy: 100 },
    power: { weak: 30, mid: 45, strong: 20, strongest: 5 },
    size: { tiny: 40, small: 42, large: 14, huge: 4 },
    cum_speed: { early: 30, normal: 50, late: 20 },
    axes: {
      taste_trait: { quiet: 52, shy: 33, bold: 15 },
      taste_scene: { single: 35, lonely: 45, taken: 20 },
      approach:    { court: 55, body: 45 },
      keep:        { devoted: 40, harem: 60 },
      stance:      { hide: 35, normal: 60, flaunt: 5 },
      roughness:   { gentle: 72, normal: 23, rough: 5 }
    },
    traitCountWeights: RECRUIT_DEFAULT_TRAIT_COUNT_WEIGHTS,
    traitTalents: { wants_led: 68, ntr_hobby: 22, leads: 10 },
    growCountWeights: RECRUIT_DEFAULT_GROW_COUNT_WEIGHTS,
    growTalents: { grow_charm: 36, grow_stealth: 32, grow_skill: 24, grow_vitality: 8 },
    potentChance: 0.04,
    statOffsets: { charm: 12, skill: 4, vitality: -16, stealth: 12 }
  },

  // 📈 潛力成長股（特殊項目）：偏向樸素／男娘、較差開場條件與偏低四維，但保底 3～4 項成長素質
  grower: {
    pattern: { naive: 48, femboy: 34, chara: 12, pushy: 6 },
    power: { weak: 65, mid: 30, strong: 5, strongest: 0 },
    size: { tiny: 38, small: 44, large: 14, huge: 4 },
    cum_speed: { early: 58, normal: 34, late: 8 },
    axes: {
      taste_trait: { quiet: 45, shy: 40, bold: 15 },
      taste_scene: { single: 45, lonely: 40, taken: 15 },
      approach:    { court: 68, body: 32 },
      keep:        { devoted: 58, harem: 42 },
      stance:      { hide: 15, normal: 70, flaunt: 15 },
      roughness:   { gentle: 50, normal: 40, rough: 10 }
    },
    traitCountWeights: { 0: 35, 1: 55, 2: 8, 3: 2 },
    traitTalents: { wants_led: 52, ntr_hobby: 26, leads: 22 },
    growCountWeights: { 3: 75, 4: 25 },
    growTalents: { grow_charm: 25, grow_skill: 25, grow_vitality: 25, grow_stealth: 25 },
    potentChance: 0.03,
    statOffsets: { charm: -12, skill: -12, vitality: -12, stealth: -8 },
    openingPenalty: { money: 140, mood: 42 }
  }
};

function getAvailableRecruitArchetypeKeys() {
  return Object.keys(RECRUIT_ARCHETYPES);
}

// ==========================================
// 權重抽樣與四維常態擾動工具
// ==========================================
function pickWeighted(weightMap) {
  const entries = Object.entries(weightMap || {}).filter(([, w]) => Number(w) > 0);
  if (entries.length === 0) return null;
  const total = entries.reduce((sum, [, w]) => sum + Number(w), 0);
  let r = Math.random() * total;
  for (const [k, w] of entries) {
    r -= Number(w);
    if (r <= 0) return k;
  }
  return entries[entries.length - 1][0];
}

function pickWeightedMulti(weightMap, count) {
  const pool = Object.entries(weightMap || {})
    .filter(([, w]) => Number(w) > 0)
    .map(([k, w]) => [k, Number(w)]);
  const picked = [];
  const target = Math.min(Math.max(0, Number(count) || 0), pool.length);
  for (let i = 0; i < target; i++) {
    const total = pool.reduce((sum, [, w]) => sum + w, 0);
    let r = Math.random() * total;
    let idx = pool.length - 1;
    for (let j = 0; j < pool.length; j++) {
      r -= pool[j][1];
      if (r <= 0) { idx = j; break; }
    }
    picked.push(pool[idx][0]);
    pool.splice(idx, 1);
  }
  return picked;
}

// 依強度 (power) 與原型生成帶個性偏移與稀有機率反差的四維數值
function rollManFourStats(power = 'mid', archKey = 'naive') {
  const center = POWER_STAT_CENTERS[power] ?? 50;
  const spec = RECRUIT_ARCHETYPES[archKey];
  const offsets = spec?.statOffsets || { charm: 0, skill: 0, vitality: 0, stealth: 0 };
  const isChaos = archKey === 'chaos';

  const rollOne = (off) => {
    if (isChaos) {
      const spread = (Math.random() + Math.random() - 1) * 26;
      return Math.max(5, Math.min(100, Math.round(center + spread)));
    }
    // 三重均勻相加近似常態分佈（範圍約 [-1.5, +1.5]，集中於中心）
    const bell = (Math.random() + Math.random() + Math.random() - 1.5);
    let val = center + (Number(off) || 0) + bell * 12;
    // 極低機率（4%）觸發反差偏移，允許偶爾出現意外特化（例如體力極高的男娘）
    if (Math.random() < 0.04) {
      val += (Math.random() < 0.5 ? -1 : 1) * (18 + Math.random() * 14);
    }
    return Math.max(5, Math.min(100, Math.round(val)));
  };

  return {
    charm: rollOne(offsets.charm),
    skill: rollOne(offsets.skill),
    vitality: rollOne(offsets.vitality),
    stealth: rollOne(offsets.stealth)
  };
}

// ==========================================
// 生成候選人／房客設定檔與原地重骰
// ==========================================
function generateRecruitProfile(mode = 'random_archetype', options = {}) {
  const { name = '' } = options;
  const isChaos = (mode === 'chaos');
  const uniform = (arr) => Object.fromEntries(arr.map(k => [k, 1]));

  let spec = null;
  let rolledKey = 'chaos';

  if (isChaos) {
    spec = {
      pattern: uniform(["naive", "chara", "pushy", "femboy"]),
      power: uniform(["weak", "mid", "strong", "strongest"]),
      size: uniform(["tiny", "small", "large", "huge"]),
      cum_speed: uniform(["early", "normal", "late"]),
      axes: {
        taste_trait: uniform(["quiet", "shy", "bold"]),
        taste_scene: uniform(["single", "lonely", "taken"]),
        approach:    uniform(["court", "body"]),
        keep:        uniform(["devoted", "harem"]),
        stance:      uniform(["hide", "normal", "flaunt"]),
        roughness:   uniform(["gentle", "normal", "rough"])
      },
      traitCountWeights: RECRUIT_DEFAULT_TRAIT_COUNT_WEIGHTS,
      traitTalents: uniform(RECRUIT_TRAIT_TALENT_KEYS),
      growCountWeights: RECRUIT_DEFAULT_GROW_COUNT_WEIGHTS,
      growTalents: uniform(RECRUIT_GROW_TALENT_KEYS),
      potentChance: 0.08
    };
  } else {
    const archKeys = getAvailableRecruitArchetypeKeys();
    const chosenKey = RECRUIT_ARCHETYPES[mode]
      ? mode
      : archKeys[Math.floor(Math.random() * archKeys.length)];
    spec = RECRUIT_ARCHETYPES[chosenKey];
    rolledKey = chosenKey;
  }

  // 分層獨立抽樣：性質素質 ＋ 成長素質 ＋ 精力強獨立檢定
  const traitCount = Number(pickWeighted(spec.traitCountWeights || RECRUIT_DEFAULT_TRAIT_COUNT_WEIGHTS)) || 0;
  const growCount = Number(pickWeighted(spec.growCountWeights || RECRUIT_DEFAULT_GROW_COUNT_WEIGHTS)) || 0;

  const chosenTalents = new Set([
    ...pickWeightedMulti(spec.traitTalents, traitCount),
    ...pickWeightedMulti(spec.growTalents, growCount)
  ]);
  if (Math.random() < (Number(spec.potentChance) || 0)) {
    chosenTalents.add(RECRUIT_SPECIAL_TALENT_KEY);
  }

  const rolledPower = pickWeighted(spec.power) || "mid";
  const axesObj = {
    approach:    pickWeighted(spec.axes.approach)    || "court",
    keep:        pickWeighted(spec.axes.keep)        || "harem",
    roughness:   pickWeighted(spec.axes.roughness)   || "normal",
    stance:      pickWeighted(spec.axes.stance)      || "normal",
    taste_scene: pickWeighted(spec.axes.taste_scene) || "lonely",
    taste_trait: pickWeighted(spec.axes.taste_trait) || "quiet"
  };

  const profile = {
    axes: axesObj,
    cum_speed: pickWeighted(spec.cum_speed) || "normal",
    name: name,
    pattern: pickWeighted(spec.pattern) || "naive",
    power: rolledPower,
    size: pickWeighted(spec.size) || "small"
  };

  RECRUIT_TALENT_KEYS.forEach(tKey => {
    profile[tKey] = chosenTalents.has(tKey);
  });

  RECRUIT_ARCHETYPE_META.set(profile, rolledKey);
  // 附帶快取四維與開場條件（存於 WeakMap，不汙染職業介紹所存檔 JSON 結構）
  RECRUIT_ROLLED_STATS_META.set(profile, {
    ...rollManFourStats(rolledPower, rolledKey),
    openingPenalty: spec.openingPenalty || null
  });
  return profile;
}

// 原地重骰候選人：覆寫核心欄位與 8 項常規招募素質、清除 3 項高破壞性手動素質，保留其餘未知鍵（銜接正式版防呆）
function rerollRecruitCandidateInPlace(cand, mode = 'random_archetype') {
  if (!cand || typeof cand !== 'object') {
    return generateRecruitProfile(mode);
  }
  const nextCand = generateRecruitProfile(mode, { name: cand.name || '' });

  cand.pattern = nextCand.pattern;
  cand.power = nextCand.power;
  cand.size = nextCand.size;
  cand.cum_speed = nextCand.cum_speed;
  cand.axes = { ...nextCand.axes };

  RECRUIT_TALENT_KEYS.forEach(tKey => {
    cand[tKey] = Boolean(nextCand[tKey]);
  });
  RECRUIT_MANUAL_ONLY_TALENT_KEYS.forEach(tKey => {
    if (Object.prototype.hasOwnProperty.call(cand, tKey)) {
      delete cand[tKey];
    }
  });

  const nextArch = RECRUIT_ARCHETYPE_META.get(nextCand);
  if (nextArch !== undefined) RECRUIT_ARCHETYPE_META.set(cand, nextArch);
  const nextStats = RECRUIT_ROLLED_STATS_META.get(nextCand);
  if (nextStats !== undefined) RECRUIT_ROLLED_STATS_META.set(cand, nextStats);

  return cand;
}

// ==========================================
// 共用五語系房客／招募隨機姓名池與雙向撞名檢查（供職業介紹所、房客設計表、新增房客、重骰彈窗共用）
// ==========================================
function pickRandomRecruitName(currentRecruits = [], rootObj = null) {
  const poolStr = L('recruit.name_pool');
  const pool = (poolStr && poolStr !== 'recruit.name_pool')
    ? poolStr.split(',').map(s => s.trim()).filter(Boolean)
    : [];
  const fallbackBase = L('recruit.default_name');
  const root = rootObj || (typeof saveData !== 'undefined' ? saveData : null);
  const savedRecruits = Array.isArray(root?.flags?.recruits?.men) ? root.flags.recruits.men : [];

  const used = new Set([
    root?.pc?.name,
    ...Object.values(root?.men || {}).map(m => m?.name),
    ...savedRecruits.map(r => r?.name),
    ...(Array.isArray(currentRecruits) ? currentRecruits : []).map(r => (typeof r === 'string' ? r : r?.name))
  ].map(n => String(n || '').trim()).filter(Boolean));

  const available = pool.filter(n => !used.has(n));
  if (available.length > 0) {
    return available[Math.floor(Math.random() * available.length)];
  }

  const base = pool.length > 0 ? pool[Math.floor(Math.random() * pool.length)] : fallbackBase;
  let idx = 2;
  while (used.has(`${base} ${idx}`)) idx++;
  return `${base} ${idx}`;
}

function pickNextShuffleName(cand, currentRecruits = [], rootObj = null) {
  const poolStr = L('recruit.name_pool');
  const pool = (poolStr && poolStr !== 'recruit.name_pool')
    ? poolStr.split(',').map(s => s.trim()).filter(Boolean)
    : [];
  const root = rootObj || (typeof saveData !== 'undefined' ? saveData : null);
  const savedRecruits = Array.isArray(root?.flags?.recruits?.men) ? root.flags.recruits.men : [];

  const otherUsed = new Set([
    root?.pc?.name,
    ...Object.values(root?.men || {}).map(m => m?.name),
    ...savedRecruits.filter(r => r !== cand).map(r => r?.name),
    ...(Array.isArray(currentRecruits) ? currentRecruits : [])
      .filter(r => r !== cand)
      .map(r => (typeof r === 'string' ? r : r?.name))
  ].map(n => String(n || '').trim()).filter(Boolean));

  let seen = RECRUIT_SEEN_NAMES.get(cand);
  if (!seen) {
    seen = new Set();
    RECRUIT_SEEN_NAMES.set(cand, seen);
  }
  if (cand?.name) seen.add(String(cand.name).trim());

  let available = pool.filter(n => !otherUsed.has(n) && !seen.has(n));

  // 洗牌袋看過一輪後清空重洗（僅排除目前名字避免立刻抽回）
  if (available.length === 0) {
    seen.clear();
    if (cand?.name) seen.add(String(cand.name).trim());
    available = pool.filter(n => !otherUsed.has(n) && n !== String(cand?.name || '').trim());
  }

  if (available.length > 0) {
    const picked = available[Math.floor(Math.random() * available.length)];
    seen.add(picked);
    return picked;
  }
  return pickRandomRecruitName(currentRecruits, root);
}

// 雙向撞名檢查：統一比對主角、全部房客與全部職業介紹所候選人，回傳衝突對象文案清單
function getActorNameCollisions(rawName, options = {}) {
  const {
    excludePc = false,
    excludeManKey = null,
    excludeRecruitIdx = -1,
    excludeRecruitObj = null,
    recruitList = null,
    root = null
  } = options || {};
  const name = String(rawName || '').trim();
  if (!name) return [];

  const effRoot = root || (typeof saveData !== 'undefined' ? saveData : null);
  const hits = [];
  if (!excludePc && String(effRoot?.pc?.name || '').trim() === name) {
    hits.push(L('recruit.dup_pc'));
  }
  Object.entries(effRoot?.men || {}).forEach(([mKey, m]) => {
    if (excludeManKey && mKey === excludeManKey) return;
    if (String(m?.name || '').trim() === name) {
      hits.push(L('recruit.dup_man', { name: m.name }));
    }
  });
  const recArr = Array.isArray(recruitList)
    ? recruitList
    : (Array.isArray(effRoot?.flags?.recruits?.men) ? effRoot.flags.recruits.men : []);
  recArr.forEach((r, i) => {
    if (i === excludeRecruitIdx || (excludeRecruitObj && r === excludeRecruitObj)) return;
    if (String(r?.name || '').trim() === name) {
      hits.push(L('recruit.dup_cand', { idx: i + 1 }));
    }
  });
  return hits;
}
