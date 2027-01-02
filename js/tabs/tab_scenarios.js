// === 主分頁「🧪 實驗與情境」（tab_scenarios.js）：🎬 情境設定與共用嵌入式情境面板 ===

const SCENARIO_STANDALONE_IDS = [
  'lover',
  'ntr_fall',
  'harem',
  'starter_boost',
  'caught_drama',
  'peace_reset'
];
const SCENARIO_EMBEDDED_IDS = new Set(['housing', 'depart_man', 'pregnancy', 'daily_event', 'pure_reset']);

let activeMacroId = 'lover';
let lastAppliedBannerMsg = '';
let lastAppliedMacroId = '';
let lastAppliedSaveRef = null;
const macroFormState = {};

// 換檔與全部復原時清空表單快取與成功橫幅（避免殘留舊檔受孕日或已不存在角色）
if (typeof registerSessionResetHook === 'function') {
  registerSessionResetHook(() => {
    Object.keys(macroFormState).forEach(k => { delete macroFormState[k]; });
    lastAppliedBannerMsg = '';
    lastAppliedMacroId = '';
    lastAppliedSaveRef = null;
  });
}

function _hasNineTabRouting() {
  return Boolean(
    typeof MAIN_SECTION_ORDER !== 'undefined' &&
    Array.isArray(MAIN_SECTION_ORDER) &&
    MAIN_SECTION_ORDER.includes('intimacy') &&
    MAIN_SECTION_ORDER.includes('map') &&
    MAIN_SECTION_ORDER.includes('system')
  );
}

function getScenarioDefinitions() {
  const departLblLoc = L('scenario.item.depart_man');
  const departDescLoc = L('scenario.desc.depart_man');
  const dailyEvLblLoc = L('scenario.item.daily_event');
  const dailyEvDescLoc = L('scenario.desc.daily_event');
  return [
    { id: 'lover',         label: L('scenario.item.lover'),         desc: L('scenario.desc.lover') },
    { id: 'housing',       label: L('scenario.item.housing'),       desc: L('scenario.desc.housing') },
    { id: 'pregnancy',     label: L('scenario.item.pregnancy'),     desc: L('scenario.desc.pregnancy') },
    { id: 'ntr_fall',      label: L('scenario.item.ntr_fall'),      desc: L('scenario.desc.ntr_fall') },
    { id: 'harem',         label: L('scenario.item.harem'),         desc: L('scenario.desc.harem') },
    { id: 'caught_drama',  label: L('scenario.item.caught_drama'),  desc: L('scenario.desc.caught_drama') },
    { id: 'starter_boost', label: L('scenario.item.starter_boost'), desc: L('scenario.desc.starter_boost') },
    { id: 'pure_reset',    label: L('scenario.item.pure_reset'),    desc: L('scenario.desc.pure_reset') },
    { id: 'peace_reset',   label: L('scenario.item.peace_reset'),   desc: L('scenario.desc.peace_reset') },
    {
      id: 'depart_man',
      label: (departLblLoc && departLblLoc !== 'scenario.item.depart_man') ? departLblLoc : '🚪 請離房客',
      desc: (departDescLoc && departDescLoc !== 'scenario.desc.depart_man')
        ? departDescLoc
        : '將指定在場房客請出幻想鄉（設為 gone: true、清空房間與目標、移除他男敵對、原戀人轉為 ex / faded 並寫入 reclaim），套用前可檢視影響清單並支援單步復原。'
    },
    {
      id: 'daily_event',
      label: (dailyEvLblLoc && dailyEvLblLoc !== 'scenario.item.daily_event') ? dailyEvLblLoc : '🎉 特殊日期事件',
      desc: (dailyEvDescLoc && dailyEvDescLoc !== 'scenario.desc.daily_event')
        ? dailyEvDescLoc
        : '建立或排程特殊日期事件（商店大減價 / 宴會 / 燥熱之日），自動檢查當日鎖定、單槽覆蓋與目標日約會衝突，並支援單步復原。'
    }
  ];
}

// 提供外部模組（如 modal_man_manage.js「↗ 前往請離」、modal_events.js「↗ 前往事件」）跳轉並預填指定情境參數
function openScenarioWithPreset(scenarioId, partialParams = null) {
  const validList = (typeof MACRO_CATALOG !== 'undefined' && Array.isArray(MACRO_CATALOG))
    ? MACRO_CATALOG
    : ['lover', 'housing', 'pregnancy', 'ntr_fall', 'harem', 'starter_boost', 'caught_drama', 'pure_reset', 'peace_reset', 'depart_man', 'daily_event'];
  if (!scenarioId || !validList.includes(scenarioId)) return false;

  lastAppliedBannerMsg = '';
  lastAppliedMacroId = '';
  lastAppliedSaveRef = null;

  const p = getMacroParams(scenarioId);
  if (partialParams && typeof partialParams === 'object') {
    Object.assign(p, partialParams);
  }

  const useNewRoutes = _hasNineTabRouting();
  if (useNewRoutes) {
    if (scenarioId === 'housing' || scenarioId === 'depart_man') {
      window._pendingHousingSection = scenarioId;
      if (typeof switchSection === 'function') {
        switchSection('map', 'housing_mgr');
        return true;
      }
    } else if (scenarioId === 'pregnancy') {
      window._pendingPregnancySection = 'pregnancy';
      if (typeof switchSection === 'function') {
        switchSection('intimacy', 'pregnancy_mgr');
        return true;
      }
    } else if (scenarioId === 'daily_event') {
      if (typeof switchSection === 'function') {
        switchSection('system', 'sys_events');
        return true;
      }
    } else if (scenarioId === 'pure_reset') {
      window._pendingIntimacySubView = 'cleanup';
      if (typeof switchSection === 'function') {
        switchSection('intimacy', 'sex_detail');
        return true;
      }
    }
  }

  activeMacroId = scenarioId;
  if (typeof switchSection === 'function') {
    switchSection('lab', useNewRoutes ? 'lab_scenarios' : 'lab_macros');
  } else if (typeof renderEditor === 'function') {
    renderEditor();
  }
  return true;
}

// 保留相容別名，確保既有呼叫端零斷裂
function openMacroWithPreset(macroId, partialParams = null) {
  return openScenarioWithPreset(macroId, partialParams);
}

function buildDefaultMacroParams(macroId) {
  const hKeys = getMacroHeroKeys();
  const activeMen = getActiveManKeys();
  const defH = hKeys[0] || 'reimu';
  const defH2 = hKeys.find(k => k !== defH) || hKeys[1] || 'marisa';
  const defMan = activeMen[0] || '';
  const defManOrPc = activeMen[0] || 'pc';
  const curDay = Number(saveData?.day) || 1;

  if (macroId === 'lover') {
    const isStartPt = (typeof isScenarioStartPoint === 'function') && isScenarioStartPoint();
    return {
      hKey: defH,
      actor: 'pc',
      affection: MACRO_DEFAULTS.lover.affection,
      mood: MACRO_DEFAULTS.lover.mood,
      keepMood: MACRO_DEFAULTS.lover.keepMood,
      isPublic: MACRO_DEFAULTS.lover.isPublic,
      clearNegative: MACRO_DEFAULTS.lover.clearNegative,
      syncStartRelations: isStartPt,
      _lastStartPoint: isStartPt,
      syncHousing: MACRO_DEFAULTS.lover.syncHousing,
      pcRoom: MACRO_DEFAULTS.lover.pcRoom,
      addFirstKiss: MACRO_DEFAULTS.lover.addFirstKiss,
      addFirstSex: MACRO_DEFAULTS.lover.addFirstSex,
      firstSexIntensity: MACRO_DEFAULTS.lover.firstSexIntensity
    };
  }
  if (macroId === 'housing') {
    return {
      hKey: defH,
      partnerHeroine: defH2,
      partnerMan: defMan,
      ...MACRO_DEFAULTS.housing
    };
  }
  if (macroId === 'pregnancy') {
    const d = (typeof clampMacroPregDays === 'function') ? clampMacroPregDays(MACRO_DEFAULTS.pregnancy.days) : 7;
    const firstNonPreg = hKeys.find(hk => {
      const pObj = saveData?.heroines?.[hk]?.self?.pregnancy;
      return !(pObj && ((Number(pObj.days) || 0) > 0 || pObj.by));
    });
    return {
      hKey: firstNonPreg || defH,
      byActor: 'pc',
      believesActor: 'unknown',
      days: d,
      conceivedDay: curDay - d,
      _lastCurDay: curDay,
      notifyState: MACRO_DEFAULTS.pregnancy.notifyState,
      alsoLover: MACRO_DEFAULTS.pregnancy.alsoLover,
      conceiveMode: MACRO_DEFAULTS.pregnancy.conceiveMode,
      unawareMethod: MACRO_DEFAULTS.pregnancy.unawareMethod,
      allowOverwrite: false
    };
  }
  if (macroId === 'ntr_fall') {
    const d = MACRO_DEFAULTS.ntr_fall.fallen;
    return {
      hKey: defH,
      intruder: defManOrPc,
      stage: 'fallen',
      affection: d.affection,
      dev: d.dev,
      surpass: d.surpass,
      lodgeWith: d.lodgeWith,
      boostCounts: d.boostCounts
    };
  }
  if (macroId === 'harem') {
    const isStartPt = (typeof isScenarioStartPoint === 'function') && isScenarioStartPoint();
    return {
      actor: 'pc',
      heroines: hKeys.slice(0, 2),
      ...MACRO_DEFAULTS.harem,
      syncStartRelations: isStartPt,
      _lastStartPoint: isStartPt
    };
  }
  if (macroId === 'starter_boost') {
    return { ...MACRO_DEFAULTS.starter_boost };
  }
  if (macroId === 'caught_drama') {
    const defVictim = 'pc';
    const defIntruder = activeMen[0] || 'pc';
    return {
      hKey: defH,
      victim: defVictim,
      intruder: defIntruder,
      ...MACRO_DEFAULTS.caught_drama
    };
  }
  if (macroId === 'pure_reset') {
    const isStartPt = (typeof isScenarioStartPoint === 'function') && isScenarioStartPoint();
    return {
      hKey: defH,
      mode: MACRO_DEFAULTS.pure_reset.mode,
      clearExpPast: MACRO_DEFAULTS.pure_reset.clearExpPast,
      clearHypno: MACRO_DEFAULTS.pure_reset.clearHypno,
      syncStartRelations: isStartPt,
      _lastStartPoint: isStartPt
    };
  }
  if (macroId === 'peace_reset') {
    return { ...MACRO_DEFAULTS.peace_reset };
  }
  if (macroId === 'depart_man') {
    return {
      ...(MACRO_DEFAULTS.depart_man || {}),
      mKey: defMan
    };
  }
  if (macroId === 'daily_event') {
    return {
      ...(MACRO_DEFAULTS.daily_event || {}),
      targetMode: 'next',
      setBanquetGuests: false,
      banquetGuests: [],
      applyHeatDawnLust: false
    };
  }
  return {};
}

function getMacroParams(macroId) {
  const hKeys = getMacroHeroKeys();
  const activeMen = getActiveManKeys();
  const defH = hKeys[0] || 'reimu';
  const defH2 = hKeys.find(k => k !== defH) || hKeys[1] || 'marisa';
  const defMan = activeMen[0] || '';
  const defManOrPc = activeMen[0] || 'pc';
  const curDay = Number(saveData?.day) || 1;

  if (!macroFormState[macroId]) {
    const base = buildDefaultMacroParams(macroId);
    const saved = loadMacroPref(macroId);
    if (saved) {
      Object.assign(base, saved);
      if (macroId === 'pregnancy') {
        base.days = (typeof clampMacroPregDays === 'function') ? clampMacroPregDays(base.days) : Math.max(0, Math.min(13, Math.floor(Number(base.days) || 0)));
        base.conceivedDay = curDay - base.days;
        base._lastCurDay = curDay;
      }
    }
    macroFormState[macroId] = base;
  }

  // 防呆校正：切換存檔後確保所選角色存在
  const p = macroFormState[macroId];
  const validActors = new Set(['pc', ...activeMen]);
  if (p.hKey && !saveData?.heroines?.[p.hKey]) p.hKey = defH;
  if (macroId === 'housing') {
    if (!p.partnerHeroine || !saveData?.heroines?.[p.partnerHeroine] || p.partnerHeroine === p.hKey) {
      p.partnerHeroine = hKeys.find(k => k !== p.hKey) || defH2;
    }
    if (!p.partnerMan || !activeMen.includes(p.partnerMan)) {
      p.partnerMan = defMan;
    }
  }
  if (p.actor && !validActors.has(p.actor)) p.actor = 'pc';
  if (p.byActor && !validActors.has(p.byActor)) p.byActor = defManOrPc;
  if (p.believesActor && p.believesActor !== 'unknown' && !validActors.has(p.believesActor)) p.believesActor = 'unknown';
  if (p.intruder && !validActors.has(p.intruder)) p.intruder = defManOrPc;
  if (p.victim && !validActors.has(p.victim)) p.victim = 'pc';
  if (Array.isArray(p.heroines)) {
    p.heroines = p.heroines.filter(k => saveData?.heroines?.[k]);
  }
  const isStartPt = (typeof isScenarioStartPoint === 'function') && isScenarioStartPoint();
  if (macroId === 'lover') {
    if (p.firstSexIntensity !== 'passionate') p.firstSexIntensity = 'gentle';
    if (p.keepMood === undefined) p.keepMood = Boolean(MACRO_DEFAULTS.lover.keepMood);
    if (!isStartPt) {
      p.syncStartRelations = false;
    } else if (p._lastStartPoint !== true || p.syncStartRelations === undefined) {
      p.syncStartRelations = true;
    }
    p._lastStartPoint = isStartPt;
  }
  if (macroId === 'harem') {
    if (p.keepMood === undefined) p.keepMood = Boolean(MACRO_DEFAULTS.harem.keepMood);
    if (p.syncIntimacy === undefined) p.syncIntimacy = Boolean(MACRO_DEFAULTS.harem.syncIntimacy);
    if (p.intimacyVal === undefined || !Number.isFinite(Number(p.intimacyVal))) {
      p.intimacyVal = MACRO_DEFAULTS.harem.intimacyVal;
    }
    if (!isStartPt) {
      p.syncStartRelations = false;
    } else if (p._lastStartPoint !== true || p.syncStartRelations === undefined) {
      p.syncStartRelations = true;
    }
    p._lastStartPoint = isStartPt;
  }
  if (macroId === 'pure_reset') {
    if (!isStartPt) {
      p.syncStartRelations = false;
    } else if (p._lastStartPoint !== true || p.syncStartRelations === undefined) {
      p.syncStartRelations = true;
    }
    p._lastStartPoint = isStartPt;
  }
  if (macroId === 'pregnancy') {
    const hObj = saveData?.heroines?.[p.hKey];
    const bounds = (typeof getMacroHeroinePregBounds === 'function')
      ? getMacroHeroinePregBounds(hObj)
      : { birthDays: 14, awareDay: 7, maxDays: 13 };
    const maxDays = bounds.maxDays;
    const minCDay = curDay - maxDays;
    p.days = (typeof clampMacroPregDays === 'function')
      ? clampMacroPregDays(p.days, maxDays)
      : (Number.isFinite(Number(p.days)) ? Math.max(0, Math.min(maxDays, Math.floor(Number(p.days)))) : 0);
    if (p.conceiveMode !== 'ovul') p.conceiveMode = 'danger';
    if (p.unawareMethod !== 'drunk') p.unawareMethod = 'sleep';
    if (p.notifyState !== 'told') p.notifyState = 'reveal';
    const cDayNum = Number(p.conceivedDay);
    if (p._lastCurDay !== curDay || !Number.isFinite(cDayNum)) {
      p.conceivedDay = curDay - p.days;
    } else {
      p.conceivedDay = Math.max(minCDay, Math.min(curDay, Math.floor(cDayNum)));
      p.days = (typeof clampMacroPregDays === 'function')
        ? clampMacroPregDays(curDay - p.conceivedDay, maxDays)
        : Math.max(0, Math.min(maxDays, curDay - p.conceivedDay));
    }
    p._lastCurDay = curDay;
  }
  if (macroId === 'starter_boost') {
    if (!MACRO_STAT_RANK_PRESETS[p.statRank]) p.statRank = 'A';
    if (p.apOverride === undefined || p.apOverride === null) p.apOverride = '';
    if (p.itemQtyOverride === undefined || p.itemQtyOverride === null) p.itemQtyOverride = '';
    if (p.boostItems && !p.giveTools && !p.giveDrugs && !p.giveConsumables && !p.giveGifts) {
      p.boostItems = false;
    }
  }
  if (macroId === 'depart_man') {
    const goneMen = (typeof getGoneManKeys === 'function') ? getGoneManKeys() : [];
    const mode = (p.mode === 'away' || p.mode === 'return') ? p.mode : 'depart';
    p.mode = mode;
    if (p.clearOwnRoom === undefined) p.clearOwnRoom = true;
    if (p.returnRoomId === undefined) p.returnRoomId = 'auto';
    if (p.returnSpawnRoom !== 'own_room') p.returnSpawnRoom = 'nagaya_living';
    p.allowOverCap = Boolean(p.allowOverCap);
    p.allowHomeless = Boolean(p.allowHomeless);
    if (mode === 'return') {
      if (!p.mKey || !goneMen.includes(p.mKey)) {
        p.mKey = goneMen[0] || '';
      }
      if (!p.allowHomeless && p.returnRoomId === '') {
        p.returnRoomId = 'auto';
      }
    } else if (!p.mKey || !activeMen.includes(p.mKey)) {
      p.mKey = defMan;
    }
  }
  if (macroId === 'daily_event') {
    const hasTodayEvent = Boolean(String(saveData?.flags?.today_event?.id || '').trim());
    if (p.targetMode !== 'today' && p.targetMode !== 'next') p.targetMode = 'next';
    if (hasTodayEvent && p.targetMode === 'today') p.targetMode = 'next';
    const evList = (typeof DAILY_EVENT_IDS !== 'undefined' && Array.isArray(DAILY_EVENT_IDS))
      ? DAILY_EVENT_IDS
      : ['sale', 'banquet', 'heat'];
    if (!p.eventId || !evList.includes(p.eventId)) p.eventId = 'banquet';
    p.targetDayOffset = Math.max(1, Math.min(30, Math.floor(Number(p.targetDayOffset) || 1)));
    p.setBanquetGuests = Boolean(p.setBanquetGuests);
    p.applyHeatDawnLust = Boolean(p.applyHeatDawnLust);
    p.clearConflictDates = Boolean(p.clearConflictDates);
    if (!Array.isArray(p.banquetGuests)) p.banquetGuests = [];
    else p.banquetGuests = p.banquetGuests.filter(k => saveData?.heroines?.[k]);
    const allowedDailyKeys = new Set(['targetMode', 'eventId', 'targetDayOffset', 'setBanquetGuests', 'banquetGuests', 'applyHeatDawnLust', 'clearConflictDates']);
    Object.keys(p).forEach(k => { if (!allowedDailyKeys.has(k)) delete p[k]; });
  }

  return p;
}

function getMacroRoomOccupantsStr(roomId, excludeHeroKey = null) {
  const names = [];
  getMacroHeroKeys().forEach(k => {
    if (k !== excludeHeroKey && saveData?.own_rooms?.[k] === roomId) {
      names.push(getHeroineName(k, true));
    }
  });
  getActiveManKeys().forEach(mKey => {
    const m = saveData?.men?.[mKey];
    if (m?.own_room === roomId) names.push(`🧑${m.name || mKey}`);
  });
  const sep = (window.CURRENT_LANG_CODE === 'en') ? ', ' : '、';
  return names.length > 0 ? ` [${names.join(sep)}]` : '';
}

function _syncScenarioBannerStaleState() {
  const curInitRef = (typeof initialSaveData !== 'undefined') ? initialSaveData : null;
  if (!hasMacroUndo() || (lastAppliedSaveRef && curInitRef !== lastAppliedSaveRef)) {
    lastAppliedBannerMsg = '';
    lastAppliedMacroId = '';
    lastAppliedSaveRef = null;
  }
}

function _buildScenarioUndoBtn() {
  const undoBtn = document.createElement('button');
  undoBtn.type = 'button';
  undoBtn.className = hasMacroUndo() ? 'small-btn purple-btn' : 'small-btn secondary';
  undoBtn.disabled = !hasMacroUndo();
  undoBtn.textContent = hasMacroUndo()
    ? L('scenario.btn_undo_named', { name: getLastMacroUndoLabel() })
    : L('scenario.btn_undo_empty');
  const isDirtyUndo = hasMacroUndo() && typeof isMacroPostApplyDirty === 'function' && isMacroPostApplyDirty();
  if (isDirtyUndo) {
    const dirtyTipLoc = L('scenario.undo_dirty_tip');
    undoBtn.title = (dirtyTipLoc && dirtyTipLoc !== 'scenario.undo_dirty_tip')
      ? dirtyTipLoc
      : '⚠️ 套用此情境設定後您已在其他分頁修改過存檔，復原將會一併覆蓋後續手動編輯';
  }
  undoBtn.onclick = async () => {
    if (!hasMacroUndo()) return;
    const undoName = getLastMacroUndoLabel();
    const dirtyNow = typeof isMacroPostApplyDirty === 'function' && isMacroPostApplyDirty();
    let confirmMsg = L('scenario.confirm_undo', { name: undoName });
    if (dirtyNow) {
      const dirtyLoc = L('scenario.confirm_undo_dirty', { name: undoName });
      confirmMsg = (dirtyLoc && dirtyLoc !== 'scenario.confirm_undo_dirty')
        ? dirtyLoc
        : `⚠️ 偵測到您在套用「${undoName}」後，已在其他分頁進行過手動編輯。\n\n復原將會把整個存檔退回套用該情境前的狀態，並覆蓋之後的所有手動修改，確定要繼續復原嗎？`;
    }
    if (await showConfirmDialog(confirmMsg, { danger: dirtyNow })) {
      lastAppliedBannerMsg = '';
      lastAppliedMacroId = '';
      lastAppliedSaveRef = null;
      undoLastMacro();
    }
  };
  return undoBtn;
}

function _buildScenarioAppliedBanner() {
  const okBar = document.createElement('div');
  okBar.className = 'macro-ok-banner';
  const okSpan = document.createElement('span');
  okSpan.textContent = lastAppliedBannerMsg;
  okBar.appendChild(okSpan);
  const goOvBtn = document.createElement('button');
  goOvBtn.type = 'button';
  goOvBtn.className = 'small-btn green-btn';
  goOvBtn.textContent = L('scenario.btn_go_overview');
  goOvBtn.onclick = () => switchSection('overview', 'rel_matrix');
  okBar.appendChild(goOvBtn);
  return okBar;
}

// --- 共用表單控制項工具箱（供 11 組獨立情境表單渲染函式複用） ---
function _createScenarioFormKit(formCard, onParamMutated) {
  const allH = getMacroHeroKeys();
  const activeMen = getActiveManKeys();

  const addField = (label, ctrlEl, tip = '', isBlock = false) => {
    const row = document.createElement('div');
    row.className = isBlock ? 'field block-field' : 'field';
    const lbl = document.createElement('label');
    lbl.textContent = label;
    if (tip) lbl.title = tip;
    row.appendChild(lbl);
    row.appendChild(ctrlEl);
    formCard.appendChild(row);
  };

  const makeHeroSelect = (val, onChange, { excludeKey = null, showRoomTag = false, showPregTag = false } = {}) => {
    const sel = document.createElement('select');
    sel.className = 'macro-select';
    allH.forEach(k => {
      if (excludeKey && k === excludeKey) return;
      const o = document.createElement('option');
      o.value = k;
      let label = `🎀 ${getHeroineName(k, true)}`;
      if (showRoomTag) {
        const rId = saveData.own_rooms?.[k];
        if (rId) label += ` (${fmtMacroRoom(rId)})`;
      }
      if (showPregTag) {
        const pObj = saveData.heroines?.[k]?.self?.pregnancy;
        if (pObj && ((Number(pObj.days) || 0) > 0 || pObj.by)) {
          const pTagLoc = L('scenario.preg.tag_already', { d: Number(pObj.days) || 0 });
          const pTag = (pTagLoc && pTagLoc !== 'scenario.preg.tag_already') ? pTagLoc : `已懷孕 D${Number(pObj.days) || 0}`;
          label += ` (${pTag})`;
        }
      }
      o.textContent = label;
      if (k === val) o.selected = true;
      sel.appendChild(o);
    });
    sel.onchange = (e) => { onChange(e.target.value); onParamMutated(); };
    return sel;
  };

  const makeActorSelect = (val, onChange, { includeUnknown = false, includePc = true, showManRoom = false } = {}) => {
    const sel = document.createElement('select');
    sel.className = 'macro-select';
    if (includeUnknown) {
      const oU = document.createElement('option');
      oU.value = 'unknown'; oU.textContent = `❓ ${L('common.unclear')}`;
      if (val === 'unknown') oU.selected = true;
      sel.appendChild(oU);
    }
    if (includePc) {
      const oP = document.createElement('option');
      oP.value = 'pc'; oP.textContent = `👤 ${saveData.pc?.name || L('common.pc_default')}`;
      if (val === 'pc') oP.selected = true;
      sel.appendChild(oP);
    }
    activeMen.forEach(mKey => {
      const m = saveData.men[mKey];
      const o = document.createElement('option');
      o.value = mKey;
      const roomSuffix = (showManRoom && m.own_room) ? ` [${fmtMacroRoom(m.own_room)}]` : '';
      o.textContent = `🧑 ${m.name || mKey} (${mKey})${roomSuffix}`;
      if (val === mKey) o.selected = true;
      sel.appendChild(o);
    });
    sel.onchange = (e) => { onChange(e.target.value); onParamMutated(); };
    return sel;
  };

  const makeRoomSelect = (val, onChange, { includePcRoom = false, includeNagaya = false, excludeHeroKey = null } = {}) => {
    const sel = document.createElement('select');
    sel.className = 'macro-select';
    const guestRooms = (typeof MANSION_GUEST_ROOM_IDS !== 'undefined' && Array.isArray(MANSION_GUEST_ROOM_IDS))
      ? [...MANSION_GUEST_ROOM_IDS]
      : ['room_1', 'room_2', 'room_3', 'room_4', 'room_5'];
    const houseIds = includePcRoom ? ['room_pc', ...guestRooms] : guestRooms;
    const addGroup = (grpLbl, ids) => {
      const og = document.createElement('optgroup');
      og.label = grpLbl;
      ids.forEach(rId => {
        const o = document.createElement('option');
        o.value = rId;
        o.textContent = (rId === 'room_pc')
          ? L('map.room.room_pc')
          : (typeof formatDynamicRoomLabel === 'function'
              ? formatDynamicRoomLabel(rId, { withBuildingPrefix: false })
              : `${L(`map.permanent_room.${rId}`)}${getMacroRoomOccupantsStr(rId, excludeHeroKey)}`);
        if (val === rId) o.selected = true;
        og.appendChild(o);
      });
      sel.appendChild(og);
    };
    addGroup(typeof getMapZoneLabel === 'function' ? getMapZoneLabel('house', true) : L('map.zone.house'), houseIds);
    if (includeNagaya) {
      const nagayaRooms = (typeof NAGAYA_ROOM_IDS !== 'undefined' && Array.isArray(NAGAYA_ROOM_IDS))
        ? [...NAGAYA_ROOM_IDS]
        : ['nagaya_room_1', 'nagaya_room_2', 'nagaya_room_3', 'nagaya_room_4', 'nagaya_room_5'];
      addGroup(
        typeof getMapZoneLabel === 'function' ? getMapZoneLabel('nagaya', true) : L('map.zone.nagaya'),
        nagayaRooms
      );
    }
    sel.onchange = (e) => { onChange(e.target.value); onParamMutated(); };
    return sel;
  };

  const makeNumInput = (val, onChange, min = null, max = null) => {
    const inp = document.createElement('input');
    inp.type = 'number';
    inp.value = val;
    if (min !== null) inp.min = min;
    if (max !== null) inp.max = max;
    inp.onchange = (e) => { onChange(Number(e.target.value)); onParamMutated(); };
    return inp;
  };

  const makeCheck = (checked, onChange) => {
    const inp = document.createElement('input');
    inp.type = 'checkbox';
    inp.checked = Boolean(checked);
    inp.onchange = (e) => { onChange(e.target.checked); onParamMutated(); };
    return inp;
  };

  const makeHeroMultiPills = (pickedArr, onUpdate) => {
    const hWrap = document.createElement('div');
    hWrap.className = 'pill-group';
    allH.forEach(k => {
      const on = pickedArr.includes(k);
      const p = document.createElement('span');
      p.className = `pill ${on ? 'selected' : ''}`;
      p.textContent = getHeroineName(k, true);
      p.onclick = () => {
        onUpdate(on ? pickedArr.filter(x => x !== k) : [...pickedArr, k]);
        onParamMutated();
      };
      hWrap.appendChild(p);
    });
    const selAllBtn = document.createElement('button');
    selAllBtn.type = 'button';
    selAllBtn.className = 'small-btn secondary';
    selAllBtn.style.padding = '2px 8px';
    selAllBtn.textContent = L('scenario.harem.btn_all');
    selAllBtn.onclick = () => { onUpdate([...allH]); onParamMutated(); };
    hWrap.appendChild(selAllBtn);
    return hWrap;
  };

  return {
    allH,
    activeMen,
    addField,
    makeHeroSelect,
    makeActorSelect,
    makeRoomSelect,
    makeNumInput,
    makeCheck,
    makeHeroMultiPills
  };
}

// --- 共用：好感／心情實機基準與拉滿快速預設按鈕列 ---
function _buildAffinityPresetPills(params, onParamMutated) {
  const wrap = document.createElement('div');
  wrap.className = 'pill-group';
  const presets = [
    {
      label: L('scenario.preset.game_start'),
      active: Number(params.affection) === 85 && Boolean(params.keepMood),
      apply: () => { params.affection = 85; params.keepMood = true; }
    },
    {
      label: L('scenario.preset.max_out'),
      active: Number(params.affection) === 100 && !params.keepMood && Number(params.mood) === 80,
      apply: () => { params.affection = 100; params.mood = 80; params.keepMood = false; }
    }
  ];
  presets.forEach(pr => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `pill ${pr.active ? 'selected' : ''}`;
    btn.textContent = pr.label;
    btn.onclick = () => { pr.apply(); onParamMutated(); };
    wrap.appendChild(btn);
  });
  return wrap;
}

// --- 11 組情境各自的表單渲染子函式 ---
function _renderScenarioFormLover(formCard, params, kit, onParamMutated) {
  const { addField, makeHeroSelect, makeActorSelect, makeRoomSelect, makeNumInput, makeCheck } = kit;
  const hObj = saveData.heroines?.[params.hKey];
  const curSide = hObj?.sides?.[params.actor] || {};
  const curMood = Number(curSide.mood ?? 50);

  addField(L('scenario.lbl.heroine'), makeHeroSelect(params.hKey, v => { params.hKey = v; }));
  addField(L('scenario.lbl.target_actor'), makeActorSelect(params.actor, v => { params.actor = v; }));
  addField(L('scenario.lbl.preset_quick'), _buildAffinityPresetPills(params, onParamMutated), L('scenario.lbl.aff_game_start_tip'), true);
  addField(L('scenario.lbl.aff'), makeNumInput(params.affection, v => { params.affection = v; }, -100, 100), L('scenario.lbl.aff_game_start_tip'));
  addField(L('scenario.lbl.keep_mood'), makeCheck(params.keepMood, v => { params.keepMood = v; }), L('scenario.lbl.keep_mood_tip'));
  if (params.keepMood) {
    const keepBadge = document.createElement('span');
    keepBadge.className = 'mini-tag';
    keepBadge.textContent = L('scenario.lbl.keep_mood_cur', { val: curMood });
    addField(L('scenario.lbl.mood'), keepBadge, L('scenario.lbl.keep_mood_tip'));
  } else {
    addField(L('scenario.lbl.mood'), makeNumInput(params.mood, v => { params.mood = v; }, 0, 100));
  }
  addField(L('scenario.lover.is_public'), makeCheck(params.isPublic, v => { params.isPublic = v; }), L('scenario.lover.is_public_tip'));
  addField(L('scenario.lover.clear_neg'), makeCheck(params.clearNegative, v => { params.clearNegative = v; }));
  if (typeof isScenarioStartPoint === 'function' && isScenarioStartPoint()) {
    addField(
      L('scenario.lbl.sync_start_rel'),
      makeCheck(params.syncStartRelations, v => { params.syncStartRelations = v; }),
      L('scenario.lbl.sync_start_rel_tip')
    );
  }
  addField(L('scenario.lover.sync_housing'), makeCheck(params.syncHousing, v => { params.syncHousing = v; }));
  if (params.syncHousing && params.actor === 'pc') {
    addField(
      L('scenario.lover.pc_room'),
      makeRoomSelect(params.pcRoom || 'room_1', v => { params.pcRoom = v; }, { includePcRoom: true, excludeHeroKey: params.hKey })
    );
  }

  const canFirstKiss = !hasHeroineFirstKiss(hObj);
  const canFirstSex = !hasHeroineFirstSex(hObj);

  if (canFirstKiss) {
    addField(
      L('scenario.lover.add_first_kiss'),
      makeCheck(params.addFirstKiss, v => { params.addFirstKiss = v; }),
      L('scenario.lover.add_first_kiss_tip')
    );
  }
  if (canFirstSex) {
    addField(
      L('scenario.lover.add_first_sex'),
      makeCheck(params.addFirstSex, v => {
        params.addFirstSex = v;
        if (v && canFirstKiss) params.addFirstKiss = true;
      }),
      L('scenario.lover.add_first_sex_tip')
    );
    if (params.addFirstSex) {
      const styleWrap = document.createElement('div');
      styleWrap.className = 'pill-group';
      [
        { id: 'gentle',     label: L('scenario.lover.sex_gentle'),     tip: L('scenario.lover.sex_gentle_tip') },
        { id: 'passionate', label: L('scenario.lover.sex_passionate'), tip: L('scenario.lover.sex_passionate_tip') }
      ].forEach(opt => {
        const pEl = document.createElement('span');
        pEl.className = `pill ${params.firstSexIntensity === opt.id ? 'selected' : ''}`;
        pEl.textContent = opt.label;
        pEl.title = opt.tip;
        pEl.onclick = () => { params.firstSexIntensity = opt.id; onParamMutated(); };
        styleWrap.appendChild(pEl);
      });
      addField(L('scenario.lover.sex_style'), styleWrap, L('scenario.lover.sex_style_tip'), true);
    }
  }
}

function _renderScenarioFormHousing(formCard, params, kit, onParamMutated) {
  const { allH, activeMen, addField, makeHeroSelect, makeActorSelect, makeRoomSelect, makeCheck } = kit;
  addField(L('scenario.lbl.heroine'), makeHeroSelect(params.hKey, v => {
    params.hKey = v;
    if (params.partnerHeroine === v) {
      params.partnerHeroine = allH.find(k => k !== v) || '';
    }
  }, { showRoomTag: true }));

  const modeWrap = document.createElement('div');
  modeWrap.className = 'pill-group';
  [
    { id: 'pc_room',    label: L('scenario.housing.mode_pc_room') },
    { id: 'mansion',    label: L('scenario.housing.mode_mansion') },
    { id: 'hero_cohab', label: L('scenario.housing.mode_hero_cohab') },
    { id: 'man_lodge',  label: L('scenario.housing.mode_man_lodge') },
    { id: 'checkout',   label: L('scenario.housing.mode_checkout') }
  ].forEach(m => {
    const p = document.createElement('span');
    p.className = `pill ${params.mode === m.id ? 'selected' : ''}`;
    p.textContent = m.label;
    p.onclick = () => { params.mode = m.id; onParamMutated(); };
    modeWrap.appendChild(p);
  });
  addField(L('scenario.housing.mode_lbl'), modeWrap, '', true);

  if (params.mode === 'pc_room') {
    addField(L('scenario.housing.sync_rel_pc'), makeCheck(params.syncRelation, v => { params.syncRelation = v; }));
    addField(L('scenario.housing.move_now'), makeCheck(params.moveNow, v => { params.moveNow = v; }));
  } else if (params.mode === 'mansion') {
    const pickedRoom = params.targetRoom || 'room_1';
    addField(
      L('scenario.housing.target_room'),
      makeRoomSelect(pickedRoom, v => { params.targetRoom = v; }, { includePcRoom: false, includeNagaya: true, excludeHeroKey: params.hKey })
    );
    const sharedMen = activeMen.filter(mk => saveData.men?.[mk]?.own_room === pickedRoom).map(mk => saveData.men[mk].name || mk);
    if (sharedMen.length > 0) {
      const sep = (window.CURRENT_LANG_CODE === 'en') ? ', ' : '、';
      const shNote = document.createElement('div');
      shNote.className = 'hint';
      shNote.style.cssText = 'border-left:3px solid #89dceb; color:#89dceb;';
      const shLoc = L('scenario.housing.shared_man_note', { room: fmtMacroRoom(pickedRoom), men: sharedMen.join(sep) });
      shNote.textContent = (shLoc && shLoc !== 'scenario.housing.shared_man_note')
        ? shLoc
        : `💡 ${fmtMacroRoom(pickedRoom)} 目前已有房客【${sharedMen.join(sep)}】入住，選擇此房將與其自然同房（共享 own_rooms）。`;
      formCard.appendChild(shNote);
    }
    addField(L('scenario.housing.move_now'), makeCheck(params.moveNow, v => { params.moveNow = v; }));
  } else if (params.mode === 'hero_cohab') {
    addField(
      L('scenario.housing.partner_hero'),
      makeHeroSelect(params.partnerHeroine, v => { params.partnerHeroine = v; }, { excludeKey: params.hKey, showRoomTag: true })
    );
    const partnerOwn = saveData.own_rooms?.[params.partnerHeroine] || '';
    if (partnerOwn === 'room_pc') {
      const pcWarnBox = document.createElement('div');
      pcWarnBox.className = 'hint';
      pcWarnBox.style.cssText = 'border-left:3px solid #f9e2af; color:#f9e2af; background:rgba(249,226,175,0.08);';
      const partnerName = getHeroineName(params.partnerHeroine, true);
      const heroName = getHeroineName(params.hKey, true);
      const warnLoc = L('scenario.housing.cohab_pc_room_warn', { h1: heroName, h2: partnerName });
      pcWarnBox.textContent = (warnLoc && warnLoc !== 'scenario.housing.cohab_pc_room_warn')
        ? warnLoc
        : `⚠️ 提醒：${partnerName} 目前住在「自己房間 (room_pc)」，套用後 ${heroName} 將一併搬入主角房間（三人同居於主角房）。若希望改住其他客房，請先調整 ${partnerName} 的住處。`;
      formCard.appendChild(pcWarnBox);
    } else if (partnerOwn) {
      const infoBox = document.createElement('div');
      infoBox.className = 'hint';
      infoBox.textContent = L('scenario.housing.partner_room_note', { room: fmtMacroRoom(partnerOwn) });
      formCard.appendChild(infoBox);
    } else {
      addField(
        L('scenario.housing.shared_room'),
        makeRoomSelect(params.targetRoom || 'room_1', v => { params.targetRoom = v; }, { includePcRoom: false, includeNagaya: false, excludeHeroKey: params.hKey })
      );
    }
    addField(L('scenario.housing.boost_int'), makeCheck(params.boostIntimacy, v => { params.boostIntimacy = v; }));
    addField(L('scenario.housing.move_now'), makeCheck(params.moveNow, v => { params.moveNow = v; }));
  } else if (params.mode === 'man_lodge') {
    if (activeMen.length === 0) {
      const noMenHint = document.createElement('div');
      noMenHint.className = 'hint';
      noMenHint.style.cssText = 'border-left:3px solid #f38ba8; color:#f38ba8;';
      noMenHint.textContent = L('scenario.no_men_hint');
      formCard.appendChild(noMenHint);
    } else {
      addField(
        L('scenario.housing.partner_man'),
        makeActorSelect(params.partnerMan, v => { params.partnerMan = v; }, { includePc: false, showManRoom: true })
      );
      addField(L('scenario.housing.clear_own'), makeCheck(params.clearOwnRoom, v => { params.clearOwnRoom = v; }));
      addField(L('scenario.housing.sync_rel_man'), makeCheck(params.syncRelation, v => { params.syncRelation = v; }));
      addField(L('scenario.housing.move_now'), makeCheck(params.moveNow, v => { params.moveNow = v; }));
    }
  } else if (params.mode === 'checkout') {
    if (MACRO_HERO_HOME_ROOMS[params.hKey]) {
      addField(L('scenario.housing.move_home'), makeCheck(params.moveNow, v => { params.moveNow = v; }));
    }
  }
}

function _renderScenarioFormPregnancy(formCard, params, kit, onParamMutated) {
  const { addField, makeHeroSelect, makeActorSelect, makeNumInput, makeCheck } = kit;
  const curDay = Number(saveData.day) || 1;
  const stripKey = (s) => (typeof stripMacroKeySuffix === 'function') ? stripMacroKeySuffix(s) : String(s || '');
  const getHeroBounds = (hKey) => (typeof getMacroHeroinePregBounds === 'function')
    ? getMacroHeroinePregBounds(saveData.heroines?.[hKey])
    : { birthDays: 14, awareDay: 7, maxDays: 13 };
  const { birthDays, awareDay, maxDays } = getHeroBounds(params.hKey);
  const clampDays = (v, hi = maxDays) => (typeof clampMacroPregDays === 'function')
    ? clampMacroPregDays(v, hi)
    : (Number.isFinite(Number(v)) ? Math.max(0, Math.min(hi, Math.floor(Number(v)))) : 0);

  addField(L('scenario.lbl.heroine'), makeHeroSelect(params.hKey, v => {
    params.hKey = v;
    params.allowOverwrite = false;
    const nextBounds = getHeroBounds(v);
    params.days = clampDays(params.days, nextBounds.maxDays);
    params.conceivedDay = curDay - params.days;
  }, { showPregTag: true }));

  const curTargetPreg = saveData.heroines?.[params.hKey]?.self?.pregnancy;
  const isTargetAlreadyPreg = Boolean(curTargetPreg && ((Number(curTargetPreg.days) || 0) > 0 || curTargetPreg.by));
  if (isTargetAlreadyPreg) {
    const owBox = document.createElement('div');
    owBox.className = 'preg-overwrite-warn';
    const owTxt = document.createElement('div');
    const owMsgLoc = L('scenario.preg.overwrite_warn', {
      hero: getHeroineName(params.hKey, true),
      days: Number(curTargetPreg.days) || 0,
      by: fmtMacroActor(curTargetPreg.by)
    });
    owTxt.textContent = (owMsgLoc && owMsgLoc !== 'scenario.preg.overwrite_warn')
      ? owMsgLoc
      : `⚠️ ${getHeroineName(params.hKey, true)} 目前已懷孕第 ${Number(curTargetPreg.days) || 0} 天（生父：${fmtMacroActor(curTargetPreg.by)}），若僅需微調請前往「🤱 現行懷孕與產後」。`;

    const owActRow = document.createElement('div');
    owActRow.style.cssText = 'display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-top:6px;';

    const owLbl = document.createElement('label');
    owLbl.style.cssText = 'display:inline-flex; align-items:center; gap:6px; cursor:pointer; font-weight:bold; color:#f38ba8;';
    const owChk = document.createElement('input');
    owChk.type = 'checkbox';
    owChk.checked = Boolean(params.allowOverwrite);
    owChk.onchange = (e) => {
      params.allowOverwrite = e.target.checked;
      onParamMutated();
    };
    const owChkSp = document.createElement('span');
    const owChkLoc = L('scenario.preg.allow_overwrite');
    owChkSp.textContent = (owChkLoc && owChkLoc !== 'scenario.preg.allow_overwrite') ? owChkLoc : '強制覆寫現有懷孕狀態';
    owLbl.append(owChk, owChkSp);

    const jumpActiveBtn = document.createElement('button');
    jumpActiveBtn.type = 'button';
    jumpActiveBtn.className = 'small-btn info-btn';
    const jLoc = L('scenario.preg.btn_goto_active');
    jumpActiveBtn.textContent = (jLoc && jLoc !== 'scenario.preg.btn_goto_active') ? jLoc : '🤱 前往現行懷孕與產後 ↗';
    jumpActiveBtn.onclick = () => {
      window._pendingPregnancySection = 'active_preg';
      if (typeof switchSection === 'function') switchSection('intimacy', 'pregnancy_mgr');
    };

    owActRow.append(owLbl, jumpActiveBtn);
    owBox.append(owTxt, owActRow);
    formCard.appendChild(owBox);
  }
  addField(L('char.hero.preg_by'), makeActorSelect(params.byActor, v => { params.byActor = v; }), L('common.param_prefix', { param: 'pregnancy.by' }));
  addField(L('char.hero.preg_believes'), makeActorSelect(params.believesActor, v => { params.believesActor = v; }, { includeUnknown: true }), L('common.param_prefix', { param: 'pregnancy.believes' }));

  // 懷孕天數（動態對齊該女角 0..(birthDays - 1) 天）＋ 快捷階段膠囊
  const daysWrap = document.createElement('div');
  daysWrap.className = 'macro-dev-wrap';
  daysWrap.appendChild(makeNumInput(clampDays(params.days), v => {
    const clamped = clampDays(v);
    params.days = clamped;
    params.conceivedDay = curDay - clamped;
  }, 0, maxDays));

  const daysPills = document.createElement('div');
  daysPills.className = 'macro-quick-pills';
  const qDay0Loc = L('scenario.preg.qday_0');
  const qDay6Loc = L('scenario.preg.qday_6');
  const qDay7Loc = L('scenario.preg.qday_7');
  const qDay13Loc = L('scenario.preg.qday_13');
  const quickDayOpts = [];
  const pushQOpt = (d, label) => {
    if (d < 0 || d > maxDays) return;
    if (quickDayOpts.some(x => x.d === d)) return;
    quickDayOpts.push({ d, label });
  };
  if (birthDays === 14) {
    pushQOpt(0,  (qDay0Loc && qDay0Loc !== 'scenario.preg.qday_0') ? qDay0Loc : '0天 剛受孕');
    pushQOpt(6,  (qDay6Loc && qDay6Loc !== 'scenario.preg.qday_6') ? qDay6Loc : '6天 明日察覺');
    pushQOpt(7,  (qDay7Loc && qDay7Loc !== 'scenario.preg.qday_7') ? qDay7Loc : '7天 察覺');
    pushQOpt(13, (qDay13Loc && qDay13Loc !== 'scenario.preg.qday_13') ? qDay13Loc : '13天 明日生產');
  } else {
    pushQOpt(0, (qDay0Loc && qDay0Loc !== 'scenario.preg.qday_0') ? qDay0Loc : '0天 剛受孕');
    if (awareDay > 1) {
      const preAwLoc = L('scenario.preg.qday_pre_aware_dyn', { d: awareDay - 1 });
      pushQOpt(awareDay - 1, (preAwLoc && preAwLoc !== 'scenario.preg.qday_pre_aware_dyn') ? preAwLoc : `${awareDay - 1}天 明日察覺`);
    }
    const awLoc = L('scenario.preg.qday_aware_dyn', { d: awareDay });
    pushQOpt(awareDay, (awLoc && awLoc !== 'scenario.preg.qday_aware_dyn') ? awLoc : `${awareDay}天 察覺`);
    const dueLoc = L('scenario.preg.qday_due_dyn', { d: maxDays });
    pushQOpt(maxDays, (dueLoc && dueLoc !== 'scenario.preg.qday_due_dyn') ? dueLoc : `${maxDays}天 明日生產`);
  }
  quickDayOpts.forEach(qp => {
    const pill = document.createElement('span');
    pill.className = `pill ${clampDays(params.days) === qp.d ? 'selected' : ''}`;
    pill.textContent = qp.label;
    pill.onclick = () => {
      params.days = qp.d;
      params.conceivedDay = curDay - qp.d;
      onParamMutated();
    };
    daysPills.appendChild(pill);
  });
  daysWrap.appendChild(daysPills);
  let daysStageTip;
  if (birthDays === 14) {
    const daysStageTipLoc = L('scenario.preg.days_tip_v2');
    daysStageTip = (daysStageTipLoc && daysStageTipLoc !== 'scenario.preg.days_tip_v2')
      ? daysStageTipLoc
      : '有效範圍 0–13 天（0＝受孕當日、7＝察覺與母乳、13＝次日第 14 天生產）';
  } else {
    const dynTipLoc = L('scenario.preg.days_tip_dyn', { max: maxDays, aware: awareDay, bd: birthDays });
    daysStageTip = (dynTipLoc && dynTipLoc !== 'scenario.preg.days_tip_dyn')
      ? dynTipLoc
      : `有效範圍 0–${maxDays} 天（此女角距生產 ${birthDays} 天：0＝受孕當日、${awareDay}＝察覺與母乳、${maxDays}＝次日生產）`;
  }
  addField(L('char.hero.preg_days'), daysWrap, `${daysStageTip}｜${L('common.param_prefix', { param: 'pregnancy.days' })}`, true);

  // 受孕日（與懷孕天數嚴格雙向對齊：範圍 [curDay - maxDays, curDay]）
  const minCDay = curDay - maxDays;
  const cDayTipLoc = L('scenario.preg.conceived_tip_v2', { min: minCDay, max: curDay, maxDays });
  const cDayTip = (cDayTipLoc && cDayTipLoc !== 'scenario.preg.conceived_tip_v2')
    ? cDayTipLoc
    : `與懷孕天數雙向連動（允許範圍 Day ${minCDay} ～ Day ${curDay}，對應懷孕 0–${maxDays} 天；可為 0 或負數模擬開局前受孕）。`;
  addField(
    stripKey(L('scenario.preg.conceived_day')),
    makeNumInput(params.conceivedDay, v => {
      const n = Math.floor(Number(v));
      const clampedC = Number.isFinite(n)
        ? Math.max(minCDay, Math.min(curDay, n))
        : (curDay - clampDays(params.days));
      params.conceivedDay = clampedC;
      params.days = clampDays(curDay - clampedC);
    }, minCDay, curDay),
    `${cDayTip}｜${L('common.param_prefix', { param: 'pregnancy.conceived_day' })}`
  );

  // 軟性負數／Day 0 受孕日提醒
  const curCDay = Number(params.conceivedDay);
  if (Number.isFinite(curCDay) && curCDay < 1) {
    const d1Days = clampDays(curDay - 1);
    const negWarn = document.createElement('div');
    negWarn.className = 'hint';
    negWarn.style.cssText = 'border-left:3px solid #f9e2af; color:#f9e2af; display:flex; flex-direction:column; gap:7px;';
    const negTxt = document.createElement('div');
    const negLoc = L('scenario.preg.neg_day_warn', { curDay, cDay: curCDay, d1Days });
    negTxt.textContent = (negLoc && negLoc !== 'scenario.preg.neg_day_warn')
      ? negLoc
      : `⚠️ 目前受孕日為 Day ${curCDay}（早於 Day 1，屬開局前受孕）；若欲避免負數日紀錄，可改為 Day 1（懷孕天數將同步調為 ${d1Days} 天）。`;
    const negActs = document.createElement('div');
    negActs.style.cssText = 'display:flex; gap:6px; flex-wrap:wrap;';
    const setD1Btn = document.createElement('button');
    setD1Btn.type = 'button';
    setD1Btn.className = 'small-btn secondary';
    const setD1Loc = L('scenario.preg.btn_set_day1');
    setD1Btn.textContent = (setD1Loc && setD1Loc !== 'scenario.preg.btn_set_day1') ? setD1Loc : '↺ 設為 Day 1';
    setD1Btn.onclick = () => {
      const clampedD1 = Math.max(minCDay, Math.min(curDay, 1));
      params.conceivedDay = clampedD1;
      params.days = clampDays(curDay - clampedD1);
      onParamMutated();
    };
    negActs.appendChild(setD1Btn);
    negWarn.append(negTxt, negActs);
    formCard.appendChild(negWarn);
  }

  // 受孕情境
  const cModeWrap = document.createElement('div');
  cModeWrap.className = 'pill-group';
  [
    { id: 'danger', label: stripKey(L('scenario.preg.mode_danger')), tip: L('common.param_prefix', { param: 'danger_log.believed = danger' }) },
    { id: 'ovul',   label: stripKey(L('scenario.preg.mode_ovul')),   tip: `${L('scenario.preg.conceive_mode_tip')}｜${L('common.param_prefix', { param: 'ovul / believed = normal' })}` }
  ].forEach(opt => {
    const pEl = document.createElement('span');
    pEl.className = `pill ${params.conceiveMode === opt.id ? 'selected' : ''}`;
    pEl.textContent = opt.label;
    pEl.title = opt.tip;
    pEl.onclick = () => { params.conceiveMode = opt.id; onParamMutated(); };
    cModeWrap.appendChild(pEl);
  });
  addField(L('scenario.preg.conceive_mode'), cModeWrap, `${L('scenario.preg.conceive_mode_tip')}｜${L('common.param_prefix', { param: 'ovul / danger_log.believed' })}`, true);

  // 受孕日非危險日週期提醒
  const selHero = saveData.heroines?.[params.hKey];
  const dangerCheck = (params.conceiveMode === 'danger' && selHero && typeof evalMacroHeroineDangerOnDay === 'function')
    ? evalMacroHeroineDangerOnDay(selHero, params.conceivedDay, curDay, maxDays)
    : null;
  if (dangerCheck && !dangerCheck.isDanger) {
    const hName = getHeroineName(params.hKey, true);
    const isUnknownBel = !params.believesActor || params.believesActor === 'unknown';
    const candActorName = !isUnknownBel
      ? (typeof fmtMacroActor === 'function' ? fmtMacroActor(params.believesActor) : params.believesActor)
      : '';

    const cycWarn = document.createElement('div');
    cycWarn.className = 'hint';
    cycWarn.style.cssText = 'border-left:3px solid #fab387; background:rgba(250,179,135,0.08); color:#fab387; display:flex; flex-direction:column; gap:7px;';

    const cycTxt = document.createElement('div');
    if (!isUnknownBel) {
      const cwLoc = L('scenario.preg.non_danger_warn', { hero: hName, cDay: dangerCheck.day, rem: dangerCheck.rem, actor: candActorName, aware: awareDay });
      cycTxt.textContent = (cwLoc && cwLoc !== 'scenario.preg.non_danger_warn')
        ? cwLoc
        : `⚠️ Day ${dangerCheck.day} 非【${hName}】的危險日週期（該日距危險日尚餘 ${dangerCheck.rem} 天）；實機非危險日通常需搭配促排卵藥受孕。若維持此設定，劇本將強制寫入危險日記錄，並於滿 ${awareDay} 天時將【${candActorName}】強制加入懷孕候選人名單。`;
    } else {
      const cwUnkLoc = L('scenario.preg.non_danger_warn_unk', { hero: hName, cDay: dangerCheck.day, rem: dangerCheck.rem, aware: awareDay });
      cycTxt.textContent = (cwUnkLoc && cwUnkLoc !== 'scenario.preg.non_danger_warn_unk')
        ? cwUnkLoc
        : `⚠️ Day ${dangerCheck.day} 非【${hName}】的危險日週期（該日距危險日尚餘 ${dangerCheck.rem} 天）；實機非危險日通常需搭配促排卵藥受孕。若維持此設定，劇本將強制寫入危險日記錄；因目前以為的父親為不明，滿 ${awareDay} 天時懷孕候選人名單將維持空白。`;
    }
    cycWarn.appendChild(cycTxt);

    const cycActs = document.createElement('div');
    cycActs.style.cssText = 'display:flex; gap:6px; flex-wrap:wrap;';

    const useOvulBtn = document.createElement('button');
    useOvulBtn.type = 'button';
    useOvulBtn.className = 'small-btn secondary';
    const uoLoc = L('scenario.preg.btn_switch_ovul');
    useOvulBtn.textContent = (uoLoc && uoLoc !== 'scenario.preg.btn_switch_ovul') ? uoLoc : '💊 改用排卵藥';
    useOvulBtn.title = L('scenario.preg.conceive_mode_tip');
    useOvulBtn.onclick = () => {
      params.conceiveMode = 'ovul';
      onParamMutated();
    };
    cycActs.appendChild(useOvulBtn);

    if (dangerCheck.nearestDay !== null && dangerCheck.nearestDay >= minCDay && dangerCheck.nearestDay <= curDay) {
      const alignBtn = document.createElement('button');
      alignBtn.type = 'button';
      alignBtn.className = 'small-btn secondary';
      const alLoc = L('scenario.preg.btn_align_danger', { day: dangerCheck.nearestDay });
      alignBtn.textContent = (alLoc && alLoc !== 'scenario.preg.btn_align_danger')
        ? alLoc
        : `📅 對齊危險日 (Day ${dangerCheck.nearestDay})`;
      alignBtn.title = `Day ${dangerCheck.nearestDay}（${L('char.hero.preg_days')}：${dangerCheck.nearestDays}）`;
      alignBtn.onclick = () => {
        const safeDay = Math.max(minCDay, Math.min(curDay, dangerCheck.nearestDay));
        params.conceivedDay = safeDay;
        params.days = clampDays(curDay - safeDay);
        onParamMutated();
      };
      cycActs.appendChild(alignBtn);
    }

    cycWarn.appendChild(cycActs);
    formCard.appendChild(cycWarn);
  }

  if (params.byActor && params.byActor !== params.believesActor) {
    const unawWrap = document.createElement('div');
    unawWrap.className = 'pill-group';
    [
      { id: 'sleep', label: L('scenario.preg.unaw_sleep'), tip: L('common.param_prefix', { param: 'pregnancy.conceived_how = sleep' }) },
      { id: 'drunk', label: L('scenario.preg.unaw_drunk'), tip: L('common.param_prefix', { param: 'pregnancy.conceived_how = drunk' }) }
    ].forEach(uOpt => {
      const pEl = document.createElement('span');
      pEl.className = `pill ${params.unawareMethod === uOpt.id ? 'selected' : ''}`;
      pEl.textContent = uOpt.label;
      pEl.title = uOpt.tip;
      pEl.onclick = () => { params.unawareMethod = uOpt.id; onParamMutated(); };
      unawWrap.appendChild(pEl);
    });
    addField(L('scenario.preg.unaware_method'), unawWrap, `${L('scenario.preg.unaware_method_tip')}｜${L('common.param_prefix', { param: 'pregnancy.conceived_how' })}`, true);
  }

  if (clampDays(params.days) >= awareDay && params.believesActor && params.believesActor !== 'unknown') {
    const notifyWrap = document.createElement('div');
    notifyWrap.className = 'pill-group';
    [
      { id: 'reveal', label: stripKey(L('scenario.preg.state_reveal')), tip: L('common.param_prefix', { param: 'pregnancy.reveal = true' }) },
      { id: 'told',   label: stripKey(L('scenario.preg.state_told')),   tip: L('common.param_prefix', { param: 'pregnancy.told = true' }) }
    ].forEach(nOpt => {
      const pEl = document.createElement('span');
      pEl.className = `pill ${params.notifyState === nOpt.id ? 'selected' : ''}`;
      pEl.textContent = nOpt.label;
      pEl.title = nOpt.tip;
      pEl.onclick = () => { params.notifyState = nOpt.id; onParamMutated(); };
      notifyWrap.appendChild(pEl);
    });
    addField(
      L('scenario.preg.notify_state', { aware: awareDay }),
      notifyWrap,
      `${L('scenario.preg.notify_state_tip', { aware: awareDay })}｜${L('common.param_prefix', { param: 'pregnancy.reveal / pregnancy.told' })}`,
      true
    );

    if (params.notifyState === 'told' && params.believesActor && params.believesActor !== 'unknown') {
      addField(L('scenario.preg.also_lover'), makeCheck(params.alsoLover, v => { params.alsoLover = v; }));
    }
  }
}

function _renderScenarioFormNtrFall(formCard, params, kit, onParamMutated) {
  const { activeMen, addField, makeHeroSelect, makeActorSelect, makeNumInput, makeCheck } = kit;
  addField(L('scenario.lbl.heroine'), makeHeroSelect(params.hKey, v => { params.hKey = v; }));
  addField(L('scenario.ntr.intruder'), makeActorSelect(params.intruder, v => { params.intruder = v; }));

  const stageWrap = document.createElement('div');
  stageWrap.className = 'pill-group';
  [
    { id: 'wavering', label: L('scenario.ntr.stage_wavering') },
    { id: 'fallen',   label: L('scenario.ntr.stage_fallen') }
  ].forEach(st => {
    const p = document.createElement('span');
    p.className = `pill ${params.stage === st.id ? 'selected' : ''}`;
    p.textContent = st.label;
    p.onclick = () => {
      params.stage = st.id;
      const d = MACRO_DEFAULTS.ntr_fall[st.id];
      params.affection = d.affection;
      params.dev = d.dev;
      params.surpass = d.surpass;
      params.lodgeWith = d.lodgeWith;
      params.boostCounts = d.boostCounts;
      onParamMutated();
    };
    stageWrap.appendChild(p);
  });
  addField(L('scenario.ntr.stage'), stageWrap, '', true);

  addField(L('scenario.lbl.aff'), makeNumInput(params.affection, v => { params.affection = v; }, 0, 100));

  const devWrap = document.createElement('div');
  devWrap.className = 'macro-dev-wrap';
  devWrap.appendChild(makeNumInput(params.dev, v => { params.dev = v; }, 0, 100));
  const qPills = document.createElement('div');
  qPills.className = 'macro-quick-pills';
  [0, 20, 60, 100].forEach(v => {
    const b = document.createElement('span');
    b.className = `pill ${Number(params.dev) === v ? 'selected' : ''}`;
    b.textContent = String(v);
    b.onclick = () => { params.dev = v; onParamMutated(); };
    qPills.appendChild(b);
  });
  devWrap.appendChild(qPills);
  addField(L('rel.dev'), devWrap, L('scenario.ntr.dev_tip'), true);

  addField(L('side.field.surpass_count'), makeNumInput(params.surpass, v => { params.surpass = v; }, 0, 10));

  if (params.stage === 'fallen') {
    if (params.intruder !== 'pc') {
      addField(L('scenario.ntr.lodge_with'), makeCheck(params.lodgeWith, v => { params.lodgeWith = v; }));
    }
    addField(L('scenario.ntr.boost_counts'), makeCheck(params.boostCounts, v => { params.boostCounts = v; }), L('scenario.ntr.boost_counts_tip'));
  }
  if (activeMen.length === 0) {
    const noMenHint = document.createElement('div');
    noMenHint.className = 'hint';
    noMenHint.textContent = L('scenario.no_men_hint');
    formCard.appendChild(noMenHint);
  }
}

function _renderScenarioFormHarem(formCard, params, kit, onParamMutated) {
  const { addField, makeActorSelect, makeHeroMultiPills, makeNumInput, makeCheck } = kit;
  addField(L('scenario.harem.center'), makeActorSelect(params.actor, v => { params.actor = v; }));
  addField(L('scenario.harem.pick_heroines'), makeHeroMultiPills(params.heroines, next => { params.heroines = next; }), L('scenario.harem.pick_tip'), true);
  addField(L('scenario.lbl.preset_quick'), _buildAffinityPresetPills(params, onParamMutated), L('scenario.lbl.aff_game_start_tip'), true);
  addField(L('scenario.lbl.aff'), makeNumInput(params.affection, v => { params.affection = v; }, 0, 100), L('scenario.lbl.aff_game_start_tip'));
  addField(L('scenario.lbl.keep_mood'), makeCheck(params.keepMood, v => { params.keepMood = v; }), L('scenario.lbl.keep_mood_tip'));
  if (!params.keepMood) {
    addField(L('scenario.lbl.mood'), makeNumInput(params.mood, v => { params.mood = v; }, 0, 100));
  }
  addField(L('scenario.lover.is_public'), makeCheck(params.isPublic, v => { params.isPublic = v; }));
  if (typeof isScenarioStartPoint === 'function' && isScenarioStartPoint()) {
    addField(
      L('scenario.lbl.sync_start_rel'),
      makeCheck(params.syncStartRelations, v => { params.syncStartRelations = v; }),
      L('scenario.lbl.sync_start_rel_tip')
    );
  }
  addField(L('scenario.harem.sync_intimacy'), makeCheck(params.syncIntimacy, v => { params.syncIntimacy = v; }), L('scenario.harem.sync_intimacy_tip'));
  if (params.syncIntimacy) {
    addField(L('scenario.harem.intimacy_val'), makeNumInput(params.intimacyVal, v => { params.intimacyVal = v; }, 0, 100));
  }
}

function _renderScenarioFormStarterBoost(formCard, params, kit, onParamMutated) {
  const { addField, makeNumInput } = kit;
  // 展開即啟用、收合即關閉的統一列產生器
  const addExpandToggleSection = ({ label, isOn, onSummary, onToggle, tip = '', hasBody = true, buildBody = null }) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'small-btn secondary';
    const arrow = hasBody ? (isOn ? ' ▾' : ' ▸') : '';
    if (isOn) {
      btn.style.cssText = 'border:1px solid #89b4fa99; color:#cdd6f4; background:#89b4fa18; font-weight:600;';
      btn.textContent = `${onSummary}${arrow}`;
    } else {
      btn.style.cssText = 'border:1px solid #45475a; color:#7f849c;';
      btn.textContent = `${L('scenario.boost.off_lbl')}${arrow}`;
    }
    if (tip) btn.title = tip;
    btn.onclick = () => { onToggle(!isOn); onParamMutated(); };
    addField(label, btn, tip);

    if (hasBody && isOn && typeof buildBody === 'function') {
      const box = document.createElement('div');
      box.className = 'inline-collapse-body';
      buildBody(box);
      formCard.appendChild(box);
    }
  };

  const addBoxRow = (box, lblTxt, ctrlEl, tip = '', isBlock = false) => {
    const r = document.createElement('div');
    r.className = isBlock ? 'field block-field' : 'field';
    const l = document.createElement('label');
    l.textContent = lblTxt;
    if (tip) l.title = tip;
    r.appendChild(l);
    r.appendChild(ctrlEl);
    box.appendChild(r);
  };

  // 1) 調整所持金
  addExpandToggleSection({
    label: L('scenario.boost.money_on'),
    isOn: Boolean(params.boostMoney),
    onSummary: `${Math.max(0, Number(params.money) || 0)}`,
    onToggle: (v) => { params.boostMoney = v; },
    buildBody: (box) => {
      addBoxRow(box, L('stat.money'), makeNumInput(params.money, v => { params.money = v; }, 0, 99999999));
    }
  });

  // 2) 調整能力、體力與行動力（遊戲 E~S 六階同步 ＋ 選填行動力覆寫）
  const curRank = MACRO_STAT_RANK_PRESETS[params.statRank] ? params.statRank : 'A';
  const curPreset = MACRO_STAT_RANK_PRESETS[curRank];
  const apOverVal = parseMacroOptionalInt(params.apOverride, 0);
  const statSummary = apOverVal !== null
    ? L('scenario.boost.rank_summary_ap', { rank: curRank, ap: apOverVal })
    : L('scenario.boost.rank_summary', { rank: curRank });

  addExpandToggleSection({
    label: L('scenario.boost.stats_on'),
    isOn: Boolean(params.boostStats),
    onSummary: statSummary,
    tip: L('scenario.boost.stats_tip'),
    onToggle: (v) => { params.boostStats = v; },
    buildBody: (box) => {
      const rankWrap = document.createElement('div');
      rankWrap.className = 'pill-group';
      MACRO_STAT_RANK_ORDER.forEach(rk => {
        const pr = MACRO_STAT_RANK_PRESETS[rk];
        const p = document.createElement('span');
        p.className = `pill ${curRank === rk ? 'selected' : ''}`;
        p.style.minWidth = '2.4em';
        p.style.textAlign = 'center';
        p.textContent = rk;
        p.title = L('scenario.boost.rank_preview', { stat: pr.stat, stamina: pr.stamina, ap: pr.ap });
        p.onclick = () => { params.statRank = rk; onParamMutated(); };
        rankWrap.appendChild(p);
      });
      addBoxRow(box, L('scenario.boost.rank_lbl'), rankWrap, L('scenario.boost.stats_tip'), true);

      const prevHint = document.createElement('div');
      prevHint.style.cssText = 'font-size:0.78em; color:#89dceb; margin:-2px 0 8px 0;';
      prevHint.textContent = L('scenario.boost.rank_preview', {
        stat: curPreset.stat,
        stamina: curPreset.stamina,
        ap: apOverVal !== null ? apOverVal : curPreset.ap
      });
      box.appendChild(prevHint);

      const apInp = document.createElement('input');
      apInp.type = 'number';
      apInp.min = '0';
      apInp.max = '99999';
      apInp.value = params.apOverride === '' ? '' : String(params.apOverride);
      apInp.placeholder = L('scenario.boost.ap_override_ph', { ap: curPreset.ap });
      apInp.onchange = (e) => {
        const raw = String(e.target.value || '').trim();
        params.apOverride = raw === '' ? '' : String(Math.max(0, Math.floor(Number(raw) || 0)));
        onParamMutated();
      };
      addBoxRow(box, L('scenario.boost.ap_override'), apInp, L('scenario.boost.ap_override_tip'));
    }
  });

  // 3) 解鎖全部屋敷裝修（純開關）
  addExpandToggleSection({
    label: L('scenario.boost.upgrades'),
    isOn: Boolean(params.unlockUpgrades),
    onSummary: L('scenario.boost.on_lbl'),
    hasBody: false,
    onToggle: (v) => { params.unlockUpgrades = v; }
  });

  // 4) 補齊道具與禮物
  const enabledCatCount = [params.giveTools, params.giveDrugs, params.giveConsumables, params.giveGifts].filter(Boolean).length;
  const hasAdjCats = Boolean(params.giveDrugs || params.giveConsumables || params.giveGifts);
  const overQtyVal = parseMacroOptionalInt(params.itemQtyOverride, 1);
  let itemsSummary = L('scenario.boost.items_summary_cap', { n: enabledCatCount });
  if (enabledCatCount === 1 && params.giveTools) {
    itemsSummary = L('scenario.boost.items_summary_tools');
  } else if (hasAdjCats && overQtyVal !== null) {
    itemsSummary = L('scenario.boost.items_summary_qty', { n: enabledCatCount, qty: overQtyVal });
  }

  const toggleItemCat = (prop) => {
    params[prop] = !params[prop];
    if (!params.giveTools && !params.giveDrugs && !params.giveConsumables && !params.giveGifts) {
      params.boostItems = false;
    }
    onParamMutated();
  };

  addExpandToggleSection({
    label: L('scenario.boost.items_on'),
    isOn: Boolean(params.boostItems),
    onSummary: itemsSummary,
    tip: L('scenario.boost.items_tip'),
    onToggle: (v) => {
      params.boostItems = v;
      if (v && !params.giveTools && !params.giveDrugs && !params.giveConsumables && !params.giveGifts) {
        params.giveTools = true;
        params.giveDrugs = true;
        params.giveConsumables = true;
        params.giveGifts = true;
      }
    },
    buildBody: (box) => {
      const toolWrap = document.createElement('div');
      toolWrap.className = 'pill-group';
      const toolPill = document.createElement('span');
      toolPill.className = `pill ${params.giveTools ? 'selected' : ''}`;
      toolPill.textContent = L('scenario.boost.tools_pill');
      toolPill.title = L('scenario.boost.tools_pill_tip');
      toolPill.onclick = () => toggleItemCat('giveTools');
      toolWrap.appendChild(toolPill);
      addBoxRow(box, L('scenario.boost.tools_lbl'), toolWrap, L('scenario.boost.tools_pill_tip'), true);

      const adjWrap = document.createElement('div');
      adjWrap.className = 'pill-group';
      [
        { prop: 'giveDrugs',       label: L('scenario.boost.cat_drugs'),       tip: L('scenario.boost.cat_drugs_tip') },
        { prop: 'giveConsumables', label: L('scenario.boost.cat_consumables'), tip: L('scenario.boost.cat_consumables_tip') },
        { prop: 'giveGifts',       label: L('scenario.boost.cat_gifts'),       tip: L('scenario.boost.cat_gifts_tip') }
      ].forEach(cat => {
        const p = document.createElement('span');
        p.className = `pill ${params[cat.prop] ? 'selected' : ''}`;
        p.textContent = cat.label;
        p.title = cat.tip;
        p.onclick = () => toggleItemCat(cat.prop);
        adjWrap.appendChild(p);
      });
      addBoxRow(box, L('scenario.boost.adj_cats_lbl'), adjWrap, L('scenario.boost.adj_cats_tip'), true);

      const qtyInp = document.createElement('input');
      qtyInp.type = 'number';
      qtyInp.min = '1';
      qtyInp.max = '999';
      qtyInp.value = params.itemQtyOverride === '' ? '' : String(params.itemQtyOverride);
      qtyInp.placeholder = L('scenario.boost.qty_override_ph');
      qtyInp.disabled = !hasAdjCats;
      if (!hasAdjCats) qtyInp.style.opacity = '0.45';
      qtyInp.onchange = (e) => {
        const raw = String(e.target.value || '').trim();
        params.itemQtyOverride = raw === '' ? '' : String(Math.max(1, Math.floor(Number(raw) || 1)));
        onParamMutated();
      };
      addBoxRow(box, L('scenario.boost.qty_override'), qtyInp, L('scenario.boost.qty_override_tip'));
    }
  });
}

function _renderScenarioFormCaughtDrama(formCard, params, kit, onParamMutated) {
  const { addField, makeHeroSelect, makeActorSelect, makeCheck } = kit;
  addField(L('scenario.lbl.heroine'), makeHeroSelect(params.hKey, v => { params.hKey = v; }));
  addField(L('scenario.drama.victim'), makeActorSelect(params.victim, v => { params.victim = v; }));
  addField(L('scenario.drama.intruder'), makeActorSelect(params.intruder, v => { params.intruder = v; }));

  if (params.victim === params.intruder) {
    const sameWarn = document.createElement('div');
    sameWarn.className = 'hint';
    sameWarn.style.cssText = 'border-left:3px solid #f38ba8; color:#f38ba8;';
    sameWarn.textContent = L('scenario.drama.same_actor_warn');
    formCard.appendChild(sameWarn);
  }

  const relWrap = document.createElement('div');
  relWrap.className = 'pill-group';
  [
    { id: 'quarrel',  label: L('scenario.drama.rel_quarrel') },
    { id: 'wavering', label: L('scenario.drama.rel_wavering') },
    { id: 'keep',     label: L('scenario.drama.rel_keep') }
  ].forEach(opt => {
    const p = document.createElement('span');
    p.className = `pill ${params.nextRelation === opt.id ? 'selected' : ''}`;
    p.textContent = opt.label;
    p.onclick = () => { params.nextRelation = opt.id; onParamMutated(); };
    relWrap.appendChild(p);
  });
  addField(L('scenario.drama.next_rel'), relWrap, '', true);

  addField(L('scenario.drama.add_intel'), makeCheck(params.addIntel, v => { params.addIntel = v; }));
  addField(L('scenario.drama.cheat_open'), makeCheck(params.setCheatOpen, v => { params.setCheatOpen = v; }));
  addField(L('scenario.drama.drop_mood'), makeCheck(params.dropMood, v => { params.dropMood = v; }));
  if (params.victim !== 'pc' && params.intruder !== 'pc') {
    addField(L('scenario.drama.max_hos'), makeCheck(params.maxHostility, v => { params.maxHostility = v; }));
  }
}

function _renderScenarioFormPureReset(formCard, params, kit, onParamMutated) {
  const { addField, makeHeroSelect, makeCheck } = kit;
  addField(L('scenario.lbl.heroine'), makeHeroSelect(params.hKey, v => { params.hKey = v; }));
  const mWrap = document.createElement('div');
  mWrap.className = 'pill-group';
  [
    { id: 'history_only', label: L('scenario.pure.mode_history') },
    { id: 'full_factory', label: L('scenario.pure.mode_factory') }
  ].forEach(m => {
    const p = document.createElement('span');
    p.className = `pill ${params.mode === m.id ? 'selected' : ''}`;
    p.textContent = m.label;
    p.onclick = () => { params.mode = m.id; onParamMutated(); };
    mWrap.appendChild(p);
  });
  addField(L('scenario.pure.mode_lbl'), mWrap, '', true);

  if (params.mode === 'full_factory') {
    const expLblLoc = L('scenario.pure.clear_exp_past');
    const expTipLoc = L('scenario.pure.clear_exp_past_tip');
    addField(
      (expLblLoc && expLblLoc !== 'scenario.pure.clear_exp_past') ? expLblLoc : '一併歸零過去經驗人數 (exp_past)',
      makeCheck(params.clearExpPast !== false, v => { params.clearExpPast = v; }),
      (expTipLoc && expTipLoc !== 'scenario.pure.clear_exp_past_tip') ? expTipLoc : '清除開局設定寫入之 self.exp_past 過去經驗人數'
    );
    const hypLblLoc = L('scenario.pure.clear_hypno');
    const hypTipLoc = L('scenario.pure.clear_hypno_tip');
    addField(
      (hypLblLoc && hypLblLoc !== 'scenario.pure.clear_hypno') ? hypLblLoc : '一併清除催眠深度、暗示與認知改寫',
      makeCheck(params.clearHypno !== false, v => { params.clearHypno = v; }),
      (hypTipLoc && hypTipLoc !== 'scenario.pure.clear_hypno_tip') ? hypTipLoc : '清除女角 pack.noncon 之催眠狀態、深度、19 項暗示、容許後宮與認知改寫'
    );
    if (typeof isScenarioStartPoint === 'function' && isScenarioStartPoint()) {
      addField(
        L('scenario.lbl.sync_start_rel'),
        makeCheck(params.syncStartRelations, v => { params.syncStartRelations = v; }),
        L('scenario.lbl.sync_start_rel_tip')
      );
    }
  }
}

function _renderScenarioFormPeaceReset(formCard, params, kit) {
  const { addField, makeCheck } = kit;
  addField(L('scenario.peace.men_hos'), makeCheck(params.menHostility, v => { params.menHostility = v; }));
  addField(L('scenario.peace.hero_neg'), makeCheck(params.heroNegative, v => { params.heroNegative = v; }));
  addField(L('scenario.peace.debts'), makeCheck(params.debts, v => { params.debts = v; }));
  addField(L('scenario.peace.residuals'), makeCheck(params.residuals, v => { params.residuals = v; }));
  const hypCtrlLoc = L('scenario.peace.hypno_ctrl');
  const hypCtrlTipLoc = L('scenario.peace.hypno_ctrl_tip');
  addField(
    (hypCtrlLoc && hypCtrlLoc !== 'scenario.peace.hypno_ctrl') ? hypCtrlLoc : '清除全體催眠狀態、暗示與把柄控管',
    makeCheck(Boolean(params.clearHypnoControls), v => { params.clearHypnoControls = v; }),
    (hypCtrlTipLoc && hypCtrlTipLoc !== 'scenario.peace.hypno_ctrl_tip') ? hypCtrlTipLoc : '選用：解除女角與房客之催眠中狀態、暗示、認知覆寫與威脅把柄（保留裝置階段與累計深度）'
  );
}

function _renderScenarioFormDepartMan(formCard, params, kit, onParamMutated) {
  const { activeMen, addField, makeActorSelect, makeCheck } = kit;
  const goneMen = (typeof getGoneManKeys === 'function') ? getGoneManKeys() : [];
  const mode = (params.mode === 'away' || params.mode === 'return') ? params.mode : 'depart';

  // 模式切換膠囊：正式請出幻想鄉 ⇄ 實驗外出出差（保留關係）⇄ 實驗請回已離開房客
  const modeWrap = document.createElement('div');
  modeWrap.className = 'pill-group';
  [
    { id: 'depart', label: L('scenario.depart.mode_depart') },
    { id: 'away',   label: L('scenario.depart.mode_away') },
    { id: 'return', label: L('scenario.depart.mode_return') }
  ].forEach(m => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `pill ${mode === m.id ? 'selected' : ''}`;
    btn.textContent = m.label;
    btn.onclick = () => {
      params.mode = m.id;
      if (m.id === 'return') {
        if (!goneMen.includes(params.mKey)) params.mKey = goneMen[0] || '';
      } else if (!activeMen.includes(params.mKey)) {
        params.mKey = activeMen[0] || '';
      }
      onParamMutated();
    };
    modeWrap.appendChild(btn);
  });
  addField(L('scenario.depart.mode_lbl'), modeWrap, '', true);

  if (mode === 'return') {
    const expNote = document.createElement('div');
    expNote.className = 'hint';
    expNote.style.cssText = 'border-left:3px solid #f9e2af; color:#f9e2af;';
    expNote.textContent = L('scenario.depart.return_exp_note');
    formCard.appendChild(expNote);

    if (goneMen.length === 0) {
      const noGoneHint = document.createElement('div');
      noGoneHint.className = 'hint';
      noGoneHint.style.cssText = 'border-left:3px solid #7f849c; color:#a6adc8;';
      noGoneHint.textContent = L('scenario.depart.return_no_gone_men');
      formCard.appendChild(noGoneHint);
      return;
    }

    const goneSel = document.createElement('select');
    goneSel.className = 'macro-select';
    goneMen.forEach(mk => {
      const mObj = saveData.men?.[mk];
      const o = document.createElement('option');
      o.value = mk;
      const roomTag = mObj?.own_room ? ` [${fmtMacroRoom(mObj.own_room)}]` : '';
      o.textContent = `🚪 ${mObj?.name || mk} (${mk})${roomTag}`;
      if (mk === params.mKey) o.selected = true;
      goneSel.appendChild(o);
    });
    goneSel.onchange = (e) => { params.mKey = e.target.value; onParamMutated(); };
    addField(L('scenario.depart.return_target_man'), goneSel);

    const housing = (typeof getResidentHousingStatus === 'function')
      ? getResidentHousingStatus(saveData)
      : { activeMenCount: activeMen.length, maxMen: 5, expMaxMen: 10, usedRooms: new Set() };

    // 住房分配選單
    const roomSel = document.createElement('select');
    roomSel.className = 'macro-select';
    const autoOpt = document.createElement('option');
    autoOpt.value = 'auto';
    autoOpt.textContent = L('scenario.depart.return_room_auto');
    if ((params.returnRoomId || 'auto') === 'auto') autoOpt.selected = true;
    roomSel.appendChild(autoOpt);

    if (params.allowHomeless) {
      const hlOpt = document.createElement('option');
      hlOpt.value = '';
      hlOpt.textContent = L('scenario.depart.return_room_homeless');
      if (params.returnRoomId === '') hlOpt.selected = true;
      roomSel.appendChild(hlOpt);
    }

    const addRoomGrp = (lbl, ids, icon) => {
      const og = document.createElement('optgroup');
      og.label = lbl;
      ids.forEach(rid => {
        const o = document.createElement('option');
        o.value = rid;
        const occ = (typeof getRoomOccupantInfo === 'function') ? getRoomOccupantInfo(rid, params.mKey, saveData) : null;
        const rLbl = (typeof formatDynamicRoomLabel === 'function')
          ? formatDynamicRoomLabel(rid, { withBuildingPrefix: false })
          : fmtMacroRoom(rid);
        o.textContent = `${icon} ${rLbl}`;
        if (occ) o.disabled = true;
        if (params.returnRoomId === rid) o.selected = true;
        og.appendChild(o);
      });
      roomSel.appendChild(og);
    };
    const mRooms = (typeof MANSION_ROOMS_REV !== 'undefined') ? MANSION_ROOMS_REV : ['room_5', 'room_4', 'room_3', 'room_2', 'room_1'];
    const nRooms = (typeof NAGAYA_SINGLE_ROOMS !== 'undefined') ? NAGAYA_SINGLE_ROOMS : ['nagaya_room_1', 'nagaya_room_2', 'nagaya_room_3', 'nagaya_room_4', 'nagaya_room_5'];
    addRoomGrp(L('modal.man_manage.grp_house_rooms'), mRooms, '🏠');
    addRoomGrp(L('modal.man_manage.grp_nagaya_rooms'), nRooms, '🛖');
    roomSel.onchange = (e) => { params.returnRoomId = e.target.value; onParamMutated(); };
    addField(L('scenario.depart.return_room_lbl'), roomSel);

    // 出現位置選單（預設長屋起居室 nagaya_living）
    const isHomelessPicked = params.returnRoomId === '';
    const spawnWrap = document.createElement('div');
    spawnWrap.className = 'pill-group';
    [
      { id: 'nagaya_living', label: L('scenario.depart.return_spawn_nagaya_living'), disabled: false },
      { id: 'own_room',      label: L('scenario.depart.return_spawn_own_room'),      disabled: isHomelessPicked }
    ].forEach(sp => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `pill ${(!sp.disabled && (params.returnSpawnRoom || 'nagaya_living') === sp.id) ? 'selected' : ''}`;
      btn.textContent = sp.label;
      btn.disabled = sp.disabled;
      if (sp.disabled) btn.style.opacity = '0.45';
      btn.onclick = () => {
        if (sp.disabled) return;
        params.returnSpawnRoom = sp.id;
        onParamMutated();
      };
      spawnWrap.appendChild(btn);
    });
    addField(L('scenario.depart.return_spawn_lbl'), spawnWrap, '', true);

    // 實驗選項：無住房回歸 & 突破 5 人上限
    addField(
      L('scenario.depart.return_allow_homeless'),
      makeCheck(Boolean(params.allowHomeless), v => {
        params.allowHomeless = v;
        if (!v && params.returnRoomId === '') params.returnRoomId = 'auto';
      }),
      L('scenario.depart.return_allow_homeless_tip')
    );
    addField(
      L('scenario.depart.return_allow_over_cap', { max: housing.expMaxMen || 10 }),
      makeCheck(Boolean(params.allowOverCap), v => { params.allowOverCap = v; }),
      L('scenario.depart.return_allow_over_cap_tip')
    );

    const retImp = (typeof inspectManReturnImpact === 'function' && params.mKey)
      ? inspectManReturnImpact(params.mKey, {
          roomId: params.returnRoomId === '' ? '' : (params.returnRoomId || 'auto'),
          spawnRoom: params.returnSpawnRoom === 'own_room' ? 'own_room' : 'nagaya_living',
          allowOverCap: Boolean(params.allowOverCap),
          allowHomeless: Boolean(params.allowHomeless),
          root: saveData
        })
      : null;
    const manObj = saveData.men?.[params.mKey];
    if (manObj) {
      const effMax = params.allowOverCap ? (housing.expMaxMen || 10) : housing.maxMen;
      let lovers = 0;
      let exCnt = 0;
      if (retImp && retImp.ok) {
        lovers = retImp.loverCount;
        exCnt = retImp.exFadedCount;
      } else {
        getAllHeroineKeys().forEach(hk => {
          const s = saveData.heroines?.[hk]?.sides?.[params.mKey];
          if (!s) return;
          if (s.relation === 'lover' || s.relation === 'wavering' || s.relation === 'quarrel') lovers++;
          if (s.relation === 'ex' && s.ex_reason === 'faded') exCnt++;
        });
      }
      const noteEl = document.createElement('div');
      noteEl.className = 'hint';
      noteEl.style.cssText = 'border-left:3px solid #89b4fa; color:#cdd6f4;';
      noteEl.textContent = L('scenario.depart.return_status_summary', {
        name: manObj.name || params.mKey,
        room: manObj.own_room ? fmtMacroRoom(manObj.own_room) : L('common.none'),
        lovers,
        ex: exCnt,
        cur: housing.activeMenCount,
        max: effMax
      });
      formCard.appendChild(noteEl);
    }
    return;
  }

  // depart / away 模式皆操作在場房客
  if (activeMen.length === 0) {
    const noMenHint = document.createElement('div');
    noMenHint.className = 'hint';
    noMenHint.style.cssText = 'border-left:3px solid #f38ba8; color:#f38ba8;';
    const emptyDepartLoc = L('scenario.depart.no_active_men');
    noMenHint.textContent = (emptyDepartLoc && emptyDepartLoc !== 'scenario.depart.no_active_men')
      ? emptyDepartLoc
      : L('scenario.no_men_hint');
    formCard.appendChild(noMenHint);
    return;
  }

  if (mode === 'away') {
    const expNote = document.createElement('div');
    expNote.className = 'hint';
    expNote.style.cssText = 'border-left:3px solid #f9e2af; color:#f9e2af;';
    expNote.textContent = L('scenario.depart.away_exp_note');
    formCard.appendChild(expNote);
  }

  const targetManLblLoc = L('scenario.depart.target_man');
  const targetManLbl = (targetManLblLoc && targetManLblLoc !== 'scenario.depart.target_man')
    ? targetManLblLoc
    : '欲請離的在場房客';
  addField(
    targetManLbl,
    makeActorSelect(params.mKey, v => { params.mKey = v; }, { includePc: false, showManRoom: true })
  );

  if (mode === 'away') {
    addField(
      L('scenario.depart.away_clear_room'),
      makeCheck(params.clearOwnRoom !== false, v => { params.clearOwnRoom = v; }),
      L('scenario.depart.away_clear_room_tip')
    );
    if (params.clearOwnRoom === false) {
      const keepWarn = document.createElement('div');
      keepWarn.className = 'hint';
      keepWarn.style.cssText = 'border-left:3px solid #fab387; color:#fab387;';
      keepWarn.textContent = L('scenario.depart.away_keep_room_warn');
      formCard.appendChild(keepWarn);
    }
    return;
  }

  const impact = (typeof inspectManDepartureImpact === 'function' && params.mKey)
    ? inspectManDepartureImpact(params.mKey, saveData)
    : null;
  if (impact && impact.ok) {
    const noteEl = document.createElement('div');
    noteEl.className = 'hint';
    noteEl.style.cssText = 'border-left:3px solid #89b4fa; color:#cdd6f4;';
    const roomStr = impact.prevRoom ? fmtMacroRoom(impact.prevRoom) : L('common.none');
    const infoLoc = L('scenario.depart.status_summary', {
      name: impact.name,
      room: roomStr,
      lovers: impact.loverHeroines.length,
      kept: impact.keptOwnRoomHeroines.length
    });
    noteEl.textContent = (infoLoc && infoLoc !== 'scenario.depart.status_summary')
      ? infoLoc
      : `📌 ${impact.name} 目前住處：${roomStr}｜在場戀人：${impact.loverHeroines.length} 位｜自然同房保留女角：${impact.keptOwnRoomHeroines.length} 位。請離後將歸入「🚪 已離開男角」保留歷史紀錄，不會刪除過往性愛與流言資料。`;
    formCard.appendChild(noteEl);
  }
}

function _renderScenarioFormDailyEvent(formCard, params, kit, onParamMutated) {
  const { addField, makeNumInput, makeCheck, makeHeroMultiPills } = kit;
  const curDay = Number(saveData?.day) || 1;
  const evList = (typeof DAILY_EVENT_IDS !== 'undefined' && Array.isArray(DAILY_EVENT_IDS))
    ? DAILY_EVENT_IDS
    : ['sale', 'banquet', 'heat'];
  const fmtEv = (id) => (typeof getDailyEventDef === 'function')
    ? getDailyEventDef(id)
    : { id, icon: '📅', label: id, desc: '' };

  const todayEvId = String(saveData?.flags?.today_event?.id || '').trim();
  const todayEvDef = todayEvId ? fmtEv(todayEvId) : null;
  const nextEvObj = saveData?.flags?.next_event || null;
  const nextEvId = String(nextEvObj?.id || '').trim();
  const nextEvDef = nextEvId ? fmtEv(nextEvId) : null;
  const targetDayNext = curDay + Math.max(1, Math.floor(Number(params.targetDayOffset) || 1));

  // 1) 頂部現況摘要條
  const todayStr = todayEvDef ? `${todayEvDef.icon} ${todayEvDef.label}` : L('common.none');
  const nextStr = nextEvDef ? `Day ${nextEvObj.day ?? '?'} ${nextEvDef.icon} ${nextEvDef.label}` : L('common.none');
  const statusBox = document.createElement('div');
  statusBox.className = 'hint';
  statusBox.style.cssText = todayEvDef
    ? 'border-left:3px solid #f9e2af; color:#cdd6f4;'
    : 'border-left:3px solid #a6e3a1; color:#cdd6f4;';
  const statusLoc = L('scenario.event.status_summary', { today: todayStr, next: nextStr });
  statusBox.textContent = (statusLoc && statusLoc !== 'scenario.event.status_summary')
    ? statusLoc
    : `📌 目前狀態｜今日事件：${todayStr}｜已排程未來事件：${nextStr}`;
  formCard.appendChild(statusBox);

  // 2) 觸發時機膠囊（今日已有進行中事件時鎖定「今日立即生效」）
  const modeLblLoc = L('scenario.event.mode_lbl');
  const modeLbl = (modeLblLoc && modeLblLoc !== 'scenario.event.mode_lbl') ? modeLblLoc : '觸發時機';
  const modeNextLoc = L('scenario.event.mode_next', { day: targetDayNext });
  const modeTodayLoc = L('scenario.event.mode_today', { day: curDay });
  const lockedLoc = todayEvDef
    ? L('scenario.event.mode_today_locked', { name: todayEvDef.label })
    : '';
  const lockedTxt = todayEvDef
    ? ((lockedLoc && lockedLoc !== 'scenario.event.mode_today_locked')
      ? lockedLoc
      : `🔒 今日已有進行中事件（${todayEvDef.label}），不可覆蓋或移除`)
    : '';

  const modeWrap = document.createElement('div');
  modeWrap.className = 'pill-group';
  [
    {
      id: 'next',
      label: (modeNextLoc && modeNextLoc !== 'scenario.event.mode_next')
        ? modeNextLoc
        : `📅 預約未來日 (Day ${targetDayNext}，推薦)`,
      locked: false
    },
    {
      id: 'today',
      label: (modeTodayLoc && modeTodayLoc !== 'scenario.event.mode_today')
        ? modeTodayLoc
        : `☀️ 今日立即生效 (Day ${curDay})`,
      locked: Boolean(todayEvDef)
    }
  ].forEach(m => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `pill ${params.targetMode === m.id && !m.locked ? 'selected' : ''}`;
    btn.textContent = m.label;
    if (m.locked) {
      btn.disabled = true;
      btn.style.opacity = '0.45';
      btn.style.cursor = 'not-allowed';
      btn.title = lockedTxt;
    } else {
      btn.onclick = () => { params.targetMode = m.id; onParamMutated(); };
    }
    modeWrap.appendChild(btn);
  });
  addField(modeLbl, modeWrap, '', true);

  if (lockedTxt) {
    const lockHint = document.createElement('div');
    lockHint.className = 'hint';
    lockHint.style.cssText = 'border-left:3px solid #f9e2af; color:#f9e2af; margin-top:-4px;';
    lockHint.textContent = lockedTxt;
    formCard.appendChild(lockHint);
  }

  // 3) 事件類型下拉 + 即時說明
  const evSel = document.createElement('select');
  evSel.className = 'macro-select';
  evList.forEach(evId => {
    const def = fmtEv(evId);
    const o = document.createElement('option');
    o.value = evId;
    o.textContent = `${def.icon} ${def.label}`;
    o.title = L('common.param_prefix', { param: evId });
    if (evId === params.eventId) o.selected = true;
    evSel.appendChild(o);
  });
  evSel.title = L('common.param_prefix', { param: params.eventId });
  evSel.onchange = (e) => { params.eventId = e.target.value; onParamMutated(); };
  const typeLblLoc = L('scenario.event.type_lbl');
  addField(
    (typeLblLoc && typeLblLoc !== 'scenario.event.type_lbl') ? typeLblLoc : '事件類型',
    evSel,
    L('common.param_prefix', { param: 'flags.today_event.id / flags.next_event.id' })
  );

  const curEvDef = fmtEv(params.eventId);
  if (curEvDef.desc) {
    const evDescBox = document.createElement('div');
    evDescBox.className = 'hint';
    evDescBox.style.cssText = 'border-left:3px solid #89dceb; color:#cdd6f4;';
    evDescBox.textContent = `${curEvDef.icon} ${curEvDef.label}：${curEvDef.desc}`;
    formCard.appendChild(evDescBox);
  }

  // 4) 條件顯示區
  if (params.targetMode === 'next') {
    const offInp = makeNumInput(Math.max(1, Math.min(30, Math.floor(Number(params.targetDayOffset) || 1))), v => {
      params.targetDayOffset = Math.max(1, Math.min(30, Math.floor(v || 1)));
    }, 1, 30);
    const offLblLoc = L('scenario.event.day_offset_lbl');
    const offTipLoc = L('scenario.event.day_offset_tip', { curDay });
    addField(
      (offLblLoc && offLblLoc !== 'scenario.event.day_offset_lbl') ? offLblLoc : '幾天後觸發 (+天)',
      offInp,
      (offTipLoc && offTipLoc !== 'scenario.event.day_offset_tip')
        ? offTipLoc
        : `目前 Day ${curDay}，將寫入 flags.next_event.day（實檔常見為 +1 天）`
    );
  }

  if (params.eventId === 'banquet') {
    const setGLblLoc = L('scenario.event.set_guests_lbl');
    const setGTipLoc = L('scenario.event.set_guests_tip');
    addField(
      (setGLblLoc && setGLblLoc !== 'scenario.event.set_guests_lbl') ? setGLblLoc : '自訂宴會賓客名單',
      makeCheck(params.setBanquetGuests, v => { params.setBanquetGuests = v; }),
      (setGTipLoc && setGTipLoc !== 'scenario.event.set_guests_tip')
        ? setGTipLoc
        : '預設不勾選交由遊戲引擎抽籤；勾選後可手動寫入 flags.banquet_guests.ids'
    );
    if (params.setBanquetGuests) {
      const gWrap = makeHeroMultiPills(params.banquetGuests, (nextArr) => {
        params.banquetGuests = nextArr;
      });
      const gLblLoc = L('scenario.event.guests_lbl', { n: params.banquetGuests.length });
      addField(
        (gLblLoc && gLblLoc !== 'scenario.event.guests_lbl') ? gLblLoc : `宴會邀請賓客 (${params.banquetGuests.length})`,
        gWrap,
        (setGTipLoc && setGTipLoc !== 'scenario.event.set_guests_tip')
          ? setGTipLoc
          : '預設不勾選交由遊戲引擎抽籤；勾選後可手動寫入 flags.banquet_guests.ids',
        true
      );
    }
  }

  if (params.targetMode === 'today' && params.eventId === 'heat') {
    const heatLblLoc = L('scenario.event.heat_lust_lbl');
    const heatTipLoc = L('scenario.event.heat_lust_tip');
    addField(
      (heatLblLoc && heatLblLoc !== 'scenario.event.heat_lust_lbl') ? heatLblLoc : '補套用燥熱之日清晨效果（全體 lust +20）',
      makeCheck(params.applyHeatDawnLust, v => { params.applyHeatDawnLust = v; }),
      (heatTipLoc && heatTipLoc !== 'scenario.event.heat_lust_tip')
        ? heatTipLoc
        : '實檔驗證：燥熱之日於清晨轉入當日時會自動對全體女角與在場房客疊加性慾 +20（上限 100）'
    );
  }

  const clrLblLoc = L('scenario.event.clear_dates_lbl');
  const clrTipLoc = L('scenario.event.clear_dates_tip');
  addField(
    (clrLblLoc && clrLblLoc !== 'scenario.event.clear_dates_lbl') ? clrLblLoc : '自動移除目標日衝突約會',
    makeCheck(params.clearConflictDates, v => { params.clearConflictDates = v; }),
    (clrTipLoc && clrTipLoc !== 'scenario.event.clear_dates_tip')
      ? clrTipLoc
      : '勾選時自動移除目標日衝突之 date_plans（宴會限傍晚以後或受邀女角），並保留於單步復原快照'
  );
}

const SCENARIO_FORM_RENDERERS = {
  lover: _renderScenarioFormLover,
  housing: _renderScenarioFormHousing,
  pregnancy: _renderScenarioFormPregnancy,
  ntr_fall: _renderScenarioFormNtrFall,
  harem: _renderScenarioFormHarem,
  starter_boost: _renderScenarioFormStarterBoost,
  caught_drama: _renderScenarioFormCaughtDrama,
  pure_reset: _renderScenarioFormPureReset,
  peace_reset: _renderScenarioFormPeaceReset,
  depart_man: _renderScenarioFormDepartMan,
  daily_event: _renderScenarioFormDailyEvent
};

// --- 右側：即時變更差異預覽與套用按鈕 ---
function _renderScenarioPreviewPane(targetId, curDef, params) {
  const rightCol = document.createElement('div');
  const previewCard = document.createElement('div');
  previewCard.className = 'card';

  const plan = buildMacroPreviewPlan(targetId, params);
  const totalChanges = plan.diffs.length + plan.effects.length;
  const displayChanges = plan.valid ? totalChanges : 0;

  const pHead = document.createElement('h3');
  const pHeadSpan = document.createElement('span');
  pHeadSpan.textContent = L('scenario.preview.title');
  pHead.appendChild(pHeadSpan);
  const countBadge = document.createElement('span');
  countBadge.className = displayChanges > 0 ? 'mini-tag info' : 'mini-tag';
  countBadge.textContent = displayChanges > 0
    ? L('scenario.preview.count', { n: displayChanges })
    : L('scenario.preview.none');
  pHead.appendChild(countBadge);
  previewCard.appendChild(pHead);

  if (!plan.valid) {
    if (Array.isArray(plan.effects) && plan.effects.length > 0) {
      const blkList = document.createElement('ul');
      blkList.className = 'macro-effects-list';
      plan.effects.forEach(txt => {
        const li = document.createElement('li');
        li.style.color = '#f38ba8';
        li.textContent = txt;
        blkList.appendChild(li);
      });
      previewCard.appendChild(blkList);
    } else {
      const invEl = document.createElement('div');
      invEl.className = 'hint';
      invEl.style.color = '#f38ba8';
      invEl.textContent = L('scenario.preview.invalid');
      previewCard.appendChild(invEl);
    }
  } else if (totalChanges === 0) {
    const matchEl = document.createElement('div');
    matchEl.className = 'hint';
    matchEl.textContent = L('scenario.preview.already_match');
    previewCard.appendChild(matchEl);
  } else {
    if (plan.diffs.length > 0) {
      const diffGrid = document.createElement('div');
      diffGrid.className = 'bp-diff-grid';
      diffGrid.style.maxWidth = '100%';
      plan.diffs.forEach(d => {
        const item = document.createElement('div');
        item.className = 'bp-diff-item is-diff';
        const lblSpan = document.createElement('span');
        lblSpan.className = 'bp-lbl';
        lblSpan.textContent = String(d.label ?? '');
        if (d.tip) {
          lblSpan.title = String(d.tip);
          lblSpan.style.cursor = 'help';
        }
        const valWrap = document.createElement('span');
        const curSpan = document.createElement('span');
        curSpan.className = 'bp-cur';
        curSpan.textContent = String(d.cur ?? '');
        const nextSpan = document.createElement('span');
        nextSpan.className = 'bp-next';
        nextSpan.textContent = String(d.next ?? '');
        valWrap.append(curSpan, document.createTextNode(' ➔ '), nextSpan);
        item.append(lblSpan, valWrap);
        diffGrid.appendChild(item);
      });
      previewCard.appendChild(diffGrid);
    }

    if (plan.effects.length > 0) {
      const effTitle = document.createElement('div');
      effTitle.style.cssText = 'font-size:0.82em; font-weight:bold; color:#89dceb; margin:12px 0 6px 0;';
      effTitle.textContent = L('scenario.preview.effects_title');
      previewCard.appendChild(effTitle);

      const effList = document.createElement('ul');
      effList.className = 'macro-effects-list';
      plan.effects.forEach(txt => {
        const li = document.createElement('li');
        li.textContent = txt;
        effList.appendChild(li);
      });
      previewCard.appendChild(effList);
    }
  }

  const applyBar = document.createElement('div');
  applyBar.style.cssText = 'display:flex; justify-content:flex-end; gap:10px; align-items:center; margin-top:16px; padding-top:12px; border-top:1px dashed #313244;';
  const applyBtn = document.createElement('button');
  applyBtn.type = 'button';
  applyBtn.className = 'green-btn';
  applyBtn.disabled = !plan.valid || totalChanges === 0;
  applyBtn.textContent = L('scenario.btn_apply');
  applyBtn.onclick = async () => {
    if (!(await showConfirmDialog(L('scenario.confirm_apply', { name: curDef.label })))) return;
    if (applyScenarioMacro(targetId, params, curDef.label)) {
      lastAppliedBannerMsg = L('scenario.applied_msg', { name: curDef.label });
      lastAppliedMacroId = targetId;
      lastAppliedSaveRef = (typeof initialSaveData !== 'undefined') ? initialSaveData : null;
      if (targetId === 'depart_man' && typeof renderSubNav === 'function') renderSubNav();
      renderEditor();
    }
  };
  applyBar.appendChild(applyBtn);
  previewCard.appendChild(applyBar);

  rightCol.appendChild(previewCard);
  return rightCol;
}

// 共用雙欄情境設定工作台（左：參數表單；右：即時變更差異預覽與套用）
function _renderScenarioWorkbench(container, targetId, wbOpts = null) {
  const allDefs = getScenarioDefinitions();
  const curDef = allDefs.find(d => d.id === targetId) || allDefs[0];
  if (!curDef) return;

  const layout = document.createElement('div');
  layout.className = 'macro-layout';

  const leftCol = document.createElement('div');
  leftCol.className = 'split-left';

  const params = getMacroParams(targetId);
  const onParamMutated = () => {
    saveMacroPref(targetId, params);
    renderEditor();
  };

  const formCard = document.createElement('div');
  formCard.className = 'card';

  const formHead = document.createElement('h3');
  const formHeadSpan = document.createElement('span');
  formHeadSpan.textContent = (wbOpts && wbOpts.titleOverride) ? wbOpts.titleOverride : curDef.label;
  formHead.appendChild(formHeadSpan);

  const headBtnBar = document.createElement('div');
  headBtnBar.style.cssText = 'display:flex; gap:6px; align-items:center; flex-wrap:wrap;';
  if (wbOpts && wbOpts.isEmbedded && wbOpts.showUndoInHeader !== false) {
    headBtnBar.appendChild(_buildScenarioUndoBtn());
  }
  const resetDefBtn = document.createElement('button');
  resetDefBtn.type = 'button';
  resetDefBtn.className = 'small-btn secondary';
  resetDefBtn.textContent = L('scenario.btn_reset_def');
  resetDefBtn.onclick = () => {
    clearMacroPref(targetId);
    delete macroFormState[targetId];
    renderEditor();
  };
  headBtnBar.appendChild(resetDefBtn);
  formHead.appendChild(headBtnBar);
  formCard.appendChild(formHead);

  const descEl = document.createElement('div');
  descEl.className = 'hint';
  descEl.textContent = (wbOpts && wbOpts.descOverride) ? wbOpts.descOverride : curDef.desc;
  formCard.appendChild(descEl);

  const kit = _createScenarioFormKit(formCard, onParamMutated);
  const renderForm = SCENARIO_FORM_RENDERERS[targetId];
  if (typeof renderForm === 'function') {
    renderForm(formCard, params, kit, onParamMutated);
  }

  leftCol.appendChild(formCard);
  layout.appendChild(leftCol);
  layout.appendChild(_renderScenarioPreviewPane(targetId, curDef, params));
  container.appendChild(layout);
}

// 供正式主分頁（Tab 3-2 懷孕、Tab 5-2 住房／請離、Tab 7-2 特殊事件）直接內嵌指定情境面板
function renderEmbeddedScenarioPanel(container, scenarioId, opts = null) {
  if (!container) return;
  if (!saveData?.heroines) {
    container.innerHTML = `<div class="card">${L('common.need_save')}</div>`;
    return;
  }
  _syncScenarioBannerStaleState();
  if (lastAppliedBannerMsg && lastAppliedMacroId === scenarioId) {
    container.appendChild(_buildScenarioAppliedBanner());
  }
  _renderScenarioWorkbench(container, scenarioId, {
    isEmbedded: true,
    showUndoInHeader: opts?.showUndoInHeader !== false,
    titleOverride: opts?.titleOverride || '',
    descOverride: opts?.descOverride || ''
  });
}

// Tab 9-1「🎬 情境設定」主畫面（僅顯示 7 組純跨角色／批量情境設定）
function renderScenariosTab(area) {
  if (!saveData?.heroines) {
    area.innerHTML = `<div class="card">${L('common.need_save')}</div>`;
    return;
  }

  const allDefs = getScenarioDefinitions();
  const standaloneDefs = SCENARIO_STANDALONE_IDS
    .map(id => allDefs.find(d => d.id === id))
    .filter(Boolean);

  // 頂部實驗性警示橫幅 ＋ 單步復原鈕
  const warnBar = document.createElement('div');
  warnBar.className = 'macro-warn-banner';
  warnBar.innerHTML = `<div class="macro-warn-text">${L('scenario.exp_banner_html')}</div>`;
  warnBar.appendChild(_buildScenarioUndoBtn());
  area.appendChild(warnBar);

  _syncScenarioBannerStaleState();
  if (lastAppliedBannerMsg) {
    area.appendChild(_buildScenarioAppliedBanner());
  }

  // 過渡期相容：若 Batch 3～4 期間由外部彈窗跳入已升格之 4 組情境，允許暫時顯示該工作台而不丟失預填
  const isTransitionalEmbedded = !_hasNineTabRouting() && SCENARIO_EMBEDDED_IDS.has(activeMacroId);
  if (!isTransitionalEmbedded && !standaloneDefs.some(d => d.id === activeMacroId)) {
    activeMacroId = standaloneDefs[0]?.id || 'lover';
  }

  const pickerCard = document.createElement('div');
  pickerCard.className = 'card macro-picker-card';
  const pickerHead = document.createElement('div');
  pickerHead.className = 'macro-picker-head';
  pickerHead.textContent = L('scenario.pick_title');
  pickerCard.appendChild(pickerHead);

  const navList = document.createElement('div');
  navList.className = 'macro-picker-list';
  standaloneDefs.forEach(def => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `macro-nav-btn ${activeMacroId === def.id ? 'active' : ''}`;
    btn.textContent = def.label;
    btn.onclick = () => {
      activeMacroId = def.id;
      lastAppliedBannerMsg = '';
      lastAppliedMacroId = '';
      lastAppliedSaveRef = null;
      renderEditor();
    };
    navList.appendChild(btn);
  });
  pickerCard.appendChild(navList);
  area.appendChild(pickerCard);

  _renderScenarioWorkbench(area, activeMacroId, { isEmbedded: false });
}

// 相容舊入口函式名
function renderScenarioMacrosTab(area) {
  renderScenariosTab(area);
}
