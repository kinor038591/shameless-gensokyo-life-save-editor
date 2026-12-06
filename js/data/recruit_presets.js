// === 仲介所招募候選人：權重原型設定檔與隨機生成器 ===
// 調整說明：所有權重皆為「相對權重」，不需湊滿 100；將某項改為 0 或移除即可停用。
const RECRUIT_ARCHETYPE_META = new WeakMap();

const RECRUIT_TALENT_KEYS = [
  "womanizer", "buys_sex", "ntr_hobby",
  "lend_demand", "leads", "wants_led", "backs_off", "elope",
  "grow_charm", "grow_stealth", "grow_vitality", "grow_skill", "potent"
];

// v0.14 現行招募有效素質（移除已由新軸接管的 5 項舊行為素質）
const RECRUIT_TALENT_KEYS_V14 = [
  "ntr_hobby", "leads", "wants_led",
  "grow_charm", "grow_stealth", "grow_vitality", "grow_skill", "potent"
];

function getActiveRecruitTalentKeys(v14Mode = (typeof isV14Save === 'function' && isV14Save())) {
  return v14Mode ? RECRUIT_TALENT_KEYS_V14 : RECRUIT_TALENT_KEYS;
}

function getAvailableRecruitArchetypeKeys(v14Mode = (typeof isV14Save === 'function' && isV14Save())) {
  return Object.keys(RECRUIT_ARCHETYPES).filter(k => !(v14Mode && k === 'futanari'));
}

// v0.14 原型專屬 6 軸權重（未列出者自動以合理預設回退）
const RECRUIT_V14_AXES = {
  naive:          { taste_trait: { quiet: 50, shy: 35, bold: 15 }, taste_scene: { single: 55, lonely: 35, taken: 10 }, approach: { court: 85, body: 15 }, keep: { devoted: 80, harem: 20 }, stance: { normal: 100 } },
  chara:          { taste_trait: { quiet: 20, shy: 35, bold: 45 }, taste_scene: { single: 20, lonely: 40, taken: 40 }, approach: { court: 50, body: 50 }, keep: { devoted: 15, harem: 85 }, stance: { normal: 100 } },
  pushy:          { taste_trait: { quiet: 25, shy: 25, bold: 50 }, taste_scene: { single: 10, lonely: 30, taken: 60 }, approach: { court: 25, body: 75 }, keep: { devoted: 25, harem: 75 }, stance: { normal: 100 } },
  femboy:         { taste_trait: { quiet: 55, shy: 30, bold: 15 }, taste_scene: { single: 35, lonely: 45, taken: 20 }, approach: { court: 45, body: 55 }, keep: { devoted: 35, harem: 65 }, stance: { normal: 100 } },
  ntr_specialist: { taste_trait: { quiet: 25, shy: 25, bold: 50 }, taste_scene: { single: 0,  lonely: 15, taken: 85 }, approach: { court: 40, body: 60 }, keep: { devoted: 10, harem: 90 }, stance: { normal: 100 } },
  grower:         { taste_trait: { quiet: 35, shy: 35, bold: 30 }, taste_scene: { single: 35, lonely: 40, taken: 25 }, approach: { court: 65, body: 35 }, keep: { devoted: 50, harem: 50 }, stance: { normal: 100 } },
  sugar_daddy:    { taste_trait: { quiet: 45, shy: 35, bold: 20 }, taste_scene: { single: 25, lonely: 50, taken: 25 }, approach: { court: 20, body: 80 }, keep: { devoted: 30, harem: 70 }, stance: { normal: 100 } }
};

// 預設抽取素質數量權重（1～4 個，偏向 2～3 個）
const RECRUIT_DEFAULT_TALENT_COUNT_WEIGHTS = { 1: 5, 2: 10, 3: 40, 4: 30, 5: 10, 6: 5 };

// 8 組內建原型權重表
const RECRUIT_ARCHETYPES = {
  // 🌱 純樸老實型：高機率退讓、溫柔、私奔；低機率深藏不露（特大/持久/精力旺盛）
  naive: {
    pattern: { naive: 100 },
    power: { weak: 40, mid: 45, strong: 12, strongest: 3 },
    size: { tiny: 10, small: 45, large: 35, huge: 10 },
    cum_speed: { early: 25, normal: 55, late: 20 },
    axes: {
      eagerness: { shy: 55, normal: 40, eager: 5 },
      pushiness: { yields: 80, persists: 17, forceful: 3 },
      roughness: { gentle: 70, normal: 25, rough: 5 },
      levity:    { stiff: 55, normal: 35, light: 10 }
    },
    talents: {
      backs_off: 40, elope: 30, wants_led: 20,
      grow_vitality: 22, grow_charm: 18, grow_skill: 15, grow_stealth: 10,
      potent: 8, leads: 6, womanizer: 4, lend_demand: 4, buys_sex: 3
    }
  },

  // 🥂 輕浮花心型：高機率花心、用錢買、開放度高；低機率反差早洩或想被主導
  chara: {
    pattern: { chara: 100 },
    power: { weak: 10, mid: 45, strong: 35, strongest: 10 },
    size: { tiny: 5, small: 30, large: 50, huge: 15 },
    cum_speed: { early: 20, normal: 50, late: 30 },
    axes: {
      eagerness: { shy: 5, normal: 35, eager: 60 },
      pushiness: { yields: 40, persists: 50, forceful: 10 },
      roughness: { gentle: 35, normal: 50, rough: 15 },
      levity:    { stiff: 5, normal: 40, light: 55 }
    },
    talents: {
      womanizer: 40, grow_charm: 30, buys_sex: 25, leads: 20, grow_skill: 20,
      ntr_hobby: 15, potent: 12, wants_led: 10, lend_demand: 8, grow_stealth: 8
    }
  },

  // 🔥 強勢霸道型：高機率強/最強、糾纏或硬上、激烈；低機率意外溫柔或偏小尺寸
  pushy: {
    pattern: { pushy: 100 },
    power: { weak: 3, mid: 17, strong: 50, strongest: 30 },
    size: { tiny: 2, small: 13, large: 50, huge: 35 },
    cum_speed: { early: 10, normal: 45, late: 45 },
    axes: {
      eagerness: { shy: 5, normal: 25, eager: 70 },
      pushiness: { yields: 10, persists: 45, forceful: 45 },
      roughness: { gentle: 12, normal: 33, rough: 55 },
      levity:    { stiff: 45, normal: 40, light: 15 }
    },
    talents: {
      leads: 38, potent: 30, womanizer: 22, grow_vitality: 22, grow_stealth: 15,
      ntr_hobby: 15, buys_sex: 10, elope: 8, grow_skill: 10
    }
  },

  // 🎀 溫柔男娘型：高機率極小/偏小、溫柔、想被主導；低機率反差巨物或小惡魔 NTR
  femboy: {
    pattern: { femboy: 100 },
    power: { weak: 30, mid: 45, strong: 20, strongest: 5 },
    size: { tiny: 40, small: 42, large: 14, huge: 4 },
    cum_speed: { early: 30, normal: 50, late: 20 },
    axes: {
      eagerness: { shy: 40, normal: 45, eager: 15 },
      pushiness: { yields: 75, persists: 22, forceful: 3 },
      roughness: { gentle: 70, normal: 25, rough: 5 },
      levity:    { stiff: 15, normal: 40, light: 45 }
    },
    talents: {
      wants_led: 40, grow_charm: 32, grow_stealth: 25, grow_skill: 22,
      lend_demand: 18, backs_off: 15, ntr_hobby: 10, elope: 10, womanizer: 8
    }
  },

  // ⚡ 扶他攻勢型：高機率大/特大、持久、精力旺盛、主導；低機率害羞被動反差
  futanari: {
    pattern: { futanari: 100 },
    power: { weak: 5, mid: 30, strong: 45, strongest: 20 },
    size: { tiny: 3, small: 12, large: 45, huge: 40 },
    cum_speed: { early: 10, normal: 35, late: 55 },
    axes: {
      eagerness: { shy: 15, normal: 35, eager: 50 },
      pushiness: { yields: 25, persists: 45, forceful: 30 },
      roughness: { gentle: 20, normal: 40, rough: 40 },
      levity:    { stiff: 10, normal: 40, light: 50 }
    },
    talents: {
      potent: 38, leads: 32, womanizer: 22, grow_vitality: 20, grow_skill: 20,
      ntr_hobby: 16, wants_led: 12, grow_charm: 12, elope: 8, 
    }
  },

  // 😈 寢取／綠帽狂熱型：鎖定高開放度，高機率寢取癖／綠帽癖；低機率披著純樸外皮
  ntr_specialist: {
    pattern: { chara: 45, pushy: 30, naive: 15, femboy: 5, futanari: 5 },
    power: { weak: 5, mid: 30, strong: 45, strongest: 20 },
    size: { tiny: 5, small: 20, large: 45, huge: 30 },
    cum_speed: { early: 10, normal: 45, late: 45 },
    axes: {
      eagerness: { shy: 5, normal: 35, eager: 60 },
      pushiness: { yields: 20, persists: 50, forceful: 30 },
      roughness: { gentle: 20, normal: 45, rough: 35 },
      levity:    { stiff: 0, normal: 15, light: 85 }
    },
    talents: {
      ntr_hobby: 48, lend_demand: 42, womanizer: 25, potent: 20,
      buys_sex: 15, leads: 15, grow_charm: 15, grow_skill: 12,
      
    }
  },

  // 📈 潛力成長股：開局偏弱無害，高機率具備多項成長系素質
  grower: {
    pattern: { naive: 45, chara: 25, femboy: 15, pushy: 10, futanari: 5 },
    power: { weak: 55, mid: 35, strong: 10, strongest: 0 },
    size: { tiny: 15, small: 35, large: 35, huge: 15 },
    cum_speed: { early: 20, normal: 50, late: 30 },
    axes: {
      eagerness: { shy: 30, normal: 50, eager: 20 },
      pushiness: { yields: 55, persists: 35, forceful: 10 },
      roughness: { gentle: 40, normal: 45, rough: 15 },
      levity:    { stiff: 25, normal: 50, light: 25 }
    },
    talentCountWeights: { 1: 5, 2: 10, 3: 40, 4: 30, 5: 10, 6: 5 },
    talents: {
      grow_charm: 40, grow_skill: 40, grow_vitality: 40, grow_stealth: 35,
      potent: 12, backs_off: 10, elope: 10, leads: 8, wants_led: 8
    }
  },

  // 💰 溫和金主型：不靠硬上，極高機率用錢買，專攻見錢眼開女角
  sugar_daddy: {
    pattern: { naive: 40, chara: 45, pushy: 10, femboy: 5 },
    power: { weak: 35, mid: 45, strong: 15, strongest: 5 },
    size: { tiny: 15, small: 40, large: 35, huge: 10 },
    cum_speed: { early: 30, normal: 50, late: 20 },
    axes: {
      eagerness: { shy: 15, normal: 55, eager: 30 },
      pushiness: { yields: 75, persists: 22, forceful: 3 },
      roughness: { gentle: 60, normal: 35, rough: 5 },
      levity:    { stiff: 20, normal: 45, light: 35 }
    },
    talents: {
      buys_sex: 65, womanizer: 20, wants_led: 18, grow_charm: 15,
      backs_off: 15, lend_demand: 12, ntr_hobby: 10, grow_skill: 10,
      
    }
  }
};

// 相對權重單抽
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

// 相對權重不重複多抽
function pickWeightedMulti(weightMap, count) {
  const pool = Object.entries(weightMap || {})
    .filter(([, w]) => Number(w) > 0)
    .map(([k, w]) => [k, Number(w)]);
  const picked = [];
  const target = Math.min(count, pool.length);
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

// 生成候選人物件（支援 random_archetype / chaos / 指定原型 key，自動相容 v0.14 與 v0.13）
function generateRecruitProfile(mode = 'random_archetype', options = {}) {
  const { name = '', isV14 = (typeof isV14Save === 'function' && isV14Save()) } = options;

  const isChaos = (mode === 'chaos');
  const activeTalentKeys = getActiveRecruitTalentKeys(isV14);
  let spec = null;
  let rolledKey = 'chaos';
  const uniform = (arr) => Object.fromEntries(arr.map(k => [k, 1]));

  if (isChaos) {
    spec = {
      pattern: uniform(isV14 ? ["naive", "chara", "pushy", "femboy"] : ["naive", "chara", "pushy", "femboy", "futanari"]),
      power: uniform(["weak", "mid", "strong", "strongest"]),
      size: uniform(["tiny", "small", "large", "huge"]),
      cum_speed: uniform(["early", "normal", "late"]),
      axes: {
        eagerness: uniform(["shy", "normal", "eager"]),
        pushiness: uniform(["yields", "persists", "forceful"]),
        roughness: uniform(["gentle", "normal", "rough"]),
        levity:    uniform(["stiff", "normal", "light"])
      },
      talentCountWeights: RECRUIT_DEFAULT_TALENT_COUNT_WEIGHTS,
      talents: uniform(activeTalentKeys)
    };
  } else {
    const archKeys = getAvailableRecruitArchetypeKeys(isV14);
    const chosenKey = (RECRUIT_ARCHETYPES[mode] && !(isV14 && mode === 'futanari'))
      ? mode
      : archKeys[Math.floor(Math.random() * archKeys.length)];
    spec = RECRUIT_ARCHETYPES[chosenKey];
    rolledKey = chosenKey;
  }

  // 只保留當前版本有效的招募素質
  const validKeySet = new Set(activeTalentKeys);
  const filteredTalents = {};
  Object.entries(spec.talents || {}).forEach(([tKey, w]) => {
    if (validKeySet.has(tKey) && Number(w) > 0) filteredTalents[tKey] = Number(w);
  });

  const countKey = pickWeighted(spec.talentCountWeights || RECRUIT_DEFAULT_TALENT_COUNT_WEIGHTS);
  const talentCount = Number(countKey) || 2;
  const chosenTalents = new Set(pickWeightedMulti(filteredTalents, talentCount));

  // v0.14 移除 futanari 權重並順移至 femboy
  const patternWeights = { ...(spec.pattern || {}) };
  if (isV14 && patternWeights.futanari) {
    patternWeights.femboy = (Number(patternWeights.femboy) || 0) + Number(patternWeights.futanari);
    delete patternWeights.futanari;
  }

  let axesObj;
  if (isV14) {
    const v14AxesSpec = RECRUIT_V14_AXES[rolledKey] || {
      taste_trait: uniform(["quiet", "shy", "bold"]),
      taste_scene: uniform(["single", "lonely", "taken"]),
      approach: uniform(["court", "body"]),
      keep: uniform(["devoted", "harem"]),
      stance: { normal: 100 }
    };
    axesObj = {
      approach:    pickWeighted(v14AxesSpec.approach)    || "court",
      keep:        pickWeighted(v14AxesSpec.keep)        || "harem",
      roughness:   pickWeighted(spec.axes.roughness)     || "normal",
      stance:      pickWeighted(v14AxesSpec.stance)      || "normal",
      taste_scene: pickWeighted(v14AxesSpec.taste_scene) || "lonely",
      taste_trait: pickWeighted(v14AxesSpec.taste_trait) || "quiet"
    };
  } else {
    axesObj = {
      eagerness: pickWeighted(spec.axes.eagerness) || "normal",
      levity:    pickWeighted(spec.axes.levity)    || "normal",
      pushiness: pickWeighted(spec.axes.pushiness) || "yields",
      roughness: pickWeighted(spec.axes.roughness) || "normal"
    };
  }

  const profile = {
    axes: axesObj,
    cum_speed: pickWeighted(spec.cum_speed) || "normal",
    name: name,
    pattern: pickWeighted(patternWeights) || "naive",
    power: pickWeighted(spec.power) || "mid",
    size: pickWeighted(spec.size) || "small"
  };

  activeTalentKeys.forEach(tKey => {
    profile[tKey] = chosenTalents.has(tKey);
  });

  RECRUIT_ARCHETYPE_META.set(profile, rolledKey);
  return profile;
}