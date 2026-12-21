// === 共用遊戲邏輯層：hypno_logic.js（v4.11.7：催眠裝置與女角催眠狀態資料驅動純邏輯引擎，嚴格零 DOM／零全域視窗依賴／零 alert・confirm） ===

const HYPNO_TRIAL_MAX_STAGE = 2;

// 100% 依實檔（save_61~77）驗證鎖定之階段門檻與點數發放表
const HYPNO_STAGE_RULES = [
  { stage: 0, minDepth: 0,  totalPoints: 1 },
  { stage: 1, minDepth: 30, totalPoints: 4 },
  { stage: 2, minDepth: 80, totalPoints: 5 }
];

// 女角催眠深度分級門檻（實測：Lv1 0~<30、Lv2 30~<100、Lv3 100+）
const HYPNO_DEPTH_LEVELS = [
  { lv: 1, min: 0 },
  { lv: 2, min: 30 },
  { lv: 3, min: 100 }
];

// 資料驅動技能樹定義（僅收錄實檔 100% 鎖定之體驗版 0~2 階 5 項精確鍵名；階段 3~6 預留正式版擴充插槽）
const HYPNO_SKILL_BRANCHES = [
  { id: 'mind',   labelKey: 'hypno.branch.mind',   fallback: '操弄內心' },
  { id: 'brain',  labelKey: 'hypno.branch.brain',  fallback: '操弄頭腦' },
  { id: 'direct', labelKey: 'hypno.branch.direct', fallback: '束縛' }
];

const HYPNO_SKILL_SPECS = [
  {
    id: 'rewrite',
    branch: 'mind',
    minStage: 0,
    maxLv: 2,
    requires: null,
    labelKey: 'hypno.skill.rewrite',
    fallback: '數值改寫',
    descKey: 'hypno.skill.rewrite.desc',
    descFallback: 'Lv1 單日 ±5、Lv2（搭配深度 Lv2）單日 ±20（好感／心情／性慾／寂寞／同性親密度）'
  },
  {
    id: 'rewrite_body',
    branch: 'mind',
    minStage: 2,
    maxLv: 1,
    requires: { id: 'rewrite', lv: 2 },
    labelKey: 'hypno.skill.rewrite_body',
    fallback: '開發度改寫',
    descKey: 'hypno.skill.rewrite_body.desc',
    descFallback: '解鎖改寫女角對各對象之開發度（單日額度同受催眠深度限制）'
  },
  {
    id: 'perception',
    branch: 'brain',
    minStage: 1,
    maxLv: 1,
    requires: null,
    labelKey: 'hypno.skill.perception',
    fallback: '認知改變',
    descKey: 'hypno.skill.perception.desc',
    descFallback: '解鎖「今天的認定」覆寫（安全日、不算無套、對各對象關係認知）'
  },
  {
    id: 'memory',
    branch: 'brain',
    minStage: 2,
    maxLv: 1,
    requires: { id: 'perception', lv: 1 },
    labelKey: 'hypno.skill.memory',
    fallback: '刪除記憶',
    descKey: 'hypno.skill.memory.desc',
    descFallback: '清除女角得知的指定對象情報或「舉止反常」記憶（不動親密紀錄）'
  },
  {
    id: 'order',
    branch: 'direct',
    minStage: 2,
    maxLv: 1,
    requires: null,
    labelKey: 'hypno.skill.order',
    fallback: '命令',
    descKey: 'hypno.skill.order.desc',
    descFallback: '命令前往指定地點、叫過來、去吵架或慫恿親密行為'
  }
];

// 10 種正式關係枚舉（供 perception.relation_<actor> 覆寫下拉使用）
const HYPNO_PERCEPTION_RELATIONS = [
  'stranger', 'friend', 'crush', 'lover', 'wavering',
  'quarrel', 'ex', 'hate', 'coerced', 'submit'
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
  if (Object.keys(nc).length === 0 && iNc === undefined) {
    delete h.pack.noncon;
  }
  if (h.pack && Object.keys(h.pack).length === 0 && ih?.pack === undefined) {
    delete h.pack;
  }
}

// ============================================================================
// A. 催眠深度等級與裝置總覽計算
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
  if (s > HYPNO_TRIAL_MAX_STAGE) return HYPNO_STAGE_RULES[HYPNO_STAGE_RULES.length - 1].totalPoints;
  return 1;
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
    const rwCnt = (hnc.rewrite_used && typeof hnc.rewrite_used === 'object') ? Object.keys(hnc.rewrite_used).length : 0;
    totalRewriteEntries += rwCnt;
    if (rwCnt > 0 || (hnc.rewrite_day !== undefined && Number(hnc.rewrite_day) >= 0)) {
      hasAnyRewriteQuota = true;
    }
  });

  const stage = Number.isFinite(Number(dev.stage)) ? Math.max(0, Math.round(Number(dev.stage))) : 0;
  const totalPoints = getHypnoPointsForStage(stage);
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
    const stageMet = stage >= spec.minStage;
    const changed = _hypnoStableJson(taken[spec.id]) !== _hypnoStableJson(iTaken[spec.id]);
    return {
      ...spec,
      curLv,
      initLv,
      prereqMet,
      stageMet,
      changed
    };
  });

  const nextStageRule = HYPNO_STAGE_RULES.find(x => x.stage === stage + 1) || null;
  const depthToNextStage = nextStageRule ? Math.max(0, Math.ceil(nextStageRule.minDepth - totalDepth)) : 0;

  return {
    hypnoCast: Boolean(nc.hypno_cast),
    stage,
    depthBase: dev.depth_base !== undefined ? Number(dev.depth_base) : -1,
    owned: dev.owned !== undefined ? Boolean(dev.owned) : undefined,
    full: dev.full !== undefined ? Boolean(dev.full) : undefined,
    totalDepth: Math.round(totalDepth * 100) / 100,
    activeHeroCount,
    hasDepthHeroCount,
    totalRewriteEntries,
    hasAnyRewriteQuota,
    totalPoints,
    spentPoints,
    remainingPoints,
    isOverSpent,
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
  const s = Math.max(0, Math.min(HYPNO_TRIAL_MAX_STAGE, Math.round(Number(nextStage) || 0)));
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

function applyHypnoTrialMaxPreset(root, { maxAllSkills = false } = {}, initRoot = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  if (!r) return false;
  const nc = _hypnoEnsureTopNoncon(r);
  nc.hypno_cast = true;
  const dev = _hypnoEnsureDevice(r);
  dev.stage = HYPNO_TRIAL_MAX_STAGE;
  dev.depth_base = 0;

  if (maxAllSkills) {
    if (!dev.taken || typeof dev.taken !== 'object') dev.taken = {};
    HYPNO_SKILL_SPECS.forEach(spec => {
      dev.taken[spec.id] = spec.maxLv;
    });
  }
  return true;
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
// C. 女角催眠狀態、認知覆寫與今日改寫額度管理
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

    const rewriteDay = nc.rewrite_day !== undefined ? Number(nc.rewrite_day) : -1;
    const rewriteUsed = (nc.rewrite_used && typeof nc.rewrite_used === 'object') ? nc.rewrite_used : {};
    const rewriteUsedEntries = Object.entries(rewriteUsed);
    const depthDone = (nc.depth_done && typeof nc.depth_done === 'object') ? nc.depth_done : {};
    const hypnoRel = (nc.hypno_rel && typeof nc.hypno_rel === 'object') ? nc.hypno_rel : {};

    const hypnoFields = ['hypno', 'depth', 'hypno_used', 'hypno_rel', 'perception', 'rewrite_day', 'rewrite_used', 'depth_done'];
    const changedFields = hypnoFields.filter(f => _hypnoStableJson(nc[f]) !== _hypnoStableJson(iNc[f]));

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
      perception,
      cycleSafe: Boolean(perception.cycle_safe),
      innocent: Boolean(perception.innocent),
      relOverrides,
      hasPerception: Boolean(perception.cycle_safe || perception.innocent || relOverrides.length > 0),
      actorIdsForPerception,
      rewriteDay,
      isRewriteToday: rewriteDay === curDay && rewriteUsedEntries.length > 0,
      rewriteUsed,
      rewriteUsedCount: rewriteUsedEntries.length,
      depthDone,
      hypnoRel,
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
  const hypnoFields = ['hypno', 'depth', 'hypno_used', 'hypno_rel', 'perception', 'rewrite_day', 'rewrite_used', 'depth_done'];
  hypnoFields.forEach(f => {
    if (iNc && Object.prototype.hasOwnProperty.call(iNc, f)) {
      const nc = _hypnoEnsureHeroNoncon(r, hKey);
      nc[f] = _hypnoDeepClone(iNc[f]);
    } else if (r.heroines[hKey].pack?.noncon) {
      delete r.heroines[hKey].pack.noncon[f];
    }
  });
  _hypnoPruneHeroNoncon(r, ir, hKey);
  return true;
}
