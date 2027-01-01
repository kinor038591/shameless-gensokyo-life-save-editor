// === 共用遊戲邏輯層：orb_replay.js — 記憶寶珠增量影格還原、滿足度(pct/satisfaction)即時推算、事件分類、折線圖序列與代入替換引擎（嚴格零 DOM／零全域視窗依賴） ===

const ORB_EVENT_DEFS = {
  defloration: { id: 'defloration', icon: '🔴', color: '#ff4d6d', shape: 'diamond', priority: 100, isKey: true },
  faint:       { id: 'faint',       icon: '⚡', color: '#f9e2af', ringColor: '#ff5c77', shape: 'ring', priority: 95, isKey: true },
  orgasm:      { id: 'orgasm',      icon: '💜', color: '#cba6f7', shape: 'diamond', priority: 90, isKey: true },
  cum_inside:  { id: 'cum_inside',  icon: '🩷', color: '#f5c2e7', shape: 'circle',  priority: 85, isKey: true },
  stealth:     { id: 'stealth',     icon: '🕶️', color: '#fab387', shape: 'triangle', priority: 80, isKey: true },
  cum_outside: { id: 'cum_outside', icon: '🟡', color: '#e5c890', shape: 'circle',  priority: 70, isKey: true },
  edge_stop:   { id: 'edge_stop',   icon: '🔵', color: '#38bdf8', shape: 'circle',  priority: 60, isKey: true },
  insert:      { id: 'insert',      icon: '🔥', color: '#f38ba8', shape: 'circle',  priority: 55, isKey: true },
  undress:     { id: 'undress',     icon: '👗', color: '#94e2d5', shape: 'circle',  priority: 45, isKey: true },
  burst:       { id: 'burst',       icon: '💥', color: '#fab387', shape: 'circle',  priority: 35, isKey: false },
  accept:      { id: 'accept',      icon: '👌', color: '#a6e3a1', shape: 'circle',  priority: 25, isKey: false },
  drink:       { id: 'drink',       icon: '🧪', color: '#89dceb', shape: 'circle',  priority: 20, isKey: false },
  other_cue:   { id: 'other_cue',   icon: '✨', color: '#94e2d5', shape: 'circle',  priority: 10, isKey: false }
};

const ORB_KEY_EVENT_ORDER = [
  'defloration',
  'faint',
  'orgasm',
  'cum_inside',
  'stealth',
  'cum_outside',
  'edge_stop',
  'insert',
  'undress'
];

// 視覺階層：女角快感主線（亮粉實線） > 滿足度%（淡灰輔助面積） > 男方興奮（淡白細虛線） > 可選耐力／氣氛
const ORB_CHART_SERIES_META = {
  meter:     { id: 'meter',     axis: 'left',  max: 120,  color: '#f38ba8', stroke: '#f38ba8', width: 2.6, dash: '',    defaultOn: true,  area: false },
  arousal:   { id: 'arousal',   axis: 'left',  max: 120,  color: '#dce3ee', stroke: 'rgba(230, 237, 243, 0.48)', width: 1.5, dash: '4 3', defaultOn: true,  area: false },
  pct:          { id: 'pct',          axis: 'right', max: 1000, color: '#9399b2', stroke: 'rgba(166, 173, 200, 0.62)', width: 1.7, dash: '',    defaultOn: true,  area: true  },
  satisfaction: { id: 'satisfaction', axis: 'right', max: 320,  color: '#9399b2', stroke: 'rgba(166, 173, 200, 0.62)', width: 1.7, dash: '',    defaultOn: true,  area: true  },
  endurance: { id: 'endurance', axis: 'left',  max: 120,  color: '#89dceb', stroke: '#89dceb', width: 1.6, dash: '5 3', defaultOn: false, area: false },
  ambience:  { id: 'ambience',  axis: 'left',  max: 120,  color: '#a6e3a1', stroke: '#a6e3a1', width: 1.6, dash: '5 3', defaultOn: false, area: false }
};

function _cloneOrbVal(val) {
  if (val === null || val === undefined || typeof val !== 'object') return val;
  if (typeof structuredClone === 'function') {
    try { return structuredClone(val); } catch (_) {}
  }
  try { return JSON.parse(JSON.stringify(val)); } catch (_) { return val; }
}

function _isOrbPlainObj(v) {
  return Boolean(v && typeof v === 'object' && !Array.isArray(v));
}

function _normalizeOrbCue(rawCue) {
  if (!rawCue) return null;
  if (typeof rawCue === 'string') {
    const m = rawCue.trim().match(/^([a-zA-Z0-9_]+)(?:\(([^)]*)\))?$/);
    if (!m) return { kind: rawCue.trim(), arg: '' };
    return { kind: m[1], arg: m[2] !== undefined ? String(m[2]).trim() : '' };
  }
  if (typeof rawCue === 'object') {
    const kind = String(rawCue.kind || '').trim();
    if (!kind) return null;
    const arg = (rawCue.arg !== undefined && rawCue.arg !== null) ? String(rawCue.arg).trim() : '';
    return { kind, arg };
  }
  return null;
}

function _resolveOrbClothesFromState(state, heroId) {
  const oc = state?.orb_clothes;
  if (!oc) return '';
  if (typeof oc === 'string') return oc;
  if (_isOrbPlainObj(oc)) {
    if (heroId && typeof oc[heroId] === 'string') return oc[heroId];
    const vals = Object.values(oc).filter(v => typeof v === 'string' && v);
    return vals.length > 0 ? vals[0] : '';
  }
  return '';
}

function _extractOrbResultLineFromSteps(steps) {
  if (!Array.isArray(steps) || steps.length === 0) return '';
  const lastStep = steps[steps.length - 1];
  if (!Array.isArray(lastStep?.lines)) return '';
  for (let i = lastStep.lines.length - 1; i >= 0; i--) {
    const line = String(lastStep.lines[i] || '');
    // 排除檢定成功率提示行，精準辨識結算評語
    if (/[（(][^（(｜|]+[｜|][^）)]+[）)]/.test(line)) return line;
  }
  // 備援：昏厥醒來／強行不拔收尾格式「（开发度+++　性欲−−−　满足度最高 265（之后更容易坦率））」
  for (let i = lastStep.lines.length - 1; i >= 0; i--) {
    const line = String(lastStep.lines[i] || '');
    if (/(?:滿足度最高|满足度最高|満足度最大|満足度最高|Max\s*Satisfaction|Peak\s*Satisfaction|최대\s*만족도|만족도\s*최고)[^0-9]{0,6}\d+/i.test(line)) {
      return line;
    }
  }
  return '';
}

function _extractOrbResultLineFromLines(lines) {
  if (!Array.isArray(lines) || lines.length === 0) return '';
  for (let i = lines.length - 1; i >= 0; i--) {
    const line = String(lines[i] || '');
    if (/[（(][^（(｜|]+[｜|][^）)]+[）)]/.test(line)) return line;
  }
  for (let i = lines.length - 1; i >= 0; i--) {
    const line = String(lines[i] || '');
    if (/(?:滿足度最高|满足度最高|満足度最大|満足度最高|Max\s*Satisfaction|Peak\s*Satisfaction|최대\s*만족도|만족도\s*최고)[^0-9]{0,6}\d+/i.test(line)) {
      return line;
    }
  }
  return '';
}

function _parseOrbResultMaxSat(resultLine) {
  if (!resultLine) return null;
  const m = String(resultLine).match(/(?:滿足度最高|满足度最高|満足度最大|満足度最高|Max\s*Satisfaction|Peak\s*Satisfaction|최대\s*만족도|만족도\s*최고)[^0-9]{0,6}(\d+)/i);
  return m ? parseInt(m[1], 10) : null;
}

function _parseOrbResultPct(resultLine, lustNeed = null) {
  if (!resultLine) return null;
  const m = String(resultLine).match(/(?:滿足度|满足度|満足度|Satisfaction|만족도)[^0-9]{0,6}(\d+)\s*[%％]/i);
  if (m) return parseInt(m[1], 10);
  // 備援 1：僅於結算括號（...｜...）內找百分比
  const p = String(resultLine).match(/[（(][^（(｜|]+[｜|][^）)]*?(\d+)\s*[%％][^）)]*[）)]/);
  if (p) return parseInt(p[1], 10);
  // 備援 2：昏厥醒來／強行收尾之「满足度最高 <sat>」配合 lustNeed 換算百分比
  const maxSat = _parseOrbResultMaxSat(resultLine);
  if (maxSat !== null && Number(lustNeed) > 0) {
    return Math.round((maxSat / Math.max(1, Number(lustNeed))) * 100);
  }
  return null;
}

/**
 * 148 顆實機寶珠零誤差驗證（124/124 完全吻合）之單步滿足度與百分比算式
 * @param {object} state            該步累計還原態
 * @param {number} fallbackLustNeed 預設需求值（通常為 25）
 * @returns {{ satisfaction: number, pct: number, lustNeed: number }}
 */
function computeOrbStepSatisfaction(state, fallbackLustNeed = 25) {
  const st = state || {};
  const stages = Array.isArray(st.orgasm_stages) ? st.orgasm_stages : [];
  let norm = 0;
  let deep = 0;
  let peak = 0;
  for (let i = 0; i < stages.length; i++) {
    const s = stages[i];
    if (s === 'peak') peak++;
    else if (s === 'deep') deep++;
    else if (s === 'normal') norm++;
  }

  let sat = (
    norm * 10 +
    deep * 20 +
    peak * 30 +
    ((Number(st.faints) || 0) > 0 ? 20 : 0) +
    (Number(st.together) || 0) * 15 +
    ((Number(st.cum_inside) || 0) + (Number(st.cum_outside) || 0)) * 15 +
    (st.pleaded ? 20 : 0) +
    (st.creampie_stance === 'wants' ? 15 : 0) +
    Math.round((Number(st.ambience) || 0) / 10)
  );

  // 非合意／抗拒邊界修正（實檔 save_60[9] 屈服 +20；orb31 危險期拒內射 -20）
  if (st.forced && st.surrendered) sat += 20;
  if (st.creampie_stance === 'refuse') sat = Math.max(0, sat - 20);

  const lustNeed = Math.max(1, Number(st.lust_need) || Number(fallbackLustNeed) || 25);
  const pct = Math.round((sat / lustNeed) * 100);
  return { satisfaction: sat, pct, lustNeed };
}

/**
 * 產生寶珠內容指紋（供外部多檔批次載入去重，嚴格零 DOM）
 */
function getOrbFingerprint(orb) {
  if (!orb || typeof orb !== 'object') return '';
  const steps = Array.isArray(orb.steps) ? orb.steps : [];
  const firstStep = steps[0] || {};
  const lastStep = steps[steps.length - 1] || {};
  const firstLine = Array.isArray(firstStep.lines) && firstStep.lines.length > 0 ? String(firstStep.lines[0]).slice(0, 48) : '';
  const lastLine = Array.isArray(lastStep.lines) && lastStep.lines.length > 0 ? String(lastStep.lines[lastStep.lines.length - 1]).slice(-48) : '';
  const membersSig = Array.isArray(orb.members) && orb.members.length > 0 ? orb.members.join(',') : '';
  return [
    orb.pid || '',
    orb.loop ?? 1,
    orb.day ?? '',
    orb.slot ?? '',
    orb.heroine || '',
    membersSig,
    orb.man || orb.actor || '',
    steps.length,
    orb.orgasms ?? '',
    orb.faints ?? '',
    firstLine,
    lastLine
  ].join('|');
}

function _makeOrbEventRecord(type, kind, arg, raw) {
  const def = ORB_EVENT_DEFS[type] || ORB_EVENT_DEFS.other_cue;
  return {
    type: def.id,
    kind: String(kind || def.id),
    arg: (arg !== undefined && arg !== null) ? String(arg) : '',
    raw: String(raw || (arg ? `${kind}(${arg})` : kind || def.id)),
    icon: def.icon,
    color: def.color,
    ringColor: def.ringColor || '',
    shape: def.shape || 'circle',
    priority: def.priority,
    isKey: Boolean(def.isKey)
  };
}

/**
 * 將單一步驟的 cues[] 與狀態前後變化正規化為統一事件清單（依重要度降冪排序）
 */
function classifyOrbStepEvents(step, prevState, nextState) {
  const events = [];
  const seenTypes = new Set();
  const seenRaw = new Set();

  const pushEv = (type, kind, arg, raw) => {
    const rec = _makeOrbEventRecord(type, kind, arg, raw);
    const sig = `${rec.type}:${rec.raw}`;
    if (seenRaw.has(sig)) return;
    seenRaw.add(sig);
    seenTypes.add(rec.type);
    events.push(rec);
  };

  const rawCues = Array.isArray(step?.cues) ? step.cues : [];
  rawCues.forEach(c => {
    const norm = _normalizeOrbCue(c);
    if (!norm) return;
    const { kind, arg } = norm;
    const rawStr = arg ? `${kind}(${arg})` : kind;

    if (kind === 'defloration') {
      pushEv('defloration', kind, arg, rawStr);
    } else if (kind === 'faint') {
      pushEv('faint', kind, arg, rawStr);
    } else if (kind === 'orgasm') {
      pushEv('orgasm', kind, arg, rawStr);
    } else if (kind === 'cum') {
      if (arg.toLowerCase().includes('inside')) {
        pushEv('cum_inside', kind, 'inside', rawStr);
      } else {
        const lc = String(nextState?.last_cum || '').trim();
        let cumSpot = '';
        if (arg.toLowerCase() === 'condom') cumSpot = 'condom';
        else if (lc === 'cum_mouth' || lc === 'cum_face' || lc === 'cum_breast') cumSpot = lc;
        else cumSpot = arg || 'outside';
        pushEv('cum_outside', kind, cumSpot, rawStr);
      }
    } else if (kind === 'edge_stop') {
      pushEv('edge_stop', kind, arg, rawStr);
    } else if (kind === 'insert') {
      pushEv('insert', kind, arg, rawStr);
    } else if (kind === 'undress') {
      pushEv('undress', kind, arg, rawStr);
    } else if (kind === 'burst') {
      pushEv('burst', kind, arg, rawStr);
    } else if (kind === 'accept') {
      const pkAct = (nextState?.peek && typeof nextState.peek === 'object' && nextState.peek.act)
        ? String(nextState.peek.act)
        : (typeof nextState?.position === 'string' && nextState.position ? nextState.position : '');
      pushEv('accept', kind, pkAct, rawStr);
    } else if (kind === 'drink') {
      pushEv('drink', kind, arg, rawStr);
    } else {
      pushEv('other_cue', kind, arg, rawStr);
    }
  });

  const prev = prevState || {};
  const next = nextState || {};
  // 後宮多人換人步（prev.id !== next.id）：主位狀態為另一位女角，嚴禁以跨人差值誤報高潮／內外射／昏厥假事件，僅信任該步 cues[]
  const isSwapStep = Boolean(prev.id && next.id && String(prev.id) !== String(next.id));

  if (!isSwapStep) {
    if (!prev.stealth && next.stealth === true) {
      pushEv('stealth', 'stealth', '', 'stealth');
    }
    if (!prev.holed && next.holed === true) {
      pushEv('stealth', 'holed', 'holed', 'holed');
    }
    if (!seenTypes.has('faint') && !prev.fainted && next.fainted === true) {
      pushEv('faint', 'faint', '', 'fainted');
    }
    if (!seenTypes.has('orgasm') && (Number(next.orgasms) || 0) > (Number(prev.orgasms) || 0)) {
      pushEv('orgasm', 'orgasm', '', 'orgasm');
    }
    if (!seenTypes.has('cum_inside') && (Number(next.cum_inside) || 0) > (Number(prev.cum_inside) || 0)) {
      pushEv('cum_inside', 'cum', 'inside', 'cum(inside)');
    }
    if (!seenTypes.has('cum_outside') && (Number(next.cum_outside) || 0) > (Number(prev.cum_outside) || 0)) {
      pushEv('cum_outside', 'cum', 'outside', 'cum(outside)');
    }
  }

  events.sort((a, b) => b.priority - a.priority);
  return events;
}

/**
 * 100% 純唯讀增量影格還原（絕不改寫原 orb 物件）
 */
function replayOrbSteps(orb) {
  const emptySummary = {
    loop: 1,
    day: null,
    from: '',
    to: '',
    place: '',
    room: '',
    heroine: '',
    actor: '',
    heroName: '',
    actorName: '',
    isHarem: false,
    isDraft: false,
    members: [],
    perMemberSummary: [],
    segments: [],
    afterOrder: [],
    relCode: '',
    relLabel: '',
    totalSteps: 0,
    orgasms: 0,
    faints: 0,
    edges: 0,
    cumInside: 0,
    cumOutside: 0,
    lustNeed: 25,
    finalSatisfaction: 0,
    finalPct: 0,
    maxPct: 0,
    resultPct: null,
    maxPleasure: 0,
    maxMeter: 0,
    conceived: false,
    conceivedBy: '',
    defloration: false,
    firstTime: false,
    cheating: false,
    lent: false,
    loanLevel: '',
    paid: false,
    payBody: false,
    noncon: false,
    nonconKind: '',
    watched: false,
    forced: false,
    coerced: false,
    sleeping: false,
    surpassNote: '',
    resultLine: '',
    positionsUsed: [],
    allKeysCount: 0,
    changedKeysCount: 0
  };

  if (!orb || typeof orb !== 'object' || !Array.isArray(orb.steps)) {
    return { ok: false, frames: [], totalSteps: 0, summary: emptySummary, eventCounts: {}, maxPleasure: 0, maxPct: 0 };
  }

  const steps = orb.steps;
  const totalSteps = steps.length;
  const heroId = String(orb.heroine || '');
  const runningState = {};
  const frames = [];
  const allKeysSet = new Set();
  const changedKeysSet = new Set();
  const eventCounts = {};
  const positionsUsed = [];
  const positionsSeen = new Set();

  let maxPleasure = 0;
  let maxMeter = 0;
  let maxPct = 0;
  let baseLustNeed = 25;
  let prevSat = 0;
  let prevPct = 0;
  let lastNonEmptyPos = '';
  let sawHarem = false;
  const observedMembers = [];
  const observedMemberSet = new Set();
  const addObservedMember = (id) => {
    const clean = String(id || '').trim();
    if (!clean || observedMemberSet.has(clean)) return;
    observedMemberSet.add(clean);
    observedMembers.push(clean);
  };
  if (Array.isArray(orb.members)) {
    orb.members.forEach(addObservedMember);
  }
  if (heroId) addObservedMember(heroId);

  for (let i = 0; i < totalSteps; i++) {
    const step = steps[i] || {};
    const prevStateSnap = _cloneOrbVal(runningState);
    const diffObj = _isOrbPlainObj(step.diff) ? step.diff : {};
    const goneArr = Array.isArray(step.gone) ? step.gone.filter(k => typeof k === 'string' && k) : [];

    const delta = [];
    const deltaMap = {};

    Object.keys(diffObj).forEach(k => {
      allKeysSet.add(k);
      if (i > 0) changedKeysSet.add(k);
      const prevVal = Object.prototype.hasOwnProperty.call(runningState, k) ? runningState[k] : undefined;
      const nextVal = _cloneOrbVal(diffObj[k]);
      const isAdded = prevVal === undefined;
      const numDelta = (typeof prevVal === 'number' && typeof nextVal === 'number')
        ? Number((nextVal - prevVal).toFixed(2))
        : null;

      runningState[k] = nextVal;
      const entry = { key: k, prev: prevVal, next: nextVal, numDelta, isAdded };
      delta.push(entry);
      deltaMap[k] = entry;
    });

    goneArr.forEach(k => {
      allKeysSet.add(k);
      changedKeysSet.add(k);
      delete runningState[k];
    });

    if (typeof runningState.lust_need === 'number' && runningState.lust_need > 0) {
      baseLustNeed = runningState.lust_need;
    }

    const frameState = _cloneOrbVal(runningState);
    const prevHeroId = String(prevStateSnap.id || (i > 0 ? heroId : '') || '');
    const activeHeroId = String(frameState.id || heroId || '');
    if (activeHeroId) addObservedMember(activeHeroId);

    const haremObj = _isOrbPlainObj(frameState.harem) ? frameState.harem : null;
    if (haremObj) {
      sawHarem = true;
      if (_isOrbPlainObj(haremObj.slots)) {
        ['partner', 'left', 'back', 'back2'].forEach(sk => {
          if (haremObj.slots[sk]) addObservedMember(haremObj.slots[sk]);
        });
      }
      if (_isOrbPlainObj(haremObj.members)) {
        Object.keys(haremObj.members).forEach(addObservedMember);
      }
    }

    const isSwapStep = Boolean(i > 0 && prevHeroId && activeHeroId && prevHeroId !== activeHeroId);
    const swapFrom = isSwapStep ? prevHeroId : '';
    const swapTo = isSwapStep ? activeHeroId : '';
    const haremSlots = _isOrbPlainObj(haremObj?.slots) ? _cloneOrbVal(haremObj.slots) : null;
    const haremTarget = typeof haremObj?.target === 'string' ? haremObj.target : '';

    const effectiveHeroId = activeHeroId || heroId;
    const events = classifyOrbStepEvents(step, prevStateSnap, frameState);
    const keyEvents = events.filter(e => e.isKey);
    const topEvent = keyEvents.length > 0 ? keyEvents[0] : null;

    events.forEach(ev => {
      eventCounts[ev.type] = (eventCounts[ev.type] || 0) + 1;
    });

    const pos = typeof frameState.position === 'string' ? frameState.position : '';
    const prevPos = typeof prevStateSnap.position === 'string' ? prevStateSnap.position : '';
    if (pos && !positionsSeen.has(pos)) {
      positionsSeen.add(pos);
      positionsUsed.push(pos);
    }
    const isPositionSwitch = Boolean(i > 0 && !isSwapStep && pos && lastNonEmptyPos && pos !== lastNonEmptyPos);
    const prevPosition = isPositionSwitch ? lastNonEmptyPos : '';
    if (isSwapStep) {
      lastNonEmptyPos = pos || '';
    } else if (pos) {
      lastNonEmptyPos = pos;
    }

    const meterNum = typeof frameState.meter === 'number' ? frameState.meter : 0;
    const pleasureNum = typeof frameState.pleasure_sum === 'number' ? frameState.pleasure_sum : 0;
    if (pleasureNum > maxPleasure) maxPleasure = pleasureNum;
    if (meterNum > maxMeter) maxMeter = meterNum;

    // 單步即時滿足度與百分比（換人步不計跨人差值）
    const satInfo = computeOrbStepSatisfaction(frameState, baseLustNeed);
    if (satInfo.pct > maxPct) maxPct = satInfo.pct;
    const dSatisfaction = (i === 0 || isSwapStep) ? 0 : (satInfo.satisfaction - prevSat);
    const dPct = (i === 0 || isSwapStep) ? 0 : (satInfo.pct - prevPct);
    prevSat = satInfo.satisfaction;
    prevPct = satInfo.pct;

    // 實機修正：進入 phase: "cg" 或已插入後，遊戲不再更新 orb_clothes（會殘留初始 normal），故僅於前戲階段或當步實際脫衣時顯示服裝
    const inCgOrInserted = frameState.phase === 'cg' || Boolean(frameState.inserted) || Boolean(frameState.did_insert);
    const rawClothes = _resolveOrbClothesFromState(frameState, effectiveHeroId);
    const displayClothes = (!inCgOrInserted || Boolean(deltaMap.orb_clothes)) ? rawClothes : '';

    const lines = Array.isArray(step.lines) ? step.lines.map(s => String(s ?? '')) : [];
    const cues = Array.isArray(step.cues)
      ? step.cues.map(_normalizeOrbCue).filter(Boolean)
      : [];

    // 結尾步若為多人後宮結算包，收集全員事後對白（step.lines 通常僅含 order[0]）
    let haremAfterLines = null;
    if (_isOrbPlainObj(haremObj?.after)) {
      const aft = haremObj.after;
      const orderArr = Array.isArray(aft.order) && aft.order.length > 0
        ? aft.order.map(x => String(x || '')).filter(Boolean)
        : observedMembers;
      const byHero = {};
      orderArr.forEach(mId => {
        const rawArr = Array.isArray(aft.lines?.[mId])
          ? aft.lines[mId]
          : (Array.isArray(aft.extra?.[mId]?.msgs) ? aft.extra[mId].msgs : []);
        if (rawArr.length > 0) byHero[mId] = rawArr.map(s => String(s ?? ''));
      });
      if (Object.keys(byHero).length > 0) {
        haremAfterLines = { order: orderArr.filter(mId => byHero[mId]), byHero };
      }
    }

    frames.push({
      index: i,
      stepNumber: i + 1,
      state: frameState,
      delta,
      deltaMap,
      gone: goneArr,
      cues,
      lines,
      events,
      topEvent,
      isKeyStep: keyEvents.length > 0,
      activeHeroId,
      isSwapStep,
      swapFrom,
      swapTo,
      haremSlots,
      haremTarget,
      haremAfterLines,
      phase: typeof frameState.phase === 'string' ? frameState.phase : '',
      phaseChanged: Boolean(i > 0 && !isSwapStep && frameState.phase && frameState.phase !== prevStateSnap.phase),
      position: pos,
      prevPosition,
      isPositionSwitch,
      positionChanged: Boolean(i > 0 && !isSwapStep && pos && pos !== prevPos),
      face: typeof frameState.face === 'string' ? frameState.face : '',
      clothes: displayClothes,
      satisfaction: satInfo.satisfaction,
      dSatisfaction,
      pct: satInfo.pct,
      dPct,
      lustNeed: satInfo.lustNeed,
      isTogether: !isSwapStep && (Number(frameState.together) || 0) > (Number(prevStateSnap.together) || 0)
    });
  }

  const firstFrame = frames[0] || null;
  const lastFrame = frames[totalSteps - 1] || null;
  const lastState = lastFrame ? lastFrame.state : {};
  const actorId = String(orb.man || orb.actor || lastState.actor || '');
  const resolvedHeroId = heroId || String(firstFrame?.activeHeroId || lastState.id || '');
  const namesObj = _isOrbPlainObj(orb.names) ? orb.names : {};
  const relObj = _isOrbPlainObj(orb.rel) ? orb.rel : {};
  const relLabelObj = _isOrbPlainObj(orb.rel_label) ? orb.rel_label : {};

  const isHarem = Boolean(observedMembers.length > 1 || sawHarem);
  const isDraft = Boolean(orb.last && (orb.end_day === undefined || orb.end_day === null) && !orb.to);
  const membersList = observedMembers.length > 0 ? observedMembers.slice() : (resolvedHeroId ? [resolvedHeroId] : []);

  const resultLine = _extractOrbResultLineFromSteps(steps);
  const lastLustNeed = lastFrame ? lastFrame.lustNeed : baseLustNeed;
  const resultMaxSat = _parseOrbResultMaxSat(resultLine);
  const resultPct = _parseOrbResultPct(resultLine, lastLustNeed);

  let perMemberSummary = [];
  let segments = [];
  let afterOrder = [];

  if (isHarem) {
    const lastHarem = _isOrbPlainObj(lastState.harem) ? lastState.harem : {};
    const lastActiveId = String(lastState.id || resolvedHeroId || '');
    const hMembersMap = _isOrbPlainObj(lastHarem.members) ? lastHarem.members : {};
    const hAfter = _isOrbPlainObj(lastHarem.after) ? lastHarem.after : null;
    const hAfterExtra = _isOrbPlainObj(hAfter?.extra) ? hAfter.extra : {};
    const hAfterLines = _isOrbPlainObj(hAfter?.lines) ? hAfter.lines : {};
    const hAfterAllFaces = _isOrbPlainObj(hAfter?.all_faces) ? hAfter.all_faces : {};
    const hAfterConceive = Array.isArray(hAfter?.conceive) ? hAfter.conceive.map(String) : [];

    if (Array.isArray(lastHarem.segments)) {
      segments = _cloneOrbVal(lastHarem.segments);
    }
    if (Array.isArray(hAfter?.order)) {
      afterOrder = hAfter.order.map(x => String(x || '')).filter(Boolean);
    }

    perMemberSummary = membersList.map(mId => {
      const mState = (mId === lastActiveId)
        ? lastState
        : (_isOrbPlainObj(hMembersMap[mId]) ? hMembersMap[mId] : {});
      const mExtra = _isOrbPlainObj(hAfterExtra[mId]) ? hAfterExtra[mId] : null;
      const mRes = _isOrbPlainObj(mExtra?.result) ? mExtra.result : null;
      const mLinesRaw = Array.isArray(hAfterLines[mId])
        ? hAfterLines[mId]
        : (Array.isArray(mExtra?.msgs) ? mExtra.msgs : []);
      const mAfterLines = mLinesRaw.map(s => String(s ?? ''));
      const mLustNeed = Math.max(1, Number(mState.lust_need) || 25);
      const mSatCalc = computeOrbStepSatisfaction(mState, mLustNeed);

      const mOrgasms = mRes && typeof mRes.orgasms === 'number'
        ? mRes.orgasms
        : (typeof mState.orgasms === 'number' ? mState.orgasms : 0);
      const mFaints = mRes && typeof mRes.faints === 'number'
        ? mRes.faints
        : (typeof mState.faints === 'number' ? mState.faints : 0);
      const mCumInside = mRes && typeof mRes.cum_inside === 'number'
        ? mRes.cum_inside
        : (typeof mState.cum_inside === 'number' ? mState.cum_inside : 0);
      const mCumOutside = typeof mState.cum_outside === 'number' ? mState.cum_outside : 0;
      const mDidInsert = mRes && typeof mRes.did_insert === 'boolean'
        ? mRes.did_insert
        : Boolean(mState.did_insert);
      const mSat = mRes && typeof mRes.satisfaction === 'number'
        ? mRes.satisfaction
        : mSatCalc.satisfaction;
      const mPct = mRes && typeof mRes.pct === 'number'
        ? mRes.pct
        : mSatCalc.pct;
      const mResultLine = _extractOrbResultLineFromLines(mAfterLines);

      return {
        id: mId,
        name: String(namesObj[mId] || mId),
        orgasms: mOrgasms,
        faints: mFaints,
        cumInside: mCumInside,
        cumOutside: mCumOutside,
        edges: typeof mState.edges === 'number' ? mState.edges : 0,
        together: mRes && typeof mRes.together === 'number'
          ? mRes.together
          : (typeof mState.together === 'number' ? mState.together : 0),
        didInsert: mDidInsert,
        satisfaction: mSat,
        pct: mPct,
        lustNeed: mLustNeed,
        face: String(hAfterAllFaces[mId] || mState.face || ''),
        conceived: hAfterConceive.includes(mId) || Boolean(orb.conceived && orb.heroine === mId && hAfterConceive.length === 0),
        hasAfterResult: Boolean(mRes),
        aborted: Boolean(!mRes && !isDraft),
        resultLine: mResultLine,
        afterLines: mAfterLines
      };
    });
  }

  let finalSatisfaction = lastFrame ? lastFrame.satisfaction : 0;
  let finalPct = (resultPct !== null) ? resultPct : (lastFrame ? lastFrame.pct : 0);
  if (!isHarem && resultMaxSat !== null && resultPct !== null) {
    finalSatisfaction = resultMaxSat;
  }

  let totalOrgasms = typeof lastState.orgasms === 'number' ? lastState.orgasms : (Number(orb.orgasms) || 0);
  let totalFaints = typeof lastState.faints === 'number' ? lastState.faints : (Number(orb.faints) || 0);
  let totalCumInside = typeof lastState.cum_inside === 'number' ? lastState.cum_inside : (eventCounts.cum_inside || 0);
  let totalCumOutside = typeof lastState.cum_outside === 'number' ? lastState.cum_outside : (eventCounts.cum_outside || 0);

  if (isHarem && perMemberSummary.length > 0) {
    totalOrgasms = perMemberSummary.reduce((acc, m) => acc + (Number(m.orgasms) || 0), 0);
    totalFaints = perMemberSummary.reduce((acc, m) => acc + (Number(m.faints) || 0), 0);
    totalCumInside = perMemberSummary.reduce((acc, m) => acc + (Number(m.cumInside) || 0), 0);
    totalCumOutside = perMemberSummary.reduce((acc, m) => acc + (Number(m.cumOutside) || 0), 0);

    const insertedMembers = perMemberSummary.filter(m => m.didInsert || m.hasAfterResult);
    const poolForRep = insertedMembers.length > 0 ? insertedMembers : perMemberSummary;
    const bestRep = poolForRep.reduce((best, cur) => (
      !best || cur.pct > best.pct || (cur.pct === best.pct && cur.satisfaction > best.satisfaction) ? cur : best
    ), null);
    if (bestRep) {
      finalSatisfaction = bestRep.satisfaction;
      finalPct = bestRep.pct;
    }
  }

  const summary = {
    loop: orb.loop ?? 1,
    day: orb.day !== undefined ? orb.day : null,
    slot: (orb.slot !== undefined && orb.slot !== null && orb.slot !== '') ? Number(orb.slot) : null,
    endSlot: (orb.end_slot !== undefined && orb.end_slot !== null && orb.end_slot !== '') ? Number(orb.end_slot) : null,
    from: String(orb.from || ''),
    to: String(orb.to || ''),
    place: String(orb.place || ''),
    room: String(orb.room || ''),
    heroine: resolvedHeroId,
    actor: actorId,
    heroName: String(namesObj[resolvedHeroId] || resolvedHeroId),
    actorName: String(namesObj[actorId] || actorId),
    isHarem,
    isDraft,
    members: membersList,
    perMemberSummary,
    segments,
    afterOrder,
    relCode: String(relObj[actorId] || ''),
    relLabel: String(relLabelObj[actorId] || ''),
    totalSteps,
    orgasms: totalOrgasms,
    faints: totalFaints,
    edges: eventCounts.edge_stop || (typeof lastState.edges === 'number' ? lastState.edges : 0),
    cumInside: totalCumInside,
    cumOutside: totalCumOutside,
    lustNeed: baseLustNeed,
    finalSatisfaction,
    finalPct,
    maxPct: Math.max(maxPct, finalPct),
    resultPct,
    maxPleasure,
    maxMeter,
    conceived: Boolean(orb.conceived || perMemberSummary.some(m => m.conceived)),
    conceivedBy: String(orb.conceived_by || ''),
    defloration: Boolean((eventCounts.defloration || 0) > 0),
    firstTime: Boolean(firstFrame?.state?.first_time || lastState.first_time),
    cheating: Boolean(
      !lastState.lent &&
      Array.isArray(lastState.once_used) &&
      lastState.once_used.some(tag => /(?:^|[|,])cheating(?:_now)?(?:$|[|,])/.test(String(tag || '')))
    ),
    lent: Boolean(lastState.lent),
    loanLevel: String(lastState.loan_level || ''),
    paid: Boolean(lastState.paid),
    payBody: Boolean(lastState.pay_body),
    noncon: Boolean(orb.noncon),
    nonconKind: String(orb.noncon_kind || ''),
    watched: Boolean(firstFrame?.state?.watched || lastState.watched),
    forced: Boolean(lastState.forced),
    coerced: Boolean(lastState.coerced),
    sleeping: Boolean(lastState.sleeping),
    surpassNote: String(lastFrame?.deltaMap?.surpass_note?.next || lastState.surpass_note || ''),
    resultLine,
    positionsUsed,
    allKeysCount: allKeysSet.size,
    changedKeysCount: changedKeysSet.size
  };

  return {
    ok: true,
    frames,
    totalSteps,
    summary,
    eventCounts,
    maxPleasure,
    maxPct: summary.maxPct
  };
}

/**
 * 萃取雙軸互動折線圖所需之 5 條數值序列（右軸改為滿足度 %，預設上限 3000%、突破時動態調高）
 */
function buildOrbChartSeries(replayOrOrb) {
  const replay = (replayOrOrb && Array.isArray(replayOrOrb.frames))
    ? replayOrOrb
    : replayOrbSteps(replayOrOrb);

  const series = {
    meter: [],
    arousal: [],
    pct: [],
    satisfaction: [],
    endurance: [],
    ambience: []
  };
  const keyMarkers = [];
  const positionMarkers = [];
  const stepSnapshots = [];

  if (!replay || !replay.ok || replay.frames.length === 0) {
    return {
      ok: false,
      totalSteps: 0,
      leftMax: 120,
      rightMax: 1000,
      rightPctMax: 1000,
      rightSatMax: 320,
      maxPct: 0,
      maxSatisfaction: 0,
      series,
      keyMarkers,
      positionMarkers,
      stepSnapshots
    };
  }

  let prevMeter = 0;
  let prevArousal = 0;
  let prevEndurance = 100;
  let prevAmbience = 0;
  let actualMaxPct = 0;
  let actualMaxSat = 0;
  let actualLeftMax = 120;

  replay.frames.forEach((frame, idx) => {
    const st = frame.state || {};
    const meter = (typeof st.meter === 'number') ? st.meter : prevMeter;
    const arousal = (typeof st.arousal === 'number') ? st.arousal : prevArousal;
    const pct = typeof frame.pct === 'number' ? frame.pct : 0;
    const satisfaction = typeof frame.satisfaction === 'number' ? frame.satisfaction : 0;
    const endurance = (typeof st.endurance === 'number') ? st.endurance : prevEndurance;
    const ambience = (typeof st.ambience === 'number') ? st.ambience : prevAmbience;

    if (pct > actualMaxPct) actualMaxPct = pct;
    if (satisfaction > actualMaxSat) actualMaxSat = satisfaction;
    if (meter > actualLeftMax) actualLeftMax = meter;
    if (arousal > actualLeftMax) actualLeftMax = arousal;
    if (endurance > actualLeftMax) actualLeftMax = endurance;
    if (ambience > actualLeftMax) actualLeftMax = ambience;

    const dMeter = (idx === 0 || frame.isSwapStep) ? 0 : Number((meter - prevMeter).toFixed(2));
    const dArousal = (idx === 0 || frame.isSwapStep) ? 0 : Number((arousal - prevArousal).toFixed(2));
    const dEndurance = (idx === 0 || frame.isSwapStep) ? 0 : Number((endurance - prevEndurance).toFixed(2));
    const dAmbience = (idx === 0 || frame.isSwapStep) ? 0 : Number((ambience - prevAmbience).toFixed(2));

    series.meter.push({ step: idx, val: meter, prevVal: prevMeter, delta: dMeter });
    series.arousal.push({ step: idx, val: arousal, prevVal: prevArousal, delta: dArousal });
    series.pct.push({ step: idx, val: pct, sat: satisfaction, delta: frame.dPct || 0, dSat: frame.dSatisfaction || 0 });
    series.satisfaction.push({ step: idx, val: satisfaction, pct, delta: frame.dSatisfaction || 0, dPct: frame.dPct || 0 });
    series.endurance.push({ step: idx, val: endurance, prevVal: prevEndurance, delta: dEndurance });
    series.ambience.push({ step: idx, val: ambience, prevVal: prevAmbience, delta: dAmbience });

    const linePreview = frame.lines.length > 0 ? frame.lines.join(' / ') : '';

    const snap = {
      step: idx,
      stepNumber: frame.stepNumber,
      activeHeroId: frame.activeHeroId || '',
      isSwapStep: Boolean(frame.isSwapStep),
      swapFrom: frame.swapFrom || '',
      swapTo: frame.swapTo || '',
      haremSlots: frame.haremSlots || null,
      position: frame.position,
      prevPosition: frame.prevPosition || '',
      isPositionSwitch: Boolean(frame.isPositionSwitch),
      face: frame.face,
      clothes: frame.clothes,
      meter,
      dMeter,
      arousal,
      dArousal,
      pct,
      dPct: frame.dPct || 0,
      satisfaction,
      dSatisfaction: frame.dSatisfaction || 0,
      lustNeed: frame.lustNeed || 25,
      endurance,
      dEndurance,
      ambience,
      dAmbience,
      orgasms: typeof st.orgasms === 'number' ? st.orgasms : 0,
      faints: typeof st.faints === 'number' ? st.faints : 0,
      edges: typeof st.edges === 'number' ? st.edges : 0,
      events: frame.events,
      topEvent: frame.topEvent,
      isKeyStep: frame.isKeyStep,
      linePreview
    };
    stepSnapshots.push(snap);

    if (frame.isPositionSwitch && frame.position) {
      positionMarkers.push({
        step: idx,
        stepNumber: frame.stepNumber,
        fromPos: frame.prevPosition || '',
        toPos: frame.position,
        meter,
        arousal,
        pct,
        satisfaction
      });
    }

    if (frame.isKeyStep && frame.topEvent) {
      keyMarkers.push({
        step: idx,
        stepNumber: frame.stepNumber,
        type: frame.topEvent.type,
        icon: frame.topEvent.icon,
        color: frame.topEvent.color,
        ringColor: frame.topEvent.ringColor || '',
        shape: frame.topEvent.shape || 'circle',
        priority: frame.topEvent.priority,
        events: frame.events.filter(e => e.isKey),
        topEvent: frame.topEvent,
        meter,
        arousal,
        pct,
        satisfaction,
        endurance,
        ambience
      });
    }

    prevMeter = meter;
    prevArousal = arousal;
    prevEndurance = endurance;
    prevAmbience = ambience;
  });

  // 右軸預設固定上限：pct 1000%（4 格對齊 0/250/500/750/1000%，突破時以 500% 階梯自動調高），satisfaction 320（4 格對齊 0/80/160/240/320）
  const rightPctMax = actualMaxPct <= 1000 ? 1000 : Math.ceil(actualMaxPct / 500) * 500;
  const rightSatMax = actualMaxSat <= 320 ? 320 : Math.ceil(actualMaxSat / 80) * 80;

  return {
    ok: true,
    totalSteps: replay.totalSteps,
    leftMax: actualLeftMax,
    rightMax: rightPctMax,
    rightPctMax,
    rightSatMax,
    maxPct: actualMaxPct,
    maxSatisfaction: actualMaxSat,
    series,
    keyMarkers,
    positionMarkers,
    stepSnapshots
  };
}

/**
 * 依條件篩選還原後的影格陣列（不改動原陣列）
 */
function filterOrbFrames(frames, opts = null) {
  if (!Array.isArray(frames) || frames.length === 0) return [];
  const o = opts || {};
  const onlyKey = Boolean(o.onlyKeySteps);
  const evType = (o.eventType && o.eventType !== 'ALL') ? String(o.eventType) : '';
  const kw = String(o.keyword || '').trim().toLowerCase();

  return frames.filter(frame => {
    if (!frame) return false;
    if (onlyKey && !frame.isKeyStep) return false;
    if (evType && !frame.events.some(e => e.type === evType)) return false;
    if (kw) {
      const hitLine = frame.lines.some(line => line.toLowerCase().includes(kw));
      if (hitLine) return true;
      if (frame.haremAfterLines?.byHero) {
        const hitAfter = Object.values(frame.haremAfterLines.byHero).some(arr =>
          Array.isArray(arr) && arr.some(ln => String(ln || '').toLowerCase().includes(kw))
        );
        if (hitAfter) return true;
      }
      if (frame.activeHeroId && frame.activeHeroId.toLowerCase().includes(kw)) return true;
      const hitEvent = frame.events.some(e =>
        e.type.toLowerCase().includes(kw) ||
        e.kind.toLowerCase().includes(kw) ||
        e.arg.toLowerCase().includes(kw) ||
        e.raw.toLowerCase().includes(kw)
      );
      if (hitEvent) return true;
      if (frame.position && frame.position.toLowerCase().includes(kw)) return true;
      if (frame.face && frame.face.toLowerCase().includes(kw)) return true;
      if (frame.clothes && frame.clothes.toLowerCase().includes(kw)) return true;
      const hitDelta = frame.delta.some(d => d.key.toLowerCase().includes(kw));
      if (hitDelta) return true;
      return false;
    }
    return true;
  });
}

/**
 * 安全替換記憶寶珠全步驟台詞中的指定名稱，選填同步更新 names.* 與摘要地點／超越備註
 */
function replaceOrbCharacterName(orb, fromName, toName, syncMetaNames = false) {
  const fromStr = String(fromName || '');
  const toStr = String(toName ?? '');
  if (!orb || !Array.isArray(orb.steps) || !fromStr || fromStr === toStr) {
    return { ok: false, replacedLines: 0, replacedOccurrences: 0, replacedMetaFields: 0 };
  }

  let replacedLines = 0;
  let replacedOccurrences = 0;
  let replacedMetaFields = 0;

  const replaceAllStr = (src) => {
    const parts = src.split(fromStr);
    if (parts.length <= 1) return { changed: false, count: 0, text: src };
    return { changed: true, count: parts.length - 1, text: parts.join(toStr) };
  };

  const _replaceInHaremAfter = (afterObj, transformFn) => {
    if (!_isOrbPlainObj(afterObj)) return;
    if (_isOrbPlainObj(afterObj.lines)) {
      Object.keys(afterObj.lines).forEach(hKey => {
        const arr = afterObj.lines[hKey];
        if (!Array.isArray(arr)) return;
        for (let i = 0; i < arr.length; i++) {
          if (typeof arr[i] !== 'string') continue;
          const r = transformFn(arr[i]);
          if (r.changed) {
            arr[i] = r.text;
            replacedLines++;
            replacedOccurrences += r.count;
          }
        }
      });
    }
    if (_isOrbPlainObj(afterObj.extra)) {
      Object.keys(afterObj.extra).forEach(hKey => {
        const ex = afterObj.extra[hKey];
        if (!_isOrbPlainObj(ex)) return;
        ['msgs', 'view'].forEach(field => {
          const arr = ex[field];
          if (!Array.isArray(arr)) return;
          for (let i = 0; i < arr.length; i++) {
            if (typeof arr[i] !== 'string') continue;
            const r = transformFn(arr[i]);
            if (r.changed) {
              arr[i] = r.text;
              replacedMetaFields++;
              replacedOccurrences += r.count;
            }
          }
        });
      });
    }
  };

  orb.steps.forEach(st => {
    if (Array.isArray(st?.lines)) {
      for (let i = 0; i < st.lines.length; i++) {
        if (typeof st.lines[i] !== 'string') continue;
        const r = replaceAllStr(st.lines[i]);
        if (r.changed) {
          st.lines[i] = r.text;
          replacedLines++;
          replacedOccurrences += r.count;
        }
      }
    }
    if (_isOrbPlainObj(st?.diff?.harem?.after)) {
      _replaceInHaremAfter(st.diff.harem.after, replaceAllStr);
    }
    if (syncMetaNames && typeof st?.diff?.surpass_note === 'string') {
      const r = replaceAllStr(st.diff.surpass_note);
      if (r.changed) {
        st.diff.surpass_note = r.text;
        replacedMetaFields++;
        replacedOccurrences += r.count;
      }
    }
  });

  if (syncMetaNames) {
    if (_isOrbPlainObj(orb.names)) {
      Object.keys(orb.names).forEach(k => {
        if (typeof orb.names[k] !== 'string') return;
        const r = replaceAllStr(orb.names[k]);
        if (r.changed) {
          orb.names[k] = r.text;
          replacedMetaFields++;
          replacedOccurrences += r.count;
        }
      });
    }
    if (typeof orb.place === 'string') {
      const r = replaceAllStr(orb.place);
      if (r.changed) {
        orb.place = r.text;
        replacedMetaFields++;
        replacedOccurrences += r.count;
      }
    }
  }

  return {
    ok: (replacedLines > 0 || replacedMetaFields > 0),
    replacedLines,
    replacedOccurrences,
    replacedMetaFields
  };
}


// ============================================================================
// 記憶寶珠時段索引與 12 女角五語名稱偵測／全名優先安全替換（v4.11.8；嚴格零 DOM）
// ============================================================================
const ORB_SLOT_KEYS = ['early', 'morning', 'noon', 'evening', 'night', 'late'];

// 全 12 位女主角在五語（繁／簡／日／英／韓）實檔中已知之全名與簡稱對照（源自 i18n_db.json）
const ORB_KNOWN_HERO_NAMES = {
  reimu:   { full: ['Reimu Hakurei', '하쿠레이 레이무', '博麗靈夢', '博丽灵梦', '博麗霊夢'], short: ['Reimu', '레이무', '靈夢', '灵梦', '霊夢'] },
  marisa:  { full: ['Marisa Kirisame', '키리사메 마리사', '霧雨魔理沙', '雾雨魔理沙'], short: ['Marisa', '마리사', '魔理沙'] },
  sanae:   { full: ['Sanae Kochiya', '코치야 사나에', '東風谷早苗', '东风谷早苗'], short: ['Sanae', '사나에', '早苗'] },
  sakuya:  { full: ['Sakuya Izayoi', '이자요이 사쿠야', '十六夜咲夜'], short: ['Sakuya', '사쿠야', '咲夜'] },
  yukari:  { full: ['Yukari Yakumo', '야쿠모 유카리', '八雲紫', '八云紫'], short: ['Yukari', '유카리', '紫'] },
  ran:     { full: ['Ran Yakumo', '야쿠모 란', '八雲藍', '八云蓝'], short: ['Ran', '란', '藍', '蓝'] },
  alice:   { full: ['Alice Margatroid', '앨리스 마가트로이드', 'アリス・マーガトロイド', '愛麗絲·瑪格特羅依德', '爱丽丝·玛格特罗依德'], short: ['Alice', '앨리스', 'アリス', '愛麗絲', '爱丽丝'] },
  kasen:   { full: ['Kasen Ibaraki', '이바라키 카센', '茨木華扇', '茨木华扇'], short: ['Kasen', '카센', '華扇', '华扇'] },
  keine:   { full: ['Keine Kamishirasawa', '카미시라사와 케이네', '上白澤慧音', '上白泽慧音', '上白沢慧音'], short: ['Keine', '케이네', '慧音'] },
  mokou:   { full: ['Fujiwara no Mokou', '후지와라노 모코우', '藤原妹紅', '藤原妹红'], short: ['Mokou', '모코우', '妹紅', '妹红'] },
  nitori:  { full: ['Nitori Kawashiro', '카와시로 니토리', '河城にとり', '河城荷取'], short: ['Nitori', '니토리', 'にとり', '荷取'] },
  meiling: { full: ['Hong Meiling', '홍 메이린', '紅美鈴', '红美铃'], short: ['Meiling', '메이린', '美鈴', '美铃'] }
};

function getOrbSlotKeyByIndex(slotVal) {
  if (slotVal === null || slotVal === undefined || slotVal === '') return '';
  if (typeof slotVal === 'string' && ORB_SLOT_KEYS.includes(slotVal.trim())) {
    return slotVal.trim();
  }
  const idx = Number(slotVal);
  if (Number.isInteger(idx) && idx >= 0 && idx < ORB_SLOT_KEYS.length) {
    return ORB_SLOT_KEYS[idx];
  }
  return '';
}

function _collectOrbTextCorpus(orb) {
  const allLines = [];
  if (Array.isArray(orb?.steps)) {
    orb.steps.forEach(st => {
      if (Array.isArray(st?.lines)) {
        st.lines.forEach(ln => { if (typeof ln === 'string') allLines.push(ln); });
      }
      const afterLines = st?.diff?.harem?.after?.lines;
      if (_isOrbPlainObj(afterLines)) {
        Object.values(afterLines).forEach(arr => {
          if (Array.isArray(arr)) arr.forEach(ln => { if (typeof ln === 'string') allLines.push(ln); });
        });
      }
    });
  }
  return allLines.join('\n');
}

function detectOrbHeroineNameVariantsForId(orb, targetHeroId, prebuiltCorpus = null) {
  if (!orb || typeof orb !== 'object') return { heroId: '', full: '', short: '' };
  const heroId = String(targetHeroId || orb.heroine || orb.steps?.[0]?.diff?.id || '');
  const recordedShort = (_isOrbPlainObj(orb.names) && typeof orb.names[heroId] === 'string')
    ? orb.names[heroId].trim()
    : '';

  const corpus = (typeof prebuiltCorpus === 'string') ? prebuiltCorpus : _collectOrbTextCorpus(orb);
  const known = ORB_KNOWN_HERO_NAMES[heroId] || null;

  let detectedFull = '';
  let detectedShort = recordedShort;

  if (known) {
    const fullSorted = [...known.full].sort((a, b) => b.length - a.length);
    for (let i = 0; i < fullSorted.length; i++) {
      if (corpus.includes(fullSorted[i])) {
        detectedFull = fullSorted[i];
        break;
      }
    }
    if (!detectedShort) {
      const shortSorted = [...known.short].sort((a, b) => b.length - a.length);
      for (let i = 0; i < shortSorted.length; i++) {
        if (corpus.includes(shortSorted[i])) {
          detectedShort = shortSorted[i];
          break;
        }
      }
    }
    if (!detectedFull && detectedShort) {
      const matchFull = fullSorted.find(f => f.includes(detectedShort));
      if (matchFull) detectedFull = matchFull;
    }
  }

  return {
    heroId,
    full: detectedFull,
    short: detectedShort
  };
}

function detectOrbHeroineNameVariants(orb) {
  if (!orb || typeof orb !== 'object') return { heroId: '', full: '', short: '' };
  const heroId = String(orb.heroine || orb.steps?.[0]?.diff?.id || '');
  return detectOrbHeroineNameVariantsForId(orb, heroId);
}

function detectOrbAllHeroineVariants(orb) {
  if (!orb || typeof orb !== 'object') return [];
  const ids = [];
  const seen = new Set();
  const addId = (x) => {
    const s = String(x || '').trim();
    if (!s || seen.has(s)) return;
    seen.add(s);
    ids.push(s);
  };
  if (Array.isArray(orb.members)) orb.members.forEach(addId);
  addId(orb.heroine || orb.steps?.[0]?.diff?.id);
  if (Array.isArray(orb.steps)) {
    orb.steps.forEach(st => {
      if (st?.diff?.id) addId(st.diff.id);
      const hm = st?.diff?.harem?.members;
      if (_isOrbPlainObj(hm)) Object.keys(hm).forEach(addId);
    });
  }
  const corpus = _collectOrbTextCorpus(orb);
  return ids.map(id => detectOrbHeroineNameVariantsForId(orb, id, corpus));
}

/**
 * 女角名稱雙軌安全替換（強制全名優先、暫存權杖隔離防子字串交錯、再替換簡稱）
 */
function replaceOrbHeroineNamePair(orb, { fromFull = '', toFull = '', fromShort = '', toShort = '', syncMetaNames = false } = {}) {
  const fFull = String(fromFull || '').trim();
  const tFull = String(toFull || '').trim();
  const fShort = String(fromShort || '').trim();
  const tShort = String(toShort || '').trim();

  const doFull = Boolean(fFull && tFull && fFull !== tFull);
  const doShort = Boolean(fShort && tShort && fShort !== tShort);
  if (!orb || !Array.isArray(orb.steps) || (!doFull && !doShort)) {
    return { ok: false, replacedLines: 0, replacedOccurrences: 0, replacedMetaFields: 0 };
  }

  const TOKEN = '\uE000ORB_HERO_FULL_TOKEN\uE001';
  let replacedLines = 0;
  let replacedOccurrences = 0;
  let replacedMetaFields = 0;

  const transformStr = (src) => {
    let cur = src;
    let cnt = 0;
    let usedToken = false;

    if (doFull && cur.includes(fFull)) {
      const parts = cur.split(fFull);
      cnt += parts.length - 1;
      cur = parts.join(TOKEN);
      usedToken = true;
    }
    if (doShort && cur.includes(fShort)) {
      const parts = cur.split(fShort);
      cnt += parts.length - 1;
      cur = parts.join(tShort);
    }
    if (usedToken) {
      cur = cur.split(TOKEN).join(tFull);
    }
    return { changed: cnt > 0 && cur !== src, count: cnt, text: cur };
  };

  orb.steps.forEach(st => {
    if (Array.isArray(st?.lines)) {
      for (let i = 0; i < st.lines.length; i++) {
        if (typeof st.lines[i] !== 'string') continue;
        const r = transformStr(st.lines[i]);
        if (r.changed) {
          st.lines[i] = r.text;
          replacedLines++;
          replacedOccurrences += r.count;
        }
      }
    }
    const aft = st?.diff?.harem?.after;
    if (_isOrbPlainObj(aft)) {
      if (_isOrbPlainObj(aft.lines)) {
        Object.keys(aft.lines).forEach(hKey => {
          const arr = aft.lines[hKey];
          if (!Array.isArray(arr)) return;
          for (let i = 0; i < arr.length; i++) {
            if (typeof arr[i] !== 'string') continue;
            const r = transformStr(arr[i]);
            if (r.changed) {
              arr[i] = r.text;
              replacedLines++;
              replacedOccurrences += r.count;
            }
          }
        });
      }
      if (_isOrbPlainObj(aft.extra)) {
        Object.keys(aft.extra).forEach(hKey => {
          const ex = aft.extra[hKey];
          if (!_isOrbPlainObj(ex)) return;
          ['msgs', 'view'].forEach(field => {
            const arr = ex[field];
            if (!Array.isArray(arr)) return;
            for (let i = 0; i < arr.length; i++) {
              if (typeof arr[i] !== 'string') continue;
              const r = transformStr(arr[i]);
              if (r.changed) {
                arr[i] = r.text;
                replacedMetaFields++;
                replacedOccurrences += r.count;
              }
            }
          });
        });
      }
    }
    if (syncMetaNames && typeof st?.diff?.surpass_note === 'string') {
      const r = transformStr(st.diff.surpass_note);
      if (r.changed) {
        st.diff.surpass_note = r.text;
        replacedMetaFields++;
        replacedOccurrences += r.count;
      }
    }
  });

  if (syncMetaNames) {
    if (_isOrbPlainObj(orb.names)) {
      Object.keys(orb.names).forEach(k => {
        if (typeof orb.names[k] !== 'string') return;
        const r = transformStr(orb.names[k]);
        if (r.changed) {
          orb.names[k] = r.text;
          replacedMetaFields++;
          replacedOccurrences += r.count;
        }
      });
    }
    if (typeof orb.place === 'string') {
      const r = transformStr(orb.place);
      if (r.changed) {
        orb.place = r.text;
        replacedMetaFields++;
        replacedOccurrences += r.count;
      }
    }
  }

  return {
    ok: (replacedLines > 0 || replacedMetaFields > 0),
    replacedLines,
    replacedOccurrences,
    replacedMetaFields
  };
}


/**
 * 解析歷史記憶寶珠中寫死之住戶房名（對齊實機四語格式：zh 的房间/的房間、ja の部屋、en 's room、ko 의 방）
 * 不套用現任房客，僅從該顆寶珠本身的 place 萃取出當時住戶名稱陣列（已知女角名稱自動對應 heroId）
 */
function parseOrbHistoricalRoomOwners(rawPlace) {
  const src = String(rawPlace || '').trim();
  if (!src) return { isNamedRoom: false, owners: [] };

  const suffixRe = /(?:的房间|的房間|の部屋|'s\s+room|’s\s+room|의\s*방)\s*$/i;
  if (!suffixRe.test(src)) {
    return { isNamedRoom: false, owners: [] };
  }

  const body = src.replace(suffixRe, '').trim();
  if (!body) return { isNamedRoom: false, owners: [] };

  // 先保護日文「にとり」避免內含之「と」被誤拆，再依實機四語連接詞拆出多住戶
  const NITORI_TOKEN = '\uE000NITORI_PROTECT\uE001';
  const safeBody = body.split('にとり').join(NITORI_TOKEN);
  const parts = safeBody
    .split(/(?:\s+and\s+|하고\s+|と|和|與|、|,\s*)/)
    .map(s => s.split(NITORI_TOKEN).join('にとり').trim())
    .filter(Boolean);

  // 建立「所有已知女角全名／簡稱 -> heroId」快速反查表
  const nameToHeroId = new Map();
  Object.entries(ORB_KNOWN_HERO_NAMES).forEach(([hId, spec]) => {
    (spec.full || []).forEach(n => nameToHeroId.set(n, hId));
    (spec.short || []).forEach(n => nameToHeroId.set(n, hId));
  });

  const owners = parts.map(raw => ({
    raw,
    heroId: nameToHeroId.get(raw) || ''
  }));
  return { isNamedRoom: owners.length > 0, owners };
}
