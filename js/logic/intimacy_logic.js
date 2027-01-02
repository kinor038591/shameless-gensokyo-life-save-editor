// === 共用遊戲邏輯層：intimacy_logic.js（現行懷孕與產後直編 ＋ 全女角殘留／創傷／出軌掃描與定向抹除預檢，嚴格零 DOM／零全域視窗依賴／零 alert・confirm） ===

const PREG_CONCEIVED_HOW_VALUES = ['drunk', 'forced']; // 實檔已觀測值（空字串表一般／未標記）

// 進階實驗模式用：懷孕與產後進階／待驗證欄位資料驅動規格表
const PREG_ADV_FIELD_SPECS = [
  // self.pregnancy 細部旗標
  { group: 'pregnancy', tokens: ['self', 'pregnancy', 'days_frac'],   type: 'number',  min: 0,   max: 1,    step: 0.1, labelKey: 'preg.adv.days_frac',      fallback: '天數小數進度',       tip: '當日跨時段累加之小數進度' },
  { group: 'pregnancy', tokens: ['self', 'pregnancy', 'known_day'],   type: 'number',  min: 0,   max: 9999, step: 1,   labelKey: 'preg.adv.known_day',      fallback: '察覺當日',           tip: '滿 {aware} 天察覺懷孕之天數' },
  { group: 'pregnancy', tokens: ['self', 'pregnancy', 'known_slot'],  type: 'number',  min: 0,   max: 5,    step: 1,   labelKey: 'preg.adv.known_slot',     fallback: '察覺時段',           tip: '察覺懷孕時之時段編號 (0–5)' },
  { group: 'pregnancy', tokens: ['self', 'pregnancy', 'forced'],      type: 'boolean',                                  labelKey: 'preg.adv.forced',         fallback: '無意識／強迫受孕',   tip: '醉倒或強迫受孕時為 true（影響第 {aware} 天結算狀態機）' },
  { group: 'pregnancy', tokens: ['self', 'pregnancy', 'aware_forced'],type: 'boolean',                                  labelKey: 'preg.adv.aware_forced',   fallback: '有意識強迫受孕',     tip: '女方知情且為強迫導致受孕' },
  { group: 'pregnancy', tokens: ['self', 'pregnancy', 'thought'],     type: 'boolean',                                  labelKey: 'preg.adv.thought',        fallback: '懷疑／思索中',       tip: '察覺前後之內心思索旗標' },
  { group: 'pregnancy', tokens: ['self', 'pregnancy', 'denied'],      type: 'boolean',                                  labelKey: 'preg.adv.denied',         fallback: '曾遭否認',           tip: '攤牌時對象否認之紀錄旗標' },
  { group: 'pregnancy', tokens: ['self', 'pregnancy', 'puzzled'],     type: 'boolean',                                  labelKey: 'preg.adv.puzzled',        fallback: '困惑不知生父',       tip: '無有效候選對象時之困惑旗標' },

  // self.pregnancy.man_lover（男房客戀人得知懷孕狀態）
  { group: 'man_lover', tokens: ['self', 'pregnancy', 'man_lover', 'man'],  type: 'actor',   allowEmpty: true, allowUnknown: false, labelKey: 'preg.adv.ml_man',  fallback: '男戀人對象',     tip: '涉及懷孕反應事件之男房客 ID' },
  { group: 'man_lover', tokens: ['self', 'pregnancy', 'man_lover', 'case'], type: 'string',                                         labelKey: 'preg.adv.ml_case', fallback: '戀人反應分支',   tip: '男房客戀人得知懷孕時之事件分支代碼（待驗證）' },
  { group: 'man_lover', tokens: ['self', 'pregnancy', 'man_lover', 'done'], type: 'boolean',                                        labelKey: 'preg.adv.ml_done', fallback: '戀人事件已結案', tip: '是否已跑完男戀人懷孕反應事件' },
  { group: 'man_lover', tokens: ['self', 'pregnancy', 'man_lover', 'hide'], type: 'boolean',                                        labelKey: 'preg.adv.ml_hide', fallback: '隱瞞男戀人',     tip: '是否選擇向男房客戀人隱瞞懷孕' },

  // pack.noncon.preg_*（懷孕後續追蹤與結局紀錄）
  { group: 'noncon_preg', tokens: ['pack', 'noncon', 'preg_kept_of'],    type: 'number',  min: -1, max: 9999, step: 1, labelKey: 'preg.adv.nc_kept_of',    fallback: '已決定留胎受孕日', tip: '攤牌後決定保留胎兒所對應之受孕日' },
  { group: 'noncon_preg', tokens: ['pack', 'noncon', 'preg_after_look'], type: 'boolean',                             labelKey: 'preg.adv.nc_after_look', fallback: '產後檢視旗標',     tip: '懷孕／產後事件追蹤旗標（待驗證）' },
  { group: 'noncon_preg', tokens: ['pack', 'noncon', 'preg_after_told'], type: 'boolean',                             labelKey: 'preg.adv.nc_after_told', fallback: '產後告知旗標',     tip: '產後告知相關旗標（待驗證）' },
  { group: 'noncon_preg', tokens: ['pack', 'noncon', 'preg_after_word'], type: 'boolean',                             labelKey: 'preg.adv.nc_after_word', fallback: '產後台詞旗標',     tip: '產後專屬對話觸發旗標（待驗證）' },
  { group: 'noncon_preg', tokens: ['pack', 'noncon', 'preg_end_day'],    type: 'number',  min: -1, max: 9999, step: 1, labelKey: 'preg.adv.nc_end_day',    fallback: '懷孕結束日',       tip: '懷孕結束之記錄日（待驗證）' },
  { group: 'noncon_preg', tokens: ['pack', 'noncon', 'preg_ended'],      type: 'number',  min: 0, max: 999,  step: 1, labelKey: 'preg.adv.nc_ended',      fallback: '懷孕結束次數',     tip: '累計懷孕結束計數（待驗證）' },
  { group: 'noncon_preg', tokens: ['pack', 'noncon', 'preg_ended_day'],  type: 'number',  min: -1, max: 9999, step: 1, labelKey: 'preg.adv.nc_ended_day',  fallback: '最近結束日',       tip: '最近一次懷孕結束日（待驗證）' },

  // self 懷孕週期與育兒紀錄（ver 1.00 / 1.01 實測確認 birth_days = 距生產天數 3–60，預設 14，察覺門檻為一半天數）
  { group: 'postpartum', tokens: ['self', 'birth_days'],     type: 'number', min: 3, max: 60,   step: 1, labelKey: 'preg.adv.birth_days',     fallback: '距生產天數',   tip: '懷孕到生產所需天數（3–60 天，預設 14；察覺懷孕與肚子變大為一半天數）' },
  { group: 'postpartum', tokens: ['self', 'child_talk_day'], type: 'number', min: 0, max: 9999, step: 1, labelKey: 'preg.adv.child_talk_day', fallback: '談論孩子日',   tip: '最近一次觸發育兒／孩子對話之天數' }
];

const DEFAULT_HEROINE_BIRTH_DAYS = 14;

// 實機判定為浮點半數（days >= birth_days / 2.0），對整數天數等價於 Math.ceil(birthDays / 2)（例：3→2、14→7）
function getHeroineBirthDaysInfo(heroObj) {
  const raw = heroObj?.self?.birth_days;
  const hasCustom = raw !== undefined && raw !== null && raw !== '';
  const parsed = Number(raw);
  const birthDays = (hasCustom && Number.isFinite(parsed) && parsed > 0) ? Math.round(parsed) : DEFAULT_HEROINE_BIRTH_DAYS;
  const awareDay = Math.max(1, Math.ceil(birthDays / 2));
  const maxPregDays = Math.max(0, birthDays - 1);
  return { birthDays, awareDay, maxPregDays, hasCustom };
}

// 統一判定懷孕階段：實機「察覺懷孕與肚子變大是在一半的天數時 (awareDay)」
// hasBelly = known || days >= awareDay（已顯懷／有孕肚）；否則為初期尚無孕肚 (isEarlyNoBelly)
function getHeroinePregnancyStageInfo(heroObj) {
  const preg = (heroObj?.self?.pregnancy && typeof heroObj.self.pregnancy === 'object') ? heroObj.self.pregnancy : null;
  const days = Number(preg?.days) || 0;
  const by = String(preg?.by || '');
  const isPregnant = Boolean(preg && (days > 0 || by));
  const { birthDays, awareDay, maxPregDays, hasCustom } = getHeroineBirthDaysInfo(heroObj);
  const known = Boolean(preg?.known);
  const hasBelly = Boolean(isPregnant && (known || days >= awareDay));
  const isEarlyNoBelly = Boolean(isPregnant && !hasBelly);
  return { isPregnant, days, birthDays, awareDay, maxPregDays, hasCustom, known, hasBelly, isEarlyNoBelly };
}

const RESIDUAL_CATEGORIES = ['body_trace', 'trauma_lock', 'cheat_trace', 'lean_danger'];

function _intLogicDeepClone(val) {
  if (val === null || val === undefined || typeof val !== 'object') return val;
  if (typeof structuredClone === 'function') {
    try { return structuredClone(val); } catch (_) {}
  }
  return JSON.parse(JSON.stringify(val));
}

function _intLogicStableJson(val) {
  if (val === undefined) return '__UNDEF__';
  if (val === null || typeof val !== 'object') return JSON.stringify(val);
  if (Array.isArray(val)) return '[' + val.map(_intLogicStableJson).join(',') + ']';
  const ks = Object.keys(val).sort();
  return '{' + ks.map(k => JSON.stringify(k) + ':' + _intLogicStableJson(val[k])).join(',') + '}';
}

function _intLogicGetNested(obj, tokens) {
  let cur = obj;
  for (let i = 0; i < tokens.length; i++) {
    if (!cur || typeof cur !== 'object') return undefined;
    if (!Object.prototype.hasOwnProperty.call(cur, tokens[i])) return undefined;
    cur = cur[tokens[i]];
  }
  return cur;
}

function _intLogicEnsureParent(heroObj, tokens) {
  let cur = heroObj;
  for (let i = 0; i < tokens.length - 1; i++) {
    const seg = tokens[i];
    if (!cur[seg] || typeof cur[seg] !== 'object' || Array.isArray(cur[seg])) {
      cur[seg] = {};
    }
    cur = cur[seg];
  }
  return cur;
}

function _intLogicPruneEmptyParents(curHero, initHero, tokens) {
  for (let depth = tokens.length - 1; depth >= 1; depth--) {
    const parentPath = tokens.slice(0, depth);
    const parentObj = _intLogicGetNested(curHero, parentPath);
    if (!parentObj || typeof parentObj !== 'object' || Array.isArray(parentObj)) break;
    if (Object.keys(parentObj).length > 0) break;
    if (_intLogicGetNested(initHero, parentPath) !== undefined) break;

    const grandObj = depth === 1 ? curHero : _intLogicGetNested(curHero, parentPath.slice(0, -1));
    if (grandObj && typeof grandObj === 'object') {
      delete grandObj[parentPath[parentPath.length - 1]];
    }
  }
}

function _intLogicGetHeroKeys(root) {
  if (typeof getAllHeroineKeys === 'function') return getAllHeroineKeys(root);
  return Object.keys(root?.heroines || {});
}

// ============================================================================
// A. 現行懷孕與產後管理（純邏輯・懶寫入・單鍵還原剪枝）
// ============================================================================

function isHeroinePregnancyPathChanged(initRoot, curRoot, hKey, subTokens) {
  const ih = initRoot?.heroines?.[hKey];
  const ch = curRoot?.heroines?.[hKey];
  return _intLogicStableJson(_intLogicGetNested(ih, subTokens)) !== _intLogicStableJson(_intLogicGetNested(ch, subTokens));
}

function countHeroinePregnancySectionChanges(initRoot, curRoot, hKey) {
  const ih = initRoot?.heroines?.[hKey];
  const ch = curRoot?.heroines?.[hKey];
  if (!ih && !ch) return 0;

  let count = 0;
  const checkPaths = [
    ['self', 'pregnancy'],
    ['self', 'children'],
    ['self', 'birth_days'],
    ['self', 'child_talk_day'],
    ['talent_counts', 'births'],
    ['pack', 'noncon', 'preg_kept_of'],
    ['pack', 'noncon', 'preg_after_look'],
    ['pack', 'noncon', 'preg_after_told'],
    ['pack', 'noncon', 'preg_after_word'],
    ['pack', 'noncon', 'preg_end_day'],
    ['pack', 'noncon', 'preg_ended'],
    ['pack', 'noncon', 'preg_ended_day']
  ];

  const diffCount = (a, b) => {
    if (_intLogicStableJson(a) === _intLogicStableJson(b)) return 0;
    const aObj = Boolean(a && typeof a === 'object' && !Array.isArray(a));
    const bObj = Boolean(b && typeof b === 'object' && !Array.isArray(b));
    if (aObj && bObj) {
      let c = 0;
      const ks = new Set([...Object.keys(a), ...Object.keys(b)]);
      ks.forEach(k => { c += diffCount(a[k], b[k]); });
      return c;
    }
    return 1;
  };

  checkPaths.forEach(toks => {
    count += diffCount(_intLogicGetNested(ih, toks), _intLogicGetNested(ch, toks));
  });
  return count;
}

function listPregnancyAndChildRecords(root = null, initRoot = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  if (!r || !r.heroines || typeof r.heroines !== 'object') {
    return { pregnantList: [], motherList: [], allHeroKeys: [] };
  }

  const allHeroKeys = _intLogicGetHeroKeys(r);
  const pregnantList = [];
  const motherList = [];
  const curDay = Number(r.day) || 1;

  allHeroKeys.forEach(hKey => {
    const h = r.heroines[hKey];
    if (!h || typeof h !== 'object') return;
    const p = (h.self?.pregnancy && typeof h.self.pregnancy === 'object') ? h.self.pregnancy : null;
    const days = Number(p?.days) || 0;
    const by = String(p?.by || '');
    const isPregnant = Boolean(p && (days > 0 || by));
    const known = Boolean(p?.known);
    const { birthDays, awareDay, maxPregDays } = getHeroineBirthDaysInfo(h);
    const hasBelly = Boolean(isPregnant && (known || days >= awareDay));
    const isEarlyUnaware = Boolean(isPregnant && !hasBelly);
    const isDaysOverflow = Boolean(isPregnant && days >= birthDays);
    const hasMilk = Array.isArray(h.talents) && h.talents.some(t => t && t.id === 'milk');
    const children = Array.isArray(h.self?.children) ? h.self.children : [];
    const births = Number(h.talent_counts?.births) || 0;
    const changedCount = countHeroinePregnancySectionChanges(ir, r, hKey);

    const cDay = (p && p.conceived_day !== undefined && p.conceived_day !== null)
      ? Number(p.conceived_day)
      : (curDay - Math.max(1, days));

    const rec = {
      hKey,
      hero: h,
      pregnancy: p,
      isPregnant,
      hasBelly,
      isEarlyUnaware,
      isDaysOverflow,
      days,
      birthDays,
      awareDay,
      maxPregDays,
      daysRemaining: isPregnant ? Math.max(0, birthDays - days) : 0,
      conceivedDay: cDay,
      by,
      believes: String(p?.believes || ''),
      raisedBy: String(p?.raised_by || ''),
      known,
      hasMilk,
      children,
      childrenCount: children.length,
      births,
      changedCount,
      hasChanges: changedCount > 0
    };

    if (isPregnant) pregnantList.push(rec);
    if (children.length > 0 || births > 0) motherList.push(rec);
  });

  return { pregnantList, motherList, allHeroKeys };
}

function setHeroinePregnancyPathValue(root, hKey, subTokens, val, spec = null, initRoot = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  const h = r?.heroines?.[hKey];
  if (!h || !Array.isArray(subTokens) || subTokens.length === 0) return false;

  const ih = ir?.heroines?.[hKey];
  const initVal = _intLogicGetNested(ih, subTokens);
  const leaf = subTokens[subTokens.length - 1];
  const tp = spec?.type || (typeof initVal !== 'undefined' ? typeof initVal : 'string');

  if (tp === 'number') {
    const pathKey = subTokens.join('.');
    if (pathKey === 'self.birth_days') {
      const res = setHeroineBirthDaysSynced(r, hKey, val, ir);
      return Boolean(res && res.ok);
    }
    if (val === '' || val === null || val === undefined) {
      if (initVal === undefined) {
        const p = _intLogicGetNested(h, subTokens.slice(0, -1));
        if (p && typeof p === 'object') {
          delete p[leaf];
          _intLogicPruneEmptyParents(h, ih, subTokens);
        }
        return true;
      }
      return false;
    }
    const rawNum = Number(val);
    if (!Number.isFinite(rawNum)) return false;
    const isFloat = Boolean(spec && typeof spec.step === 'number' && spec.step < 1);
    let n = isFloat ? Math.round(rawNum * 100) / 100 : Math.round(rawNum);
    if (spec && typeof spec.min === 'number') n = Math.max(spec.min, n);
    if (spec && typeof spec.max === 'number') n = Math.min(spec.max, n);
    // 雙向護欄：self.pregnancy.days 嚴格不得超過該女角 birth_days - 1
    if (pathKey === 'self.pregnancy.days') {
      const { maxPregDays } = getHeroineBirthDaysInfo(h);
      n = Math.max(0, Math.min(maxPregDays, n));
    }
    const parent = _intLogicEnsureParent(h, subTokens);
    parent[leaf] = n;
    return true;
  }

  if (tp === 'boolean') {
    const b = Boolean(val);
    if (!b && initVal === undefined && spec?.lazyDeleteFalse) {
      const p = _intLogicGetNested(h, subTokens.slice(0, -1));
      if (p && typeof p === 'object') {
        delete p[leaf];
        _intLogicPruneEmptyParents(h, ih, subTokens);
      }
      return true;
    }
    const parent = _intLogicEnsureParent(h, subTokens);
    parent[leaf] = b;
    return true;
  }

  const s = String(val ?? '').trim();
  if (!s && initVal === undefined) {
    const p = _intLogicGetNested(h, subTokens.slice(0, -1));
    if (p && typeof p === 'object') {
      delete p[leaf];
      _intLogicPruneEmptyParents(h, ih, subTokens);
    }
    return true;
  }
  const parent = _intLogicEnsureParent(h, subTokens);
  parent[leaf] = s;
  return true;
}

// 寫入女角距生產天數 (self.birth_days，3–60 天，預設 14) 並雙向檢查懷孕天數：
// 若女角目前懷孕中且 self.pregnancy.days >= 新的 birth_days，自動下修為 birth_days - 1。
function setHeroineBirthDaysSynced(root, hKey, nextVal, initRoot = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  const h = r?.heroines?.[hKey];
  if (!h || typeof h !== 'object') {
    return { ok: false, birthDays: DEFAULT_HEROINE_BIRTH_DAYS, maxPregDays: DEFAULT_HEROINE_BIRTH_DAYS - 1, clampedPregDays: false, prevPregDays: 0, newPregDays: 0 };
  }

  const ih = ir?.heroines?.[hKey];
  const initRaw = _intLogicGetNested(ih, ['self', 'birth_days']);
  const hadInit = initRaw !== undefined;
  const subTokens = ['self', 'birth_days'];

  let effBirthDays = DEFAULT_HEROINE_BIRTH_DAYS;
  if (nextVal === '' || nextVal === null || nextVal === undefined) {
    if (!hadInit) {
      if (h.self && Object.prototype.hasOwnProperty.call(h.self, 'birth_days')) {
        delete h.self.birth_days;
        _intLogicPruneEmptyParents(h, ih, subTokens);
      }
    } else {
      const parent = _intLogicEnsureParent(h, subTokens);
      parent.birth_days = DEFAULT_HEROINE_BIRTH_DAYS;
    }
    effBirthDays = DEFAULT_HEROINE_BIRTH_DAYS;
  } else {
    const rawNum = Number(nextVal);
    if (!Number.isFinite(rawNum)) {
      const curInfo = getHeroineBirthDaysInfo(h);
      const curP = Number(h.self?.pregnancy?.days) || 0;
      return { ok: false, birthDays: curInfo.birthDays, maxPregDays: curInfo.maxPregDays, clampedPregDays: false, prevPregDays: curP, newPregDays: curP };
    }
    const n = Math.max(3, Math.min(60, Math.round(rawNum)));
    effBirthDays = n;
    if (!hadInit && n === DEFAULT_HEROINE_BIRTH_DAYS) {
      if (h.self && Object.prototype.hasOwnProperty.call(h.self, 'birth_days')) {
        delete h.self.birth_days;
        _intLogicPruneEmptyParents(h, ih, subTokens);
      }
    } else {
      const parent = _intLogicEnsureParent(h, subTokens);
      parent.birth_days = n;
    }
  }

  const maxPregDays = Math.max(0, effBirthDays - 1);
  const p = (h.self?.pregnancy && typeof h.self.pregnancy === 'object') ? h.self.pregnancy : null;
  const isPregnant = Boolean(p && ((Number(p.days) || 0) > 0 || p.by));
  const prevPregDays = Number(p?.days) || 0;
  let clampedPregDays = false;
  let newPregDays = prevPregDays;

  if (isPregnant && prevPregDays > maxPregDays) {
    p.days = maxPregDays;
    clampedPregDays = true;
    newPregDays = maxPregDays;
  }

  return { ok: true, birthDays: effBirthDays, maxPregDays, clampedPregDays, prevPregDays, newPregDays };
}

function toggleHeroinePregnancyCandidate(root, hKey, actorKey, included, initRoot = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const h = r?.heroines?.[hKey];
  const ak = String(actorKey || '').trim();
  if (!h || !ak) return false;
  const preg = _intLogicEnsureParent(h, ['self', 'pregnancy', 'candidates']);
  if (!Array.isArray(preg.candidates)) preg.candidates = [];

  if (included) {
    if (!preg.candidates.includes(ak)) preg.candidates.push(ak);
  } else {
    preg.candidates = preg.candidates.filter(x => x !== ak);
  }
  return true;
}

function setHeroineChildField(root, hKey, childIdx, field, val) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const arr = r?.heroines?.[hKey]?.self?.children;
  const idx = Number(childIdx);
  if (!Array.isArray(arr) || !Number.isInteger(idx) || idx < 0 || idx >= arr.length) return false;
  const rec = arr[idx];
  if (!rec || typeof rec !== 'object') return false;

  if (field === 'day') {
    const n = Math.round(Number(val));
    if (!Number.isFinite(n)) return false;
    rec.day = Math.max(0, n);
    return true;
  }
  if (field === 'father' || field === 'believes') {
    rec[field] = String(val ?? '').trim();
    return true;
  }
  return false;
}

function deleteHeroineChildAt(root, hKey, childIdx) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const arr = r?.heroines?.[hKey]?.self?.children;
  const idx = Number(childIdx);
  if (!Array.isArray(arr) || !Number.isInteger(idx) || idx < 0 || idx >= arr.length) return false;
  arr.splice(idx, 1);
  return true;
}

// 進階實驗模式用：手動新增單筆子嗣紀錄（僅寫入 self.children[]，不自動增減 talent_counts.births 或 motherly）
function addHeroineChildRecord(root, hKey, { day = 1, father = 'pc', believes = 'pc' } = {}) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const h = r?.heroines?.[hKey];
  if (!h || typeof h !== 'object') return false;
  if (!h.self || typeof h.self !== 'object') h.self = {};
  if (!Array.isArray(h.self.children)) h.self.children = [];
  const dNum = Math.round(Number(day));
  h.self.children.push({
    day: Number.isFinite(dNum) ? Math.max(0, dNum) : (Number(r.day) || 1),
    father: String(father || 'pc').trim(),
    believes: String(believes || father || 'unknown').trim()
  });
  return true;
}

function revertHeroinePregnancySubPath(root, initRoot, hKey, subTokens) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  const h = r?.heroines?.[hKey];
  if (!h || !Array.isArray(subTokens) || subTokens.length === 0) return false;

  const ih = ir?.heroines?.[hKey];
  const initVal = _intLogicGetNested(ih, subTokens);
  const leaf = subTokens[subTokens.length - 1];

  if (initVal === undefined) {
    const p = _intLogicGetNested(h, subTokens.slice(0, -1));
    if (p && typeof p === 'object') {
      delete p[leaf];
      _intLogicPruneEmptyParents(h, ih, subTokens);
    }
  } else {
    const parent = _intLogicEnsureParent(h, subTokens);
    parent[leaf] = _intLogicDeepClone(initVal);
  }
  return true;
}

function revertHeroinePregnancyAll(root, initRoot, hKey) {
  const paths = [
    ['self', 'pregnancy'],
    ['self', 'children'],
    ['self', 'birth_days'],
    ['self', 'child_talk_day'],
    ['talent_counts', 'births'],
    ['pack', 'noncon', 'preg_kept_of'],
    ['pack', 'noncon', 'preg_after_look'],
    ['pack', 'noncon', 'preg_after_told'],
    ['pack', 'noncon', 'preg_after_word'],
    ['pack', 'noncon', 'preg_end_day'],
    ['pack', 'noncon', 'preg_ended'],
    ['pack', 'noncon', 'preg_ended_day']
  ];
  paths.forEach(toks => revertHeroinePregnancySubPath(root, initRoot, hKey, toks));
  return true;
}

// ============================================================================
// B. 全女角殘留與特殊狀態掃描、安全清除與定向抹除風險預檢（服務 Tab 3-3）
// ============================================================================

function collectAllHeroineResidualStates(root = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  if (!r || !r.heroines || typeof r.heroines !== 'object') return [];

  const hKeys = _intLogicGetHeroKeys(r);
  const rows = [];
  let seq = 0;

  const pushRow = (item) => {
    seq += 1;
    rows.push({
      id: `res_${seq}`,
      hKey: item.hKey,
      category: item.category,
      kind: item.kind,
      actorKey: item.actorKey || '',
      targetKey: item.targetKey || '',
      day: (item.day !== undefined && item.day !== null && Number.isFinite(Number(item.day))) ? Number(item.day) : null,
      keyPath: item.keyPath || '',
      meta: item.meta || {}
    });
  };

  hKeys.forEach(hKey => {
    const h = r.heroines[hKey];
    if (!h || typeof h !== 'object') return;
    const self = (h.self && typeof h.self === 'object') ? h.self : {};
    const sides = (h.sides && typeof h.sides === 'object') ? h.sides : {};
    const preg = (self.pregnancy && typeof self.pregnancy === 'object') ? self.pregnancy : null;
    const { awareDay } = getHeroineBirthDaysInfo(h);
    const isEarlyPreg = Boolean(preg && preg.by && (Number(preg.days) || 0) > 0 && (Number(preg.days) || 0) < awareDay && !preg.known);

    // 1) body_trace: cum_left, mark, sleep_trace
    if (self.cum_left && typeof self.cum_left === 'object' && !Array.isArray(self.cum_left)) {
      Object.entries(self.cum_left).forEach(([actorKey, val]) => {
        if (val === undefined || val === null || val === 0 || val === false) return;
        pushRow({
          hKey, category: 'body_trace', kind: 'cum_left',
          actorKey, keyPath: `self.cum_left.${actorKey}`,
          meta: { amount: val }
        });
      });
    }
    if (self.mark && typeof self.mark === 'object' && self.mark.by) {
      pushRow({
        hKey, category: 'body_trace', kind: 'mark',
        actorKey: String(self.mark.by),
        day: self.mark.day,
        keyPath: 'self.mark',
        meta: { seen: Boolean(self.mark_seen) }
      });
    }
    if (Number(self.sleep_trace_day) > 0) {
      pushRow({
        hKey, category: 'body_trace', kind: 'sleep_trace',
        day: Number(self.sleep_trace_day),
        keyPath: 'self.sleep_trace_day',
        meta: { drunk: Boolean(self.sleep_trace_drunk) }
      });
    }

    // 2) trauma_lock: forced_by, assaulted_by/days, spite_days, heartbroken_days, remembered_assaults/coercions, repelled_day
    if (h.forced_by) {
      pushRow({
        hKey, category: 'trauma_lock', kind: 'forced_by',
        actorKey: String(h.forced_by),
        keyPath: 'forced_by'
      });
    }
    if (self.assaulted_by || Number(self.assaulted_days) > 0) {
      pushRow({
        hKey, category: 'trauma_lock', kind: 'assaulted',
        actorKey: String(self.assaulted_by || ''),
        keyPath: 'self.assaulted_by',
        meta: { days: Number(self.assaulted_days) || 0 }
      });
    }
    if (Number(self.spite_days) > 0) {
      pushRow({
        hKey, category: 'trauma_lock', kind: 'spite_days',
        keyPath: 'self.spite_days',
        meta: { days: Number(self.spite_days) }
      });
    }
    if (Number(self.heartbroken_days) > 0) {
      pushRow({
        hKey, category: 'trauma_lock', kind: 'heartbroken_days',
        keyPath: 'self.heartbroken_days',
        meta: { days: Number(self.heartbroken_days) }
      });
    }

    Object.entries(sides).forEach(([actorKey, side]) => {
      if (!side || typeof side !== 'object') return;
      if (Number(side.remembered_assaults) > 0) {
        pushRow({
          hKey, category: 'trauma_lock', kind: 'remembered_assaults',
          actorKey, keyPath: `sides.${actorKey}.remembered_assaults`,
          meta: { count: Number(side.remembered_assaults) }
        });
      }
      if (Number(side.remembered_coercions) > 0) {
        pushRow({
          hKey, category: 'trauma_lock', kind: 'remembered_coercions',
          actorKey, keyPath: `sides.${actorKey}.remembered_coercions`,
          meta: { count: Number(side.remembered_coercions) }
        });
      }
      if (Number(side.repelled_day) > 0) {
        pushRow({
          hKey, category: 'trauma_lock', kind: 'repelled_day',
          actorKey, day: Number(side.repelled_day),
          keyPath: `sides.${actorKey}.repelled_day`
        });
      }
      if (side.foul === true) {
        pushRow({
          hKey, category: 'trauma_lock', kind: 'foul',
          actorKey, keyPath: `sides.${actorKey}.foul`
        });
      }
      if (Number(side.broken_promise) > 0) {
        pushRow({
          hKey, category: 'trauma_lock', kind: 'broken_promise',
          actorKey, keyPath: `sides.${actorKey}.broken_promise`,
          meta: { count: Number(side.broken_promise) }
        });
      }
      if (Number(side.hypno_quarrel_day) > 0) {
        pushRow({
          hKey, category: 'trauma_lock', kind: 'hypno_quarrel_day',
          actorKey, day: Number(side.hypno_quarrel_day),
          keyPath: `sides.${actorKey}.hypno_quarrel_day`
        });
      }

      // 3) cheat_trace: cheat_days, cheat_ok, cheat_confronted, cheat_open, last_cheat_day（註：self_confessed 實為女方主動告白紀錄，非出軌殘留）
      if (side.cheat_days && typeof side.cheat_days === 'object' && !Array.isArray(side.cheat_days)) {
        Object.entries(side.cheat_days).forEach(([otherKey, cDay]) => {
          pushRow({
            hKey, category: 'cheat_trace', kind: 'cheat_days',
            actorKey, targetKey: otherKey,
            day: Number(cDay),
            keyPath: `sides.${actorKey}.cheat_days.${otherKey}`
          });
        });
      }
      if (side.cheat_ok && typeof side.cheat_ok === 'object' && !Array.isArray(side.cheat_ok)) {
        Object.entries(side.cheat_ok).forEach(([otherKey, okVal]) => {
          if (!okVal) return;
          pushRow({
            hKey, category: 'cheat_trace', kind: 'cheat_ok',
            actorKey, targetKey: otherKey,
            keyPath: `sides.${actorKey}.cheat_ok.${otherKey}`,
            meta: { val: okVal }
          });
        });
      }
      if (Array.isArray(side.cheat_confronted)) {
        side.cheat_confronted.forEach((cf, idx) => {
          if (!cf || typeof cf !== 'object') return;
          pushRow({
            hKey, category: 'cheat_trace', kind: 'cheat_confronted',
            actorKey,
            day: cf.day ?? cf.cheat_day,
            keyPath: `sides.${actorKey}.cheat_confronted[${idx}]`,
            meta: { idx, choice: String(cf.choice || ''), cheatDay: cf.cheat_day }
          });
        });
      }
      if (side.cheat_open) {
        pushRow({
          hKey, category: 'cheat_trace', kind: 'cheat_open',
          actorKey, keyPath: `sides.${actorKey}.cheat_open`
        });
      }
      if (Number(side.last_cheat_day) > 0) {
        pushRow({
          hKey, category: 'cheat_trace', kind: 'last_cheat_day',
          actorKey, day: Number(side.last_cheat_day),
          keyPath: `sides.${actorKey}.last_cheat_day`
        });
      }
    });

    // 4) lean_danger: self.body_lean, self.danger_log[]
    if (self.body_lean) {
      pushRow({
        hKey, category: 'lean_danger', kind: 'body_lean',
        actorKey: String(self.body_lean),
        keyPath: 'self.body_lean'
      });
    }
    if (Array.isArray(self.danger_log)) {
      self.danger_log.forEach((d, idx) => {
        if (!d || typeof d !== 'object') return;
        pushRow({
          hKey, category: 'lean_danger', kind: 'danger_log',
          actorKey: String(d.actor || ''),
          day: d.day,
          keyPath: `self.danger_log[${idx}]`,
          meta: {
            idx,
            way: String(d.way || ''),
            aware: Boolean(d.aware),
            believed: String(d.believed || ''),
            isEarlyPreg
          }
        });
      });
    }
  });

  return rows;
}

function clearHeroineResidualItem(root, item, initRoot = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  if (!r || !item || !item.hKey) return false;
  const h = r.heroines?.[item.hKey];
  const ih = ir?.heroines?.[item.hKey];
  if (!h || typeof h !== 'object') return false;
  const self = h.self;
  const side = item.actorKey ? h.sides?.[item.actorKey] : null;

  switch (item.kind) {
    case 'cum_left':
      if (self?.cum_left && Object.prototype.hasOwnProperty.call(self.cum_left, item.actorKey)) {
        delete self.cum_left[item.actorKey];
        return true;
      }
      return false;
    case 'mark':
      if (self) {
        self.mark = {};
        if (self.mark_seen !== undefined) self.mark_seen = false;
        return true;
      }
      return false;
    case 'sleep_trace':
      if (self) {
        if (ih?.self?.sleep_trace_day === undefined) delete self.sleep_trace_day;
        else self.sleep_trace_day = 0;
        if (ih?.self?.sleep_trace_drunk === undefined) delete self.sleep_trace_drunk;
        else self.sleep_trace_drunk = false;
        return true;
      }
      return false;
    case 'forced_by':
      if (ih?.forced_by === undefined) delete h.forced_by;
      else h.forced_by = '';
      return true;
    case 'assaulted':
      if (self) {
        if (ih?.self?.assaulted_by === undefined) delete self.assaulted_by;
        else self.assaulted_by = '';
        if (ih?.self?.assaulted_days === undefined) delete self.assaulted_days;
        else self.assaulted_days = 0;
        return true;
      }
      return false;
    case 'spite_days':
      if (self) { self.spite_days = 0; return true; }
      return false;
    case 'heartbroken_days':
      if (self) { self.heartbroken_days = 0; return true; }
      return false;
    case 'remembered_assaults':
      if (side) { side.remembered_assaults = 0; return true; }
      return false;
    case 'remembered_coercions':
      if (side) { side.remembered_coercions = 0; return true; }
      return false;
    case 'repelled_day':
      if (side) {
        if (ih?.sides?.[item.actorKey]?.repelled_day === undefined) delete side.repelled_day;
        else side.repelled_day = 0;
        return true;
      }
      return false;
    case 'foul':
      if (side) { side.foul = false; return true; }
      return false;
    case 'broken_promise':
      if (side) {
        if (ih?.sides?.[item.actorKey]?.broken_promise === undefined) delete side.broken_promise;
        else side.broken_promise = 0;
        return true;
      }
      return false;
    case 'hypno_quarrel_day':
      if (side) {
        if (ih?.sides?.[item.actorKey]?.hypno_quarrel_day === undefined) delete side.hypno_quarrel_day;
        else side.hypno_quarrel_day = 0;
        return true;
      }
      return false;
    case 'cheat_days':
      if (side?.cheat_days && Object.prototype.hasOwnProperty.call(side.cheat_days, item.targetKey)) {
        delete side.cheat_days[item.targetKey];
        return true;
      }
      return false;
    case 'cheat_ok':
      if (side?.cheat_ok && Object.prototype.hasOwnProperty.call(side.cheat_ok, item.targetKey)) {
        delete side.cheat_ok[item.targetKey];
        return true;
      }
      return false;
    case 'cheat_confronted':
      if (Array.isArray(side?.cheat_confronted)) {
        const idx = Number(item.meta?.idx);
        if (Number.isInteger(idx) && idx >= 0 && idx < side.cheat_confronted.length) {
          side.cheat_confronted.splice(idx, 1);
          return true;
        }
      }
      return false;
    case 'cheat_open':
      if (side) { side.cheat_open = false; return true; }
      return false;
    case 'last_cheat_day':
      if (side) { side.last_cheat_day = 0; return true; }
      return false;
    case 'body_lean':
      if (self) { self.body_lean = ''; return true; }
      return false;
    case 'danger_log':
      if (Array.isArray(self?.danger_log)) {
        const idx = Number(item.meta?.idx);
        if (Number.isInteger(idx) && idx >= 0 && idx < self.danger_log.length) {
          self.danger_log.splice(idx, 1);
          return true;
        }
      }
      return false;
    default:
      return false;
  }
}

function inspectPairWipeImpact(root, hKey, actorKey) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const h = r?.heroines?.[hKey];
  if (!h || !actorKey) {
    return { valid: false, warnings: [] };
  }
  const self = h.self || {};
  const side = h.sides?.[actorKey] || {};
  const allObj = self.sexlog?.all || {};
  const awareObj = self.sexlog?.aware || {};

  const firstSexAllRec = (allObj.first_sex && typeof allObj.first_sex === 'object') ? allObj.first_sex : null;
  const firstSexAwareRec = (awareObj.first_sex && typeof awareObj.first_sex === 'object') ? awareObj.first_sex : null;
  const isFirstPartner = self.first_partner === actorKey;
  const isFirstSexAll = firstSexAllRec?.actor === actorKey;
  const isFirstSexAware = firstSexAwareRec?.actor === actorKey;
  const firstSexIsUnaware = Boolean(
    isFirstSexAll && (!isFirstSexAware || firstSexAllRec?.sleeping || firstSexAllRec?.drunk || firstSexAllRec?.hypno)
  );
  const isFirstKissAll = allObj.first_kiss?.actor === actorKey;
  const isFirstKissAware = awareObj.first_kiss?.actor === actorKey;
  const trioWith = Array.isArray(side.trio_with) ? side.trio_with.filter(Boolean) : [];
  const lastSexIsHaremWithActor = Boolean(self.last_sex && self.last_sex.harem === true && self.last_sex.actor === actorKey);

  const otherPartnersWithSex = Object.entries(h.sides || {})
    .filter(([ak, s]) => ak !== actorKey && (Number(s?.sex_count) || 0) > 0)
    .map(([ak]) => ak);

  const innateIds = (typeof INNATE_HEROINE_TALENTS !== 'undefined' && Array.isArray(INNATE_HEROINE_TALENTS))
    ? new Set(INNATE_HEROINE_TALENTS.map(t => t.id))
    : new Set();
  const acquiredTalents = Array.isArray(h.talents)
    ? h.talents.filter(t => t && !innateIds.has(t.id) && Number(t.day || 0) > 0).map(t => t.id)
    : [];

  const isPregByActor = Boolean(self.pregnancy?.by === actorKey && ((Number(self.pregnancy?.days) || 0) > 0 || self.pregnancy?.by));
  const warnings = [];
  if (isFirstPartner || isFirstSexAll || isFirstSexAware) {
    warnings.push(otherPartnersWithSex.length > 0 ? 'first_sex_orphan' : 'first_sex_clear');
  }
  if (isFirstKissAll || isFirstKissAware) {
    warnings.push('first_kiss_clear');
  }
  if (acquiredTalents.length > 0 || (Number(side.dev) || 0) >= 30) {
    warnings.push('causal_stats_remain');
  }
  if (isPregByActor) {
    warnings.push('active_pregnancy_by_actor');
  }

  return {
    valid: true,
    hKey,
    actorKey,
    relation: String(side.relation || 'stranger'),
    kissed: Boolean(side.kissed),
    sexCount: Number(side.sex_count) || 0,
    consensualCount: Number(side.consensual_count) || 0,
    unawareCount: Number(side.unaware_sex_count) || 0,
    creampieCount: Number(side.creampie_count) || 0,
    cheatCount: Number(side.cheat_count) || 0,
    dev: Number(side.dev) || 0,
    maxSatisfaction: Number(side.max_satisfaction) || 0,
    isFirstPartner,
    isFirstSex: isFirstSexAll || isFirstSexAware,
    isFirstSexAll,
    isFirstSexAware,
    firstSexIsUnaware,
    isFirstKiss: isFirstKissAll || isFirstKissAware,
    isFirstKissAll,
    isFirstKissAware,
    trioWith,
    lastSexIsHaremWithActor,
    otherPartnersCount: otherPartnersWithSex.length,
    acquiredTalentsCount: acquiredTalents.length,
    isPregByActor,
    warnings
  };
}

// ============================================================================
// C. 全女角初體驗（有意識 ⇄ 無意識）與多人後宮經歷唯讀彙整（服務 Tab 3-1）
// ============================================================================

function summarizeAllHeroinesIntimacyHighlights(root = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  if (!r || !r.heroines || typeof r.heroines !== 'object') {
    return { rows: [], notableCount: 0, haremCount: 0, splitCount: 0 };
  }

  const hKeys = _intLogicGetHeroKeys(r);
  const rows = [];
  let notableCount = 0;
  let haremCount = 0;
  let splitCount = 0;

  hKeys.forEach(hKey => {
    const h = r.heroines[hKey];
    if (!h || typeof h !== 'object') return;
    const self = (h.self && typeof h.self === 'object') ? h.self : {};
    const allObj = (self.sexlog?.all && typeof self.sexlog.all === 'object') ? self.sexlog.all : {};
    const awareObj = (self.sexlog?.aware && typeof self.sexlog.aware === 'object') ? self.sexlog.aware : {};

    const rawAllFs = (allObj.first_sex && typeof allObj.first_sex === 'object' && allObj.first_sex.actor)
      ? allObj.first_sex
      : null;
    const rawAwareFs = (awareObj.first_sex && typeof awareObj.first_sex === 'object' && awareObj.first_sex.actor)
      ? awareObj.first_sex
      : null;

    let firstSexAll = null;
    if (rawAllFs) {
      const sleeping = Boolean(rawAllFs.sleeping);
      const drunk = Boolean(rawAllFs.drunk);
      const hypno = Boolean(rawAllFs.hypno);
      const forced = Boolean(rawAllFs.forced);
      const isUnaware = Boolean(sleeping || drunk || hypno || !rawAwareFs);
      firstSexAll = {
        actor: String(rawAllFs.actor),
        day: Number.isFinite(Number(rawAllFs.day)) ? Number(rawAllFs.day) : null,
        isPast: rawAllFs.actor === 'past',
        sleeping,
        drunk,
        hypno,
        forced,
        isUnaware
      };
    } else if (self.first_partner) {
      const fp = String(self.first_partner);
      firstSexAll = {
        actor: fp,
        day: null,
        isPast: fp === 'past',
        sleeping: false,
        drunk: false,
        hypno: false,
        forced: false,
        isUnaware: fp !== 'past' && !rawAwareFs
      };
    }

    const firstSexAware = rawAwareFs
      ? {
        actor: String(rawAwareFs.actor),
        day: Number.isFinite(Number(rawAwareFs.day)) ? Number(rawAwareFs.day) : null,
        forced: Boolean(rawAwareFs.forced),
        hypno: Boolean(rawAwareFs.hypno)
      }
      : null;

    const hasFirstSexSplit = Boolean(
      firstSexAll && !firstSexAll.isPast && (
        !firstSexAware ||
        firstSexAware.actor !== firstSexAll.actor ||
        firstSexAll.isUnaware
      )
    );

    const rawAllFk = (allObj.first_kiss && typeof allObj.first_kiss === 'object' && allObj.first_kiss.actor)
      ? allObj.first_kiss
      : null;
    const rawAwareFk = (awareObj.first_kiss && typeof awareObj.first_kiss === 'object' && awareObj.first_kiss.actor)
      ? awareObj.first_kiss
      : null;
    const hasFirstKissSplit = Boolean(
      rawAllFk && (!rawAwareFk || rawAwareFk.actor !== rawAllFk.actor || rawAllFk.sleeping || rawAllFk.drunk || rawAllFk.hypno)
    );

    const ls = (self.last_sex && typeof self.last_sex === 'object' && self.last_sex.actor)
      ? self.last_sex
      : null;
    const lastSex = ls
      ? {
        actor: String(ls.actor),
        day: Number.isFinite(Number(ls.day)) ? Number(ls.day) : null,
        slot: ls.slot !== undefined ? ls.slot : null,
        room: String(ls.room || ''),
        harem: Boolean(ls.harem),
        sleeping: Boolean(ls.sleeping),
        forced: Boolean(ls.forced),
        hypno: Boolean(ls.hypno),
        creampie: Boolean(ls.creampie),
        seen: ls.seen !== false
      }
      : null;

    const trioRecords = [];
    Object.entries(h.sides || {}).forEach(([actorKey, side]) => {
      if (!side || !Array.isArray(side.trio_with)) return;
      const partners = side.trio_with.filter(Boolean).map(String);
      if (partners.length > 0) {
        trioRecords.push({ actorKey, partners });
      }
    });

    const hasHaremHistory = Boolean(lastSex?.harem || trioRecords.length > 0);
    const isNotable = Boolean(hasFirstSexSplit || hasFirstKissSplit || hasHaremHistory);
    if (isNotable) notableCount += 1;
    if (hasHaremHistory) haremCount += 1;
    if (hasFirstSexSplit) splitCount += 1;

    rows.push({
      hKey,
      firstSexAll,
      firstSexAware,
      hasFirstSexSplit,
      firstKissAll: rawAllFk ? { actor: String(rawAllFk.actor), day: Number.isFinite(Number(rawAllFk.day)) ? Number(rawAllFk.day) : null } : null,
      firstKissAware: rawAwareFk ? { actor: String(rawAwareFk.actor), day: Number.isFinite(Number(rawAwareFk.day)) ? Number(rawAwareFk.day) : null } : null,
      hasFirstKissSplit,
      lastSex,
      trioRecords,
      hasHaremHistory,
      isNotable
    });
  });

  return { rows, notableCount, haremCount, splitCount };
}
