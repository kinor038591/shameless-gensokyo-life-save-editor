// === 第一主分頁（子分頁 5）：🏆 戰況排行與趨勢（懷孕血統・競爭擂台・泳道年表・多檔折線） ===

const CHART_SVG_NS = 'http://www.w3.org/2000/svg';
const CHART_SLOT_ORDER = { early: 0, morning: 1, noon: 2, evening: 3, night: 4, late: 5 };

let chartHeroMetric = 'sex';          // 'sex' | 'creampie' | 'orgasms' | 'faints' | 'dates'
let chartArenaSort = 'sex';           // 'sex' | 'orgasms' | 'sat' | 'cheat'
let chartIncludeGoneMen = false;
let chartDeepMode = 'nature';         // 'nature' | 'gap' | 'quality'

const chartSwimFilters = {
  first: true,
  rel: true,
  risk: true,
  preg: true,
  talent: true,
  end: true
};

// 多存檔跨日折線圖（純唯讀獨立快照，不影響目前編輯中的 saveData）
let chartTrendExtSnapshots = [];
let chartTrendMode = 'hero_aff';      // 'hero_aff' | 'hero_dev' | 'all_lust' | 'all_parts' | 'men_hos'
let chartTrendHero = 'reimu';
let chartTrendGranularity = 'all';    // 'all' | 'slot' | 'day'
let chartTrendDrawerOpen = false;
let chartTrendHiddenKeys = new Set(); // `${mode}|${seriesId}`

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
  const acqKey = `const.talent.acq.${tId}`;
  const acqTxt = L(acqKey);
  if (acqTxt && acqTxt !== acqKey) return acqTxt;
  const innKey = `const.talent.hero.${tId}`;
  const innTxt = L(innKey);
  if (innTxt && innTxt !== innKey) return innTxt;
  return tId;
}

function getChartSlotShort(slot) {
  if (!slot) return '';
  const k = `const.opt.slot.${slot}`;
  const t = L(k);
  return (t && t !== k) ? t : slot;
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

// 抽取輕量快照供多存檔折線圖使用（不保存龐大 text_days / log，極省記憶體）
function extractTrendSnapshot(parsed, fileName, isCurrent = false) {
  if (!parsed || !parsed.heroines) return null;
  const day = Number(parsed.day) || 1;
  const slot = String(parsed.slot || 'early');
  const slotIdx = CHART_SLOT_ORDER[slot] ?? 0;
  const tick = Number(parsed.tick) || 0;
  const savedAt = String(parsed.saved_at || '');

  const heroines = {};
  Object.entries(parsed.heroines || {}).forEach(([hKey, h]) => {
    const sides = {};
    Object.entries(h.sides || {}).forEach(([aKey, s]) => {
      sides[aKey] = {
        aff: Number(s?.affection ?? 0),
        dev: Number(s?.dev ?? 0),
        rel: s?.relation || 'stranger'
      };
    });
    const pts = h.self?.parts || {};
    heroines[hKey] = {
      lust: Number(h.self?.lust ?? 0),
      partsSum: (Number(pts.mouth) || 0) + (Number(pts.breast) || 0) + (Number(pts.pussy) || 0),
      sides
    };
  });

  const men = {};
  Object.entries(parsed.men || {}).forEach(([mKey, m]) => {
    const hosVals = Object.entries(m.hostility || {})
      .filter(([ok]) => ok !== mKey && !parsed.men?.[ok]?.gone)
      .map(([, v]) => Number(v) || 0);
    const avgHos = hosVals.length > 0 ? Math.round(hosVals.reduce((a, b) => a + b, 0) / hosVals.length) : 0;
    men[mKey] = {
      name: m.name || mKey,
      gone: Boolean(m.gone),
      avgHos
    };
  });

  return {
    key: `${fileName}|${day}|${slot}|${tick}`,
    fileName,
    day,
    slot,
    slotIdx,
    tick,
    savedAt,
    timeVal: day * 10 + slotIdx,
    isCurrent,
    pcName: parsed.pc?.name || L('common.pc_default'),
    heroines,
    men
  };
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
    bucketMap.set(bKey, s); // 依時間升冪遍歷，覆寫後保留該日／該時段的最新存檔
  });
  return Array.from(bucketMap.values());
}

function addExternalTrendFiles(fileList, onDone) {
  const files = Array.from(fileList || []);
  if (files.length === 0) return;
  let pending = files.length;
  const errors = [];

  files.forEach(file => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        const snap = extractTrendSnapshot(parsed, file.name, false);
        if (!snap) {
          errors.push(file.name);
        } else {
          const existIdx = chartTrendExtSnapshots.findIndex(s => s.key === snap.key);
          if (existIdx >= 0) chartTrendExtSnapshots[existIdx] = snap;
          else chartTrendExtSnapshots.push(snap);
        }
      } catch (_) {
        errors.push(file.name);
      } finally {
        pending--;
        if (pending === 0) {
          if (errors.length > 0) {
            alert(L('ov.chart.trend_parse_err', { files: errors.join(', ') }));
          }
          onDone();
        }
      }
    };
    reader.readAsText(file);
  });
}

// 彙整全存檔戰況數據
function collectDashboardData() {
  const hKeys = getChartHeroKeys();
  const activeMen = getActiveManKeys();
  const goneMen = typeof getGoneManKeys === 'function' ? getGoneManKeys() : [];
  const allMen = [...activeMen, ...goneMen];
  const allActorIds = ['pc', ...allMen];
  const activeManIndexMap = new Map(activeMen.map((k, i) => [k, i]));

  let totalSex = 0;
  let totalDates = 0;
  let pregCount = 0;
  let childrenCount = 0;
  let ntrAlertCount = 0;
  let topRecord = null;
  const childrenByFather = {};
  const dangerInsideByActor = {};

  hKeys.forEach(hKey => {
    const h = saveData.heroines[hKey];
    const logAll = h.self?.sexlog?.all || {};
    const nObj = logAll.n || {};

    let hSex = Number(nObj.sex) || 0;
    if (hSex === 0) {
      Object.values(h.sides || {}).forEach(s => { hSex += Number(s?.sex_count) || 0; });
    }
    totalSex += hSex;
    Object.values(h.sides || {}).forEach(s => {
      totalDates += Number(s?.date_count) || 0;
      if (s?.relation === 'wavering' || (Number(s?.surpass_count) || 0) > 0) ntrAlertCount++;
    });
    if (h.self?.body_lean) ntrAlertCount++;

    const preg = h.self?.pregnancy || {};
    if ((Number(preg.days) || 0) > 0 || preg.by) pregCount++;

    (h.self?.children || []).forEach(c => {
      childrenCount++;
      const f = c.father || 'unknown';
      childrenByFather[f] = (childrenByFather[f] || 0) + 1;
    });

    (h.self?.danger_log || []).forEach(dl => {
      if (dl?.way === 'inside' && dl.actor) {
        dangerInsideByActor[dl.actor] = (dangerInsideByActor[dl.actor] || 0) + 1;
      }
    });

    const best = logAll.best;
    if (best && best.actor && (Number(best.satisfaction) || Number(best.pct))) {
      const sat = Number(best.satisfaction) || 0;
      const pct = Number(best.pct) || 0;
      if (!topRecord || sat > topRecord.sat || (sat === topRecord.sat && pct > topRecord.pct)) {
        topRecord = { hKey, actor: best.actor, sat, pct, day: best.day };
      }
    }
  });

  return {
    hKeys,
    activeMen,
    goneMen,
    allActorIds,
    activeManIndexMap,
    childrenByFather,
    dangerInsideByActor,
    kpi: { totalSex, totalDates, pregCount, childrenCount, ntrAlertCount, topRecord }
  };
}

// 蒐集單檔逐日里程碑事件（附優先序與 shortLabel，供泳道時間軸合併與收合）
function collectSwimlaneEvents(hKeys) {
  const events = [];
  const curDay = Number(saveData?.day) || 1;
  let maxDay = curDay;
  const regDay = (d) => { const n = Number(d) || 0; if (n > maxDay) maxDay = n; return n; };

  hKeys.forEach(hKey => {
    const h = saveData.heroines?.[hKey];
    if (!h) return;
    const hName = getHeroineName(hKey, true);
    const logAll = h.self?.sexlog?.all || {};

    // 1. 初吻 / 初體驗
    if (chartSwimFilters.first) {
      if (logAll.first_kiss?.day > 0) {
        const d = regDay(logAll.first_kiss.day);
        events.push({
          hKey, day: d, cat: 'first', evType: 'first_kiss', priority: 6, icon: '💋', color: '#f5c2e7',
          shortLabel: L('ov.chart.swim_ev_kiss'),
          title: `${hName}｜${L('ov.chart.swim_ev_kiss')}`,
          badge: `Day ${d}`,
          detail: `${L('tab3.sex.th_actor')}：${getChartActorDisplay(logAll.first_kiss.actor)}`
        });
      }
      if (logAll.first_sex?.day > 0) {
        const d = regDay(logAll.first_sex.day);
        events.push({
          hKey, day: d, cat: 'first', evType: 'first_sex', priority: 5, icon: '❤️', color: '#ff5c93',
          shortLabel: L('ov.chart.swim_ev_sex'),
          title: `${hName}｜${L('ov.chart.swim_ev_sex')}`,
          badge: `Day ${d}`,
          detail: `${L('tab3.sex.th_actor')}：${getChartActorDisplay(logAll.first_sex.actor)}`
        });
      }
    }

    // 2. 成為戀人 / 告白被拒
    if (chartSwimFilters.rel) {
      Object.entries(h.sides || {}).forEach(([aKey, s]) => {
        if (!s) return;
        const aName = getChartActorDisplay(aKey);
        if (s.how && Number(s.how_day) > 0) {
          const d = regDay(s.how_day);
          const howLbl = typeof formatLoverHow === 'function' ? formatLoverHow(s.how) : s.how;
          events.push({
            hKey, day: d, cat: 'rel', evType: 'lover', priority: 4, icon: '💍', color: '#f9e2af',
            shortLabel: L('ov.chart.swim_ev_lover'),
            title: `${hName} × ${aName}｜${L('ov.chart.swim_ev_lover')}`,
            badge: `Day ${d}`,
            detail: `${aName}（${howLbl}）`
          });
        }
        if (Number(s.confess_failed_day) > 0) {
          const d = regDay(s.confess_failed_day);
          events.push({
            hKey, day: d, cat: 'rel', evType: 'reject', priority: 11, icon: '✕', color: '#9399b2',
            shortLabel: L('ov.chart.swim_ev_reject'),
            title: `${aName} ➔ ${hName}｜${L('ov.chart.swim_ev_reject')}`,
            badge: `Day ${d}`,
            detail: `${aName}｜${L('rel.relation')}：${REL_LABELS[s.relation] || s.relation}`
          });
        }
      });
    }

    // 3. 危險日無套內射
    if (chartSwimFilters.risk) {
      (h.self?.danger_log || []).forEach(dl => {
        if (dl?.way === 'inside' && Number(dl.day) > 0) {
          const d = regDay(dl.day);
          const aName = getChartActorDisplay(dl.actor);
          events.push({
            hKey, day: d, cat: 'risk', evType: 'danger', priority: 10, icon: '💧', color: '#fab387',
            shortLabel: L('ov.chart.swim_ev_danger'),
            title: `${hName} × ${aName}｜${L('ov.chart.swim_ev_danger')}`,
            badge: `Day ${d}`,
            detail: `${aName}（aware: ${dl.aware ? L('common.yes') : L('common.no')}）`
          });
        }
      });
    }

    // 3.5 懷孕進程（受孕僅顯示生父；察覺顯示認知生父＋生父＋養父；中斷優先顯示）
    if (chartSwimFilters.preg) {
      const preg = h.self?.pregnancy || {};
      const cDay = Number(preg.conceived_day) || 0;
      if (cDay > 0) {
        const d = regDay(cDay);
        events.push({
          hKey, day: d, cat: 'preg', evType: 'conceived', priority: 3, icon: '🤰', color: '#f5c2e7',
          shortLabel: L('ov.chart.swim_ev_conceived'),
          title: `${hName}｜${L('ov.chart.swim_ev_conceived')}`,
          badge: `Day ${d}`,
          detail: `${L('tab1.hero.preg_by')}：${getChartActorDisplay(preg.by)}`
        });
        if (preg.known) {
          const kd = regDay(cDay + 7);
          const kParts = [
            `${L('tab1.hero.preg_believes')}：${getChartActorDisplay(preg.believes)}`,
            `${L('tab1.hero.preg_by')}：${getChartActorDisplay(preg.by)}`
          ];
          if (preg.raised_by) {
            kParts.push(`${L('tab1.hero.preg_raised_by')}：${getChartActorDisplay(preg.raised_by)}`);
          }
          events.push({
            hKey, day: kd, cat: 'preg', evType: 'preg_known', priority: 8, icon: '🔔', color: '#cba6f7',
            shortLabel: L('ov.chart.swim_ev_preg_known'),
            title: `${hName}｜${L('ov.chart.swim_ev_preg_known')}`,
            badge: `Day ${kd}`,
            detail: kParts.join(' ｜ ')
          });
        }
      }
      const nc = h.pack?.noncon || {};
      if (Number(nc.preg_ended_day) > 0) {
        const ed = regDay(nc.preg_ended_day);
        events.push({
          hKey, day: ed, cat: 'preg', evType: 'preg_ended', priority: 2, icon: '🥀', color: '#f38ba8',
          shortLabel: L('ov.chart.swim_ev_preg_ended'),
          title: `${hName}｜${L('ov.chart.swim_ev_preg_ended')}`,
          badge: `Day ${ed}`,
          detail: L('ov.chart.swim_preg_ended_n', { n: Number(nc.preg_ended) || 1 })
        });
      }
    }

    // 4. 後天素質覺醒
    if (chartSwimFilters.talent) {
      (h.talents || []).forEach(t => {
        if (t?.id && Number(t.day) > 0) {
          const d = regDay(t.day);
          events.push({
            hKey, day: d, cat: 'talent', evType: 'talent', priority: 9, icon: '✨', color: '#cba6f7',
            shortLabel: L('ov.chart.swim_ev_talent'),
            title: `${hName}｜${L('ov.chart.swim_ev_talent')}`,
            badge: `Day ${d}`,
            detail: `${getChartTalentLabel(t.id)} (${t.id})`
          });
        }
      });
    }

    // 5. 產子與結局分支
    if (chartSwimFilters.end) {
      (h.self?.children || []).forEach(c => {
        if (Number(c.day) > 0) {
          const d = regDay(c.day);
          events.push({
            hKey, day: d, cat: 'end', evType: 'child', priority: 7, icon: '👶', color: '#89dceb',
            shortLabel: L('ov.chart.swim_ev_child'),
            title: `${hName}｜${L('ov.chart.swim_ev_child')}`,
            badge: `Day ${d}`,
            detail: `${L('tab1.hero.preg_by')}：${getChartActorDisplay(c.father)}`
          });
        }
      });
      Object.entries(saveData?.ends || {}).forEach(([endKey, info]) => {
        if (endKey.startsWith(`${hKey}:`) && Number(info?.day) > 0) {
          const d = regDay(info.day);
          events.push({
            hKey, day: d, cat: 'end', evType: 'end', priority: 1, icon: '🏆', color: '#a6e3a1',
            shortLabel: L('ov.chart.swim_ev_end'),
            title: `${hName}｜${L('ov.chart.swim_ev_end')}`,
            badge: `Day ${d}`,
            detail: endKey
          });
        }
      });
    }
  });

  return { events, maxDay: Math.max(2, maxDay) };
}

// ==========================================
// 主渲染函式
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
    const { hKeys, activeMen, goneMen, allActorIds, activeManIndexMap, childrenByFather, dangerInsideByActor, kpi } = data;
    if (!hKeys.includes(chartTrendHero) && hKeys.length > 0) chartTrendHero = hKeys[0];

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
    kpiGrid.appendChild(makeKpi('🤰', L('ov.chart.kpi_preg'), kpi.pregCount, L('ov.chart.kpi_children_sub', { n: kpi.childrenCount }), '#cba6f7'));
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
    // 1. 🤰 懷孕、子嗣與受孕風險看板
    // ------------------------------------------
    const pregCard = document.createElement('div');
    pregCard.className = 'card';
    pregCard.style.marginBottom = '14px';
    pregCard.innerHTML = `<h3><span>${L('ov.chart.preg_title')}</span></h3>`;

    const pregGrid = document.createElement('div');
    pregGrid.className = 'chart-preg-grid';

    hKeys.forEach(hKey => {
      const h = saveData.heroines[hKey];
      const preg = h.self?.pregnancy || {};
      const pDays = Number(preg.days) || 0;
      const isPreg = pDays > 0 || Boolean(preg.by);
      const children = Array.isArray(h.self?.children) ? h.self.children : [];
      const dangerIn = (h.self?.danger_log || []).filter(d => d?.way === 'inside').length;
      const hasMilk = Array.isArray(h.talents) && h.talents.some(t => t?.id === 'milk');
      const fert = h.self?.fertility || 'normal';
      const fertLbl = L(`const.pill.fertility.${fert}`);

      const box = document.createElement('div');
      box.className = `chart-preg-box ${isPreg ? 'is-preg' : ''}`;

      const head = document.createElement('div');
      head.className = 'chart-preg-head';
      head.innerHTML = `
        <span class="char-link ${getHeroColorClass(hKey)}" onclick="jumpToCharacter('hero:${hKey}')">${chartEsc(getHeroineName(hKey, true))}</span>
        <span class="mini-tag">${chartEsc(fertLbl)}</span>
      `;
      box.appendChild(head);

      if (isPreg) {
        const pct = Math.min(100, Math.round((pDays / 14) * 100));
        const isAwareStage = pDays >= 7 || Boolean(preg.known);
        const mismatch = isAwareStage && Boolean(preg.by && (preg.believes !== preg.by || preg.believes === 'unknown'));
        const belColor = !isAwareStage ? '#a6adc8' : (mismatch ? '#f38ba8' : '#a6e3a1');
        const belText = (!isAwareStage && !preg.believes)
          ? '—'
          : getChartActorDisplay(preg.believes);

        const progRow = document.createElement('div');
        progRow.style.cssText = 'font-size:0.78em; color:#f5c2e7; display:flex; justify-content:space-between; margin-bottom:4px;';
        progRow.innerHTML = `<strong>${L('ov.chart.preg_days_prog', { d: pDays })}</strong><span>${pct}%</span>`;
        box.appendChild(progRow);

        const bar = document.createElement('div');
        bar.className = 'chart-best-bar-wrap';
        bar.style.marginBottom = '6px';
        bar.innerHTML = `<div class="chart-best-bar-fill" style="width:${pct}%; background:#cba6f7;"></div>`;
        box.appendChild(bar);

        const fathers = document.createElement('div');
        fathers.className = 'chart-preg-meta';
        fathers.innerHTML = `
          <div>${L('tab1.hero.preg_by')}：<strong>${chartEsc(getChartActorDisplay(preg.by))}</strong></div>
          <div>${L('tab1.hero.preg_believes')}：<strong style="color:${belColor};">${chartEsc(belText)}</strong></div>
          ${preg.raised_by ? `<div>${L('tab1.hero.preg_raised_by')}：<strong>${chartEsc(getChartActorDisplay(preg.raised_by))}</strong></div>` : ''}
        `;
        box.appendChild(fathers);

        const tags = document.createElement('div');
        tags.className = 'mini-tag-list';
        tags.style.justifyContent = 'flex-start';
        if (!isAwareStage) tags.innerHTML += `<span class="mini-tag">${L('ov.chart.preg_unaware')}</span>`;
        if (mismatch) tags.innerHTML += `<span class="mini-tag warn">${L('ov.chart.preg_mismatch')}</span>`;
        if (preg.known) tags.innerHTML += `<span class="mini-tag info">${L('const.flag.hpreg.known')}</span>`;
        if (preg.told) tags.innerHTML += `<span class="mini-tag info">${L('const.flag.hpreg.told')}</span>`;
        if (hasMilk) tags.innerHTML += `<span class="mini-tag">${L('const.talent.acq.milk')}</span>`;
        box.appendChild(tags);
      } else {
        const idle = document.createElement('div');
        idle.className = 'chart-preg-meta';
        idle.innerHTML = `
          <div class="ov-val-muted">${L('ov.chart.preg_not_preg')}</div>
          <div>${L('ov.chart.preg_children_n', { n: children.length })} · ${L('ov.chart.preg_danger_n', { n: dangerIn })}</div>
        `;
        box.appendChild(idle);
        if (hasMilk) {
          const mTag = document.createElement('div');
          mTag.className = 'mini-tag-list';
          mTag.style.justifyContent = 'flex-start';
          mTag.innerHTML = `<span class="mini-tag">${L('const.talent.acq.milk')}</span>`;
          box.appendChild(mTag);
        }
      }

      pregGrid.appendChild(box);
    });
    pregCard.appendChild(pregGrid);

    // 底部血統與危險日無套排行條
    const footRow = document.createElement('div');
    footRow.className = 'chart-preg-footer';

    const childEntries = Object.entries(childrenByFather).sort((a, b) => b[1] - a[1]);
    const bloodHtml = childEntries.length > 0
      ? childEntries.map(([f, n]) => `<span class="mini-tag info">${chartEsc(getChartActorDisplay(f))} ×${n}</span>`).join(' ')
      : `<span class="ov-val-muted">${L('ov.chart.no_record')}</span>`;

    const riskEntries = Object.entries(dangerInsideByActor).sort((a, b) => b[1] - a[1]);
    const riskHtml = riskEntries.length > 0
      ? riskEntries.map(([a, n]) => `<span class="mini-tag warn">${chartEsc(getChartActorDisplay(a))} ×${n}</span>`).join(' ')
      : `<span class="ov-val-muted">${L('ov.chart.no_record')}</span>`;

    footRow.innerHTML = `
      <div class="chart-preg-foot-item"><strong>${L('ov.chart.preg_bloodline')}：</strong>${bloodHtml}</div>
      <div class="chart-preg-foot-item"><strong>${L('ov.chart.preg_risk_rank')}：</strong>${riskHtml}</div>
    `;
    pregCard.appendChild(footRow);
    host.appendChild(pregCard);

    // ------------------------------------------
    // 2. ⚔️ 女角爭奪擂台（單角追求者大亂鬥與 NTR 進度）
    // ------------------------------------------
    const rivalCard = document.createElement('div');
    rivalCard.className = 'card';
    rivalCard.style.marginBottom = '14px';
    rivalCard.innerHTML = `<h3><span>${L('ov.chart.rivalry_title')}</span></h3>`;

    const rivalGrid = document.createElement('div');
    rivalGrid.className = 'chart-rival-grid';

    const relRankScore = { lover: 5, wavering: 4, quarrel: 4, crush: 3, friend: 2, submit: 2, coerced: 1, ex: 1, stranger: 0, hate: -1 };
    const candidateActors = ['pc', ...activeMen];

    const buildBestFlags = (b) => {
      const fl = [];
      if (b.cheat) fl.push(L('tab3.sex.flag_cheat'));
      if (b.drunk) fl.push(L('tab3.sex.flag_drunk'));
      if (b.forced) fl.push(L('tab3.sex.flag_forced'));
      if (b.coerced) fl.push(L('tab3.sex.flag_coerced'));
      if (b.sleeping) fl.push(L('tab3.sex.flag_sleeping'));
      if (b.hypno) fl.push(L('tab3.sex.flag_hypno'));
      if (b.paid) fl.push(L('tab3.sex.flag_paid'));
      if (b.condom) fl.push(L('tab3.sex.flag_condom'));
      return fl;
    };

    hKeys.forEach(hKey => {
      const h = saveData.heroines[hKey];
      const box = document.createElement('div');
      box.className = 'chart-rival-box';

      const head = document.createElement('div');
      head.className = 'chart-rival-head';
      let headBadges = '';
      if (h.self?.body_lean) {
        headBadges += `<span class="mini-tag warn">${L('ov.status.alert_lean', { who: getShortActorLabel(h.self.body_lean) })}</span>`;
      }
      if (h.lodge_with) {
        headBadges += `<span class="mini-tag info">${L('ov.status.alert_lodge', { who: getShortActorLabel(h.lodge_with) })}</span>`;
      }
      head.innerHTML = `
        <span class="char-link ${getHeroColorClass(hKey)}" onclick="jumpToCharacter('hero:${hKey}')">${chartEsc(getHeroineName(hKey, true))}</span>
        <div style="display:flex; gap:4px; flex-wrap:wrap;">${headBadges}</div>
      `;
      box.appendChild(head);

      const contenders = candidateActors.map(aId => {
        const s = h.sides?.[aId] || {};
        const rel = s.relation || 'stranger';
        const aff = Number(s.affection ?? 0);
        const dev = Number(s.dev ?? 0);
        const sup = Number(s.surpass_count ?? 0);
        const sat = Number(s.max_satisfaction ?? 0);
        const isFav = aId !== 'pc' && saveData.men?.[aId]?.favorite === hKey;
        const isTgt = aId !== 'pc' && saveData.men?.[aId]?.target === hKey;
        const active = rel !== 'stranger' || aff > 0 || dev > 0 || sup > 0 || isTgt;
        const score = (relRankScore[rel] ?? 0) * 1000 + aff * 3 + dev * 2 + sup * 40 + (isTgt ? 25 : 0);
        return { aId, rel, aff, dev, sup, sat, isFav, isTgt, waverTo: s.waver_to || '', isPublic: Boolean(s.is_public), active, score };
      }).filter(c => c.active).sort((a, b) => b.score - a.score).slice(0, 3);

      // 各女角歷史最高滿足紀錄單行條（純懸停顯示完整詳情）
      const best = h.self?.sexlog?.all?.best;
      if (best && best.actor && (Number(best.satisfaction) || Number(best.pct))) {
        const sat = Number(best.satisfaction) || 0;
        const pct = Number(best.pct) || 0;
        const actorDisp = getChartActorDisplay(best.actor);
        const isNotLead = contenders.length > 0 && contenders[0].aId !== best.actor;
        const roomKey = best.room ? `map.room.${best.room}` : '';
        const roomLbl = (roomKey && L(roomKey) !== roomKey) ? L(roomKey) : (best.room || L('common.unknown'));
        const relLbl = REL_LABELS[best.relation] || best.relation || '-';
        const flags = buildBestFlags(best);

        const detailLine = L('ov.chart.best_detail_meta', {
          room: roomLbl,
          rel: relLbl,
          org: Number(best.orgasms) || 0,
          fn: Number(best.faints) || 0,
          cr: Number(best.cum_inside) || 0,
          tog: Number(best.together) || 0
        });

        const strip = document.createElement('div');
        strip.className = `chart-best-strip ${isNotLead ? 'is-mismatch' : ''}`;
        strip.innerHTML = `
          <div class="chart-best-strip-main">
            <span>🏆 ${L('ov.chart.best_strip_lbl')} <strong style="color:#f9e2af;">${sat}</strong> <span style="color:#89dceb;">(${pct}%)</span> · <strong>${chartEsc(actorDisp)}</strong> · D${best.day ?? '?'}</span>
            ${isNotLead ? `<span class="mini-tag warn">${L('ov.chart.best_not_lead')}</span>` : ''}
          </div>
        `;
        strip.addEventListener('mouseenter', (ev) => {
          const fStr = flags.length > 0 ? `<div style="margin-top:4px; color:#f9e2af;">${flags.map(chartEsc).join(' · ')}</div>` : '';
          showTip(
            ev,
            `🏆 ${getHeroineName(hKey, true)} × ${actorDisp}`,
            `${sat} (${pct}%) · Day ${best.day ?? '?'}`,
            `${chartEsc(detailLine)}${fStr}`
          );
        });
        strip.addEventListener('mousemove', moveTip);
        strip.addEventListener('mouseleave', hideTip);
        box.appendChild(strip);
      }

      if (contenders.length === 0) {
        box.innerHTML += `<div class="ov-val-muted" style="font-size:0.8em; padding:6px 0;">${L('ov.chart.rivalry_empty')}</div>`;
      } else {
        const list = document.createElement('div');
        list.className = 'chart-rival-list';
        contenders.forEach((c, idx) => {
          const row = document.createElement('div');
          row.className = `chart-rival-row ${idx === 0 ? 'is-lead' : ''}`;

          const jumpKey = c.aId === 'pc' ? 'pc' : `man:${c.aId}`;
          let relLbl = REL_LABELS[c.rel] || c.rel;
          if (c.rel === 'hate') {
            relLbl = c.aff <= -40 ? L('tab1.rel.hate_deep') : L('tab1.rel.hate_mild');
          }
          const pubTag = (c.rel === 'lover' || c.rel === 'wavering')
            ? (c.isPublic ? L('tab1.rel.public_suffix') : L('tab1.rel.secret_suffix'))
            : '';
          const hateTipAttr = c.rel === 'hate' ? ` title="${chartEsc(L('tab1.hero.tip_hate'))}"` : '';

          let extraTags = '';
          if (c.isFav) extraTags += `<span class="mini-tag info">${L('ov.rel.tag_fav')}</span>`;
          if (c.isTgt) extraTags += `<span class="mini-tag warn">${L('ov.rel.tag_target')}</span>`;
          if (c.rel === 'wavering' && c.waverTo) {
            extraTags += `<span class="mini-tag warn">${L('ov.rel.tip_waver', { who: getShortActorLabel(c.waverTo) })}</span>`;
          }

          let surpassHtml = '';
          if (c.sup > 0) {
            surpassHtml = `<div class="chart-surpass-row"><span>${L('ov.chart.rivalry_surpass', { n: c.sup })}</span></div>`;
          }

          row.innerHTML = `
            <div class="chart-rival-top">
              <div style="display:flex; align-items:center; gap:5px; flex-wrap:wrap;">
                <span class="chart-rank-num">#${idx + 1}</span>
                <span class="char-link" onclick="jumpToCharacter('${jumpKey}')">${chartEsc(getChartActorDisplay(c.aId))}</span>
                <span class="rel-badge rel-${c.rel}"${hateTipAttr} style="margin:0; font-size:0.72em; padding:1px 5px;">${chartEsc(relLbl + pubTag)}</span>
                ${extraTags}
              </div>
              <div class="chart-rival-nums">
                ${L('macro.lbl.aff')} <strong>${c.aff}</strong> · ${L('rel.dev')} <strong>${c.dev}</strong>${c.sat > 0 ? ` · ${L('ov.chart.rivalry_max_sat')} <strong style="color:#f9e2af;">${c.sat}</strong>` : ''}
              </div>
            </div>
            ${surpassHtml}
          `;
          list.appendChild(row);
        });
        box.appendChild(list);
      }

      rivalGrid.appendChild(box);
    });
    rivalCard.appendChild(rivalGrid);
    host.appendChild(rivalCard);

    // ------------------------------------------
    // 3. 💪 男方競技場（主角 vs 同居男角實力與戰果對決）
    // ------------------------------------------
    const arenaCard = document.createElement('div');
    arenaCard.className = 'card compare-wrap';
    arenaCard.style.marginBottom = '14px';

    const aHead = document.createElement('h3');
    aHead.innerHTML = `<span>${L('ov.chart.arena_title')}</span>`;

    const aCtrls = document.createElement('div');
    aCtrls.style.cssText = 'display:flex; align-items:center; gap:8px; flex-wrap:wrap;';

    const aSeg = document.createElement('div');
    aSeg.className = 'ov-seg-group';
    [
      { id: 'sex',     label: L('ov.chart.arena_sort_sex') },
      { id: 'orgasms', label: L('ov.chart.arena_sort_org') },
      { id: 'sat',     label: L('ov.chart.arena_sort_sat') },
      { id: 'cheat',   label: L('ov.chart.arena_sort_cheat') }
    ].forEach(s => {
      const b = document.createElement('button');
      b.className = `ov-seg-btn ${chartArenaSort === s.id ? 'active' : ''}`;
      b.textContent = s.label;
      b.onclick = () => { chartArenaSort = s.id; rerender(); };
      aSeg.appendChild(b);
    });
    aCtrls.appendChild(aSeg);

    if (goneMen.length > 0) {
      const gWrap = document.createElement('label');
      gWrap.className = 'graph-inline-check';
      const gChk = document.createElement('input');
      gChk.type = 'checkbox';
      gChk.checked = chartIncludeGoneMen;
      gChk.onchange = (e) => { chartIncludeGoneMen = e.target.checked; rerender(); };
      gWrap.appendChild(gChk);
      gWrap.appendChild(document.createTextNode(L('ov.chart.include_gone')));
      aCtrls.appendChild(gWrap);
    }

    aHead.appendChild(aCtrls);
    arenaCard.appendChild(aHead);

    const displayActors = ['pc', ...activeMen, ...(chartIncludeGoneMen ? goneMen : [])];
    const arenaRows = displayActors.map(aId => {
      const isPc = aId === 'pc';
      const obj = isPc ? saveData.pc : saveData.men?.[aId];
      let sex = 0, creampie = 0, orgasms = 0, dates = 0, cheat = 0, faints = 0;
      let bestSat = 0, bestH = '';
      const conquered = [];
      const lovers = [];

      hKeys.forEach(hKey => {
        const h = saveData.heroines[hKey];
        const s = h.sides?.[aId] || {};
        const pSex = getPairMetricValue(h, aId, 'sex');
        sex += pSex;
        creampie += getPairMetricValue(h, aId, 'creampie');
        orgasms += getPairMetricValue(h, aId, 'orgasms');
        dates += getPairMetricValue(h, aId, 'dates');
        cheat += getPairMetricValue(h, aId, 'cheat');
        faints += getPairMetricValue(h, aId, 'faints');
        if (pSex > 0) conquered.push(hKey);
        if (s.relation === 'lover') lovers.push(hKey);
        const sat = Number(s.max_satisfaction) || 0;
        if (sat > bestSat) { bestSat = sat; bestH = hKey; }
      });

      const sizeLbl = obj?.size ? L(`const.pill.size.${obj.size}`) : '—';
      const cumLbl = obj?.cum_speed ? L(`const.pill.cum_speed.${obj.cum_speed}`) : '—';
      const powerText = isPc
        ? L('ov.chart.arena_power_pc', { c: obj?.charm ?? 0, s: obj?.skill ?? 0, st: obj?.stealth ?? 0 })
        : L('ov.chart.arena_power_man', { c: obj?.charm ?? 0, s: obj?.skill ?? 0, v: obj?.vitality ?? 0, st: obj?.stealth ?? 0 });

      return {
        aId, isPc, isGone: Boolean(!isPc && obj?.gone),
        sizeLbl, cumLbl, powerText,
        conquered, lovers,
        sex, creampie, orgasms, dates, cheat, faints, bestSat, bestH
      };
    }).sort((a, b) => {
      if (chartArenaSort === 'orgasms') return b.orgasms - a.orgasms;
      if (chartArenaSort === 'sat') return b.bestSat - a.bestSat;
      if (chartArenaSort === 'cheat') return b.cheat - a.cheat;
      return b.sex - a.sex;
    });

    const topSex = Math.max(0, ...arenaRows.map(r => r.sex));
    const topSat = Math.max(0, ...arenaRows.map(r => r.bestSat));

    const aTbl = document.createElement('table');
    aTbl.className = 'rel-table';
    let aHtml = `<thead><tr>
      <th>${L('ov.chart.arena_th_char')}</th>
      <th>${L('ov.chart.arena_th_spec')}</th>
      <th>${L('ov.chart.arena_th_power')}</th>
      <th>${L('ov.chart.arena_th_conq')}</th>
      <th>${L('ov.chart.arena_th_counts')}</th>
      <th>${L('ov.chart.arena_th_ntr')}</th>
      <th>${L('ov.chart.arena_th_best')}</th>
    </tr></thead><tbody>`;

    arenaRows.forEach(r => {
      const jumpKey = r.isPc ? 'pc' : `man:${r.aId}`;
      const nameHtml = r.isGone
        ? `<span style="color:#7f849c;">${chartEsc(getChartActorDisplay(r.aId))}</span>`
        : `<span class="char-link" onclick="jumpToCharacter('${jumpKey}')">${chartEsc(getChartActorDisplay(r.aId))}</span>`;

      const conqChips = [];
      const mergedH = Array.from(new Set([...r.lovers, ...r.conquered]));
      mergedH.forEach(hKey => {
        const isLov = r.lovers.includes(hKey);
        conqChips.push(`<span class="mini-tag ${getHeroColorClass(hKey)}" style="border-color:${isLov ? '#ff5c93' : '#45475a'};">${isLov ? '💕' : ''}${chartEsc(getHeroineName(hKey, true))}</span>`);
      });
      const conqHtml = conqChips.length > 0 ? `<div class="mini-tag-list">${conqChips.join('')}</div>` : `<span class="ov-val-muted">—</span>`;

      const countsCls = (topSex > 0 && r.sex === topSex) ? 'style="color:#f9e2af; font-weight:bold;"' : '';
      const bestHtml = r.bestSat > 0
        ? `<strong style="color:${r.bestSat === topSat ? '#f9e2af' : '#89dceb'};">${r.bestSat}</strong> <span class="${getHeroColorClass(r.bestH)}" style="font-size:0.85em;">(${chartEsc(getHeroineName(r.bestH, true))})</span>`
        : `<span class="ov-val-muted">—</span>`;

      aHtml += `<tr>
        <td>${nameHtml}</td>
        <td style="font-size:0.86em;">${chartEsc(r.sizeLbl)} / ${chartEsc(r.cumLbl)}</td>
        <td style="font-size:0.82em; color:#a6adc8; font-variant-numeric:tabular-nums;">${chartEsc(r.powerText)}</td>
        <td>${conqHtml}</td>
        <td ${countsCls}>${L('ov.chart.arena_counts_fmt', { sex: r.sex, cr: r.creampie, org: r.orgasms, d: r.dates })}</td>
        <td>${L('ov.chart.arena_ntr_fmt', { ch: r.cheat, fn: r.faints })}</td>
        <td>${bestHtml}</td>
      </tr>`;
    });
    aHtml += `</tbody>`;
    aTbl.innerHTML = aHtml;
    arenaCard.appendChild(aTbl);
    host.appendChild(arenaCard);

    // ------------------------------------------
    // 4. 精簡雙欄：🎀 女角戰績堆疊條 ＋ 💗 部位開發度 Lv
    // ------------------------------------------
    const midGrid = document.createElement('div');
    midGrid.className = 'chart-main-grid';
    midGrid.style.marginBottom = '14px';

    // 左：女角戰績對象堆疊條
    const heroBarCard = document.createElement('div');
    heroBarCard.className = 'card';

    const hbHead = document.createElement('h3');
    hbHead.innerHTML = `<span>${L('ov.chart.hero_bar_title')}</span>`;
    const hbSeg = document.createElement('div');
    hbSeg.className = 'ov-seg-group';
    [
      { id: 'sex',      label: L('ov.chart.m_sex') },
      { id: 'creampie', label: L('ov.chart.m_creampie') },
      { id: 'orgasms',  label: L('ov.chart.m_orgasms') },
      { id: 'faints',   label: L('ov.chart.m_faints') },
      { id: 'dates',    label: L('ov.chart.m_dates') }
    ].forEach(m => {
      const b = document.createElement('button');
      b.className = `ov-seg-btn ${chartHeroMetric === m.id ? 'active' : ''}`;
      b.textContent = m.label;
      b.onclick = () => { chartHeroMetric = m.id; rerender(); };
      hbSeg.appendChild(b);
    });
    hbHead.appendChild(hbSeg);
    heroBarCard.appendChild(hbHead);

    const usedActors = new Set();
    const heroRows = hKeys.map(hKey => {
      const h = saveData.heroines[hKey];
      const segs = [];
      let sum = 0;
      allActorIds.forEach(aId => {
        const val = getPairMetricValue(h, aId, chartHeroMetric);
        if (val > 0) {
          usedActors.add(aId);
          segs.push({ actorId: aId, val, color: getChartActorColor(aId, activeManIndexMap) });
          sum += val;
        }
      });
      return { hKey, segs, sum };
    });
    const maxHeroSum = Math.max(1, ...heroRows.map(r => r.sum));

    if (usedActors.size > 0) {
      const leg = document.createElement('div');
      leg.className = 'chart-legend';
      allActorIds.filter(aId => usedActors.has(aId)).forEach(aId => {
        const item = document.createElement('span');
        item.className = 'chart-leg-item';
        const dot = document.createElement('span');
        dot.className = 'chart-leg-dot';
        dot.style.background = getChartActorColor(aId, activeManIndexMap);
        item.appendChild(dot);
        item.appendChild(document.createTextNode(getChartActorDisplay(aId)));
        leg.appendChild(item);
      });
      heroBarCard.appendChild(leg);
    }

    const hbList = document.createElement('div');
    hbList.className = 'chart-bar-list';
    heroRows.forEach(row => {
      const hName = getHeroineName(row.hKey, true);
      const line = document.createElement('div');
      line.className = 'chart-bar-row';
      line.innerHTML = `<div class="chart-bar-lbl"><span class="char-link ${getHeroColorClass(row.hKey)}" onclick="jumpToCharacter('hero:${row.hKey}')">${chartEsc(hName)}</span></div>`;

      const track = document.createElement('div');
      track.className = 'chart-bar-track';
      if (row.sum > 0) {
        row.segs.forEach(seg => {
          const pctW = (seg.val / maxHeroSum) * 100;
          const barSeg = document.createElement('div');
          barSeg.className = 'chart-bar-seg';
          barSeg.style.width = `${pctW}%`;
          barSeg.style.background = seg.color;
          if (pctW >= 10) barSeg.textContent = seg.val;

          const aName = getChartActorDisplay(seg.actorId);
          const share = Math.round((seg.val / row.sum) * 100);
          barSeg.addEventListener('mouseenter', (ev) => {
            showTip(ev, `${hName} × ${aName}`, `${L(`ov.chart.m_${chartHeroMetric}`)} ${seg.val}`, L('ov.chart.tip_share', { val: seg.val, total: row.sum, pct: share }));
          });
          barSeg.addEventListener('mousemove', moveTip);
          barSeg.addEventListener('mouseleave', hideTip);
          track.appendChild(barSeg);
        });
      }
      line.appendChild(track);

      const valEl = document.createElement('div');
      valEl.className = `chart-bar-val ${row.sum === 0 ? 'ov-val-muted' : ''}`;
      valEl.textContent = row.sum;
      line.appendChild(valEl);
      hbList.appendChild(line);
    });
    heroBarCard.appendChild(hbList);
    midGrid.appendChild(heroBarCard);

    // 右：部位開發度 Lv
    const partsCard = document.createElement('div');
    partsCard.className = 'card';
    partsCard.innerHTML = `<h3><span>${L('ov.chart.parts_title')}</span></h3>`;
    const partsSec = document.createElement('div');
    partsSec.className = 'chart-parts-grid';
    hKeys.forEach(hKey => {
      const h = saveData.heroines[hKey];
      const parts = h.self?.parts || { mouth: 0, breast: 0, pussy: 0 };
      const tIds = new Set((h.talents || []).map(t => t?.id));
      const box = document.createElement('div');
      box.className = 'chart-part-card';
      box.innerHTML = `<div class="chart-part-head"><span class="char-link ${getHeroColorClass(hKey)}" onclick="jumpToCharacter('hero:${hKey}')">${chartEsc(getHeroineName(hKey, true))}</span></div>`;
      [
        { key: 'mouth',  lbl: L('ov.chart.part_m'), sens: tIds.has('sensitive_mouth'),  col: '#f5c2e7' },
        { key: 'breast', lbl: L('ov.chart.part_b'), sens: tIds.has('sensitive_breast'), col: '#fab387' },
        { key: 'pussy',  lbl: L('ov.chart.part_p'), sens: tIds.has('sensitive_pussy'),  col: '#f38ba8' }
      ].forEach(pt => {
        const lv = Math.max(0, Number(parts[pt.key]) || 0);
        const row = document.createElement('div');
        row.className = 'chart-mini-bar-row';
        row.innerHTML = `
          <span class="chart-mini-lbl ${pt.sens ? 'is-sens' : ''}" title="${pt.sens ? L('tab1.hero.parts_sens_lbl') : ''}">${chartEsc(pt.lbl)}${pt.sens ? '★' : ''}</span>
          <div class="chart-mini-track"><div class="chart-mini-fill" style="width:${Math.min(100, lv)}%; background:${pt.col};"></div></div>
          <span class="chart-mini-num ${lv === 0 ? 'ov-val-muted' : ''}">${lv}</span>
        `;
        box.appendChild(row);
      });
      partsSec.appendChild(box);
    });
    partsCard.appendChild(partsSec);
    midGrid.appendChild(partsCard);
    host.appendChild(midGrid);

    // ------------------------------------------
    // 第 4.5 區：📊 女角親密深度分析（精簡 3 視角）
    // ------------------------------------------
    const deepCard = document.createElement('div');
    deepCard.className = 'card compare-wrap';
    deepCard.style.marginBottom = '14px';

    const dpHead = document.createElement('h3');
    dpHead.innerHTML = `<span>${L('ov.chart.deep_title')}</span>`;
    const dpSeg = document.createElement('div');
    dpSeg.className = 'ov-seg-group';
    [
      { id: 'nature',  label: L('ov.chart.deep_m_nature') },
      { id: 'gap',     label: L('ov.chart.deep_m_gap') },
      { id: 'quality', label: L('ov.chart.deep_m_quality') }
    ].forEach(m => {
      const b = document.createElement('button');
      b.className = `ov-seg-btn ${chartDeepMode === m.id ? 'active' : ''}`;
      b.textContent = m.label;
      b.onclick = () => { chartDeepMode = m.id; rerender(); };
      dpSeg.appendChild(b);
    });
    dpHead.appendChild(dpSeg);
    deepCard.appendChild(dpHead);

    if (chartDeepMode === 'nature') {
      const natLegend = [
        { key: 'normal',  label: L('ov.chart.nat_normal'),  color: '#a6e3a1' },
        { key: 'cheat',   label: L('ov.chart.nat_cheat'),   color: '#f9e2af' },
        { key: 'unaware', label: L('ov.chart.nat_unaware'), color: '#cba6f7' },
        { key: 'forced',  label: L('ov.chart.nat_forced'),  color: '#f38ba8' },
        { key: 'paid',    label: L('ov.chart.nat_paid'),    color: '#fab387' }
      ];
      const leg = document.createElement('div');
      leg.className = 'chart-legend';
      natLegend.forEach(nl => {
        leg.innerHTML += `<span class="chart-leg-item"><span class="chart-leg-dot" style="background:${nl.color};"></span>${chartEsc(nl.label)}</span>`;
      });
      deepCard.appendChild(leg);

      const natRows = hKeys.map(hKey => {
        const h = saveData.heroines[hKey];
        const nAll = h.self?.sexlog?.all?.n || {};
        let totalSex = Number(nAll.sex) || 0;
        if (totalSex === 0) Object.values(h.sides || {}).forEach(s => { totalSex += Number(s?.sex_count) || 0; });
        const cheat = Number(nAll.cheat) || 0;
        const sleepN = Number(nAll.unaware_sleep) || 0;
        const drunkN = Number(nAll.unaware_drunk) || 0;
        const unaware = sleepN + drunkN;
        const forced = Number(nAll.forced) || 0;
        const paid = Number(nAll.paid) || 0;
        const normal = Math.max(0, totalSex - cheat - unaware - forced - paid);
        const vals = { normal, cheat, unaware, forced, paid };
        const barSum = normal + cheat + unaware + forced + paid;
        return { hKey, totalSex, vals, barSum };
      });
      const maxBar = Math.max(1, ...natRows.map(r => r.barSum));

      const bList = document.createElement('div');
      bList.className = 'chart-bar-list';
      natRows.forEach(r => {
        const hName = getHeroineName(r.hKey, true);
        const line = document.createElement('div');
        line.className = 'chart-bar-row';
        line.innerHTML = `<div class="chart-bar-lbl"><span class="char-link ${getHeroColorClass(r.hKey)}" onclick="jumpToCharacter('hero:${r.hKey}')">${chartEsc(hName)}</span></div>`;

        const track = document.createElement('div');
        track.className = 'chart-bar-track';
        if (r.barSum > 0) {
          natLegend.forEach(nl => {
            const v = r.vals[nl.key];
            if (v <= 0) return;
            const pctW = (v / maxBar) * 100;
            const seg = document.createElement('div');
            seg.className = 'chart-bar-seg';
            seg.style.width = `${pctW}%`;
            seg.style.background = nl.color;
            if (pctW >= 8) seg.textContent = v;
            const share = r.totalSex > 0 ? Math.round((v / r.totalSex) * 100) : 0;
            seg.addEventListener('mouseenter', (ev) => {
              showTip(ev, `${hName} · ${nl.label}`, String(v), L('ov.chart.tip_share', { val: v, total: r.totalSex || r.barSum, pct: share }));
            });
            seg.addEventListener('mousemove', moveTip);
            seg.addEventListener('mouseleave', hideTip);
            track.appendChild(seg);
          });
        }
        line.appendChild(track);

        const valEl = document.createElement('div');
        valEl.className = `chart-bar-val ${r.totalSex === 0 ? 'ov-val-muted' : ''}`;
        valEl.textContent = r.totalSex;
        line.appendChild(valEl);
        bList.appendChild(line);
      });
      deepCard.appendChild(bList);
    } else if (chartDeepMode === 'gap') {
      const tbl = document.createElement('table');
      tbl.className = 'rel-table';
      let gHtml = `<thead><tr>
        <th>${L('ov.status.th_char')}</th>
        <th>${L('ov.chart.gap_th_sex')}</th>
        <th>${L('ov.chart.gap_th_creampie')}</th>
        <th>${L('ov.chart.gap_th_orgasms')}</th>
        <th>${L('ov.chart.gap_th_unaware')}</th>
      </tr></thead><tbody>`;

      const fmtGap = (a, b) => {
        const diff = Math.max(0, a - b);
        if (a === 0 && b === 0) return `<span class="ov-val-muted">0 / 0</span>`;
        const dTag = diff > 0 ? ` <span class="mini-tag warn">-${diff}</span>` : '';
        return `<strong>${a}</strong> / ${b}${dTag}`;
      };

      hKeys.forEach(hKey => {
        const h = saveData.heroines[hKey];
        const nAll = h.self?.sexlog?.all?.n || {};
        const nAw = h.self?.sexlog?.aware?.n || {};
        const slp = Number(nAll.unaware_sleep) || 0;
        const drk = Number(nAll.unaware_drunk) || 0;
        const unawHtml = (slp + drk) > 0
          ? `<span class="mini-tag warn">${L('ov.chart.gap_sleep_drunk', { s: slp, d: drk })}</span>`
          : `<span class="ov-val-muted">${L('ov.chart.gap_none')}</span>`;

        gHtml += `<tr>
          <td><span class="char-link ${getHeroColorClass(hKey)}" onclick="jumpToCharacter('hero:${hKey}')">${chartEsc(getHeroineName(hKey, true))}</span></td>
          <td>${fmtGap(Number(nAll.sex) || 0, Number(nAw.sex) || 0)}</td>
          <td>${fmtGap(Number(nAll.creampie) || 0, Number(nAw.creampie) || 0)}</td>
          <td>${fmtGap(Number(nAll.orgasms) || 0, Number(nAw.orgasms) || 0)}</td>
          <td>${unawHtml}</td>
        </tr>`;
      });
      gHtml += `</tbody>`;
      tbl.innerHTML = gHtml;
      deepCard.appendChild(tbl);
    } else if (chartDeepMode === 'quality') {
      const tbl = document.createElement('table');
      tbl.className = 'rel-table';
      let qHtml = `<thead><tr>
        <th>${L('ov.status.th_char')}</th>
        <th>${L('ov.chart.qual_th_wanted')}</th>
        <th>${L('ov.chart.qual_th_together')}</th>
        <th>${L('ov.chart.qual_th_faints')}</th>
        <th>${L('ov.chart.qual_th_climax')}</th>
        <th>${L('ov.chart.qual_th_confessed')}</th>
      </tr></thead><tbody>`;

      hKeys.forEach(hKey => {
        const h = saveData.heroines[hKey];
        const nAll = h.self?.sexlog?.all?.n || {};
        const cr = Number(nAll.creampie) || 0;
        const cw = Number(nAll.creampie_wanted) || 0;
        const cwPct = cr > 0 ? Math.round((cw / cr) * 100) : 0;
        const tog = Number(nAll.together) || 0;
        let faints = 0;
        const confessedTo = [];
        Object.entries(h.sides || {}).forEach(([aKey, s]) => {
          faints += Number(s?.faint_count) || 0;
          if (s?.self_confessed) confessedTo.push(getShortActorLabel(aKey));
        });
        const cf = Number(nAll.climax_fast) || 0;
        const cs = Number(nAll.climax_slow) || 0;
        const confHtml = confessedTo.length > 0
          ? confessedTo.map(n => `<span class="mini-tag info">${chartEsc(n)}</span>`).join(' ')
          : `<span class="ov-val-muted">—</span>`;

        qHtml += `<tr>
          <td><span class="char-link ${getHeroColorClass(hKey)}" onclick="jumpToCharacter('hero:${hKey}')">${chartEsc(getHeroineName(hKey, true))}</span></td>
          <td>${cw > 0 ? `<strong style="color:#f38ba8;">${cw}</strong> <span class="ov-val-muted">(${cwPct}%)</span>` : '<span class="ov-val-muted">0</span>'}</td>
          <td>${tog > 0 ? `<strong style="color:#a6e3a1;">${tog}</strong>` : '<span class="ov-val-muted">0</span>'}</td>
          <td>${faints > 0 ? `<strong style="color:#cba6f7;">${faints}</strong>` : '<span class="ov-val-muted">0</span>'}</td>
          <td style="font-variant-numeric:tabular-nums;">${L('ov.chart.qual_fast_slow', { f: cf, s: cs })}</td>
          <td>${confHtml}</td>
        </tr>`;
      });
      qHtml += `</tbody>`;
      tbl.innerHTML = qHtml;
      deepCard.appendChild(tbl);
    }
    host.appendChild(deepCard);

    // ------------------------------------------
    // 5. 📅 單檔逐日競爭里程碑泳道圖 (Pure SVG)
    // ------------------------------------------
    const swimCard = document.createElement('div');
    swimCard.className = 'card';
    swimCard.style.marginBottom = '14px';

    const swHead = document.createElement('h3');
    swHead.innerHTML = `<span>${L('ov.chart.swim_title')}</span>`;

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
      const p = document.createElement('span');
      p.className = `pill ${chartSwimFilters[f.id] ? 'selected' : ''}`;
      p.textContent = f.label;
      p.onclick = () => { chartSwimFilters[f.id] = !chartSwimFilters[f.id]; rerender(); };
      swPills.appendChild(p);
    });
    swHead.appendChild(swPills);
    swimCard.appendChild(swHead);

    const { events: swEvents, maxDay } = collectSwimlaneEvents(hKeys);
    const swWrap = document.createElement('div');
    swWrap.className = 'chart-svg-wrap';

    const swW = 1000;
    const laneH = 44;
    const padTop = 34;
    const padBot = 20;
    const padLeft = 106;
    const padRight = 40;
    const swH = padTop + hKeys.length * laneH + padBot;

    const swSvg = chartSvgEl('svg', { viewBox: `0 0 ${swW} ${swH}`, class: 'chart-svg' });

    const dayToX = (d) => padLeft + ((Math.max(1, d) - 1) / Math.max(1, maxDay - 1)) * (swW - padLeft - padRight);

    // 垂直日期格線
    const tickStep = maxDay <= 18 ? 1 : (maxDay <= 36 ? 2 : 5);
    for (let d = 1; d <= maxDay; d++) {
      const showLbl = d === 1 || d === maxDay || d % tickStep === 0;
      const x = dayToX(d);
      swSvg.appendChild(chartSvgEl('line', {
        x1: x, y1: padTop - 6, x2: x, y2: swH - padBot,
        stroke: showLbl ? '#313244' : '#1e1e2e',
        'stroke-width': 1,
        'stroke-dasharray': showLbl ? '3 3' : null
      }));
      if (showLbl) {
        const tx = chartSvgEl('text', { x, y: padTop - 12, 'text-anchor': 'middle', fill: '#7f849c', 'font-size': 11 });
        tx.textContent = `D${d}`;
        swSvg.appendChild(tx);
      }
    }

    // 女角泳道與名稱
    const laneYMap = new Map();
    hKeys.forEach((hKey, i) => {
      const cy = padTop + i * laneH + laneH / 2;
      laneYMap.set(hKey, cy);

      if (i % 2 === 1) {
        swSvg.appendChild(chartSvgEl('rect', {
          x: padLeft - 24, y: padTop + i * laneH, width: swW - padLeft + 24 - padRight + 24, height: laneH,
          fill: 'rgba(255,255,255,0.02)'
        }));
      }
      swSvg.appendChild(chartSvgEl('line', {
        x1: padLeft - 24, y1: cy, x2: swW - padRight + 24, y2: cy,
        stroke: '#25263a', 'stroke-width': 1.5
      }));

      const lbl = chartSvgEl('text', {
        x: padLeft - 32, y: cy + 4,
        'text-anchor': 'end', fill: getChartHeroColor(hKey, i),
        'font-size': 12.5, 'font-weight': 'bold',
        style: 'cursor:pointer;'
      });
      lbl.textContent = getHeroineName(hKey, true);
      lbl.addEventListener('click', () => jumpToCharacter(`hero:${hKey}`));
      swSvg.appendChild(lbl);
    });

    // 方案 A：同日同泳道先依 evType 合併計數，1～2 種水平並排、≥3 種收合為優先前 2 圖示膠囊
    const swBuckets = new Map();
    swEvents.forEach(ev => {
      const bk = `${ev.hKey}|${ev.day}`;
      if (!swBuckets.has(bk)) swBuckets.set(bk, []);
      swBuckets.get(bk).push(ev);
    });

    const buildMultiRowsHtml = (items) => {
      const rows = items.map(it =>
        `<div class="chart-tt-row"><span>${it.icon}</span><span class="chart-tt-name"><strong>${chartEsc(it.shortLabel)}</strong> · ${chartEsc(it.detail)}</span></div>`
      );
      return `<div class="chart-tt-list">${rows.join('')}</div>`;
    };

    swBuckets.forEach(rawList => {
      const firstEv = rawList[0];
      const baseX = dayToX(firstEv.day);
      const baseY = laneYMap.get(firstEv.hKey);
      if (baseY === undefined) return;
      const hName = getHeroineName(firstEv.hKey, true);

      // 依事件類型合併並依優先序排列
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

      if (typeGroups.length <= 2) {
        typeGroups.forEach((grp, idx) => {
          const offsetX = typeGroups.length === 2 ? (idx === 0 ? -11 : 11) : 0;
          const cx = baseX + offsetX;
          const g = chartSvgEl('g', { class: 'chart-sw-dot', transform: `translate(${cx.toFixed(1)}, ${baseY.toFixed(1)})` });
          g.appendChild(chartSvgEl('circle', {
            r: 10, fill: '#181825', stroke: grp.color, 'stroke-width': 2
          }));
          const tx = chartSvgEl('text', {
            x: 0, y: 3.6, 'text-anchor': 'middle', 'font-size': 10, fill: grp.color, 'pointer-events': 'none'
          });
          tx.textContent = grp.icon;
          g.appendChild(tx);

          if (grp.items.length > 1) {
            g.appendChild(chartSvgEl('rect', {
              x: 2, y: -14, width: 17, height: 11, rx: 5.5,
              fill: '#11111b', stroke: grp.color, 'stroke-width': 1.2, 'pointer-events': 'none'
            }));
            const cntTx = chartSvgEl('text', {
              x: 10.5, y: -6.2, 'text-anchor': 'middle', 'font-size': 7.8, 'font-weight': 'bold',
              fill: grp.color, 'pointer-events': 'none'
            });
            cntTx.textContent = `×${grp.items.length}`;
            g.appendChild(cntTx);
          }

          g.addEventListener('mouseenter', (mev) => {
            if (grp.items.length === 1) {
              const it = grp.items[0];
              showTip(mev, it.title, it.badge, chartEsc(it.detail));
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
        });
      } else {
        // ≥ 3 種不同事件：收合為單日圓角膠囊（顯示優先序前 2 圖示 + 其餘種類數）
        const g0 = typeGroups[0];
        const g1 = typeGroups[1];
        const restKinds = typeGroups.length - 2;
        const allSorted = typeGroups.flatMap(tg => tg.items);

        const capW = 54;
        const cx = Math.max(padLeft - 24 + capW / 2, Math.min(swW - 8 - capW / 2, baseX));
        const g = chartSvgEl('g', { class: 'chart-sw-capsule', transform: `translate(${cx.toFixed(1)}, ${baseY.toFixed(1)})` });

        g.appendChild(chartSvgEl('rect', {
          x: -capW / 2, y: -11, width: capW, height: 22, rx: 11,
          fill: '#181825', stroke: g0.color, 'stroke-width': 1.9
        }));
        const ic0 = chartSvgEl('text', { x: -15, y: 3.8, 'text-anchor': 'middle', 'font-size': 10, fill: g0.color, 'pointer-events': 'none' });
        ic0.textContent = g0.icon;
        const ic1 = chartSvgEl('text', { x: -1, y: 3.8, 'text-anchor': 'middle', 'font-size': 10, fill: g1.color, 'pointer-events': 'none' });
        ic1.textContent = g1.icon;
        const moreTx = chartSvgEl('text', { x: 15, y: 3.5, 'text-anchor': 'middle', 'font-size': 9.2, 'font-weight': 'bold', fill: '#cdd6f4', 'pointer-events': 'none' });
        moreTx.textContent = `+${restKinds}`;
        g.append(ic0, ic1, moreTx);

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

    if (swEvents.length === 0) {
      const empTx = chartSvgEl('text', {
        x: (padLeft + swW - padRight) / 2, y: swH / 2 + 6,
        'text-anchor': 'middle', fill: '#6c7086', 'font-size': 13
      });
      empTx.textContent = L('ov.chart.swim_empty');
      swSvg.appendChild(empTx);
    }

    swWrap.appendChild(swSvg);
    swimCard.appendChild(swWrap);
    host.appendChild(swimCard);

    // ------------------------------------------
    // 6. 📈 多存檔跨日演變折線圖（支援多選檔與直接拖曳）
    // ------------------------------------------
    const trendCard = document.createElement('div');
    trendCard.className = 'card';

    trendCard.addEventListener('dragover', (e) => {
      e.preventDefault();
      e.stopPropagation();
      trendCard.classList.add('chart-drop-active');
    });
    trendCard.addEventListener('dragleave', () => trendCard.classList.remove('chart-drop-active'));
    trendCard.addEventListener('drop', (e) => {
      e.preventDefault();
      e.stopPropagation();
      trendCard.classList.remove('chart-drop-active');
      if (e.dataTransfer?.files?.length) {
        addExternalTrendFiles(e.dataTransfer.files, rerender);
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
      addExternalTrendFiles(e.target.files, rerender);
      e.target.value = '';
    };
    fileLbl.appendChild(fileInp);
    trRight.appendChild(fileLbl);

    if (chartTrendExtSnapshots.length > 0) {
      const clrBtn = document.createElement('button');
      clrBtn.className = 'small-btn secondary';
      clrBtn.textContent = L('ov.chart.trend_btn_clear');
      clrBtn.onclick = () => {
        chartTrendExtSnapshots = [];
        chartTrendDrawerOpen = false;
        rerender();
      };
      trRight.appendChild(clrBtn);
    }
    trHead.appendChild(trRight);
    trendCard.appendChild(trHead);

    const trHint = document.createElement('div');
    trHint.className = 'hint';
    trHint.textContent = L('ov.chart.trend_hint');
    trendCard.appendChild(trHint);

    // 合併目前存檔與外部歷史存檔，依 day ➔ slot ➔ tick ➔ saved_at ➔ 數字自然檔名排序
    const curSnap = extractTrendSnapshot(saveData, originalFileName || 'current.json', true);
    const mergedSnaps = [...chartTrendExtSnapshots];
    if (curSnap && !mergedSnaps.some(s => s.key === curSnap.key)) {
      mergedSnaps.push(curSnap);
    }
    mergedSnaps.sort(compareTrendSnaps);

    const displaySnaps = aggregateTrendSnaps(mergedSnaps, chartTrendGranularity);

    // 已載入時間點清單（≤8 份直接展示；>8 份自動收合為單行抽屜）
    const buildSnapChips = (list) => {
      const strip = document.createElement('div');
      strip.className = list.length > 8 ? 'chart-snap-strip is-drawer' : 'chart-snap-strip';
      list.forEach(s => {
        const chip = document.createElement('span');
        chip.className = `mini-tag ${s.isCurrent ? 'info' : ''}`;
        chip.style.padding = '3px 8px';
        const slotTxt = getChartSlotShort(s.slot);
        chip.innerHTML = `<strong>D${s.day} ${chartEsc(slotTxt)}</strong> · ${chartEsc(s.fileName)}${s.isCurrent ? ` <em>${L('ov.chart.trend_cur_tag')}</em>` : ''}`;
        if (!s.isCurrent) {
          const x = document.createElement('span');
          x.textContent = ' ✕';
          x.style.cssText = 'color:#f38ba8; cursor:pointer; font-weight:bold; margin-left:4px;';
          x.onclick = () => {
            chartTrendExtSnapshots = chartTrendExtSnapshots.filter(item => item.key !== s.key);
            rerender();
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
      sumSpan.innerHTML = `${L('ov.chart.trend_drawer_sum', { n: mergedSnaps.length, range: chartEsc(rangeStr) })}${aggBadge}`;

      const toggleBtn = document.createElement('button');
      toggleBtn.className = 'small-btn secondary';
      toggleBtn.textContent = chartTrendDrawerOpen ? L('ov.chart.trend_drawer_close') : L('ov.chart.trend_drawer_open');
      toggleBtn.onclick = () => { chartTrendDrawerOpen = !chartTrendDrawerOpen; rerender(); };

      drawerBar.append(sumSpan, toggleBtn);
      trendCard.appendChild(drawerBar);
      if (chartTrendDrawerOpen) {
        trendCard.appendChild(buildSnapChips(mergedSnaps));
      }
    } else {
      trendCard.appendChild(buildSnapChips(mergedSnaps));
    }

    // 曲線指標、時間粒度與女角切換列
    const trCtrlBar = document.createElement('div');
    trCtrlBar.className = 'graph-filter-bar';

    const trLeftGroup = document.createElement('div');
    trLeftGroup.style.cssText = 'display:flex; align-items:center; gap:8px; flex-wrap:wrap;';

    const trModeSeg = document.createElement('div');
    trModeSeg.className = 'ov-seg-group';
    [
      { id: 'hero_aff',  label: L('ov.chart.trend_m_h_aff') },
      { id: 'hero_dev',  label: L('ov.chart.trend_m_h_dev') },
      { id: 'all_lust',  label: L('ov.chart.trend_m_all_lust') },
      { id: 'all_parts', label: L('ov.chart.trend_m_all_parts') },
      { id: 'men_hos',   label: L('ov.chart.trend_m_men_hos') }
    ].forEach(m => {
      const b = document.createElement('button');
      b.className = `ov-seg-btn ${chartTrendMode === m.id ? 'active' : ''}`;
      b.textContent = m.label;
      b.onclick = () => { chartTrendMode = m.id; rerender(); };
      trModeSeg.appendChild(b);
    });
    trLeftGroup.appendChild(trModeSeg);

    if (mergedSnaps.length >= 2) {
      const granSeg = document.createElement('div');
      granSeg.className = 'ov-seg-group';
      [
        { id: 'all',  label: L('ov.chart.trend_gran_all') },
        { id: 'slot', label: L('ov.chart.trend_gran_slot') },
        { id: 'day',  label: L('ov.chart.trend_gran_day') }
      ].forEach(g => {
        const b = document.createElement('button');
        b.className = `ov-seg-btn ${chartTrendGranularity === g.id ? 'active' : ''}`;
        b.textContent = g.label;
        b.onclick = () => { chartTrendGranularity = g.id; rerender(); };
        granSeg.appendChild(b);
      });
      trLeftGroup.appendChild(granSeg);
    }
    trCtrlBar.appendChild(trLeftGroup);

    if (chartTrendMode === 'hero_aff' || chartTrendMode === 'hero_dev') {
      const hPick = document.createElement('div');
      hPick.className = 'pill-group';
      hKeys.forEach(k => {
        const p = document.createElement('span');
        p.className = `pill ${chartTrendHero === k ? 'selected' : ''}`;
        p.textContent = getHeroineName(k, true);
        p.onclick = () => { chartTrendHero = k; rerender(); };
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
      // 建構折線圖系列
      const series = [];
      if (chartTrendMode === 'hero_aff' || chartTrendMode === 'hero_dev') {
        const prop = chartTrendMode === 'hero_aff' ? 'aff' : 'dev';
        const candIds = ['pc', ...activeMen];
        candIds.forEach(aId => {
          const pts = displaySnaps.map(s => Number(s.heroines?.[chartTrendHero]?.sides?.[aId]?.[prop] ?? 0));
          if (aId === 'pc' || pts.some(v => v !== 0)) {
            series.push({
              id: aId,
              label: getChartActorDisplay(aId),
              color: getChartActorColor(aId, activeManIndexMap),
              pts
            });
          }
        });
      } else if (chartTrendMode === 'all_lust' || chartTrendMode === 'all_parts') {
        const prop = chartTrendMode === 'all_lust' ? 'lust' : 'partsSum';
        hKeys.forEach((hKey, i) => {
          series.push({
            id: hKey,
            label: getHeroineName(hKey, true),
            color: getChartHeroColor(hKey, i),
            pts: displaySnaps.map(s => Number(s.heroines?.[hKey]?.[prop] ?? 0))
          });
        });
      } else if (chartTrendMode === 'men_hos') {
        activeMen.forEach((mKey, i) => {
          series.push({
            id: mKey,
            label: getChartActorDisplay(mKey),
            color: CHART_MAN_PALETTE[i % CHART_MAN_PALETTE.length],
            pts: displaySnaps.map(s => Number(s.men?.[mKey]?.avgHos ?? 0))
          });
        });
      }

      const hidKeyOf = (id) => `${chartTrendMode}|${id}`;
      const visibleSeries = series.filter(sr => !chartTrendHiddenKeys.has(hidKeyOf(sr.id)));
      const anyHidden = visibleSeries.length < series.length;
      const pathNodesById = new Map();

      // 互動式圖例列（單擊切換、雙擊單獨檢視、懸停高亮）
      if (series.length > 0) {
        const sLeg = document.createElement('div');
        sLeg.className = 'chart-legend chart-trend-legend';

        series.forEach(sr => {
          const isHidden = chartTrendHiddenKeys.has(hidKeyOf(sr.id));
          const item = document.createElement('span');
          item.className = `chart-leg-item is-interactive ${isHidden ? 'is-off' : ''}`;
          item.title = L('ov.chart.trend_leg_hint');
          item.innerHTML = `<span class="chart-leg-dot" style="background:${sr.color};"></span>${chartEsc(sr.label)}`;

          item.addEventListener('click', () => {
            const k = hidKeyOf(sr.id);
            if (chartTrendHiddenKeys.has(k)) chartTrendHiddenKeys.delete(k);
            else chartTrendHiddenKeys.add(k);
            rerender();
          });
          item.addEventListener('dblclick', (ev) => {
            ev.preventDefault();
            const alreadySolo = visibleSeries.length === 1 && visibleSeries[0].id === sr.id;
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

      if (visibleSeries.length === 0) {
        const allHid = document.createElement('div');
        allHid.className = 'chart-drop-empty';
        allHid.textContent = L('ov.chart.trend_all_hidden');
        trendCard.appendChild(allHid);
      } else {
        // 繪製純 SVG 折線圖（智慧刻度 ＋ 自動圓點密度 ＋ 垂直準星）
        const allVals = visibleSeries.flatMap(s => s.pts);
        const rawMin = allVals.length ? Math.min(0, ...allVals) : 0;
        const rawMax = allVals.length ? Math.max(100, ...allVals) : 100;
        const minY = rawMin < 0 ? Math.floor(rawMin / 20) * 20 : 0;
        const maxY = Math.ceil(rawMax / 20) * 20;

        const nPts = displaySnaps.length;
        const showStaticDots = nPts <= 24;
        const tW = 1000;
        const tH = 300;
        const pL = 48;
        const pR = 26;
        const pT = 20;
        const pB = 38;
        const plotW = tW - pL - pR;
        const plotH = tH - pT - pB;

        const idxToX = (i) => pL + (i / Math.max(1, nPts - 1)) * plotW;
        const valToY = (v) => pT + ((maxY - v) / Math.max(1, maxY - minY)) * plotH;

        const tWrap = document.createElement('div');
        tWrap.className = 'chart-svg-wrap';
        const tSvg = chartSvgEl('svg', { viewBox: `0 0 ${tW} ${tH}`, class: 'chart-svg' });

        // 水平格線與 Y 軸刻度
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

        // 垂直格線（高密度時只畫跨日分隔虛線，保持視覺清爽）
        const uniqueDays = new Set(displaySnaps.map(s => s.day)).size;
        displaySnaps.forEach((s, i) => {
          const isDayBoundary = i > 0 && s.day !== displaySnaps[i - 1].day;
          if (!isDayBoundary && nPts > 24) return;
          const x = idxToX(i);
          tSvg.appendChild(chartSvgEl('line', {
            x1: x, y1: pT, x2: x, y2: tH - pB,
            stroke: isDayBoundary ? '#313244' : '#1b1c2a',
            'stroke-width': 1,
            'stroke-dasharray': isDayBoundary ? '3 3' : null
          }));
        });

        // 智慧 X 軸刻度抽稀（防重疊）
        const useDayOnlyLbl = uniqueDays >= 3 && (nPts > 8 || chartTrendGranularity === 'day');
        const minLabelGapPx = useDayOnlyLbl ? 48 : 96;
        const labelIndices = [];

        if (nPts <= 8 && !useDayOnlyLbl) {
          for (let i = 0; i < nPts; i++) labelIndices.push(i);
        } else if (useDayOnlyLbl) {
          let lastX = -999;
          for (let i = 0; i < nPts; i++) {
            const isDayStart = i === 0 || displaySnaps[i].day !== displaySnaps[i - 1].day;
            if (!isDayStart) continue;
            const x = idxToX(i);
            if (x - lastX >= minLabelGapPx) {
              labelIndices.push(i);
              lastX = x;
            }
          }
          const lastIdx = nPts - 1;
          if (labelIndices[labelIndices.length - 1] !== lastIdx && idxToX(lastIdx) - lastX >= minLabelGapPx) {
            labelIndices.push(lastIdx);
          }
        } else {
          const maxLabels = Math.max(2, Math.floor(plotW / minLabelGapPx) + 1);
          const step = Math.max(1, Math.ceil((nPts - 1) / (maxLabels - 1)));
          for (let i = 0; i < nPts; i += step) labelIndices.push(i);
          const lastIdx = nPts - 1;
          if (labelIndices[labelIndices.length - 1] !== lastIdx && idxToX(lastIdx) - idxToX(labelIndices[labelIndices.length - 1]) >= minLabelGapPx * 0.75) {
            labelIndices.push(lastIdx);
          }
        }

        labelIndices.forEach(i => {
          const s = displaySnaps[i];
          const x = idxToX(i);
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

        // 繪製每條折線（≤24 點附精巧常駐圓點，>24 點改為純線條）
        visibleSeries.forEach(sr => {
          const dStr = sr.pts.map((v, i) => `${i === 0 ? 'M' : 'L'} ${idxToX(i).toFixed(1)} ${valToY(v).toFixed(1)}`).join(' ');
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
                cx: idxToX(i), cy: valToY(v), r: 3.8,
                fill: '#181825', stroke: sr.color, 'stroke-width': 2.1,
                'pointer-events': 'none'
              }));
            });
          }
        });

        // 垂直準星（Crosshair）與吸附亮點層
        const crossLayer = chartSvgEl('g', { style: 'display:none; pointer-events:none;' });
        const crossLine = chartSvgEl('line', {
          x1: pL, y1: pT, x2: pL, y2: tH - pB,
          stroke: '#89dceb', 'stroke-width': 1.2, 'stroke-dasharray': '4 3', 'stroke-opacity': 0.85
        });
        crossLayer.appendChild(crossLine);

        const activeDots = visibleSeries.map(sr => {
          const c = chartSvgEl('circle', {
            cx: pL, cy: pT, r: 5.2,
            fill: '#181825', stroke: sr.color, 'stroke-width': 2.6
          });
          crossLayer.appendChild(c);
          return { sr, el: c };
        });
        tSvg.appendChild(crossLayer);

        // 全繪圖區透明感應層（水平滑動即時吸附最近存檔點）
        const hitRect = chartSvgEl('rect', {
          x: pL, y: pT, width: plotW, height: plotH,
          fill: 'transparent', style: 'cursor:crosshair;'
        });
        hitRect.addEventListener('mousemove', (ev) => {
          const rect = tSvg.getBoundingClientRect();
          const svgX = ((ev.clientX - rect.left) / Math.max(1, rect.width)) * tW;
          const ratio = Math.max(0, Math.min(1, (svgX - pL) / Math.max(1, plotW)));
          const idx = Math.round(ratio * (nPts - 1));
          const cx = idxToX(idx);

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
              const delta = prevV !== null ? (v - prevV) : null;
              const dHtml = delta !== null && delta !== 0
                ? `<span style="color:${delta > 0 ? '#a6e3a1' : '#f38ba8'}; font-size:0.9em; margin-left:4px;">(${delta > 0 ? '+' : ''}${delta})</span>`
                : '';
              return { v, html: `<div class="chart-tt-row"><span class="chart-leg-dot" style="background:${sr.color};"></span><span class="chart-tt-name">${chartEsc(sr.label)}</span><span class="chart-tt-val"><strong>${v}</strong>${dHtml}</span></div>` };
            })
            .sort((a, b) => b.v - a.v)
            .map(x => x.html)
            .join('');

          const tickSub = s.tick > 0 ? ` · tick ${s.tick}` : '';
          showTip(
            ev,
            `D${s.day} ${getChartSlotShort(s.slot)}${s.isCurrent ? ` ${L('ov.chart.trend_cur_tag')}` : ''}`,
            `${s.fileName}${tickSub}`,
            `<div class="chart-tt-list">${rowsHtml}</div>`
          );
        });
        hitRect.addEventListener('mouseleave', () => {
          crossLayer.style.display = 'none';
          hideTip();
        });
        tSvg.appendChild(hitRect);

        tWrap.appendChild(tSvg);
        trendCard.appendChild(tWrap);
      }
    }

    host.appendChild(trendCard);
  };

  rerender();
}