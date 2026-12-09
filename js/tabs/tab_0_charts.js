// === 第一主分頁（子分頁 5）：🏆 戰況排行與趨勢（薄殼入口：頂部 KPI ＋ 3 段專精視角切換 ＋ 共用輔助） ===
// 子視角模組：
//   1. tab_0_charts_rivalry.js  — ⚔️ 競爭與節奏（女角爭奪擂台 2.0・效率／節奏對比・男方競技場 2.0）
//   2. tab_0_charts_body.js     — 🤰 血統、風險與暗面（懷孕預測與子嗣・危險日避孕風險・部位開發矩陣・暗面追兇歸因）
//   3. tab_0_charts_timeline.js — 📈 泳道與趨勢（逐日競爭里程碑泳道圖 2.0・多存檔折線圖・跨檔顯著變動與因果歸因報告）

const CHART_SVG_NS = 'http://www.w3.org/2000/svg';
const CHART_SLOT_ORDER = { early: 0, morning: 1, noon: 2, evening: 3, night: 4, late: 5 };

let chartActiveView = 'rivalry';      // 'rivalry' | 'body' | 'timeline'
let chartRecordMode = 'voluntary';    // 'voluntary' (表：主觀非強迫) | 'all' (裏：全部實績)

let chartHeroMetric = 'sex';          // 'sex' | 'creampie' | 'orgasms' | 'faints' | 'dates'
let chartArenaSort = 'sex';           // 'sex' | 'avg_org' | 'orgasms' | 'sat' | 'cheat'
let chartIncludeGoneMen = false;

const CHART_HERO_COLORS = {
  reimu: '#f38ba8',
  marisa: '#f9e2af',
  sanae: '#a6e3a1',
  sakuya: '#89dceb',
  alice: '#94a3f8',
  nitori: '#74c7ec'
};
const CHART_FALLBACK_COLORS = ['#f5c2e7', '#fab387', '#cba6f7', '#94e2d5', '#f2cdcd', '#b4befe'];
const CHART_MAN_PALETTE = ['#89b4fa', '#fab387', '#cba6f7', '#f9e2af', '#94e2d5', '#f38ba8', '#74c7ec', '#b4befe'];

function chartSvgEl(tag, attrs = {}) {
  const el = document.createElementNS(CHART_SVG_NS, tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (v !== null && v !== undefined) el.setAttribute(k, String(v));
  });
  return el;
}

function chartEsc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getChartHeroKeys(root = saveData) {
  const keys = getAllHeroineKeys().filter(k => root?.heroines?.[k]);
  Object.keys(root?.heroines || {}).forEach(k => {
    if (!keys.includes(k)) keys.push(k);
  });
  return keys;
}

function getChartHeroColor(hKey, idx = 0) {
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

function getChartTalentLabel(tId) {
  const acqKey = `hero.talent.acq.${tId}`;
  const acqTxt = L(acqKey);
  if (acqTxt && acqTxt !== acqKey) return acqTxt;
  const innKey = `hero.talent.innate.${tId}`;
  const innTxt = L(innKey);
  if (innTxt && innTxt !== innKey) return innTxt;
  return tId;
}

function getChartActLabel(actKey) {
  const map = {
    missionary: 'ov.chart.act_missionary',
    cowgirl: 'ov.chart.act_cowgirl',
    doggy: 'ov.chart.act_doggy',
    breast: 'ov.chart.act_breast',
    finger: 'ov.chart.act_finger',
    cunni: 'ov.chart.act_cunni',
    blowjob: 'ov.chart.act_blowjob',
    paizuri: 'ov.chart.act_paizuri',
    handjob: 'ov.chart.act_handjob',
    kiss: 'ov.chart.act_kiss'
  };
  const i18nKey = map[actKey];
  if (i18nKey) {
    const t = L(i18nKey);
    if (t && t !== i18nKey) return t;
  }
  return actKey;
}

function getChartSlotShort(slot) {
  if (!slot) return '';
  const k = `slot.${slot}`;
  const t = L(k);
  return (t && t !== k) ? t : slot;
}

function getChartDrugLabel(drugId, via = '') {
  if (via === 'incense') {
    if (drugId === 'aphro') return L('item.aphro_incense');
    if (drugId === 'sleep') return L('item.sleep_incense');
  }
  const k = `item.${drugId}`;
  const t = L(k);
  return (t && t !== k) ? t : (drugId || L('tab3.drug.unknown'));
}

function getPairMetricValue(hObj, actorId, metric) {
  const side = hObj?.sides?.[actorId] || {};
  const pairN = hObj?.self?.sexlog?.all?.pairs?.[actorId]?.n || {};
  if (metric === 'sex') return Math.max(Number(side.sex_count) || 0, Number(pairN.sex) || 0);
  if (metric === 'creampie') return Math.max(Number(side.creampie_count) || 0, Number(pairN.creampie) || 0);
  if (metric === 'orgasms') return Number(pairN.orgasms) || 0;
  if (metric === 'faints') return Number(side.faint_count) || 0;
  if (metric === 'dates') return Number(side.date_count) || 0;
  if (metric === 'cheat') return Math.max(Number(side.cheat_count) || 0, Number(pairN.cheat) || 0);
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
      <div class="graph-tt-head"><strong>${chartEsc(title)}</strong>${badge ? `<span class="mini-tag info">${chartEsc(badge)}</span>` : ''}</div>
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

    const data = collectDashboardData();
    const { kpi } = data;

    // ------------------------------------------
    // 0. 頂部 KPI 摘要列
    // ------------------------------------------
    const kpiGrid = document.createElement('div');
    kpiGrid.className = 'chart-kpi-grid';
    const makeKpi = (icon, label, value, sub, accentColor) => {
      const box = document.createElement('div');
      box.className = 'chart-kpi-card';
      box.style.borderTopColor = accentColor;
      box.innerHTML = `
        <div class="chart-kpi-lbl">${icon} ${chartEsc(label)}</div>
        <div class="chart-kpi-val" style="color:${accentColor};">${chartEsc(value)}</div>
        ${sub ? `<div class="chart-kpi-sub">${sub}</div>` : ''}
      `;
      return box;
    };

    kpiGrid.appendChild(makeKpi('❤️', L('ov.chart.kpi_sex'), kpi.totalSex, L('ov.chart.kpi_dates_sub', { n: kpi.totalDates }), '#f38ba8'));
    const pregSub = kpi.mismatchAlertCount > 0
      ? `${L('ov.chart.kpi_children_sub', { n: kpi.childrenCount })} · <span style="color:#f38ba8;">${L('ov.chart.preg_alert_count', { n: kpi.mismatchAlertCount })}</span>`
      : L('ov.chart.kpi_children_sub', { n: kpi.childrenCount });
    kpiGrid.appendChild(makeKpi('🤰', L('ov.chart.kpi_preg'), kpi.pregCount, pregSub, '#cba6f7'));
    kpiGrid.appendChild(makeKpi('⚔️', L('ov.chart.kpi_ntr'), kpi.ntrAlertCount, L('ov.chart.kpi_ntr_sub'), '#fab387'));

    if (kpi.topRecord) {
      const tr = kpi.topRecord;
      kpiGrid.appendChild(makeKpi(
        '🏆',
        L('ov.chart.kpi_best'),
        `${tr.sat} (${tr.pct}%)`,
        `<span class="${getHeroColorClass(tr.hKey)}">${chartEsc(getHeroineName(tr.hKey, true))}</span> × ${chartEsc(getShortActorLabel(tr.actor))} · Day ${tr.day ?? '?'}`,
        '#89dceb'
      ));
    } else {
      kpiGrid.appendChild(makeKpi('🏆', L('ov.chart.kpi_best'), '—', L('ov.chart.no_record'), '#6c7086'));
    }
    host.appendChild(kpiGrid);

    // ------------------------------------------
    // 0.5 三段專精視角切換列（＋ 視角 1 表／裏紀錄模式切換）
    // ------------------------------------------
    const viewBar = document.createElement('div');
    viewBar.className = 'chart-view-bar';

    const viewSeg = document.createElement('div');
    viewSeg.className = 'ov-seg-group chart-view-seg';
    [
      { id: 'rivalry',  label: L('ov.chart.view_rivalry') },
      { id: 'body',     label: L('ov.chart.view_body') },
      { id: 'timeline', label: L('ov.chart.view_timeline') }
    ].forEach(v => {
      const b = document.createElement('button');
      b.className = `ov-seg-btn ${chartActiveView === v.id ? 'active' : ''}`;
      b.textContent = v.label;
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
        { id: 'voluntary', label: L('ov.chart.rec_mode_vol'), tip: L('ov.chart.rec_mode_vol_tip') },
        { id: 'all',       label: L('ov.chart.rec_mode_all'), tip: L('ov.chart.rec_mode_all_tip') }
      ].forEach(m => {
        const b = document.createElement('button');
        b.className = `ov-seg-btn ${chartRecordMode === m.id ? 'active' : ''}`;
        b.textContent = m.label;
        b.title = m.tip;
        b.onclick = () => { chartRecordMode = m.id; rerender(); };
        recSeg.appendChild(b);
      });
      recWrap.appendChild(recSeg);
      viewBar.appendChild(recWrap);
    }

    host.appendChild(viewBar);

    const viewCtx = { data, showTip, moveTip, hideTip, rerender };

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
