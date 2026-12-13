// === Tab 0-5 視角 2：🤰 血統、風險與暗面（懷孕預測與子嗣・危險日避孕與致孕風險・部位開發矩陣・暗面追兇歸因） ===
// 依賴：AnalyticsEngine (js/logic/analytics_engine.js) 與 tab_0_charts.js 提供的共用輔助函式。

let chartDangerScope = '7d';        // '7d' (近 7 日 / 受孕窗口) | 'all' (全生涯累計)
let chartDangerView = 'actors';     // 'actors' (男方避孕習慣) | 'pairs_logged' (既有危險日紀錄) | 'pairs_potential' (全場潛在高危預警)
let chartDangerWhitelistOnly = true;// true (僅含體驗版已開放親密之白名單女角) | false (檢視全體女角)
let chartPartsWhitelistOnly = true; // true (部位開發矩陣僅含體驗版可親密白名單或已有實績女角)
let chartPartsSortKey = 'default';  // 'default' | 'mouth' | 'breast' | 'pussy' | 'total' | 'sens'
let chartPartsSortDir = 'desc';     // 'desc' | 'asc'

function bindChartBodyTips(rootEl, showTip, moveTip, hideTip) {
  rootEl.querySelectorAll('[data-ctip-body]').forEach(el => {
    if (!el.classList.contains('char-link')) el.style.cursor = 'help';
    el.addEventListener('mouseenter', (ev) => {
      const title = el.getAttribute('data-ctip-title') || '';
      const badge = el.getAttribute('data-ctip-badge') || '';
      const body = el.getAttribute('data-ctip-body') || '';
      showTip(ev, title, badge, body);
    });
    el.addEventListener('mousemove', moveTip);
    el.addEventListener('mouseleave', hideTip);
  });
}

function formatChartDangerLogSummary(logs) {
  if (!Array.isArray(logs) || logs.length === 0) return '';
  const byActorDay = new Map();
  logs.forEach(dl => {
    const k = `${dl.actor}|${dl.day}|${dl.aware ? 1 : 0}`;
    if (!byActorDay.has(k)) {
      byActorDay.set(k, { actor: dl.actor, day: dl.day, aware: Boolean(dl.aware), count: 0 });
    }
    byActorDay.get(k).count++;
  });
  return [...byActorDay.values()]
    .sort((a, b) => b.day - a.day || b.count - a.count)
    .map(item => {
      const aName = getChartActorDisplay(item.actor);
      const cntTxt = item.count > 1 ? `×${item.count}` : '';
      const unawTxt = item.aware ? '' : `(${L('ov.chart.preg_log_unaware')})`;
      return `${aName} D${item.day}${cntTxt}${unawTxt}`;
    })
    .join(' ／ ');
}

function renderChartsBodyView(host, ctx) {
  const { data, showTip, moveTip, hideTip, rerender } = ctx;
  const { hKeys } = data;
  const blood = data.bloodline || AnalyticsEngine.analyzePregnancyAndBloodline(saveData);
  const danger = AnalyticsEngine.analyzeDangerBehavior(saveData, { scope: chartDangerScope, whitelistOnly: chartDangerWhitelistOnly });
  const partsData = AnalyticsEngine.analyzeBodyParts(saveData);
  const darkData = AnalyticsEngine.analyzeDarkSides(saveData);

  // ------------------------------------------
  // 1. 🤰 懷孕預測與子嗣血統戰報
  // ------------------------------------------
  const pregCard = document.createElement('div');
  pregCard.className = 'card';
  pregCard.style.marginBottom = '14px';

  const pHead = document.createElement('h3');
  pHead.innerHTML = `<span>${L('ov.chart.preg_title')}</span>`;
  const pSummaryTags = document.createElement('div');
  pSummaryTags.style.cssText = 'display:flex; gap:6px; flex-wrap:wrap; align-items:center;';
  pSummaryTags.innerHTML = `
    <span class="mini-tag ${blood.pregCount > 0 ? 'info' : ''}">${L('ov.chart.preg_active_count', { n: blood.pregCount })}</span>
    ${blood.mismatchAlertCount > 0 ? `<span class="mini-tag warn">${L('ov.chart.preg_alert_count', { n: blood.mismatchAlertCount })}</span>` : ''}
    <span class="mini-tag">${L('ov.chart.kpi_children_sub', { n: blood.totalChildren })}</span>
  `;
  pHead.appendChild(pSummaryTags);
  pregCard.appendChild(pHead);

  if (blood.pregnantHeroines.length === 0) {
    const emptyNote = document.createElement('div');
    emptyNote.className = 'chart-preg-empty-bar';
    emptyNote.textContent = L('ov.chart.preg_none_active');
    pregCard.appendChild(emptyNote);
  } else {
    const pGrid = document.createElement('div');
    pGrid.className = 'chart-preg-focus-grid';

    blood.pregnantHeroines.forEach(info => {
      const h = saveData.heroines[info.hKey];
      const hName = getHeroineName(info.hKey, true);
      const fert = h.self?.fertility || 'normal';
      const fertLbl = L(`hero.field.fertility.${fert}`);
      const hasMilk = Array.isArray(h.talents) && h.talents.some(t => t?.id === 'milk');
      const pct = Math.min(100, Math.round((info.days / 14) * 100));

      const isAlert = info.predictionStatus === 'known_mismatch' ||
        info.predictionStatus === 'likely_mismatch' ||
        info.predictionStatus === 'likely_unknown';

      const box = document.createElement('div');
      box.className = `chart-preg-box is-preg ${isAlert ? 'is-alert' : ''}`;

      const statusMeta = {
        known_match:      { cls: 'is-ok',   lbl: L('ov.chart.preg_st_known_ok'),   tip: L('ov.chart.preg_st_known_ok_tip') },
        known_mismatch:   { cls: 'is-warn', lbl: L('ov.chart.preg_mismatch'),      tip: L('ov.chart.preg_st_known_mis_tip') },
        likely_match:     { cls: 'is-info', lbl: L('ov.chart.preg_st_likely_ok'),  tip: L('ov.chart.preg_st_likely_ok_tip') },
        likely_mismatch:  { cls: 'is-warn', lbl: L('ov.chart.preg_st_likely_mis'), tip: L('ov.chart.preg_st_likely_mis_tip') },
        likely_ambiguous: { cls: 'is-info', lbl: L('ov.chart.preg_st_likely_amb'), tip: L('ov.chart.preg_st_likely_amb_tip') },
        likely_unknown:   { cls: 'is-warn', lbl: L('ov.chart.preg_st_likely_unk'), tip: L('ov.chart.preg_st_likely_unk_tip') }
      }[info.predictionStatus] || { cls: 'is-muted', lbl: L('ov.chart.preg_unaware'), tip: '' };

      const evLines = [];
      if (statusMeta.tip) evLines.push(`<div>${chartEsc(statusMeta.tip)}</div>`);
      if (info.primaryWindowLogs.length > 0) {
        evLines.push(`<div style="margin-top:4px; color:#a6e3a1;">${chartEsc(L('ov.chart.preg_ev_primary'))}：${chartEsc(formatChartDangerLogSummary(info.primaryWindowLogs))}</div>`);
      }
      if (info.secondaryWindowLogs.length > 0) {
        evLines.push(`<div style="margin-top:3px; color:#89dceb;">${chartEsc(L('ov.chart.preg_ev_secondary'))}：${chartEsc(formatChartDangerLogSummary(info.secondaryWindowLogs))}</div>`);
      }
      if (info.unawareWindowLogs.length > 0) {
        evLines.push(`<div style="margin-top:3px; color:#f38ba8;">${chartEsc(L('ov.chart.preg_ev_unaware'))}：${chartEsc(formatChartDangerLogSummary(info.unawareWindowLogs))}</div>`);
      }

      const head = document.createElement('div');
      head.className = 'chart-preg-head';
      head.innerHTML = `
        <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
          <span class="char-link ${getHeroColorClass(info.hKey)}" onclick="jumpToCharacter('hero:${info.hKey}')">${chartEsc(hName)}</span>
          <span class="mini-tag">${chartEsc(fertLbl)}</span>
          ${hasMilk ? `<span class="mini-tag">${chartEsc(L('hero.talent.acq.milk'))}</span>` : ''}
          ${info.ovulAssisted ? `<span class="chart-drug-tag" data-ctip-title="${chartEsc(L('ov.chart.preg_ovul_tag'))}" data-ctip-body="${chartEsc(L('ov.chart.preg_ovul_tip'))}">${chartEsc(L('ov.chart.preg_ovul_tag'))}</span>` : ''}
          ${info.hasAphro ? `<span class="chart-drug-tag is-aphro">${chartEsc(L('ov.chart.rf_aphro'))}</span>` : ''}
        </div>
        <span class="chart-preg-status ${statusMeta.cls}" data-ctip-title="${chartEsc(`${hName}｜${statusMeta.lbl}`)}" data-ctip-badge="Day ${info.conceivedDay || '?'}" data-ctip-body="${chartEsc(evLines.join(''))}">${chartEsc(statusMeta.lbl)}</span>
      `;
      box.appendChild(head);

      const progRow = document.createElement('div');
      progRow.className = 'chart-preg-prog-row';
      const cDayTxt = info.conceivedDay > 0 ? L('ov.chart.preg_cday_fmt', { d: info.conceivedDay }) : '';
      progRow.innerHTML = `
        <strong>${L('ov.chart.preg_days_prog', { d: info.days })}</strong>
        <span class="ov-val-muted">${cDayTxt}${cDayTxt ? ' · ' : ''}${pct}%</span>
      `;
      box.appendChild(progRow);

      const bar = document.createElement('div');
      bar.className = 'chart-best-bar-wrap';
      bar.style.marginBottom = '7px';
      bar.innerHTML = `<div class="chart-best-bar-fill" style="width:${pct}%; background:${isAlert ? '#f38ba8' : '#cba6f7'};"></div>`;
      box.appendChild(bar);

      const byDisp = info.by ? getChartActorDisplay(info.by) : L('common.unknown');
      const fathers = document.createElement('div');
      fathers.className = 'chart-preg-meta';

      let secondLine = '';
      if (info.known) {
        const belDisp = info.believes ? getChartActorDisplay(info.believes) : L('common.unknown');
        const belCol = info.predictionStatus === 'known_mismatch' ? '#f38ba8' : '#a6e3a1';
        secondLine = `<div>${L('tab1.hero.preg_believes')}：<strong style="color:${belCol};">${chartEsc(belDisp)}</strong></div>`;
      } else {
        const primNames = info.predictedPrimary.map(a => getChartActorDisplay(a));
        const secNames = info.predictedSecondary.map(a => getChartActorDisplay(a));
        const predMain = primNames.length > 0
          ? primNames.join(' / ')
          : (secNames.length > 0 ? secNames.join(' / ') : L('ov.chart.preg_pred_none'));
        const predCol = (info.predictionStatus === 'likely_mismatch' || info.predictionStatus === 'likely_unknown')
          ? '#f38ba8'
          : (info.predictionStatus === 'likely_match' ? '#a6e3a1' : '#f9e2af');
        secondLine = `<div>${L('ov.chart.preg_pred_lbl')}：<strong style="color:${predCol};">${chartEsc(predMain)}</strong></div>`;
        if (primNames.length > 0 && secNames.length > 0) {
          secondLine += `<div class="chart-eff-sub">${L('ov.chart.preg_pred_sec_lbl')}：${chartEsc(secNames.join(' / '))}</div>`;
        }
      }

      const rawPreg = h.self?.pregnancy || {};
      const candList = Array.isArray(rawPreg.candidates) ? rawPreg.candidates.filter(Boolean) : [];
      const candLine = (info.known && candList.length > 0 && (!info.believes || info.believes === 'unknown'))
        ? `<div class="chart-eff-sub">${L('ov.chart.preg_candidates_lbl')}：${chartEsc(candList.map(a => getChartActorDisplay(a)).join(' / '))}</div>`
        : '';
      const unawLine = info.unawareWindowLogs.length > 0
        ? `<div class="chart-eff-sub" style="color:#f38ba8;">${L('ov.chart.preg_unaw_note', { n: info.unawareWindowLogs.length, list: formatChartDangerLogSummary(info.unawareWindowLogs) })}</div>`
        : '';

      fathers.innerHTML = `
        <div>${L('tab1.hero.preg_by')}：<strong>${chartEsc(byDisp)}</strong></div>
        ${secondLine}
        ${candLine}
        ${info.raisedBy ? `<div>${L('tab1.hero.preg_raised_by')}：<strong>${chartEsc(getChartActorDisplay(info.raisedBy))}</strong></div>` : ''}
        ${unawLine}
      `;
      box.appendChild(fathers);

      const flagBits = [];
      if (!info.known) flagBits.push(`<span class="mini-tag">${L('ov.chart.preg_unaware')}</span>`);
      if (info.known) flagBits.push(`<span class="mini-tag info">${L('hero.preg.known')}</span>`);
      if (rawPreg.reveal) flagBits.push(`<span class="mini-tag warn">${L('hero.preg.reveal')}</span>`);
      if (rawPreg.told) flagBits.push(`<span class="mini-tag info">${L('hero.preg.told')}</span>`);
      if (rawPreg.denied) flagBits.push(`<span class="mini-tag warn">${L('hero.preg.denied')}</span>`);
      if (rawPreg.alone) flagBits.push(`<span class="mini-tag warn" title="${chartEsc(L('hero.preg.alone.tip'))}">${L('hero.preg.alone')}</span>`);
      if (rawPreg.puzzled) flagBits.push(`<span class="mini-tag">${L('hero.preg.puzzled')}</span>`);
      if (info.forced) flagBits.push(`<span class="mini-tag warn">${L('hero.preg.forced')}</span>`);
      if (info.childrenCount > 0) flagBits.push(`<span class="mini-tag">${L('ov.chart.preg_children_n', { n: info.childrenCount })}</span>`);
      if (info.pregEnded > 0) flagBits.push(`<span class="mini-tag">${L('ov.chart.swim_preg_ended_n', { n: info.pregEnded })}</span>`);

      if (flagBits.length > 0) {
        const tagRow = document.createElement('div');
        tagRow.className = 'mini-tag-list';
        tagRow.style.justifyContent = 'flex-start';
        tagRow.innerHTML = flagBits.join('');
        box.appendChild(tagRow);
      }

      pGrid.appendChild(box);
    });

    pregCard.appendChild(pGrid);
  }

  const fmtHeroDrugChips = (info) => {
    const dBits = [];
    if (info?.hasOvul) dBits.push(`<span class="chart-drug-tag">${chartEsc(L('ov.chart.rf_ovul'))}</span>`);
    if (info?.hasAphro) dBits.push(`<span class="chart-drug-tag is-aphro">${chartEsc(L('ov.chart.rf_aphro'))}</span>`);
    return dBits.length > 0 ? ` ${dBits.join(' ')}` : '';
  };

  // 未懷孕但近 7 日有危險日無套內射（同步標註當日排卵藥／春藥狀態）
  if (blood.atRiskHeroines.length > 0) {
    const riskStrip = document.createElement('div');
    riskStrip.className = 'chart-preg-risk-strip';
    const items = blood.atRiskHeroines.map(info => {
      const hName = getHeroineName(info.hKey, true);
      const sumTxt = formatChartDangerLogSummary(info.recent7dInsideLogs);
      return `<span class="chart-risk-chip"><span class="char-link ${getHeroColorClass(info.hKey)}" onclick="jumpToCharacter('hero:${info.hKey}')">${chartEsc(hName)}</span>${fmtHeroDrugChips(info)}：${chartEsc(sumTxt)}</span>`;
    }).join('');
    riskStrip.innerHTML = `<strong>${L('ov.chart.preg_at_risk_lbl')}</strong><div class="chart-risk-list">${items}</div>`;
    pregCard.appendChild(riskStrip);
  }

  // 未懷孕且無近 7 日內射，但目前正處於排卵藥／春藥藥效中
  if ((blood.druggedCalmHeroines || []).length > 0) {
    const drugStrip = document.createElement('div');
    drugStrip.className = 'chart-preg-risk-strip is-drug';
    const items = blood.druggedCalmHeroines.map(info => {
      const hName = getHeroineName(info.hKey, true);
      return `<span class="chart-risk-chip"><span class="char-link ${getHeroColorClass(info.hKey)}" onclick="jumpToCharacter('hero:${info.hKey}')">${chartEsc(hName)}</span>${fmtHeroDrugChips(info)}</span>`;
    }).join('');
    drugStrip.innerHTML = `<strong>${L('ov.chart.preg_drugged_lbl')}</strong><div class="chart-risk-list">${items}</div>`;
    pregCard.appendChild(drugStrip);
  }

  // 其餘零風險未懷孕女角單行摘要
  const calmHeroines = hKeys.filter(k => {
    const info = blood.perHeroine[k];
    return info && !info.isPreg && info.recent7dInsideLogs.length === 0 && !info.hasOvul && !info.hasAphro;
  });
  if (calmHeroines.length > 0) {
    const calmRow = document.createElement('div');
    calmRow.className = 'chart-preg-calm-row';
    const names = calmHeroines.map(k => `<span class="char-link ${getHeroColorClass(k)}" onclick="jumpToCharacter('hero:${k}')">${chartEsc(getHeroineName(k, true))}</span>`).join('、');
    calmRow.innerHTML = `${L('ov.chart.preg_calm_summary', { n: calmHeroines.length })}：${names}`;
    pregCard.appendChild(calmRow);
  }

  // 歷史子嗣血統版圖條（生父 ➔ 子嗣清單）
  const fatherEntries = Object.entries(blood.childrenByFather || {}).sort((a, b) => b[1].length - a[1].length);
  const bloodBar = document.createElement('div');
  bloodBar.className = 'chart-blood-pane';
  const bBarHead = document.createElement('div');
  bBarHead.className = 'chart-blood-pane-head';
  bBarHead.innerHTML = `<strong>${L('ov.chart.preg_bloodline')}</strong><span class="ov-val-muted" style="font-size:max(12px,0.76rem);">${L('ov.chart.kpi_children_sub', { n: blood.totalChildren })}</span>`;
  bloodBar.appendChild(bBarHead);

  if (fatherEntries.length === 0) {
    const emptyBlood = document.createElement('div');
    emptyBlood.className = 'ov-val-muted';
    emptyBlood.style.fontSize = 'max(12.5px,0.79rem)';
    emptyBlood.textContent = L('ov.chart.blood_no_children');
    bloodBar.appendChild(emptyBlood);
  } else {
    const cList = document.createElement('div');
    cList.className = 'chart-blood-list';
    fatherEntries.forEach(([fId, kids]) => {
      const fDisp = fId === 'unknown' ? L('common.unknown') : getChartActorDisplay(fId);
      const isGone = fId !== 'pc' && fId !== 'unknown' && Boolean(saveData.men?.[fId]?.gone);
      const jumpKey = fId === 'pc' ? 'pc' : `man:${fId}`;
      const fHtml = (fId === 'unknown' || isGone)
        ? `<strong>${chartEsc(fDisp)}</strong>`
        : `<span class="char-link" onclick="jumpToCharacter('${jumpKey}')">${chartEsc(fDisp)}</span>`;

      const kidChips = kids
        .sort((a, b) => a.day - b.day)
        .map(k => {
          const mName = getHeroineName(k.hKey, true);
          const raisedNote = (k.raisedBy && k.raisedBy !== fId)
            ? ` · ${L('ov.chart.blood_raised_by', { who: getShortActorLabel(k.raisedBy) })}`
            : '';
          return `<span class="mini-tag ${getHeroColorClass(k.hKey)}">${chartEsc(mName)} D${k.day || '?'}${chartEsc(raisedNote)}</span>`;
        })
        .join('');

      const row = document.createElement('div');
      row.className = 'chart-blood-row';
      row.innerHTML = `
        <div class="chart-blood-row-top">
          <span>${fHtml}</span>
          <strong style="color:#89dceb;">×${kids.length}</strong>
        </div>
        <div class="mini-tag-list" style="justify-content:flex-start; margin-top:4px;">${kidChips}</div>
      `;
      cList.appendChild(row);
    });
    bloodBar.appendChild(cList);
  }
  pregCard.appendChild(bloodBar);
  bindChartBodyTips(pregCard, showTip, moveTip, hideTip);
  host.appendChild(pregCard);

  // ------------------------------------------
  // 2. 🩸 危險日避孕習慣與致孕風險剖析（完整對比 內射 / 外射 / 戴套 / 無意識 / potent / 非戀人）
  // ------------------------------------------
  const dangerCard = document.createElement('div');
  dangerCard.className = 'card compare-wrap';
  dangerCard.style.marginBottom = '14px';

  const dgHead = document.createElement('h3');
  dgHead.innerHTML = `<span>${L('ov.chart.danger_title')}</span>`;
  dangerCard.appendChild(dgHead);

  // 固定雙端控制列：左側固定 3 段平級視角切換（不隨點選位移）；右側放時間口徑或即時狀態標示
  if (!['actors', 'pairs_logged', 'pairs_potential'].includes(chartDangerView)) {
    chartDangerView = 'actors';
  }
  const dgBar = document.createElement('div');
  dgBar.className = 'chart-danger-bar';

  const dgViewSeg = document.createElement('div');
  dgViewSeg.className = 'ov-seg-group';
  [
    { id: 'actors',          label: L('ov.chart.danger_v_actors') },
    { id: 'pairs_logged',    label: L('ov.chart.danger_pm_logged') },
    { id: 'pairs_potential', label: L('ov.chart.danger_pm_potential') }
  ].forEach(v => {
    const b = document.createElement('button');
    b.className = `ov-seg-btn ${chartDangerView === v.id ? 'active' : ''}`;
    b.textContent = v.label;
    b.onclick = () => { chartDangerView = v.id; rerender(); };
    dgViewSeg.appendChild(b);
  });
  dgBar.appendChild(dgViewSeg);

  if (chartDangerView === 'pairs_potential') {
    const potRight = document.createElement('div');
    potRight.className = 'ov-toolbar-right';

    const wlNames = (AnalyticsEngine.DEMO_INTIMACY_WHITELIST || [])
      .map(k => getHeroineName(k, true))
      .join('、');
    const wlWrap = document.createElement('label');
    wlWrap.className = 'graph-inline-check';
    wlWrap.setAttribute('data-ctip-title', L('ov.chart.danger_wl_toggle'));
    wlWrap.setAttribute('data-ctip-body', L('ov.chart.danger_wl_tip', { names: wlNames }));
    const wlChk = document.createElement('input');
    wlChk.type = 'checkbox';
    wlChk.checked = chartDangerWhitelistOnly;
    wlChk.onchange = (e) => { chartDangerWhitelistOnly = e.target.checked; rerender(); };
    wlWrap.appendChild(wlChk);
    wlWrap.appendChild(document.createTextNode(L('ov.chart.danger_wl_toggle')));
    potRight.appendChild(wlWrap);

    const liveBadge = document.createElement('span');
    liveBadge.className = 'mini-tag info';
    liveBadge.textContent = L('ov.chart.danger_scope_live');
    potRight.appendChild(liveBadge);
    dgBar.appendChild(potRight);
  } else {
    const dgScopeSeg = document.createElement('div');
    dgScopeSeg.className = 'ov-seg-group';
    [
      { id: '7d',  label: L('ov.chart.danger_scope_7d') },
      { id: 'all', label: L('ov.chart.danger_scope_all') }
    ].forEach(sc => {
      const b = document.createElement('button');
      b.className = `ov-seg-btn ${chartDangerScope === sc.id ? 'active' : ''}`;
      b.textContent = sc.label;
      b.onclick = () => { chartDangerScope = sc.id; rerender(); };
      dgScopeSeg.appendChild(b);
    });
    dgBar.appendChild(dgScopeSeg);
  }
  dangerCard.appendChild(dgBar);

  if (chartDangerView === 'actors') {
    if (danger.actorProfiles.length === 0) {
      const emptyEl = document.createElement('div');
      emptyEl.className = 'ov-val-muted';
      emptyEl.style.cssText = 'font-size:max(13px,0.82rem); padding:8px 4px;';
      emptyEl.textContent = L('ov.chart.no_record');
      dangerCard.appendChild(emptyEl);
    } else {
      const tbl = document.createElement('table');
      tbl.className = 'rel-table';
      tbl.innerHTML = `<thead><tr>
        <th>${L('ov.chart.arena_th_char')}</th>
        <th>${L('ov.chart.danger_th_total')}</th>
        <th>${L('ov.chart.danger_th_inside')}</th>
        <th>${L('ov.chart.danger_th_outside')}</th>
        <th>${L('ov.chart.danger_th_condom')}</th>
        <th>${L('ov.chart.danger_th_profile')}</th>
      </tr></thead>`;
      const tbody = document.createElement('tbody');

      danger.actorProfiles.forEach(ap => {
        const tr = document.createElement('tr');
        const aDisp = getChartActorDisplay(ap.actorId);
        const isGone = ap.actorId !== 'pc' && Boolean(saveData.men?.[ap.actorId]?.gone);
        const jumpKey = ap.actorId === 'pc' ? 'pc' : `man:${ap.actorId}`;
        const nameHtml = isGone
          ? `<span style="color:#7f849c;">${chartEsc(aDisp)}</span>`
          : `<span class="char-link" onclick="jumpToCharacter('${jumpKey}')">${chartEsc(aDisp)}</span>`;

        const potentTag = ap.potent
          ? ` <span class="mini-tag warn" data-ctip-title="${chartEsc(L('man.talent.potent'))}" data-ctip-body="${chartEsc(L('man.talent.potent.desc'))}">${chartEsc(L('man.talent.potent'))}</span>`
          : '';

        // 無套內射明細（顯示對誰幾次、標出無意識與非戀人）
        const inEntries = Object.values(ap.insideByHeroine || {}).sort((a, b) => b.count - a.count);
        let insideHtml = `<span class="ov-val-muted">0</span>`;
        if (ap.inside > 0) {
          const chips = inEntries.map(it => {
            const hName = getHeroineName(it.hKey, true);
            const extras = [];
            if (it.unaware > 0) extras.push(L('ov.chart.preg_log_unaware'));
            if (it.isNonLover) extras.push(L('ov.chart.danger_nonlover_short'));
            const exStr = extras.length > 0 ? ` (${extras.join('·')})` : '';
            const cls = (it.unaware > 0 || it.isNonLover) ? 'warn' : '';
            return `<span class="mini-tag ${cls} ${getHeroColorClass(it.hKey)}">${chartEsc(hName)} ×${it.count}${chartEsc(exStr)}</span>`;
          }).join('');
          insideHtml = `<strong style="color:#f38ba8;">${ap.inside}</strong> <span class="ov-val-muted">(${Math.round(ap.insideRate * 100)}%)</span><div class="mini-tag-list" style="justify-content:flex-start; margin-top:4px;">${chips}</div>`;
        }

        const fmtSimpleMap = (cnt, obj, col) => {
          if (cnt <= 0) return `<span class="ov-val-muted">0</span>`;
          const sub = Object.entries(obj || {})
            .sort((a, b) => b[1] - a[1])
            .map(([hk, n]) => `${getHeroineName(hk, true)} ×${n}`)
            .join(' · ');
          return `<strong style="color:${col};">${cnt}</strong><div class="chart-eff-sub">${chartEsc(sub)}</div>`;
        };

        // 行為風險判讀標籤
        const pTags = [];
        const tagKey = `ov.chart.danger_tag_${ap.behaviorTag}`;
        const tagTipKey = `ov.chart.danger_tag_${ap.behaviorTag}_tip`;
        const isWarnTag = ap.behaviorTag === 'unaware_risk' || ap.behaviorTag === 'nonlover_risk' || ap.behaviorTag === 'raw_inside';
        const isOkTag = ap.behaviorTag === 'condom_pref' || ap.behaviorTag === 'pullout_pref' || ap.behaviorTag === 'cautious';
        pTags.push(`<span class="chart-preg-status ${isWarnTag ? 'is-warn' : (isOkTag ? 'is-ok' : 'is-info')}" data-ctip-title="${chartEsc(L(tagKey))}" data-ctip-body="${chartEsc(L(tagTipKey))}">${chartEsc(L(tagKey))}</span>`);

        if (ap.unawareInside > 0) {
          pTags.push(`<span class="chart-noncon-tag">${L('ov.chart.danger_unaw_badge', { u: ap.unawareInside })}</span>`);
        }
        if (ap.holedRecent > 0) {
          pTags.push(`<span class="mini-tag warn">${L('ov.chart.dark_holed_fmt', { n: ap.holedRecent })}</span>`);
        }
        if (ap.outsidePromisedTotal > 0) {
          pTags.push(`<span class="mini-tag" data-ctip-title="${chartEsc(L('ov.chart.dark_outside_prom'))}" data-ctip-body="${chartEsc(L('ov.chart.dark_outside_prom_tip'))}">${L('ov.chart.dark_outside_prom_n', { n: ap.outsidePromisedTotal })}</span>`);
        }

        tr.innerHTML = `
          <td style="text-align:left; padding-left:10px;">${nameHtml}${potentTag}</td>
          <td style="font-variant-numeric:tabular-nums;"><strong>${ap.total}</strong></td>
          <td style="text-align:left; font-variant-numeric:tabular-nums;">${insideHtml}</td>
          <td style="font-variant-numeric:tabular-nums;">${fmtSimpleMap(ap.outside, ap.outsideByHeroine, '#89dceb')}</td>
          <td style="font-variant-numeric:tabular-nums;">${fmtSimpleMap(ap.condom, ap.condomByHeroine, '#a6e3a1')}</td>
          <td><div class="mini-tag-list" style="justify-content:flex-start;">${pTags.join('')}</div></td>
        `;
        tbody.appendChild(tr);
      });
      tbl.appendChild(tbody);
      dangerCard.appendChild(tbl);
    }
  } else {
    // 方案 A 雙模式：既有危險日紀錄 (logged) ⇄ 全場潛在高危預警 (potential)
    const isPotMode = chartDangerView === 'pairs_potential';
    const pairList = isPotMode ? (danger.potentialRiskPairs || []) : (danger.riskPairs || []);

    if (isPotMode) {
      const potHint = document.createElement('div');
      potHint.className = 'chart-pair-subhint';
      const excl = danger.excludedLockedHeroines || [];
      let hintHtml = `<div>${chartEsc(L('ov.chart.danger_potential_hint'))}</div>`;
      if (chartDangerWhitelistOnly && excl.length > 0) {
        const exclNames = excl.map(k => getHeroineName(k, true)).join('、');
        hintHtml += `<div class="ov-val-muted" style="margin-top:3px;">${chartEsc(L('ov.chart.danger_wl_excluded', { n: excl.length, names: exclNames }))}</div>`;
      }
      potHint.innerHTML = hintHtml;
      dangerCard.appendChild(potHint);
    }

    if (pairList.length === 0) {
      const emptyEl = document.createElement('div');
      emptyEl.className = 'ov-val-muted';
      emptyEl.style.cssText = 'font-size:max(13px,0.82rem); padding:8px 4px;';
      emptyEl.textContent = L(isPotMode ? 'ov.chart.danger_potential_empty' : 'ov.chart.no_record');
      dangerCard.appendChild(emptyEl);
    } else {
      const tbl = document.createElement('table');
      tbl.className = 'rel-table';
      tbl.innerHTML = `<thead><tr>
        <th>${L('ov.status.th_char')}</th>
        <th>${L('tab3.sex.th_actor')}</th>
        <th>${L('ov.chart.danger_pair_th_cond')}</th>
        <th>${L(isPotMode ? 'ov.chart.danger_pair_th_state' : 'ov.chart.danger_pair_th_ways')}</th>
        <th>${L('ov.chart.danger_pair_th_tier')}</th>
      </tr></thead>`;
      const tbody = document.createElement('tbody');

      const fmtFactorText = (f) => {
        const k = `ov.chart.rf_${f.code}`;
        return f.params ? L(k, f.params) : L(k);
      };

      const buildRiskTipBody = (pr) => {
        const pos = (pr.factors || []).filter(f => f.polarity === 'pos');
        const neg = (pr.factors || []).filter(f => f.polarity === 'neg');
        const parts = [];
        if (pos.length > 0) {
          parts.push(`<div><strong style="color:#f38ba8;">▲ ${chartEsc(L('ov.chart.danger_tip_pos'))}：</strong>${pos.map(f => chartEsc(fmtFactorText(f))).join(' · ')}</div>`);
        }
        if (neg.length > 0) {
          parts.push(`<div style="margin-top:3px;"><strong style="color:#a6e3a1;">▼ ${chartEsc(L('ov.chart.danger_tip_neg'))}：</strong>${neg.map(f => chartEsc(fmtFactorText(f))).join(' · ')}</div>`);
        }
        parts.push(`<div class="ov-val-muted" style="margin-top:4px;">${chartEsc(L('ov.chart.danger_tip_basis'))}</div>`);
        return parts.join('');
      };

      pairList.forEach(pr => {
        const tr = document.createElement('tr');
        const hName = getHeroineName(pr.hKey, true);
        const aDisp = getChartActorDisplay(pr.actorId);
        const isGone = pr.actorId !== 'pc' && Boolean(saveData.men?.[pr.actorId]?.gone);
        const jumpKey = pr.actorId === 'pc' ? 'pc' : `man:${pr.actorId}`;
        const actorHtml = isGone
          ? `<span style="color:#7f849c;">${chartEsc(aDisp)}</span>`
          : `<span class="char-link" onclick="jumpToCharacter('${jumpKey}')">${chartEsc(aDisp)}</span>`;

        const relLbl = REL_LABELS[pr.relation] || pr.relation;
        const fertLbl = L(`hero.field.fertility.${pr.fertility}`);

        // 條件與因子膠囊（受孕度、用藥、女方防線、男方越界／緩衝）
        const condChips = [
          `<span class="mini-tag ${pr.fertility === 'certain' || pr.fertility === 'high' ? 'warn' : ''}">${L('hero.field.fertility')}：${chartEsc(fertLbl)}</span>`
        ];
        if (pr.hasOvul) condChips.push(`<span class="chart-drug-tag">${chartEsc(L('ov.chart.rf_ovul'))}</span>`);
        if (pr.hasAphro) condChips.push(`<span class="chart-drug-tag is-aphro">${chartEsc(L('ov.chart.rf_aphro'))}</span>`);
        if (pr.sleepDrug) condChips.push(`<span class="chart-drug-tag">${chartEsc(L('ov.chart.rf_sleep_drug'))}</span>`);
        if (pr.dev >= 80) condChips.push(`<span class="mini-tag warn">${chartEsc(L('ov.chart.rf_dev_full'))}</span>`);
        else if (pr.dev >= 50) condChips.push(`<span class="mini-tag info">${chartEsc(L('ov.chart.rf_dev_mid'))}</span>`);
        if (pr.hasCreampieLover) condChips.push(`<span class="mini-tag warn">${chartEsc(L('ov.chart.rf_creampie_lover'))}</span>`);
        if (pr.hasDangerHeat) condChips.push(`<span class="mini-tag warn">${chartEsc(L('ov.chart.rf_danger_heat'))}</span>`);
        if (pr.potent) condChips.push(`<span class="mini-tag warn">${chartEsc(L('man.talent.potent'))}</span>`);
        if (!pr.isPc && pr.roughness === 'rough') condChips.push(`<span class="mini-tag warn">${chartEsc(L('ov.chart.rf_rough'))}</span>`);
        if (!pr.isPc && pr.hasNightRaid) condChips.push(`<span class="chart-noncon-tag">${chartEsc(L('ov.chart.rf_night_raid'))}</span>`);
        if (!pr.isPc && pr.roughness === 'gentle') condChips.push(`<span class="chart-buf-tag">${chartEsc(L('ov.chart.rf_gentle'))}</span>`);
        if (pr.chastity === 'lover_only' && pr.isNonLover && pr.dev < 50 && !pr.sleepDrug) {
          condChips.push(`<span class="chart-buf-tag">${chartEsc(L('ov.chart.rf_chastity_guard'))}</span>`);
        }
        if (pr.isNonLover && (pr.inside > 0 || isPotMode)) {
          condChips.push(`<span class="mini-tag warn">${chartEsc(L('ov.chart.danger_nonlover_short'))}</span>`);
        }
        if (pr.isPregByThis) condChips.push(`<span class="mini-tag info">${chartEsc(L('ov.chart.danger_already_preg'))}</span>`);

        const wayBits = [];
        if (pr.inside > 0) wayBits.push(`<strong style="color:#f38ba8;">${L('ov.chart.danger_w_in', { n: pr.inside })}</strong>`);
        if (pr.unawareInside > 0) wayBits.push(`<span class="chart-noncon-tag">${L('ov.chart.danger_unaw_badge', { u: pr.unawareInside })}</span>`);
        if (pr.outside > 0) wayBits.push(`<span style="color:#89dceb;">${L('ov.chart.danger_w_out', { n: pr.outside })}</span>`);
        if (pr.condom > 0) wayBits.push(`<span style="color:#a6e3a1;">${L('ov.chart.danger_w_con', { n: pr.condom })}</span>`);

        let fourthColHtml = wayBits.join(' · ');
        if (isPotMode) {
          const statLine = `<div class="chart-eff-sub">${L('rel.dev')} <strong>${pr.dev}</strong> · ${L('macro.lbl.aff')} <strong>${pr.affection}</strong>${pr.lust >= 60 ? ` · ${L('stat.lust')} <strong>${pr.lust}</strong>` : ''}</div>`;
          fourthColHtml = wayBits.length > 0
            ? `${wayBits.join(' · ')}${statLine}`
            : `<span class="mini-tag info">${chartEsc(L('ov.chart.danger_no_log_prewarn'))}</span>${statLine}`;
        }

        const tierMap = {
          extreme: { cls: 'is-extreme', lbl: L('ov.chart.danger_tier_extreme') },
          high:    { cls: 'is-warn',    lbl: L('ov.chart.danger_tier_high') },
          mid:     { cls: 'is-info',    lbl: L('ov.chart.danger_tier_mid') },
          low:     { cls: 'is-ok',      lbl: L('ov.chart.danger_tier_low') },
          off:     { cls: 'is-muted',   lbl: L('ov.chart.danger_tier_off') }
        };
        const tm = tierMap[pr.riskTier] || tierMap.low;
        const tipAttr = pr.riskTier !== 'off'
          ? ` data-ctip-title="${chartEsc(`${hName} × ${aDisp}`)}" data-ctip-badge="${chartEsc(tm.lbl)}" data-ctip-body="${chartEsc(buildRiskTipBody(pr))}"`
          : '';

        tr.innerHTML = `
          <td>
            <span class="char-link ${getHeroColorClass(pr.hKey)}" onclick="jumpToCharacter('hero:${pr.hKey}')">${chartEsc(hName)}</span>
            ${pr.isNonWhitelist ? `<div style="margin-top:3px;"><span class="mini-tag" style="opacity:0.78;" data-ctip-title="${chartEsc(L('ov.chart.danger_wl_non_badge'))}" data-ctip-body="${chartEsc(L('ov.chart.danger_wl_non_tip'))}">${chartEsc(L('ov.chart.danger_wl_non_badge'))}</span></div>` : ''}
          </td>
          <td>
            <div style="display:flex; align-items:center; gap:5px; flex-wrap:wrap; justify-content:center;">
              ${actorHtml}
              <span class="rel-badge chart-rel-badge rel-${pr.relation}">${chartEsc(relLbl)}</span>
            </div>
          </td>
          <td><div class="mini-tag-list" style="justify-content:flex-start;">${condChips.join('')}</div></td>
          <td style="font-variant-numeric:tabular-nums;">${fourthColHtml}</td>
          <td><span class="chart-preg-status ${tm.cls}"${tipAttr}>${chartEsc(tm.lbl)}</span></td>
        `;
        tbody.appendChild(tr);
      });
      tbl.appendChild(tbody);
      dangerCard.appendChild(tbl);
    }
  }
  bindChartBodyTips(dangerCard, showTip, moveTip, hideTip);
  host.appendChild(dangerCard);

  // ------------------------------------------
  // 3. 💗 部位開發橫向比較矩陣（可點擊表頭排序・敏感標註・生涯行為偏好）
  // ------------------------------------------
  const partsCard = document.createElement('div');
  partsCard.className = 'card compare-wrap';
  partsCard.style.marginBottom = '14px';

  const ptHead = document.createElement('h3');
  ptHead.innerHTML = `<span>${L('ov.chart.parts_matrix_title')}</span>`;

  const ptSortWrap = document.createElement('div');
  ptSortWrap.className = 'ov-toolbar-right';

  const ptWlArr = AnalyticsEngine.DEMO_INTIMACY_WHITELIST || [];
  const ptWlNames = ptWlArr.map(k => getHeroineName(k, true)).join(' / ');
  const ptWlWrap = document.createElement('label');
  ptWlWrap.className = 'graph-inline-check';
  ptWlWrap.setAttribute('data-ctip-title', L('ov.chart.danger_wl_toggle'));
  ptWlWrap.setAttribute('data-ctip-body', L('ov.chart.danger_wl_tip', { names: ptWlNames }));
  const ptWlChk = document.createElement('input');
  ptWlChk.type = 'checkbox';
  ptWlChk.checked = chartPartsWhitelistOnly;
  ptWlChk.onchange = (e) => { chartPartsWhitelistOnly = e.target.checked; rerender(); };
  ptWlWrap.appendChild(ptWlChk);
  ptWlWrap.appendChild(document.createTextNode(L('ov.chart.danger_wl_toggle')));
  ptSortWrap.appendChild(ptWlWrap);

  const ptHint = document.createElement('span');
  ptHint.className = 'ov-val-muted';
  ptHint.style.fontSize = 'max(12px, 0.76rem)';
  ptHint.textContent = L('ov.chart.parts_sort_hint');
  ptSortWrap.appendChild(ptHint);

  if (chartPartsSortKey !== 'default') {
    const resetBtn = document.createElement('button');
    resetBtn.className = 'secondary small-btn';
    resetBtn.textContent = L('ov.chart.parts_sort_reset');
    resetBtn.onclick = () => { chartPartsSortKey = 'default'; chartPartsSortDir = 'desc'; rerender(); };
    ptSortWrap.appendChild(resetBtn);
  }
  ptHead.appendChild(ptSortWrap);
  bindChartBodyTips(ptHead, showTip, moveTip, hideTip);
  partsCard.appendChild(ptHead);

  const togglePartSort = (key) => {
    if (chartPartsSortKey === key) {
      chartPartsSortDir = chartPartsSortDir === 'desc' ? 'asc' : 'desc';
    } else {
      chartPartsSortKey = key;
      chartPartsSortDir = 'desc';
    }
    rerender();
  };

  const partsExcluded = [];
  const visiblePartsRows = (partsData.rows || []).filter(r => {
    if (!chartPartsWhitelistOnly) return true;
    const hasAct = Object.values(r.acts || {}).some(v => (Number(v) || 0) > 0);
    if (ptWlArr.includes(r.hKey) || r.total > 0 || hasAct) return true;
    partsExcluded.push(r.hKey);
    return false;
  });

  if (chartPartsWhitelistOnly && partsExcluded.length > 0) {
    const ptExclHint = document.createElement('div');
    ptExclHint.className = 'hint ov-val-muted';
    ptExclHint.style.marginBottom = '8px';
    const exclNames = partsExcluded.map(k => getHeroineName(k, true)).join('、');
    ptExclHint.textContent = L('ov.chart.danger_wl_excluded', { n: partsExcluded.length, names: exclNames });
    partsCard.appendChild(ptExclHint);
  }

  const heroOrder = new Map(hKeys.map((k, i) => [k, i]));
  const sortedParts = [...visiblePartsRows].sort((a, b) => {
    if (chartPartsSortKey === 'default') return (heroOrder.get(a.hKey) ?? 99) - (heroOrder.get(b.hKey) ?? 99);
    const valOf = (row) => (chartPartsSortKey === 'sens' ? row.sensCount : row[chartPartsSortKey]);
    const diff = valOf(b) - valOf(a);
    if (diff !== 0) return chartPartsSortDir === 'desc' ? diff : -diff;
    return b.total - a.total || ((heroOrder.get(a.hKey) ?? 99) - (heroOrder.get(b.hKey) ?? 99));
  });

  const maxM = Math.max(0, ...sortedParts.map(r => r.mouth));
  const maxB = Math.max(0, ...sortedParts.map(r => r.breast));
  const maxP = Math.max(0, ...sortedParts.map(r => r.pussy));
  const maxTot = Math.max(0, ...sortedParts.map(r => r.total));

  const ptTbl = document.createElement('table');
  ptTbl.className = 'rel-table chart-parts-matrix';

  const makeSortTh = (key, label) => {
    const active = chartPartsSortKey === key;
    const ind = active ? (chartPartsSortDir === 'desc' ? ' ▼' : ' ▲') : '';
    return `<th class="is-sortable ${active ? 'is-sort-active' : ''}" data-psort="${key}">${chartEsc(label)}${ind}</th>`;
  };

  const ptThead = document.createElement('thead');
  ptThead.innerHTML = `<tr>
    <th>${L('ov.status.th_char')}</th>
    ${makeSortTh('mouth', L('ov.chart.part_m'))}
    ${makeSortTh('breast', L('ov.chart.part_b'))}
    ${makeSortTh('pussy', L('ov.chart.part_p'))}
    ${makeSortTh('total', L('ov.chart.parts_th_total'))}
    ${makeSortTh('sens', L('ov.chart.parts_th_sens'))}
    <th>${L('ov.chart.parts_th_acts')}</th>
  </tr>`;
  ptThead.querySelectorAll('th[data-psort]').forEach(th => {
    th.onclick = () => togglePartSort(th.getAttribute('data-psort'));
  });
  ptTbl.appendChild(ptThead);

  const renderPartBarCell = (lv, isSens, isLead, color) => {
    const pct = Math.min(100, Math.max(0, lv));
    const numCls = lv === 0 ? 'ov-val-muted' : (isLead ? 'chart-part-lead' : '');
    const star = isSens
      ? `<span class="chart-sens-star" data-ctip-title="${chartEsc(L('tab1.hero.parts_sens_lbl'))}" data-ctip-body="${chartEsc(L('ov.chart.parts_sens_star_tip'))}">★</span>`
      : '';
    return `
      <div class="chart-part-bar-cell">
        <div class="chart-part-bar-top">
          <span class="${numCls}" style="font-variant-numeric:tabular-nums;">Lv ${lv}</span>
          ${star}
        </div>
        <div class="chart-mini-track"><div class="chart-mini-fill" style="width:${pct}%; background:${color};"></div></div>
      </div>
    `;
  };

  const ptTbody = document.createElement('tbody');
  sortedParts.forEach(r => {
    const tr = document.createElement('tr');
    const hName = getHeroineName(r.hKey, true);

    let traitTag = '';
    if (r.sensitivityTrait === 'sensitive') {
      traitTag = `<span class="mini-tag" style="color:#f5c2e7; border-color:#f5c2e755;" data-ctip-title="${chartEsc(L('hero.traits.sensitivity'))}" data-ctip-body="${chartEsc(L('hero.traits.sensitivity.sensitive.desc'))}">${chartEsc(L('ov.chart.parts_trait_sens'))}</span>`;
    } else if (r.sensitivityTrait === 'slightly_dull') {
      traitTag = `<span class="mini-tag" data-ctip-title="${chartEsc(L('hero.traits.sensitivity'))}" data-ctip-body="${chartEsc(L('hero.traits.sensitivity.slightly_dull.desc'))}">${chartEsc(L('ov.chart.parts_trait_dull'))}</span>`;
    }
    const leanTag = r.bodyLean
      ? `<span class="mini-tag warn">${L('ov.status.alert_lean', { who: getShortActorLabel(r.bodyLean) })}</span>`
      : '';

    const actEntries = Object.entries(r.acts || {})
      .filter(([, v]) => (Number(v) || 0) > 0)
      .sort((a, b) => (Number(b[1]) || 0) - (Number(a[1]) || 0));

    const actLblOf = (ak) => (typeof resolveChartActLabel === 'function' ? resolveChartActLabel(ak) : getChartActLabel(ak));
    const actsHtml = actEntries.length > 0
      ? `<div class="chart-act-list">${actEntries.map(([ak, av]) => `<span class="chart-act-chip">${chartEsc(actLblOf(ak))} <strong>${av}</strong></span>`).join('')}</div>`
      : `<span class="ov-val-muted">—</span>`;

    const sensBadges = [];
    if (r.sensMouth) sensBadges.push(L('ov.chart.part_m'));
    if (r.sensBreast) sensBadges.push(L('ov.chart.part_b'));
    if (r.sensPussy) sensBadges.push(L('ov.chart.part_p'));
    const sensHtml = sensBadges.length > 0
      ? `<strong style="color:#f9e2af;">${r.sensCount}/3</strong><div class="chart-eff-sub">${chartEsc(sensBadges.join(' · '))}</div>`
      : `<span class="ov-val-muted">0/3</span>`;

    tr.innerHTML = `
      <td style="text-align:left; padding-left:10px;">
        <div style="display:flex; align-items:center; gap:5px; flex-wrap:wrap;">
          <span class="char-link ${getHeroColorClass(r.hKey)}" onclick="jumpToCharacter('hero:${r.hKey}')">${chartEsc(hName)}</span>
          ${traitTag}${leanTag}
        </div>
      </td>
      <td>${renderPartBarCell(r.mouth, r.sensMouth, maxM > 0 && r.mouth === maxM, '#f5c2e7')}</td>
      <td>${renderPartBarCell(r.breast, r.sensBreast, maxB > 0 && r.breast === maxB, '#fab387')}</td>
      <td>${renderPartBarCell(r.pussy, r.sensPussy, maxP > 0 && r.pussy === maxP, '#f38ba8')}</td>
      <td style="font-variant-numeric:tabular-nums;">
        <strong class="${maxTot > 0 && r.total === maxTot ? 'chart-part-lead' : (r.total === 0 ? 'ov-val-muted' : '')}">${r.total}</strong>
      </td>
      <td style="font-variant-numeric:tabular-nums;">${sensHtml}</td>
      <td style="text-align:left;">${actsHtml}</td>
    `;
    ptTbody.appendChild(tr);
  });
  ptTbl.appendChild(ptTbody);
  bindChartBodyTips(ptTbl, showTip, moveTip, hideTip);
  partsCard.appendChild(ptTbl);
  host.appendChild(partsCard);

  // ------------------------------------------
  // 4. 🕵️ 暗面行為與知情落差歸因（全面取代舊平鋪統計：直指單人 vs 多人對象與具體漏記明細）
  // ------------------------------------------
  const darkCard = document.createElement('div');
  darkCard.className = 'card compare-wrap';

  const dkHead = document.createElement('h3');
  dkHead.innerHTML = `<span>${L('ov.chart.dark_title')}</span>`;
  const dkMeta = document.createElement('div');
  dkMeta.style.cssText = 'display:flex; gap:6px; flex-wrap:wrap;';
  const dkMetaBits = [];
  if (darkData.summary.unaware > 0) dkMetaBits.push(`<span class="chart-noncon-tag">${L('ov.chart.dark_sum_unaware', { n: darkData.summary.unaware })}</span>`);
  if (darkData.summary.forced > 0) dkMetaBits.push(`<span class="mini-tag warn">${L('ov.chart.dark_sum_forced', { n: darkData.summary.forced })}</span>`);
  if (darkData.summary.cheat > 0) dkMetaBits.push(`<span class="mini-tag">${L('ov.chart.dark_sum_cheat', { n: darkData.summary.cheat })}</span>`);
  if (darkData.summary.paid > 0) dkMetaBits.push(`<span class="mini-tag">${L('ov.chart.dark_sum_paid', { n: darkData.summary.paid })}</span>`);
  dkMeta.innerHTML = dkMetaBits.join('');
  dkHead.appendChild(dkMeta);
  darkCard.appendChild(dkHead);

  const actorLinkHtml = (aId) => {
    const disp = getChartActorDisplay(aId);
    const isGone = aId !== 'pc' && Boolean(saveData.men?.[aId]?.gone);
    const jumpKey = aId === 'pc' ? 'pc' : `man:${aId}`;
    return isGone
      ? `<span style="color:#7f849c;">${chartEsc(disp)}</span>`
      : `<span class="char-link" onclick="jumpToCharacter('${jumpKey}')">${chartEsc(disp)}</span>`;
  };

  if (darkData.rows.length === 0) {
    const emptyEl = document.createElement('div');
    emptyEl.className = 'chart-preg-empty-bar';
    emptyEl.style.marginBottom = '0';
    emptyEl.textContent = L('ov.chart.dark_empty');
    darkCard.appendChild(emptyEl);
  } else {
    const tbl = document.createElement('table');
    tbl.className = 'rel-table chart-dark-table';
    tbl.innerHTML = `<thead><tr>
      <th>${L('ov.status.th_char')}</th>
      <th>${L('ov.chart.dark_th_unaware')}</th>
      <th>${L('ov.chart.dark_th_forced')}</th>
      <th>${L('ov.chart.dark_th_cheat')}</th>
      <th>${L('ov.chart.dark_th_paid')}</th>
    </tr></thead>`;
    const tbody = document.createElement('tbody');

    darkData.rows.forEach(r => {
      const tr = document.createElement('tr');
      const hName = getHeroineName(r.hKey, true);

      // 1. 無意識侵犯與知情落差
      let unawHtml = `<span class="ov-val-muted">—</span>`;
      if (r.unawareAndGap.actors.length > 0) {
        const scopeBadge = r.unawareAndGap.actorCount === 1
          ? `<span class="mini-tag warn">${L('ov.chart.dark_single_actor')}</span>`
          : `<span class="mini-tag warn">${L('ov.chart.dark_multi_actor', { n: r.unawareAndGap.actorCount })}</span>`;
        const items = r.unawareAndGap.actors.map(a => {
          const how = [];
          if (a.sleep > 0) how.push(L('ov.chart.nc_sleep', { n: a.sleep }));
          if (a.drunk > 0) how.push(L('ov.chart.nc_drunk', { n: a.drunk }));
          const gaps = [];
          if (a.sexGap > 0) gaps.push(L('ov.chart.dark_gap_sex', { n: a.sexGap }));
          if (a.creampieGap > 0) gaps.push(L('ov.chart.dark_gap_cr', { n: a.creampieGap }));
          if (a.orgasmsGap > 0) gaps.push(L('ov.chart.dark_gap_org', { n: a.orgasmsGap }));
          if (a.togetherGap > 0) gaps.push(L('ov.chart.dark_gap_tog', { n: a.togetherGap }));
          const gapLine = gaps.length > 0 ? `<div class="chart-eff-sub">${L('ov.chart.dark_gap_prefix')}：${chartEsc(gaps.join(' · '))}</div>` : '';
          return `<div class="chart-dark-entry">${actorLinkHtml(a.actorId)} <span class="chart-noncon-tag">${chartEsc(how.join(' · ') || L('ov.chart.nc_unaware', { n: a.unawareTotal }))}</span>${gapLine}</div>`;
        }).join('');
        unawHtml = `<div class="chart-dark-cell-head">${scopeBadge}</div>${items}`;
      }

      // 2. 強迫與脅迫壓制
      let forcedHtml = `<span class="ov-val-muted">—</span>`;
      if (r.forcedAndCoerced.actors.length > 0) {
        const scopeBadge = r.forcedAndCoerced.actorCount === 1
          ? `<span class="mini-tag warn">${L('ov.chart.dark_single_actor')}</span>`
          : `<span class="mini-tag warn">${L('ov.chart.dark_multi_actor', { n: r.forcedAndCoerced.actorCount })}</span>`;
        const items = r.forcedAndCoerced.actors.map(a => {
          const bits = [];
          if (a.forced > 0) bits.push(`<span class="mini-tag warn">${L('ov.chart.nc_forced', { n: a.forced })}</span>`);
          if (a.isCoerced || a.isSubmit) bits.push(`<span class="rel-badge chart-rel-badge rel-${a.relation}">${chartEsc(REL_LABELS[a.relation] || a.relation)}</span>`);
          return `<div class="chart-dark-entry">${actorLinkHtml(a.actorId)} ${bits.join(' ')}</div>`;
        }).join('');
        forcedHtml = `<div class="chart-dark-cell-head">${scopeBadge}</div>${items}`;
      }

      // 3. 偷情出軌對象拆解
      let cheatHtml = `<span class="ov-val-muted">—</span>`;
      if (r.cheating.actors.length > 0) {
        const scopeBadge = r.cheating.actorCount === 1
          ? `<span class="mini-tag info">${L('ov.chart.dark_cheat_single', { t: r.cheating.total })}</span>`
          : `<span class="mini-tag warn">${L('ov.chart.dark_cheat_multi', { t: r.cheating.total, n: r.cheating.actorCount })}</span>`;
        const items = r.cheating.actors.map(a =>
          `<div class="chart-dark-entry">${actorLinkHtml(a.actorId)} <strong>${a.count}</strong> <span class="ov-val-muted">(${a.pct}%)</span></div>`
        ).join('');
        cheatHtml = `<div class="chart-dark-cell-head">${scopeBadge}</div>${items}`;
      }

      // 4. 金錢交易與違約
      let paidHtml = `<span class="ov-val-muted">—</span>`;
      if (r.paidAndDeception.actors.length > 0) {
        const items = r.paidAndDeception.actors.map(a => {
          const tags = [];
          if (a.paid > 0) tags.push(`<span class="mini-tag">${L('ov.chart.dark_paid_fmt', { n: a.paid })}</span>`);
          if (a.outsidePromised > 0) tags.push(`<span class="mini-tag" data-ctip-title="${chartEsc(L('ov.chart.dark_outside_prom'))}" data-ctip-body="${chartEsc(L('ov.chart.dark_outside_prom_tip'))}">${L('ov.chart.dark_outside_prom_n', { n: a.outsidePromised })}</span>`);
          if (a.holedRecent > 0) tags.push(`<span class="mini-tag warn">${L('ov.chart.dark_holed_fmt', { n: a.holedRecent })}</span>`);
          return `<div class="chart-dark-entry">${actorLinkHtml(a.actorId)} ${tags.join(' ')}</div>`;
        }).join('');
        paidHtml = items;
      }

      tr.innerHTML = `
        <td><span class="char-link ${getHeroColorClass(r.hKey)}" onclick="jumpToCharacter('hero:${r.hKey}')">${chartEsc(hName)}</span></td>
        <td style="text-align:left; vertical-align:top;">${unawHtml}</td>
        <td style="text-align:left; vertical-align:top;">${forcedHtml}</td>
        <td style="text-align:left; vertical-align:top;">${cheatHtml}</td>
        <td style="text-align:left; vertical-align:top;">${paidHtml}</td>
      `;
      tbody.appendChild(tr);
    });
    tbl.appendChild(tbody);
    bindChartBodyTips(tbl, showTip, moveTip, hideTip);
    darkCard.appendChild(tbl);
  }
  host.appendChild(darkCard);
}
