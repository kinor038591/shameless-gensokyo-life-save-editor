// === 共用遊戲邏輯層：ongoing_sex_logic.js（v4.11.5：ongoing_sex 進行中親密實況純邏輯引擎，嚴格零 DOM／零全域視窗依賴／零 alert・confirm） ===

const ONGOING_CREAMPIE_STANCES = ['', 'ok', 'wants', 'refuse'];
const ONGOING_AI_ANSWERS = ['', 'condom_yes', 'condom_no'];
const ONGOING_AI_STAGES = ['pen', 'mouth'];
const ONGOING_DOOR_HEARD_VALUES = ['', 'progress_undress', 'progress_inserted'];
const ONGOING_POSITIONS = ['missionary', 'doggy', 'cowgirl', 'oral', 'paizuri', 'handjob', 'finger', 'breast'];
const ONGOING_PHASES = ['intimate', 'cg'];
const ONGOING_LAST_THRUSTS = ['', 'slow', 'normal', 'fast'];
const ONGOING_FACES = [
  'normal', 'blush', 'kiss', 'pout', 'drunk', 'drunk_pleasure', 'pain',
  'endure', 'pleasure', 'melt', 'peak_scream', 'smile_tears', 'cry_pleasure',
  'empty', 'ahegao', 'faint', 'sleep', 'surprised', 'cold', 'scared', 'shy', 'happy'
];

// 進階實驗模式用：完整 AI 決策與節奏鍵定義（資料驅動）
const ONGOING_ADV_AI_FIELD_SPECS = [
  { key: 't_min',        type: 'number',  min: 0, max: 99,  labelKey: 'ongoing.adv.ai_t_min', tipKey: 'ongoing.adv.ai_t_min.tip',        fallback: '最少抽插次數',       tip: '進入下階段前之最少抽插門檻' },
  { key: 't_want',       type: 'number',  min: 0, max: 99,  labelKey: 'ongoing.adv.ai_t_want', tipKey: 'ongoing.adv.ai_t_want.tip',       fallback: '目標抽插次數',       tip: 'AI 預期持續抽插目標步數' },
  { key: 't_cap',        type: 'number',  min: 0, max: 99,  labelKey: 'ongoing.adv.ai_t_cap', tipKey: 'ongoing.adv.ai_t_cap.tip',        fallback: '抽插上限',           tip: '單段抽插最大上限' },
  { key: 'thrusts',      type: 'number',  min: 0, max: 99,  labelKey: 'ongoing.adv.ai_thrusts', tipKey: 'ongoing.adv.ai_thrusts.tip',      fallback: '已抽插次數',         tip: '目前階段累計抽插數' },
  { key: 'strokes',      type: 'number',  min: 0, max: 99,  labelKey: 'ongoing.adv.ai_strokes', tipKey: 'ongoing.adv.ai_strokes.tip',      fallback: '已愛撫／口愛次數',   tip: '目前前戲或口交動作次數' },
  { key: 'stroke_to',    type: 'number',  min: 0, max: 99,  labelKey: 'ongoing.adv.ai_stroke_to', tipKey: 'ongoing.adv.ai_stroke_to.tip',    fallback: '愛撫目標次數',       tip: '前戲或口交階段目標步數' },
  { key: 'left',         type: 'number',  min: 0, max: 99,  labelKey: 'ongoing.adv.ai_left', tipKey: 'ongoing.adv.ai_left.tip',         fallback: '剩餘步數',           tip: '當前子階段剩餘行動計數' },
  { key: 'shots_seen',   type: 'number',  min: 0, max: 99,  labelKey: 'ongoing.adv.ai_shots_seen', tipKey: 'ongoing.adv.ai_shots_seen.tip',   fallback: '已見射精次數',       tip: 'AI 端紀錄本場射精計數' },
  { key: 'denied',       type: 'number',  min: 0, max: 99,  labelKey: 'ongoing.adv.ai_denied', tipKey: 'ongoing.adv.ai_denied.tip',       fallback: '被拒絕次數',         tip: '本場要求被女方拒絕次數' },
  { key: 'ask',          type: 'boolean',                   labelKey: 'ongoing.adv.ai_ask', tipKey: 'ongoing.adv.ai_ask.tip',          fallback: '詢問中旗標',         tip: '是否正處於向女方徵詢狀態' },
  { key: 'switched',     type: 'boolean',                   labelKey: 'ongoing.adv.ai_switched', tipKey: 'ongoing.adv.ai_switched.tip',     fallback: '已切換階段',         tip: '本輪是否已切換過階段' },
  { key: 'again_rolled', type: 'boolean',                   labelKey: 'ongoing.adv.ai_again_rolled', tipKey: 'ongoing.adv.ai_again_rolled.tip', fallback: '已判定續戰',         tip: '是否已執行過再來一次擲骰' }
];

// 進階實驗模式用：進階場景狀態與實驗旗標定義（資料驅動）
const ONGOING_ADV_SCENE_FIELD_SPECS = [
  { key: 'position',         type: 'select',  options: ONGOING_POSITIONS,    labelKey: 'ongoing.adv.sc_position', tipKey: 'ongoing.adv.sc_position.tip',         fallback: '目前體位',           tip: '強改體位時建議同步檢查 inserted 與 ai.stage，避免狀態矛盾' },
  { key: 'pending_position', type: 'select',  options: ['', ...ONGOING_POSITIONS], labelKey: 'ongoing.adv.sc_pending_pos', tipKey: 'ongoing.adv.sc_pending_pos.tip', fallback: '待切換體位',         tip: '排程下一步預計切換之體位' },
  { key: 'phase',            type: 'select',  options: ONGOING_PHASES,       labelKey: 'ongoing.adv.sc_phase', tipKey: 'ongoing.adv.sc_phase.tip',            fallback: '場景階段',           tip: 'intimate（前戲）／cg（正戲）' },
  { key: 'face',             type: 'select',  options: ONGOING_FACES,        labelKey: 'ongoing.adv.sc_face', tipKey: 'ongoing.adv.sc_face.tip',             fallback: '立繪表情',           tip: '女角當下立繪表情代碼' },
  { key: 'last_thrust',      type: 'select',  options: ONGOING_LAST_THRUSTS, labelKey: 'ongoing.adv.sc_last_thrust', tipKey: 'ongoing.adv.sc_last_thrust.tip',      fallback: '上次抽插速度',       tip: 'slow / normal / fast' },
  { key: 'lust_need',        type: 'number',  min: 1, max: 999,              labelKey: 'ongoing.adv.sc_lust_need', tipKey: 'ongoing.adv.sc_lust_need.tip',        fallback: '滿足度需求分母',     tip: 'pct% = round(satisfaction / lust_need × 100)' },
  { key: 'afterglow',        type: 'number',  min: 0, max: 99,               labelKey: 'ongoing.adv.sc_afterglow', tipKey: 'ongoing.adv.sc_afterglow.tip',        fallback: '餘韻計數',           tip: '高潮後餘韻步數' },
  { key: 'chain',            type: 'number',  min: 0, max: 99,               labelKey: 'ongoing.adv.sc_chain', tipKey: 'ongoing.adv.sc_chain.tip',            fallback: '連擊／連續高潮數',   tip: '連續推進或高潮鏈計數' },
  { key: 'act_left',         type: 'number',  min: 0, max: 99,               labelKey: 'ongoing.adv.sc_act_left', tipKey: 'ongoing.adv.sc_act_left.tip',         fallback: '剩餘動作步數',       tip: '本批次尚餘動作排程數' },
  { key: 'tick_due',         type: 'number',  min: 0, max: 99,               labelKey: 'ongoing.adv.sc_tick_due', tipKey: 'ongoing.adv.sc_tick_due.tip',         fallback: '預計推進 Tick',      tip: '排程觸發推進之 tick 節點' },
  { key: 'inserted',         type: 'boolean',                                labelKey: 'ongoing.adv.sc_inserted', tipKey: 'ongoing.adv.sc_inserted.tip',         fallback: '目前插入中',         tip: '目前是否處於插入狀態' },
  { key: 'did_insert',       type: 'boolean',                                labelKey: 'ongoing.adv.sc_did_insert', tipKey: 'ongoing.adv.sc_did_insert.tip',       fallback: '本場曾插入',         tip: '本場是否已發生過插入行為' },
  { key: 'condom_worn',      type: 'boolean',                                labelKey: 'ongoing.adv.sc_condom_worn', tipKey: 'ongoing.adv.sc_condom_worn.tip',      fallback: '曾戴過套紀錄',       tip: '本場是否曾配戴過保險套' },
  { key: 'ambience_on',      type: 'boolean',                                labelKey: 'ongoing.adv.sc_ambience_on', tipKey: 'ongoing.adv.sc_ambience_on.tip',      fallback: '啟用氣氛加成',       tip: '是否計算氣氛數值' },
  { key: 'batch_open',       type: 'boolean',                                labelKey: 'ongoing.adv.sc_batch_open', tipKey: 'ongoing.adv.sc_batch_open.tip',       fallback: '批次展開旗標',       tip: '背景推進批次旗標' },
  { key: 'slot_due',         type: 'boolean',                                labelKey: 'ongoing.adv.sc_slot_due', tipKey: 'ongoing.adv.sc_slot_due.tip',         fallback: '時段結算到期',       tip: '是否準備於時段邊界結算' },
  { key: 'sleeping',         type: 'boolean',                                labelKey: 'ongoing.adv.sc_sleeping', tipKey: 'ongoing.adv.sc_sleeping.tip',         fallback: '趁睡進行中',         tip: '女角目前是否處於未醒狀態' },
  { key: 'forced',           type: 'boolean',                                labelKey: 'ongoing.adv.sc_forced', tipKey: 'ongoing.adv.sc_forced.tip',           fallback: '強迫旗標',           tip: '本場是否標記為強迫' },
  { key: 'coerced',          type: 'boolean',                                labelKey: 'ongoing.adv.sc_coerced', tipKey: 'ongoing.adv.sc_coerced.tip',          fallback: '脅迫順從旗標',       tip: '本場是否標記為脅迫順從' },
  { key: 'pleaded',          type: 'boolean',                                labelKey: 'ongoing.adv.sc_pleaded', tipKey: 'ongoing.adv.sc_pleaded.tip',          fallback: '曾懇求旗標',         tip: '女角是否曾主動懇求（+20 滿足度）' },
  { key: 'surrendered',      type: 'boolean',                                labelKey: 'ongoing.adv.sc_surrendered', tipKey: 'ongoing.adv.sc_surrendered.tip',      fallback: '已屈服旗標',         tip: '強迫下是否轉為屈服' },
  { key: 'pushed',           type: 'boolean',                                labelKey: 'ongoing.adv.sc_pushed', tipKey: 'ongoing.adv.sc_pushed.tip',           fallback: '強行內射旗標',       tip: '是否觸發強行不拔出（會扣好感與心情）' },
  { key: 'pulled_out',       type: 'boolean',                                labelKey: 'ongoing.adv.sc_pulled_out', tipKey: 'ongoing.adv.sc_pulled_out.tip',       fallback: '已拔出旗標',         tip: '射精後是否已拔出' }
];

// 核心基本區已涵蓋之 ai.* 鍵（避免在進階區重複列出）
const ONGOING_CORE_AI_KEYS = new Set(['creampie', 'answer', 'stamina', 'stage', 'mouth_cum', 'strip']);

function _ongoingDeepClone(val) {
  if (val === null || val === undefined || typeof val !== 'object') return val;
  if (typeof structuredClone === 'function') {
    try { return structuredClone(val); } catch (_) {}
  }
  return JSON.parse(JSON.stringify(val));
}

function _ongoingStableJson(val) {
  if (val === undefined) return '__UNDEF__';
  if (val === null || typeof val !== 'object') return JSON.stringify(val);
  if (Array.isArray(val)) return '[' + val.map(_ongoingStableJson).join(',') + ']';
  const ks = Object.keys(val).sort();
  return '{' + ks.map(k => JSON.stringify(k) + ':' + _ongoingStableJson(val[k])).join(',') + '}';
}

function _compareOngoingActorKey(a, b) {
  if (a === b) return 0;
  if (a === 'pc') return -1;
  if (b === 'pc') return 1;
  const ma = /^man(\d+)$/.exec(a);
  const mb = /^man(\d+)$/.exec(b);
  if (ma && mb) return Number(ma[1]) - Number(mb[1]);
  if (ma) return -1;
  if (mb) return 1;
  return String(a).localeCompare(String(b));
}

function _getNestedVal(obj, tokens) {
  let cur = obj;
  for (let i = 0; i < tokens.length; i++) {
    if (!cur || typeof cur !== 'object') return undefined;
    if (!Object.prototype.hasOwnProperty.call(cur, tokens[i])) return undefined;
    cur = cur[tokens[i]];
  }
  return cur;
}

function _clampInt(val, min, max, fallback = 0) {
  const n = Math.round(Number(val));
  if (!Number.isFinite(n)) return fallback;
  let out = n;
  if (typeof min === 'number') out = Math.max(min, out);
  if (typeof max === 'number') out = Math.min(max, out);
  return out;
}

function getOngoingSexCount(root = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  if (!r || !r.ongoing_sex || typeof r.ongoing_sex !== 'object' || Array.isArray(r.ongoing_sex)) return 0;
  return Object.keys(r.ongoing_sex).filter(k => r.ongoing_sex[k] && typeof r.ongoing_sex[k] === 'object').length;
}

function isOngoingSubPathChanged(initRoot, curRoot, actorKey, subTokens) {
  const iEntry = initRoot?.ongoing_sex?.[actorKey];
  const cEntry = curRoot?.ongoing_sex?.[actorKey];
  const iv = _getNestedVal(iEntry, subTokens);
  const cv = _getNestedVal(cEntry, subTokens);
  return _ongoingStableJson(iv) !== _ongoingStableJson(cv);
}

function countOngoingSexEntryChanges(initRoot, curRoot, actorKey) {
  const iEntry = initRoot?.ongoing_sex?.[actorKey];
  const cEntry = curRoot?.ongoing_sex?.[actorKey];
  if (!iEntry && !cEntry) return 0;
  if (_ongoingStableJson(iEntry) === _ongoingStableJson(cEntry)) return 0;

  let count = 0;
  const walkDiff = (a, b) => {
    if (_ongoingStableJson(a) === _ongoingStableJson(b)) return;
    const aObj = Boolean(a && typeof a === 'object' && !Array.isArray(a));
    const bObj = Boolean(b && typeof b === 'object' && !Array.isArray(b));
    if (aObj && bObj) {
      const ks = new Set([...Object.keys(a), ...Object.keys(b)]);
      ks.forEach(k => walkDiff(a[k], b[k]));
      return;
    }
    count += 1;
  };
  walkDiff(iEntry, cEntry);
  return count;
}

function listOngoingSexEntries(root = null, initRoot = null) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  if (!r || !r.ongoing_sex || typeof r.ongoing_sex !== 'object' || Array.isArray(r.ongoing_sex)) {
    return [];
  }

  const keys = Object.keys(r.ongoing_sex)
    .filter(k => r.ongoing_sex[k] && typeof r.ongoing_sex[k] === 'object')
    .sort(_compareOngoingActorKey);

  const mapOrbs = Array.isArray(r.orbs) ? r.orbs : [];

  return keys.map(actorKey => {
    const entry = r.ongoing_sex[actorKey];
    const scene = (entry.scene && typeof entry.scene === 'object' && !Array.isArray(entry.scene)) ? entry.scene : null;
    const ai = (entry.ai && typeof entry.ai === 'object' && !Array.isArray(entry.ai)) ? entry.ai : null;
    const isActive = Boolean(scene && Object.keys(scene).length > 0);
    const orbId = String(entry.orb || '');
    const linkedOrbIndex = orbId
      ? mapOrbs.findIndex(o => o && (String(o.id || '') === orbId || String(o.pid || '') === orbId))
      : -1;

    let satInfo = null;
    if (isActive && typeof computeOrbStepSatisfaction === 'function') {
      satInfo = computeOrbStepSatisfaction(scene, Number(scene.lust_need) || 25);
    }

    const changedCount = countOngoingSexEntryChanges(ir, r, actorKey);
    return {
      actorKey,
      actorId: String(entry.actor || actorKey),
      heroId: String(entry.id || ''),
      roomId: String(entry.room || ''),
      stage: isActive ? 'active' : 'prep',
      isActive,
      orbId,
      linkedOrbIndex,
      entry,
      ai,
      scene,
      satInfo,
      changedCount,
      hasChanges: changedCount > 0
    };
  });
}

function _getMutableOngoingEntry(root, actorKey) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const entry = r?.ongoing_sex?.[actorKey];
  return (entry && typeof entry === 'object') ? entry : null;
}

// 1. 避孕與內射介入（內射意向同步寫入 top.creampie 與 ai.creampie 防脫節）
function setOngoingCreampieIntent(root, actorKey, enabled) {
  const entry = _getMutableOngoingEntry(root, actorKey);
  if (!entry) return false;
  const val = Boolean(enabled);
  entry.creampie = val;
  if (entry.ai && typeof entry.ai === 'object') {
    entry.ai.creampie = val;
  }
  return true;
}

function setOngoingSceneCondom(root, actorKey, mode, initRoot = null) {
  const entry = _getMutableOngoingEntry(root, actorKey);
  if (!entry || !entry.scene || typeof entry.scene !== 'object') return false;
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  if (mode === true || mode === 'true') {
    entry.scene.condom = true;
  } else if (mode === false || mode === 'false') {
    entry.scene.condom = false;
  } else {
    const initVal = _getNestedVal(ir?.ongoing_sex?.[actorKey], ['scene', 'condom']);
    if (initVal === undefined) delete entry.scene.condom;
    else entry.scene.condom = null;
  }
  return true;
}

function setOngoingSceneCreampieStance(root, actorKey, stance, initRoot = null) {
  const entry = _getMutableOngoingEntry(root, actorKey);
  if (!entry || !entry.scene || typeof entry.scene !== 'object') return false;
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  const clean = String(stance ?? '').trim();
  if (!clean) {
    const initVal = _getNestedVal(ir?.ongoing_sex?.[actorKey], ['scene', 'creampie_stance']);
    if (initVal === undefined) delete entry.scene.creampie_stance;
    else entry.scene.creampie_stance = '';
  } else {
    entry.scene.creampie_stance = clean;
  }
  return true;
}

// 2. 即時量表（meter / arousal 自動同步 orgasm_ready / burst_ready，100% 等價實機）
function setOngoingSceneMeter(root, actorKey, val) {
  const entry = _getMutableOngoingEntry(root, actorKey);
  if (!entry || !entry.scene || typeof entry.scene !== 'object') return false;
  const n = _clampInt(val, 0, 100, 0);
  entry.scene.meter = n;
  entry.scene.orgasm_ready = (n >= 100);
  return true;
}

function setOngoingSceneArousal(root, actorKey, val) {
  const entry = _getMutableOngoingEntry(root, actorKey);
  if (!entry || !entry.scene || typeof entry.scene !== 'object') return false;
  const n = _clampInt(val, 0, 120, 0);
  entry.scene.arousal = n;
  entry.scene.burst_ready = (n >= 120);
  return true;
}

// 3. 通用欄位寫入（支援頂層、ai.*、scene.*、opts.* 之型別轉換與懶寫入）
function setOngoingTopField(root, actorKey, key, val, meta = null, initRoot = null) {
  const entry = _getMutableOngoingEntry(root, actorKey);
  if (!entry || !key) return false;
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  const tp = meta?.type || typeof entry[key];
  if (tp === 'number') {
    entry[key] = _clampInt(val, meta?.min, meta?.max, 0);
  } else if (tp === 'boolean') {
    entry[key] = Boolean(val);
  } else {
    const s = String(val ?? '');
    if (s === '' && _getNestedVal(ir?.ongoing_sex?.[actorKey], [key]) === undefined) {
      delete entry[key];
    } else {
      entry[key] = s;
    }
  }
  return true;
}

function setOngoingAiField(root, actorKey, key, val, meta = null, initRoot = null) {
  const entry = _getMutableOngoingEntry(root, actorKey);
  if (!entry || !entry.ai || typeof entry.ai !== 'object' || !key) return false;
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  const tp = meta?.type || (Object.prototype.hasOwnProperty.call(entry.ai, key) ? typeof entry.ai[key] : 'string');
  if (tp === 'number') {
    entry.ai[key] = _clampInt(val, meta?.min, meta?.max, 0);
  } else if (tp === 'boolean') {
    entry.ai[key] = Boolean(val);
  } else {
    const s = String(val ?? '');
    if (s === '' && _getNestedVal(ir?.ongoing_sex?.[actorKey], ['ai', key]) === undefined) {
      delete entry.ai[key];
    } else {
      entry.ai[key] = s;
    }
  }
  return true;
}

function setOngoingSceneField(root, actorKey, key, val, meta = null, initRoot = null) {
  const entry = _getMutableOngoingEntry(root, actorKey);
  if (!entry || !entry.scene || typeof entry.scene !== 'object' || !key) return false;
  if (key === 'meter') return setOngoingSceneMeter(root, actorKey, val);
  if (key === 'arousal') return setOngoingSceneArousal(root, actorKey, val);
  if (key === 'condom') return setOngoingSceneCondom(root, actorKey, val, initRoot);
  if (key === 'creampie_stance') return setOngoingSceneCreampieStance(root, actorKey, val, initRoot);

  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  const tp = meta?.type || (Object.prototype.hasOwnProperty.call(entry.scene, key) ? typeof entry.scene[key] : 'string');
  if (tp === 'number') {
    entry.scene[key] = _clampInt(val, meta?.min, meta?.max, 0);
  } else if (tp === 'boolean') {
    const b = Boolean(val);
    if (!b && _getNestedVal(ir?.ongoing_sex?.[actorKey], ['scene', key]) === undefined && (key === 'holed' || key === 'stealth')) {
      delete entry.scene[key];
    } else {
      entry.scene[key] = b;
    }
  } else {
    const s = String(val ?? '');
    if (s === '' && _getNestedVal(ir?.ongoing_sex?.[actorKey], ['scene', key]) === undefined) {
      delete entry.scene[key];
    } else {
      entry.scene[key] = s;
    }
  }
  return true;
}

function setOngoingOptField(root, actorKey, key, val, meta = null, initRoot = null) {
  const entry = _getMutableOngoingEntry(root, actorKey);
  if (!entry || !key) return false;
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  if (!entry.opts || typeof entry.opts !== 'object') entry.opts = {};
  const tp = meta?.type || 'boolean';
  if (tp === 'boolean') {
    if (Boolean(val)) {
      entry.opts[key] = true;
    } else if (_getNestedVal(ir?.ongoing_sex?.[actorKey], ['opts', key]) === undefined) {
      delete entry.opts[key];
    } else {
      entry.opts[key] = false;
    }
  } else {
    const s = String(val ?? '').trim();
    if (!s && _getNestedVal(ir?.ongoing_sex?.[actorKey], ['opts', key]) === undefined) {
      delete entry.opts[key];
    } else {
      entry.opts[key] = s;
    }
  }
  return true;
}

// 4. 四組一鍵實況介入快捷組合（不提供強制硬刪，一律安全引導遊戲結算）
function applyOngoingSexPreset(root, actorKey, presetId, initRoot = null) {
  const entry = _getMutableOngoingEntry(root, actorKey);
  if (!entry || !entry.scene || typeof entry.scene !== 'object') return false;

  if (presetId === 'creampie') {
    setOngoingCreampieIntent(root, actorKey, true);
    setOngoingSceneCondom(root, actorKey, false, initRoot);
    setOngoingSceneCreampieStance(root, actorKey, 'ok', initRoot);
    return true;
  }
  if (presetId === 'safe_condom') {
    setOngoingCreampieIntent(root, actorKey, false);
    setOngoingSceneCondom(root, actorKey, true, initRoot);
    return true;
  }
  if (presetId === 'dual_max') {
    setOngoingSceneMeter(root, actorKey, 100);
    setOngoingSceneArousal(root, actorKey, 120);
    return true;
  }
  if (presetId === 'finish_soon') {
    if (entry.ai && typeof entry.ai === 'object') {
      entry.ai.stamina = 0;
      return true;
    }
    return false;
  }
  return false;
}

// 5. 單項與整場還原
function revertOngoingSexPath(root, initRoot, actorKey, subTokens) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  const entry = r?.ongoing_sex?.[actorKey];
  if (!entry || !Array.isArray(subTokens) || subTokens.length === 0) return false;

  const initVal = _getNestedVal(ir?.ongoing_sex?.[actorKey], subTokens);
  const leaf = subTokens[subTokens.length - 1];
  let parent = entry;
  for (let i = 0; i < subTokens.length - 1; i++) {
    const seg = subTokens[i];
    if (!parent[seg] || typeof parent[seg] !== 'object') {
      if (initVal === undefined) return true;
      parent[seg] = {};
    }
    parent = parent[seg];
  }

  if (initVal === undefined) {
    delete parent[leaf];
  } else {
    parent[leaf] = _ongoingDeepClone(initVal);
  }
  return true;
}

function revertOngoingSexEntry(root, initRoot, actorKey) {
  const r = root || (typeof saveData !== 'undefined' ? saveData : null);
  const ir = initRoot || (typeof initialSaveData !== 'undefined' ? initialSaveData : null);
  if (!r?.ongoing_sex || !ir?.ongoing_sex || !ir.ongoing_sex[actorKey]) return false;
  r.ongoing_sex[actorKey] = _ongoingDeepClone(ir.ongoing_sex[actorKey]);
  return true;
}
