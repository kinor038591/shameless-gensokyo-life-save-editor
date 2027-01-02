// === 主分頁「📊 總覽與戰況」（tab_overview_charts_timeline.js）：視角 3 📈 泳道與趨勢（泳道圖 2.0・多存檔跨日折線圖・關鍵戰局轉折紀事） ===
// 依賴：AnalyticsEngine (js/logic/analytics_engine.js) 與 tab_overview_charts.js 提供的共用輔助函式。

const chartSwimFilters = {
  first: true,
  rel: true,
  risk: true,
  preg: true,
  talent: true,
  end: true
};
let chartSwimOnlyActive = false;
let chartSwimWideMode = false;
let chartSwimActorFilter = 'ALL';     // 'ALL' | 'pc' | manKey
let chartSwimZoom = null;             // null = 全域 [1, maxDay] | { start, end }

// 多存檔跨日折線圖與轉折紀事（純唯讀獨立快照，不影響目前編輯中的 saveData）
let chartTrendExtSnapshots = [];
let chartTrendMode = 'men_race';      // 'men_race' | 'hero_race' | 'hero_aff' | 'all_hero_prog' | 'all_hypno'
let chartTrendRaceMetric = 'sex';     // 'sex' | 'orgasms' | 'creampie' | 'lovers'
let chartTrendHeroMetric = 'aff';     // 'aff' | 'dev'
let chartTrendProgMetric = 'totalSex';// 'totalSex' | 'partsSum'
let chartTrendHero = 'reimu';
let chartTrendScale = 'time';         // 'time' (真實天數比例) | 'index' (等距檔點)
let chartTrendGranularity = 'all';    // 'all' | 'slot' | 'day'
let _chartTrendGranUserSet = false;
let _chartTrendAutoDayApplied = false;
let chartTrendZoom = null;            // null = 全域 | { start, end }
let chartTrendDrawerOpen = false;
let chartTrendHiddenKeys = new Set(); // `${mode}|${sub}|${seriesId}`
let _chartCausalCache = { sig: '', intervals: null };

let chartCausalCatFilter = 'all';     // 'all' | 'preg' | 'rel' | 'body' | 'dark'
let chartCausalHeroFilter = 'all';    // 'all' | heroineKey
let chartCausalReverse = false;       // false: 舊到新 | true: 新到舊
let chartCausalSyncZoom = false;      // true: 僅顯示趨勢圖 Brush 日期區間內的因果區間
const _chartCollapsedIntervals = new Set();
let _chartCausalAutoFoldSig = '';

const TREND_AUTO_DAY_THRESHOLD = 40;
const CAUSAL_AUTO_FOLD_THRESHOLD = 8;
const CAUSAL_AUTO_EXPAND_RECENT = 5;
const TREND_FILE_BATCH_SIZE = 10;
const TREND_MAX_FILE_BYTES = 20 * 1024 * 1024;

// B6B-BUG-03：換檔與全部復原時自動清空外部快照、縮放範圍、折疊狀態與快取，防止跨周目混算
if (typeof registerSessionResetHook === 'function') {
  registerSessionResetHook(() => {
    chartSwimActorFilter = 'ALL';
    chartSwimZoom = null;
    chartTrendExtSnapshots = [];
    chartTrendGranularity = 'all';
    _chartTrendGranUserSet = false;
    _chartTrendAutoDayApplied = false;
    chartTrendZoom = null;
    chartTrendHiddenKeys.clear();
    chartTrendDrawerOpen = false;
    _chartCausalCache = { sig: '', intervals: null };
    chartCausalSyncZoom = false;
    _chartCollapsedIntervals.clear();
    _chartCausalAutoFoldSig = '';
  });
}

function extractTrendSnapshot(parsed, fileName, isCurrent = false) {
  return AnalyticsEngine.extractTrendSnapshot(parsed, fileName, isCurrent);
}

function compareTrendSnaps(a, b) {
  if (a.day !== b.day) return a.day - b.day;
  if (a.slotIdx !== b.slotIdx) return a.slotIdx - b.slotIdx;
  if ((a.tick || 0) !== (b.tick || 0)) return (a.tick || 0) - (b.tick || 0);
  if (a.savedAt && b.savedAt && a.savedAt !== b.savedAt) return a.savedAt.localeCompare(b.savedAt);
  return String(a.fileName || '').localeCompare(String(b.fileName || ''), undefined, { numeric: true, sensitivity: 'base' });
}

function aggregateTrendSnaps(sortedSnaps, granularity) {
  if (granularity === 'all' || sortedSnaps.length <= 1) return sortedSnaps;
  const bucketMap = new Map();
  sortedSnaps.forEach(s => {
    const bKey = granularity === 'day' ? `d:${s.day}` : `s:${s.day}:${s.slotIdx}`;
    bucketMap.set(bKey, s);
  });
  return Array.from(bucketMap.values());
}

function _readTrendFileText(file) {
  return new Promise((resolve) => {
    if (file.size > TREND_MAX_FILE_BYTES) {
      resolve({ ok: false, label: L('ov.chart.trend_too_large', { name: file.name }) });
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        const snap = extractTrendSnapshot(parsed, file.name, false);
        if (!snap) resolve({ ok: false, label: file.name });
        else resolve({ ok: true, snap });
      } catch (_) {
        resolve({ ok: false, label: file.name });
      }
    };
    reader.onerror = () => resolve({ ok: false, label: file.name });
    reader.readAsText(file);
  });
}

async function addExternalTrendFiles(fileList, onDone) {
  const files = Array.from(fileList || []);
  if (files.length === 0) return;

  const errors = [];
  const keyToIdx = new Map();
  chartTrendExtSnapshots.forEach((s, i) => keyToIdx.set(s.key, i));

  for (let start = 0; start < files.length; start += TREND_FILE_BATCH_SIZE) {
    const chunk = files.slice(start, start + TREND_FILE_BATCH_SIZE);
    const batchResults = await Promise.all(chunk.map(_readTrendFileText));
    batchResults.forEach(res => {
      if (!res.ok) {
        errors.push(res.label);
        return;
      }
      const existIdx = keyToIdx.get(res.snap.key);
      if (existIdx !== undefined) {
        chartTrendExtSnapshots[existIdx] = res.snap;
      } else {
        keyToIdx.set(res.snap.key, chartTrendExtSnapshots.length);
        chartTrendExtSnapshots.push(res.snap);
      }
    });
    if (start + TREND_FILE_BATCH_SIZE < files.length) {
      await new Promise(r => setTimeout(r, 0));
    }
  }

  // 載入 40+ 份存檔且使用者尚未手動鎖定粒度時，自動切換為「單日彙整」避免同日多檔雜訊與 DOM 膨脹
  if (chartTrendExtSnapshots.length + 1 >= TREND_AUTO_DAY_THRESHOLD && !_chartTrendGranUserSet) {
    chartTrendGranularity = 'day';
    _chartTrendAutoDayApplied = true;
  }

  if (errors.length > 0) {
    showToast(L('ov.chart.trend_parse_err', { files: errors.join(', ') }), { type: 'error' });
  }
  if (typeof onDone === 'function') onDone();
}

function collectSwimlaneEvents(hKeys, customFilters = null) {
  return AnalyticsEngine.collectSwimlaneEvents(saveData, hKeys, customFilters || chartSwimFilters, {
    getActorDisplay: getChartActorDisplay,
    getHeroName: (k) => getHeroineName(k, true),
    getTalentLabel: getChartTalentLabel,
    formatHow: (how) => (typeof formatLoverHow === 'function' ? formatLoverHow(how) : how),
    formatExReason: (reason) => (typeof formatExReason === 'function' ? formatExReason(reason) : reason)
  });
}

function formatChartRoomShort(roomId) {
  if (!roomId) return L('common.none');
  if (typeof formatDynamicRoomLabel === 'function') {
    return formatDynamicRoomLabel(roomId, { withBuildingPrefix: true });
  }
  const t = L(`map.room.${roomId}`);
  return (t && t !== `map.room.${roomId}`) ? t : roomId;
}

// B6B-BUG-08：補齊 meal / feed / incense / direct 全四種投藥途徑文案
function formatChartDrugViaLabel(via) {
  if (!via || via === 'incense') return '';
  if (via === 'meal') return `(${L('influence.drug.via_meal')})`;
  if (via === 'feed') return `(${L('influence.drug.via_feed')})`;
  if (via === 'direct') return `(${L('influence.drug.via_direct')})`;
  const t = L(`influence.drug.via_${via}`);
  return `(${(t && t !== `influence.drug.via_${via}`) ? t : via})`;
}

function formatChartCauseChipsHtml(causes) {
  if (!Array.isArray(causes) || causes.length === 0) return '';
  return causes.map(c => {
    if (c.type === 'drug') {
      const lbl = getChartDrugLabel(c.drug, c.via);
      const viaTxt = formatChartDrugViaLabel(c.via);
      const cntTxt = c.count > 1 ? ` ×${c.count}` : '';
      return `<span class="mini-tag warn">💊 ${escapeHtml(lbl)}${escapeHtml(viaTxt)}${cntTxt}</span>`;
    }
    if (c.type === 'unaware_delta') {
      return `<span class="chart-noncon-tag">${L('ov.chart.causal_c_unaware', { n: c.count })}</span>`;
    }
    if (c.type === 'forced_delta') {
      return `<span class="mini-tag warn">${L('ov.chart.causal_c_forced', { n: c.count })}</span>`;
    }
    if (c.type === 'cheat_delta') {
      return `<span class="mini-tag warn">${L('ov.chart.causal_c_cheat', { n: c.count })}</span>`;
    }
    if (c.type === 'paid_delta') {
      return `<span class="mini-tag">${L('ov.chart.causal_c_paid', { n: c.count })}</span>`;
    }
    if (c.type === 'broken_promise_delta') {
      return `<span class="mini-tag warn">${L('ov.chart.causal_c_broken_prom', { n: c.count })}</span>`;
    }
    if (c.type === 'sex_delta') {
      return `<span class="mini-tag info">${L('ov.chart.causal_c_sex', { n: c.count })}</span>`;
    }
    if (c.type === 'creampie_delta') {
      return `<span class="mini-tag">${L('ov.chart.causal_c_cr', { n: c.count })}</span>`;
    }
    if (c.type === 'date_delta') {
      return `<span class="mini-tag">${L('ov.chart.causal_c_date', { n: c.count })}</span>`;
    }
    return '';
  }).filter(Boolean).join('');
}

// ------------------------------------------
// 共用元件：SteamDB 風格日期範圍縮放導覽條（Range Brush）
// ------------------------------------------
function _normalizeBrushRange(range, minDay, maxDay) {
  if (!range || maxDay <= minDay) return { start: minDay, end: maxDay, isZoomed: false };
  let s = Math.max(minDay, Math.min(maxDay - 1, Math.round(Number(range.start) || minDay)));
  let e = Math.max(s + 1, Math.min(maxDay, Math.round(Number(range.end) || maxDay)));
  const isZoomed = s > minDay || e < maxDay;
  return { start: s, end: e, isZoomed };
}

function _createChartRangeBrush({ minDay, maxDay, range, onChange, buildPreview }) {
  const totalSpan = maxDay - minDay;
  if (totalSpan < 2) return null;

  const norm = _normalizeBrushRange(range, minDay, maxDay);
  const wrap = document.createElement('div');
  wrap.className = 'chart-brush-wrap';

  const bar = document.createElement('div');
  bar.className = 'chart-brush-bar';

  const presets = [{ id: 'all', label: L('ov.chart.brush_all'), val: null }];
  if (totalSpan > 30) {
    presets.push({ id: 'first30', label: L('ov.chart.brush_first30'), val: { start: minDay, end: Math.min(maxDay, minDay + 29) } });
    presets.push({ id: 'last30', label: L('ov.chart.brush_last30'), val: { start: Math.max(minDay, maxDay - 29), end: maxDay } });
  }
  if (totalSpan > 14) {
    presets.push({ id: 'last14', label: L('ov.chart.brush_last14'), val: { start: Math.max(minDay, maxDay - 13), end: maxDay } });
  }

  const presetSeg = document.createElement('div');
  presetSeg.className = 'ov-seg-group';
  presets.forEach(p => {
    const isAct = p.val === null
      ? !norm.isZoomed
      : (norm.isZoomed && norm.start === p.val.start && norm.end === p.val.end);
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `ov-seg-btn ${isAct ? 'active' : ''}`;
    b.textContent = p.label;
    b.onclick = () => onChange(p.val);
    presetSeg.appendChild(b);
  });
  bar.appendChild(presetSeg);

  const rightBox = document.createElement('div');
  rightBox.style.cssText = 'display:inline-flex; align-items:center; gap:8px; flex-wrap:wrap;';
  const rangeLbl = document.createElement('span');
  rangeLbl.className = 'chart-brush-range-lbl';
  rangeLbl.textContent = norm.isZoomed
    ? L('ov.chart.brush_range_zoomed', { s: norm.start, e: norm.end, max: maxDay })
    : L('ov.chart.brush_range_full', { s: minDay, e: maxDay });
  rightBox.appendChild(rangeLbl);

  if (norm.isZoomed) {
    const rstBtn = document.createElement('button');
    rstBtn.type = 'button';
    rstBtn.className = 'small-btn secondary';
    rstBtn.style.padding = '1px 7px';
    rstBtn.textContent = L('ov.chart.brush_reset');
    rstBtn.onclick = () => onChange(null);
    rightBox.appendChild(rstBtn);
  }
  bar.appendChild(rightBox);
  wrap.appendChild(bar);

  const bW = 1000;
  const bH = 44;
  const pX = 8;
  const innerW = bW - pX * 2;
  const valToX = (v) => pX + ((v - minDay) / Math.max(1, totalSpan)) * innerW;
  const xToVal = (x) => minDay + ((x - pX) / Math.max(1, innerW)) * totalSpan;

  const svg = chartSvgEl('svg', { viewBox: `0 0 ${bW} ${bH}`, class: 'chart-brush-svg' });
  svg.appendChild(chartSvgEl('rect', {
    x: pX, y: 3, width: innerW, height: bH - 6, rx: 4,
    fill: '#181825', stroke: '#2b2d42', 'stroke-width': 1
  }));

  if (typeof buildPreview === 'function') {
    buildPreview(svg, { w: bW, h: bH, pX, innerW, valToX });
  }

  const maskL = chartSvgEl('rect', { x: pX, y: 3, width: 0, height: bH - 6, fill: 'rgba(11,11,18,0.68)', 'pointer-events': 'none' });
  const maskR = chartSvgEl('rect', { x: pX + innerW, y: 3, width: 0, height: bH - 6, fill: 'rgba(11,11,18,0.68)', 'pointer-events': 'none' });
  const winRect = chartSvgEl('rect', { x: pX, y: 3, width: innerW, height: bH - 6, class: 'chart-brush-window' });
  const hdlW = 10;
  const hdlL = chartSvgEl('rect', { x: pX - hdlW / 2, y: 6, width: hdlW, height: bH - 12, rx: 3, class: 'chart-brush-handle' });
  const hdlR = chartSvgEl('rect', { x: pX + innerW - hdlW / 2, y: 6, width: hdlW, height: bH - 12, rx: 3, class: 'chart-brush-handle' });
  const gripL = chartSvgEl('line', { x1: pX, y1: 14, x2: pX, y2: bH - 14, stroke: '#cdd6f4', 'stroke-width': 1.2, 'pointer-events': 'none' });
  const gripR = chartSvgEl('line', { x1: pX + innerW, y1: 14, x2: pX + innerW, y2: bH - 14, stroke: '#cdd6f4', 'stroke-width': 1.2, 'pointer-events': 'none' });

  // 背景點擊可快速置中目前視窗
  const bgHit = chartSvgEl('rect', { x: pX, y: 3, width: innerW, height: bH - 6, fill: 'transparent', style: 'cursor:pointer;' });
  svg.append(bgHit, maskL, maskR, winRect, hdlL, hdlR, gripL, gripR);

  let curS = norm.start;
  let curE = norm.end;

  const paintSelection = (s, e) => {
    const x1 = valToX(s);
    const x2 = valToX(e);
    maskL.setAttribute('x', pX.toFixed(1));
    maskL.setAttribute('width', Math.max(0, x1 - pX).toFixed(1));
    maskR.setAttribute('x', x2.toFixed(1));
    maskR.setAttribute('width', Math.max(0, (pX + innerW) - x2).toFixed(1));
    winRect.setAttribute('x', x1.toFixed(1));
    winRect.setAttribute('width', Math.max(4, x2 - x1).toFixed(1));
    hdlL.setAttribute('x', (x1 - hdlW / 2).toFixed(1));
    hdlR.setAttribute('x', (x2 - hdlW / 2).toFixed(1));
    gripL.setAttribute('x1', x1.toFixed(1));
    gripL.setAttribute('x2', x1.toFixed(1));
    gripR.setAttribute('x1', x2.toFixed(1));
    gripR.setAttribute('x2', x2.toFixed(1));
    const zoomed = s > minDay || e < maxDay;
    rangeLbl.textContent = zoomed
      ? L('ov.chart.brush_range_zoomed', { s, e, max: maxDay })
      : L('ov.chart.brush_range_full', { s: minDay, e: maxDay });
  };
  paintSelection(curS, curE);

  const clientToSvgX = (ev) => {
    const rect = svg.getBoundingClientRect();
    return ((ev.clientX - rect.left) / Math.max(1, rect.width)) * bW;
  };

  let dragMode = null; // 'left' | 'right' | 'pan'
  let dragStartVal = 0;
  let origS = curS;
  let origE = curE;

  const beginDrag = (mode, ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    dragMode = mode;
    dragStartVal = xToVal(clientToSvgX(ev));
    origS = curS;
    origE = curE;
    try { svg.setPointerCapture(ev.pointerId); } catch (_) { /* ignore */ }
  };

  hdlL.addEventListener('pointerdown', (ev) => beginDrag('left', ev));
  hdlR.addEventListener('pointerdown', (ev) => beginDrag('right', ev));
  winRect.addEventListener('pointerdown', (ev) => beginDrag('pan', ev));

  bgHit.addEventListener('pointerdown', (ev) => {
    const clickVal = Math.round(xToVal(clientToSvgX(ev)));
    const span = Math.max(1, curE - curS);
    let ns = Math.round(clickVal - span / 2);
    ns = Math.max(minDay, Math.min(maxDay - span, ns));
    const ne = Math.min(maxDay, ns + span);
    onChange(ns <= minDay && ne >= maxDay ? null : { start: ns, end: ne });
  });

  svg.addEventListener('pointermove', (ev) => {
    if (!dragMode) return;
    const curVal = xToVal(clientToSvgX(ev));
    const dv = curVal - dragStartVal;
    if (dragMode === 'left') {
      curS = Math.max(minDay, Math.min(origE - 1, Math.round(origS + dv)));
    } else if (dragMode === 'right') {
      curE = Math.min(maxDay, Math.max(origS + 1, Math.round(origE + dv)));
    } else if (dragMode === 'pan') {
      const span = origE - origS;
      let ns = Math.round(origS + dv);
      ns = Math.max(minDay, Math.min(maxDay - span, ns));
      curS = ns;
      curE = ns + span;
    }
    paintSelection(curS, curE);
  });

  const endDrag = (ev) => {
    if (!dragMode) return;
    dragMode = null;
    try { svg.releasePointerCapture(ev.pointerId); } catch (_) { /* ignore */ }
    if (curS <= minDay && curE >= maxDay) onChange(null);
    else onChange({ start: curS, end: curE });
  };
  svg.addEventListener('pointerup', endDrag);
  svg.addEventListener('pointercancel', endDrag);

  wrap.appendChild(svg);
  return wrap;
}

// ------------------------------------------
// 1. 📅 單檔逐日競爭里程碑泳道圖 2.0 (Pure SVG + Range Brush + 固定女角欄橫向捲動)
// ------------------------------------------
function _renderTimelineSwimlaneCard(host, { hKeys, showTip, moveTip, hideTip, rerender }) {
  const swimCard = document.createElement('div');
  swimCard.className = 'card';
  swimCard.style.marginBottom = '14px';

  const { events: rawSwEvents, maxDay } = collectSwimlaneEvents(hKeys);
  const availActors = [];
  const seenActors = new Set();
  rawSwEvents.forEach(ev => {
    if (ev.actorId && !seenActors.has(ev.actorId)) {
      seenActors.add(ev.actorId);
      availActors.push(ev.actorId);
    }
  });
  availActors.sort((a, b) => (a === 'pc' ? -1 : (b === 'pc' ? 1 : a.localeCompare(b))));
  if (chartSwimActorFilter !== 'ALL' && !seenActors.has(chartSwimActorFilter)) {
    chartSwimActorFilter = 'ALL';
  }
  const swEvents = chartSwimActorFilter === 'ALL'
    ? rawSwEvents
    : rawSwEvents.filter(ev => ev.actorId === chartSwimActorFilter);

  const zoom = _normalizeBrushRange(chartSwimZoom, 1, maxDay);
  const viewStart = zoom.start;
  const viewEnd = zoom.end;
  const viewSpan = Math.max(1, viewEnd - viewStart);

  const swHead = document.createElement('h3');
  swHead.innerHTML = `<span>${L('ov.chart.swim_title')}</span>`;

  const swRight = document.createElement('div');
  swRight.className = 'ov-toolbar-right';

  const swPills = document.createElement('div');
  swPills.className = 'pill-group';
  [
    { id: 'first',  label: L('ov.chart.swim_f_first') },
    { id: 'rel',    label: L('ov.chart.swim_f_rel') },
    { id: 'risk',   label: L('ov.chart.swim_f_risk') },
    { id: 'preg',   label: L('ov.chart.swim_f_preg') },
    { id: 'talent', label: L('ov.chart.swim_f_talent') },
    { id: 'end',    label: L('ov.chart.swim_f_end') }
  ].forEach(f => {
    const p = document.createElement('button');
    p.type = 'button';
    p.className = `pill ${chartSwimFilters[f.id] ? 'selected' : ''}`;
    p.textContent = f.label;
    p.onclick = () => { chartSwimFilters[f.id] = !chartSwimFilters[f.id]; rerender(); };
    swPills.appendChild(p);
  });
  swRight.appendChild(swPills);

  if (availActors.length > 1) {
    const actorSel = document.createElement('select');
    actorSel.className = 'w-sel-auto';
    actorSel.style.cssText = 'font-size:0.82em; padding:2px 6px;';
    const allOpt = document.createElement('option');
    allOpt.value = 'ALL';
    allOpt.textContent = L('ov.chart.swim_actor_all');
    if (chartSwimActorFilter === 'ALL') allOpt.selected = true;
    actorSel.appendChild(allOpt);
    availActors.forEach(aId => {
      const o = document.createElement('option');
      o.value = aId;
      o.textContent = getChartActorDisplay(aId);
      if (chartSwimActorFilter === aId) o.selected = true;
      actorSel.appendChild(o);
    });
    actorSel.onchange = (e) => { chartSwimActorFilter = e.target.value; rerender(); };
    swRight.appendChild(actorSel);
  }

  if (viewSpan > 25) {
    const wideBtn = document.createElement('button');
    wideBtn.type = 'button';
    wideBtn.className = `small-btn secondary ${chartSwimWideMode ? 'is-active' : ''}`;
    if (chartSwimWideMode) {
      wideBtn.style.cssText = 'border-color:#89b4fa; color:#89b4fa; background:rgba(137,180,250,0.14);';
    }
    wideBtn.textContent = chartSwimWideMode ? L('ov.chart.swim_fit_mode') : L('ov.chart.swim_wide_mode');
    wideBtn.onclick = () => { chartSwimWideMode = !chartSwimWideMode; rerender(); };
    swRight.appendChild(wideBtn);
  }

  const onlyActiveLbl = document.createElement('label');
  onlyActiveLbl.className = 'graph-inline-check';
  const onlyActiveChk = document.createElement('input');
  onlyActiveChk.type = 'checkbox';
  onlyActiveChk.checked = chartSwimOnlyActive;
  onlyActiveChk.onchange = (e) => { chartSwimOnlyActive = e.target.checked; rerender(); };
  onlyActiveLbl.append(onlyActiveChk, document.createTextNode(L('ov.chart.swim_only_active')));
  swRight.appendChild(onlyActiveLbl);

  swHead.appendChild(swRight);
  swimCard.appendChild(swHead);

  const activeHeroSet = new Set(swEvents.map(ev => ev.hKey));
  const displayHKeys = chartSwimOnlyActive
    ? hKeys.filter(k => activeHeroSet.has(k))
    : hKeys;
  const renderHKeys = displayHKeys.length > 0 ? displayHKeys : hKeys;
  const visibleEvents = swEvents.filter(ev => ev.day >= viewStart && ev.day <= viewEnd);

  const isWideScroll = chartSwimWideMode && viewSpan > 25;
  const isCompactLanes = renderHKeys.length > 8;
  const laneH = isCompactLanes ? 34 : 44;
  const padTop = 34;
  const padBot = 20;
  const padLeft = isWideScroll ? 28 : 106;
  const padRight = 32;
  const swW = isWideScroll ? Math.max(920, Math.round(viewSpan * 28) + padLeft + padRight) : 1000;
  const swH = padTop + renderHKeys.length * laneH + padBot;

  const swSvg = chartSvgEl('svg', isWideScroll
    ? { width: swW, height: swH, viewBox: `0 0 ${swW} ${swH}`, class: 'chart-svg', style: `width:${swW}px; height:${swH}px; min-width:${swW}px;` }
    : { viewBox: `0 0 ${swW} ${swH}`, class: 'chart-svg' });

  const plotW = swW - padLeft - padRight;
  const dayToX = (d) => padLeft + ((d - viewStart) / Math.max(1, viewSpan)) * plotW;

  // 防重疊日期刻度（確保相鄰刻度至少相距 48px，避免 D115 與 D117 疊字）
  const tickStep = viewSpan <= 18 ? 1 : (viewSpan <= 36 ? 2 : (viewSpan <= 75 ? 5 : 10));
  const labelDays = new Set([viewStart, viewEnd]);
  const endX = dayToX(viewEnd);
  let lastLblX = dayToX(viewStart);
  for (let d = viewStart + 1; d < viewEnd; d++) {
    if (d % tickStep !== 0) continue;
    const x = dayToX(d);
    if (x - lastLblX >= 48 && endX - x >= 44) {
      labelDays.add(d);
      lastLblX = x;
    }
  }

  for (let d = viewStart; d <= viewEnd; d++) {
    const showLbl = labelDays.has(d);
    const drawMinor = viewSpan <= 45 || showLbl || (d % Math.max(1, Math.floor(tickStep / 2)) === 0);
    if (!drawMinor) continue;
    const x = dayToX(d);
    swSvg.appendChild(chartSvgEl('line', {
      x1: x, y1: padTop - 6, x2: x, y2: swH - padBot,
      stroke: showLbl ? '#313244' : '#1e1e2e',
      'stroke-width': 1,
      'stroke-dasharray': showLbl ? '3 3' : null
    }));
    if (showLbl) {
      const anchor = d === viewStart ? 'start' : (d === viewEnd ? 'end' : 'middle');
      const tx = chartSvgEl('text', { x, y: padTop - 12, 'text-anchor': anchor, fill: '#7f849c', 'font-size': 11 });
      tx.textContent = `D${d}`;
      swSvg.appendChild(tx);
    }
  }

  const laneYMap = new Map();
  renderHKeys.forEach((hKey, i) => {
    const origIdx = Math.max(0, hKeys.indexOf(hKey));
    const cy = padTop + i * laneH + laneH / 2;
    laneYMap.set(hKey, cy);

    const rowLeft = isWideScroll ? 0 : (padLeft - 24);
    const rowRight = isWideScroll ? swW : (swW - padRight + 24);
    if (i % 2 === 1) {
      swSvg.appendChild(chartSvgEl('rect', {
        x: rowLeft, y: padTop + i * laneH, width: rowRight - rowLeft, height: laneH,
        fill: 'rgba(255,255,255,0.02)'
      }));
    }
    swSvg.appendChild(chartSvgEl('line', {
      x1: rowLeft, y1: cy, x2: rowRight, y2: cy,
      stroke: '#25263a', 'stroke-width': 1.5
    }));

    if (!isWideScroll) {
      const lbl = chartSvgEl('text', {
        x: padLeft - 32, y: cy + 4,
        'text-anchor': 'end', fill: getChartHeroColor(hKey, origIdx),
        'font-size': isCompactLanes ? 11.5 : 12.5, 'font-weight': 'bold',
        style: 'cursor:pointer;'
      });
      lbl.textContent = getHeroineName(hKey, true);
      lbl.addEventListener('click', () => jumpToCharacter(`hero:${hKey}`));
      swSvg.appendChild(lbl);
    }
  });

  const swBuckets = new Map();
  visibleEvents.forEach(ev => {
    if (!laneYMap.has(ev.hKey)) return;
    const bk = `${ev.hKey}|${ev.day}`;
    if (!swBuckets.has(bk)) swBuckets.set(bk, []);
    swBuckets.get(bk).push(ev);
  });

  const buildMultiRowsHtml = (items) => {
    const rows = items.map(it =>
      `<div class="chart-tt-row"><span>${it.icon}</span><span class="chart-tt-name"><strong>${escapeHtml(it.shortLabel)}</strong> · ${escapeHtml(it.detail)}</span></div>`
    );
    return `<div class="chart-tt-list">${rows.join('')}</div>`;
  };

  const dotR = isCompactLanes ? 9 : 10;
  const capH = isCompactLanes ? 20 : 22;

  swBuckets.forEach(rawList => {
    const firstEv = rawList[0];
    const baseX = dayToX(firstEv.day);
    const baseY = laneYMap.get(firstEv.hKey);
    if (baseY === undefined) return;
    const hName = getHeroineName(firstEv.hKey, true);

    const byType = new Map();
    rawList.forEach(ev => {
      if (!byType.has(ev.evType)) {
        byType.set(ev.evType, {
          evType: ev.evType,
          priority: ev.priority ?? 99,
          icon: ev.icon,
          color: ev.color,
          shortLabel: ev.shortLabel,
          items: []
        });
      }
      byType.get(ev.evType).items.push(ev);
    });
    const typeGroups = Array.from(byType.values()).sort((a, b) => a.priority - b.priority);

    if (typeGroups.length === 1) {
      const grp = typeGroups[0];
      const g = chartSvgEl('g', { class: 'chart-sw-dot', transform: `translate(${baseX.toFixed(1)}, ${baseY.toFixed(1)})` });
      g.appendChild(chartSvgEl('circle', {
        r: dotR, fill: '#181825', stroke: grp.color, 'stroke-width': 2
      }));
      const tx = chartSvgEl('text', {
        x: 0, y: 3.5, 'text-anchor': 'middle', 'font-size': isCompactLanes ? 9.2 : 10, fill: grp.color, 'pointer-events': 'none'
      });
      tx.textContent = grp.icon;
      g.appendChild(tx);

      if (grp.items.length > 1) {
        g.appendChild(chartSvgEl('rect', {
          x: 2, y: -13.5, width: 17, height: 11, rx: 5.5,
          fill: '#11111b', stroke: grp.color, 'stroke-width': 1.2, 'pointer-events': 'none'
        }));
        const cntTx = chartSvgEl('text', {
          x: 10.5, y: -5.8, 'text-anchor': 'middle', 'font-size': 7.8, 'font-weight': 'bold',
          fill: grp.color, 'pointer-events': 'none'
        });
        cntTx.textContent = `×${grp.items.length}`;
        g.appendChild(cntTx);
      }

      g.addEventListener('mouseenter', (mev) => {
        if (grp.items.length === 1) {
          const it = grp.items[0];
          showTip(mev, it.title, it.badge, escapeHtml(it.detail));
        } else {
          showTip(
            mev,
            `${hName}｜${grp.shortLabel} ×${grp.items.length}`,
            `Day ${firstEv.day}`,
            buildMultiRowsHtml(grp.items)
          );
        }
      });
      g.addEventListener('mousemove', moveTip);
      g.addEventListener('mouseleave', hideTip);
      swSvg.appendChild(g);
    } else {
      const g0 = typeGroups[0];
      const g1 = typeGroups[1];
      const restKinds = typeGroups.length - 2;
      const allSorted = typeGroups.flatMap(tg => tg.items);

      const capW = restKinds > 0 ? 54 : 38;
      const minCx = (isWideScroll ? 6 : padLeft - 24) + capW / 2;
      const cx = Math.max(minCx, Math.min(swW - 8 - capW / 2, baseX));
      const g = chartSvgEl('g', { class: 'chart-sw-capsule', transform: `translate(${cx.toFixed(1)}, ${baseY.toFixed(1)})` });

      g.appendChild(chartSvgEl('rect', {
        x: -capW / 2, y: -capH / 2, width: capW, height: capH, rx: capH / 2,
        fill: '#181825', stroke: g0.color, 'stroke-width': 1.85
      }));

      if (restKinds === 0) {
        const ic0 = chartSvgEl('text', { x: -8, y: 3.6, 'text-anchor': 'middle', 'font-size': isCompactLanes ? 9.4 : 10, fill: g0.color, 'pointer-events': 'none' });
        ic0.textContent = g0.icon;
        const ic1 = chartSvgEl('text', { x: 8, y: 3.6, 'text-anchor': 'middle', 'font-size': isCompactLanes ? 9.4 : 10, fill: g1.color, 'pointer-events': 'none' });
        ic1.textContent = g1.icon;
        g.append(ic0, ic1);
      } else {
        const ic0 = chartSvgEl('text', { x: -15, y: 3.6, 'text-anchor': 'middle', 'font-size': isCompactLanes ? 9.4 : 10, fill: g0.color, 'pointer-events': 'none' });
        ic0.textContent = g0.icon;
        const ic1 = chartSvgEl('text', { x: -1, y: 3.6, 'text-anchor': 'middle', 'font-size': isCompactLanes ? 9.4 : 10, fill: g1.color, 'pointer-events': 'none' });
        ic1.textContent = g1.icon;
        const moreTx = chartSvgEl('text', { x: 15, y: 3.4, 'text-anchor': 'middle', 'font-size': 9.2, 'font-weight': 'bold', fill: '#cdd6f4', 'pointer-events': 'none' });
        moreTx.textContent = `+${restKinds}`;
        g.append(ic0, ic1, moreTx);
      }

      g.addEventListener('mouseenter', (mev) => {
        showTip(
          mev,
          L('ov.chart.swim_multi_title', { name: hName, day: firstEv.day, n: allSorted.length }),
          `Day ${firstEv.day}`,
          buildMultiRowsHtml(allSorted)
        );
      });
      g.addEventListener('mousemove', moveTip);
      g.addEventListener('mouseleave', hideTip);
      swSvg.appendChild(g);
    }
  });

  if (visibleEvents.length === 0) {
    const empTx = chartSvgEl('text', {
      x: (padLeft + swW - padRight) / 2, y: swH / 2 + 6,
      'text-anchor': 'middle', fill: '#6c7086', 'font-size': 13
    });
    empTx.textContent = L('ov.chart.swim_empty');
    swSvg.appendChild(empTx);
  }

  if (isWideScroll) {
    const split = document.createElement('div');
    split.className = 'chart-swim-split';

    const lblCol = document.createElement('div');
    lblCol.className = 'chart-swim-labels';
    const lblHead = document.createElement('div');
    lblHead.className = 'chart-swim-lbl-head';
    lblHead.style.height = `${padTop}px`;
    lblCol.appendChild(lblHead);

    renderHKeys.forEach((hKey, i) => {
      const origIdx = Math.max(0, hKeys.indexOf(hKey));
      const rEl = document.createElement('div');
      rEl.className = `chart-swim-lbl-row ${i % 2 === 1 ? 'is-alt' : ''}`;
      rEl.style.height = `${laneH}px`;
      rEl.style.color = getChartHeroColor(hKey, origIdx);
      rEl.style.fontSize = isCompactLanes ? '11.5px' : '12.5px';
      rEl.textContent = getHeroineName(hKey, true);
      rEl.addEventListener('click', () => jumpToCharacter(`hero:${hKey}`));
      lblCol.appendChild(rEl);
    });

    const scrollWrap = document.createElement('div');
    scrollWrap.className = 'chart-swim-scroll';
    scrollWrap.appendChild(swSvg);

    split.append(lblCol, scrollWrap);
    swimCard.appendChild(split);
  } else {
    const swWrap = document.createElement('div');
    swWrap.className = 'chart-svg-wrap';
    swWrap.appendChild(swSvg);
    swimCard.appendChild(swWrap);
  }

  // 底部 SteamDB 風格日期範圍縮放導覽條（附逐日事件密度長條預覽）
  if (maxDay >= 5) {
    const dayCounts = new Map();
    let maxDayCnt = 1;
    swEvents.forEach(ev => {
      const c = (dayCounts.get(ev.day) || 0) + 1;
      dayCounts.set(ev.day, c);
      if (c > maxDayCnt) maxDayCnt = c;
    });
    const brushEl = _createChartRangeBrush({
      minDay: 1,
      maxDay,
      range: chartSwimZoom,
      onChange: (nextRange) => { chartSwimZoom = nextRange; rerender(); },
      buildPreview: (svg, { h, innerW, valToX }) => {
        const barW = Math.max(2, Math.min(8, innerW / Math.max(10, maxDay)));
        dayCounts.forEach((cnt, d) => {
          const bh = Math.max(4, (cnt / maxDayCnt) * (h - 14));
          svg.appendChild(chartSvgEl('rect', {
            x: (valToX(d) - barW / 2).toFixed(1),
            y: (h - 6 - bh).toFixed(1),
            width: barW.toFixed(1),
            height: bh.toFixed(1),
            rx: 1,
            fill: 'rgba(245, 194, 231, 0.55)',
            'pointer-events': 'none'
          }));
        });
      }
    });
    if (brushEl) swimCard.appendChild(brushEl);
  }

  host.appendChild(swimCard);
}

// ------------------------------------------
// 2. 📈 多存檔跨日演變折線圖 2.0（5 高價值視角・真實時間軸・SteamDB Range Brush・里程碑標記）
// ------------------------------------------
function _getTrendSubMetricKey() {
  if (chartTrendMode === 'men_race') return chartTrendRaceMetric;
  if (chartTrendMode === 'hero_race') return chartTrendRaceMetric === 'lovers' ? 'sex' : chartTrendRaceMetric;
  if (chartTrendMode === 'hero_aff') return chartTrendHeroMetric;
  if (chartTrendMode === 'all_hero_prog') return chartTrendProgMetric;
  return 'depth';
}

function _buildTimelineTrendSeries(displaySnaps, hKeys, activeMen, activeManIndexMap) {
  const snapManNameMap = new Map();
  const activeManSet = new Set(activeMen);
  const historicalManSet = new Set();

  displaySnaps.forEach(s => {
    Object.entries(s.actors || {}).forEach(([ak, aInfo]) => {
      if (ak === 'pc') return;
      if (aInfo?.name) snapManNameMap.set(ak, aInfo.name);
      if (!activeManSet.has(ak)) historicalManSet.add(ak);
    });
    Object.entries(s.men || {}).forEach(([mk, mInfo]) => {
      if (mInfo?.name) snapManNameMap.set(mk, mInfo.name);
      if (!activeManSet.has(mk)) historicalManSet.add(mk);
    });
    Object.values(s.heroines || {}).forEach(hInfo => {
      Object.keys(hInfo?.sides || {}).forEach(ak => {
        if (ak !== 'pc' && !activeManSet.has(ak)) historicalManSet.add(ak);
      });
    });
  });

  const sortManIds = (arr) => [...arr].sort((a, b) => {
    const na = parseInt(String(a).replace(/^man/, ''), 10);
    const nb = parseInt(String(b).replace(/^man/, ''), 10);
    if (!Number.isNaN(na) && !Number.isNaN(nb) && na !== nb) return na - nb;
    return String(a).localeCompare(String(b));
  });
  const allTrendMen = [...activeMen, ...sortManIds(historicalManSet)];
  const trendActorLabel = (aId) => {
    if (aId === 'pc') return getChartActorDisplay('pc');
    if (saveData?.men?.[aId]) return getChartActorDisplay(aId);
    const histName = snapManNameMap.get(aId) || aId;
    return `🚪 ${histName}`;
  };
  const trendActorColor = (aId, idx) => {
    if (aId === 'pc') return '#a6e3a1';
    if (activeManSet.has(aId)) return getChartActorColor(aId, activeManIndexMap);
    return CHART_MAN_PALETTE[idx % CHART_MAN_PALETTE.length];
  };

  const series = [];
  const subKey = _getTrendSubMetricKey();

  if (chartTrendMode === 'men_race') {
    const candIds = ['pc', ...allTrendMen];
    candIds.forEach((aId, idx) => {
      const pts = displaySnaps.map(s => Number(s.actors?.[aId]?.[subKey] ?? 0));
      if (aId === 'pc' || activeManSet.has(aId) || pts.some(v => v !== 0)) {
        series.push({ id: aId, label: trendActorLabel(aId), color: trendActorColor(aId, idx), pts });
      }
    });
  } else if (chartTrendMode === 'hero_race') {
    const candIds = ['pc', ...allTrendMen];
    candIds.forEach((aId, idx) => {
      const pts = displaySnaps.map(s => Number(s.heroines?.[chartTrendHero]?.sides?.[aId]?.[subKey] ?? 0));
      if (aId === 'pc' || pts.some(v => v !== 0)) {
        series.push({ id: aId, label: trendActorLabel(aId), color: trendActorColor(aId, idx), pts });
      }
    });
  } else if (chartTrendMode === 'hero_aff') {
    const candIds = ['pc', ...allTrendMen];
    candIds.forEach((aId, idx) => {
      const pts = displaySnaps.map(s => Number(s.heroines?.[chartTrendHero]?.sides?.[aId]?.[subKey] ?? 0));
      if (aId === 'pc' || pts.some(v => v !== 0)) {
        series.push({ id: aId, label: trendActorLabel(aId), color: trendActorColor(aId, idx), pts });
      }
    });
  } else if (chartTrendMode === 'all_hero_prog') {
    const raw = hKeys.map((hKey, i) => ({
      id: hKey,
      label: getHeroineName(hKey, true),
      color: getChartHeroColor(hKey, i),
      pts: displaySnaps.map(s => Number(s.heroines?.[hKey]?.[subKey] ?? 0))
    }));
    const nonZero = raw.filter(sr => sr.pts.some(v => v !== 0));
    series.push(...(nonZero.length > 0 ? nonZero : raw));
  } else if (chartTrendMode === 'all_hypno') {
    const raw = hKeys.map((hKey, i) => ({
      id: hKey,
      label: getHeroineName(hKey, true),
      color: getChartHeroColor(hKey, i),
      pts: displaySnaps.map(s => Number(s.heroines?.[hKey]?.hypnoDepth ?? 0))
    }));
    const nonZero = raw.filter(sr => sr.pts.some(v => v !== 0));
    series.push(...(nonZero.length > 0 ? nonZero : raw));
  }
  return series;
}

function _renderTimelineTrendLegend(trendCard, series, visibleSeries, pathNodesById, hidKeyOf, rerender) {
  if (series.length === 0) return;
  const anyHidden = visibleSeries.length < series.length;
  const sLeg = document.createElement('div');
  sLeg.className = 'chart-legend chart-trend-legend';

  const soloLocTip = L('ov.chart.trend_solo_tip');
  const soloTipText = (soloLocTip && soloLocTip !== 'ov.chart.trend_solo_tip')
    ? soloLocTip
    : '僅顯示此線（再點一次還原全顯）';

  series.forEach(sr => {
    const isHidden = chartTrendHiddenKeys.has(hidKeyOf(sr.id));
    const alreadySolo = series.length > 1 && visibleSeries.length === 1 && visibleSeries[0].id === sr.id;
    const item = document.createElement('span');
    item.className = `chart-leg-item is-interactive ${isHidden ? 'is-off' : ''}`;
    item.style.cssText = 'display:inline-flex; align-items:center; gap:4px;';
    item.title = L('ov.chart.trend_leg_hint');

    const dotEl = document.createElement('span');
    dotEl.className = 'chart-leg-dot';
    dotEl.style.background = sr.color;
    const lblEl = document.createElement('span');
    lblEl.textContent = sr.label;
    item.append(dotEl, lblEl);

    item.addEventListener('click', () => {
      const k = hidKeyOf(sr.id);
      if (chartTrendHiddenKeys.has(k)) chartTrendHiddenKeys.delete(k);
      else chartTrendHiddenKeys.add(k);
      rerender();
    });

    if (series.length > 1) {
      const soloBtn = document.createElement('button');
      soloBtn.type = 'button';
      soloBtn.className = 'small-btn secondary';
      soloBtn.style.cssText = `padding:0 4px; font-size:0.74em; line-height:1.25; margin-left:2px; border-radius:4px;${alreadySolo ? ' border-color:#f9e2af; color:#f9e2af; background:#f9e2af1a;' : ' opacity:0.75;'}`;
      soloBtn.textContent = '🎯';
      soloBtn.title = soloTipText;
      soloBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        if (alreadySolo) {
          series.forEach(x => chartTrendHiddenKeys.delete(hidKeyOf(x.id)));
        } else {
          series.forEach(x => {
            if (x.id === sr.id) chartTrendHiddenKeys.delete(hidKeyOf(x.id));
            else chartTrendHiddenKeys.add(hidKeyOf(x.id));
          });
        }
        rerender();
      });
      item.appendChild(soloBtn);
    }

    item.addEventListener('mouseenter', () => {
      if (isHidden) return;
      pathNodesById.forEach((pEl, id) => {
        pEl.classList.toggle('is-hi', id === sr.id);
        pEl.classList.toggle('is-dim', id !== sr.id);
      });
    });
    item.addEventListener('mouseleave', () => {
      pathNodesById.forEach(pEl => {
        pEl.classList.remove('is-hi', 'is-dim');
      });
    });

    sLeg.appendChild(item);
  });

  const legRight = document.createElement('span');
  legRight.style.cssText = 'margin-left:auto; display:inline-flex; align-items:center; gap:8px;';
  if (anyHidden) {
    const resetLegBtn = document.createElement('button');
    resetLegBtn.type = 'button';
    resetLegBtn.className = 'small-btn secondary';
    resetLegBtn.style.padding = '1px 7px';
    resetLegBtn.textContent = L('ov.chart.trend_show_all');
    resetLegBtn.onclick = () => {
      series.forEach(x => chartTrendHiddenKeys.delete(hidKeyOf(x.id)));
      rerender();
    };
    legRight.appendChild(resetLegBtn);
  }
  const legHint = document.createElement('span');
  legHint.style.cssText = 'color:#6c7086; font-size:0.94em;';
  legHint.textContent = L('ov.chart.trend_leg_hint');
  legRight.appendChild(legHint);
  sLeg.appendChild(legRight);

  trendCard.appendChild(sLeg);
}

function _collectTrendHeroMilestones(heroKey, minDay, maxDay) {
  if (!heroKey || !saveData?.heroines?.[heroKey]) return [];
  const { events } = collectSwimlaneEvents([heroKey], {
    first: true, rel: true, risk: false, preg: true, talent: false, end: true
  });
  const keepTypes = new Set(['first_kiss', 'first_sex', 'first_sex_aware', 'lover', 'breakup', 'conceived', 'preg_known', 'child', 'end']);
  return events
    .filter(ev => keepTypes.has(ev.evType) && ev.day >= minDay && ev.day <= maxDay)
    .sort((a, b) => a.day - b.day || (a.priority ?? 99) - (b.priority ?? 99));
}

function _renderTimelineTrendSvgChart(trendCard, displaySnaps, visibleSeries, pathNodesById, { milestones, showTip, moveTip, hideTip }) {
  const allVals = visibleSeries.flatMap(s => s.pts);
  const isHypnoMode = chartTrendMode === 'all_hypno';
  const isPercentScale = chartTrendMode === 'hero_aff';
  const rawMin = allVals.length ? Math.min(0, ...allVals) : 0;
  const rawMax = allVals.length ? Math.max(isHypnoMode ? 100 : (isPercentScale ? 100 : 10), ...allVals) : 100;
  const yUnit = rawMax <= 12 ? 2 : (rawMax <= 40 ? 5 : (rawMax <= 120 ? 20 : Math.ceil(rawMax / 5 / 10) * 10));
  const minY = rawMin < 0 ? Math.floor(rawMin / yUnit) * yUnit : 0;
  const maxY = Math.max(yUnit, Math.ceil(rawMax / yUnit) * yUnit);

  const nPts = displaySnaps.length;
  const showStaticDots = nPts <= 24;
  const hasMilestones = Array.isArray(milestones) && milestones.length > 0;
  const tW = 1000;
  const tH = 310;
  const pL = 50;
  const pR = 26;
  const pT = hasMilestones ? 32 : 20;
  const pB = 38;
  const plotW = tW - pL - pR;
  const plotH = tH - pT - pB;

  const getTimePos = (s) => (typeof s.timePos === 'number' ? s.timePos : (s.day + (s.slotIdx || 0) / 6));
  const minT = getTimePos(displaySnaps[0]);
  const maxT = getTimePos(displaySnaps[nPts - 1]);
  const useTimeScale = chartTrendScale === 'time' && (maxT - minT) > 0.001;

  const ptXCoords = displaySnaps.map((s, i) => (
    useTimeScale
      ? pL + ((getTimePos(s) - minT) / Math.max(0.001, maxT - minT)) * plotW
      : pL + (i / Math.max(1, nPts - 1)) * plotW
  ));
  const dayToTimeX = (d) => {
    if (useTimeScale) {
      return pL + ((d - minT) / Math.max(0.001, maxT - minT)) * plotW;
    }
    // 等距模式下插值找到最接近該天的點位
    let bestI = 0;
    let bestDiff = Infinity;
    displaySnaps.forEach((s, i) => {
      const diff = Math.abs(s.day - d);
      if (diff < bestDiff) { bestDiff = diff; bestI = i; }
    });
    return ptXCoords[bestI];
  };
  const valToY = (v) => pT + ((maxY - v) / Math.max(1, maxY - minY)) * plotH;

  const tWrap = document.createElement('div');
  tWrap.className = 'chart-svg-wrap';
  const tSvg = chartSvgEl('svg', { viewBox: `0 0 ${tW} ${tH}`, class: 'chart-svg' });

  const ySteps = 5;
  for (let i = 0; i <= ySteps; i++) {
    const v = minY + ((maxY - minY) * i) / ySteps;
    const y = valToY(v);
    tSvg.appendChild(chartSvgEl('line', {
      x1: pL, y1: y, x2: tW - pR, y2: y,
      stroke: v === 0 ? '#585b70' : '#25263a',
      'stroke-width': v === 0 ? 1.4 : 1,
      'stroke-dasharray': v === 0 ? null : '3 3'
    }));
    const yt = chartSvgEl('text', { x: pL - 8, y: y + 4, 'text-anchor': 'end', fill: '#7f849c', 'font-size': 11 });
    yt.textContent = String(Math.round(v));
    tSvg.appendChild(yt);
  }

  // 催眠模式專屬參考線（Lv2: 30 / Lv3: 100）
  if (isHypnoMode) {
    [
      { val: 30, color: '#f9e2af', label: L('ov.chart.trend_hypno_lv2') },
      { val: 100, color: '#f38ba8', label: L('ov.chart.trend_hypno_lv3') }
    ].forEach(ref => {
      if (ref.val < minY || ref.val > maxY) return;
      const ry = valToY(ref.val);
      tSvg.appendChild(chartSvgEl('line', {
        x1: pL, y1: ry, x2: tW - pR, y2: ry,
        stroke: ref.color, 'stroke-width': 1.2, 'stroke-dasharray': '6 4', 'stroke-opacity': 0.72
      }));
      const rt = chartSvgEl('text', {
        x: tW - pR - 4, y: ry - 4, 'text-anchor': 'end',
        fill: ref.color, 'font-size': 10, 'font-weight': '600'
      });
      rt.textContent = ref.label;
      tSvg.appendChild(rt);
    });
  }

  // X 軸格線與防重疊標籤
  const uniqueDays = new Set(displaySnaps.map(s => s.day)).size;
  const useDayOnlyLbl = uniqueDays >= 3 && (nPts > 8 || chartTrendGranularity === 'day' || useTimeScale);
  const minLabelGapPx = useDayOnlyLbl ? 52 : 96;

  if (useTimeScale && uniqueDays >= 3) {
    const startD = Math.floor(minT);
    const endD = Math.ceil(maxT);
    const spanD = Math.max(1, endD - startD);
    const stepD = spanD <= 14 ? 1 : (spanD <= 32 ? 2 : (spanD <= 75 ? 5 : 10));
    const endX = ptXCoords[nPts - 1];
    let lastX = -999;

    const drawTimeTick = (d, x, isEdge, isCur) => {
      tSvg.appendChild(chartSvgEl('line', {
        x1: x, y1: pT, x2: x, y2: tH - pB,
        stroke: '#2b2d42', 'stroke-width': 1, 'stroke-dasharray': '3 3'
      }));
      const anchor = isEdge === 'start' ? 'start' : (isEdge === 'end' ? 'end' : 'middle');
      const xt = chartSvgEl('text', {
        x, y: tH - pB + 18, 'text-anchor': anchor,
        fill: isCur ? '#89dceb' : '#a6adc8',
        'font-size': 11, 'font-weight': isCur ? 'bold' : 'normal'
      });
      xt.textContent = `D${d}`;
      tSvg.appendChild(xt);
    };

    drawTimeTick(displaySnaps[0].day, ptXCoords[0], 'start', displaySnaps[0].isCurrent);
    lastX = ptXCoords[0];
    for (let d = startD + 1; d < endD; d++) {
      if (d % stepD !== 0) continue;
      const x = dayToTimeX(d);
      if (x - lastX >= minLabelGapPx && endX - x >= minLabelGapPx) {
        drawTimeTick(d, x, null, false);
        lastX = x;
      }
    }
    if (endX - lastX >= 32) {
      drawTimeTick(displaySnaps[nPts - 1].day, endX, 'end', displaySnaps[nPts - 1].isCurrent);
    }
  } else {
    displaySnaps.forEach((s, i) => {
      const isDayBoundary = i > 0 && s.day !== displaySnaps[i - 1].day;
      if (!isDayBoundary && nPts > 24) return;
      const x = ptXCoords[i];
      tSvg.appendChild(chartSvgEl('line', {
        x1: x, y1: pT, x2: x, y2: tH - pB,
        stroke: isDayBoundary ? '#313244' : '#1b1c2a',
        'stroke-width': 1,
        'stroke-dasharray': isDayBoundary ? '3 3' : null
      }));
    });

    const labelIndices = [];
    let lastX = -999;
    const endX = ptXCoords[nPts - 1];
    for (let i = 0; i < nPts; i++) {
      const isDayStart = i === 0 || displaySnaps[i].day !== displaySnaps[i - 1].day;
      if (useDayOnlyLbl && !isDayStart) continue;
      const x = ptXCoords[i];
      if (i === 0 || (x - lastX >= minLabelGapPx && endX - x >= minLabelGapPx)) {
        labelIndices.push(i);
        lastX = x;
      }
    }
    if (labelIndices[labelIndices.length - 1] !== nPts - 1 && endX - lastX >= 32) {
      labelIndices.push(nPts - 1);
    }

    labelIndices.forEach(i => {
      const s = displaySnaps[i];
      const x = ptXCoords[i];
      const anchor = i === 0 ? 'start' : (i === nPts - 1 ? 'end' : 'middle');
      const xt = chartSvgEl('text', {
        x, y: tH - pB + 18,
        'text-anchor': anchor,
        fill: s.isCurrent ? '#89dceb' : '#a6adc8',
        'font-size': 11,
        'font-weight': s.isCurrent ? 'bold' : 'normal'
      });
      xt.textContent = useDayOnlyLbl ? `D${s.day}` : `D${s.day} ${getChartSlotShort(s.slot)}`;
      tSvg.appendChild(xt);
    });
  }

  // 單女角好感／開發模式：疊加重要里程碑垂直虛線與頂部圖示標記
  const msByDay = new Map();
  if (hasMilestones) {
    milestones.forEach(ev => {
      if (!msByDay.has(ev.day)) msByDay.set(ev.day, []);
      msByDay.get(ev.day).push(ev);
    });
    let lastMsX = -999;
    msByDay.forEach((evList, d) => {
      const mx = dayToTimeX(d);
      if (mx < pL - 2 || mx > tW - pR + 2) return;
      const topEv = evList[0];
      tSvg.appendChild(chartSvgEl('line', {
        x1: mx, y1: pT - 6, x2: mx, y2: tH - pB,
        stroke: topEv.color, 'stroke-width': 1.1, 'stroke-dasharray': '2 4', 'stroke-opacity': 0.5
      }));
      if (mx - lastMsX >= 18) {
        const iconTx = chartSvgEl('text', {
          x: mx, y: pT - 12, 'text-anchor': 'middle', 'font-size': 11,
          fill: topEv.color, style: 'cursor:pointer;'
        });
        iconTx.textContent = topEv.icon;
        tSvg.appendChild(iconTx);
        lastMsX = mx;
      }
    });
  }

  // 折線路徑
  visibleSeries.forEach(sr => {
    const dStr = sr.pts.map((v, i) => `${i === 0 ? 'M' : 'L'} ${ptXCoords[i].toFixed(1)} ${valToY(v).toFixed(1)}`).join(' ');
    const pathEl = chartSvgEl('path', {
      d: dStr,
      fill: 'none',
      stroke: sr.color,
      'stroke-width': showStaticDots ? 2.5 : 2.1,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      class: 'chart-trend-path'
    });
    pathNodesById.set(sr.id, pathEl);
    tSvg.appendChild(pathEl);

    if (showStaticDots) {
      sr.pts.forEach((v, i) => {
        tSvg.appendChild(chartSvgEl('circle', {
          cx: ptXCoords[i], cy: valToY(v), r: 3.6,
          fill: '#181825', stroke: sr.color, 'stroke-width': 2.0,
          'pointer-events': 'none'
        }));
      });
    }
  });

  // 互動十字準線（依實際像素 X 吸附最近檔點，同時支援真實天數軸與等距檔點）
  const crossLayer = chartSvgEl('g', { style: 'display:none; pointer-events:none;' });
  const crossLine = chartSvgEl('line', {
    x1: pL, y1: pT, x2: pL, y2: tH - pB,
    stroke: '#89dceb', 'stroke-width': 1.2, 'stroke-dasharray': '4 3', 'stroke-opacity': 0.85
  });
  crossLayer.appendChild(crossLine);

  const activeDots = visibleSeries.map(sr => {
    const c = chartSvgEl('circle', {
      cx: pL, cy: pT, r: 5.0,
      fill: '#181825', stroke: sr.color, 'stroke-width': 2.5
    });
    crossLayer.appendChild(c);
    return { sr, el: c };
  });
  tSvg.appendChild(crossLayer);

  const hitRect = chartSvgEl('rect', {
    x: pL, y: pT, width: plotW, height: plotH,
    fill: 'transparent', style: 'cursor:crosshair;'
  });
  let lastHoverIdx = -1;
  hitRect.addEventListener('mousemove', (ev) => {
    const rect = tSvg.getBoundingClientRect();
    const svgX = ((ev.clientX - rect.left) / Math.max(1, rect.width)) * tW;
    let idx = 0;
    let minDist = Infinity;
    for (let i = 0; i < nPts; i++) {
      const dist = Math.abs(ptXCoords[i] - svgX);
      if (dist < minDist) { minDist = dist; idx = i; }
    }
    if (idx === lastHoverIdx) {
      moveTip(ev);
      return;
    }
    lastHoverIdx = idx;
    const cx = ptXCoords[idx];

    crossLayer.style.display = '';
    crossLine.setAttribute('x1', cx.toFixed(1));
    crossLine.setAttribute('x2', cx.toFixed(1));
    activeDots.forEach(({ sr, el }) => {
      el.setAttribute('cx', cx.toFixed(1));
      el.setAttribute('cy', valToY(sr.pts[idx]).toFixed(1));
    });

    const s = displaySnaps[idx];
    const rowsHtml = visibleSeries
      .map(sr => {
        const v = sr.pts[idx];
        const prevV = idx > 0 ? sr.pts[idx - 1] : null;
        const delta = prevV !== null ? (Math.round((v - prevV) * 10) / 10) : null;
        const dHtml = delta !== null && delta !== 0
          ? `<span style="color:${delta > 0 ? '#a6e3a1' : '#f38ba8'}; font-size:0.9em; margin-left:4px;">(${delta > 0 ? '+' : ''}${delta})</span>`
          : '';
        return { v, html: `<div class="chart-tt-row"><span class="chart-leg-dot" style="background:${sr.color};"></span><span class="chart-tt-name">${escapeHtml(sr.label)}</span><span class="chart-tt-val"><strong>${v}</strong>${dHtml}</span></div>` };
      })
      .sort((a, b) => b.v - a.v)
      .map(x => x.html)
      .join('');

    // 若單女角模式於此日（或跨檔前一日區間）有里程碑，於 Tooltip 底部附帶摘要
    let msHtml = '';
    if (hasMilestones) {
      const prevDay = idx > 0 ? displaySnaps[idx - 1].day : s.day;
      const hitMs = milestones.filter(m => m.day === s.day || (m.day > prevDay && m.day <= s.day));
      if (hitMs.length > 0) {
        const msRows = hitMs.slice(0, 4).map(m =>
          `<div class="chart-tt-row"><span>${m.icon}</span><span class="chart-tt-name">D${m.day} ${escapeHtml(m.shortLabel)} · ${escapeHtml(m.detail)}</span></div>`
        ).join('');
        msHtml = `<div style="margin-top:6px; padding-top:5px; border-top:1px dashed #313244;">${msRows}</div>`;
      }
    }

    const tickSub = s.tick > 0 ? ` · tick ${s.tick}` : '';
    showTip(
      ev,
      `D${s.day} ${getChartSlotShort(s.slot)}${s.isCurrent ? ` ${L('ov.chart.trend_cur_tag')}` : ''}`,
      `${s.fileName}${tickSub}`,
      `<div class="chart-tt-list">${rowsHtml}</div>${msHtml}`
    );
  });
  hitRect.addEventListener('mouseleave', () => {
    lastHoverIdx = -1;
    crossLayer.style.display = 'none';
    hideTip();
  });
  tSvg.appendChild(hitRect);

  tWrap.appendChild(tSvg);
  trendCard.appendChild(tWrap);
}

function _sliceTrendSnapsByZoom(displaySnaps, zoomRange) {
  if (!zoomRange || displaySnaps.length <= 2) return displaySnaps;
  const inside = displaySnaps.filter(s => s.day >= zoomRange.start && s.day <= zoomRange.end);
  if (inside.length >= 2) return inside;
  // 若縮放視窗內少於 2 個檔點，自動補齊前後最鄰近的邊界檔點以維持連續曲線
  let leftIdx = 0;
  let rightIdx = displaySnaps.length - 1;
  for (let i = 0; i < displaySnaps.length; i++) {
    if (displaySnaps[i].day <= zoomRange.start) leftIdx = i;
    if (displaySnaps[i].day >= zoomRange.end) { rightIdx = i; break; }
  }
  if (rightIdx <= leftIdx) rightIdx = Math.min(displaySnaps.length - 1, leftIdx + 1);
  return displaySnaps.slice(leftIdx, rightIdx + 1);
}

function _buildMergedAndDisplaySnaps() {
  const curSnap = extractTrendSnapshot(saveData, originalFileName || 'current.json', true);
  const mergedSnaps = curSnap
    ? chartTrendExtSnapshots.filter(s => s.key !== curSnap.key)
    : [...chartTrendExtSnapshots];
  if (curSnap) mergedSnaps.push(curSnap);
  mergedSnaps.sort(compareTrendSnaps);

  if (mergedSnaps.length >= TREND_AUTO_DAY_THRESHOLD && !_chartTrendGranUserSet && chartTrendGranularity !== 'day') {
    chartTrendGranularity = 'day';
    _chartTrendAutoDayApplied = true;
  }
  const displaySnaps = aggregateTrendSnaps(mergedSnaps, chartTrendGranularity);
  return { mergedSnaps, displaySnaps };
}

function _renderTimelineTrendCard(host, { hKeys, activeMen, activeManIndexMap, showTip, moveTip, hideTip, rerenderTrend, rerenderTrendAndCausal, rerenderAfterZoom, precomputedSnaps }) {
  const trendCard = document.createElement('div');
  trendCard.className = 'card';
  trendCard.style.marginBottom = '14px';

  trendCard.addEventListener('dragover', (e) => {
    e.preventDefault();
    e.stopPropagation();
    trendCard.classList.add('chart-drop-active');
  });
  trendCard.addEventListener('dragleave', (e) => {
    if (!trendCard.contains(e.relatedTarget)) {
      trendCard.classList.remove('chart-drop-active');
    }
  });
  trendCard.addEventListener('drop', (e) => {
    e.preventDefault();
    e.stopPropagation();
    trendCard.classList.remove('chart-drop-active');
    if (e.dataTransfer?.files?.length) {
      addExternalTrendFiles(e.dataTransfer.files, rerenderTrendAndCausal);
    }
  });

  const trHead = document.createElement('h3');
  trHead.innerHTML = `<span>${L('ov.chart.trend_title')}</span>`;

  const trRight = document.createElement('div');
  trRight.style.cssText = 'display:flex; align-items:center; gap:6px; flex-wrap:wrap;';

  const fileLbl = document.createElement('label');
  fileLbl.className = 'btn small-btn';
  fileLbl.textContent = L('ov.chart.trend_btn_load');
  const fileInp = document.createElement('input');
  fileInp.type = 'file';
  fileInp.multiple = true;
  fileInp.accept = '.json,.save,.txt';
  fileInp.onchange = (e) => {
    addExternalTrendFiles(e.target.files, rerenderTrendAndCausal);
    e.target.value = '';
  };
  fileLbl.appendChild(fileInp);
  trRight.appendChild(fileLbl);

  if (chartTrendExtSnapshots.length > 0) {
    const clrBtn = document.createElement('button');
    clrBtn.type = 'button';
    clrBtn.className = 'small-btn secondary';
    clrBtn.textContent = L('ov.chart.trend_btn_clear');
    clrBtn.onclick = () => {
      chartTrendExtSnapshots = [];
      chartTrendZoom = null;
      chartTrendDrawerOpen = false;
      chartTrendGranularity = 'all';
      _chartTrendGranUserSet = false;
      _chartTrendAutoDayApplied = false;
      _chartCausalCache = { sig: '', intervals: null };
      _chartCollapsedIntervals.clear();
      _chartCausalAutoFoldSig = '';
      rerenderTrendAndCausal();
    };
    trRight.appendChild(clrBtn);
  }
  trHead.appendChild(trRight);
  trendCard.appendChild(trHead);

  const trHint = document.createElement('div');
  trHint.className = 'hint';
  trHint.textContent = L('ov.chart.trend_hint');
  trendCard.appendChild(trHint);

  const { mergedSnaps, displaySnaps } = precomputedSnaps || _buildMergedAndDisplaySnaps();

  const buildSnapChips = (list) => {
    const strip = document.createElement('div');
    strip.className = list.length > 8 ? 'chart-snap-strip is-drawer' : 'chart-snap-strip';
    list.forEach(s => {
      const chip = document.createElement('span');
      chip.className = `mini-tag ${s.isCurrent ? 'info' : ''}`;
      chip.style.padding = '3px 8px';
      const slotTxt = getChartSlotShort(s.slot);
      chip.innerHTML = `<strong>D${escapeHtml(s.day)} ${escapeHtml(slotTxt)}</strong> · ${escapeHtml(s.fileName)}${s.isCurrent ? ` <em>${L('ov.chart.trend_cur_tag')}</em>` : ''}`;
      if (!s.isCurrent) {
        const x = document.createElement('span');
        x.textContent = ' ✕';
        x.style.cssText = 'color:#f38ba8; cursor:pointer; font-weight:bold; margin-left:4px;';
        x.onclick = () => {
          chartTrendExtSnapshots = chartTrendExtSnapshots.filter(item => item.key !== s.key);
          rerenderTrendAndCausal();
        };
        chip.appendChild(x);
      }
      strip.appendChild(chip);
    });
    return strip;
  };

  if (mergedSnaps.length > 8) {
    const firstS = mergedSnaps[0];
    const lastS = mergedSnaps[mergedSnaps.length - 1];
    const rangeStr = `D${firstS.day} ${getChartSlotShort(firstS.slot)} ～ D${lastS.day} ${getChartSlotShort(lastS.slot)}`;
    const drawerBar = document.createElement('div');
    drawerBar.className = 'chart-snap-drawer-bar';

    const sumSpan = document.createElement('span');
    const aggBadge = displaySnaps.length !== mergedSnaps.length
      ? ` <span class="mini-tag info">${L('ov.chart.trend_drawer_shown', { n: displaySnaps.length })}</span>`
      : '';
    const autoDayBadge = (_chartTrendAutoDayApplied && chartTrendGranularity === 'day')
      ? ` <span class="mini-tag warn">${escapeHtml(L('ov.chart.trend_auto_day_badge'))}</span>`
      : '';
    sumSpan.innerHTML = `${L('ov.chart.trend_drawer_sum', { n: mergedSnaps.length, range: escapeHtml(rangeStr) })}${aggBadge}${autoDayBadge}`;

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'small-btn secondary';
    toggleBtn.textContent = chartTrendDrawerOpen ? L('ov.chart.trend_drawer_close') : L('ov.chart.trend_drawer_open');
    toggleBtn.onclick = () => { chartTrendDrawerOpen = !chartTrendDrawerOpen; rerenderTrend(); };

    drawerBar.append(sumSpan, toggleBtn);
    trendCard.appendChild(drawerBar);
    if (chartTrendDrawerOpen) {
      trendCard.appendChild(buildSnapChips(mergedSnaps));
    }
  } else {
    trendCard.appendChild(buildSnapChips(mergedSnaps));
  }

  const trCtrlBar = document.createElement('div');
  trCtrlBar.className = 'graph-filter-bar';

  const trLeftGroup = document.createElement('div');
  trLeftGroup.style.cssText = 'display:flex; align-items:center; gap:8px; flex-wrap:wrap;';

  // 5 種高價值趨勢視角
  const trModeSeg = document.createElement('div');
  trModeSeg.className = 'ov-seg-group';
  [
    { id: 'men_race',      label: L('ov.chart.trend_m_men_race') },
    { id: 'hero_race',     label: L('ov.chart.trend_m_hero_race') },
    { id: 'hero_aff',      label: L('ov.chart.trend_m_h_aff_dev') },
    { id: 'all_hero_prog', label: L('ov.chart.trend_m_all_prog') },
    { id: 'all_hypno',     label: L('ov.chart.trend_m_all_hypno') }
  ].forEach(m => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `ov-seg-btn ${chartTrendMode === m.id ? 'active' : ''}`;
    b.textContent = m.label;
    b.onclick = () => { chartTrendMode = m.id; rerenderTrend(); };
    trModeSeg.appendChild(b);
  });
  trLeftGroup.appendChild(trModeSeg);

  // 視角專屬子指標切換
  if (chartTrendMode === 'men_race' || chartTrendMode === 'hero_race') {
    const curSub = _getTrendSubMetricKey();
    const subOpts = [
      { id: 'sex',      label: L('ov.chart.trend_sub_sex') },
      { id: 'orgasms',  label: L('ov.chart.trend_sub_orgasms') },
      { id: 'creampie', label: L('ov.chart.trend_sub_creampie') }
    ];
    if (chartTrendMode === 'men_race') {
      subOpts.push({ id: 'lovers', label: L('ov.chart.trend_sub_lovers') });
    }
    const subSeg = document.createElement('div');
    subSeg.className = 'ov-seg-group';
    subOpts.forEach(o => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `ov-seg-btn ${curSub === o.id ? 'active' : ''}`;
      b.textContent = o.label;
      b.onclick = () => { chartTrendRaceMetric = o.id; rerenderTrend(); };
      subSeg.appendChild(b);
    });
    trLeftGroup.appendChild(subSeg);
  } else if (chartTrendMode === 'hero_aff') {
    const subSeg = document.createElement('div');
    subSeg.className = 'ov-seg-group';
    [
      { id: 'aff', label: L('ov.chart.trend_sub_aff') },
      { id: 'dev', label: L('ov.chart.trend_sub_dev') }
    ].forEach(o => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `ov-seg-btn ${chartTrendHeroMetric === o.id ? 'active' : ''}`;
      b.textContent = o.label;
      b.onclick = () => { chartTrendHeroMetric = o.id; rerenderTrend(); };
      subSeg.appendChild(b);
    });
    trLeftGroup.appendChild(subSeg);
  } else if (chartTrendMode === 'all_hero_prog') {
    const subSeg = document.createElement('div');
    subSeg.className = 'ov-seg-group';
    [
      { id: 'totalSex', label: L('ov.chart.trend_sub_sex') },
      { id: 'partsSum', label: L('ov.chart.trend_sub_parts') }
    ].forEach(o => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `ov-seg-btn ${chartTrendProgMetric === o.id ? 'active' : ''}`;
      b.textContent = o.label;
      b.onclick = () => { chartTrendProgMetric = o.id; rerenderTrend(); };
      subSeg.appendChild(b);
    });
    trLeftGroup.appendChild(subSeg);
  }

  if (mergedSnaps.length >= 2) {
    // 真實時間軸 vs 等距檔點
    const scaleSeg = document.createElement('div');
    scaleSeg.className = 'ov-seg-group';
    [
      { id: 'time',  label: L('ov.chart.trend_scale_time') },
      { id: 'index', label: L('ov.chart.trend_scale_index') }
    ].forEach(sc => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `ov-seg-btn ${chartTrendScale === sc.id ? 'active' : ''}`;
      b.textContent = sc.label;
      b.onclick = () => { chartTrendScale = sc.id; rerenderTrend(); };
      scaleSeg.appendChild(b);
    });
    trLeftGroup.appendChild(scaleSeg);

    const granSeg = document.createElement('div');
    granSeg.className = 'ov-seg-group';
    [
      { id: 'all',  label: L('ov.chart.trend_gran_all') },
      { id: 'slot', label: L('ov.chart.trend_gran_slot') },
      { id: 'day',  label: L('ov.chart.trend_gran_day') }
    ].forEach(g => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `ov-seg-btn ${chartTrendGranularity === g.id ? 'active' : ''}`;
      b.textContent = g.label;
      b.onclick = () => {
        chartTrendGranularity = g.id;
        _chartTrendGranUserSet = true;
        _chartTrendAutoDayApplied = false;
        rerenderTrendAndCausal();
      };
      granSeg.appendChild(b);
    });
    trLeftGroup.appendChild(granSeg);
  }
  trCtrlBar.appendChild(trLeftGroup);

  if (chartTrendMode === 'hero_aff' || chartTrendMode === 'hero_race') {
    const hPick = document.createElement('div');
    hPick.className = 'pill-group';
    hKeys.forEach(k => {
      const p = document.createElement('button');
      p.type = 'button';
      p.className = `pill ${chartTrendHero === k ? 'selected' : ''}`;
      p.textContent = getHeroineName(k, true);
      p.onclick = () => { chartTrendHero = k; rerenderTrend(); };
      hPick.appendChild(p);
    });
    trCtrlBar.appendChild(hPick);
  }
  trendCard.appendChild(trCtrlBar);

  if (mergedSnaps.length < 2) {
    const dropPrompt = document.createElement('div');
    dropPrompt.className = 'chart-drop-empty';
    dropPrompt.textContent = L('ov.chart.trend_need_more');
    trendCard.appendChild(dropPrompt);
  } else if (displaySnaps.length < 2) {
    const granPrompt = document.createElement('div');
    granPrompt.className = 'chart-drop-empty';
    granPrompt.textContent = L('ov.chart.trend_gran_need_more');
    trendCard.appendChild(granPrompt);
  } else {
    const fullMinDay = displaySnaps[0].day;
    const fullMaxDay = displaySnaps[displaySnaps.length - 1].day;
    const normZoom = _normalizeBrushRange(chartTrendZoom, fullMinDay, fullMaxDay);
    const zoomedSnaps = normZoom.isZoomed
      ? _sliceTrendSnapsByZoom(displaySnaps, normZoom)
      : displaySnaps;

    const fullSeries = _buildTimelineTrendSeries(displaySnaps, hKeys, activeMen, activeManIndexMap);
    const zoomedSeries = normZoom.isZoomed
      ? _buildTimelineTrendSeries(zoomedSnaps, hKeys, activeMen, activeManIndexMap)
      : fullSeries;

    const subMetric = _getTrendSubMetricKey();
    const hidKeyOf = (id) => `${chartTrendMode}|${subMetric}|${id}`;
    const visibleSeries = zoomedSeries.filter(sr => !chartTrendHiddenKeys.has(hidKeyOf(sr.id)));
    const pathNodesById = new Map();

    _renderTimelineTrendLegend(trendCard, zoomedSeries, visibleSeries, pathNodesById, hidKeyOf, rerenderTrend);

    if (visibleSeries.length === 0) {
      const allHid = document.createElement('div');
      allHid.className = 'chart-drop-empty';
      allHid.textContent = L('ov.chart.trend_all_hidden');
      trendCard.appendChild(allHid);
    } else {
      const milestones = chartTrendMode === 'hero_aff'
        ? _collectTrendHeroMilestones(chartTrendHero, zoomedSnaps[0].day, zoomedSnaps[zoomedSnaps.length - 1].day)
        : [];
      _renderTimelineTrendSvgChart(trendCard, zoomedSnaps, visibleSeries, pathNodesById, {
        milestones, showTip, moveTip, hideTip
      });
    }

    // 底部 SteamDB 風格日期區間刷選條（附全局趨勢縮圖預覽）
    if (fullMaxDay - fullMinDay >= 2) {
      const previewSeries = fullSeries.filter(sr => !chartTrendHiddenKeys.has(hidKeyOf(sr.id))).slice(0, 6);
      const pvVals = previewSeries.flatMap(sr => sr.pts);
      const pvMin = pvVals.length ? Math.min(0, ...pvVals) : 0;
      const pvMax = pvVals.length ? Math.max(1, ...pvVals) : 1;

      const brushEl = _createChartRangeBrush({
        minDay: fullMinDay,
        maxDay: fullMaxDay,
        range: chartTrendZoom,
        onChange: (nextRange) => {
          chartTrendZoom = nextRange;
          if (!nextRange) chartCausalSyncZoom = false;
          rerenderAfterZoom();
        },
        buildPreview: (svg, { h, valToX }) => {
          previewSeries.forEach(sr => {
            const dStr = sr.pts.map((v, i) => {
              const x = valToX(displaySnaps[i].day);
              const y = (h - 7) - ((v - pvMin) / Math.max(1, pvMax - pvMin)) * (h - 14);
              return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
            }).join(' ');
            svg.appendChild(chartSvgEl('path', {
              d: dStr, fill: 'none', stroke: sr.color, 'stroke-width': 1.2, 'stroke-opacity': 0.55,
              'pointer-events': 'none'
            }));
          });
        }
      });
      if (brushEl) trendCard.appendChild(brushEl);
    }
  }
  host.appendChild(trendCard);
  return displaySnaps;
}

// ------------------------------------------
// 3. 🔥 關鍵戰局轉折紀事（雙欄緊湊卡片・分類統計快篩・自動摺疊舊區間）
// ------------------------------------------
function _renderTimelineCausalCard(host, displaySnaps, { hKeys, rerender }) {
  if (displaySnaps.length < 2) return;

  const snapSig = displaySnaps.map(s => (
    typeof AnalyticsEngine.computeTrendSnapSignature === 'function'
      ? AnalyticsEngine.computeTrendSnapSignature(s)
      : (s.isCurrent ? `CUR:${s.day}:${s.slotIdx}:${s.tick}` : s.key)
  )).join('||');
  let rawIntervals = _chartCausalCache.sig === snapSig ? _chartCausalCache.intervals : null;
  if (!rawIntervals) {
    rawIntervals = AnalyticsEngine.analyzeTrendCausality(displaySnaps);
    _chartCausalCache = { sig: snapSig, intervals: rawIntervals };
  }

  const allFindings = rawIntervals.flatMap(iv => iv.findings);
  const catCounts = { all: allFindings.length, preg: 0, rel: 0, body: 0, dark: 0 };
  allFindings.forEach(f => {
    if (catCounts[f.category] !== undefined) catCounts[f.category]++;
  });

  const matchCat = (f) => (chartCausalCatFilter === 'all' ? true : f.category === chartCausalCatFilter);
  const catFilteredFindings = allFindings.filter(matchCat);
  const involvedHeroKeys = hKeys.filter(k => catFilteredFindings.some(f => f.hKey === k));
  if (chartCausalHeroFilter !== 'all' && !involvedHeroKeys.includes(chartCausalHeroFilter)) {
    chartCausalHeroFilter = 'all';
  }

  const matchFinding = (f) => {
    if (!matchCat(f)) return false;
    if (chartCausalHeroFilter !== 'all' && f.hKey !== chartCausalHeroFilter) return false;
    return true;
  };

  const hasTrendZoom = Boolean(chartTrendZoom);
  const orderedIntervals = chartCausalReverse ? [...rawIntervals].reverse() : rawIntervals;
  let shownIntervals = orderedIntervals
    .map(iv => ({
      ...iv,
      ivKey: `${iv.fromSnap.fileName}->${iv.toSnap.fileName}|${iv.fromSnap.day}:${iv.toSnap.day}`,
      shownFindings: iv.findings.filter(matchFinding)
    }))
    .filter(iv => iv.shownFindings.length > 0);

  if (chartCausalSyncZoom && hasTrendZoom) {
    shownIntervals = shownIntervals.filter(iv =>
      iv.toSnap.day >= chartTrendZoom.start && iv.fromSnap.day <= chartTrendZoom.end
    );
  }

  // 大量存檔（顯示區間 > 8）首次載入自動僅展開最新 5 個區間、摺疊其餘較舊區間以大幅削減 DOM 負擔
  const autoFoldKey = `${snapSig}|${chartCausalSyncZoom && hasTrendZoom ? `${chartTrendZoom.start}-${chartTrendZoom.end}` : 'all'}`;
  if (shownIntervals.length > CAUSAL_AUTO_FOLD_THRESHOLD && _chartCausalAutoFoldSig !== autoFoldKey) {
    _chartCausalAutoFoldSig = autoFoldKey;
    const newestKeys = new Set(
      shownIntervals
        .slice()
        .sort((a, b) => (b.toSnap.day - a.toSnap.day) || (b.fromSnap.day - a.fromSnap.day))
        .slice(0, CAUSAL_AUTO_EXPAND_RECENT)
        .map(iv => iv.ivKey)
    );
    _chartCollapsedIntervals.clear();
    shownIntervals.forEach(iv => {
      if (!newestKeys.has(iv.ivKey)) _chartCollapsedIntervals.add(iv.ivKey);
    });
  }

  const causalCard = document.createElement('div');
  causalCard.className = 'card';

  const cHead = document.createElement('h3');
  cHead.innerHTML = `<span>${L('ov.chart.causal_title')}</span>`;

  const cRight = document.createElement('div');
  cRight.className = 'ov-toolbar-right';

  if (hasTrendZoom) {
    const syncLbl = document.createElement('label');
    syncLbl.className = 'graph-inline-check';
    const syncChk = document.createElement('input');
    syncChk.type = 'checkbox';
    syncChk.checked = chartCausalSyncZoom;
    syncChk.onchange = (e) => {
      chartCausalSyncZoom = e.target.checked;
      _chartCausalAutoFoldSig = '';
      rerender();
    };
    syncLbl.append(syncChk, document.createTextNode(L('ov.chart.causal_sync_zoom')));
    cRight.appendChild(syncLbl);
  }

  if (shownIntervals.length > CAUSAL_AUTO_EXPAND_RECENT) {
    const recentBtn = document.createElement('button');
    recentBtn.type = 'button';
    recentBtn.className = 'small-btn secondary';
    recentBtn.textContent = L('ov.chart.causal_recent_5');
    recentBtn.onclick = () => {
      const newestKeys = new Set(
        shownIntervals
          .slice()
          .sort((a, b) => (b.toSnap.day - a.toSnap.day) || (b.fromSnap.day - a.fromSnap.day))
          .slice(0, CAUSAL_AUTO_EXPAND_RECENT)
          .map(iv => iv.ivKey)
      );
      _chartCollapsedIntervals.clear();
      shownIntervals.forEach(iv => {
        if (!newestKeys.has(iv.ivKey)) _chartCollapsedIntervals.add(iv.ivKey);
      });
      rerender();
    };
    cRight.appendChild(recentBtn);
  }

  if (shownIntervals.length > 1) {
    const allCollapsed = shownIntervals.every(iv => _chartCollapsedIntervals.has(iv.ivKey));
    const foldAllBtn = document.createElement('button');
    foldAllBtn.type = 'button';
    foldAllBtn.className = 'small-btn secondary';
    foldAllBtn.textContent = allCollapsed ? L('ov.chart.causal_expand_all') : L('ov.chart.causal_collapse_all');
    foldAllBtn.onclick = () => {
      if (allCollapsed) {
        shownIntervals.forEach(iv => _chartCollapsedIntervals.delete(iv.ivKey));
      } else {
        shownIntervals.forEach(iv => _chartCollapsedIntervals.add(iv.ivKey));
      }
      rerender();
    };
    cRight.appendChild(foldAllBtn);
  }

  const ordBtn = document.createElement('button');
  ordBtn.type = 'button';
  ordBtn.className = 'small-btn secondary';
  ordBtn.textContent = chartCausalReverse ? L('ov.chart.causal_ord_desc') : L('ov.chart.causal_ord_asc');
  ordBtn.onclick = () => { chartCausalReverse = !chartCausalReverse; rerender(); };
  cRight.appendChild(ordBtn);

  cHead.appendChild(cRight);
  causalCard.appendChild(cHead);

  const cHint = document.createElement('div');
  cHint.className = 'hint';
  cHint.textContent = L('ov.chart.causal_hint');
  causalCard.appendChild(cHint);

  const collapsedCount = shownIntervals.filter(iv => _chartCollapsedIntervals.has(iv.ivKey)).length;
  if (collapsedCount > 0 && shownIntervals.length > CAUSAL_AUTO_FOLD_THRESHOLD) {
    const foldBanner = document.createElement('button');
    foldBanner.type = 'button';
    foldBanner.className = 'small-btn secondary';
    foldBanner.style.cssText = 'margin-bottom:8px; font-size:0.8em; color:#89dceb; border-color:#89dceb55;';
    foldBanner.textContent = L('ov.chart.causal_auto_folded', { n: collapsedCount });
    foldBanner.onclick = () => {
      shownIntervals.forEach(iv => _chartCollapsedIntervals.delete(iv.ivKey));
      rerender();
    };
    causalCard.appendChild(foldBanner);
  }

  // 頂部分類統計快篩條
  const catBar = document.createElement('div');
  catBar.className = 'chart-turn-summary-bar';
  [
    { id: 'all',  label: L('ov.chart.causal_cat_all',  { n: catCounts.all }) },
    { id: 'preg', label: L('ov.chart.causal_cat_preg', { n: catCounts.preg }) },
    { id: 'rel',  label: L('ov.chart.causal_cat_rel',  { n: catCounts.rel }) },
    { id: 'body', label: L('ov.chart.causal_cat_body', { n: catCounts.body }) },
    { id: 'dark', label: L('ov.chart.causal_cat_dark', { n: catCounts.dark }) }
  ].forEach(cat => {
    const p = document.createElement('span');
    p.className = `pill ${chartCausalCatFilter === cat.id ? 'selected' : ''}`;
    p.textContent = cat.label;
    p.onclick = () => { chartCausalCatFilter = cat.id; rerender(); };
    catBar.appendChild(p);
  });
  causalCard.appendChild(catBar);

  if (involvedHeroKeys.length > 1) {
    const hBar = document.createElement('div');
    hBar.className = 'pill-group';
    hBar.style.marginBottom = '10px';
    const allP = document.createElement('span');
    allP.className = `pill ${chartCausalHeroFilter === 'all' ? 'selected' : ''}`;
    allP.textContent = L('ov.chart.eff_filter_all', { n: catFilteredFindings.length });
    allP.onclick = () => { chartCausalHeroFilter = 'all'; rerender(); };
    hBar.appendChild(allP);

    involvedHeroKeys.forEach(k => {
      const p = document.createElement('span');
      p.className = `pill ${chartCausalHeroFilter === k ? 'selected' : ''}`;
      p.textContent = getHeroineName(k, true);
      p.onclick = () => { chartCausalHeroFilter = k; rerender(); };
      hBar.appendChild(p);
    });
    causalCard.appendChild(hBar);
  }

  const actorLinkHtml = (aId) => {
    if (!aId) return '';
    const disp = getChartActorDisplay(aId);
    const jumpKey = aId === 'pc' ? 'pc' : `man:${aId}`;
    return isChartActorJumpable(aId)
      ? `<span class="char-link" role="button" tabindex="0" data-jump-char="${escapeHtml(jumpKey)}">${escapeHtml(disp)}</span>`
      : `<span style="color:#7f849c;">${escapeHtml(disp)}</span>`;
  };
  const heroLinkHtml = (hKey) => (
    saveData?.heroines?.[hKey]
      ? `<span class="char-link ${getHeroColorClass(hKey)}" role="button" tabindex="0" data-jump-char="hero:${escapeHtml(hKey)}">${escapeHtml(getHeroineName(hKey, true))}</span>`
      : `<span style="color:#7f849c;">${escapeHtml(getHeroineName(hKey, true))}</span>`
  );
  const fmtDeltaHtml = (d) => {
    const col = d > 0 ? '#a6e3a1' : '#f38ba8';
    return `<strong style="color:${col};">${d > 0 ? '+' : ''}${d}</strong>`;
  };

  if (shownIntervals.length === 0) {
    const emptyEl = document.createElement('div');
    emptyEl.className = 'chart-preg-empty-bar';
    emptyEl.style.marginBottom = '0';
    emptyEl.textContent = L('ov.chart.causal_empty');
    causalCard.appendChild(emptyEl);
  } else {
    const listWrap = document.createElement('div');
    listWrap.className = 'chart-causal-intervals';

    shownIntervals.forEach(iv => {
      const isCollapsed = _chartCollapsedIntervals.has(iv.ivKey);
      const box = document.createElement('div');
      box.className = `chart-causal-interval ${isCollapsed ? 'is-collapsed' : ''}`;

      const fromLbl = `D${iv.fromSnap.day} ${getChartSlotShort(iv.fromSnap.slot)}`;
      const toLbl = `D${iv.toSnap.day} ${getChartSlotShort(iv.toSnap.slot)}`;
      const spanBadgeHtml = iv.spanDays >= 2
        ? `<span class="mini-tag">+${iv.spanDays}d</span>`
        : '';

      let drugBadgeHtml = '';
      if (iv.drugCount > 0) {
        const tipLines = (iv.drugSummary || []).map(ds => {
          const dName = getChartDrugLabel(ds.drug, ds.via);
          const viaSub = formatChartDrugViaLabel(ds.via);
          const tNames = ds.targets.map(id => saveData.heroines?.[id] ? getHeroineName(id, true) : getChartActorDisplay(id)).join('、');
          return `<div>💊 <strong>${escapeHtml(dName)}${escapeHtml(viaSub)} ×${ds.count}</strong>${tNames ? ` → ${escapeHtml(tNames)}` : ''}</div>`;
        }).join('');
        drugBadgeHtml = `<span class="mini-tag warn" data-ctip-title="${escapeHtml(`${fromLbl} ➔ ${toLbl}`)}" data-ctip-badge="${escapeHtml(L('ov.chart.causal_drug_badge', { n: iv.drugCount }))}" data-ctip-html="1" data-ctip-body="${escapeHtml(tipLines)}">${L('ov.chart.causal_drug_badge', { n: iv.drugCount })}</span>`;
      }

      let dayEvBadgeHtml = '';
      if (iv.todayEventId) {
        const evLoc = L(`event.daily.${iv.todayEventId}`);
        const evLbl = (evLoc && evLoc !== `event.daily.${iv.todayEventId}`) ? evLoc : iv.todayEventId;
        dayEvBadgeHtml = `<span class="mini-tag ${iv.todayEventId === 'heat' ? 'warn' : 'info'}">${escapeHtml(L('ov.chart.causal_day_event_badge', { ev: evLbl }))}</span>`;
      }

      const iHead = document.createElement('div');
      iHead.className = 'chart-causal-head';
      iHead.innerHTML = `
        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
          <span class="chart-causal-caret">${isCollapsed ? '▸' : '▾'}</span>
          <strong>${escapeHtml(fromLbl)} ➔ ${escapeHtml(toLbl)}</strong>
          ${spanBadgeHtml}
          <span class="ov-val-muted" style="font-size:0.9em;">${escapeHtml(iv.fromSnap.fileName)} → ${escapeHtml(iv.toSnap.fileName)}</span>
        </div>
        <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
          ${dayEvBadgeHtml}
          ${drugBadgeHtml}
          <span class="mini-tag info">${L('ov.chart.causal_ev_count', { n: iv.shownFindings.length })}</span>
        </div>
      `;
      iHead.addEventListener('click', () => {
        if (_chartCollapsedIntervals.has(iv.ivKey)) _chartCollapsedIntervals.delete(iv.ivKey);
        else _chartCollapsedIntervals.add(iv.ivKey);
        rerender();
      });
      box.appendChild(iHead);

      if (!isCollapsed && iv.shownFindings.length > 0) {
        const rowsEl = document.createElement('div');
        rowsEl.className = 'chart-causal-list';

        iv.shownFindings.forEach(f => {
          const row = document.createElement('div');
          row.className = `chart-causal-item tone-${f.tone || 'info'}`;

          let mainHtml = '';
          if (f.kind === 'preg_start') {
            mainHtml = `🤰 ${heroLinkHtml(f.hKey)} ${L('ov.chart.causal_ev_preg_start', { who: actorLinkHtml(f.actorId) })}`;
          } else if (f.kind === 'preg_known') {
            const belTxt = f.believes ? actorLinkHtml(f.believes) : L('common.unknown');
            const misTag = f.mismatch ? ` <span class="mini-tag warn">${L('ov.chart.preg_mismatch')}</span>` : '';
            mainHtml = `🔔 ${heroLinkHtml(f.hKey)} ${L('ov.chart.causal_ev_preg_known', { by: actorLinkHtml(f.actorId), bel: belTxt })}${misTag}`;
          } else if (f.kind === 'body_lean') {
            mainHtml = `💗 ${heroLinkHtml(f.hKey)} ${L('ov.chart.causal_ev_body_lean', { who: actorLinkHtml(f.actorId) })}`;
          } else if (f.kind === 'lodge') {
            mainHtml = `🏠 ${heroLinkHtml(f.hKey)} ${L('ov.chart.causal_ev_lodge', { who: actorLinkHtml(f.actorId) })}`;
          } else if (f.kind === 'own_room') {
            mainHtml = `🏠 ${heroLinkHtml(f.hKey)} ${L('ov.chart.causal_ev_own_room', { room: escapeHtml(formatChartRoomShort(f.roomTo)) })}`;
          } else if (f.kind === 'talent_gain') {
            const tNames = (f.talents || []).map(getChartTalentLabel).map(t => `<span class="mini-tag info">${escapeHtml(t)}</span>`).join(' ');
            mainHtml = `✨ ${heroLinkHtml(f.hKey)} ${L('ov.chart.causal_ev_talent')} ${tNames}`;
          } else if (f.kind === 'hypno_stage') {
            mainHtml = `🌀 ${L('ov.chart.causal_ev_hypno_stage', { from: f.from, to: f.to })}`;
          } else if (f.kind === 'hypno_depth') {
            mainHtml = `🌀 ${heroLinkHtml(f.hKey)} ${L('ov.chart.causal_ev_hypno_depth', { from: f.from, to: f.to })} (${fmtDeltaHtml(f.delta)})`;
          } else if (f.kind === 'hypno_sug') {
            const sChips = (f.added || []).map(sg => {
              const lbl = (typeof formatHeroineSuggestionLabel === 'function') ? formatHeroineSuggestionLabel(sg, saveData) : sg;
              return `<span class="chart-drug-tag">${escapeHtml(lbl)}</span>`;
            }).join(' ');
            const sugLoc = L('ov.chart.causal_ev_hypno_sug');
            const sugPrefix = (sugLoc && sugLoc !== 'ov.chart.causal_ev_hypno_sug') ? sugLoc : '新增催眠暗示：';
            mainHtml = `🌀 ${heroLinkHtml(f.hKey)} ${escapeHtml(sugPrefix)} ${sChips}`;
          } else if (f.kind === 'man_noncon') {
            const parts = [];
            if (f.heldAdded) {
              const hLoc = L('ov.chart.dark_man_held');
              parts.push(`<span class="mini-tag warn">${escapeHtml((hLoc && hLoc !== 'ov.chart.dark_man_held') ? hLoc : '握有把柄')}</span>`);
            }
            (f.addedSugs || []).forEach(sg => {
              const lbl = (typeof formatManSuggestionLabel === 'function') ? formatManSuggestionLabel(sg, saveData) : sg;
              parts.push(`<span class="chart-drug-tag">${escapeHtml(lbl)}</span>`);
            });
            const mNcLoc = L('ov.chart.causal_ev_man_noncon');
            const mNcPrefix = (mNcLoc && mNcLoc !== 'ov.chart.causal_ev_man_noncon') ? mNcLoc : '催眠／把柄控管變更：';
            mainHtml = `⛓️ ${actorLinkHtml(f.actorId)} ${escapeHtml(mNcPrefix)} ${parts.join(' ')}`;
          } else if (f.kind === 'ending_gain') {
            const endLbl = f.endVerified ? `${f.endTitle} (${f.endKey})` : f.endKey;
            const eLoc = L('ov.chart.causal_ev_ending', { end: endLbl });
            const eTxt = (eLoc && eLoc !== 'ov.chart.causal_ev_ending') ? eLoc : `達成新結局：${endLbl}`;
            const ownerBit = f.hKey ? `${heroLinkHtml(f.hKey)} ` : '';
            mainHtml = `🎬 ${ownerBit}<span class="mini-tag info">${escapeHtml(eTxt)}</span>`;
          } else if (f.kind === 'threatened') {
            mainHtml = `⚠️ ${heroLinkHtml(f.hKey)} ${L('ov.chart.causal_ev_threatened')}`;
          } else if (f.kind === 'loan_broken') {
            mainHtml = `⚠️ ${heroLinkHtml(f.hKey)} ${L('ov.chart.causal_ev_loan_broken', { who: actorLinkHtml(f.actorId) })}`;
          } else if (f.kind === 'man_ok_change') {
            const fmtLv = (lv) => {
              if (!lv) return L('common.none');
              const loc = L(`side.field.lend_level.${lv}`);
              return (loc && loc !== `side.field.lend_level.${lv}`) ? loc : lv;
            };
            mainHtml = `🤝 ${heroLinkHtml(f.hKey)} ${L('ov.chart.causal_ev_man_ok_set', { who: actorLinkHtml(f.actorId), from: escapeHtml(fmtLv(f.fromLevel)), to: escapeHtml(fmtLv(f.toLevel)) })}`;
          } else if (f.kind === 'man_status') {
            const stTxt = f.statusType === 'gone'
              ? L('ov.chart.causal_ev_man_gone')
              : L('ov.chart.causal_ev_man_left_manor');
            mainHtml = `🚪 ${actorLinkHtml(f.actorId)} ${stTxt}`;
          } else if (f.kind === 'rel_shift') {
            const rFrom = REL_LABELS[f.relFrom] || f.relFrom;
            const rTo = REL_LABELS[f.relTo] || f.relTo;
            const extraNums = [];
            if (f.relTo === 'ex' && f.exReason) {
              const exLbl = (typeof formatExReason === 'function') ? formatExReason(f.exReason) : f.exReason;
              extraNums.push(`<span class="mini-tag warn">${escapeHtml(exLbl)}</span>`);
            }
            if (f.affDelta) extraNums.push(`${L('scenario.lbl.aff')} ${fmtDeltaHtml(f.affDelta)}`);
            if (f.devDelta) extraNums.push(`${L('rel.dev')} ${fmtDeltaHtml(f.devDelta)}`);
            const exStr = extraNums.length > 0 ? ` <span class="ov-val-muted">(${extraNums.join(' · ')})</span>` : '';
            mainHtml = `💞 ${heroLinkHtml(f.hKey)} × ${actorLinkHtml(f.actorId)}：<span class="rel-badge chart-rel-badge rel-${safeChartCssToken(f.relFrom)}">${escapeHtml(rFrom)}</span> ➔ <span class="rel-badge chart-rel-badge rel-${safeChartCssToken(f.relTo)}">${escapeHtml(rTo)}</span>${exStr}`;
          }

          const causesHtml = formatChartCauseChipsHtml(f.causes);
          row.innerHTML = `
            <div class="chart-causal-main">${mainHtml}</div>
            ${causesHtml ? `<div class="chart-causal-causes"><span class="ov-val-muted">${L('ov.chart.causal_likely')}：</span>${causesHtml}</div>` : ''}
          `;
          rowsEl.appendChild(row);
        });
        box.appendChild(rowsEl);
      }

      listWrap.appendChild(box);
    });
    causalCard.appendChild(listWrap);
  }

  bindChartTips(causalCard);
  host.appendChild(causalCard);
}

function renderChartsTimelineView(host, ctx) {
  const { data, showTip, moveTip, hideTip } = ctx;
  const { hKeys, activeMen, activeManIndexMap } = data;
  if (!hKeys.includes(chartTrendHero) && hKeys.length > 0) chartTrendHero = hKeys[0];

  const swimHost = document.createElement('div');
  const trendHost = document.createElement('div');
  const causalHost = document.createElement('div');
  host.append(swimHost, trendHost, causalHost);

  let cachedSnaps = _buildMergedAndDisplaySnaps();

  const renderSwimOnly = () => {
    hideTip();
    swimHost.innerHTML = '';
    _renderTimelineSwimlaneCard(swimHost, { hKeys, showTip, moveTip, hideTip, rerender: renderSwimOnly });
  };

  const renderCausalOnly = () => {
    hideTip();
    causalHost.innerHTML = '';
    _renderTimelineCausalCard(causalHost, cachedSnaps.displaySnaps, { hKeys, rerender: renderCausalOnly });
  };

  const renderTrendOnly = () => {
    hideTip();
    trendHost.innerHTML = '';
    _renderTimelineTrendCard(trendHost, {
      hKeys,
      activeMen,
      activeManIndexMap,
      showTip,
      moveTip,
      hideTip,
      rerenderTrend: renderTrendOnly,
      rerenderTrendAndCausal: renderTrendAndCausal,
      rerenderAfterZoom: () => {
        renderTrendOnly();
        renderCausalOnly();
      },
      precomputedSnaps: cachedSnaps
    });
  };

  const renderTrendAndCausal = () => {
    cachedSnaps = _buildMergedAndDisplaySnaps();
    renderTrendOnly();
    renderCausalOnly();
  };

  renderSwimOnly();
  renderTrendOnly();
  renderCausalOnly();
}
