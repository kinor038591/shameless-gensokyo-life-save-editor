// === 主分頁「📊 總覽與戰況」（tab_overview_charts.js）：🏆 戰況排行與趨勢（3 段專精視角切換 ＋ 表／裏模式 ＋ 共用篩選與懸停引擎） ===
// 子視角模組：
//   1. tab_overview_charts_rivalry.js  — ⚔️ 競爭與節奏（女角爭奪擂台 2.0・效率／節奏對比・男方競技場 2.0）
//   2. tab_overview_charts_body.js     — 🤰 血統、風險與暗面（懷孕預測與子嗣・危險日避孕風險・部位開發矩陣・暗面追兇歸因）
//   3. tab_overview_charts_timeline.js — 📈 泳道與趨勢（逐日競爭里程碑泳道圖 2.0・多存檔折線圖・跨檔顯著變動與因果歸因報告）

const CHART_SVG_NS = 'http://www.w3.org/2000/svg';
const CHART_SLOT_ORDER = { early: 0, morning: 1, noon: 2, evening: 3, night: 4, late: 5 };

let chartActiveView = 'rivalry';      // 'rivalry' | 'body' | 'timeline'
let chartRecordMode = 'voluntary';    // 'voluntary' (表：主觀意願) | 'all' (裏：全部實績)
let chartRivalryFilter = (typeof loadEditorGlobalPrefs === 'function')
  ? (loadEditorGlobalPrefs().chartRivalryFilter || 'all')
  : 'all'; // 'all' | 'active' | 'sex'（跨重整記憶）
let chartActiveHeroinesOnly = (typeof loadEditorGlobalPrefs === 'function')
  ? Boolean(loadEditorGlobalPrefs().chartActiveHeroinesOnly)
  : false; // 通用篩選：僅顯示有紀錄女角（總量條／部位矩陣同步且跨重整記憶）

let chartHeroMetric = 'sex';          // 'sex' | 'creampie' | 'orgasms' | 'faints' | 'dates'
let chartArenaSort = 'sex';           // 'sex' | 'avg_org' | 'orgasms' | 'sat' | 'cheat'
let chartIncludeGoneMen = false;
let _activeChartTipHandlers = null;

function getChartRivalryFilter() {
  return chartRivalryFilter;
}

function setChartRivalryFilter(val) {
  const next = (val === 'active' || val === 'sex') ? val : 'all';
  chartRivalryFilter = next;
  if (typeof saveEditorGlobalPrefs === 'function') {
    saveEditorGlobalPrefs({ chartRivalryFilter: next });
  }
}

function getChartActiveHeroinesOnly() {
  return chartActiveHeroinesOnly;
}

function setChartActiveHeroinesOnly(val) {
  chartActiveHeroinesOnly = Boolean(val);
  if (typeof saveEditorGlobalPrefs === 'function') {
    saveEditorGlobalPrefs({ chartActiveHeroinesOnly: chartActiveHeroinesOnly });
  }
}

// 由 heroine_registry.js 單一事實來源動態衍生（相容子視角模組讀取）
const CHART_HERO_COLORS = (typeof getHeroineColorMap === 'function') ? getHeroineColorMap() : {};
const CHART_FALLBACK_COLORS = ['#f5c2e7', '#fab387', '#cba6f7', '#94e2d5', '#f2cdcd', '#b4befe'];
const CHART_MAN_PALETTE = ['#89b4fa', '#fab387', '#cba6f7', '#f9e2af', '#94e2d5', '#f38ba8', '#74c7ec', '#b4befe'];

function chartSvgEl(tag, attrs = {}) {
  const el = document.createElementNS(CHART_SVG_NS, tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (v !== null && v !== undefined) el.setAttribute(k, String(v));
  });
  return el;
}

// B6B-ENH-02：轉呼 Wave 1 共用 escapeHtml()（保留相容別名供子模組無縫對接）
function chartEsc(str) {
  if (typeof escapeHtml === 'function') return escapeHtml(str);
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// B6B-BUG-05：統一判定男方對象是否可於當前存檔點擊跳轉
function isChartActorJumpable(actorId) {
  if (!actorId) return false;
  if (actorId === 'pc') return true;
  return Boolean(saveData?.men?.[actorId]) && !saveData.men[actorId].gone;
}

// B6B-ENH-02：三視角共用自訂懸停綁定（支援單參 bindChartTips(rootEl) 或四參傳入）
function bindChartTips(rootEl, showTip = null, moveTip = null, hideTip = null) {
  if (!rootEl) return;
  const sTip = showTip || _activeChartTipHandlers?.showTip;
  const mTip = moveTip || _activeChartTipHandlers?.moveTip;
  const hTip = hideTip || _activeChartTipHandlers?.hideTip;
  if (!sTip || !mTip || !hTip) return;
  rootEl.querySelectorAll('[data-ctip-body]').forEach(el => {
    if (!el.classList.contains('char-link')) el.style.cursor = 'help';
    el.addEventListener('mouseenter', (ev) => {
      const title = el.getAttribute('data-ctip-title') || '';
      const badge = el.getAttribute('data-ctip-badge') || '';
      const rawBody = el.getAttribute('data-ctip-body') || '';
      const body = el.getAttribute('data-ctip-html') === '1' ? rawBody : escapeHtml(rawBody);
      sTip(ev, title, badge, body);
    });
    el.addEventListener('mousemove', mTip);
    el.addEventListener('mouseleave', hTip);
  });
}

function safeChartCssToken(val) {
  return String(val || '').replace(/[^a-zA-Z0-9_-]/g, '');
}

function getChartHeroColor(hKey, idx = 0) {
  if (typeof getHeroineColor === 'function') return getHeroineColor(hKey);
  return CHART_HERO_COLORS[hKey] || CHART_FALLBACK_COLORS[idx % CHART_FALLBACK_COLORS.length];
}

function getChartActorColor(actorId, activeManIndexMap) {
  if (actorId === 'pc') return '#a6e3a1';
  if (saveData?.men?.[actorId]?.gone) return '#6c7086';
  const idx = activeManIndexMap.has(actorId) ? activeManIndexMap.get(actorId) : 0;
  return CHART_MAN_PALETTE[idx % CHART_MAN_PALETTE.length];
}

function getChartActorDisplay(actorId) {
  if (!actorId) return L('common.none');
  if (actorId === 'unknown') return L('modal.ev.opt_unknown');
  if (actorId === 'pc') return `👤 ${saveData?.pc?.name || L('common.pc_default')}`;
  const m = saveData?.men?.[actorId];
  if (m) return `${m.gone ? '🚪 ' : ''}${m.name || actorId}`;
  return actorId;
}

// B6B-ENH-03：直呼 L(`prefix.${x}`) 對齊 i18n Studio v2.5 靜態偵測
function getChartTalentLabel(tId) {
  if (!tId) return '';
  const acqTxt = L(`hero.talent.acq.${tId}`);
  if (acqTxt && acqTxt !== `hero.talent.acq.${tId}`) return acqTxt;
  const innTxt = L(`hero.talent.innate.${tId}`);
  if (innTxt && innTxt !== `hero.talent.innate.${tId}`) return innTxt;
  return tId;
}

// B6B-BUG-10：對齊 game_logic.js 之 resolveChartActLabel 並補入 oral（避免與 resolveChartActLabel 互相遞迴）
function getChartActLabel(actKey) {
  if (!actKey) return '';
  const txt = L(`ov.chart.act_${actKey}`);
  if (txt && txt !== `ov.chart.act_${actKey}`) return txt;
  if (actKey === 'oral') {
    const bj = L('ov.chart.act_blowjob');
    if (bj && bj !== 'ov.chart.act_blowjob') return bj;
  }
  return actKey;
}

function getChartSlotShort(slot) {
  if (!slot) return '';
  const t = L(`slot.${slot}`);
  return (t && t !== `slot.${slot}`) ? t : slot;
}

// B6B-ENH-03：複用 game_logic.js 之 getDrugDisplayLabel()
function getChartDrugLabel(drugId, via = '') {
  if (via === 'incense') {
    if (drugId === 'aphro') return L('item.aphro_incense');
    if (drugId === 'sleep') return L('item.sleep_incense');
  }
  if (!drugId) return L('influence.drug.unknown');
  if (typeof getDrugDisplayLabel === 'function') {
    return getDrugDisplayLabel(drugId);
  }
  const t = L(`item.${drugId}`);
  return (t && t !== `item.${drugId}`) ? t : drugId;
}

// B6B-BUG-06（決策 4）：改由 AnalyticsEngine.getPairSummary() 單一來源取數，消除重複手算；表視角昏厥回傳 null
function getPairMetricValue(hKeyOrObj, actorId, metric, mode = 'all', pairCache = null) {
  let hKey = typeof hKeyOrObj === 'string' ? hKeyOrObj : '';
  if (!hKey && hKeyOrObj && typeof hKeyOrObj === 'object' && saveData?.heroines) {
    hKey = Object.keys(saveData.heroines).find(k => saveData.heroines[k] === hKeyOrObj) || '';
  }
  const ps = hKey ? AnalyticsEngine.getPairSummary(saveData, hKey, actorId, pairCache) : null;
  if (!ps) return (mode === 'voluntary' && metric === 'faints') ? null : 0;
  if (metric === 'dates') return ps.relation.dateCount;
  const track = mode === 'voluntary' ? ps.voluntary : ps.all;
  if (metric === 'sex') return track.sex;
  if (metric === 'creampie') return track.creampie;
  if (metric === 'orgasms') return track.orgasms;
  if (metric === 'faints') return track.faints;
  if (metric === 'cheat') return track.cheat;
  return 0;
}

function collectDashboardData() {
  return AnalyticsEngine.collectDashboardData(saveData);
}

// ==========================================
// 主渲染函式（薄殼調度）
// ==========================================
function renderStatsChartsOverview(area) {
  if (!saveData?.heroines) return;

  const host = document.createElement('div');
  area.appendChild(host);

  const tooltip = document.createElement('div');
  tooltip.className = 'graph-tooltip';
  area.appendChild(tooltip);

  const showTip = (ev, title, badge, bodyHtml) => {
    tooltip.innerHTML = `
      <div class="graph-tt-head"><strong>${escapeHtml(title)}</strong>${badge ? `<span class="mini-tag info">${escapeHtml(badge)}</span>` : ''}</div>
      <div class="graph-tt-body">${bodyHtml}</div>
    `;
    tooltip.style.display = 'block';
    moveTip(ev);
  };
  const moveTip = (ev) => {
    const pad = 14;
    const tw = tooltip.offsetWidth || 250;
    const th = tooltip.offsetHeight || 64;
    let x = ev.clientX + pad;
    let y = ev.clientY + pad;
    if (x + tw > window.innerWidth - 10) x = ev.clientX - tw - pad;
    if (y + th > window.innerHeight - 10) y = ev.clientY - th - pad;
    tooltip.style.left = `${Math.max(8, x)}px`;
    tooltip.style.top = `${Math.max(8, y)}px`;
  };
  const hideTip = () => { tooltip.style.display = 'none'; };

  const rerender = () => {
    hideTip();
    host.innerHTML = '';
    _activeChartTipHandlers = { showTip, moveTip, hideTip };

    const data = collectDashboardData();
    const { kpi } = data;
    const pairCache = typeof AnalyticsEngine.createPairCache === 'function' ? AnalyticsEngine.createPairCache() : null;

    // ------------------------------------------
    // 0. 三段專精視角切換列（＋ 血統誤認預警微徽章 ＋ 視角 1 表／裏切換）
    // ------------------------------------------
    const isAllModeNow = chartActiveView === 'rivalry' && chartRecordMode === 'all';
    const viewBar = document.createElement('div');
    viewBar.className = `chart-view-bar ${isAllModeNow ? 'is-all-mode' : ''}`;

    const viewSeg = document.createElement('div');
    viewSeg.className = 'ov-seg-group chart-view-seg';
    [
      { id: 'rivalry',  label: L('ov.chart.view_rivalry') },
      { id: 'body',     label: L('ov.chart.view_body') },
      { id: 'timeline', label: L('ov.chart.view_timeline') }
    ].forEach(v => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `ov-seg-btn ${chartActiveView === v.id ? 'active' : ''}`;
      if (v.id === 'body' && kpi.mismatchAlertCount > 0) {
        b.innerHTML = `${escapeHtml(v.label)}<span class="chart-tab-alert-badge">⚠️ ${kpi.mismatchAlertCount}</span>`;
        b.title = L('ov.chart.tab_body_alert_tip', { p: kpi.pregCount, a: kpi.mismatchAlertCount });
      } else {
        b.textContent = v.label;
      }
      b.onclick = () => { chartActiveView = v.id; rerender(); };
      viewSeg.appendChild(b);
    });
    viewBar.appendChild(viewSeg);

    if (chartActiveView === 'rivalry') {
      const recWrap = document.createElement('div');
      recWrap.className = 'chart-rec-switch';
      const recLbl = document.createElement('span');
      recLbl.className = 'ov-val-muted';
      recLbl.style.fontSize = '0.82em';
      recLbl.textContent = L('ov.chart.rec_mode_lbl');
      recWrap.appendChild(recLbl);

      const recSeg = document.createElement('div');
      recSeg.className = 'ov-seg-group';
      [
        { id: 'voluntary', label: L('ov.chart.rec_mode_vol'), tip: L('ov.chart.rec_mode_vol_tip'), cls: 'chart-rec-btn-vol' },
        { id: 'all',       label: L('ov.chart.rec_mode_all'), tip: L('ov.chart.rec_mode_all_tip'), cls: 'chart-rec-btn-all' }
      ].forEach(m => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `ov-seg-btn ${m.cls} ${chartRecordMode === m.id ? 'active' : ''}`;
        b.textContent = m.label;
        b.title = m.tip;
        b.onclick = () => { chartRecordMode = m.id; rerender(); };
        recSeg.appendChild(b);
      });
      recWrap.appendChild(recSeg);
      viewBar.appendChild(recWrap);
    }

    host.appendChild(viewBar);

    const viewCtx = { data, pairCache, showTip, moveTip, hideTip, rerender };

    if (chartActiveView === 'rivalry') {
      if (typeof renderChartsRivalryView === 'function') {
        renderChartsRivalryView(host, viewCtx);
      }
      return;
    }

    if (chartActiveView === 'body') {
      if (typeof renderChartsBodyView === 'function') {
        renderChartsBodyView(host, viewCtx);
      }
      return;
    }

    if (typeof renderChartsTimelineView === 'function') {
      renderChartsTimelineView(host, viewCtx);
    }
  };

  rerender();
}
