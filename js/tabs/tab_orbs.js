// === 主分頁「🔮 寶珠與進度檔」（tab_orbs.js）：🔮 三層記憶寶珠多檔列表 ⇄ 專注檢視頁（雙軸滿足度折線圖 ＋ 逐步影格時間軸 ＋ 代入感抽屜） ===

let externalOrbMode = null;            // null | 'pool' | 'progress'
let externalOrbData = null;            // 舊相容參考：指向最近載入之外部寶珠或舊 progress
let externalOrbFileName = 'orb_edited.json';
let externalOrbPool = [];              // 外部多檔寶珠暫存列表: [{ orb, fileName, fp }]
let _extPoolFilter = { hero: 'ALL', tag: 'ALL', sort: 'day_desc' };
let _extPoolStatusInfo = null; // { added, dup, total } 動態依當前語系格式化，支援免重載熱切語系

function _makeDefaultOrbViewerState() {
  return {
    active: null, // { orb, sourceType: 'map'|'progress'|'pool', index: number, fileName: string }
    chartCollapsed: false,
    rightAxisMode: 'pct', // 'pct' (0~2000%+) | 'satisfaction' (0~320+)
    visibleSeries: {
      meter: true,
      arousal: true,
      pct: true,
      endurance: false,
      ambience: false
    },
    visibleAnnotations: {
      events: true,
      position: true,
      swap: true
    },
    onlyKeySteps: false,
    eventType: 'ALL',
    keyword: '',
    showRawDiff: false,
    drawerOpen: false,
    editLinesMode: false,
    replaceFrom: '',
    replaceTo: '',
    heroReplaceTargetId: '',
    heroFromFull: '',
    heroToFull: '',
    heroFromShort: '',
    heroToShort: '',
    lastLangCode: '',
    replaceSyncMeta: true,
    replaceFeedback: null,
    highlightStepIdx: -1
  };
}

let _orbViewerState = _makeDefaultOrbViewerState();
let _orbTooltipEl = null;
let _orbShouldScrollTop = false;

// 換檔與全部復原時自動重置外部寶珠池與檢視器狀態
if (typeof registerSessionResetHook === 'function') {
  registerSessionResetHook(() => {
    externalOrbMode = null;
    externalOrbData = null;
    externalOrbFileName = 'orb_edited.json';
    externalOrbPool = [];
    _extPoolFilter = { hero: 'ALL', tag: 'ALL', sort: 'day_desc' };
    _extPoolStatusInfo = null;
    _orbViewerState = _makeDefaultOrbViewerState();
    _hideOrbChartTooltip();
  });
}

function getExternalOrbPoolCount() {
  return Array.isArray(externalOrbPool) ? externalOrbPool.length : 0;
}

// ==========================================
// 共用多語回退與格式化輔助（零裸鍵名、支援 Batch 3 靜態偵測）
// ==========================================
function _orbL(key, fallback, vars = null) {
  if (typeof L === 'function') {
    const val = L(key, vars);
    if (val && val !== key) return val;
  }
  let out = String(fallback || '');
  if (vars && typeof vars === 'object') {
    Object.entries(vars).forEach(([k, v]) => {
      out = out.replaceAll(`{${k}}`, String(v ?? ''));
    });
  }
  return out;
}

const ORB_EVENT_FALLBACK_LABELS = {
  defloration: '破處',
  faint: '昏厥',
  orgasm: '高潮',
  cum_inside: '內射',
  stealth: '偷拔／破洞',
  cum_outside: '外射',
  edge_stop: '寸止',
  insert: '插入',
  undress: '脫衣',
  burst: '忍不住',
  accept: '接受',
  drink: '飲用道具',
  other_cue: '事件'
};

function _formatOrbCumSpotLabel(spot) {
  const s = String(spot || '').trim();
  if (!s || s === 'outside' || s === 'outside_again') return '';
  const loc = (typeof L === 'function') ? L(`orbs.cum_spot.${s}`) : '';
  if (loc && loc !== `orbs.cum_spot.${s}`) return loc;
  const fb = { cum_mouth: '口內', cum_face: '顏射', cum_breast: '胸射', condom: '套內' };
  return fb[s] || '';
}

function _formatOrbPhaseLabel(phase) {
  if (!phase) return '';
  const loc = (typeof L === 'function') ? L(`orbs.phase.${phase}`) : '';
  if (loc && loc !== `orbs.phase.${phase}`) return loc;
  return phase === 'cg' ? '正戲' : (phase === 'intimate' ? '前戲' : phase);
}

function _getOrbEventLabel(ev) {
  const type = typeof ev === 'string' ? ev : (ev?.type || 'other_cue');
  const loc = (typeof L === 'function') ? L(`orbs.ev.${type}`) : '';
  const base = (loc && loc !== `orbs.ev.${type}`) ? loc : (ORB_EVENT_FALLBACK_LABELS[type] || type);
  if (typeof ev === 'object' && ev) {
    if (type === 'other_cue' && ev.raw) return ev.raw;
    if (type === 'edge_stop' && ev.arg) return `${base} #${ev.arg}`;
    if (type === 'undress' && ev.arg) return `${base} (${_formatOrbClothesLabel(ev.arg)})`;
    if (type === 'insert' && ev.arg) return `${base} (${_formatOrbPositionLabel(ev.arg)})`;
    if (type === 'cum_outside' && ev.arg) {
      const spotTxt = _formatOrbCumSpotLabel(ev.arg);
      if (spotTxt) return `${base} (${spotTxt})`;
    }
    if (type === 'accept' && ev.arg) {
      return `${base} (${_formatOrbPositionLabel(ev.arg)})`;
    }
  }
  return base;
}

function _formatOrbPositionLabel(pos) {
  if (!pos) return '';
  const norm = pos === 'back' ? 'doggy' : pos;
  const loc = (typeof L === 'function') ? L(`ov.chart.act_${norm}`) : '';
  return (loc && loc !== `ov.chart.act_${norm}`) ? loc : pos;
}

function _formatOrbClothesLabel(cl) {
  if (!cl) return '';
  const loc = (typeof L === 'function') ? L(`hero.field.clothing.${cl}`) : '';
  return (loc && loc !== `hero.field.clothing.${cl}`) ? loc : cl;
}

function _formatOrbFaceLabel(face) {
  if (!face) return '';
  const loc = (typeof L === 'function') ? L(`orbs.face.${face}`) : '';
  if (loc && loc !== `orbs.face.${face}`) return loc;
  const fb = {
    normal: '平靜',
    blush: '臉紅',
    kiss: '親吻',
    pout: '嘟嘴',
    drunk: '微醺',
    drunk_pleasure: '醉意快感',
    pain: '疼痛',
    endure: '忍耐',
    pleasure: '快感',
    melt: '融化',
    peak_scream: '絕頂嬌喘',
    smile_tears: '含淚微笑',
    surprised: '驚訝',
    unconscious: '失神',
    faint: '昏厥',
    sleep: '熟睡',
    asleep: '熟睡',
    cold: '冷淡',
    cry: '落淚',
    scared: '畏懼',
    hypno: '催眠',
    hypno_pleasure: '催眠快感'
  };
  return fb[face] || face;
}

function _getOrbSeriesLabel(seriesId) {
  const fb = {
    meter: '💗 女角快感',
    arousal: '🔥 男方興奮',
    pct: '✨ 滿足度 %',
    satisfaction: '📊 滿足度值',
    endurance: '🛡️ 耐力',
    ambience: '🌙 氣氛'
  };
  const loc = (typeof L === 'function') ? L(`orbs.chart.s_${seriesId}`) : '';
  return (loc && loc !== `orbs.chart.s_${seriesId}`) ? loc : (fb[seriesId] || seriesId);
}

function _formatOrbNonconKindLabel(kind) {
  const k = String(kind || '').trim();
  if (!k) return _orbL('orbs.viewer.badge_noncon', '特殊/非合意');
  const loc = (typeof L === 'function') ? L(`orbs.noncon.${k}`) : '';
  if (loc && loc !== `orbs.noncon.${k}`) return loc;
  const fb = { sleeping: '😴 趁睡', forced: '⚠️ 強迫', hypno: '🌀 催眠' };
  return fb[k] || k;
}

function _formatOrbRelationBadge(relCode, relLabel) {
  const code = String(relCode || '').trim();
  if (!code && !relLabel) return null;
  let txt = '';
  if (code && typeof L === 'function') {
    const loc = L(`side.rel.${code}`);
    if (loc && loc !== `side.rel.${code}`) txt = loc;
  }
  if (!txt) txt = String(relLabel || code);
  const clsMap = {
    lover: 'rel-lover',
    crush: 'rel-crush',
    friend: 'rel-friend',
    wavering: 'rel-wavering',
    quarrel: 'rel-quarrel',
    ex: 'rel-ex',
    hate: 'rel-hate',
    coerced: 'rel-coerced',
    submit: 'rel-submit',
    stranger: 'rel-stranger'
  };
  return { text: txt, cls: clsMap[code] || 'rel-stranger' };
}

function _formatOrbTimeRange(orb, summary = null) {
  const s = summary || {};
  const startRaw = (orb?.slot !== undefined && orb?.slot !== null && orb?.slot !== '') ? orb.slot : s.slot;
  const endRaw = (orb?.end_slot !== undefined && orb?.end_slot !== null && orb?.end_slot !== '') ? orb.end_slot : s.endSlot;
  const startKey = (typeof getOrbSlotKeyByIndex === 'function') ? getOrbSlotKeyByIndex(startRaw) : '';
  const endKey = (typeof getOrbSlotKeyByIndex === 'function') ? getOrbSlotKeyByIndex(endRaw) : '';

  const locSlot = (k) => {
    if (!k || typeof L !== 'function') return '';
    const v = L(`slot.${k}`);
    return (v && v !== `slot.${k}`) ? v : '';
  };

  const startLbl = locSlot(startKey) || String(s.from || orb?.from || '');
  const endLbl = locSlot(endKey) || String(s.to || orb?.to || '');
  if (startLbl && endLbl && startLbl !== endLbl) return `${startLbl}→${endLbl}`;
  return startLbl || endLbl || '';
}

function _formatOrbPlaceInfo(orb) {
  const rId = String(orb?.room || '').trim();
  const rawPlace = String(orb?.place || '').trim();

  // 歷史寶珠中的空房編號 (room_1~5 / nagaya_room_1~5)：從該顆寶珠本身的 place 萃取當時住戶並以當前語系建築房號格式化，絕不誤套現任房客
  if (rId && typeof parseDynamicGuestRoomId === 'function') {
    const guestInfo = parseDynamicGuestRoomId(rId);
    if (guestInfo) {
      const sep = _orbL('map.dyn.sep', '、');
      const bldg = guestInfo.building === 'nagaya'
        ? _orbL('map.bldg.nagaya_short', '長屋')
        : _orbL('map.bldg.house_short', '宅邸');
      const parsed = (typeof parseOrbHistoricalRoomOwners === 'function')
        ? parseOrbHistoricalRoomOwners(rawPlace)
        : { isNamedRoom: false, owners: [] };

      let text = '';
      if (parsed.isNamedRoom && parsed.owners.length > 0) {
        const dispNames = parsed.owners.map(o => (
          o.heroId && typeof getHeroineName === 'function'
            ? getHeroineName(o.heroId, true)
            : o.raw
        ));
        const shown = dispNames.slice(0, 2).join(sep);
        const rest = dispNames.length - 2;
        const namesText = rest > 0 ? `${shown} +${rest}` : shown;
        text = _orbL('map.dyn.bldg_occ', '{bldg}{n} ({names})', { bldg, n: guestInfo.num, names: namesText });
      } else {
        text = _orbL('map.dyn.bldg_empty', '{bldg} 空{n}', { bldg, n: guestInfo.num });
      }
      const tip = rawPlace ? `${text} (${rId} / ${rawPlace})` : `${text} (${rId})`;
      return { text, tip };
    }
  }
  if (rId) {
    const localized = (typeof formatDynamicRoomLabel === 'function')
      ? formatDynamicRoomLabel(rId, { withBuildingPrefix: true })
      : ((typeof L === 'function' && L(`map.room.${rId}`) !== `map.room.${rId}`) ? L(`map.room.${rId}`) : '');
    if (localized) {
      return { text: localized, tip: rawPlace && rawPlace !== localized ? `${localized} (${rId} / ${rawPlace})` : `${localized} (${rId})` };
    }
  }
  return { text: rawPlace || rId || L('orbs.unknown_place'), tip: rId || '' };
}

function _resolveOrbHeroLabel(heroId, orb = null) {
  const id = String(heroId || '').trim();
  if (!id) return '?';
  if (typeof getHeroineName === 'function') {
    const nm = getHeroineName(id, true);
    if (nm && nm !== id) return nm;
  }
  return String(orb?.names?.[id] || id);
}

function _appendOrbPairNodes(container, orb, summary = null) {
  const { heroId, hName, mName, heroColorCls } = _resolveOrbDisplayNames(orb);
  const members = (summary && Array.isArray(summary.members) && summary.members.length > 1)
    ? summary.members
    : (Array.isArray(orb?.members) && orb.members.length > 1 ? orb.members : []);

  container.appendChild(document.createTextNode('🎀 '));
  if (members.length > 1) {
    members.forEach((mId, idx) => {
      if (idx > 0) {
        const sep = document.createElement('span');
        sep.style.color = 'var(--text-muted)';
        sep.textContent = '・';
        container.appendChild(sep);
      }
      const st = document.createElement('strong');
      const cls = (typeof getHeroColorClass === 'function') ? getHeroColorClass(mId) : '';
      if (cls) st.className = cls;
      st.textContent = _resolveOrbHeroLabel(mId, orb);
      container.appendChild(st);
    });
  } else {
    const st = document.createElement('strong');
    if (heroColorCls) st.className = heroColorCls;
    st.textContent = hName;
    container.appendChild(st);
  }

  const xSpan = document.createElement('span');
  xSpan.style.color = 'var(--text-muted)';
  xSpan.textContent = ' × ';
  const mWrap = document.createElement('span');
  mWrap.appendChild(document.createTextNode('🧑 '));
  const mStrong = document.createElement('strong');
  mStrong.textContent = mName;
  mWrap.appendChild(mStrong);
  container.append(xSpan, mWrap);
}

function _applyOrbHeroReplaceTarget(orb, targetHeroId) {
  const id = String(targetHeroId || orb?.heroine || orb?.steps?.[0]?.diff?.id || '');
  const detected = (typeof detectOrbHeroineNameVariantsForId === 'function')
    ? detectOrbHeroineNameVariantsForId(orb, id)
    : ((typeof detectOrbHeroineNameVariants === 'function') ? detectOrbHeroineNameVariants(orb) : { heroId: id, full: '', short: orb?.names?.[id] || '' });
  const targetFull = (id && typeof getHeroineName === 'function') ? getHeroineName(id, false) : '';
  const targetShort = (id && typeof getHeroineName === 'function') ? getHeroineName(id, true) : '';
  _orbViewerState.heroReplaceTargetId = id;
  _orbViewerState.heroFromFull = detected.full || '';
  _orbViewerState.heroToFull = targetFull || '';
  _orbViewerState.heroFromShort = detected.short || '';
  _orbViewerState.heroToShort = targetShort || '';
}

function _resolveOrbDisplayNames(orb) {
  const heroId = String(orb?.heroine || orb?.steps?.[0]?.diff?.id || '');
  const manId = String(orb?.man || orb?.actor || orb?.steps?.[0]?.diff?.actor || '');
  const hName = (typeof getHeroineName === 'function' && heroId)
    ? getHeroineName(heroId, true)
    : (orb?.names?.[heroId] || heroId || '?');
  let mName = '';
  if (manId === 'pc') {
    mName = orb?.cast?.pc?.name || saveData?.pc?.name || L('common.pc_default');
  } else {
    mName = orb?.names?.[manId] || saveData?.men?.[manId]?.name || manId || L('orbs.unknown_man');
  }
  const heroColorCls = (typeof getHeroColorClass === 'function' && heroId) ? getHeroColorClass(heroId) : '';
  return { heroId, manId, hName, mName, heroColorCls };
}

function _exportSingleOrbFile(orb, customFileName = '') {
  if (!orb) return;
  const dlName = customFileName || `${orb.pid || `${orb.loop || 1}_${orb.id || 'orb'}_day${orb.day || 0}`}.json`;
  const blob = new Blob([JSON.stringify(orb, null, '\t')], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = dlName.endsWith('.json') ? dlName : `${dlName}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function _triggerOrbSourceMutation(sourceType) {
  if (sourceType === 'map') {
    notifyDataChanged();
  } else if (sourceType === 'progress') {
    if (typeof updateProgressStatusBadge === 'function') updateProgressStatusBadge();
    renderEditor();
  } else {
    renderEditor();
  }
}

// ==========================================
// 外部寶珠多檔批次載入與去重（支援單顆／多顆／寶珠陣列／progress.json）
// ==========================================
function _appendOrbToExternalPool(orbObj, fileName) {
  if (!orbObj || typeof orbObj !== 'object' || !orbObj.heroine || !Array.isArray(orbObj.steps)) {
    return { added: false, duplicate: false, entry: null };
  }
  const fp = (typeof getOrbFingerprint === 'function')
    ? getOrbFingerprint(orbObj)
    : `${orbObj.pid || ''}|${orbObj.day}|${orbObj.heroine}|${orbObj.steps.length}`;
  const existing = externalOrbPool.find(item => item.fp === fp);
  if (existing) {
    return { added: false, duplicate: true, entry: existing };
  }
  const entry = {
    orb: orbObj,
    fileName: fileName || `${orbObj.pid || `${orbObj.loop || 1}_${orbObj.id || 'orb'}`}.json`,
    fp
  };
  externalOrbPool.push(entry);
  externalOrbMode = 'pool';
  externalOrbData = orbObj;
  externalOrbFileName = entry.fileName;
  return { added: true, duplicate: false, entry };
}

/**
 * 批次載入多份已解析之 JSON（支援多選 orbs/*.json、progress.json 或陣列集合）
 * @param {Array<{ parsed: any, fileName: string }>} items
 * @param {object} opts { autoOpenIfSingle?: boolean }
 */
function loadExternalOrbBatch(items, opts = null) {
  if (!Array.isArray(items) || items.length === 0) {
    return { ok: false, addedOrbs: 0, skippedDupes: 0, loadedProgress: false };
  }
  const hadPoolBefore = externalOrbPool.length > 0;
  let addedOrbs = 0;
  let skippedDupes = 0;
  let loadedProgress = false;
  let lastEntry = null;

  items.forEach(({ parsed, fileName }) => {
    if (!parsed || typeof parsed !== 'object') return;
    if (!Array.isArray(parsed) && !parsed.heroines && typeof validateProgressJson === 'function' && validateProgressJson(parsed).ok) {
      const res = loadProgressDataIntoState(parsed, fileName);
      if (res.ok) {
        loadedProgress = true;
        if (typeof updateProgressStatusBadge === 'function') updateProgressStatusBadge();
      }
      return;
    }
    if (!Array.isArray(parsed) && parsed.heroine && Array.isArray(parsed.steps)) {
      const r = _appendOrbToExternalPool(parsed, fileName);
      if (r.added) { addedOrbs++; lastEntry = r.entry; }
      else if (r.duplicate) { skippedDupes++; lastEntry = r.entry; }
      return;
    }
    // 支援匯入寶珠陣列或彙總物件（如 pool_*_grep_orbs.json / { orbs: [...] }）
    const candidateOrbs = [];
    if (Array.isArray(parsed)) {
      parsed.forEach(x => { if (x && x.heroine && Array.isArray(x.steps)) candidateOrbs.push({ o: x, fn: fileName }); });
    } else if (Array.isArray(parsed.orbs)) {
      parsed.orbs.forEach(x => { if (x && x.heroine && Array.isArray(x.steps)) candidateOrbs.push({ o: x, fn: fileName }); });
    } else {
      Object.entries(parsed).forEach(([k, v]) => {
        if (v && typeof v === 'object' && Array.isArray(v.orbs)) {
          v.orbs.forEach(x => { if (x && x.heroine && Array.isArray(x.steps)) candidateOrbs.push({ o: x, fn: k }); });
        }
      });
    }
    candidateOrbs.forEach(({ o, fn }) => {
      const r = _appendOrbToExternalPool(o, o.pid ? `${o.pid}.json` : fn);
      if (r.added) { addedOrbs++; lastEntry = r.entry; }
      else if (r.duplicate) { skippedDupes++; }
    });
  });

  const ok = addedOrbs > 0 || skippedDupes > 0 || loadedProgress;
  if (!ok) return { ok: false, addedOrbs: 0, skippedDupes: 0, loadedProgress: false };

  if (addedOrbs > 0 || skippedDupes > 0) {
    _extPoolStatusInfo = {
      added: addedOrbs,
      dup: skippedDupes,
      total: externalOrbPool.length
    };
  }

  // 僅於原本池子為空且單次剛好載入 1 顆外部寶珠時直接開專注檢視頁；多顆載入時留於列表頁方便總覽比較
  const autoOpenSingle = (opts?.autoOpenIfSingle !== false) && !hadPoolBefore && items.length === 1 && addedOrbs === 1 && externalOrbPool.length === 1 && lastEntry;
  if (autoOpenSingle) {
    openOrbViewer(lastEntry.orb, { sourceType: 'pool', index: 0, fileName: lastEntry.fileName });
  } else if (addedOrbs > 1 || (hadPoolBefore && addedOrbs > 0)) {
    closeOrbViewer();
  }

  return { ok: true, addedOrbs, skippedDupes, loadedProgress };
}

function loadExternalOrbJson(parsed, fileName) {
  return loadExternalOrbBatch([{ parsed, fileName }], { autoOpenIfSingle: true }).ok;
}

// ==========================================
// 外部檢視器開關契約（供 main.js Esc 與載入直入呼叫）
// ==========================================
function isOrbViewerActive() {
  return Boolean(_orbViewerState.active && _orbViewerState.active.orb);
}

function closeOrbViewer() {
  _orbViewerState.active = null;
  _orbViewerState.drawerOpen = false;
  _orbViewerState.editLinesMode = false;
  _orbViewerState.replaceFeedback = null;
  _orbViewerState.highlightStepIdx = -1;
  _orbShouldScrollTop = true;
  _hideOrbChartTooltip();
}

function openOrbViewer(orb, meta = null) {
  if (!orb || typeof orb !== 'object') return;
  const m = meta || {};
  const names = _resolveOrbDisplayNames(orb);
  const defaultFrom = (names.manId === 'pc')
    ? (orb.names?.pc || L('orbs.you_default'))
    : (orb.names?.[names.manId] || names.mName || '');

  _orbViewerState.active = {
    orb,
    sourceType: m.sourceType || 'map',
    index: Number.isInteger(m.index) ? m.index : 0,
    fileName: m.fileName || ''
  };
  _orbViewerState.onlyKeySteps = false;
  _orbViewerState.eventType = 'ALL';
  _orbViewerState.keyword = '';
  _orbViewerState.showRawDiff = false;
  _orbViewerState.drawerOpen = false;
  _orbViewerState.editLinesMode = false;
  const allVariants = (typeof detectOrbAllHeroineVariants === 'function')
    ? detectOrbAllHeroineVariants(orb)
    : [];
  const initHeroTarget = allVariants[0]?.heroId || names.heroId || '';

  _orbViewerState.replaceFrom = defaultFrom;
  _orbViewerState.replaceTo = '';
  _applyOrbHeroReplaceTarget(orb, initHeroTarget);
  _orbViewerState.lastLangCode = (typeof CURRENT_LANG_CODE === 'string') ? CURRENT_LANG_CODE : '';
  _orbViewerState.replaceSyncMeta = true;
  _orbViewerState.replaceFeedback = null;
  _orbViewerState.highlightStepIdx = -1;
  _hideOrbChartTooltip();
}

function openOrbEditorModal(orb, isExternal) {
  openOrbViewer(orb, { sourceType: isExternal ? 'progress' : 'map' });
  renderEditor();
}

function extractOrbResultLine(orb) {
  if (!orb || !Array.isArray(orb.steps) || orb.steps.length === 0) return '';
  const lastStep = orb.steps[orb.steps.length - 1];
  if (!Array.isArray(lastStep.lines)) return '';
  for (let i = lastStep.lines.length - 1; i >= 0; i--) {
    const ln = String(lastStep.lines[i] || '');
    if (/[（(][^（(｜|]+[｜|][^）)]+[）)]/.test(ln)) return ln;
  }
  return '';
}

function getOrbWatched(orb) {
  return Boolean(orb?.steps?.[0]?.diff?.watched);
}

function renderCollectionTab(area) {
  if (currentSubTab === 'orbs_mgr') {
    renderOrbsManager(area);
  } else if (currentSubTab === 'photos_mgr' && typeof renderPhotosManager === 'function') {
    renderPhotosManager(area);
  }
}

// ==========================================
// 自訂深色懸停提示框（零原生 title 撞框）
// ==========================================
function _ensureOrbChartTooltip() {
  if (!_orbTooltipEl || !document.body.contains(_orbTooltipEl)) {
    _orbTooltipEl = document.createElement('div');
    _orbTooltipEl.className = 'graph-tooltip orb-chart-tooltip';
    document.body.appendChild(_orbTooltipEl);
  }
  return _orbTooltipEl;
}

function _hideOrbChartTooltip() {
  if (_orbTooltipEl) {
    _orbTooltipEl.style.display = 'none';
  }
}

function _positionOrbChartTooltip(ev) {
  if (!_orbTooltipEl || _orbTooltipEl.style.display === 'none') return;
  const pad = 14;
  const rect = _orbTooltipEl.getBoundingClientRect();
  let x = ev.clientX + 16;
  let y = ev.clientY + 14;
  if (x + rect.width > window.innerWidth - pad) {
    x = Math.max(pad, ev.clientX - rect.width - 16);
  }
  if (y + rect.height > window.innerHeight - pad) {
    y = Math.max(pad, ev.clientY - rect.height - 14);
  }
  _orbTooltipEl.style.left = `${Math.round(x)}px`;
  _orbTooltipEl.style.top = `${Math.round(y)}px`;
}

function _showOrbChartTooltip(ev, snap, orb = null) {
  const tt = _ensureOrbChartTooltip();
  tt.textContent = '';

  const head = document.createElement('div');
  head.className = 'graph-tt-head';
  const stTag = document.createElement('span');
  stTag.className = 'badge-day';
  stTag.textContent = _orbL('orbs.timeline.step_header', 'Step #{n}', { n: snap.stepNumber });
  head.appendChild(stTag);

  if (snap.activeHeroId && (snap.haremSlots || snap.isSwapStep)) {
    const hPill = document.createElement('span');
    const hCls = (typeof getHeroColorClass === 'function') ? getHeroColorClass(snap.activeHeroId) : '';
    hPill.className = `mini-tag ${hCls}`.trim();
    hPill.textContent = `🎀 ${_resolveOrbHeroLabel(snap.activeHeroId, orb)}`;
    head.appendChild(hPill);
  }
  if (snap.isSwapStep && snap.swapFrom && snap.swapTo) {
    const swPill = document.createElement('span');
    swPill.className = 'mini-tag orb-harem-tag';
    swPill.textContent = _orbL('orbs.harem.swap_short', '🔄 {from} ➔ {to}', {
      from: _resolveOrbHeroLabel(snap.swapFrom, orb),
      to: _resolveOrbHeroLabel(snap.swapTo, orb)
    });
    head.appendChild(swPill);
  }
  if (snap.isPositionSwitch && snap.prevPosition && snap.position) {
    const posPill = document.createElement('span');
    posPill.className = 'mini-tag orb-pos-tag';
    posPill.textContent = `🔄 ${_formatOrbPositionLabel(snap.prevPosition)} ➔ ${_formatOrbPositionLabel(snap.position)}`;
    head.appendChild(posPill);
  }

  if (snap.events && snap.events.length > 0) {
    snap.events.slice(0, 3).forEach(e => {
      const evPill = document.createElement('span');
      evPill.className = 'orb-ev-pill';
      evPill.style.borderColor = e.ringColor || e.color;
      evPill.style.color = e.color;
      evPill.textContent = `${e.icon} ${_getOrbEventLabel(e)}`;
      head.appendChild(evPill);
    });
  }
  tt.appendChild(head);

  const metaParts = [];
  if (snap.position) metaParts.push(`${_orbL('orbs.timeline.pos_lbl', '體位')}: ${_formatOrbPositionLabel(snap.position)}`);
  if (snap.face) metaParts.push(`${_orbL('orbs.timeline.face_lbl', '表情')}: ${_formatOrbFaceLabel(snap.face)}`);
  if (snap.clothes) metaParts.push(`${_orbL('orbs.timeline.clothes_lbl', '服裝')}: ${_formatOrbClothesLabel(snap.clothes)}`);
  if (metaParts.length > 0) {
    const metaDiv = document.createElement('div');
    metaDiv.className = 'orb-tt-meta';
    metaDiv.textContent = metaParts.join(' ｜ ');
    tt.appendChild(metaDiv);
  }

  const list = document.createElement('div');
  list.className = 'chart-tt-list orb-tt-nums';
  const fmtDelta = (d, suffix = '') => (d > 0 ? ` (+${d}${suffix})` : (d < 0 ? ` (${d}${suffix})` : ''));
  const isTtMeterMax = Number(snap.meter) >= 100;
  const isTtArousalMax = Number(snap.arousal) >= 120;
  [
    { id: 'meter',     delta: snap.dMeter,     isMax: isTtMeterMax,   valStr: `${snap.meter}%${fmtDelta(snap.dMeter)}${isTtMeterMax ? ' MAX' : ''}`, color: '#f38ba8' },
    { id: 'arousal',   delta: snap.dArousal,   isMax: isTtArousalMax, valStr: `${snap.arousal}${fmtDelta(snap.dArousal)}${isTtArousalMax ? ' MAX' : ''}`, color: isTtArousalMax ? '#fab387' : '#dce3ee' },
    { id: 'pct',       delta: snap.dPct,       isMax: false,          valStr: `${snap.pct}% (${snap.satisfaction})${fmtDelta(snap.dPct, '%')}`, color: '#bac2de' },
    { id: 'endurance', delta: snap.dEndurance, isMax: false,          valStr: `${snap.endurance}${fmtDelta(snap.dEndurance)}`, color: '#89dceb' },
    { id: 'ambience',  delta: snap.dAmbience,  isMax: false,          valStr: `${snap.ambience}${fmtDelta(snap.dAmbience)}`, color: '#a6e3a1' }
  ].forEach(row => {
    const r = document.createElement('div');
    r.className = 'chart-tt-row';
    const dot = document.createElement('span');
    dot.className = 'chart-leg-dot';
    dot.style.background = row.color;
    const nm = document.createElement('span');
    nm.className = 'chart-tt-name';
    nm.textContent = _getOrbSeriesLabel(row.id);
    const vl = document.createElement('strong');
    vl.className = 'chart-tt-val';
    vl.style.color = (row.isMax || row.delta !== 0) ? row.color : 'var(--text-main)';
    vl.textContent = row.valStr;
    r.append(dot, nm, vl);
    list.appendChild(r);
  });
  tt.appendChild(list);

  if (snap.linePreview) {
    const lDiv = document.createElement('div');
    lDiv.className = 'orb-tt-line';
    const txt = snap.linePreview.length > 76 ? `${snap.linePreview.slice(0, 76)}…` : snap.linePreview;
    lDiv.textContent = `💬 ${txt}`;
    tt.appendChild(lDiv);
  }

  const tipFoot = document.createElement('div');
  tipFoot.className = 'orb-tt-foot';
  tipFoot.textContent = _orbL('orbs.chart.tip_click_jump', '點擊跳轉至下方對應影格');
  tt.appendChild(tipFoot);

  tt.style.display = 'block';
  _positionOrbChartTooltip(ev);
}

// ==========================================
// Tab 8-1 總入口：列表頁 ⇄ 專注檢視頁
// ==========================================
function _validateActiveOrbReference() {
  const act = _orbViewerState.active;
  if (!act || !act.orb) return false;
  if (act.sourceType === 'pool' || act.sourceType === 'single') {
    return externalOrbPool.some(item => item.orb === act.orb);
  }
  if (act.sourceType === 'progress') {
    const progLoaded = typeof hasProgressData === 'function' && hasProgressData();
    const progData = progLoaded ? getProgressState()?.data : null;
    const pOrbs = (typeof getProgressOrbs === 'function' && progData)
      ? getProgressOrbs(progData)
      : (Array.isArray(progData?.orbs) ? progData.orbs : []);
    return pOrbs.includes(act.orb);
  }
  const mapOrbs = Array.isArray(saveData?.orbs) ? saveData.orbs : [];
  return mapOrbs.includes(act.orb);
}

function renderOrbsManager(area) {
  _hideOrbChartTooltip();
  if (_orbViewerState.active && !_validateActiveOrbReference()) {
    closeOrbViewer();
  }
  if (_orbViewerState.active) {
    renderOrbFocusViewer(area);
  } else {
    renderOrbsListView(area);
  }
}

// ==========================================
// 視角 A：🔮 寶珠列表頁（多檔外部暫存池 ＋ progress.json ＋ 地圖現場）
// ==========================================
function _readFilesAsJsonBatch(fileList, onDone) {
  const arr = Array.from(fileList || []);
  if (arr.length === 0) return;
  Promise.all(arr.map(file => new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        resolve({ ok: true, parsed: JSON.parse(ev.target.result), fileName: file.name });
      } catch (err) {
        resolve({ ok: false, error: err.message, fileName: file.name });
      }
    };
    reader.onerror = () => resolve({ ok: false, error: 'File read error', fileName: file.name });
    reader.readAsText(file);
  }))).then(results => {
    const validItems = results.filter(r => r.ok);
    const errors = results.filter(r => !r.ok);
    if (errors.length > 0 && validItems.length === 0) {
      showToast(L('orbs.err_json', { err: `${errors[0].fileName}: ${errors[0].error}` }), { type: 'error' });
      return;
    }
    onDone(validItems, errors);
  });
}

function renderOrbsListView(area) {
  const progLoaded = typeof hasProgressData === 'function' && hasProgressData();
  const progState = progLoaded ? getProgressState() : null;
  const activeProgData = progLoaded ? progState.data : null;
  const activeProgName = progLoaded ? progState.fileName : 'progress.json';
  const activeProgOrbs = progLoaded
    ? (typeof getProgressOrbs === 'function' ? getProgressOrbs(activeProgData) : (Array.isArray(activeProgData?.orbs) ? activeProgData.orbs : []))
    : [];

  // ------------------------------------------
  // 卡片 1：外部多檔寶珠暫存列表 (orbs/*.json)
  // ------------------------------------------
  const extCard = document.createElement('div');
  extCard.className = 'card';
  extCard.style.marginBottom = '16px';
  extCard.style.borderColor = '#cba6f7';

  const extHeader = document.createElement('h3');
  const extTitleSpan = document.createElement('span');
  extTitleSpan.style.color = '#cba6f7';
  extTitleSpan.textContent = externalOrbPool.length > 0
    ? _orbL('orbs.pool.title', '💎 外部記憶寶珠列表（已載入 {n} 顆）', { n: externalOrbPool.length })
    : L('orbs.ext_default');
  extHeader.appendChild(extTitleSpan);

  const extBtnBar = document.createElement('div');
  extBtnBar.style.cssText = 'display:flex; gap:8px; flex-wrap:wrap; align-items:center;';

  const extInput = document.createElement('input');
  extInput.type = 'file';
  extInput.accept = '.json';
  extInput.multiple = true;
  extInput.style.display = 'none';
  extInput.onchange = (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    _readFilesAsJsonBatch(files, (validItems) => {
      const res = loadExternalOrbBatch(validItems, { autoOpenIfSingle: true });
      if (res.ok) {
        if (typeof renderSubNav === 'function') renderSubNav();
        renderEditor();
      } else {
        showToast(L('orbs.err_ext_fmt'), { type: 'error' });
      }
    });
    e.target.value = '';
  };

  if (typeof openProgressManagerModal === 'function') {
    const progMgrBtn = document.createElement('button');
    progMgrBtn.type = 'button';
    progMgrBtn.className = 'small-btn info-btn';
    const progSum = progLoaded && typeof summarizeProgressData === 'function' ? summarizeProgressData(activeProgData) : null;
    const progLbl = _orbL('orbs.btn_manage_progress', '🗂️ 管理進度檔 (progress.json)');
    progMgrBtn.textContent = progSum
      ? `${progLbl}${progSum.galleryAll ? ' ✨' : ''}${progSum.hasChanges ? ' *' : ''}`
      : progLbl;
    progMgrBtn.onclick = () => {
      if (typeof switchSection === 'function' && typeof MAIN_SECTION_ORDER !== 'undefined' && MAIN_SECTION_ORDER.includes('external')) {
        switchSection('external', 'progress_mgr');
      } else {
        openProgressManagerModal();
      }
    };
    extBtnBar.appendChild(progMgrBtn);
  }

  const openExtBtn = document.createElement('button');
  openExtBtn.type = 'button';
  openExtBtn.className = 'small-btn purple-btn';
  openExtBtn.textContent = externalOrbPool.length > 0
    ? _orbL('orbs.pool.btn_add_more', '➕ 加入更多寶珠檔（可多選）')
    : _orbL('orbs.pool.btn_load_multi', '📂 載入 orbs/*.json（可多選）或 progress.json');
  openExtBtn.onclick = () => extInput.click();
  extBtnBar.append(extInput, openExtBtn);

  if (externalOrbPool.length > 0) {
    const clearPoolBtn = document.createElement('button');
    clearPoolBtn.type = 'button';
    clearPoolBtn.className = 'small-btn secondary';
    clearPoolBtn.textContent = _orbL('orbs.pool.btn_clear', '🧹 清空外部列表');
    clearPoolBtn.onclick = () => {
      externalOrbPool = [];
      externalOrbMode = null;
      externalOrbData = null;
      _extPoolStatusInfo = null;
      closeOrbViewer();
      if (typeof renderSubNav === 'function') renderSubNav();
      renderEditor();
    };
    extBtnBar.appendChild(clearPoolBtn);
  }

  extHeader.appendChild(extBtnBar);
  extCard.appendChild(extHeader);

  if (_extPoolStatusInfo) {
    const stBar = document.createElement('div');
    stBar.className = 'orb-drawer-feedback is-ok';
    stBar.style.marginBottom = '10px';
    stBar.textContent = _extPoolStatusInfo.dup > 0
      ? _orbL('orbs.pool.status_added_dedup', '✅ 本次新增 {added} 顆外部寶珠（已略過 {dup} 顆重複），目前列表共 {total} 顆。', {
          added: _extPoolStatusInfo.added,
          dup: _extPoolStatusInfo.dup,
          total: externalOrbPool.length
        })
      : _orbL('orbs.pool.status_added', '✅ 本次已載入 {added} 顆外部寶珠，目前列表共 {total} 顆。', {
          added: _extPoolStatusInfo.added,
          total: externalOrbPool.length
        });
    extCard.appendChild(stBar);
  }

  if (externalOrbPool.length === 0) {
    const sHint = document.createElement('div');
    sHint.className = 'hint';
    sHint.style.marginBottom = '0';
    sHint.innerHTML = L('orbs.ext_hint');
    extCard.appendChild(sHint);
  } else {
    // 預先還原外部池每顆寶珠的摘要（用於篩選排序與顯示 pct/satisfaction/conceived）
    const poolMeta = externalOrbPool.map((entry, idx) => {
      const rep = (typeof replayOrbSteps === 'function') ? replayOrbSteps(entry.orb) : null;
      return { entry, idx, summary: rep?.summary || {} };
    });

    // 若超過 1 顆，顯示精簡篩選與排序列
    if (poolMeta.length > 1) {
      const heroMap = new Map([['ALL', _orbL('orbs.pool.all_hero', '全部女角')]]);
      poolMeta.forEach(({ entry, summary }) => {
        const mList = (Array.isArray(summary.members) && summary.members.length > 0)
          ? summary.members
          : (entry.orb.heroine ? [entry.orb.heroine] : []);
        mList.forEach(hk => {
          if (hk) heroMap.set(hk, `🎀 ${typeof getHeroineName === 'function' ? getHeroineName(hk, true) : hk}`);
        });
      });
      if (_extPoolFilter.hero !== 'ALL' && !heroMap.has(_extPoolFilter.hero)) _extPoolFilter.hero = 'ALL';

      const fBar = document.createElement('div');
      fBar.className = 'orb-pool-filterbar';

      const mkSel = (mapObj, curVal, onChg) => {
        const sel = document.createElement('select');
        sel.style.width = 'auto';
        mapObj.forEach((lbl, val) => {
          const o = document.createElement('option');
          o.value = val;
          o.textContent = lbl;
          if (curVal === val) o.selected = true;
          sel.appendChild(o);
        });
        sel.onchange = (e) => { onChg(e.target.value); renderEditor(); };
        return sel;
      };

      fBar.appendChild(mkSel(heroMap, _extPoolFilter.hero, (v) => { _extPoolFilter.hero = v; }));
      fBar.appendChild(mkSel(new Map([
        ['ALL',       _orbL('orbs.pool.tag_all', '全部狀態')],
        ['harem',       _orbL('orbs.pool.tag_harem', '👑 僅看多人後宮')],
        ['defloration', _orbL('orbs.pool.tag_defloration', '🔴 僅看破處')],
        ['conceived',   _orbL('orbs.pool.tag_conceived', '🤰 僅看當次懷孕')],
        ['cheating',    _orbL('orbs.pool.tag_cheating', '💔 僅看出軌')],
        ['lent',        _orbL('orbs.pool.tag_lent', '🤝 僅看出借')],
        ['noncon',      _orbL('orbs.pool.tag_noncon', '⚠️ 僅看特殊/非合意')],
        ['fainted',     _orbL('orbs.pool.tag_fainted', '⚡ 僅看曾昏厥')]
      ]), _extPoolFilter.tag, (v) => { _extPoolFilter.tag = v; }));
      fBar.appendChild(mkSel(new Map([
        ['day_desc', _orbL('orbs.pool.sort_day_desc', '天數：新 → 舊')],
        ['day_asc',  _orbL('orbs.pool.sort_day_asc', '天數：舊 → 新')],
        ['pct_desc', _orbL('orbs.pool.sort_pct_desc', '滿足度 %：高 → 低')],
        ['sat_desc', _orbL('orbs.pool.sort_sat_desc', '滿足度值：高 → 低')],
        ['org_desc', _orbL('orbs.pool.sort_org_desc', '高潮次數：多 → 少')]
      ]), _extPoolFilter.sort, (v) => { _extPoolFilter.sort = v; }));

      extCard.appendChild(fBar);
    }

    const shownPool = poolMeta.filter(({ entry, summary }) => {
      if (_extPoolFilter.hero !== 'ALL') {
        const mList = (Array.isArray(summary.members) && summary.members.length > 0)
          ? summary.members
          : (entry.orb.heroine ? [entry.orb.heroine] : []);
        if (!mList.includes(_extPoolFilter.hero)) return false;
      }
      if (_extPoolFilter.tag === 'harem' && !summary.isHarem) return false;
      if (_extPoolFilter.tag === 'defloration' && !summary.defloration) return false;
      if (_extPoolFilter.tag === 'conceived' && !summary.conceived) return false;
      if (_extPoolFilter.tag === 'cheating' && !summary.cheating) return false;
      if (_extPoolFilter.tag === 'lent' && !summary.lent) return false;
      if (_extPoolFilter.tag === 'noncon' && !summary.noncon) return false;
      if (_extPoolFilter.tag === 'fainted' && !(summary.faints > 0)) return false;
      return true;
    });

    shownPool.sort((a, b) => {
      if (_extPoolFilter.sort === 'pct_desc') {
        return (b.summary.finalPct - a.summary.finalPct) || (b.summary.finalSatisfaction - a.summary.finalSatisfaction);
      }
      if (_extPoolFilter.sort === 'sat_desc') {
        return (b.summary.finalSatisfaction - a.summary.finalSatisfaction) || (b.summary.finalPct - a.summary.finalPct);
      }
      if (_extPoolFilter.sort === 'org_desc') {
        return (b.summary.orgasms - a.summary.orgasms) || (b.summary.finalPct - a.summary.finalPct);
      }
      const da = Number(a.entry.orb.day) || 0;
      const db = Number(b.entry.orb.day) || 0;
      const sa = Number(a.entry.orb.slot) || 0;
      const sb = Number(b.entry.orb.slot) || 0;
      if (_extPoolFilter.sort === 'day_asc') return (da - db) || (sa - sb);
      return (db - da) || (sb - sa);
    });

    if (shownPool.length === 0) {
      const emp = document.createElement('div');
      emp.style.color = '#7f849c';
      emp.textContent = _orbL('orbs.pool.empty_filtered', '目前篩選條件下沒有符合的外部寶珠。');
      extCard.appendChild(emp);
    } else {
      shownPool.forEach(({ entry, idx, summary }) => {
        const subBox = document.createElement('div');
        subBox.className = 'orb-list-subbox';
        subBox.appendChild(buildOrbSummaryHeader(
          entry.orb,
          summary,
          entry.fileName,
          () => {
            openOrbViewer(entry.orb, { sourceType: 'pool', index: idx, fileName: entry.fileName });
            renderEditor();
          },
          () => _exportSingleOrbFile(entry.orb, entry.fileName),
          () => {
            externalOrbPool.splice(idx, 1);
            if (externalOrbPool.length === 0) {
              externalOrbMode = null;
              externalOrbData = null;
              _extPoolStatusInfo = null;
            }
            if (typeof renderSubNav === 'function') renderSubNav();
            renderEditor();
          }
        ));
        extCard.appendChild(subBox);
      });
    }
  }
  area.appendChild(extCard);

  // ------------------------------------------
  // 卡片 2：跨周目進度檔 (progress.json) 已帶回寶珠庫（若已載入）
  // ------------------------------------------
  if (progLoaded) {
    const progCard = document.createElement('div');
    progCard.className = 'card';
    progCard.style.marginBottom = '16px';
    progCard.style.borderColor = '#89b4fa88';

    const pHead = document.createElement('h3');
    const pTitle = document.createElement('span');
    pTitle.style.color = '#89b4fa';
    pTitle.textContent = L('orbs.ext_progress', { file: activeProgName, n: activeProgOrbs.length });
    pHead.appendChild(pTitle);

    const pBtns = document.createElement('div');
    pBtns.style.cssText = 'display:flex; gap:8px; flex-wrap:wrap;';
    const expProgBtn = document.createElement('button');
    expProgBtn.type = 'button';
    expProgBtn.className = 'small-btn';
    expProgBtn.textContent = L('orbs.btn_export_prog');
    expProgBtn.onclick = () => {
      const jsonOut = typeof serializeProgressJson === 'function'
        ? serializeProgressJson(activeProgData)
        : JSON.stringify(activeProgData, null, '\t');
      const blob = new Blob([jsonOut], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = activeProgName;
      a.click();
      URL.revokeObjectURL(url);
    };
    pBtns.appendChild(expProgBtn);
    pHead.appendChild(pBtns);
    progCard.appendChild(pHead);

    if (activeProgOrbs.length === 0) {
      const emptyProg = document.createElement('div');
      emptyProg.style.color = '#7f849c';
      emptyProg.textContent = L('orbs.prog_empty');
      progCard.appendChild(emptyProg);
    } else {
      activeProgOrbs.forEach((pOrb, pIdx) => {
        const rep = (typeof replayOrbSteps === 'function') ? replayOrbSteps(pOrb) : null;
        const subBox = document.createElement('div');
        subBox.className = 'orb-list-subbox';
        subBox.appendChild(buildOrbSummaryHeader(
          pOrb,
          rep?.summary || {},
          '',
          () => {
            openOrbViewer(pOrb, { sourceType: 'progress', index: pIdx, fileName: activeProgName });
            renderEditor();
          },
          () => _exportSingleOrbFile(pOrb),
          async () => {
            if (await showConfirmDialog(L('orbs.confirm_del_prog'), { danger: true })) {
              if (typeof removeProgressOrbAt === 'function') removeProgressOrbAt(activeProgData, pIdx);
              else activeProgOrbs.splice(pIdx, 1);
              if (typeof updateProgressStatusBadge === 'function') updateProgressStatusBadge();
              renderEditor();
            }
          }
        ));
        progCard.appendChild(subBox);
      });
    }
    area.appendChild(progCard);
  }

  // ------------------------------------------
  // 卡片 3：目前主存檔・地圖現場漂浮寶珠
  // ------------------------------------------
  if (!saveData || !saveData.heroines || Object.keys(saveData.heroines).length === 0) return;
  const orbs = Array.isArray(saveData.orbs) ? saveData.orbs : [];

  const topCard = document.createElement('div');
  topCard.className = 'card';
  topCard.style.marginBottom = '14px';

  const h3 = document.createElement('h3');
  const h3Span = document.createElement('span');
  h3Span.textContent = L('orbs.map_title', { n: orbs.length });
  h3.appendChild(h3Span);

  const btnBar = document.createElement('div');
  btnBar.style.cssText = 'display:flex; gap:8px; flex-wrap:wrap;';

  const importInput = document.createElement('input');
  importInput.type = 'file';
  importInput.accept = '.json';
  importInput.multiple = true;
  importInput.style.display = 'none';
  importInput.onchange = (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    _readFilesAsJsonBatch(files, (validItems) => {
      let addedCount = 0;
      validItems.forEach(({ parsed }) => {
        const listToAdd = Array.isArray(parsed) ? parsed : (Array.isArray(parsed.orbs) ? parsed.orbs : [parsed]);
        listToAdd.forEach(orbObj => {
          if (orbObj && orbObj.heroine && Array.isArray(orbObj.steps)) {
            if (!Array.isArray(saveData.orbs)) saveData.orbs = [];
            if (!saveData.flags) saveData.flags = {};
            saveData.flags.orb_seq = (saveData.flags.orb_seq || 10) + 1;
            orbObj.id = `orb${saveData.flags.orb_seq}`;
            saveData.orbs.push(orbObj);
            addedCount++;
          }
        });
      });
      if (addedCount > 0) {
        showToast(L('orbs.alert_import_ok', { n: addedCount }), { type: 'success' });
        notifyDataChanged();
      } else {
        showToast(L('orbs.alert_import_fail'), { type: 'warn' });
      }
    });
    e.target.value = '';
  };

  const importBtn = document.createElement('button');
  importBtn.type = 'button';
  importBtn.className = 'small-btn';
  importBtn.textContent = L('orbs.btn_import');
  importBtn.onclick = () => importInput.click();

  const clearBtn = document.createElement('button');
  clearBtn.type = 'button';
  clearBtn.className = 'danger-btn';
  clearBtn.textContent = L('orbs.btn_clear_map');
  clearBtn.disabled = orbs.length === 0;
  clearBtn.onclick = async () => {
    if (orbs.length === 0) return;
    if (await showConfirmDialog(L('orbs.confirm_clear_map', { n: orbs.length }), { danger: true })) {
      saveData.orbs = [];
      notifyDataChanged();
    }
  };

  btnBar.append(importInput, importBtn, clearBtn);
  h3.appendChild(btnBar);
  topCard.appendChild(h3);
  area.appendChild(topCard);

  if (orbs.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'card';
    empty.style.color = '#7f849c';
    empty.textContent = L('orbs.map_empty');
    area.appendChild(empty);
    return;
  }

  orbs.forEach((orb, idx) => {
    const rep = (typeof replayOrbSteps === 'function') ? replayOrbSteps(orb) : null;
    const card = document.createElement('div');
    card.className = 'card';
    card.style.marginBottom = '12px';

    card.appendChild(buildOrbSummaryHeader(
      orb,
      rep?.summary || {},
      '',
      () => {
        openOrbViewer(orb, { sourceType: 'map', index: idx, fileName: '' });
        renderEditor();
      },
      () => _exportSingleOrbFile(orb),
      () => {
        orbs.splice(idx, 1);
        notifyDataChanged();
      }
    ));
    area.appendChild(card);
  });
}

function buildOrbSummaryHeader(orb, summary, fileNameLabel, onOpenView, onExportSingle, onDelete) {
  const { hName, mName, heroColorCls } = _resolveOrbDisplayNames(orb);
  const s = summary || {};
  const stepCount = s.totalSteps ?? (Array.isArray(orb.steps) ? orb.steps.length : 0);
  const resultLine = s.resultLine || extractOrbResultLine(orb);
  const timeRange = _formatOrbTimeRange(orb, s);
  const relBadge = _formatOrbRelationBadge(s.relCode, s.relLabel);

  const header = document.createElement('div');
  header.className = 'orb-summary-row';

  const leftInfo = document.createElement('div');
  leftInfo.className = 'orb-summary-main';

  // 第 1 列：日期時段 ＋ 角色組合 ＋ 當時關係 ＋ 當次懷孕／非合意／被偷窺徽章 ＋ 檔名
  const topLine = document.createElement('div');
  topLine.className = 'orb-summary-topline';

  const dayBadge = document.createElement('span');
  dayBadge.className = 'badge-day';
  dayBadge.textContent = `Day ${orb.day ?? '?'}${timeRange ? ` · ${timeRange}` : ''}`;
  topLine.appendChild(dayBadge);

  const pairEl = document.createElement('span');
  _appendOrbPairNodes(pairEl, orb, s);
  topLine.appendChild(pairEl);

  if (s.isHarem) {
    const hTag = document.createElement('span');
    hTag.className = 'mini-tag orb-harem-tag';
    const totalP = (Array.isArray(s.members) && s.members.length > 0 ? s.members.length : 2) + 1;
    hTag.textContent = _orbL('orbs.badge.harem', '👑 {n}P 後宮', { n: totalP });
    topLine.appendChild(hTag);
  }

  if (s.isDraft) {
    const drTag = document.createElement('span');
    drTag.className = 'mini-tag orb-draft-tag';
    drTag.textContent = _orbL('orbs.badge.draft', '⏳ 進行中草稿');
    topLine.appendChild(drTag);
  }

  if (relBadge) {
    const rb = document.createElement('span');
    rb.className = `rel-badge ${relBadge.cls}`;
    rb.style.marginBottom = '0';
    rb.textContent = relBadge.text;
    topLine.appendChild(rb);
  }

  if (s.defloration) {
    const dTag = document.createElement('span');
    dTag.className = 'mini-tag orb-defloration-tag';
    dTag.textContent = _orbL('orbs.badge.defloration', '🔴 破處');
    topLine.appendChild(dTag);
  }

  if (s.conceived) {
    const cTag = document.createElement('span');
    cTag.className = 'mini-tag orb-conceived-tag';
    cTag.textContent = _orbL('orbs.badge.conceived', '🤰 當次懷孕');
    if (s.conceivedBy) {
      cTag.title = `${_orbL('orbs.badge.conceived_by', '受孕對象')}: ${typeof getShortActorLabel === 'function' ? getShortActorLabel(s.conceivedBy) : s.conceivedBy}`;
    }
    topLine.appendChild(cTag);
  }

  if (s.cheating) {
    const chTag = document.createElement('span');
    chTag.className = 'mini-tag orb-cheating-tag';
    chTag.textContent = _orbL('orbs.badge.cheating', '💔 出軌');
    topLine.appendChild(chTag);
  }

  if (s.lent) {
    const lTag = document.createElement('span');
    lTag.className = 'mini-tag orb-lent-tag';
    const lvLoc = s.loanLevel && typeof L === 'function' ? L(`side.field.lend_level.${s.loanLevel}`) : '';
    const lvTxt = (lvLoc && lvLoc !== `side.field.lend_level.${s.loanLevel}`) ? ` (${lvLoc})` : '';
    lTag.textContent = `${_orbL('orbs.badge.lent', '🤝 出借')}${lvTxt}`;
    topLine.appendChild(lTag);
  }

  if (s.paid) {
    const pTag = document.createElement('span');
    pTag.className = 'mini-tag warn';
    pTag.textContent = _orbL('orbs.badge.paid', '💰 金錢交易');
    topLine.appendChild(pTag);
  }

  if (s.payBody) {
    const pbTag = document.createElement('span');
    pbTag.className = 'mini-tag warn';
    pbTag.textContent = _orbL('orbs.badge.pay_body', '💳 以身抵債');
    topLine.appendChild(pbTag);
  }

  if (s.noncon || s.nonconKind) {
    const ncTag = document.createElement('span');
    ncTag.className = 'mini-tag warn';
    ncTag.textContent = _formatOrbNonconKindLabel(s.nonconKind);
    topLine.appendChild(ncTag);
  }

  if (s.watched || getOrbWatched(orb)) {
    const wtTag = document.createElement('span');
    wtTag.className = 'mini-tag warn';
    wtTag.textContent = `👁️ ${_orbL('orbs.viewer.badge_watched', '被偷窺')}`;
    topLine.appendChild(wtTag);
  }

  if (fileNameLabel) {
    const fnCode = document.createElement('code');
    fnCode.className = 'orb-file-code';
    fnCode.textContent = fileNameLabel;
    topLine.appendChild(fnCode);
  }
  leftInfo.appendChild(topLine);

  // 第 2 列：結算滿足度 % & satisfaction ＋ 地點 ＋ 高潮／昏厥／步數（完全移除累計快感！）
  const metricLine = document.createElement('div');
  metricLine.className = 'orb-summary-metrics';

  const satTag = document.createElement('span');
  const pctVal = Number(s.finalPct) || 0;
  const satTone = pctVal >= 2000 ? 'orb-pct-high' : (pctVal >= 1000 ? 'orb-pct-great' : 'info');
  satTag.className = `mini-tag ${satTone}`;
  satTag.textContent = s.isHarem
    ? _orbL('orbs.summary.sat_pill_harem', '✨ 最高滿足度 {pct}%（{sat}）', { pct: pctVal, sat: s.finalSatisfaction ?? 0 })
    : _orbL('orbs.summary.sat_pill', '✨ 滿足度 {pct}%（{sat}）', { pct: pctVal, sat: s.finalSatisfaction ?? 0 });
  metricLine.appendChild(satTag);

  const metaTxt = document.createElement('span');
  metaTxt.className = 'orb-summary-meta';
  const placeInfo = _formatOrbPlaceInfo(orb);
  if (placeInfo.tip) metaTxt.title = placeInfo.tip;
  metaTxt.textContent = _orbL('orbs.summary.meta_v2', '📍 {place} ｜ 高潮 {orgasms} 次 ｜ 昏厥 {faints} 次 ｜ 共 {steps} 步', {
    place: placeInfo.text,
    orgasms: s.orgasms ?? orb.orgasms ?? 0,
    faints: s.faints ?? orb.faints ?? 0,
    steps: stepCount
  });
  metricLine.appendChild(metaTxt);
  if (Array.isArray(s.positionsUsed) && s.positionsUsed.length > 0) {
    const posTag = document.createElement('span');
    posTag.className = 'mini-tag orb-pos-tag';
    posTag.textContent = `🔄 ${s.positionsUsed.map(_formatOrbPositionLabel).join(' → ')}`;
    metricLine.appendChild(posTag);
  }
  leftInfo.appendChild(metricLine);

  if (resultLine) {
    const resTag = document.createElement('div');
    resTag.className = 'orb-summary-result';
    resTag.textContent = `💬 ${resultLine}`;
    leftInfo.appendChild(resTag);
  }

  const actions = document.createElement('div');
  actions.className = 'orb-summary-actions';

  const viewBtn = document.createElement('button');
  viewBtn.type = 'button';
  viewBtn.className = 'small-btn';
  viewBtn.textContent = _orbL('orbs.btn_view', '🎞️ 檢視影格');
  viewBtn.onclick = onOpenView;

  const expBtn = document.createElement('button');
  expBtn.type = 'button';
  expBtn.className = 'small-btn secondary';
  expBtn.textContent = L('orbs.btn_export_one');
  expBtn.onclick = onExportSingle;

  const delBtn = document.createElement('button');
  delBtn.type = 'button';
  delBtn.className = 'danger-btn';
  delBtn.textContent = L('common.btn_delete');
  delBtn.onclick = onDelete;

  actions.append(viewBtn, expBtn, delBtn);
  header.append(leftInfo, actions);
  return header;
}

// ==========================================
// 視角 B：🎞️ 記憶寶珠專注檢視頁（全寬、零干擾）
// ==========================================
function renderOrbFocusViewer(area) {
  const act = _orbViewerState.active;
  const orb = act.orb;
  const replay = (typeof replayOrbSteps === 'function')
    ? replayOrbSteps(orb)
    : { ok: false, frames: [], totalSteps: 0, summary: {}, eventCounts: {}, maxPct: 0 };
  const chartData = (typeof buildOrbChartSeries === 'function')
    ? buildOrbChartSeries(replay)
    : { ok: false, totalSteps: 0, series: {}, keyMarkers: [], stepSnapshots: [] };
  const sum = replay.summary || {};
  const { heroId, hName, mName, heroColorCls } = _resolveOrbDisplayNames(orb);
  const curLang = (typeof CURRENT_LANG_CODE === 'string') ? CURRENT_LANG_CODE : '';
  if (curLang && _orbViewerState.lastLangCode !== curLang) {
    _orbViewerState.lastLangCode = curLang;
    const tgtId = _orbViewerState.heroReplaceTargetId || heroId;
    if (tgtId && typeof getHeroineName === 'function') {
      _orbViewerState.heroToFull = getHeroineName(tgtId, false) || '';
      _orbViewerState.heroToShort = getHeroineName(tgtId, true) || '';
    }
  }
  const timeRange = _formatOrbTimeRange(orb, sum);
  const relBadge = _formatOrbRelationBadge(sum.relCode, sum.relLabel);

  const wrap = document.createElement('div');
  wrap.className = 'orb-viewer-wrap';

  // ------------------------------------------
  // 1) 極簡頂部導覽與唯讀摘要條
  // ------------------------------------------
  const topCard = document.createElement('div');
  topCard.className = 'card orb-viewer-header-card';

  const topBar = document.createElement('div');
  topBar.className = 'orb-viewer-topbar';

  const leftNav = document.createElement('div');
  leftNav.className = 'orb-viewer-title-grp';

  const backBtn = document.createElement('button');
  backBtn.type = 'button';
  backBtn.className = 'small-btn secondary';
  backBtn.textContent = _orbL('orbs.viewer.btn_back', '← 返回列表');
  backBtn.onclick = () => {
    closeOrbViewer();
    renderEditor();
  };
  leftNav.appendChild(backBtn);

  const srcTag = document.createElement('span');
  srcTag.className = 'mini-tag info';
  if (act.sourceType === 'pool' || act.sourceType === 'single') {
    srcTag.textContent = `💎 ${act.fileName || _orbL('orbs.viewer.src_single', '獨立寶珠')}`;
  } else if (act.sourceType === 'progress') {
    srcTag.textContent = `📦 ${act.fileName || _orbL('orbs.viewer.src_progress', 'progress.json')}`;
  } else {
    srcTag.textContent = `🗺️ ${_orbL('orbs.viewer.src_map', '地圖現場')}`;
  }
  leftNav.appendChild(srcTag);

  const titleEl = document.createElement('div');
  titleEl.className = 'orb-viewer-main-title';
  const daySp = document.createElement('span');
  daySp.className = 'badge-day';
  daySp.textContent = `Day ${orb.day ?? '?'}${timeRange ? ` · ${timeRange}` : ''}`;
  titleEl.appendChild(daySp);
  _appendOrbPairNodes(titleEl, orb, sum);
  if (sum.isHarem) {
    const hBadge = document.createElement('span');
    hBadge.className = 'mini-tag orb-harem-tag';
    const totalP = (Array.isArray(sum.members) && sum.members.length > 0 ? sum.members.length : 2) + 1;
    hBadge.textContent = _orbL('orbs.badge.harem', '👑 {n}P 後宮', { n: totalP });
    titleEl.appendChild(hBadge);
  }
  if (sum.isDraft) {
    const drBadge = document.createElement('span');
    drBadge.className = 'mini-tag orb-draft-tag';
    drBadge.textContent = _orbL('orbs.badge.draft', '⏳ 進行中草稿');
    titleEl.appendChild(drBadge);
  }
  if (relBadge) {
    const rb = document.createElement('span');
    rb.className = `rel-badge ${relBadge.cls}`;
    rb.style.marginBottom = '0';
    rb.textContent = relBadge.text;
    titleEl.appendChild(rb);
  }
  const placeSp = document.createElement('span');
  placeSp.className = 'orb-viewer-place';
  const viewerPlaceInfo = _formatOrbPlaceInfo(orb);
  placeSp.textContent = `📍 ${viewerPlaceInfo.text}`;
  if (viewerPlaceInfo.tip) placeSp.title = viewerPlaceInfo.tip;
  titleEl.appendChild(placeSp);
  leftNav.appendChild(titleEl);

  const rightActs = document.createElement('div');
  rightActs.className = 'orb-viewer-actions';

  const drawerBtn = document.createElement('button');
  drawerBtn.type = 'button';
  drawerBtn.className = `small-btn ${(_orbViewerState.drawerOpen || _orbViewerState.editLinesMode) ? 'info-btn' : 'secondary'}`;
  drawerBtn.textContent = _orbL('orbs.viewer.btn_drawer', '✏️ 代入與台詞工具');
  drawerBtn.onclick = () => {
    _orbViewerState.drawerOpen = !_orbViewerState.drawerOpen;
    renderEditor();
  };

  const exportBtn = document.createElement('button');
  exportBtn.type = 'button';
  exportBtn.className = 'small-btn';
  exportBtn.textContent = (act.sourceType === 'pool' || act.sourceType === 'single') ? L('orbs.btn_export_single_ext') : L('orbs.btn_export_one');
  exportBtn.onclick = () => _exportSingleOrbFile(orb, (act.sourceType === 'pool' || act.sourceType === 'single') ? act.fileName : '');

  rightActs.append(drawerBtn, exportBtn);
  topBar.append(leftNav, rightActs);
  topCard.appendChild(topBar);

  // 唯讀核心統計徽章列（改為滿足度 % 與 satisfaction ＋ 當次懷孕 ＋ 非合意細分）
  const statStrip = document.createElement('div');
  statStrip.className = 'orb-viewer-summary';
  const addStatPill = (txt, extraCls = '') => {
    const sp = document.createElement('span');
    sp.className = `mini-tag ${extraCls}`.trim();
    sp.textContent = txt;
    statStrip.appendChild(sp);
  };
  addStatPill(`🎞️ ${_orbL('orbs.viewer.stat_steps', '共 {n} 步', { n: replay.totalSteps })}`);
  const pctVal = Number(sum.finalPct) || 0;
  const satCls = pctVal >= 2000 ? 'orb-pct-high' : (pctVal >= 1000 ? 'orb-pct-great' : 'info');
  addStatPill(
    sum.isHarem
      ? _orbL('orbs.summary.sat_pill_harem', '✨ 最高滿足度 {pct}%（{sat}）', { pct: pctVal, sat: sum.finalSatisfaction ?? 0 })
      : _orbL('orbs.summary.sat_pill', '✨ 滿足度 {pct}%（{sat}）', { pct: pctVal, sat: sum.finalSatisfaction ?? 0 }),
    satCls
  );
  addStatPill(`💜 ${_orbL('orbs.viewer.stat_orgasms', '高潮 {n}', { n: sum.orgasms || 0 })}`);
  if ((sum.faints || 0) > 0) addStatPill(`⚡ ${_orbL('orbs.viewer.stat_faints', '昏厥 {n}', { n: sum.faints })}`, 'warn');
  if ((sum.edges || 0) > 0) addStatPill(`🔵 ${_orbL('orbs.viewer.stat_edges', '寸止 {n}', { n: sum.edges })}`);
  if ((sum.cumInside || 0) > 0) addStatPill(`🩷 ${_orbL('orbs.viewer.stat_cum_in', '內射 {n}', { n: sum.cumInside })}`, 'warn');
  if ((sum.cumOutside || 0) > 0) addStatPill(`🟡 ${_orbL('orbs.viewer.stat_cum_out', '外射 {n}', { n: sum.cumOutside })}`);
  if (Array.isArray(sum.positionsUsed) && sum.positionsUsed.length > 0) {
    addStatPill(`🔄 ${sum.positionsUsed.map(_formatOrbPositionLabel).join(' → ')}`);
  }
  if (sum.defloration) {
    addStatPill(_orbL('orbs.badge.defloration', '🔴 破處'), 'orb-defloration-tag');
  }
  if (sum.conceived) {
    addStatPill(_orbL('orbs.badge.conceived', '🤰 當次懷孕'), 'orb-conceived-tag');
  }
  if (sum.cheating) {
    addStatPill(_orbL('orbs.badge.cheating', '💔 出軌'), 'orb-cheating-tag');
  }
  if (sum.lent) {
    const lvLoc = sum.loanLevel && typeof L === 'function' ? L(`side.field.lend_level.${sum.loanLevel}`) : '';
    const lvTxt = (lvLoc && lvLoc !== `side.field.lend_level.${sum.loanLevel}`) ? ` (${lvLoc})` : '';
    addStatPill(`${_orbL('orbs.badge.lent', '🤝 出借')}${lvTxt}`, 'orb-lent-tag');
  }
  if (sum.paid) {
    addStatPill(_orbL('orbs.badge.paid', '💰 金錢交易'), 'warn');
  }
  if (sum.payBody) {
    addStatPill(_orbL('orbs.badge.pay_body', '💳 以身抵債'), 'warn');
  }
  if (sum.noncon || sum.nonconKind) {
    addStatPill(_formatOrbNonconKindLabel(sum.nonconKind), 'warn');
  }
  if (sum.watched) {
    addStatPill(`👁️ ${_orbL('orbs.viewer.badge_watched', '被偷窺')}`, 'warn');
  }
  if (sum.surpassNote) {
    addStatPill(_orbL('orbs.viewer.surpass_badge', '🏆 {text}', { text: sum.surpassNote }), 'info');
  }
  topCard.appendChild(statStrip);

  if (sum.resultLine && !sum.isHarem) {
    const resBanner = document.createElement('div');
    resBanner.className = 'orb-result-strip';
    resBanner.textContent = L('orbs.result_banner', { text: sum.resultLine });
    topCard.appendChild(resBanner);
  }

  if (sum.isHarem && Array.isArray(sum.perMemberSummary) && sum.perMemberSummary.length > 0) {
    topCard.appendChild(_buildOrbHaremMembersCard(orb, sum));
  }

  if (_orbViewerState.drawerOpen) {
    topCard.appendChild(_buildOrbImmersionDrawer(orb, act.sourceType));
  }

  wrap.appendChild(topCard);

  // 2) 雙軸互動 SVG 折線圖卡片
  let jumpToStepFn = null;
  const chartCard = _buildOrbChartCard(orb, chartData, replay, (stepIdx) => {
    if (typeof jumpToStepFn === 'function') jumpToStepFn(stepIdx);
  });
  wrap.appendChild(chartCard);

  // 3) 逐步影格時間軸卡片
  const timelineObj = _buildOrbTimelineCard(orb, replay, act.sourceType);
  jumpToStepFn = timelineObj.jumpToStep;
  wrap.appendChild(timelineObj.card);

  area.appendChild(wrap);

  if (_orbShouldScrollTop) {
    _orbShouldScrollTop = false;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
}

// ==========================================
// 多人後宮逐人結算卡片（僅於多人寶珠顯示）
// ==========================================
function _buildOrbHaremMembersCard(orb, summary) {
  const box = document.createElement('div');
  box.className = 'orb-harem-members-card';

  const title = document.createElement('div');
  title.className = 'orb-harem-members-title';
  title.textContent = _orbL('orbs.harem.per_member_title', '👑 逐人結算摘要（共 {n} 位參與女角）', {
    n: summary.perMemberSummary.length
  });
  box.appendChild(title);

  const grid = document.createElement('div');
  grid.className = 'orb-harem-members-grid';

  summary.perMemberSummary.forEach(m => {
    const mCard = document.createElement('div');
    mCard.className = `orb-harem-member-card ${m.aborted ? 'is-aborted' : ''} ${!m.didInsert ? 'is-no-insert' : ''}`.trim();

    const mHead = document.createElement('div');
    mHead.className = 'orb-harem-member-head';

    const nm = document.createElement('strong');
    const cls = (typeof getHeroColorClass === 'function') ? getHeroColorClass(m.id) : '';
    if (cls) nm.className = cls;
    nm.textContent = `🎀 ${_resolveOrbHeroLabel(m.id, orb)}`;
    mHead.appendChild(nm);

    const statusTag = document.createElement('span');
    if (summary.isDraft) {
      statusTag.className = 'mini-tag orb-draft-tag';
      statusTag.textContent = _orbL('orbs.harem.status_draft', '⏳ 進行中');
    } else if (m.aborted) {
      statusTag.className = 'mini-tag warn';
      statusTag.textContent = _orbL('orbs.harem.status_aborted', '⛔ 中途未結算');
    } else if (!m.didInsert) {
      statusTag.className = 'mini-tag';
      statusTag.textContent = _orbL('orbs.harem.status_no_insert', '🚫 未插入');
    } else {
      statusTag.className = 'mini-tag info';
      statusTag.textContent = _orbL('orbs.harem.status_settled', '✅ 已結算');
    }
    mHead.appendChild(statusTag);

    if (m.conceived) {
      const cTag = document.createElement('span');
      cTag.className = 'mini-tag orb-conceived-tag';
      cTag.textContent = _orbL('orbs.badge.conceived', '🤰 當次懷孕');
      mHead.appendChild(cTag);
    }
    mCard.appendChild(mHead);

    const mStats = document.createElement('div');
    mStats.className = 'orb-harem-member-stats';

    const satSp = document.createElement('span');
    const satCls = m.pct >= 1000 ? 'orb-pct-great' : 'info';
    satSp.className = `mini-tag ${satCls}`;
    satSp.textContent = _orbL('orbs.summary.sat_pill', '✨ 滿足度 {pct}%（{sat}）', {
      pct: m.pct || 0,
      sat: m.satisfaction || 0
    });
    mStats.appendChild(satSp);

    const addPill = (txt, extra = '') => {
      const sp = document.createElement('span');
      sp.className = `mini-tag ${extra}`.trim();
      sp.textContent = txt;
      mStats.appendChild(sp);
    };
    addPill(`💜 ${_orbL('orbs.viewer.stat_orgasms', '高潮 {n}', { n: m.orgasms || 0 })}`);
    if ((m.faints || 0) > 0) addPill(`⚡ ${_orbL('orbs.viewer.stat_faints', '昏厥 {n}', { n: m.faints })}`, 'warn');
    if ((m.cumInside || 0) > 0) addPill(`🩷 ${_orbL('orbs.viewer.stat_cum_in', '內射 {n}', { n: m.cumInside })}`, 'warn');
    if ((m.cumOutside || 0) > 0) addPill(`🟡 ${_orbL('orbs.viewer.stat_cum_out', '外射 {n}', { n: m.cumOutside })}`);
    if (m.face) addPill(`${_orbL('orbs.timeline.face_lbl', '表情')}: ${_formatOrbFaceLabel(m.face)}`);
    mCard.appendChild(mStats);

    if (m.resultLine) {
      const rDiv = document.createElement('div');
      rDiv.className = 'orb-harem-member-result';
      rDiv.textContent = `💬 ${m.resultLine}`;
      mCard.appendChild(rDiv);
    }

    grid.appendChild(mCard);
  });

  box.appendChild(grid);
  return box;
}

// ==========================================
// 代入與台詞工具抽屜（預設收合）
// ==========================================
function _buildOrbImmersionDrawer(orb, sourceType) {
  const box = document.createElement('div');
  box.className = 'orb-immersion-drawer';

  const hint = document.createElement('div');
  hint.className = 'orb-drawer-hint';
  hint.textContent = _orbL('orbs.viewer.drawer_hint', '💡 僅針對此顆寶珠進行角色名替換或台詞潤飾（不影響遊戲內重播邏輯，修改後可匯出寶珠或主存檔）。');
  box.appendChild(hint);

  const repRow = document.createElement('div');
  repRow.className = 'orb-drawer-row';

  const repLbl = document.createElement('span');
  repLbl.style.cssText = 'color:#89b4fa; font-weight:bold;';
  repLbl.textContent = L('orbs.lbl_replace_name');

  const oldInp = document.createElement('input');
  oldInp.type = 'text';
  oldInp.className = 'w-sel-sm';
  oldInp.placeholder = L('orbs.ph_old_name');
  oldInp.value = _orbViewerState.replaceFrom;
  oldInp.oninput = (e) => { _orbViewerState.replaceFrom = e.target.value; };

  const arrow = document.createElement('span');
  arrow.textContent = '➔';

  const newInp = document.createElement('input');
  newInp.type = 'text';
  newInp.className = 'w-sel-sm';
  newInp.placeholder = L('orbs.ph_new_name');
  newInp.value = _orbViewerState.replaceTo;
  newInp.oninput = (e) => { _orbViewerState.replaceTo = e.target.value; };

  const syncLbl = document.createElement('label');
  syncLbl.className = 'graph-inline-check';
  const syncChk = document.createElement('input');
  syncChk.type = 'checkbox';
  syncChk.checked = _orbViewerState.replaceSyncMeta;
  syncChk.onchange = (e) => { _orbViewerState.replaceSyncMeta = e.target.checked; };
  const syncSpan = document.createElement('span');
  syncSpan.textContent = _orbL('orbs.viewer.sync_meta_names', '同步更新列表稱呼與地點');
  syncLbl.append(syncChk, syncSpan);

  const repBtn = document.createElement('button');
  repBtn.type = 'button';
  repBtn.className = 'small-btn';
  repBtn.textContent = L('orbs.btn_replace');
  repBtn.onclick = () => {
    const oVal = oldInp.value.trim();
    const nVal = newInp.value.trim();
    if (!oVal || !nVal) {
      _orbViewerState.replaceFeedback = { kind: 'warn', msg: L('orbs.alert_replace_empty') };
      renderEditor();
      return;
    }
    const res = (typeof replaceOrbCharacterName === 'function')
      ? replaceOrbCharacterName(orb, oVal, nVal, _orbViewerState.replaceSyncMeta)
      : { ok: false, replacedLines: 0, replacedMetaFields: 0 };
    if (!res.ok) {
      _orbViewerState.replaceFeedback = {
        kind: 'warn',
        msg: _orbL('orbs.viewer.replace_none', '找不到包含「{oldVal}」的台詞或稱呼。', { oldVal: oVal })
      };
      renderEditor();
      return;
    }
    _orbViewerState.replaceFrom = nVal;
    _orbViewerState.replaceTo = '';
    _orbViewerState.replaceFeedback = {
      kind: 'ok',
      msg: _orbL('orbs.viewer.replace_ok_detail', '✅ 已將「{oldVal}」替換為「{newVal}」（更新 {lines} 句台詞、{meta} 處摘要稱呼）。', {
        oldVal: oVal,
        newVal: nVal,
        lines: res.replacedLines,
        meta: res.replacedMetaFields
      })
    };
    _triggerOrbSourceMutation(sourceType);
  };

  repRow.append(repLbl, oldInp, arrow, newInp, syncLbl, repBtn);
  box.appendChild(repRow);

  // 女角名稱替換列（多人寶珠支援切換成員或一鍵轉換全員；全名優先、簡稱其次防半截殘名）
  const allHeroVariants = (typeof detectOrbAllHeroineVariants === 'function')
    ? detectOrbAllHeroineVariants(orb)
    : [];
  if (allHeroVariants.length > 1) {
    const pickerRow = document.createElement('div');
    pickerRow.className = 'orb-drawer-row orb-drawer-hero-picker';

    const pLbl = document.createElement('span');
    pLbl.style.cssText = 'color:#cba6f7; font-weight:bold;';
    pLbl.textContent = _orbL('orbs.viewer.lbl_harem_hero_pick', '👑 選擇參與女角：');
    pickerRow.appendChild(pLbl);

    const curTarget = _orbViewerState.heroReplaceTargetId || allHeroVariants[0].heroId;
    allHeroVariants.forEach(v => {
      const pb = document.createElement('button');
      pb.type = 'button';
      pb.className = `pill ${curTarget === v.heroId ? 'selected' : ''}`;
      pb.textContent = `🎀 ${_resolveOrbHeroLabel(v.heroId, orb)}`;
      pb.onclick = () => {
        _applyOrbHeroReplaceTarget(orb, v.heroId);
        renderEditor();
      };
      pickerRow.appendChild(pb);
    });

    const convAllBtn = document.createElement('button');
    convAllBtn.type = 'button';
    convAllBtn.className = 'small-btn purple-btn';
    convAllBtn.textContent = _orbL('orbs.viewer.btn_replace_all_heroes', '⚡ 一鍵轉換全體參與女角為目前語系');
    convAllBtn.onclick = () => {
      let totalLines = 0;
      let totalMeta = 0;
      let anyChanged = false;
      allHeroVariants.forEach(v => {
        const tFull = (v.heroId && typeof getHeroineName === 'function') ? getHeroineName(v.heroId, false) : '';
        const tShort = (v.heroId && typeof getHeroineName === 'function') ? getHeroineName(v.heroId, true) : '';
        if (typeof replaceOrbHeroineNamePair === 'function') {
          const r = replaceOrbHeroineNamePair(orb, {
            fromFull: v.full || '',
            toFull: tFull || '',
            fromShort: v.short || '',
            toShort: tShort || '',
            syncMetaNames: _orbViewerState.replaceSyncMeta
          });
          if (r.ok) {
            anyChanged = true;
            totalLines += r.replacedLines;
            totalMeta += r.replacedMetaFields;
          }
        }
      });
      if (!anyChanged) {
        _orbViewerState.replaceFeedback = {
          kind: 'warn',
          msg: _orbL('orbs.viewer.hero_replace_same', '女角全名與簡稱皆未變動（或尚未填入對應名稱）。')
        };
        renderEditor();
        return;
      }
      _applyOrbHeroReplaceTarget(orb, _orbViewerState.heroReplaceTargetId || allHeroVariants[0].heroId);
      _orbViewerState.replaceFeedback = {
        kind: 'ok',
        msg: _orbL('orbs.viewer.hero_replace_all_ok', '✅ 已完成全體 {n} 位女角名稱轉換（更新 {lines} 句台詞、{meta} 處摘要稱呼）。', {
          n: allHeroVariants.length,
          lines: totalLines,
          meta: totalMeta
        })
      };
      _triggerOrbSourceMutation(sourceType);
    };
    pickerRow.appendChild(convAllBtn);
    box.appendChild(pickerRow);
  }

  const heroRow = document.createElement('div');
  heroRow.className = 'orb-drawer-row orb-drawer-hero-row';

  const heroLbl = document.createElement('span');
  heroLbl.style.cssText = 'color:#f5c2e7; font-weight:bold;';
  heroLbl.textContent = _orbL('orbs.viewer.lbl_replace_hero', '🎀 女角台詞名稱轉換：');

  const fullTag = document.createElement('span');
  fullTag.className = 'orb-drawer-sub-lbl';
  fullTag.textContent = _orbL('orbs.viewer.lbl_hero_full', '全名');

  const hfFromInp = document.createElement('input');
  hfFromInp.type = 'text';
  hfFromInp.className = 'w-sel-sm';
  hfFromInp.placeholder = _orbL('orbs.viewer.ph_hero_full_from', '原全名（選填）');
  hfFromInp.value = _orbViewerState.heroFromFull;
  hfFromInp.oninput = (e) => { _orbViewerState.heroFromFull = e.target.value; };

  const arrF = document.createElement('span');
  arrF.textContent = '➔';

  const hfToInp = document.createElement('input');
  hfToInp.type = 'text';
  hfToInp.className = 'w-sel-sm';
  hfToInp.placeholder = _orbL('orbs.viewer.ph_hero_full_to', '新全名');
  hfToInp.value = _orbViewerState.heroToFull;
  hfToInp.oninput = (e) => { _orbViewerState.heroToFull = e.target.value; };

  const shortTag = document.createElement('span');
  shortTag.className = 'orb-drawer-sub-lbl';
  shortTag.textContent = _orbL('orbs.viewer.lbl_hero_short', '簡稱');

  const hsFromInp = document.createElement('input');
  hsFromInp.type = 'text';
  hsFromInp.className = 'w-sel-xs';
  hsFromInp.placeholder = _orbL('orbs.viewer.ph_hero_short_from', '原簡稱');
  hsFromInp.value = _orbViewerState.heroFromShort;
  hsFromInp.oninput = (e) => { _orbViewerState.heroFromShort = e.target.value; };

  const arrS = document.createElement('span');
  arrS.textContent = '➔';

  const hsToInp = document.createElement('input');
  hsToInp.type = 'text';
  hsToInp.className = 'w-sel-xs';
  hsToInp.placeholder = _orbL('orbs.viewer.ph_hero_short_to', '新簡稱');
  hsToInp.value = _orbViewerState.heroToShort;
  hsToInp.oninput = (e) => { _orbViewerState.heroToShort = e.target.value; };

  const heroRepBtn = document.createElement('button');
  heroRepBtn.type = 'button';
  heroRepBtn.className = 'small-btn';
  heroRepBtn.textContent = _orbL('orbs.viewer.btn_replace_hero', '🎀 轉換女角名稱');
  const syncHeroRepBtnState = () => {
    const fF = hfFromInp.value.trim();
    const tF = hfToInp.value.trim();
    const fS = hsFromInp.value.trim();
    const tS = hsToInp.value.trim();
    const canConvert = Boolean((fF && tF && fF !== tF) || (fS && tS && fS !== tS));
    heroRepBtn.disabled = !canConvert;
  };
  [hfFromInp, hfToInp, hsFromInp, hsToInp].forEach(inp => {
    inp.addEventListener('input', syncHeroRepBtnState);
  });
  syncHeroRepBtnState();
  heroRepBtn.onclick = () => {
    const fFull = hfFromInp.value.trim();
    const tFull = hfToInp.value.trim();
    const fShort = hsFromInp.value.trim();
    const tShort = hsToInp.value.trim();
    const hasFullWork = Boolean(fFull && tFull && fFull !== tFull);
    const hasShortWork = Boolean(fShort && tShort && fShort !== tShort);
    if (!hasFullWork && !hasShortWork) {
      _orbViewerState.replaceFeedback = {
        kind: 'warn',
        msg: _orbL('orbs.viewer.hero_replace_same', '女角全名與簡稱皆未變動（或尚未填入對應名稱）。')
      };
      renderEditor();
      return;
    }
    const res = (typeof replaceOrbHeroineNamePair === 'function')
      ? replaceOrbHeroineNamePair(orb, {
          fromFull: fFull,
          toFull: tFull,
          fromShort: fShort,
          toShort: tShort,
          syncMetaNames: _orbViewerState.replaceSyncMeta
        })
      : { ok: false, replacedLines: 0, replacedMetaFields: 0 };
    if (!res.ok) {
      _orbViewerState.replaceFeedback = {
        kind: 'warn',
        msg: _orbL('orbs.viewer.hero_replace_none', '台詞中找不到相符的女角名稱。')
      };
      renderEditor();
      return;
    }
    if (hasFullWork) _orbViewerState.heroFromFull = tFull;
    if (hasShortWork) _orbViewerState.heroFromShort = tShort;
    _orbViewerState.replaceFeedback = {
      kind: 'ok',
      msg: _orbL('orbs.viewer.hero_replace_ok', '✅ 已完成女角名稱轉換（更新 {lines} 句台詞、{meta} 處摘要稱呼）。', {
        lines: res.replacedLines,
        meta: res.replacedMetaFields
      })
    };
    _triggerOrbSourceMutation(sourceType);
  };

  heroRow.append(heroLbl, fullTag, hfFromInp, arrF, hfToInp, shortTag, hsFromInp, arrS, hsToInp, heroRepBtn);
  box.appendChild(heroRow);

  if (_orbViewerState.replaceFeedback) {
    const fb = document.createElement('div');
    fb.className = `orb-drawer-feedback is-${_orbViewerState.replaceFeedback.kind}`;
    fb.textContent = _orbViewerState.replaceFeedback.msg;
    box.appendChild(fb);
  }

  const editRow = document.createElement('div');
  editRow.className = 'orb-drawer-row orb-drawer-edit-row';
  const editLbl = document.createElement('label');
  editLbl.className = 'graph-inline-check';
  const editChk = document.createElement('input');
  editChk.type = 'checkbox';
  editChk.checked = _orbViewerState.editLinesMode;
  editChk.onchange = (e) => {
    _orbViewerState.editLinesMode = e.target.checked;
    renderEditor();
  };
  const editTxt = document.createElement('span');
  editTxt.textContent = _orbL('orbs.viewer.edit_lines_toggle', '✏️ 啟用台詞文字微調模式（開啟後可於下方影格直接修改對白）');
  editLbl.append(editChk, editTxt);
  editRow.appendChild(editLbl);
  box.appendChild(editRow);

  return box;
}

// ==========================================
// 雙軸互動 SVG 折線圖（左軸 0~120 ｜ 右軸 0~3000%+ 滿足度 %）
// ==========================================
function _appendOrbMarkerSvg(svg, mkSvg, cx, cy, shape, fillColor, ringColor, scale = 1) {
  const r = 4.6 * scale;
  if (shape === 'diamond') {
    const d = (r + 1.1).toFixed(1);
    const pts = `${cx.toFixed(1)},${(cy - Number(d)).toFixed(1)} ${(cx + Number(d)).toFixed(1)},${cy.toFixed(1)} ${cx.toFixed(1)},${(cy + Number(d)).toFixed(1)} ${(cx - Number(d)).toFixed(1)},${cy.toFixed(1)}`;
    svg.appendChild(mkSvg('polygon', {
      points: pts,
      fill: fillColor,
      stroke: '#11111b',
      'stroke-width': '1.5',
      'pointer-events': 'none'
    }));
  } else if (shape === 'ring') {
    // 昏厥雙環標記：外圈鮮紅 ＋ 內圈亮黃，與高潮(紫菱)與寸止(青圓)徹底拉開辨識度
    svg.appendChild(mkSvg('circle', {
      cx: cx.toFixed(1), cy: cy.toFixed(1), r: (r + 2.0).toFixed(1),
      fill: 'none',
      stroke: ringColor || '#ff5c77',
      'stroke-width': '2',
      'pointer-events': 'none'
    }));
    svg.appendChild(mkSvg('circle', {
      cx: cx.toFixed(1), cy: cy.toFixed(1), r: (r * 0.85).toFixed(1),
      fill: fillColor,
      stroke: '#11111b',
      'stroke-width': '1.2',
      'pointer-events': 'none'
    }));
  } else if (shape === 'triangle') {
    const h = (r + 1.2);
    const pts = `${cx.toFixed(1)},${(cy - h).toFixed(1)} ${(cx + h).toFixed(1)},${(cy + h * 0.8).toFixed(1)} ${(cx - h).toFixed(1)},${(cy + h * 0.8).toFixed(1)}`;
    svg.appendChild(mkSvg('polygon', {
      points: pts,
      fill: fillColor,
      stroke: '#11111b',
      'stroke-width': '1.3',
      'pointer-events': 'none'
    }));
  } else {
    svg.appendChild(mkSvg('circle', {
      cx: cx.toFixed(1), cy: cy.toFixed(1), r: r.toFixed(1),
      fill: fillColor,
      stroke: '#11111b',
      'stroke-width': '1.5',
      'pointer-events': 'none'
    }));
  }
}

function _renderOrbChartGridAndAxes(svg, mkSvg, layout) {
  const { W, H, padL, padR, padT, plotW, plotH, N, isSatMode, leftMax, rightMax, xOf, yRight } = layout;

  // 淡灰低存在感滿足度面積漸層
  const defs = mkSvg('defs');
  const grad = mkSvg('linearGradient', { id: 'orbPctGrad', x1: '0', y1: '0', x2: '0', y2: '1' });
  grad.appendChild(mkSvg('stop', { offset: '0%', 'stop-color': '#9399b2', 'stop-opacity': '0.16' }));
  grad.appendChild(mkSvg('stop', { offset: '100%', 'stop-color': '#9399b2', 'stop-opacity': '0.01' }));
  defs.appendChild(grad);
  svg.appendChild(defs);

  // 水平格線（4 格等分：左軸 0/30/60/90/120 對齊右軸 0/500/1000/1500/2000% 或 0/80/160/240/320）
  const gridSteps = 4;
  for (let g = 0; g <= gridSteps; g++) {
    const frac = g / gridSteps;
    const y = padT + plotH - frac * plotH;
    svg.appendChild(mkSvg('line', {
      x1: padL, y1: y, x2: W - padR, y2: y,
      stroke: g === 0 ? '#45475a' : '#25263a',
      'stroke-width': g === 0 ? 1.2 : 1,
      'stroke-dasharray': g === 0 ? '' : '3 4'
    }));

    const lv = Math.round(frac * leftMax);
    const lTxt = mkSvg('text', {
      x: padL - 8, y: y + 4,
      'text-anchor': 'end', fill: '#a6adc8', 'font-size': '11'
    });
    lTxt.textContent = String(lv);
    svg.appendChild(lTxt);

    if (_orbViewerState.visibleSeries.pct) {
      const rv = Math.round(frac * rightMax);
      const rTxt = mkSvg('text', {
        x: W - padR + 8, y: y + 4,
        'text-anchor': 'start', fill: '#9399b2', 'font-size': '11'
      });
      rTxt.textContent = isSatMode ? String(rv) : `${rv}%`;
      svg.appendChild(rTxt);
    }
  }

  // pct 模式下於 1000%（遊戲「似乎非常滿足」門檻）加一條極淡暖金參考虛線
  if (_orbViewerState.visibleSeries.pct && !isSatMode && rightMax >= 1000) {
    const y1000 = yRight(1000);
    svg.appendChild(mkSvg('line', {
      x1: padL, y1: y1000, x2: W - padR, y2: y1000,
      stroke: '#f9e2af', 'stroke-opacity': rightMax === 1000 ? '0.22' : '0.32', 'stroke-width': '1.1',
      'stroke-dasharray': '6 4'
    }));
  }

  // 軸標題
  const leftTitle = mkSvg('text', { x: padL, y: 13, fill: '#a6adc8', 'font-size': '11', 'font-weight': 'bold' });
  leftTitle.textContent = _orbL('orbs.chart.axis_left', '即時數值 (0–120)');
  svg.appendChild(leftTitle);

  if (_orbViewerState.visibleSeries.pct) {
    const rightTitle = mkSvg('text', { x: W - padR, y: 13, 'text-anchor': 'end', fill: '#9399b2', 'font-size': '11', 'font-weight': 'bold' });
    rightTitle.textContent = isSatMode
      ? _orbL('orbs.chart.axis_right_sat', '滿足度值')
      : _orbL('orbs.chart.axis_right_pct', '滿足度 %');
    svg.appendChild(rightTitle);
  }

  // X 軸步數刻度
  const tickInterval = N <= 15 ? 1 : (N <= 35 ? 5 : (N <= 70 ? 10 : 15));
  for (let i = 0; i < N; i++) {
    if (i === 0 || i === N - 1 || (i + 1) % tickInterval === 0) {
      const x = xOf(i);
      const xTxt = mkSvg('text', {
        x, y: H - 8,
        'text-anchor': 'middle', fill: '#7f849c', 'font-size': '11'
      });
      xTxt.textContent = `S${i + 1}`;
      svg.appendChild(xTxt);
    }
  }
}

function _renderOrbChartAnnotations(svg, mkSvg, chartData, layout) {
  const { W, padL, padR, padT, plotH, xOf, posMarkers, showEvents, showPos, showSwap } = layout;

  // 後宮換人分隔虛線（淡紫長虛線）
  if (showSwap && Array.isArray(chartData.stepSnapshots)) {
    chartData.stepSnapshots.forEach(sn => {
      if (!sn.isSwapStep) return;
      const x = xOf(sn.step);
      svg.appendChild(mkSvg('line', {
        x1: x, y1: padT, x2: x, y2: padT + plotH,
        stroke: '#cba6f7',
        'stroke-opacity': '0.55',
        'stroke-width': '1.4',
        'stroke-dasharray': '5 3'
      }));
    });
  }

  // 體位切換標註（水藍虛線 ＋ 頂部精簡體位標籤，自動雙層錯開防重疊）
  if (showPos) {
    let lastLabelRight = -Infinity;
    let lane = 0;
    posMarkers.forEach(pm => {
      const x = xOf(pm.step);
      svg.appendChild(mkSvg('line', {
        x1: x, y1: padT, x2: x, y2: padT + plotH,
        stroke: '#89dceb',
        'stroke-opacity': '0.68',
        'stroke-width': '1.4',
        'stroke-dasharray': '4 3',
        'pointer-events': 'none'
      }));
      const posText = `🔄 ${_formatOrbPositionLabel(pm.toPos)}`;
      const estW = Math.max(46, posText.length * 8.5 + 14);
      const clampedX = Math.max(padL + estW / 2 + 2, Math.min(W - padR - estW / 2 - 2, x));
      const leftEdge = clampedX - estW / 2;
      if (leftEdge < lastLabelRight + 6) {
        lane = (lane + 1) % 2;
      } else {
        lane = 0;
      }
      lastLabelRight = clampedX + estW / 2;
      const tagY = lane === 0 ? (padT - 19) : (padT - 34);
      svg.appendChild(mkSvg('rect', {
        x: (clampedX - estW / 2).toFixed(1),
        y: tagY.toFixed(1),
        width: estW.toFixed(1),
        height: '15',
        rx: '4',
        fill: '#182433',
        stroke: '#89dceb',
        'stroke-opacity': '0.78',
        'stroke-width': '1',
        'pointer-events': 'none'
      }));
      const lblEl = mkSvg('text', {
        x: clampedX.toFixed(1),
        y: (tagY + 11).toFixed(1),
        'text-anchor': 'middle',
        fill: '#b5e8f7',
        'font-size': '10',
        'font-weight': 'bold',
        'pointer-events': 'none'
      });
      lblEl.textContent = posText;
      svg.appendChild(lblEl);
    });
  }

  // 關鍵事件背景極細垂線
  if (showEvents) {
    chartData.keyMarkers.forEach(mk => {
      const x = xOf(mk.step);
      svg.appendChild(mkSvg('line', {
        x1: x, y1: padT, x2: x, y2: padT + plotH,
        stroke: mk.ringColor || mk.color,
        'stroke-opacity': '0.22',
        'stroke-width': '1',
        'stroke-dasharray': '2 4'
      }));
    });
  }
}

function _renderOrbChartSeriesAndMarkers(svg, mkSvg, chartData, layout) {
  const { padT, plotH, N, isSatMode, rightSeriesArr, xOf, yLeft, yRight, chartMeta, showEvents } = layout;

  // 1) 右軸滿足度（pct% 或絕對 satisfaction，淡灰面積 ＋ 隱約淡灰線退居背景）
  if (_orbViewerState.visibleSeries.pct && rightSeriesArr.length > 0) {
    const pts = rightSeriesArr.map(pt => `${xOf(pt.step).toFixed(1)},${yRight(pt.val).toFixed(1)}`);
    if (N > 1) {
      const firstX = xOf(0).toFixed(1);
      const lastX = xOf(N - 1).toFixed(1);
      const baseY = (padT + plotH).toFixed(1);
      const areaPath = `M ${firstX},${baseY} L ${pts.join(' L ')} L ${lastX},${baseY} Z`;
      svg.appendChild(mkSvg('path', { d: areaPath, fill: 'url(#orbPctGrad)' }));
    }
    const m = chartMeta[isSatMode ? 'satisfaction' : 'pct'] || {};
    svg.appendChild(mkSvg('polyline', {
      points: pts.join(' '),
      fill: 'none',
      stroke: m.stroke || 'rgba(166, 173, 200, 0.62)',
      'stroke-width': String(m.width || 1.7),
      'stroke-linejoin': 'round',
      'stroke-linecap': 'round'
    }));
  }

  // 2) 左軸曲線（耐力／氣氛 ➔ 男方淡白細虛線 ➔ 女角亮粉紅主線置頂）
  ['ambience', 'endurance', 'arousal', 'meter'].forEach(sid => {
    if (!_orbViewerState.visibleSeries[sid]) return;
    const arr = chartData.series[sid] || [];
    if (arr.length === 0) return;
    const m = chartMeta[sid] || {};
    const pts = arr.map(pt => `${xOf(pt.step).toFixed(1)},${yLeft(pt.val).toFixed(1)}`).join(' ');
    svg.appendChild(mkSvg('polyline', {
      points: pts,
      fill: 'none',
      stroke: m.stroke || m.color || '#89b4fa',
      'stroke-width': String(m.width || 1.8),
      'stroke-dasharray': m.dash || '',
      'stroke-linejoin': 'round',
      'stroke-linecap': 'round'
    }));
  });

  // 3) 關鍵事件異色異形節點（寸止=青藍圓、高潮=紫菱、昏厥=黃芯紅環）
  if (showEvents) {
    const evTrackY = padT + plotH + 15;
    chartData.keyMarkers.forEach(mk => {
      const x = xOf(mk.step);
      let nodeY = yLeft(mk.meter);
      if (!_orbViewerState.visibleSeries.meter) {
        if (_orbViewerState.visibleSeries.pct) nodeY = yRight(isSatMode ? mk.satisfaction : mk.pct);
        else if (_orbViewerState.visibleSeries.arousal) nodeY = yLeft(mk.arousal);
      }
      _appendOrbMarkerSvg(svg, mkSvg, x, nodeY, mk.shape, mk.color, mk.ringColor, 1.0);
      _appendOrbMarkerSvg(svg, mkSvg, x, evTrackY, mk.shape, mk.color, mk.ringColor, 0.85);
    });
  }
}

function _attachOrbChartInteractions(svg, mkSvg, orb, chartData, layout, onStepClick) {
  const { padL, padT, plotW, plotH, N, isSatMode, xOf, yLeft, yRight } = layout;

  // 懸停準星線與圓環
  const hoverLine = mkSvg('line', {
    x1: 0, y1: padT, x2: 0, y2: padT + plotH,
    stroke: '#cdd6f4', 'stroke-width': '1.2', 'stroke-opacity': '0.65',
    'stroke-dasharray': '3 3',
    style: 'display:none; pointer-events:none;'
  });
  const hoverDot = mkSvg('circle', {
    cx: 0, cy: 0, r: '6',
    fill: '#ffffff', 'fill-opacity': '0.25',
    stroke: '#cdd6f4', 'stroke-width': '2',
    style: 'display:none; pointer-events:none;'
  });
  svg.append(hoverLine, hoverDot);

  // 全高互動感應條（零原生 title 避免撞框）
  const colW = N <= 1 ? plotW : Math.max(8, plotW / (N - 1));
  for (let i = 0; i < N; i++) {
    const cx = xOf(i);
    const snap = chartData.stepSnapshots[i];
    const hitRect = mkSvg('rect', {
      x: Math.max(padL, cx - colW / 2),
      y: padT,
      width: colW,
      height: plotH + 24,
      fill: 'transparent',
      class: 'orb-chart-hit-col'
    });
    hitRect.addEventListener('mouseenter', (ev) => {
      hoverLine.setAttribute('x1', String(cx));
      hoverLine.setAttribute('x2', String(cx));
      hoverLine.style.display = '';
      let hy = yLeft(snap.meter);
      if (!_orbViewerState.visibleSeries.meter) {
        if (_orbViewerState.visibleSeries.pct) hy = yRight(isSatMode ? snap.satisfaction : snap.pct);
        else if (_orbViewerState.visibleSeries.arousal) hy = yLeft(snap.arousal);
      }
      hoverDot.setAttribute('cx', String(cx));
      hoverDot.setAttribute('cy', String(hy));
      hoverDot.style.display = '';
      _showOrbChartTooltip(ev, snap, orb);
    });
    hitRect.addEventListener('mousemove', (ev) => _positionOrbChartTooltip(ev));
    hitRect.addEventListener('mouseleave', () => {
      hoverLine.style.display = 'none';
      hoverDot.style.display = 'none';
      _hideOrbChartTooltip();
    });
    hitRect.addEventListener('click', () => {
      _hideOrbChartTooltip();
      if (typeof onStepClick === 'function') onStepClick(i);
    });
    svg.appendChild(hitRect);
  }
}

function _buildOrbChartEventLegend(replay, showEvents) {
  const keyOrder = (typeof ORB_KEY_EVENT_ORDER !== 'undefined') ? ORB_KEY_EVENT_ORDER : [];
  const evDefs = (typeof ORB_EVENT_DEFS !== 'undefined') ? ORB_EVENT_DEFS : {};
  const presentKeyEvents = showEvents ? keyOrder.filter(t => (replay.eventCounts?.[t] || 0) > 0) : [];
  if (presentKeyEvents.length === 0) return null;

  const evLeg = document.createElement('div');
  evLeg.className = 'orb-chart-ev-legend';
  presentKeyEvents.forEach(t => {
    const def = evDefs[t];
    if (!def) return;
    const item = document.createElement('span');
    item.className = 'orb-chart-ev-leg-item';
    const dot = document.createElement('span');
    dot.className = `orb-ev-dot is-${def.shape || 'circle'}`;
    dot.style.background = def.color;
    if (def.ringColor) {
      dot.style.boxShadow = `0 0 0 2px ${def.ringColor}`;
    }
    const txt = document.createElement('span');
    txt.textContent = `${def.icon} ${_getOrbEventLabel(t)} ×${replay.eventCounts[t]}`;
    item.append(dot, txt);
    evLeg.appendChild(item);
  });
  return evLeg;
}

function _buildOrbChartToolbar(chartData, replay, chartMeta, renderSvg) {
  const headRight = document.createElement('div');
  headRight.className = 'orb-chart-head-right';

  const seriesOrder = ['meter', 'arousal', 'pct', 'endurance', 'ambience'];
  const legendHost = document.createElement('div');
  legendHost.className = 'orb-chart-legend-inline';

  seriesOrder.forEach(sid => {
    const isOn = Boolean(_orbViewerState.visibleSeries[sid]);
    const m = chartMeta[sid] || {};
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `orb-series-pill ${isOn ? 'is-on' : 'is-off'}`;
    btn.dataset.seriesId = sid;
    const dot = document.createElement('span');
    dot.className = 'chart-leg-dot';
    dot.style.background = m.color || '#89b4fa';
    if (m.dash) dot.style.opacity = '0.7';
    const lbl = document.createElement('span');
    lbl.textContent = _getOrbSeriesLabel(sid);
    btn.append(dot, lbl);
    btn.onclick = () => {
      _orbViewerState.visibleSeries[sid] = !_orbViewerState.visibleSeries[sid];
      btn.classList.toggle('is-on', _orbViewerState.visibleSeries[sid]);
      btn.classList.toggle('is-off', !_orbViewerState.visibleSeries[sid]);
      renderSvg();
    };
    legendHost.appendChild(btn);
  });

  // 可選圖表標註開關（事件標記 / 換體位 / 後宮換人，依本場實際資料按需出現）
  const hasEventMarkers = Array.isArray(chartData?.keyMarkers) && chartData.keyMarkers.length > 0;
  const hasPosMarkers = Array.isArray(chartData?.positionMarkers) && chartData.positionMarkers.length > 0;
  const hasSwapMarkers = Boolean(replay?.summary?.isHarem) && Array.isArray(chartData?.stepSnapshots) && chartData.stepSnapshots.some(sn => sn.isSwapStep);
  const annoSpecs = [];
  if (hasEventMarkers) {
    annoSpecs.push({ id: 'events', color: '#f38ba8', label: _orbL('orbs.chart.anno_events', '✨ 事件標記') });
  }
  if (hasPosMarkers) {
    annoSpecs.push({ id: 'position', color: '#89dceb', label: _orbL('orbs.chart.anno_pos', '🔄 換體位') });
  }
  if (hasSwapMarkers) {
    annoSpecs.push({ id: 'swap', color: '#cba6f7', label: _orbL('orbs.chart.anno_swap', '👑 換人') });
  }
  if (annoSpecs.length > 0) {
    if (!_orbViewerState.visibleAnnotations) {
      _orbViewerState.visibleAnnotations = { events: true, position: true, swap: true };
    }
    const sep = document.createElement('span');
    sep.className = 'orb-chart-anno-sep';
    legendHost.appendChild(sep);
    annoSpecs.forEach(as => {
      const isOn = _orbViewerState.visibleAnnotations[as.id] !== false;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `orb-series-pill orb-anno-pill ${isOn ? 'is-on' : 'is-off'}`;
      btn.dataset.annoId = as.id;
      const dot = document.createElement('span');
      dot.className = 'chart-leg-dot';
      dot.style.background = as.color;
      const lbl = document.createElement('span');
      lbl.textContent = as.label;
      btn.append(dot, lbl);
      btn.onclick = () => {
        _orbViewerState.visibleAnnotations[as.id] = !(_orbViewerState.visibleAnnotations[as.id] !== false);
        const nowOn = _orbViewerState.visibleAnnotations[as.id];
        btn.classList.toggle('is-on', nowOn);
        btn.classList.toggle('is-off', !nowOn);
        renderSvg();
      };
      legendHost.appendChild(btn);
    });
  }

  // 右軸尺規切換：滿足度 % (0~2000%+) ⇄ 滿足度值 (0~320+)
  const axisSeg = document.createElement('div');
  axisSeg.className = 'ov-seg-group orb-axis-seg';
  const axisBtns = [];
  [
    { id: 'pct',          label: _orbL('orbs.chart.mode_pct', '% 比例') },
    { id: 'satisfaction', label: _orbL('orbs.chart.mode_sat', '絕對值') }
  ].forEach(am => {
    const ab = document.createElement('button');
    ab.type = 'button';
    ab.className = `ov-seg-btn ${_orbViewerState.rightAxisMode === am.id ? 'active' : ''}`;
    ab.textContent = am.label;
    ab.onclick = () => {
      _orbViewerState.rightAxisMode = am.id;
      if (!_orbViewerState.visibleSeries.pct) {
        _orbViewerState.visibleSeries.pct = true;
        const pctPill = legendHost.querySelector('[data-series-id="pct"]');
        if (pctPill) {
          pctPill.classList.add('is-on');
          pctPill.classList.remove('is-off');
        }
      }
      axisBtns.forEach(x => x.btn.classList.toggle('active', x.id === am.id));
      renderSvg();
    };
    axisBtns.push({ id: am.id, btn: ab });
    axisSeg.appendChild(ab);
  });

  const collapseBtn = document.createElement('button');
  collapseBtn.type = 'button';
  collapseBtn.className = 'small-btn secondary';
  const syncCollapseLabel = () => {
    collapseBtn.textContent = _orbViewerState.chartCollapsed
      ? _orbL('orbs.chart.btn_expand', '▸ 展開折線圖')
      : _orbL('orbs.chart.btn_collapse', '▾ 收合折線圖');
    legendHost.style.display = _orbViewerState.chartCollapsed ? 'none' : 'flex';
    axisSeg.style.display = _orbViewerState.chartCollapsed ? 'none' : 'inline-flex';
  };
  syncCollapseLabel();
  collapseBtn.onclick = () => {
    _orbViewerState.chartCollapsed = !_orbViewerState.chartCollapsed;
    syncCollapseLabel();
    renderSvg();
  };

  headRight.append(legendHost, axisSeg, collapseBtn);
  return headRight;
}

function _buildOrbChartCard(orb, chartData, replay, onStepClick) {
  const card = document.createElement('div');
  card.className = 'card orb-chart-card';

  const head = document.createElement('h3');
  const headTitle = document.createElement('span');
  headTitle.textContent = _orbL('orbs.chart.title', '📈 整場節奏與數值走勢');
  head.appendChild(headTitle);

  const chartMeta = (typeof ORB_CHART_SERIES_META !== 'undefined') ? ORB_CHART_SERIES_META : {};
  const svgHost = document.createElement('div');
  svgHost.className = 'orb-chart-svg-host';

  const renderSvg = () => {
    svgHost.textContent = '';
    _hideOrbChartTooltip();
    if (_orbViewerState.chartCollapsed) return;
    if (!chartData || !chartData.ok || chartData.totalSteps === 0) {
      const emp = document.createElement('div');
      emp.className = 'hint';
      emp.style.marginBottom = '0';
      emp.textContent = _orbL('orbs.chart.empty', '此寶珠沒有可繪製的步驟資料。');
      svgHost.appendChild(emp);
      return;
    }

    const SVG_NS = 'http://www.w3.org/2000/svg';
    const mkSvg = (tag, attrs = {}) => {
      const el = document.createElementNS(SVG_NS, tag);
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
      return el;
    };

    const posMarkers = Array.isArray(chartData.positionMarkers) ? chartData.positionMarkers : [];
    const showEvents = Boolean(_orbViewerState.visibleAnnotations?.events !== false);
    const showPos = Boolean(_orbViewerState.visibleAnnotations?.position !== false) && posMarkers.length > 0;
    const showSwap = Boolean(_orbViewerState.visibleAnnotations?.swap !== false) && Boolean(replay?.summary?.isHarem);

    const W = 1120;
    const padL = 52;
    const padR = 68;
    const padT = showPos ? 38 : 22;
    const padB = showEvents ? 44 : 30;
    const H = padT + 230 + padB;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const N = chartData.totalSteps;
    const isSatMode = _orbViewerState.rightAxisMode === 'satisfaction';
    const leftMax = Math.max(120, chartData.leftMax || 120);
    const rightMax = isSatMode
      ? Math.max(320, chartData.rightSatMax || 320)
      : Math.max(1000, chartData.rightPctMax || chartData.rightMax || 1000);
    const rightSeriesArr = isSatMode
      ? (chartData.series.satisfaction || [])
      : (chartData.series.pct || []);

    const layout = {
      W, H, padL, padR, padT, padB, plotW, plotH, N,
      isSatMode, leftMax, rightMax, rightSeriesArr,
      xOf: (idx) => (N <= 1 ? padL + plotW / 2 : padL + (idx / (N - 1)) * plotW),
      yLeft: (v) => padT + plotH - (Math.max(0, v) / leftMax) * plotH,
      yRight: (v) => padT + plotH - (Math.max(0, v) / rightMax) * plotH,
      chartMeta, posMarkers, showEvents, showPos, showSwap
    };

    const svg = mkSvg('svg', {
      viewBox: `0 0 ${W} ${H}`,
      class: 'chart-svg orb-chart-svg',
      role: 'img'
    });

    _renderOrbChartGridAndAxes(svg, mkSvg, layout);
    _renderOrbChartAnnotations(svg, mkSvg, chartData, layout);
    _renderOrbChartSeriesAndMarkers(svg, mkSvg, chartData, layout);
    _attachOrbChartInteractions(svg, mkSvg, orb, chartData, layout, onStepClick);

    const svgWrap = document.createElement('div');
    svgWrap.className = 'chart-svg-wrap';
    svgWrap.appendChild(svg);
    svgHost.appendChild(svgWrap);

    const evLeg = _buildOrbChartEventLegend(replay, showEvents);
    if (evLeg) svgHost.appendChild(evLeg);
  };

  head.appendChild(_buildOrbChartToolbar(chartData, replay, chartMeta, renderSvg));
  card.appendChild(head);
  card.appendChild(svgHost);

  renderSvg();
  return card;
}

// ==========================================
// 逐步影格時間軸（IME 安全搜尋 ＋ 關鍵事件快篩 ＋ 雙層資訊密度）
// ==========================================
function _formatOrbRawVal(val) {
  if (val === null) return 'null';
  if (val === undefined) return 'undefined';
  if (typeof val === 'string') {
    const s = JSON.stringify(val);
    return s.length > 42 ? `${s.slice(0, 40)}…"` : s;
  }
  if (typeof val === 'object') {
    try {
      const s = JSON.stringify(val);
      return s.length > 48 ? `${s.slice(0, 46)}…` : s;
    } catch (_) {
      return '[Object]';
    }
  }
  return String(val);
}

function _appendHighlightedText(container, text, kw) {
  const str = String(text ?? '');
  const q = String(kw || '').trim();
  if (!q) {
    container.textContent = str;
    return;
  }
  const lowStr = str.toLowerCase();
  const lowQ = q.toLowerCase();
  let pos = 0;
  let idx = lowStr.indexOf(lowQ, pos);
  while (idx !== -1) {
    if (idx > pos) container.appendChild(document.createTextNode(str.slice(pos, idx)));
    const mk = document.createElement('mark');
    mk.className = 'orb-search-mark';
    mk.textContent = str.slice(idx, idx + q.length);
    container.appendChild(mk);
    pos = idx + q.length;
    idx = lowStr.indexOf(lowQ, pos);
  }
  if (pos < str.length) container.appendChild(document.createTextNode(str.slice(pos)));
}

function _buildOrbStepHeader(frame, orb, isHarem) {
  const sHead = document.createElement('div');
  sHead.className = 'orb-step-head';

  const sLeft = document.createElement('div');
  sLeft.className = 'orb-step-head-left';

  const stepBadge = document.createElement('span');
  stepBadge.className = 'badge-day';
  stepBadge.textContent = _orbL('orbs.timeline.step_header', 'Step #{n}', { n: frame.stepNumber });
  sLeft.appendChild(stepBadge);

  if (isHarem && frame.activeHeroId) {
    const partnerTag = document.createElement('span');
    const hCls = (typeof getHeroColorClass === 'function') ? getHeroColorClass(frame.activeHeroId) : '';
    partnerTag.className = `mini-tag orb-harem-partner-tag ${hCls}`.trim();
    partnerTag.textContent = _orbL('orbs.harem.slot_partner', '🎯 主位：{name}', {
      name: _resolveOrbHeroLabel(frame.activeHeroId, orb)
    });
    sLeft.appendChild(partnerTag);

    if (frame.haremTarget === 'left') {
      const leftActTag = document.createElement('span');
      leftActTag.className = 'mini-tag orb-harem-tag';
      leftActTag.textContent = _orbL('orbs.harem.target_left', '💞 旁側互動');
      sLeft.appendChild(leftActTag);
    }

    if (frame.haremSlots) {
      const sideParts = [];
      if (frame.haremSlots.left) {
        sideParts.push(_orbL('orbs.harem.slot_left', '旁側：{name}', { name: _resolveOrbHeroLabel(frame.haremSlots.left, orb) }));
      }
      const backNames = [frame.haremSlots.back, frame.haremSlots.back2]
        .filter(Boolean)
        .map(id => _resolveOrbHeroLabel(id, orb));
      if (backNames.length > 0) {
        sideParts.push(_orbL('orbs.harem.slot_back', '待機：{names}', { names: backNames.join('・') }));
      }
      if (sideParts.length > 0) {
        const slotSp = document.createElement('span');
        slotSp.className = 'orb-harem-slots-inline';
        slotSp.textContent = sideParts.join(' ｜ ');
        sLeft.appendChild(slotSp);
      }
    }
  }

  if (frame.phase && (frame.index === 0 || frame.phaseChanged)) {
    const phTag = document.createElement('span');
    phTag.className = `mini-tag ${frame.phase === 'cg' ? 'orb-phase-cg' : ''}`.trim();
    phTag.textContent = _formatOrbPhaseLabel(frame.phase);
    sLeft.appendChild(phTag);
  }

  if (frame.position) {
    const posTag = document.createElement('span');
    posTag.className = `mini-tag ${frame.positionChanged ? 'info' : ''}`.trim();
    posTag.textContent = `${_orbL('orbs.timeline.pos_lbl', '體位')}: ${_formatOrbPositionLabel(frame.position)}`;
    sLeft.appendChild(posTag);
  }
  if (frame.face) {
    const faceChanged = Boolean(frame.deltaMap?.face);
    const faceTag = document.createElement('span');
    faceTag.className = `mini-tag ${faceChanged ? 'info' : ''}`.trim();
    faceTag.textContent = `${_orbL('orbs.timeline.face_lbl', '表情')}: ${_formatOrbFaceLabel(frame.face)}`;
    sLeft.appendChild(faceTag);
  }
  if (frame.clothes) {
    const clChanged = Boolean(frame.deltaMap?.orb_clothes);
    const clTag = document.createElement('span');
    clTag.className = `mini-tag ${clChanged ? 'warn' : ''}`.trim();
    clTag.textContent = `${_orbL('orbs.timeline.clothes_lbl', '服裝')}: ${_formatOrbClothesLabel(frame.clothes)}`;
    sLeft.appendChild(clTag);
  }

  frame.events.forEach(ev => {
    const evPill = document.createElement('span');
    evPill.className = 'orb-ev-pill';
    evPill.style.borderColor = ev.ringColor || ev.color;
    evPill.style.color = ev.color;
    evPill.textContent = `${ev.icon} ${_getOrbEventLabel(ev)}`;
    sLeft.appendChild(evPill);
  });

  sHead.appendChild(sLeft);

  if (_orbViewerState.showRawDiff) {
    const dCount = document.createElement('span');
    dCount.className = 'mini-tag';
    dCount.textContent = `Δ ${frame.delta.length}${frame.gone.length > 0 ? ` · -${frame.gone.length}` : ''}`;
    sHead.appendChild(dCount);
  }
  return sHead;
}

function _buildOrbStepMetricsRow(frame) {
  // 核心數值變化膠囊列（滿格臨界：快感>=100 高潮臨界／興奮>=120 射精臨界，採發光粗框並持續顯示）
  const metricChips = [];
  const dm = frame.deltaMap || {};
  const fmtMetricDelta = (d, sfx = '') => (d !== null && d !== undefined && d !== 0 ? (d > 0 ? ` (+${d}${sfx})` : ` (${d}${sfx})`) : '');

  const curMeterVal = typeof frame.state.meter === 'number' ? frame.state.meter : null;
  const curArousalVal = typeof frame.state.arousal === 'number' ? frame.state.arousal : null;
  const isMeterMax = curMeterVal !== null && curMeterVal >= 100;
  const isArousalMax = curArousalVal !== null && curArousalVal >= 120;
  const meterMaxTip = _orbL('orbs.metric.tip_orgasm_ready', '高潮臨界（快感已滿 100%）');
  const arousalMaxTip = _orbL('orbs.metric.tip_burst_ready', '射精臨界（興奮已達 120 極限）');

  const pushMetric = (key, icon, label, color, sfx = '') => {
    if (!dm[key]) return;
    const entry = dm[key];
    metricChips.push({
      text: `${icon} ${label} ${entry.next}${sfx}${fmtMetricDelta(entry.numDelta, sfx)}`,
      color
    });
  };

  if (frame.index === 0) {
    if (curMeterVal !== null) {
      metricChips.push({
        text: `💗 ${curMeterVal}%`,
        color: '#f38ba8',
        extraClass: isMeterMax ? 'is-meter-max' : '',
        tip: isMeterMax ? meterMaxTip : ''
      });
    }
    if (curArousalVal !== null) {
      metricChips.push({
        text: `🔥 ${curArousalVal}`,
        color: '#dce3ee',
        extraClass: isArousalMax ? 'is-arousal-max' : '',
        tip: isArousalMax ? arousalMaxTip : ''
      });
    }
    metricChips.push({ text: `✨ ${frame.pct}% (${frame.satisfaction})`, color: '#bac2de' });
    if (typeof frame.state.ambience === 'number') metricChips.push({ text: `🌙 ${frame.state.ambience}`, color: '#a6e3a1' });
    if (typeof frame.state.endurance === 'number') metricChips.push({ text: `🛡️ ${frame.state.endurance}`, color: '#89dceb' });
  } else {
    if (dm.meter || isMeterMax) {
      const dStr = dm.meter ? fmtMetricDelta(dm.meter.numDelta, '%') : '';
      metricChips.push({
        text: `💗 ${_orbL('orbs.metric.meter', '快感')} ${curMeterVal ?? dm.meter.next}%${dStr}`,
        color: '#f38ba8',
        extraClass: isMeterMax ? 'is-meter-max' : '',
        tip: isMeterMax ? meterMaxTip : ''
      });
    }
    if (dm.arousal || isArousalMax) {
      const dStr = dm.arousal ? fmtMetricDelta(dm.arousal.numDelta) : '';
      metricChips.push({
        text: `🔥 ${_orbL('orbs.metric.arousal', '興奮')} ${curArousalVal ?? dm.arousal.next}${dStr}`,
        color: '#dce3ee',
        extraClass: isArousalMax ? 'is-arousal-max' : '',
        tip: isArousalMax ? arousalMaxTip : ''
      });
    }
    if (frame.dPct !== 0) {
      metricChips.push({
        text: `✨ ${_orbL('orbs.metric.pct', '滿足度')} ${frame.pct}%${fmtMetricDelta(frame.dPct, '%')}`,
        color: '#bac2de'
      });
    }
    pushMetric('endurance', '🛡️', _orbL('orbs.metric.endurance', '耐力'), '#89dceb');
    pushMetric('ambience', '🌙', _orbL('orbs.metric.ambience', '氣氛'), '#a6e3a1');
    pushMetric('sens_mult', '📈', _orbL('orbs.metric.sens_mult', '倍率'), '#cba6f7');
    pushMetric('orgasms', '💜', _orbL('orbs.ev.orgasm', '高潮'), '#cba6f7');
    pushMetric('edges', '🔵', _orbL('orbs.ev.edge_stop', '寸止'), '#38bdf8');
    pushMetric('faints', '⚡', _orbL('orbs.ev.faint', '昏厥'), '#f9e2af');
  }

  if (metricChips.length === 0) return null;

  const mRow = document.createElement('div');
  mRow.className = 'orb-step-metrics';
  metricChips.forEach(mc => {
    const sp = document.createElement('span');
    sp.className = mc.extraClass ? `orb-metric-chip ${mc.extraClass}` : 'orb-metric-chip';
    if (!mc.extraClass) {
      sp.style.borderColor = `${mc.color}66`;
      sp.style.color = mc.color;
    }
    if (mc.tip) sp.title = mc.tip;
    sp.textContent = mc.text;
    mRow.appendChild(sp);
  });
  return mRow;
}

function _buildOrbStepRawDiffBox(frame) {
  if (!_orbViewerState.showRawDiff || (frame.delta.length === 0 && frame.gone.length === 0)) return null;

  const rawBox = document.createElement('div');
  rawBox.className = 'orb-step-raw-box';

  frame.delta.forEach(d => {
    const pill = document.createElement('span');
    pill.className = `orb-raw-pill ${d.isAdded ? 'is-added' : 'is-changed'}`;
    const deltaSuffix = (d.numDelta !== null && d.numDelta !== 0)
      ? (d.numDelta > 0 ? ` (+${d.numDelta})` : ` (${d.numDelta})`)
      : '';
    pill.textContent = `${d.key}=${_formatOrbRawVal(d.next)}${deltaSuffix}`;
    rawBox.appendChild(pill);
  });

  frame.gone.forEach(gk => {
    const gPill = document.createElement('span');
    gPill.className = 'orb-raw-pill is-gone';
    gPill.textContent = `🗑️ ${gk}`;
    rawBox.appendChild(gPill);
  });

  return rawBox;
}

function _buildOrbStepLinesBlock(origStep, kw, sourceType) {
  const origLines = Array.isArray(origStep?.lines) ? origStep.lines : [];
  if (origLines.length === 0) {
    const noLine = document.createElement('div');
    noLine.className = 'orb-step-nolines';
    noLine.textContent = _orbL('orbs.timeline.no_lines', '（此步無台詞敘述）');
    return noLine;
  }
  if (_orbViewerState.editLinesMode) {
    const editWrap = document.createElement('div');
    editWrap.className = 'orb-step-edit-lines';
    origLines.forEach((lineStr, lIdx) => {
      const ta = document.createElement('textarea');
      ta.className = 'orb-line-textarea';
      ta.rows = Math.max(1, Math.min(4, Math.ceil((String(lineStr || '').length || 1) / 58)));
      ta.value = String(lineStr ?? '');
      ta.onchange = (e) => {
        origStep.lines[lIdx] = e.target.value;
        _triggerOrbSourceMutation(sourceType);
      };
      editWrap.appendChild(ta);
    });
    return editWrap;
  }
  const readWrap = document.createElement('div');
  readWrap.className = 'orb-step-lines';
  origLines.forEach(lineStr => {
    const p = document.createElement('div');
    p.className = 'orb-step-line-item';
    _appendHighlightedText(p, lineStr, kw);
    readWrap.appendChild(p);
  });
  return readWrap;
}

function _buildOrbHaremAfterBlock(frame, origStep, orb, isHarem, kw, sourceType) {
  const rawAfterObj = origStep?.diff?.harem?.after;
  if (!isHarem || !frame.haremAfterLines || frame.haremAfterLines.order.length <= 1) return null;

  const frag = document.createDocumentFragment();
  const extraIds = frame.haremAfterLines.order.slice(1);
  extraIds.forEach(mId => {
    const mLines = Array.isArray(rawAfterObj?.lines?.[mId])
      ? rawAfterObj.lines[mId]
      : (frame.haremAfterLines.byHero[mId] || []);
    if (!mLines || mLines.length === 0) return;

    const grp = document.createElement('div');
    grp.className = 'orb-harem-after-group';

    const gHead = document.createElement('div');
    gHead.className = 'orb-harem-after-head';
    const hCls = (typeof getHeroColorClass === 'function') ? getHeroColorClass(mId) : '';
    const nmSp = document.createElement('strong');
    if (hCls) nmSp.className = hCls;
    nmSp.textContent = `🎀 ${_resolveOrbHeroLabel(mId, orb)}`;
    const tailSp = document.createElement('span');
    tailSp.textContent = ` · ${_orbL('orbs.harem.after_lines_lbl', '事後結算台詞')}`;
    gHead.append(nmSp, tailSp);
    grp.appendChild(gHead);

    if (_orbViewerState.editLinesMode && Array.isArray(rawAfterObj?.lines?.[mId])) {
      const eWrap = document.createElement('div');
      eWrap.className = 'orb-step-edit-lines';
      rawAfterObj.lines[mId].forEach((lnStr, lIdx) => {
        const ta = document.createElement('textarea');
        ta.className = 'orb-line-textarea';
        ta.rows = Math.max(1, Math.min(4, Math.ceil((String(lnStr || '').length || 1) / 58)));
        ta.value = String(lnStr ?? '');
        ta.onchange = (e) => {
          rawAfterObj.lines[mId][lIdx] = e.target.value;
          _triggerOrbSourceMutation(sourceType);
        };
        eWrap.appendChild(ta);
      });
      grp.appendChild(eWrap);
    } else {
      const rWrap = document.createElement('div');
      rWrap.className = 'orb-step-lines';
      mLines.forEach(lnStr => {
        const p = document.createElement('div');
        p.className = 'orb-step-line-item';
        _appendHighlightedText(p, lnStr, kw);
        rWrap.appendChild(p);
      });
      grp.appendChild(rWrap);
    }
    frag.appendChild(grp);
  });
  return frag;
}

function _buildOrbTimelineStepCard(frame, orb, isHarem, kw, sourceType) {
  const stepCard = document.createElement('div');
  stepCard.className = `orb-step-card ${frame.isKeyStep ? 'is-key-step' : ''} ${frame.isSwapStep ? 'is-swap-step' : ''} ${_orbViewerState.highlightStepIdx === frame.index ? 'orb-step-highlight' : ''}`.trim();
  stepCard.dataset.stepIdx = String(frame.index);
  if (frame.topEvent) {
    stepCard.style.borderLeftColor = frame.topEvent.ringColor || frame.topEvent.color;
  }

  stepCard.appendChild(_buildOrbStepHeader(frame, orb, isHarem));

  const mRow = _buildOrbStepMetricsRow(frame);
  if (mRow) stepCard.appendChild(mRow);

  const rawBox = _buildOrbStepRawDiffBox(frame);
  if (rawBox) stepCard.appendChild(rawBox);

  const origStep = orb.steps?.[frame.index];
  stepCard.appendChild(_buildOrbStepLinesBlock(origStep, kw, sourceType));

  const haremAfterFrag = _buildOrbHaremAfterBlock(frame, origStep, orb, isHarem, kw, sourceType);
  if (haremAfterFrag) stepCard.appendChild(haremAfterFrag);

  return stepCard;
}

function _buildOrbTimelineCard(orb, replay, sourceType) {
  const card = document.createElement('div');
  card.className = 'card orb-timeline-card';

  const head = document.createElement('h3');
  const titleSpan = document.createElement('span');
  head.appendChild(titleSpan);

  const rawToggleLbl = document.createElement('label');
  rawToggleLbl.className = 'graph-inline-check';
  const rawChk = document.createElement('input');
  rawChk.type = 'checkbox';
  rawChk.checked = _orbViewerState.showRawDiff;
  const rawSpan = document.createElement('span');
  rawSpan.textContent = _orbL('orbs.timeline.show_raw', '🔬 顯示全部原始變數變動');
  rawToggleLbl.append(rawChk, rawSpan);
  head.appendChild(rawToggleLbl);
  card.appendChild(head);

  const filterBar = document.createElement('div');
  filterBar.className = 'orb-timeline-filterbar';

  const keyCount = replay.frames.filter(f => f.isKeyStep).length;
  const onlyKeyBtn = document.createElement('button');
  onlyKeyBtn.type = 'button';
  onlyKeyBtn.className = `pill ${_orbViewerState.onlyKeySteps ? 'selected' : ''}`;
  onlyKeyBtn.textContent = _orbL('orbs.timeline.only_key', '⚡ 僅看關鍵事件步 ({n})', { n: keyCount });

  const evChipWrap = document.createElement('div');
  evChipWrap.className = 'pill-group';
  const keyOrder = (typeof ORB_KEY_EVENT_ORDER !== 'undefined') ? ORB_KEY_EVENT_ORDER : [];
  const evDefs = (typeof ORB_EVENT_DEFS !== 'undefined') ? ORB_EVENT_DEFS : {};
  const chipBtns = [];

  const addEvChip = (typeId, labelTxt) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `pill ${_orbViewerState.eventType === typeId ? 'selected' : ''}`;
    b.dataset.evType = typeId;
    b.textContent = labelTxt;
    b.onclick = () => {
      _orbViewerState.eventType = typeId;
      chipBtns.forEach(btn => btn.classList.toggle('selected', btn.dataset.evType === typeId));
      renderTimelineList();
    };
    chipBtns.push(b);
    evChipWrap.appendChild(b);
  };

  addEvChip('ALL', _orbL('orbs.timeline.ev_all', '全部事件'));
  keyOrder.forEach(t => {
    const cnt = replay.eventCounts?.[t] || 0;
    if (cnt <= 0) return;
    const icon = evDefs[t]?.icon || '';
    addEvChip(t, `${icon} ${_getOrbEventLabel(t)} (${cnt})`);
  });

  const searchInp = document.createElement('input');
  searchInp.type = 'text';
  searchInp.className = 'orb-timeline-search';
  searchInp.placeholder = _orbL('orbs.timeline.search_ph', '搜尋台詞、體位、表情或事件...');
  searchInp.value = _orbViewerState.keyword;

  let isComposing = false;
  searchInp.addEventListener('compositionstart', () => { isComposing = true; });
  searchInp.addEventListener('compositionend', (e) => {
    isComposing = false;
    _orbViewerState.keyword = e.target.value;
    renderTimelineList();
  });
  searchInp.addEventListener('input', (e) => {
    _orbViewerState.keyword = e.target.value;
    if (!isComposing) renderTimelineList();
  });

  filterBar.append(onlyKeyBtn, evChipWrap, searchInp);
  card.appendChild(filterBar);

  const listHost = document.createElement('div');
  listHost.className = 'orb-timeline-list';
  card.appendChild(listHost);

  const renderTimelineList = () => {
    listHost.textContent = '';
    const filtered = (typeof filterOrbFrames === 'function')
      ? filterOrbFrames(replay.frames, {
          onlyKeySteps: _orbViewerState.onlyKeySteps,
          eventType: _orbViewerState.eventType,
          keyword: _orbViewerState.keyword
        })
      : replay.frames;

    titleSpan.textContent = _orbL('orbs.timeline.title', '🎞️ 逐步影格時間軸（顯示 {shown} / {total} 步）', {
      shown: filtered.length,
      total: replay.totalSteps
    });

    if (filtered.length === 0) {
      const emp = document.createElement('div');
      emp.className = 'hint';
      emp.style.marginBottom = '0';
      emp.textContent = _orbL('orbs.timeline.empty_filtered', '目前篩選條件下沒有符合的影格步驟。');
      listHost.appendChild(emp);
      return;
    }

    const kw = _orbViewerState.keyword.trim();
    const isHarem = Boolean(replay?.summary?.isHarem);

    filtered.forEach(frame => {
      if (isHarem && frame.isSwapStep && frame.swapFrom && frame.swapTo) {
        const swapBanner = document.createElement('div');
        swapBanner.className = 'orb-swap-banner';
        swapBanner.textContent = _orbL('orbs.harem.swap_banner', '🔄 切換主位：{from} ➔ {to}（Step #{n}）', {
          from: _resolveOrbHeroLabel(frame.swapFrom, orb),
          to: _resolveOrbHeroLabel(frame.swapTo, orb),
          n: frame.stepNumber
        });
        listHost.appendChild(swapBanner);
      }

      listHost.appendChild(_buildOrbTimelineStepCard(frame, orb, isHarem, kw, sourceType));
    });
  };

  onlyKeyBtn.onclick = () => {
    _orbViewerState.onlyKeySteps = !_orbViewerState.onlyKeySteps;
    onlyKeyBtn.classList.toggle('selected', _orbViewerState.onlyKeySteps);
    renderTimelineList();
  };

  rawChk.onchange = (e) => {
    _orbViewerState.showRawDiff = e.target.checked;
    renderTimelineList();
  };

  const jumpToStep = (stepIdx) => {
    const targetFrame = replay.frames[stepIdx];
    if (!targetFrame) return;

    let needFilterReset = false;
    if (_orbViewerState.onlyKeySteps && !targetFrame.isKeyStep) {
      _orbViewerState.onlyKeySteps = false;
      onlyKeyBtn.classList.remove('selected');
      needFilterReset = true;
    }
    if (_orbViewerState.eventType !== 'ALL' && !targetFrame.events.some(e => e.type === _orbViewerState.eventType)) {
      _orbViewerState.eventType = 'ALL';
      chipBtns.forEach(btn => btn.classList.toggle('selected', btn.dataset.evType === 'ALL'));
      needFilterReset = true;
    }
    if (_orbViewerState.keyword.trim() !== '') {
      const checkHit = (typeof filterOrbFrames === 'function')
        ? filterOrbFrames([targetFrame], { keyword: _orbViewerState.keyword }).length > 0
        : true;
      if (!checkHit) {
        _orbViewerState.keyword = '';
        searchInp.value = '';
        needFilterReset = true;
      }
    }

    _orbViewerState.highlightStepIdx = stepIdx;
    if (needFilterReset || !listHost.querySelector(`[data-step-idx="${stepIdx}"]`)) {
      renderTimelineList();
    } else {
      listHost.querySelectorAll('.orb-step-highlight').forEach(el => el.classList.remove('orb-step-highlight'));
      const curEl = listHost.querySelector(`[data-step-idx="${stepIdx}"]`);
      if (curEl) curEl.classList.add('orb-step-highlight');
    }

    const targetEl = listHost.querySelector(`[data-step-idx="${stepIdx}"]`);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'auto', block: 'center' });
    }
  };

  renderTimelineList();
  return { card, jumpToStep };
}
