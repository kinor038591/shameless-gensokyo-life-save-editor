// === 共用遊戲邏輯層：hypno_logic.js（v0.5：催眠裝置 0–6 階全 13 項技能、女角 19 項暗示與多房客互斥、房客催眠與威脅純邏輯引擎，嚴格零 DOM／零全域視窗依賴／零 alert・confirm） ===

const HYPNO_MAX_STAGE = 6;
const HYPNO_TRIAL_MAX_STAGE = 2;

// 100% 依實檔（save_28~75）浮點深度與日誌差額鎖定之 0–6 階門檻與點數表（滿階 18pt 剛好點滿全 13 項共 18 級能力）
const HYPNO_STAGE_RULES = [
  { stage: 0, minDepth: 0,   deltaPoints: 1, totalPoints: 1 },
  { stage: 1, minDepth: 30,  deltaPoints: 3, totalPoints: 4 },
  { stage: 2, minDepth: 80,  deltaPoints: 1, totalPoints: 5 },
  { stage: 3, minDepth: 150, deltaPoints: 3, totalPoints: 8 },
  { stage: 4, minDepth: 250, deltaPoints: 2, totalPoints: 10 },
  { stage: 5, minDepth: 380, deltaPoints: 4, totalPoints: 14 },
  { stage: 6, minDepth: 550, deltaPoints: 4, totalPoints: 18 }
];

// 女角催眠深度分級門檻（實測：Lv1 0~<30、Lv2 30~<100、Lv3 100+ 最深）
const HYPNO_DEPTH_LEVELS = [
  { lv: 1, min: 0 },
  { lv: 2, min: 30 },
  { lv: 3, min: 100 }
];

// 三路線定義
const HYPNO_SKILL_BRANCHES = [
  { id: 'mind',   icon: '💜', labelKey: 'hypno.branch.mind',   fallback: '操弄內心' },
  { id: 'brain',  icon: '🧠', labelKey: 'hypno.branch.brain',  fallback: '操弄頭腦' },
  { id: 'direct', icon: '⛓️', labelKey: 'hypno.branch.direct', fallback: '束縛' }
];

// 全 13 項實檔鎖定技能樹（階段 0–6，合計 18 級＝18 點）
const HYPNO_SKILL_SPECS = [
  // 路線一：操弄內心 (4 項，滿點 6pt)
  {
    id: 'rewrite',
    branch: 'mind',
    minStage: 0,
    maxLv: 3,
    levelStages: [0, 1, 3],
    requires: null,
    labelKey: 'hypno.skill.rewrite',
    fallback: '數值改寫',
    descKey: 'hypno.skill.rewrite.desc',
    descFallback: 'Lv1 好感度／心情／性慾／寂寞／親密度每天最多 ±5；Lv2 每天最多 ±20；Lv3 可設為任意值'
  },
  {
    id: 'rewrite_body',
    branch: 'mind',
    minStage: 2,
    maxLv: 1,
    levelStages: [2],
    requires: { id: 'rewrite', lv: 1 },
    labelKey: 'hypno.skill.rewrite_body',
    fallback: '開發度改寫',
    descKey: 'hypno.skill.rewrite_body.desc',
    descFallback: '改寫開發度（對主人公／對房客）。幅度與數值改寫的等級相同'
  },
  {
    id: 'relation',
    branch: 'mind',
    minStage: 4,
    maxLv: 1,
    levelStages: [4],
    requires: { id: 'rewrite_body', lv: 1 },
    labelKey: 'hypno.skill.relation',
    fallback: '關係改寫',
    descKey: 'hypno.skill.relation.desc',
    descFallback: '成為戀人、使其分手、消除關係、公開↔秘密'
  },
  {
    id: 'talents',
    branch: 'mind',
    minStage: 5,
    maxLv: 1,
    levelStages: [5],
    requires: { id: 'relation', lv: 1 },
    labelKey: 'hypno.skill.talents',
    fallback: '素質的附加與移除',
    descKey: 'hypno.skill.talents.desc',
    descFallback: '植入或消除素質（性格、遊玩中獲得、身體）'
  },
  // 路線二：操弄頭腦 (5 項，滿點 8pt)
  {
    id: 'perception',
    branch: 'brain',
    minStage: 1,
    maxLv: 1,
    levelStages: [1],
    requires: null,
    labelKey: 'hypno.skill.perception',
    fallback: '認知改變',
    descKey: 'hypno.skill.perception.desc',
    descFallback: '今天是安全期、那個人是〇〇、這不算出軌、肚子裡孩子的父親'
  },
  {
    id: 'memory',
    branch: 'brain',
    minStage: 2,
    maxLv: 1,
    levelStages: [2],
    requires: { id: 'perception', lv: 1 },
    labelKey: 'hypno.skill.memory',
    fallback: '刪除記憶',
    descKey: 'hypno.skill.memory.desc',
    descFallback: '讓她忘記得知的事'
  },
  {
    id: 'suggestion',
    branch: 'brain',
    minStage: 3,
    maxLv: 3,
    levelStages: [3, 4, 5],
    requires: { id: 'memory', lv: 1 },
    labelKey: 'hypno.skill.suggestion',
    fallback: '暗示',
    descKey: 'hypno.skill.suggestion.desc',
    descFallback: '解除後仍會殘留的行動指示：Lv1 每人同時 1 個；Lv2 同時 3 個；Lv3 不限數量'
  },
  {
    id: 'common',
    branch: 'brain',
    minStage: 5,
    maxLv: 2,
    levelStages: [5, 5],
    requires: { id: 'suggestion', lv: 1 },
    labelKey: 'hypno.skill.common',
    fallback: '常識改變',
    descKey: 'hypno.skill.common.desc',
    descFallback: '不計入暗示數：Lv1 後宮／和〇〇做／被觸摸理所當然；Lv2 人前做／被內射／打招呼接吻／被看裸體也無所謂'
  },
  {
    id: 'persona',
    branch: 'brain',
    minStage: 6,
    maxLv: 1,
    levelStages: [6],
    requires: { id: 'common', lv: 1 },
    labelKey: 'hypno.skill.persona',
    fallback: '催眠中的人格',
    descKey: 'hypno.skill.persona.desc',
    descFallback: '解除後仍以催眠中的人格生活（稱主人公為主人，任何指令皆無需判定即通過，不計入暗示數）'
  },
  // 路線三：束縛 (4 項，滿點 4pt)
  {
    id: 'order',
    branch: 'direct',
    minStage: 2,
    maxLv: 1,
    levelStages: [2],
    requires: null,
    labelKey: 'hypno.skill.order',
    fallback: '命令',
    descKey: 'hypno.skill.order.desc',
    descFallback: '去房間、說出秘密、帶過來、去吵架'
  },
  {
    id: 'men',
    branch: 'direct',
    minStage: 3,
    maxLv: 1,
    levelStages: [3],
    requires: { id: 'order', lv: 1 },
    labelKey: 'hypno.skill.men',
    fallback: '對房客也有效',
    descKey: 'hypno.skill.men.desc',
    descFallback: '對房客施加催眠並操控他'
  },
  {
    id: 'free_shop',
    branch: 'direct',
    minStage: 4,
    maxLv: 1,
    levelStages: [4],
    requires: { id: 'men', lv: 1 },
    labelKey: 'hypno.skill.free_shop',
    fallback: '免費',
    descKey: 'hypno.skill.free_shop.desc',
    descFallback: '看店的女孩處於催眠中時，可以不付錢拿走那家店的商品'
  },
  {
    id: 'chain',
    branch: 'direct',
    minStage: 5,
    maxLv: 1,
    levelStages: [5],
    requires: { id: 'order', lv: 1 },
    labelKey: 'hypno.skill.chain',
    fallback: '連鎖淪陷',
    descKey: 'hypno.skill.chain.desc',
    descFallback: '讓已淪陷的女孩帶來關係好的女孩，被帶來的女孩會當場進入催眠狀態'
  }
];

// 10 種正式關係枚舉（遊戲「那個人是……」預設提供 5 種：stranger/friend/crush/lover/ex，其餘供完整相容）
const HYPNO_PERCEPTION_RELATIONS = [
  'stranger', 'friend', 'crush', 'lover', 'ex',
  'wavering', 'quarrel', 'hate', 'coerced', 'submit'
];

// 全部 19 項女角暗示（15 項固定鍵 ＋ 4 類對房客模板鍵，100% 實檔鎖定）
const HYPNO_HERO_STATIC_SUGGESTIONS = [
  // 行動與體質（計入暗示上限）
  { id: 'seek_pc',        group: 'action',  counted: true,  labelKey: 'hypno.sug.seek_pc',        fallback: '每晚來{pc}的房間' },
  { id: 'wake_pc',        group: 'action',  counted: true,  labelKey: 'hypno.sug.wake_pc',        fallback: '每天早上來叫醒{pc}' },
  { id: 'obey_pc',        group: 'action',  counted: true,  labelKey: 'hypno.sug.obey_pc',        fallback: '聽{pc}的話' },
  { id: 'sensitive',      group: 'action',  counted: true,  labelKey: 'hypno.sug.sensitive',      fallback: '身體變得敏感' },
  { id: 'no_climax_pc',   group: 'action',  counted: true,  labelKey: 'hypno.sug.no_climax_pc',   fallback: '和{pc}無法高潮' },
  // 衣著（互斥二選一，計入暗示上限）
  { id: 'wear_underwear', group: 'outfit',  counted: true,  labelKey: 'hypno.sug.wear_underwear', fallback: '只穿內衣生活' },
  { id: 'wear_nude',      group: 'outfit',  counted: true,  labelKey: 'hypno.sug.wear_nude',      fallback: '赤身裸體生活' },
  // 常識改變 Lv1（不計入暗示上限）
  { id: 'harem_ok',       group: 'common1', counted: false, labelKey: 'hypno.sug.harem_ok',       fallback: '後宮是理所當然的' },
  { id: 'routine_pc',     group: 'common1', counted: false, labelKey: 'hypno.sug.routine_pc',     fallback: '和{pc}做是理所當然的' },
  { id: 'touch_ok',       group: 'common1', counted: false, labelKey: 'hypno.sug.touch_ok',       fallback: '被觸摸是理所當然的' },
  // 常識改變 Lv2（不計入暗示上限）
  { id: 'public_ok',      group: 'common2', counted: false, labelKey: 'hypno.sug.public_ok',      fallback: '在人前做是理所當然的' },
  { id: 'creampie_ok',    group: 'common2', counted: false, labelKey: 'hypno.sug.creampie_ok',    fallback: '被內射是理所當然的' },
  { id: 'kiss_greet',     group: 'common2', counted: false, labelKey: 'hypno.sug.kiss_greet',     fallback: '打招呼就是接吻' },
  { id: 'nude_ok',        group: 'common2', counted: false, labelKey: 'hypno.sug.nude_ok',        fallback: '被看到裸體也無所謂' },
  // 催眠人格（不計入暗示上限）
  { id: 'persona',        group: 'persona', counted: false, labelKey: 'hypno.sug.persona',        fallback: '保持催眠中的人格生活' }
];

const HYPNO_HERO_MAN_SUGGESTION_TEMPLATES = [
  { prefix: 'avoid_man',     counted: true,  labelKey: 'hypno.sug.avoid_man',     fallback: '避開{man}' },
  { prefix: 'seek_man',      counted: true,  labelKey: 'hypno.sug.seek_man',      fallback: '去{man}的房間' },
  { prefix: 'routine_man',   counted: false, labelKey: 'hypno.sug.routine_man',   fallback: '和{man}做是理所當然的' },
  { prefix: 'no_climax_man', counted: true,  labelKey: 'hypno.sug.no_climax_man', fallback: '和{man}無法高潮' }
];

const _HYPNO_UNCOUNTED_STATIC_SET = new Set(
  HYPNO_HERO_STATIC_SUGGESTIONS.filter(s => !s.counted).map(s => s.id)
);

const _HYPNO_KNOWN_STATIC_SET = new Set(HYPNO_HERO_STATIC_SUGGESTIONS.map(s => s.id));
const _HYPNO_KNOWN_MAN_PREFIX_SET = new Set(HYPNO_HERO_MAN_SUGGESTION_TEMPLATES.map(t => t.prefix));

// 房客催眠暗示（100% 實檔鎖定）
const HYPNO_MAN_SUGGESTION_SPECS = [
  { id: 'hands_off', labelKey: 'hypno.man.sug_hands_off', fallback: '不許對任何人出手' },
  { id: 'obey',      labelKey: 'hypno.man.sug_obey',      fallback: '聽{pc}的話' }
];

// 威脅把柄事由實測參考（供 datalist 使用，開放自由輸入不封閉）
const HYPNO_HELD_KIND_SUGGESTIONS = ['cheat'];

// 女角催眠欄位清單（供還原比對使用；不動 sleep_drug / nap_day / preg_* / threatened）
const _HYPNO_HERO_FIELDS = [
  'hypno', 'depth', 'hypno_used', 'hypno_rel',
  'perception', 'rewrite_day', 'rewrite_used', 'depth_done',
  'suggestions', 'sug_days', 'suggest_since', 'hypno_accepts'
];

// 房客催眠／威脅欄位清單
const _HYPNO_MAN_NONCON_FIELDS = [
  'hypno', 'sleep_drug', 'suggestions', 'held', 'held_hands_off', 'held_steer', 'gave_up'
];

function _hypnoDeepClone(val) {
  if (val === null || val === undefined || typeof val !== 'object') return val;
  if (typeof structuredClone === 'function') {
    try { return structuredClone(val); } catch (_) {}
  }
  return JSON.parse(JSON.stringify(val));
}

function _hypnoStableJson(val) {
  if (val === undefined) return '__UNDEF__';
  if (val === null || typeof val !== 'object') return JSON.stringify(val);
  if (Array.isArray(val)) return '[' + val.map(_hypnoStableJson).join(',') + ']';
  const ks = Object.keys(val).sort();
  return '{' + ks.map(k => JSON.stringify(k) + ':' + _hypnoStableJson(val[k])).join(',') + '}';
}

function _hypnoGetHeroKeys(root) {
  if (typeof getAllHeroineKeys === 'function') return getAllHeroineKeys(root);
  return Object.keys(root?.heroines || {});
}

function _hypnoGetActiveMen(root) {
  if (typeof getActiveManKeys === 'function') return getActiveManKeys(root);
  return Object.keys(root?.men || {}).filter(k => root?.men?.[k] && !root.men[k].gone);
}

function _hypnoEnsureTopNoncon(root) {
  if (!root.pack || typeof root.pack !== 'object') root.pack = {};
  if (!root.pack.noncon || typeof root.pack.noncon !== 'object') root.pack.noncon = {};
  return root.pack.noncon;
}

function _hypnoEnsureDevice(root) {
  const nc = _hypnoEnsureTopNoncon(root);
  if (!nc.device || typeof nc.device !== 'object') nc.device = {};
  return nc.device;
}

function _hypnoPruneTopNoncon(root, initRoot) {
  const nc = root?.pack?.noncon;
  const iNc = initRoot?.pack?.noncon;
  if (nc?.device && typeof nc.device === 'object') {
    if (nc.device.taken && typeof nc.device.taken === 'object' && Object.keys(nc.device.taken).length === 0 && iNc?.device?.taken === undefined) {
      delete nc.device.taken;
    }
    if (Object.keys(nc.device).length === 0 && iNc?.device === undefined) {
      delete nc.device;
    }
  }
  if (nc && Object.keys(nc).length === 0 && iNc === undefined) {
    delete root.pack.noncon;
  }
  if (root?.pack && Object.keys(root.pack).length === 0 && initRoot?.pack === undefined) {
    delete root.pack;
  }
}

function _hypnoEnsureHeroNoncon(root, hKey) {
  const h = root?.heroines?.[hKey];
  if (!h || typeof h !== 'object') return null;
  if (!h.pack || typeof h.pack !== 'object') h.pack = {};
  if (!h.pack.noncon || typeof h.pack.noncon !== 'object') h.pack.noncon = {};
  return h.pack.noncon;
}

function _hypnoPruneHeroNoncon(root, initRoot, hKey) {
  const h = root?.heroines?.[hKey];
  const ih = initRoot?.heroines?.[hKey];
  const nc = h?.pack?.noncon;
  const iNc = ih?.pack?.noncon;
  if (!nc || typeof nc !== 'object') return;

  if (nc.perception && typeof nc.perception === 'object' && Object.keys(nc.perception).length === 0 && iNc?.perception === undefined) {
    delete nc.perception;
  }
  if (nc.rewrite_used && typeof nc.rewrite_used === 'object' && Object.keys(nc.rewrite_used).length === 0 && iNc?.rewrite_used === undefined) {
    delete nc.rewrite_used;
  }
  if (Array.isArray(nc.suggestions) && nc.suggestions.length === 0 && iNc?.suggestions === undefined) {
    delete nc.suggestions;
  }
  if (Array.isArray(nc.hypno_accepts) && nc.hypno_accepts.length === 0 && iNc?.hypno_accepts === undefined) {
    delete nc.hypno_accepts;
  }
  if (Object.keys(nc).length === 0 && iNc === undefined) {
    delete h.pack.noncon;
  }
  if (h.pack && Object.keys(h.pack).length === 0 && ih?.pack === undefined) {
    delete h.pack;
  }
}

function _hypnoEnsureManNoncon(root, mKey) {
  const m = root?.men?.[mKey];
  if (!m || typeof m !== 'object') return null;
  if (!m.pack || typeof m.pack !== 'object') m.pack = {};
  if (!m.pack.noncon || typeof m.pack.noncon !== 'object') m.pack.noncon = {};
  return m.pack.noncon;
}

function _hypnoPruneManNoncon(root, initRoot, mKey) {
  const m = root?.men?.[mKey];
  const im = initRoot?.men?.[mKey];
  const nc = m?.pack?.noncon;
  const iNc = im?.pack?.noncon;
  if (!nc || typeof nc !== 'object') return;

  if (Array.isArray(nc.suggestions) && nc.suggestions.length === 0 && iNc?.suggestions === undefined) {
    delete nc.suggestions;
  }
  if (nc.held && typeof nc.held === 'object' && Object.keys(nc.held).length === 0 && iNc?.held === undefined) {
    delete nc.held;
  }
  if (Object.keys(nc).length === 0 && iNc === undefined) {
    delete m.pack.noncon;
  }
  if (m.pack && Object.keys(m.pack).length === 0 && im?.pack === undefined) {
    delete m.pack;
  }
}

// ============================================================================
// A. 催眠深度等級與裝置總覽計算（階段 0–6）
// ============================================================================

function getHypnoDepthLevelInfo(depthVal) {
  const d = Number.isFinite(Number(depthVal)) ? Math.max(0, Number(depthVal)) : 0;
  let lv = 1;
  let nextLv = 2;
  let nextThreshold = 30;

  if (d >= 100) {
    lv = 3;
    nextLv = null;
    nextThreshold = null;
  } else if (d >= 30) {
    lv = 2;
    nextLv = 3;
    nextThreshold = 100;
  }
  const remain = nextThreshold !== null ? Math.max(0, Math.ceil(nextThreshold - d)) : 0;
  return { depth: d, lv, nextLv, nextThreshold, remain };
}

function getHypnoPointsForStage(stage) {
  const s = Math.max(0, Math.round(Number(stage) || 0));
  const exact = HYPNO_STAGE_RULES.find(r => r.stage === s);
  if (exact) return exact.totalPoints;
  if (s > HYPNO_MAX_STAGE) return HYPNO_STAGE_RULES[HYPNO_STAGE_RULES.length - 1].totalPoints;
  return 1;
}

function getHypnoSuggestionLimit(root = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const lv = Math.max(0, Math.round(Number(r?.pack?.noncon?.device?.taken?.suggestion) || 0));
  if (lv >= 3) return Infinity;
  if (lv === 2) return 3;
  if (lv === 1) return 1;
  return 0;
}

function isHypnoSuggestionCounted(sugKey) {
  const k = String(sugKey || '').trim();
  if (!k) return false;
  if (_HYPNO_UNCOUNTED_STATIC_SET.has(k)) return false;
  if (k.startsWith('routine_man:')) return false;
  return true;
}

function isKnownHypnoSuggestionKey(sugKey) {
  const k = String(sugKey || '').trim();
  if (!k) return false;
  if (_HYPNO_KNOWN_STATIC_SET.has(k)) return true;
  const idx = k.indexOf(':');
  if (idx > 0) {
    const prefix = k.slice(0, idx);
    const tail = k.slice(idx + 1);
    return _HYPNO_KNOWN_MAN_PREFIX_SET.has(prefix) && tail.length > 0;
  }
  return false;
}

// 100% 依實機雙房客截圖驗證之暗示互斥計算（回傳「若啟用 sugKey 將被自動移除的既有鍵清單」）
function getHypnoSuggestionMutexTargets(sugKey, activeList = []) {
  const k = String(sugKey || '').trim();
  const list = Array.isArray(activeList) ? activeList : [];
  const toRemove = [];
  const pushIfPresent = (target) => {
    if (list.includes(target) && !toRemove.includes(target)) toRemove.push(target);
  };

  if (k === 'wear_underwear') {
    pushIfPresent('wear_nude');
  } else if (k === 'wear_nude') {
    pushIfPresent('wear_underwear');
  } else if (k === 'seek_pc') {
    list.forEach(item => {
      if (typeof item === 'string' && item.startsWith('seek_man:')) pushIfPresent(item);
    });
  } else if (k.startsWith('seek_man:')) {
    const mKey = k.slice('seek_man:'.length);
    pushIfPresent('seek_pc');
    if (mKey) pushIfPresent(`avoid_man:${mKey}`);
  } else if (k.startsWith('avoid_man:')) {
    const mKey = k.slice('avoid_man:'.length);
    if (mKey) {
      pushIfPresent(`seek_man:${mKey}`);
      pushIfPresent(`routine_man:${mKey}`);
    }
  } else if (k.startsWith('routine_man:')) {
    const mKey = k.slice('routine_man:'.length);
    if (mKey) pushIfPresent(`avoid_man:${mKey}`);
  }
  return toRemove;
}

function getHypnoDeviceSummary(root = null, initRoot = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  const nc = r?.pack?.noncon || {};
  const dev = nc.device || {};
  const taken = (dev.taken && typeof dev.taken === 'object') ? dev.taken : {};
  const iNc = ir?.pack?.noncon || {};
  const iDev = iNc.device || {};
  const iTaken = (iDev.taken && typeof iDev.taken === 'object') ? iDev.taken : {};

  const hKeys = _hypnoGetHeroKeys(r);
  let totalDepth = 0;
  let activeHeroCount = 0;
  let hasDepthHeroCount = 0;
  let suggestedHeroCount = 0;
  let totalRewriteEntries = 0;
  let hasAnyRewriteQuota = false;

  hKeys.forEach(hk => {
    const hnc = r?.heroines?.[hk]?.pack?.noncon;
    if (!hnc || typeof hnc !== 'object') return;
    const d = Number(hnc.depth) || 0;
    if (d > 0) {
      totalDepth += d;
      hasDepthHeroCount += 1;
    }
    if (hnc.hypno === true) activeHeroCount += 1;
    if (Array.isArray(hnc.suggestions) && hnc.suggestions.length > 0) suggestedHeroCount += 1;
    const rwCnt = (hnc.rewrite_used && typeof hnc.rewrite_used === 'object') ? Object.keys(hnc.rewrite_used).length : 0;
    totalRewriteEntries += rwCnt;
    if (rwCnt > 0 || (hnc.rewrite_day !== undefined && Number(hnc.rewrite_day) >= 0)) {
      hasAnyRewriteQuota = true;
    }
  });

  const stage = Number.isFinite(Number(dev.stage)) ? Math.max(0, Math.round(Number(dev.stage))) : 0;
  const totalPoints = getHypnoPointsForStage(stage);
  const maxTotalPoints = HYPNO_STAGE_RULES[HYPNO_STAGE_RULES.length - 1].totalPoints;
  const maxDepthThreshold = HYPNO_STAGE_RULES[HYPNO_STAGE_RULES.length - 1].minDepth;
  const knownSkillIds = new Set(HYPNO_SKILL_SPECS.map(s => s.id));
  let spentPoints = 0;
  Object.values(taken).forEach(v => {
    const n = Number(v) || 0;
    if (n > 0) spentPoints += n;
  });
  const remainingPoints = totalPoints - spentPoints;
  const isOverSpent = remainingPoints < 0;

  const extraTakenKeys = Object.keys(taken).filter(k => !knownSkillIds.has(k) && (Number(taken[k]) || 0) > 0);

  const skills = HYPNO_SKILL_SPECS.map(spec => {
    const curLv = Math.max(0, Math.round(Number(taken[spec.id]) || 0));
    const initLv = Math.max(0, Math.round(Number(iTaken[spec.id]) || 0));
    let prereqMet = true;
    if (spec.requires) {
      const reqCur = Math.max(0, Math.round(Number(taken[spec.requires.id]) || 0));
      prereqMet = reqCur >= spec.requires.lv;
    }
    const reqStageForCur = (curLv > 0 && Array.isArray(spec.levelStages))
      ? (spec.levelStages[Math.min(curLv, spec.levelStages.length) - 1] ?? spec.minStage)
      : spec.minStage;
    const stageMet = stage >= reqStageForCur;
    const changed = _hypnoStableJson(taken[spec.id]) !== _hypnoStableJson(iTaken[spec.id]);
    return {
      ...spec,
      curLv,
      initLv,
      prereqMet,
      stageMet,
      reqStageForCur,
      changed
    };
  });

  const nextStageRule = HYPNO_STAGE_RULES.find(x => x.stage === stage + 1) || null;
  const depthToNextStage = nextStageRule ? Math.max(0, Math.ceil(nextStageRule.minDepth - totalDepth)) : 0;

  return {
    hypnoCast: Boolean(nc.hypno_cast),
    stage,
    maxStage: HYPNO_MAX_STAGE,
    depthBase: dev.depth_base !== undefined ? Number(dev.depth_base) : -1,
    owned: dev.owned !== undefined ? Boolean(dev.owned) : undefined,
    full: dev.full !== undefined ? Boolean(dev.full) : undefined,
    totalDepth: Math.round(totalDepth * 100) / 100,
    maxDepthThreshold,
    activeHeroCount,
    hasDepthHeroCount,
    suggestedHeroCount,
    totalRewriteEntries,
    hasAnyRewriteQuota,
    totalPoints,
    maxTotalPoints,
    spentPoints,
    remainingPoints,
    isOverSpent,
    suggestionLimit: getHypnoSuggestionLimit(r),
    nextStageRule,
    depthToNextStage,
    skills,
    extraTakenKeys,
    taken,
    stageChanged: _hypnoStableJson(dev.stage) !== _hypnoStableJson(iDev.stage),
    castChanged: _hypnoStableJson(nc.hypno_cast) !== _hypnoStableJson(iNc.hypno_cast),
    hasChanges: _hypnoStableJson(nc) !== _hypnoStableJson(iNc)
  };
}

// ============================================================================
// B. 催眠裝置操作（懶寫入・允許超點・單項還原）
// ============================================================================

function setHypnoCastFlag(root, enabled, initRoot = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  if (!r) return false;
  const nc = _hypnoEnsureTopNoncon(r);
  nc.hypno_cast = Boolean(enabled);
  _hypnoPruneTopNoncon(r, ir);
  return true;
}

function setHypnoDeviceStage(root, nextStage, initRoot = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  if (!r) return false;
  const s = Math.max(0, Math.min(HYPNO_MAX_STAGE, Math.round(Number(nextStage) || 0)));
  const dev = _hypnoEnsureDevice(r);
  dev.stage = s;
  if (s >= 1 && (dev.depth_base === undefined || Number(dev.depth_base) < 0)) {
    dev.depth_base = 0;
  }
  _hypnoPruneTopNoncon(r, ir);
  return true;
}

function setHypnoDeviceExpField(root, field, val, initRoot = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  if (!r || !field) return false;
  const iVal = ir?.pack?.noncon?.device?.[field];
  if (field === 'depth_base') {
    const n = Math.round(Number(val));
    if (!Number.isFinite(n)) return false;
    const dev = _hypnoEnsureDevice(r);
    dev.depth_base = Math.max(-1, Math.min(9999, n));
    return true;
  }
  if (field === 'owned' || field === 'full') {
    const b = Boolean(val);
    if (!b && iVal === undefined) {
      if (r.pack?.noncon?.device) delete r.pack.noncon.device[field];
      _hypnoPruneTopNoncon(r, ir);
      return true;
    }
    const dev = _hypnoEnsureDevice(r);
    dev[field] = b;
    return true;
  }
  return false;
}

function setHypnoSkillLevel(root, skillId, nextLv, initRoot = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  const spec = HYPNO_SKILL_SPECS.find(s => s.id === skillId);
  if (!r || !spec) return false;

  const lv = Math.max(0, Math.min(spec.maxLv, Math.round(Number(nextLv) || 0)));
  const initHasKey = ir?.pack?.noncon?.device?.taken !== undefined
    && Object.prototype.hasOwnProperty.call(ir.pack.noncon.device.taken, skillId);

  if (lv === 0 && !initHasKey) {
    if (r.pack?.noncon?.device?.taken) {
      delete r.pack.noncon.device.taken[skillId];
    }
    _hypnoPruneTopNoncon(r, ir);
    return true;
  }

  const dev = _hypnoEnsureDevice(r);
  if (!dev.taken || typeof dev.taken !== 'object') dev.taken = {};
  dev.taken[skillId] = lv;
  return true;
}

function applyHypnoMaxPreset(root, { stage = HYPNO_MAX_STAGE, maxAllSkills = false } = {}, initRoot = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  if (!r) return false;
  const targetStage = Math.max(0, Math.min(HYPNO_MAX_STAGE, Math.round(Number(stage) || 0)));
  const nc = _hypnoEnsureTopNoncon(r);
  nc.hypno_cast = true;
  const dev = _hypnoEnsureDevice(r);
  dev.stage = targetStage;
  if (targetStage >= 1 && (dev.depth_base === undefined || Number(dev.depth_base) < 0)) {
    dev.depth_base = 0;
  }

  if (maxAllSkills) {
    if (!dev.taken || typeof dev.taken !== 'object') dev.taken = {};
    HYPNO_SKILL_SPECS.forEach(spec => {
      if (targetStage >= HYPNO_MAX_STAGE) {
        dev.taken[spec.id] = spec.maxLv;
      } else {
        // 若指定低於滿階，點滿該階可觸及的技能等級
        let allowedLv = 0;
        if (Array.isArray(spec.levelStages)) {
          spec.levelStages.forEach((st, idx) => {
            if (st <= targetStage) allowedLv = idx + 1;
          });
        } else if (spec.minStage <= targetStage) {
          allowedLv = spec.maxLv;
        }
        if (allowedLv > 0) dev.taken[spec.id] = allowedLv;
      }
    });
  }
  return true;
}

// 向下相容別名（階段 2 體驗版快速預設：全點滿時對應 5 項 0–2 階技能共 6/5 超點）
function applyHypnoTrialMaxPreset(root, { maxAllSkills = false } = {}, initRoot = null) {
  return applyHypnoMaxPreset(root, { stage: HYPNO_TRIAL_MAX_STAGE, maxAllSkills }, initRoot);
}

function resetHypnoTakenPoints(root, initRoot = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  if (!r) return false;
  const taken = r.pack?.noncon?.device?.taken;
  if (!taken || typeof taken !== 'object') return false;
  const iTaken = ir?.pack?.noncon?.device?.taken;

  HYPNO_SKILL_SPECS.forEach(spec => {
    const hadInit = Boolean(iTaken && Object.prototype.hasOwnProperty.call(iTaken, spec.id));
    if (hadInit) taken[spec.id] = 0;
    else delete taken[spec.id];
  });
  _hypnoPruneTopNoncon(r, ir);
  return true;
}

function revertHypnoSkill(root, initRoot, skillId) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  if (!r || !skillId) return false;
  const iTaken = ir?.pack?.noncon?.device?.taken;
  if (iTaken && Object.prototype.hasOwnProperty.call(iTaken, skillId)) {
    const dev = _hypnoEnsureDevice(r);
    if (!dev.taken || typeof dev.taken !== 'object') dev.taken = {};
    dev.taken[skillId] = _hypnoDeepClone(iTaken[skillId]);
  } else {
    if (r.pack?.noncon?.device?.taken) delete r.pack.noncon.device.taken[skillId];
    _hypnoPruneTopNoncon(r, ir);
  }
  return true;
}

function revertHypnoDevice(root, initRoot) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  if (!r) return false;
  const iNc = ir?.pack?.noncon;
  if (iNc === undefined) {
    if (r.pack) delete r.pack.noncon;
    _hypnoPruneTopNoncon(r, ir);
  } else {
    if (!r.pack || typeof r.pack !== 'object') r.pack = {};
    r.pack.noncon = _hypnoDeepClone(iNc);
  }
  return true;
}

// ============================================================================
// C. 女角催眠狀態、19 項永久暗示、今日認知覆寫與催眠接納管理
// ============================================================================

function listHeroineHypnoStates(root = null, initRoot = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  if (!r || !r.heroines || typeof r.heroines !== 'object') return [];

  const hKeys = _hypnoGetHeroKeys(r);
  const curDay = Number(r.day) || 1;
  const activeMen = _hypnoGetActiveMen(r);

  return hKeys.map(hKey => {
    const h = r.heroines[hKey] || {};
    const nc = (h.pack?.noncon && typeof h.pack.noncon === 'object') ? h.pack.noncon : {};
    const iNc = (ir?.heroines?.[hKey]?.pack?.noncon && typeof ir.heroines[hKey].pack.noncon === 'object')
      ? ir.heroines[hKey].pack.noncon
      : {};

    const depthInfo = getHypnoDepthLevelInfo(nc.depth || 0);
    const perception = (nc.perception && typeof nc.perception === 'object') ? nc.perception : {};
    const relOverrides = [];
    Object.entries(perception).forEach(([k, v]) => {
      if (k.startsWith('relation_') && v) {
        relOverrides.push({ actorKey: k.slice('relation_'.length), relation: String(v) });
      }
    });

    const suggestions = Array.isArray(nc.suggestions)
      ? nc.suggestions.filter(x => typeof x === 'string' && x.trim().length > 0)
      : [];
    const countedSuggestionCount = suggestions.filter(isHypnoSuggestionCounted).length;
    const uncountedSuggestionCount = suggestions.length - countedSuggestionCount;
    const outfitMode = suggestions.includes('wear_nude')
      ? 'wear_nude'
      : (suggestions.includes('wear_underwear') ? 'wear_underwear' : 'normal');
    const hasPersona = suggestions.includes('persona');
    const extraSuggestions = suggestions.filter(s => !isKnownHypnoSuggestionKey(s));

    // 收集針對房客的清單（在場房客 ＋ 已被暗示或認知覆寫引用到的房客）
    const sugManKeys = activeMen.slice();
    suggestions.forEach(s => {
      const idx = s.indexOf(':');
      if (idx > 0) {
        const prefix = s.slice(0, idx);
        const mk = s.slice(idx + 1);
        if (_HYPNO_KNOWN_MAN_PREFIX_SET.has(prefix) && mk && !sugManKeys.includes(mk)) {
          sugManKeys.push(mk);
        }
      }
    });

    const hypnoAccepts = Array.isArray(nc.hypno_accepts)
      ? nc.hypno_accepts.filter(x => typeof x === 'string' && x.trim().length > 0)
      : [];

    const preg = (h.self?.pregnancy && typeof h.self.pregnancy === 'object') ? h.self.pregnancy : null;
    const isPregnant = Boolean(preg && (Number(preg.days) > 0 || String(preg.by || '').trim().length > 0));
    const pregBelieves = isPregnant ? String(preg.believes || '') : '';
    const pregBy = isPregnant ? String(preg.by || '') : '';

    const rewriteDay = nc.rewrite_day !== undefined ? Number(nc.rewrite_day) : -1;
    const rewriteUsed = (nc.rewrite_used && typeof nc.rewrite_used === 'object') ? nc.rewrite_used : {};
    const rewriteUsedEntries = Object.entries(rewriteUsed);
    const depthDone = (nc.depth_done && typeof nc.depth_done === 'object') ? nc.depth_done : {};
    const hypnoRel = (nc.hypno_rel && typeof nc.hypno_rel === 'object') ? nc.hypno_rel : {};

    const changedFields = _HYPNO_HERO_FIELDS.filter(f => _hypnoStableJson(nc[f]) !== _hypnoStableJson(iNc[f]));
    const iPregBelieves = ir?.heroines?.[hKey]?.self?.pregnancy?.believes;
    if (isPregnant && _hypnoStableJson(preg?.believes) !== _hypnoStableJson(iPregBelieves)) {
      changedFields.push('self.pregnancy.believes');
    }

    const actorIdsForPerception = ['pc', ...activeMen];
    relOverrides.forEach(ro => {
      if (!actorIdsForPerception.includes(ro.actorKey)) actorIdsForPerception.push(ro.actorKey);
    });

    return {
      hKey,
      hypno: Boolean(nc.hypno),
      hypnoUsed: Boolean(nc.hypno_used),
      depth: depthInfo.depth,
      depthLv: depthInfo.lv,
      nextLv: depthInfo.nextLv,
      nextThreshold: depthInfo.nextThreshold,
      depthRemain: depthInfo.remain,
      suggestions,
      countedSuggestionCount,
      uncountedSuggestionCount,
      outfitMode,
      hasPersona,
      extraSuggestions,
      sugManKeys,
      sugDays: nc.sug_days !== undefined ? Number(nc.sug_days) : 0,
      suggestSince: nc.suggest_since !== undefined ? Number(nc.suggest_since) : null,
      hypnoAccepts,
      perception,
      cycleSafe: Boolean(perception.cycle_safe),
      innocent: Boolean(perception.innocent),
      relOverrides,
      hasPerception: Boolean(perception.cycle_safe || perception.innocent || relOverrides.length > 0),
      isPregnant,
      pregBelieves,
      pregBy,
      actorIdsForPerception,
      rewriteDay,
      isRewriteToday: rewriteDay === curDay && rewriteUsedEntries.length > 0,
      rewriteUsed,
      rewriteUsedCount: rewriteUsedEntries.length,
      depthDone,
      hypnoRel,
      outfitSeenDay: nc.outfit_seen_day !== undefined ? Number(nc.outfit_seen_day) : null,
      greetSlot: nc.greet_slot !== undefined ? String(nc.greet_slot) : '',
      changedFields,
      hasChanges: changedFields.length > 0
    };
  });
}

function setHeroineHypnoActive(root, hKey, active, initRoot = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  const h = r?.heroines?.[hKey];
  if (!h) return false;
  const nc = _hypnoEnsureHeroNoncon(r, hKey);
  if (!nc) return false;

  const on = Boolean(active);
  nc.hypno = on;
  if (on) {
    // 實機催眠生效時會記錄各在場對象之原始關係快照於 hypno_rel
    const snap = {};
    const actors = ['pc', ..._hypnoGetActiveMen(r)];
    actors.forEach(ak => {
      snap[ak] = String(h.sides?.[ak]?.relation || 'stranger');
    });
    nc.hypno_rel = snap;
  } else {
    delete nc.hypno_rel;
  }
  _hypnoPruneHeroNoncon(r, ir, hKey);
  return true;
}

function setHeroineHypnoDepth(root, hKey, val, initRoot = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  const num = Number(val);
  if (!r?.heroines?.[hKey] || !Number.isFinite(num)) return false;
  const clamped = Math.max(0, Math.min(9999, Math.round(num * 10000) / 10000));
  const nc = _hypnoEnsureHeroNoncon(r, hKey);
  if (!nc) return false;
  nc.depth = clamped;
  _hypnoPruneHeroNoncon(r, ir, hKey);
  return true;
}

function batchSetAllHeroinesHypnoDepth(root, depthVal, initRoot = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const num = Number(depthVal);
  if (!r?.heroines || !Number.isFinite(num)) return 0;
  let count = 0;
  _hypnoGetHeroKeys(r).forEach(hk => {
    if (setHeroineHypnoDepth(r, hk, num, initRoot)) count += 1;
  });
  return count;
}

function batchClearAllHeroinesHypnoActive(root, initRoot = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  if (!r?.heroines) return 0;
  let count = 0;
  _hypnoGetHeroKeys(r).forEach(hk => {
    if (r.heroines[hk]?.pack?.noncon?.hypno === true) {
      setHeroineHypnoActive(r, hk, false, initRoot);
      count += 1;
    }
  });
  return count;
}

function setHeroineHypnoUsed(root, hKey, used, initRoot = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  if (!r?.heroines?.[hKey]) return false;
  const iVal = ir?.heroines?.[hKey]?.pack?.noncon?.hypno_used;
  const b = Boolean(used);
  if (!b && iVal === undefined) {
    if (r.heroines[hKey].pack?.noncon) delete r.heroines[hKey].pack.noncon.hypno_used;
    _hypnoPruneHeroNoncon(r, ir, hKey);
    return true;
  }
  const nc = _hypnoEnsureHeroNoncon(r, hKey);
  if (!nc) return false;
  nc.hypno_used = b;
  return true;
}

// 切換單一女角暗示（自動套用實機 100% 鎖定互斥規則，回傳被自動消除的互斥項陣列）
function toggleHeroineHypnoSuggestion(root, hKey, sugKey, enable, initRoot = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  const k = String(sugKey || '').trim();
  if (!r?.heroines?.[hKey] || !k) return { changed: false, removedMutex: [] };

  const curNc = r.heroines[hKey].pack?.noncon;
  const prevList = Array.isArray(curNc?.suggestions) ? curNc.suggestions.slice() : [];
  const on = Boolean(enable);

  if (on) {
    const mutexToRemove = getHypnoSuggestionMutexTargets(k, prevList);
    const nextList = prevList.filter(x => !mutexToRemove.includes(x));
    const alreadyHas = nextList.includes(k);
    if (!alreadyHas) nextList.push(k);

    if (alreadyHas && mutexToRemove.length === 0) {
      return { changed: false, removedMutex: [] };
    }
    const nc = _hypnoEnsureHeroNoncon(r, hKey);
    nc.suggestions = nextList;
    if (prevList.length === 0 && nc.suggest_since === undefined) {
      nc.suggest_since = Math.max(1, Math.round(Number(r.day) || 1));
    }
    return { changed: true, removedMutex: mutexToRemove };
  }

  if (!prevList.includes(k)) return { changed: false, removedMutex: [] };
  const nextList = prevList.filter(x => x !== k);
  const iNc = ir?.heroines?.[hKey]?.pack?.noncon;
  const nc = _hypnoEnsureHeroNoncon(r, hKey);
  if (nextList.length === 0) {
    if (iNc?.suggestions === undefined) delete nc.suggestions;
    else nc.suggestions = [];
    if (iNc?.suggest_since === undefined) delete nc.suggest_since;
  } else {
    nc.suggestions = nextList;
  }
  _hypnoPruneHeroNoncon(r, ir, hKey);
  return { changed: true, removedMutex: [] };
}

function setHeroineHypnoOutfitSuggestion(root, hKey, mode, initRoot = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  if (!r?.heroines?.[hKey]) return false;
  if (mode === 'wear_underwear' || mode === 'wear_nude') {
    return toggleHeroineHypnoSuggestion(r, hKey, mode, true, ir).changed;
  }
  // mode === 'normal'：同時關閉兩項衣著暗示
  const r1 = toggleHeroineHypnoSuggestion(r, hKey, 'wear_underwear', false, ir);
  const r2 = toggleHeroineHypnoSuggestion(r, hKey, 'wear_nude', false, ir);
  return r1.changed || r2.changed;
}

function clearHeroineHypnoSuggestions(root, hKey, initRoot = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  const nc = r?.heroines?.[hKey]?.pack?.noncon;
  if (!nc || !Array.isArray(nc.suggestions) || nc.suggestions.length === 0) return false;
  const iNc = ir?.heroines?.[hKey]?.pack?.noncon;
  if (iNc?.suggestions === undefined) delete nc.suggestions;
  else nc.suggestions = [];
  if (iNc?.suggest_since === undefined) delete nc.suggest_since;
  _hypnoPruneHeroNoncon(r, ir, hKey);
  return true;
}

function setHeroineSugDays(root, hKey, daysVal, initRoot = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  const num = Math.round(Number(daysVal));
  if (!r?.heroines?.[hKey] || !Number.isFinite(num)) return false;
  const clamped = Math.max(0, Math.min(9999, num));
  const iVal = ir?.heroines?.[hKey]?.pack?.noncon?.sug_days;
  if (clamped === 0 && iVal === undefined) {
    if (r.heroines[hKey].pack?.noncon) delete r.heroines[hKey].pack.noncon.sug_days;
    _hypnoPruneHeroNoncon(r, ir, hKey);
    return true;
  }
  const nc = _hypnoEnsureHeroNoncon(r, hKey);
  nc.sug_days = clamped;
  return true;
}

function setHeroineSuggestSince(root, hKey, dayVal, initRoot = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  if (!r?.heroines?.[hKey]) return false;
  const raw = String(dayVal ?? '').trim();
  if (raw === '') {
    if (r.heroines[hKey].pack?.noncon) delete r.heroines[hKey].pack.noncon.suggest_since;
    _hypnoPruneHeroNoncon(r, ir, hKey);
    return true;
  }
  const num = Math.round(Number(raw));
  if (!Number.isFinite(num)) return false;
  const nc = _hypnoEnsureHeroNoncon(r, hKey);
  nc.suggest_since = Math.max(1, Math.min(9999, num));
  return true;
}

function toggleHeroineHypnoAccept(root, hKey, targetHeroKey, enable, initRoot = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  const tk = String(targetHeroKey || '').trim();
  if (!r?.heroines?.[hKey] || !tk || tk === hKey) return false;

  const prev = Array.isArray(r.heroines[hKey].pack?.noncon?.hypno_accepts)
    ? r.heroines[hKey].pack.noncon.hypno_accepts.slice()
    : [];
  const on = Boolean(enable);

  if (on) {
    if (prev.includes(tk)) return false;
    const nc = _hypnoEnsureHeroNoncon(r, hKey);
    nc.hypno_accepts = [...prev, tk].sort();
    return true;
  }

  if (!prev.includes(tk)) return false;
  const next = prev.filter(x => x !== tk);
  const iNc = ir?.heroines?.[hKey]?.pack?.noncon;
  const nc = _hypnoEnsureHeroNoncon(r, hKey);
  if (next.length === 0 && iNc?.hypno_accepts === undefined) {
    delete nc.hypno_accepts;
  } else {
    nc.hypno_accepts = next;
  }
  _hypnoPruneHeroNoncon(r, ir, hKey);
  return true;
}

function setHeroinePerceptionFlag(root, hKey, key, val, initRoot = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  if (!r?.heroines?.[hKey] || !key) return false;

  if (key === 'cycle_safe' || key === 'innocent') {
    const b = Boolean(val);
    if (!b) {
      if (r.heroines[hKey].pack?.noncon?.perception) {
        delete r.heroines[hKey].pack.noncon.perception[key];
      }
      _hypnoPruneHeroNoncon(r, ir, hKey);
      return true;
    }
    const nc = _hypnoEnsureHeroNoncon(r, hKey);
    if (!nc.perception || typeof nc.perception !== 'object') nc.perception = {};
    nc.perception[key] = true;
    return true;
  }

  if (key.startsWith('relation_')) {
    const s = String(val || '').trim();
    if (!s) {
      if (r.heroines[hKey].pack?.noncon?.perception) {
        delete r.heroines[hKey].pack.noncon.perception[key];
      }
      _hypnoPruneHeroNoncon(r, ir, hKey);
      return true;
    }
    const nc = _hypnoEnsureHeroNoncon(r, hKey);
    if (!nc.perception || typeof nc.perception !== 'object') nc.perception = {};
    nc.perception[key] = s;
    return true;
  }
  return false;
}

function setHeroinePregBelievesFromHypno(root, hKey, actorId) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const preg = r?.heroines?.[hKey]?.self?.pregnancy;
  if (!preg || typeof preg !== 'object') return false;
  const val = String(actorId || '').trim();
  preg.believes = val;
  return true;
}

function clearHeroinePerceptionAll(root, hKey, initRoot = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  if (!r?.heroines?.[hKey]) return false;
  if (r.heroines[hKey].pack?.noncon) {
    delete r.heroines[hKey].pack.noncon.perception;
  }
  _hypnoPruneHeroNoncon(r, ir, hKey);
  return true;
}

function resetHeroineRewriteQuota(root, hKey, initRoot = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  const nc = r?.heroines?.[hKey]?.pack?.noncon;
  if (!nc || typeof nc !== 'object') return false;
  let changed = false;
  if (nc.rewrite_used !== undefined) {
    delete nc.rewrite_used;
    changed = true;
  }
  if (nc.rewrite_day !== undefined && Number(nc.rewrite_day) !== -1) {
    nc.rewrite_day = -1;
    changed = true;
  }
  _hypnoPruneHeroNoncon(r, ir, hKey);
  return changed;
}

function resetAllHeroinesRewriteQuota(root, initRoot = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  if (!r || !r.heroines) return 0;
  let count = 0;
  _hypnoGetHeroKeys(r).forEach(hk => {
    if (resetHeroineRewriteQuota(r, hk, initRoot)) count += 1;
  });
  return count;
}

function revertHeroineHypno(root, initRoot, hKey) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  if (!r?.heroines?.[hKey]) return false;
  const iNc = ir?.heroines?.[hKey]?.pack?.noncon;
  _HYPNO_HERO_FIELDS.forEach(f => {
    if (iNc && Object.prototype.hasOwnProperty.call(iNc, f)) {
      const nc = _hypnoEnsureHeroNoncon(r, hKey);
      nc[f] = _hypnoDeepClone(iNc[f]);
    } else if (r.heroines[hKey].pack?.noncon) {
      delete r.heroines[hKey].pack.noncon[f];
    }
  });
  const iPreg = ir?.heroines?.[hKey]?.self?.pregnancy;
  const curPreg = r.heroines[hKey].self?.pregnancy;
  if (curPreg && typeof curPreg === 'object' && iPreg && Object.prototype.hasOwnProperty.call(iPreg, 'believes')) {
    curPreg.believes = _hypnoDeepClone(iPreg.believes);
  }
  _hypnoPruneHeroNoncon(r, ir, hKey);
  return true;
}

// ============================================================================
// D. 房客催眠操控與威脅把柄（men.<m>.pack.noncon + taste_pin + steer）
// ============================================================================

function listMenHypnoStates(root = null, initRoot = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  if (!r || !r.men || typeof r.men !== 'object') return [];

  const activeMen = _hypnoGetActiveMen(r);
  return activeMen.map(mKey => {
    const m = r.men[mKey] || {};
    const im = ir?.men?.[mKey] || {};
    const nc = (m.pack?.noncon && typeof m.pack.noncon === 'object') ? m.pack.noncon : {};
    const iNc = (im.pack?.noncon && typeof im.pack.noncon === 'object') ? im.pack.noncon : {};

    const suggestions = Array.isArray(nc.suggestions)
      ? nc.suggestions.filter(x => typeof x === 'string' && x.trim().length > 0)
      : [];
    const held = (nc.held && typeof nc.held === 'object' && !Array.isArray(nc.held)) ? nc.held : {};
    const hasHeld = Boolean(held.about || held.kind);
    const steer = (m.steer && typeof m.steer === 'object') ? m.steer : {};
    const steerId = String(steer.id || '').trim();
    const steerDays = Math.max(0, Math.round(Number(steer.days) || 0));
    const tastePin = String(m.taste_pin || '').trim();
    const gaveUp = Array.isArray(nc.gave_up) ? nc.gave_up.slice() : [];

    const changedFields = [];
    _HYPNO_MAN_NONCON_FIELDS.forEach(f => {
      if (_hypnoStableJson(nc[f]) !== _hypnoStableJson(iNc[f])) changedFields.push(`pack.noncon.${f}`);
    });
    if (_hypnoStableJson(m.taste_pin) !== _hypnoStableJson(im.taste_pin)) changedFields.push('taste_pin');
    if (_hypnoStableJson(m.steer) !== _hypnoStableJson(im.steer)) changedFields.push('steer');

    return {
      mKey,
      name: String(m.name || mKey),
      hypno: Boolean(nc.hypno),
      sleepDrug: Boolean(nc.sleep_drug),
      suggestions,
      hasHandsOff: suggestions.includes('hands_off'),
      hasObey: suggestions.includes('obey'),
      tastePin,
      steerId,
      steerDays,
      hasSteer: Boolean(steerId && steerDays > 0),
      held: hasHeld ? { about: String(held.about || ''), kind: String(held.kind || ''), day: Number(held.day || 1) } : null,
      hasHeld,
      heldHandsOff: String(nc.held_hands_off || ''),
      heldSteer: String(nc.held_steer || ''),
      gaveUp,
      changedFields,
      hasChanges: changedFields.length > 0
    };
  });
}

function setManHypnoActive(root, mKey, active, initRoot = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  if (!r?.men?.[mKey]) return false;
  const b = Boolean(active);
  const iVal = ir?.men?.[mKey]?.pack?.noncon?.hypno;
  if (!b && iVal === undefined) {
    if (r.men[mKey].pack?.noncon) delete r.men[mKey].pack.noncon.hypno;
    _hypnoPruneManNoncon(r, ir, mKey);
    return true;
  }
  const nc = _hypnoEnsureManNoncon(r, mKey);
  nc.hypno = b;
  return true;
}

function setManSleepDrug(root, mKey, active, initRoot = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  if (!r?.men?.[mKey]) return false;
  const b = Boolean(active);
  const iVal = ir?.men?.[mKey]?.pack?.noncon?.sleep_drug;
  if (!b && iVal === undefined) {
    if (r.men[mKey].pack?.noncon) delete r.men[mKey].pack.noncon.sleep_drug;
    _hypnoPruneManNoncon(r, ir, mKey);
    return true;
  }
  const nc = _hypnoEnsureManNoncon(r, mKey);
  nc.sleep_drug = b;
  return true;
}

function toggleManHypnoSuggestion(root, mKey, sugId, enable, initRoot = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  const k = String(sugId || '').trim();
  if (!r?.men?.[mKey] || !k) return false;

  const prev = Array.isArray(r.men[mKey].pack?.noncon?.suggestions)
    ? r.men[mKey].pack.noncon.suggestions.slice()
    : [];
  const on = Boolean(enable);

  if (on) {
    if (prev.includes(k)) return false;
    const nc = _hypnoEnsureManNoncon(r, mKey);
    nc.suggestions = [...prev, k];
    return true;
  }

  if (!prev.includes(k)) return false;
  const next = prev.filter(x => x !== k);
  const iNc = ir?.men?.[mKey]?.pack?.noncon;
  const nc = _hypnoEnsureManNoncon(r, mKey);
  if (next.length === 0 && iNc?.suggestions === undefined) {
    delete nc.suggestions;
  } else {
    nc.suggestions = next;
  }
  _hypnoPruneManNoncon(r, ir, mKey);
  return true;
}

function setManTastePin(root, mKey, heroId, initRoot = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  const m = r?.men?.[mKey];
  if (!m) return false;
  const val = String(heroId || '').trim();
  const iVal = ir?.men?.[mKey]?.taste_pin;
  if (!val) {
    if (iVal === undefined) delete m.taste_pin;
    else m.taste_pin = '';
    return true;
  }
  m.taste_pin = val;
  return true;
}

function setManSteer(root, mKey, heroId, days = 3, initRoot = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  const m = r?.men?.[mKey];
  if (!m) return false;
  const id = String(heroId || '').trim();
  const d = Math.max(0, Math.min(999, Math.round(Number(days) || 0)));
  const iVal = ir?.men?.[mKey]?.steer;

  if (!id || d <= 0) {
    if (iVal === undefined) delete m.steer;
    else m.steer = { days: 0, id: '' };
    return true;
  }
  m.steer = { days: d, id };
  return true;
}

function setManHeld(root, mKey, heldSpec, initRoot = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  if (!r?.men?.[mKey]) return false;
  const iHeld = ir?.men?.[mKey]?.pack?.noncon?.held;

  if (!heldSpec || (!heldSpec.about && !heldSpec.kind)) {
    if (r.men[mKey].pack?.noncon) {
      if (iHeld === undefined) delete r.men[mKey].pack.noncon.held;
      else r.men[mKey].pack.noncon.held = {};
    }
    _hypnoPruneManNoncon(r, ir, mKey);
    return true;
  }

  const nc = _hypnoEnsureManNoncon(r, mKey);
  nc.held = {
    about: String(heldSpec.about || '').trim(),
    day: Math.max(1, Math.round(Number(heldSpec.day || r.day || 1))),
    kind: String(heldSpec.kind || 'cheat').trim() || 'cheat'
  };
  return true;
}

function setManNonconAdvField(root, mKey, field, val, initRoot = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  if (!r?.men?.[mKey] || (field !== 'held_hands_off' && field !== 'held_steer')) return false;
  const str = String(val ?? '').trim();
  const iVal = ir?.men?.[mKey]?.pack?.noncon?.[field];
  if (!str && iVal === undefined) {
    if (r.men[mKey].pack?.noncon) delete r.men[mKey].pack.noncon[field];
    _hypnoPruneManNoncon(r, ir, mKey);
    return true;
  }
  const nc = _hypnoEnsureManNoncon(r, mKey);
  nc[field] = str;
  return true;
}

function revertManHypno(root, initRoot, mKey) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  const m = r?.men?.[mKey];
  if (!m) return false;
  const im = ir?.men?.[mKey];
  const iNc = im?.pack?.noncon;

  _HYPNO_MAN_NONCON_FIELDS.forEach(f => {
    if (iNc && Object.prototype.hasOwnProperty.call(iNc, f)) {
      const nc = _hypnoEnsureManNoncon(r, mKey);
      nc[f] = _hypnoDeepClone(iNc[f]);
    } else if (m.pack?.noncon) {
      delete m.pack.noncon[f];
    }
  });

  if (im && Object.prototype.hasOwnProperty.call(im, 'taste_pin')) {
    m.taste_pin = _hypnoDeepClone(im.taste_pin);
  } else {
    delete m.taste_pin;
  }

  if (im && Object.prototype.hasOwnProperty.call(im, 'steer')) {
    m.steer = _hypnoDeepClone(im.steer);
  } else {
    delete m.steer;
  }

  _hypnoPruneManNoncon(r, ir, mKey);
  return true;
}

// 格式化單筆女角／房客催眠暗示文字（純邏輯，供統計圖表與因果歸因共用）
function formatHeroineSuggestionLabel(sugKey, root = null) {
  const k = String(sugKey || '').trim();
  if (!k) return '';
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const pcName = r?.pc?.name || (typeof L === 'function' ? L('common.pc_default') : '主人公');
  const fmtL = (lKey, fb, vars = null) => {
    if (typeof L === 'function') {
      const v = L(lKey, vars);
      if (v && v !== lKey) return v;
    }
    let out = String(fb || lKey);
    if (vars) {
      Object.entries(vars).forEach(([vk, vv]) => { out = out.replaceAll(`{${vk}}`, String(vv)); });
    }
    return out;
  };
  const st = HYPNO_HERO_STATIC_SUGGESTIONS.find(s => s.id === k);
  if (st) return fmtL(st.labelKey, st.fallback, { pc: pcName });
  const sep = k.indexOf(':');
  if (sep > 0) {
    const pref = k.slice(0, sep);
    const mKey = k.slice(sep + 1);
    const tpl = HYPNO_HERO_MAN_SUGGESTION_TEMPLATES.find(t => t.prefix === pref);
    if (tpl) {
      const manName = r?.men?.[mKey]?.name || mKey;
      return fmtL(tpl.labelKey, tpl.fallback, { man: manName, pc: pcName });
    }
  }
  return k;
}

function formatManSuggestionLabel(sugId, root = null) {
  const k = String(sugId || '').trim();
  if (!k) return '';
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const pcName = r?.pc?.name || (typeof L === 'function' ? L('common.pc_default') : '主人公');
  const spec = HYPNO_MAN_SUGGESTION_SPECS.find(s => s.id === k);
  if (!spec) return k;
  if (typeof L === 'function') {
    const v = L(spec.labelKey, { pc: pcName });
    if (v && v !== spec.labelKey) return v;
  }
  return String(spec.fallback || k).replaceAll('{pc}', pcName);
}
