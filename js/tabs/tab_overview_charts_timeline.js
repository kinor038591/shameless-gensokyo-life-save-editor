// === 主分頁「📊 總覽與戰況」（tab_overview_charts_timeline.js）：視角 3 📈 泳道與趨勢（泳道圖 2.0・多存檔跨日折線圖・跨檔顯著變動與因果歸因報告） ===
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

// 多存檔跨日折線圖與因果歸因（純唯讀獨立快照，不影響目前編輯中的 saveData）
let chartTrendExtSnapshots = [];
let chartTrendMode = 'hero_aff';      // 'hero_aff' | 'hero_dev' | 'all_lust' | 'all_parts' | 'men_hos'
let chartTrendHero = 'reimu';
let chartTrendGranularity = 'all';    // 'all' | 'slot' | 'day'
let chartTrendDrawerOpen = false;
let chartTrendHiddenKeys = new Set(); // `${mode}|${seriesId}`
let _chartCausalCache = { sig: '', intervals: null };

let chartCausalFilter = 'all';        // 'all' | 'major' | 'drugs'
let chartCausalHeroFilter = 'all';    // 'all' | heroineKey
let chartCausalReverse = false;       // false: 舊到新 | true: 新到舊

// B6B-BUG-03：換檔與全部復原時自動清空外部快照、隱藏集合與快取，防止跨周目混算
if (typeof registerSessionResetHook === 'function') {
  registerSessionResetHook(() => {
    chartTrendExtSnapshots = [];
    chartTrendHiddenKeys.clear();
    chartTrendDrawerOpen = false;
    _chartCausalCache = { sig: '', intervals: null };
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

function addExternalTrendFiles(fileList, onDone) {
  const files = Array.from(fileList || []);
  if (files.length === 0) return;
  let pending = files.length;
  const errors = [];

  const finishOne = () => {
    pending--;
    if (pending === 0) {
      if (errors.length > 0) {
        alert(L('ov.chart.trend_parse_err', { files: errors.join(', ') }));
      }
      onDone();
    }
  };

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
        finishOne();
      }
    };
    // B6B-BUG-02：補綁 onerror，避免單檔／資料夾讀取失敗導致 pending 永不歸零卡死整批
    reader.onerror = () => {
      errors.push(file.name);
      finishOne();
    };
    reader.readAsText(file);
  });
}

function collectSwimlaneEvents(hKeys) {
  return AnalyticsEngine.collectSwimlaneEvents(saveData, hKeys, chartSwimFilters, {
    getActorDisplay: getChartActorDisplay,
    getHeroName: (k) => getHeroineName(k, true),
    getTalentLabel: getChartTalentLabel,
    formatHow: (how) => (typeof formatLoverHow === 'function' ? formatLoverHow(how) : how)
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

function renderChartsTimelineView(host, ctx) {
  const { data, showTip, moveTip, hideTip, rerender } = ctx;
  const { hKeys, activeMen, activeManIndexMap } = data;
  if (!hKeys.includes(chartTrendHero) && hKeys.length > 0) chartTrendHero = hKeys[0];

  // ------------------------------------------
  // 1. 📅 單檔逐日競爭里程碑泳道圖 2.0 (Pure SVG)
  // ------------------------------------------
  const swimCard = document.createElement('div');
  swimCard.className = 'card';
  swimCard.style.marginBottom = '14px';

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
    const p = document.createElement('span');
    p.className = `pill ${chartSwimFilters[f.id] ? 'selected' : ''}`;
    p.textContent = f.label;
    p.onclick = () => { chartSwimFilters[f.id] = !chartSwimFilters[f.id]; rerender(); };
    swPills.appendChild(p);
  });
  swRight.appendChild(swPills);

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

  const { events: swEvents, maxDay } = collectSwimlaneEvents(hKeys);
  const activeHeroSet = new Set(swEvents.map(ev => ev.hKey));
  const displayHKeys = chartSwimOnlyActive
    ? hKeys.filter(k => activeHeroSet.has(k))
    : hKeys;
  const renderHKeys = displayHKeys.length > 0 ? displayHKeys : hKeys;

  const swWrap = document.createElement('div');
  swWrap.className = 'chart-svg-wrap';

  const swW = 1000;
  const isCompactLanes = renderHKeys.length > 8;
  const laneH = isCompactLanes ? 32 : 44;
  const padTop = 34;
  const padBot = 20;
  const padLeft = 106;
  const padRight = 40;
  const swH = padTop + renderHKeys.length * laneH + padBot;

  const swSvg = chartSvgEl('svg', { viewBox: `0 0 ${swW} ${swH}`, class: 'chart-svg' });

  const dayToX = (d) => padLeft + ((Math.max(1, d) - 1) / Math.max(1, maxDay - 1)) * (swW - padLeft - padRight);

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

  const laneYMap = new Map();
  renderHKeys.forEach((hKey, i) => {
    const origIdx = Math.max(0, hKeys.indexOf(hKey));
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
      'text-anchor': 'end', fill: getChartHeroColor(hKey, origIdx),
      'font-size': isCompactLanes ? 11.5 : 12.5, 'font-weight': 'bold',
      style: 'cursor:pointer;'
    });
    lbl.textContent = getHeroineName(hKey, true);
    lbl.addEventListener('click', () => jumpToCharacter(`hero:${hKey}`));
    swSvg.appendChild(lbl);
  });

  const swBuckets = new Map();
  swEvents.forEach(ev => {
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
      const cx = Math.max(padLeft - 24 + capW / 2, Math.min(swW - 8 - capW / 2, baseX));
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
  // 2. 📈 多存檔跨日演變折線圖（支援多選檔與直接拖曳）
  // ------------------------------------------
  const trendCard = document.createElement('div');
  trendCard.className = 'card';
  trendCard.style.marginBottom = '14px';

  trendCard.addEventListener('dragover', (e) => {
    e.preventDefault();
    e.stopPropagation();
    trendCard.classList.add('chart-drop-active');
  });
  // B6B-BUG-08：滑鼠移過內部子元素時不誤觸移除拖曳高亮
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
    clrBtn.type = 'button';
    clrBtn.className = 'small-btn secondary';
    clrBtn.textContent = L('ov.chart.trend_btn_clear');
    clrBtn.onclick = () => {
      chartTrendExtSnapshots = [];
      chartTrendDrawerOpen = false;
      _chartCausalCache = { sig: '', intervals: null };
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

  // B6B-BUG-03：合併快照時先濾除與 curSnap.key 同鍵之靜態外部檔，始終以即時編輯中之 curSnap 優先
  const curSnap = extractTrendSnapshot(saveData, originalFileName || 'current.json', true);
  const mergedSnaps = curSnap
    ? chartTrendExtSnapshots.filter(s => s.key !== curSnap.key)
    : [...chartTrendExtSnapshots];
  if (curSnap) mergedSnaps.push(curSnap);
  mergedSnaps.sort(compareTrendSnaps);

  const displaySnaps = aggregateTrendSnaps(mergedSnaps, chartTrendGranularity);

  const buildSnapChips = (list) => {
    const strip = document.createElement('div');
    strip.className = list.length > 8 ? 'chart-snap-strip is-drawer' : 'chart-snap-strip';
    list.forEach(s => {
      const chip = document.createElement('span');
      chip.className = `mini-tag ${s.isCurrent ? 'info' : ''}`;
      chip.style.padding = '3px 8px';
      const slotTxt = getChartSlotShort(s.slot);
      chip.innerHTML = `<strong>D${s.day} ${escapeHtml(slotTxt)}</strong> · ${escapeHtml(s.fileName)}${s.isCurrent ? ` <em>${L('ov.chart.trend_cur_tag')}</em>` : ''}`;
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
    sumSpan.innerHTML = `${L('ov.chart.trend_drawer_sum', { n: mergedSnaps.length, range: escapeHtml(rangeStr) })}${aggBadge}`;

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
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
    b.type = 'button';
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
      b.type = 'button';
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
    // B6B-BUG-07：跨快照彙整所有出現過的男角（在場優先、已離場／僅存於歷史快照者標 🚪 排後），避免已離場房客歷史線蒸發
    const snapManNameMap = new Map();
    const activeManSet = new Set(activeMen);
    const historicalManSet = new Set();
    displaySnaps.forEach(s => {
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
    if (chartTrendMode === 'hero_aff' || chartTrendMode === 'hero_dev') {
      const prop = chartTrendMode === 'hero_aff' ? 'aff' : 'dev';
      const candIds = ['pc', ...allTrendMen];
      candIds.forEach((aId, idx) => {
        const pts = displaySnaps.map(s => Number(s.heroines?.[chartTrendHero]?.sides?.[aId]?.[prop] ?? 0));
        if (aId === 'pc' || pts.some(v => v !== 0)) {
          series.push({
            id: aId,
            label: trendActorLabel(aId),
            color: trendActorColor(aId, idx),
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
      allTrendMen.forEach((mKey, i) => {
        const pts = displaySnaps.map(s => Number(s.men?.[mKey]?.avgHos ?? 0));
        if (activeManSet.has(mKey) || pts.some(v => v !== 0)) {
          series.push({
            id: mKey,
            label: trendActorLabel(mKey),
            color: trendActorColor(mKey, i),
            pts
          });
        }
      });
    }

    const hidKeyOf = (id) => `${chartTrendMode}|${id}`;
    const visibleSeries = series.filter(sr => !chartTrendHiddenKeys.has(hidKeyOf(sr.id)));
    const anyHidden = visibleSeries.length < series.length;
    const pathNodesById = new Map();

    if (series.length > 0) {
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

        // 決策 1（B6B-BUG-01）：取消雙擊，改為單擊切換顯示 ＋ 旁附精簡 Solo 小鈕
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

    if (visibleSeries.length === 0) {
      const allHid = document.createElement('div');
      allHid.className = 'chart-drop-empty';
      allHid.textContent = L('ov.chart.trend_all_hidden');
      trendCard.appendChild(allHid);
    } else {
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

      const hitRect = chartSvgEl('rect', {
        x: pL, y: pT, width: plotW, height: plotH,
        fill: 'transparent', style: 'cursor:crosshair;'
      });
      // B6B-ENH-01：快取 lastHoverIdx，游標停於同格時僅更新座標不重組 Tooltip HTML
      let lastHoverIdx = -1;
      hitRect.addEventListener('mousemove', (ev) => {
        const rect = tSvg.getBoundingClientRect();
        const svgX = ((ev.clientX - rect.left) / Math.max(1, rect.width)) * tW;
        const ratio = Math.max(0, Math.min(1, (svgX - pL) / Math.max(1, plotW)));
        const idx = Math.round(ratio * (nPts - 1));
        if (idx === lastHoverIdx) {
          moveTip(ev);
          return;
        }
        lastHoverIdx = idx;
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
            return { v, html: `<div class="chart-tt-row"><span class="chart-leg-dot" style="background:${sr.color};"></span><span class="chart-tt-name">${escapeHtml(sr.label)}</span><span class="chart-tt-val"><strong>${v}</strong>${dHtml}</span></div>` };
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
        lastHoverIdx = -1;
        crossLayer.style.display = 'none';
        hideTip();
      });
      tSvg.appendChild(hitRect);

      tWrap.appendChild(tSvg);
      trendCard.appendChild(tWrap);
    }
  }
  host.appendChild(trendCard);

  // ------------------------------------------
  // 3. ⚡ 跨檔顯著變動與可能成因報告（多存檔 >= 2 時自動展開）
  // ------------------------------------------
  if (displaySnaps.length >= 2) {
    // B6B-ENH-01：依 displaySnaps 簽章快取 analyzeTrendCausality() 結果，切篩選／反序免重複重算
    const snapSig = displaySnaps.map(s => (s.isCurrent ? `CUR:${JSON.stringify(s)}` : s.key)).join('||');
    let rawIntervals = _chartCausalCache.sig === snapSig ? _chartCausalCache.intervals : null;
    if (!rawIntervals) {
      rawIntervals = AnalyticsEngine.analyzeTrendCausality(displaySnaps);
      _chartCausalCache = { sig: snapSig, intervals: rawIntervals };
    }

    const matchCausalMode = (f) => {
      if (chartCausalFilter === 'major') return f.severity === 'major';
      if (chartCausalFilter === 'drugs') return f.hasDrug;
      return true;
    };
    const modeFilteredFindings = rawIntervals.flatMap(iv => iv.findings.filter(matchCausalMode));
    const involvedHeroKeys = hKeys.filter(k => modeFilteredFindings.some(f => f.hKey === k));
    if (chartCausalHeroFilter !== 'all' && !involvedHeroKeys.includes(chartCausalHeroFilter)) {
      chartCausalHeroFilter = 'all';
    }

    const causalCard = document.createElement('div');
    causalCard.className = 'card';

    const cHead = document.createElement('h3');
    cHead.innerHTML = `<span>${L('ov.chart.causal_title')}</span>`;

    const cRight = document.createElement('div');
    cRight.className = 'ov-toolbar-right';

    const cSeg = document.createElement('div');
    cSeg.className = 'ov-seg-group';
    [
      { id: 'all',   label: L('ov.chart.causal_f_all') },
      { id: 'major', label: L('ov.chart.causal_f_major') },
      { id: 'drugs', label: L('ov.chart.causal_f_drugs') }
    ].forEach(f => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `ov-seg-btn ${chartCausalFilter === f.id ? 'active' : ''}`;
      b.textContent = f.label;
      b.onclick = () => { chartCausalFilter = f.id; rerender(); };
      cSeg.appendChild(b);
    });
    cRight.appendChild(cSeg);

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

    if (involvedHeroKeys.length > 1) {
      const hBar = document.createElement('div');
      hBar.className = 'pill-group';
      hBar.style.marginBottom = '10px';
      const allP = document.createElement('span');
      allP.className = `pill ${chartCausalHeroFilter === 'all' ? 'selected' : ''}`;
      // B6B-BUG-08：「全部 ({n})」反映目前 chartCausalFilter 後之總筆數
      allP.textContent = L('ov.chart.eff_filter_all', { n: modeFilteredFindings.length });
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

    const matchFinding = (f) => {
      if (chartCausalHeroFilter !== 'all' && f.hKey !== chartCausalHeroFilter) return false;
      return matchCausalMode(f);
    };

    const orderedIntervals = chartCausalReverse ? [...rawIntervals].reverse() : rawIntervals;
    const shownIntervals = orderedIntervals
      .map(iv => ({ ...iv, shownFindings: iv.findings.filter(matchFinding) }))
      .filter(iv => iv.shownFindings.length > 0 || (chartCausalFilter === 'drugs' && chartCausalHeroFilter === 'all' && iv.drugCount > 0));

    // B6B-BUG-05：僅當角色存在於當前存檔且未離場時才可點擊跳轉
    const actorLinkHtml = (aId) => {
      if (!aId) return '';
      const disp = getChartActorDisplay(aId);
      const jumpKey = aId === 'pc' ? 'pc' : `man:${aId}`;
      return isChartActorJumpable(aId)
        ? `<span class="char-link" onclick="jumpToCharacter('${escapeHtml(jumpKey)}')">${escapeHtml(disp)}</span>`
        : `<span style="color:#7f849c;">${escapeHtml(disp)}</span>`;
    };
    const heroLinkHtml = (hKey) => (
      saveData?.heroines?.[hKey]
        ? `<span class="char-link ${getHeroColorClass(hKey)}" onclick="jumpToCharacter('hero:${escapeHtml(hKey)}')">${escapeHtml(getHeroineName(hKey, true))}</span>`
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
        const box = document.createElement('div');
        box.className = 'chart-causal-interval';

        const fromLbl = `D${iv.fromSnap.day} ${getChartSlotShort(iv.fromSnap.slot)}`;
        const toLbl = `D${iv.toSnap.day} ${getChartSlotShort(iv.toSnap.slot)}`;

        let drugBadgeHtml = '';
        if (iv.drugCount > 0) {
          const tipLines = (iv.drugSummary || []).map(ds => {
            const dName = getChartDrugLabel(ds.drug, ds.via);
            const viaSub = formatChartDrugViaLabel(ds.via);
            const tNames = ds.targets.map(id => saveData.heroines?.[id] ? getHeroineName(id, true) : getChartActorDisplay(id)).join('、');
            return `<div>💊 <strong>${escapeHtml(dName)}${escapeHtml(viaSub)} ×${ds.count}</strong>${tNames ? ` → ${escapeHtml(tNames)}` : ''}</div>`;
          }).join('');
          drugBadgeHtml = `<span class="mini-tag warn" data-ctip-title="${escapeHtml(`${fromLbl} ➔ ${toLbl}`)}" data-ctip-badge="${escapeHtml(L('ov.chart.causal_drug_badge', { n: iv.drugCount }))}" data-ctip-body="${escapeHtml(tipLines)}">${L('ov.chart.causal_drug_badge', { n: iv.drugCount })}</span>`;
        }

        const iHead = document.createElement('div');
        iHead.className = 'chart-causal-head';
        iHead.innerHTML = `
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <strong>${escapeHtml(fromLbl)} ➔ ${escapeHtml(toLbl)}</strong>
            <span class="ov-val-muted" style="font-size:0.9em;">${escapeHtml(iv.fromSnap.fileName)} → ${escapeHtml(iv.toSnap.fileName)}</span>
          </div>
          <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
            ${drugBadgeHtml}
            <span class="mini-tag info">${L('ov.chart.causal_ev_count', { n: iv.shownFindings.length })}</span>
          </div>
        `;
        box.appendChild(iHead);

        if (iv.shownFindings.length > 0) {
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
            } else if (f.kind === 'rel_shift') {
              const rFrom = REL_LABELS[f.relFrom] || f.relFrom;
              const rTo = REL_LABELS[f.relTo] || f.relTo;
              const extraNums = [];
              if (f.affDelta) extraNums.push(`${L('scenario.lbl.aff')} ${fmtDeltaHtml(f.affDelta)}`);
              if (f.devDelta) extraNums.push(`${L('rel.dev')} ${fmtDeltaHtml(f.devDelta)}`);
              const exStr = extraNums.length > 0 ? ` <span class="ov-val-muted">(${extraNums.join(' · ')})</span>` : '';
              mainHtml = `💞 ${heroLinkHtml(f.hKey)} × ${actorLinkHtml(f.actorId)}：<span class="rel-badge chart-rel-badge rel-${f.relFrom}">${escapeHtml(rFrom)}</span> ➔ <span class="rel-badge chart-rel-badge rel-${f.relTo}">${escapeHtml(rTo)}</span>${exStr}`;
            } else if (f.kind === 'aff_jump') {
              const devSub = f.devDelta >= 10 ? ` · ${L('rel.dev')} ${fmtDeltaHtml(f.devDelta)}` : '';
              mainHtml = `📈 ${heroLinkHtml(f.hKey)} × ${actorLinkHtml(f.actorId)}：${L('scenario.lbl.aff')} ${f.affFrom} ➔ <strong>${f.affTo}</strong> (${fmtDeltaHtml(f.affDelta)})${devSub}`;
            } else if (f.kind === 'dev_jump') {
              mainHtml = `💓 ${heroLinkHtml(f.hKey)} × ${actorLinkHtml(f.actorId)}：${L('rel.dev')} ${f.devFrom} ➔ <strong>${f.devTo}</strong> (${fmtDeltaHtml(f.devDelta)})`;
            } else if (f.kind === 'sex_burst') {
              mainHtml = `🔥 ${heroLinkHtml(f.hKey)} × ${actorLinkHtml(f.actorId)}：${L('ov.chart.causal_ev_sex_burst', { n: f.sexDelta })}`;
            } else if (f.kind === 'lust') {
              mainHtml = `🌡️ ${heroLinkHtml(f.hKey)}：${L('stat.lust')} ${f.from} ➔ <strong>${f.to}</strong> (${fmtDeltaHtml(f.delta)})`;
            } else if (f.kind === 'hos_jump') {
              mainHtml = `⚔️ ${actorLinkHtml(f.actorId)}：${L('ov.chart.causal_ev_hos')} ${f.from} ➔ <strong>${f.to}</strong> (${fmtDeltaHtml(f.delta)})`;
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
}
