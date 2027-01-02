// === 主分頁「📊 總覽與戰況」（tab_overview_charts_body.js）：視角 2 🤰 血統、風險與暗面（懷孕預測與子嗣・危險日避孕風險・部位開發矩陣・暗面追兇歸因） ===
// 依賴：AnalyticsEngine (js/logic/analytics_engine.js) 與 tab_overview_charts.js 提供的共用輔助函式。

let chartDangerScope = '7d';        // '7d' (近 7 日 / 受孕窗口) | 'all' (全生涯累計)
let chartDangerView = 'actors';     // 'actors' (男方避孕習慣) | 'pairs_logged' (既有危險日紀錄) | 'pairs_potential' (全場潛在高危預警)
let chartBloodlineGroupBy = 'father'; // 'father' (依生父) | 'mother' (依生母)
let chartPartsSortKey = 'default';  // 'default' | 'mouth' | 'breast' | 'pussy' | 'total' | 'sens'
let chartPartsSortDir = 'desc';     // 'desc' | 'asc'

function formatChartDangerLogSummary(logs) {
  if (!Array.isArray(logs) || logs.length === 0) return '';
  const byActorDay = new Map();
  logs.forEach(dl => {
    const way = dl.way || 'inside';
    const k = `${dl.actor}|${dl.day}|${dl.aware ? 1 : 0}|${way}`;
    if (!byActorDay.has(k)) {
      byActorDay.set(k, { actor: dl.actor, day: dl.day, aware: Boolean(dl.aware), way, count: 0 });
    }
    byActorDay.get(k).count++;
  });
  return [...byActorDay.values()]
    .sort((a, b) => b.day - a.day || b.count - a.count)
    .map(item => {
      const aName = getChartActorDisplay(item.actor);
      const cntTxt = item.count > 1 ? `×${item.count}` : '';
      const tags = [];
      if (item.way === 'outside') tags.push(L('ov.chart.danger_th_outside'));
      if (!item.aware) tags.push(L('ov.chart.preg_log_unaware'));
      const tagTxt = tags.length > 0 ? `(${tags.join('·')})` : '';
      return `${aName} D${item.day}${cntTxt}${tagTxt}`;
    })
    .join(' ／ ');
}

// ------------------------------------------
// 1. 🤰 懷孕預測與子嗣血統戰報
// ------------------------------------------
function _renderBodyPregnancyCard(host, { hKeys, blood, rerender }) {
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
      const bd = Number(info.birthDays) || 14;
      const awareDay = Number(info.awareDay) || Math.max(1, Math.ceil(bd / 2));
      const hasBelly = info.hasBelly !== undefined ? Boolean(info.hasBelly) : Boolean(info.known || info.days >= awareDay);
      const pct = Math.min(100, Math.round((info.days / bd) * 100));

      const isAlert = info.predictionStatus === 'known_mismatch' ||
        info.predictionStatus === 'likely_mismatch' ||
        info.predictionStatus === 'likely_unknown';

      const box = document.createElement('div');
      box.className = `chart-preg-box is-preg ${isAlert ? 'is-alert' : ''}`;

      const statusMeta = {
        known_match:      { cls: 'is-ok',   lbl: L('ov.chart.preg_st_known_ok'),   tip: L('ov.chart.preg_st_known_ok_tip') },
        known_mismatch:   { cls: 'is-warn', lbl: L('ov.chart.preg_mismatch'),      tip: L('ov.chart.preg_st_known_mis_tip') },
        likely_match:     { cls: 'is-info', lbl: L('ov.chart.preg_st_likely_ok'),  tip: L('ov.chart.preg_st_likely_ok_tip', { aware: awareDay }) },
        likely_mismatch:  { cls: 'is-warn', lbl: L('ov.chart.preg_st_likely_mis'), tip: L('ov.chart.preg_st_likely_mis_tip') },
        likely_ambiguous: { cls: 'is-info', lbl: L('ov.chart.preg_st_likely_amb'), tip: L('ov.chart.preg_st_likely_amb_tip') },
        likely_unknown:   { cls: 'is-warn', lbl: L('ov.chart.preg_st_likely_unk'), tip: L('ov.chart.preg_st_likely_unk_tip') }
      }[info.predictionStatus] || { cls: 'is-muted', lbl: L('ov.chart.preg_unaware'), tip: '' };

      const evLines = [];
      if (statusMeta.tip) evLines.push(`<div>${escapeHtml(statusMeta.tip)}</div>`);
      if (info.primaryWindowLogs.length > 0) {
        evLines.push(`<div style="margin-top:4px; color:#a6e3a1;">${escapeHtml(L('ov.chart.preg_ev_primary'))}：${escapeHtml(formatChartDangerLogSummary(info.primaryWindowLogs))}</div>`);
      }
      if (info.secondaryWindowLogs.length > 0) {
        evLines.push(`<div style="margin-top:3px; color:#89dceb;">${escapeHtml(L('ov.chart.preg_ev_secondary'))}：${escapeHtml(formatChartDangerLogSummary(info.secondaryWindowLogs))}</div>`);
      }
      if (info.unawareWindowLogs.length > 0) {
        evLines.push(`<div style="margin-top:3px; color:#f38ba8;">${escapeHtml(L('ov.chart.preg_ev_unaware'))}：${escapeHtml(formatChartDangerLogSummary(info.unawareWindowLogs))}</div>`);
      }

      const head = document.createElement('div');
      head.className = 'chart-preg-head';
      head.innerHTML = `
        <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
          <span class="char-link ${getHeroColorClass(info.hKey)}" role="button" tabindex="0" data-jump-char="hero:${escapeHtml(info.hKey)}">${escapeHtml(hName)}</span>
          <span class="mini-tag">${escapeHtml(fertLbl)}</span>
          ${hasMilk ? `<span class="mini-tag">${escapeHtml(L('hero.talent.acq.milk'))}</span>` : ''}
          ${info.ovulAssisted ? `<span class="chart-drug-tag" data-ctip-title="${escapeHtml(L('ov.chart.preg_ovul_tag'))}" data-ctip-body="${escapeHtml(L('ov.chart.preg_ovul_tip', { aware: awareDay }))}">${escapeHtml(L('ov.chart.preg_ovul_tag'))}</span>` : ''}
          ${info.hasAphro ? `<span class="chart-drug-tag is-aphro">${escapeHtml(L('ov.chart.rf_aphro'))}</span>` : ''}
        </div>
        <span class="chart-preg-status ${statusMeta.cls}" data-ctip-title="${escapeHtml(`${hName}｜${statusMeta.lbl}`)}" data-ctip-badge="Day ${escapeHtml(info.conceivedDay || '?')}" data-ctip-html="1" data-ctip-body="${escapeHtml(evLines.join(''))}">${escapeHtml(statusMeta.lbl)}</span>
      `;
      box.appendChild(head);

      const progRow = document.createElement('div');
      progRow.className = 'chart-preg-prog-row';
      const cDayTxt = info.conceivedDay > 0 ? L('ov.chart.preg_cday_fmt', { d: info.conceivedDay }) : '';
      const progDynLoc = L('ov.chart.preg_days_prog_dyn', { d: info.days, total: bd });
      const progTxt = (progDynLoc && progDynLoc !== 'ov.chart.preg_days_prog_dyn')
        ? progDynLoc
        : (bd === 14 ? L('ov.chart.preg_days_prog', { d: info.days }) : `懷孕 ${info.days} / ${bd} 天`);
      const stageIcon = hasBelly ? '🤰' : '🌱';
      progRow.innerHTML = `
        <strong>${stageIcon} ${escapeHtml(progTxt)}</strong>
        <span class="ov-val-muted">${cDayTxt}${cDayTxt ? ' · ' : ''}${pct}%</span>
      `;
      box.appendChild(progRow);

      const bar = document.createElement('div');
      bar.className = 'chart-best-bar-wrap';
      bar.style.marginBottom = '7px';
      const barColor = isAlert ? '#f38ba8' : (hasBelly ? '#cba6f7' : '#94e2d5');
      bar.innerHTML = `<div class="chart-best-bar-fill" style="width:${pct}%; background:${barColor};"></div>`;
      box.appendChild(bar);

      const byDisp = info.by ? getChartActorDisplay(info.by) : L('common.unknown');
      const fathers = document.createElement('div');
      fathers.className = 'chart-preg-meta';

      let secondLine = '';
      if (info.known) {
        const belDisp = info.believes ? getChartActorDisplay(info.believes) : L('common.unknown');
        const belCol = info.predictionStatus === 'known_mismatch' ? '#f38ba8' : '#a6e3a1';
        secondLine = `<div>${L('char.hero.preg_believes')}：<strong style="color:${belCol};">${escapeHtml(belDisp)}</strong></div>`;
      } else {
        const primNames = info.predictedPrimary.map(a => getChartActorDisplay(a));
        const secNames = info.predictedSecondary.map(a => getChartActorDisplay(a));
        const predMain = primNames.length > 0
          ? primNames.join(' / ')
          : (secNames.length > 0 ? secNames.join(' / ') : L('ov.chart.preg_pred_none'));
        const predCol = (info.predictionStatus === 'likely_mismatch' || info.predictionStatus === 'likely_unknown')
          ? '#f38ba8'
          : (info.predictionStatus === 'likely_match' ? '#a6e3a1' : '#f9e2af');
        secondLine = `<div>${L('ov.chart.preg_pred_lbl')}：<strong style="color:${predCol};">${escapeHtml(predMain)}</strong></div>`;
        if (primNames.length > 0 && secNames.length > 0) {
          secondLine += `<div class="chart-eff-sub">${L('ov.chart.preg_pred_sec_lbl')}：${escapeHtml(secNames.join(' / '))}</div>`;
        }
      }

      const candList = Array.isArray(info.candidates) ? info.candidates.filter(Boolean) : [];
      const candLine = (info.known && candList.length > 0 && (!info.believes || info.believes === 'unknown'))
        ? `<div class="chart-eff-sub">${L('ov.chart.preg_candidates_lbl')}：${escapeHtml(candList.map(a => getChartActorDisplay(a)).join(' / '))}</div>`
        : '';
      const unawLine = info.unawareWindowLogs.length > 0
        ? `<div class="chart-eff-sub" style="color:#f38ba8;">${escapeHtml(L('ov.chart.preg_unaw_note', { n: info.unawareWindowLogs.length, list: formatChartDangerLogSummary(info.unawareWindowLogs) }))}</div>`
        : '';

      fathers.innerHTML = `
        <div>${L('char.hero.preg_by')}：<strong>${escapeHtml(byDisp)}</strong></div>
        ${secondLine}
        ${candLine}
        ${info.raisedBy ? `<div>${L('char.hero.preg_raised_by')}：<strong>${escapeHtml(getChartActorDisplay(info.raisedBy))}</strong></div>` : ''}
        ${unawLine}
      `;
      box.appendChild(fathers);

      const flagBits = [];
      const bellyBadgeKey = hasBelly ? 'preg.stage.belly_badge' : 'preg.stage.early_badge';
      const bellyTipKey = hasBelly ? 'preg.stage.belly_tip' : 'preg.stage.early_tip';
      const bellyBadgeLoc = L(bellyBadgeKey);
      const bellyBadgeTxt = (bellyBadgeLoc && bellyBadgeLoc !== bellyBadgeKey)
        ? bellyBadgeLoc
        : (hasBelly ? '🤰 已顯懷（孕肚）' : '🌱 初期（尚無孕肚）');
      const bellyTipLoc = L(bellyTipKey, { aware: awareDay, total: bd });
      const bellyTipTxt = (bellyTipLoc && bellyTipLoc !== bellyTipKey)
        ? bellyTipLoc
        : (hasBelly ? `已顯懷（孕肚 · 週期 ${bd} 天）` : `初期未顯懷（尚無孕肚 · 第 ${awareDay} 天起顯懷並察覺）`);
      flagBits.push(`<span class="mini-tag preg-belly-tag ${hasBelly ? 'is-belly' : 'is-early'}" title="${escapeHtml(bellyTipTxt)}">${escapeHtml(bellyBadgeTxt)}</span>`);
      if (!info.known) flagBits.push(`<span class="mini-tag">${L('ov.chart.preg_unaware')}</span>`);
      if (info.known) flagBits.push(`<span class="mini-tag info">${L('hero.preg.known')}</span>`);
      if (info.reveal) flagBits.push(`<span class="mini-tag warn">${L('hero.preg.reveal')}</span>`);
      if (info.told) flagBits.push(`<span class="mini-tag info">${L('hero.preg.told')}</span>`);
      if (info.thought) flagBits.push(`<span class="mini-tag info">${L('hero.preg.thought')}</span>`);
      if (info.denied) flagBits.push(`<span class="mini-tag warn">${L('hero.preg.denied')}</span>`);
      if (info.alone) flagBits.push(`<span class="mini-tag warn" data-ctip-title="${escapeHtml(L('hero.preg.alone'))}" data-ctip-body="${escapeHtml(L('hero.preg.alone.tip'))}">${L('hero.preg.alone')}</span>`);
      if (info.puzzled) flagBits.push(`<span class="mini-tag">${L('hero.preg.puzzled')}</span>`);
      if (info.forced) flagBits.push(`<span class="mini-tag warn">${L('hero.preg.forced')}</span>`);
      if (info.conceivedHow === 'drunk') flagBits.push(`<span class="mini-tag warn">${escapeHtml(L('ov.chart.preg_how_drunk'))}</span>`);
      else if (info.conceivedHow === 'forced' && !info.forced) flagBits.push(`<span class="mini-tag warn">${escapeHtml(L('ov.chart.preg_how_forced'))}</span>`);
      if (info.manLover?.hide && info.manLover.man) {
        flagBits.push(`<span class="mini-tag warn">${escapeHtml(L('ov.chart.preg_man_hide', { who: getShortActorLabel(info.manLover.man) }))}</span>`);
      }
      if (info.manAcceptsChild) {
        flagBits.push(`<span class="mini-tag info">${escapeHtml(L('ov.chart.preg_man_accept'))}</span>`);
      }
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
    if (info?.hasOvul) dBits.push(`<span class="chart-drug-tag">${escapeHtml(L('ov.chart.rf_ovul'))}</span>`);
    if (info?.hasAphro) dBits.push(`<span class="chart-drug-tag is-aphro">${escapeHtml(L('ov.chart.rf_aphro'))}</span>`);
    return dBits.length > 0 ? ` ${dBits.join(' ')}` : '';
  };

  if (blood.atRiskHeroines.length > 0) {
    const riskStrip = document.createElement('div');
    riskStrip.className = 'chart-preg-risk-strip';
    const items = blood.atRiskHeroines.map(info => {
      const hName = getHeroineName(info.hKey, true);
      const sumTxt = formatChartDangerLogSummary(info.recent7dInsideLogs);
      return `<span class="chart-risk-chip"><span class="char-link ${getHeroColorClass(info.hKey)}" role="button" tabindex="0" data-jump-char="hero:${escapeHtml(info.hKey)}">${escapeHtml(hName)}</span>${fmtHeroDrugChips(info)}：${escapeHtml(sumTxt)}</span>`;
    }).join('');
    riskStrip.innerHTML = `<strong>${L('ov.chart.preg_at_risk_lbl')}</strong><div class="chart-risk-list">${items}</div>`;
    pregCard.appendChild(riskStrip);
  }

  if ((blood.druggedCalmHeroines || []).length > 0) {
    const drugStrip = document.createElement('div');
    drugStrip.className = 'chart-preg-risk-strip is-drug';
    const items = blood.druggedCalmHeroines.map(info => {
      const hName = getHeroineName(info.hKey, true);
      return `<span class="chart-risk-chip"><span class="char-link ${getHeroColorClass(info.hKey)}" role="button" tabindex="0" data-jump-char="hero:${escapeHtml(info.hKey)}">${escapeHtml(hName)}</span>${fmtHeroDrugChips(info)}</span>`;
    }).join('');
    drugStrip.innerHTML = `<strong>${L('ov.chart.preg_drugged_lbl')}</strong><div class="chart-risk-list">${items}</div>`;
    pregCard.appendChild(drugStrip);
  }

  const calmHeroines = hKeys.filter(k => {
    const info = blood.perHeroine[k];
    return info && !info.isPreg && info.recent7dInsideLogs.length === 0 && !info.hasOvul && !info.hasAphro;
  });
  if (calmHeroines.length > 0) {
    const calmRow = document.createElement('div');
    calmRow.className = 'chart-preg-calm-row';
    const names = calmHeroines.map(k => `<span class="char-link ${getHeroColorClass(k)}" role="button" tabindex="0" data-jump-char="hero:${escapeHtml(k)}">${escapeHtml(getHeroineName(k, true))}</span>`).join('、');
    calmRow.innerHTML = `${L('ov.chart.preg_calm_summary', { n: calmHeroines.length })}：${names}`;
    pregCard.appendChild(calmRow);
  }

  // 歷史子嗣血統版圖條（支援 👨 依生父 ⇄ 👩 依生母 切換）
  const isMotherView = chartBloodlineGroupBy === 'mother';
  const bloodBar = document.createElement('div');
  bloodBar.className = 'chart-blood-pane';
  const bBarHead = document.createElement('div');
  bBarHead.className = 'chart-blood-pane-head';

  const bTitle = document.createElement('strong');
  bTitle.textContent = isMotherView ? L('ov.chart.preg_bloodline_mother') : L('ov.chart.preg_bloodline');
  bBarHead.appendChild(bTitle);

  const bHeadRight = document.createElement('div');
  bHeadRight.style.cssText = 'display:flex; align-items:center; gap:8px; flex-wrap:wrap;';

  const bSeg = document.createElement('div');
  bSeg.className = 'ov-seg-group';
  [
    { id: 'father', label: L('ov.chart.blood_by_father') },
    { id: 'mother', label: L('ov.chart.blood_by_mother') }
  ].forEach(opt => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `ov-seg-btn ${chartBloodlineGroupBy === opt.id ? 'active' : ''}`;
    btn.textContent = opt.label;
    btn.onclick = () => {
      if (chartBloodlineGroupBy === opt.id) return;
      chartBloodlineGroupBy = opt.id;
      rerender();
    };
    bSeg.appendChild(btn);
  });
  bHeadRight.appendChild(bSeg);

  const bTotalSpan = document.createElement('span');
  bTotalSpan.className = 'ov-val-muted';
  bTotalSpan.style.fontSize = 'max(12px,0.76rem)';
  bTotalSpan.textContent = L('ov.chart.kpi_children_sub', { n: blood.totalChildren });
  bHeadRight.appendChild(bTotalSpan);

  bBarHead.appendChild(bHeadRight);
  bloodBar.appendChild(bBarHead);

  if (blood.totalChildren === 0) {
    const emptyBlood = document.createElement('div');
    emptyBlood.className = 'ov-val-muted';
    emptyBlood.style.fontSize = 'max(12.5px,0.79rem)';
    emptyBlood.textContent = L('ov.chart.blood_no_children');
    bloodBar.appendChild(emptyBlood);
  } else if (isMotherView) {
    const heroOrder = new Map(hKeys.map((k, i) => [k, i]));
    const motherEntries = Object.entries(blood.childrenByMother || {})
      .sort((a, b) => b[1].length - a[1].length || ((heroOrder.get(a[0]) ?? 99) - (heroOrder.get(b[0]) ?? 99)));
    const cList = document.createElement('div');
    cList.className = 'chart-blood-list';
    motherEntries.forEach(([mKey, kids]) => {
      const mName = getHeroineName(mKey, true);
      const mHtml = saveData?.heroines?.[mKey]
        ? `<span class="char-link ${getHeroColorClass(mKey)}" role="button" tabindex="0" data-jump-char="hero:${escapeHtml(mKey)}">${escapeHtml(mName)}</span>`
        : `<strong>${escapeHtml(mName)}</strong>`;
      const distinctFathers = new Set(kids.map(k => k.father || 'unknown')).size;
      const fatherCntBadge = distinctFathers >= 2
        ? ` <span class="ov-val-muted" style="font-size:0.86em;">(${escapeHtml(L('ov.chart.blood_fathers_n', { n: distinctFathers }))})</span>`
        : '';

      const kidChips = [...kids]
        .sort((a, b) => a.day - b.day)
        .map(k => {
          const fId = k.father || 'unknown';
          const fDisp = fId === 'unknown' ? L('common.unknown') : getChartActorDisplay(fId);
          const fShort = fId === 'unknown' ? L('common.unknown') : getShortActorLabel(fId);
          const raisedNote = (k.raisedBy && k.raisedBy !== fId)
            ? ` · ${L('ov.chart.blood_raised_by', { who: getShortActorLabel(k.raisedBy) })}`
            : '';
          if (k.mismatch) {
            const belShort = k.believes === 'unknown' ? L('common.unknown') : getShortActorLabel(k.believes);
            const tipBody = L('ov.chart.blood_believes_tip', {
              father: fDisp,
              bel: k.believes === 'unknown' ? L('common.unknown') : getChartActorDisplay(k.believes)
            });
            return `<span class="mini-tag warn" data-ctip-title="${escapeHtml(`${mName} · D${k.day || '?'}`)}" data-ctip-body="${escapeHtml(tipBody)}">${escapeHtml(fShort)} D${k.day || '?'} · ⚠️ ${escapeHtml(L('ov.chart.blood_believes_mis', { who: belShort }))}${escapeHtml(raisedNote)}</span>`;
          }
          return `<span class="mini-tag">${escapeHtml(fShort)} D${k.day || '?'}${escapeHtml(raisedNote)}</span>`;
        })
        .join('');

      const row = document.createElement('div');
      row.className = 'chart-blood-row';
      row.innerHTML = `
        <div class="chart-blood-row-top">
          <span>${mHtml}${fatherCntBadge}</span>
          <strong style="color:#89dceb;">×${kids.length}</strong>
        </div>
        <div class="mini-tag-list" style="justify-content:flex-start; margin-top:4px;">${kidChips}</div>
      `;
      cList.appendChild(row);
    });
    bloodBar.appendChild(cList);
  } else {
    const fatherEntries = Object.entries(blood.childrenByFather || {}).sort((a, b) => b[1].length - a[1].length);
    const cList = document.createElement('div');
    cList.className = 'chart-blood-list';
    fatherEntries.forEach(([fId, kids]) => {
      const fDisp = fId === 'unknown' ? L('common.unknown') : getChartActorDisplay(fId);
      const jumpKey = fId === 'pc' ? 'pc' : `man:${fId}`;
      const fHtml = (fId !== 'unknown' && isChartActorJumpable(fId))
        ? `<span class="char-link" role="button" tabindex="0" data-jump-char="${escapeHtml(jumpKey)}">${escapeHtml(fDisp)}</span>`
        : `<strong>${escapeHtml(fDisp)}</strong>`;

      const kidChips = [...kids]
        .sort((a, b) => a.day - b.day)
        .map(k => {
          const mName = getHeroineName(k.hKey, true);
          const raisedNote = (k.raisedBy && k.raisedBy !== fId)
            ? ` · ${L('ov.chart.blood_raised_by', { who: getShortActorLabel(k.raisedBy) })}`
            : '';
          if (k.mismatch) {
            const belShort = k.believes === 'unknown' ? L('common.unknown') : getShortActorLabel(k.believes);
            const tipBody = L('ov.chart.blood_believes_tip', {
              father: fDisp,
              bel: k.believes === 'unknown' ? L('common.unknown') : getChartActorDisplay(k.believes)
            });
            return `<span class="mini-tag warn ${getHeroColorClass(k.hKey)}" data-ctip-title="${escapeHtml(mName)}" data-ctip-body="${escapeHtml(tipBody)}">${escapeHtml(mName)} D${k.day || '?'} · ⚠️ ${escapeHtml(L('ov.chart.blood_believes_mis', { who: belShort }))}${escapeHtml(raisedNote)}</span>`;
          }
          return `<span class="mini-tag ${getHeroColorClass(k.hKey)}">${escapeHtml(mName)} D${k.day || '?'}${escapeHtml(raisedNote)}</span>`;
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
  bindChartTips(pregCard);
  host.appendChild(pregCard);
}

// ------------------------------------------
// 2. 🩸 危險日避孕習慣與致孕風險剖析
// ------------------------------------------
function _renderBodyDangerActorsTable(dangerCard, danger) {
  if (danger.actorProfiles.length === 0) {
    const emptyEl = document.createElement('div');
    emptyEl.className = 'ov-val-muted';
    emptyEl.style.cssText = 'font-size:max(13px,0.82rem); padding:8px 4px;';
    emptyEl.textContent = L('ov.chart.no_record');
    dangerCard.appendChild(emptyEl);
    return;
  }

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
    const jumpKey = ap.actorId === 'pc' ? 'pc' : `man:${ap.actorId}`;
    const nameHtml = isChartActorJumpable(ap.actorId)
      ? `<span class="char-link" role="button" tabindex="0" data-jump-char="${escapeHtml(jumpKey)}">${escapeHtml(aDisp)}</span>`
      : `<span style="color:#7f849c;">${escapeHtml(aDisp)}</span>`;

    const potentTag = ap.potent
      ? ` <span class="mini-tag warn" data-ctip-title="${escapeHtml(L('man.talent.potent'))}" data-ctip-body="${escapeHtml(L('man.talent.potent.desc'))}">${escapeHtml(L('man.talent.potent'))}</span>`
      : '';
    const staminaTag = ap.staminaBoost
      ? ` <span class="chart-drug-tag" data-ctip-title="${escapeHtml(L('item.stamina'))}" data-ctip-body="${escapeHtml(L('ov.chart.arena_stamina_tip'))}">${escapeHtml(L('ov.chart.danger_stamina_badge'))}</span>`
      : '';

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
        return `<span class="mini-tag ${cls} ${getHeroColorClass(it.hKey)}">${escapeHtml(hName)} ×${it.count}${escapeHtml(exStr)}</span>`;
      }).join('');
      insideHtml = `<strong style="color:#f38ba8;">${ap.inside}</strong> <span class="ov-val-muted">(${Math.round(ap.insideRate * 100)}%)</span><div class="mini-tag-list" style="justify-content:flex-start; margin-top:4px;">${chips}</div>`;
    }

    const fmtSimpleMap = (cnt, obj, col) => {
      if (cnt <= 0) return `<span class="ov-val-muted">0</span>`;
      const sub = Object.entries(obj || {})
        .sort((a, b) => b[1] - a[1])
        .map(([hk, n]) => `${getHeroineName(hk, true)} ×${n}`)
        .join(' · ');
      return `<strong style="color:${col};">${cnt}</strong><div class="chart-eff-sub">${escapeHtml(sub)}</div>`;
    };

    const pTags = [];
    const tagLbl = L(`ov.chart.danger_tag_${ap.behaviorTag}`);
    const tagTip = L(`ov.chart.danger_tag_${ap.behaviorTag}_tip`);
    const isWarnTag = ap.behaviorTag === 'unaware_risk' || ap.behaviorTag === 'nonlover_risk' || ap.behaviorTag === 'raw_inside';
    const isOkTag = ap.behaviorTag === 'condom_pref' || ap.behaviorTag === 'pullout_pref' || ap.behaviorTag === 'cautious';
    pTags.push(`<span class="chart-preg-status ${isWarnTag ? 'is-warn' : (isOkTag ? 'is-ok' : 'is-info')}" data-ctip-title="${escapeHtml(tagLbl)}" data-ctip-body="${escapeHtml(tagTip)}">${escapeHtml(tagLbl)}</span>`);

    if (ap.unawareInside > 0) {
      pTags.push(`<span class="chart-noncon-tag">${L('ov.chart.danger_unaw_badge', { u: ap.unawareInside })}</span>`);
    }
    if (ap.holedRecent > 0) {
      pTags.push(`<span class="mini-tag warn">${L('ov.chart.dark_holed_fmt', { n: ap.holedRecent })}</span>`);
    }
    if (ap.outsidePromisedTotal > 0) {
      pTags.push(`<span class="mini-tag" data-ctip-title="${escapeHtml(L('ov.chart.dark_outside_prom'))}" data-ctip-body="${escapeHtml(L('ov.chart.dark_outside_prom_tip'))}">${L('ov.chart.dark_outside_prom_n', { n: ap.outsidePromisedTotal })}</span>`);
    }

    tr.innerHTML = `
      <td style="text-align:left; padding-left:10px;">${nameHtml}${potentTag}${staminaTag}</td>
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

function _renderBodyDangerPairsTable(dangerCard, danger, isPotMode) {
  const pairList = isPotMode ? (danger.potentialRiskPairs || []) : (danger.riskPairs || []);

  if (isPotMode) {
    const potHint = document.createElement('div');
    potHint.className = 'chart-pair-subhint';
    potHint.innerHTML = `<div>${escapeHtml(L('ov.chart.danger_potential_hint'))}</div>`;
    dangerCard.appendChild(potHint);
  }

  if (pairList.length === 0) {
    const emptyEl = document.createElement('div');
    emptyEl.className = 'ov-val-muted';
    emptyEl.style.cssText = 'font-size:max(13px,0.82rem); padding:8px 4px;';
    emptyEl.textContent = isPotMode ? L('ov.chart.danger_potential_empty') : L('ov.chart.no_record');
    dangerCard.appendChild(emptyEl);
    return;
  }

  const tbl = document.createElement('table');
  tbl.className = 'rel-table';
  tbl.innerHTML = `<thead><tr>
    <th>${L('ov.status.th_char')}</th>
    <th>${L('intimacy.sex.th_actor')}</th>
    <th>${L('ov.chart.danger_pair_th_tier')}</th>
    <th>${isPotMode ? L('ov.chart.danger_pair_th_state') : L('ov.chart.danger_pair_th_ways')}</th>
    <th>${L('ov.chart.danger_pair_th_cond')}</th>
  </tr></thead>`;
  const tbody = document.createElement('tbody');

  const fmtFactorText = (f) => (
    f.params ? L(`ov.chart.rf_${f.code}`, f.params) : L(`ov.chart.rf_${f.code}`)
  );

  const buildRiskTipBody = (pr) => {
    const pos = (pr.factors || []).filter(f => f.polarity === 'pos');
    const neg = (pr.factors || []).filter(f => f.polarity === 'neg');
    const parts = [];
    if (pos.length > 0) {
      parts.push(`<div><strong style="color:#f38ba8;">▲ ${escapeHtml(L('ov.chart.danger_tip_pos'))}：</strong>${pos.map(f => escapeHtml(fmtFactorText(f))).join(' · ')}</div>`);
    }
    if (neg.length > 0) {
      parts.push(`<div style="margin-top:3px;"><strong style="color:#a6e3a1;">▼ ${escapeHtml(L('ov.chart.danger_tip_neg'))}：</strong>${neg.map(f => escapeHtml(fmtFactorText(f))).join(' · ')}</div>`);
    }
    parts.push(`<div class="ov-val-muted" style="margin-top:4px;">${escapeHtml(L('ov.chart.danger_tip_basis'))}</div>`);
    return parts.join('');
  };

  const renderFactorChip = (f) => {
    const txt = escapeHtml(fmtFactorText(f));
    if (f.code === 'aphro') return `<span class="chart-drug-tag is-aphro">${txt}</span>`;
    if (
      f.code === 'ovul' || f.code === 'sleep_drug' || f.code === 'stamina_boost' ||
      f.code === 'hypno_active' || f.code === 'perc_cycle_safe' || f.code === 'perc_innocent' || f.code === 'perc_lover' ||
      f.code === 'sug_creampie_ok' || f.code === 'sug_persona' || f.code === 'sug_routine' || f.code === 'sug_seek'
    ) {
      return `<span class="chart-drug-tag">${txt}</span>`;
    }
    if (f.code === 'night_raid' || f.code === 'force_approach' || f.code === 'threat_approach' || f.code === 'unaware_in' || f.code === 'danger_today' || f.code === 'man_steer') return `<span class="chart-noncon-tag">${txt}</span>`;
    if (f.polarity === 'neg') return `<span class="chart-buf-tag">${txt}</span>`;
    if (f.code === 'dev_mid' || f.code === 'aff_high' || f.code === 'body_approach' || f.code === 'danger_soon') {
      return `<span class="mini-tag info">${txt}</span>`;
    }
    return `<span class="mini-tag warn">${txt}</span>`;
  };

  pairList.forEach(pr => {
    const tr = document.createElement('tr');
    const hName = getHeroineName(pr.hKey, true);
    const aDisp = getChartActorDisplay(pr.actorId);
    const jumpKey = pr.actorId === 'pc' ? 'pc' : `man:${pr.actorId}`;
    const actorHtml = isChartActorJumpable(pr.actorId)
      ? `<span class="char-link" role="button" tabindex="0" data-jump-char="${escapeHtml(jumpKey)}">${escapeHtml(aDisp)}</span>`
      : `<span style="color:#7f849c;">${escapeHtml(aDisp)}</span>`;

    const relLbl = pr.relation === 'hate'
      ? (pr.affection < -40 ? L('char.rel.hate_deep') : L('char.rel.hate_mild'))
      : (REL_LABELS[pr.relation] || pr.relation);
    const fertLbl = L(`hero.field.fertility.${pr.fertility}`);

    const condChips = [
      `<span class="mini-tag ${pr.fertility === 'certain' || pr.fertility === 'high' ? 'warn' : ''}">${L('hero.field.fertility')}：${escapeHtml(fertLbl)}</span>`
    ];
    const skipFactorCodes = new Set(['fert_certain', 'fert_high', 'raw_in', 'unaware_in', 'outside_only', 'condom_only']);
    (pr.factors || []).forEach(f => {
      if (skipFactorCodes.has(f.code)) return;
      condChips.push(renderFactorChip(f));
    });
    if (pr.isPregByThis) condChips.push(`<span class="mini-tag info">${escapeHtml(L('ov.chart.danger_already_preg'))}</span>`);

    const wayBits = [];
    if (pr.inside > 0) wayBits.push(`<strong style="color:#f38ba8;">${L('ov.chart.danger_w_in', { n: pr.inside })}</strong>`);
    if (pr.unawareInside > 0) wayBits.push(`<span class="chart-noncon-tag">${L('ov.chart.danger_unaw_badge', { u: pr.unawareInside })}</span>`);
    if (pr.outside > 0) wayBits.push(`<span style="color:#89dceb;">${L('ov.chart.danger_w_out', { n: pr.outside })}</span>`);
    if (pr.condom > 0) wayBits.push(`<span style="color:#a6e3a1;">${L('ov.chart.danger_w_con', { n: pr.condom })}</span>`);

    let fourthColHtml = wayBits.join(' · ');
    if (isPotMode) {
      const cyclePart = pr.dangerRemDays !== null
        ? (pr.isDangerToday
          ? ` · <strong style="color:#f38ba8;">${escapeHtml(L('ov.chart.danger_rem_today'))}</strong>`
          : ` · ${escapeHtml(L('ov.chart.danger_rem_days', { d: pr.dangerRemDays }))}`)
        : '';
      const statLine = `<div class="chart-eff-sub">${L('rel.dev')} <strong>${pr.dev}</strong> · ${L('scenario.lbl.aff')} <strong>${pr.affection}</strong>${pr.lust >= 60 ? ` · ${L('stat.lust')} <strong>${pr.lust}</strong>` : ''}${cyclePart}</div>`;
      fourthColHtml = wayBits.length > 0
        ? `${wayBits.join(' · ')}${statLine}`
        : `<span class="mini-tag info">${escapeHtml(L('ov.chart.danger_no_log_prewarn'))}</span>${statLine}`;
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
      ? ` data-ctip-title="${escapeHtml(`${hName} × ${aDisp}`)}" data-ctip-badge="${escapeHtml(tm.lbl)}" data-ctip-html="1" data-ctip-body="${escapeHtml(buildRiskTipBody(pr))}"`
      : '';

    tr.innerHTML = `
      <td>
        <span class="char-link ${getHeroColorClass(pr.hKey)}" role="button" tabindex="0" data-jump-char="hero:${escapeHtml(pr.hKey)}">${escapeHtml(hName)}</span>
      </td>
      <td>
        <div style="display:flex; align-items:center; gap:5px; flex-wrap:wrap; justify-content:center;">
          ${actorHtml}
          <span class="rel-badge chart-rel-badge rel-${safeChartCssToken(pr.relation)}">${escapeHtml(relLbl)}</span>
        </div>
      </td>
      <td style="white-space:nowrap;"><span class="chart-preg-status ${tm.cls}"${tipAttr}>${escapeHtml(tm.lbl)}</span></td>
      <td style="font-variant-numeric:tabular-nums;">${fourthColHtml}</td>
      <td><div class="mini-tag-list" style="justify-content:flex-start;">${condChips.join('')}</div></td>
    `;
    tbody.appendChild(tr);
  });
  tbl.appendChild(tbody);
  dangerCard.appendChild(tbl);
}

function _renderBodyDangerCard(host, { danger, rerender }) {
  const dangerCard = document.createElement('div');
  dangerCard.className = 'card compare-wrap';
  dangerCard.style.marginBottom = '14px';

  const dgHead = document.createElement('h3');
  dgHead.innerHTML = `<span>${L('ov.chart.danger_title')}</span>`;
  dangerCard.appendChild(dgHead);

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
    b.type = 'button';
    b.className = `ov-seg-btn ${chartDangerView === v.id ? 'active' : ''}`;
    b.textContent = v.label;
    b.onclick = () => { chartDangerView = v.id; rerender(); };
    dgViewSeg.appendChild(b);
  });
  dgBar.appendChild(dgViewSeg);

  if (chartDangerView === 'pairs_potential') {
    const potRight = document.createElement('div');
    potRight.className = 'ov-toolbar-right';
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
      b.type = 'button';
      b.className = `ov-seg-btn ${chartDangerScope === sc.id ? 'active' : ''}`;
      b.textContent = sc.label;
      b.onclick = () => { chartDangerScope = sc.id; rerender(); };
      dgScopeSeg.appendChild(b);
    });
    dgBar.appendChild(dgScopeSeg);
  }
  dangerCard.appendChild(dgBar);

  if (chartDangerView === 'actors') {
    _renderBodyDangerActorsTable(dangerCard, danger);
  } else {
    _renderBodyDangerPairsTable(dangerCard, danger, chartDangerView === 'pairs_potential');
  }
  bindChartTips(dangerCard);
  host.appendChild(dangerCard);
}

// ------------------------------------------
// 3. 💗 部位開發橫向比較矩陣（可點擊表頭排序・敏感標註・生涯行為偏好）
// ------------------------------------------
function _renderBodyPartsMatrixCard(host, { hKeys, partsData, activeOnly, rerender }) {
  const partsCard = document.createElement('div');
  partsCard.className = 'card compare-wrap';
  partsCard.style.marginBottom = '14px';

  const ptHead = document.createElement('h3');
  ptHead.innerHTML = `<span>${L('ov.chart.parts_matrix_title')}</span>`;

  const ptSortWrap = document.createElement('div');
  ptSortWrap.className = 'ov-toolbar-right';

  const ptActWrap = document.createElement('label');
  ptActWrap.className = 'graph-inline-check';
  ptActWrap.setAttribute('data-ctip-title', L('ov.chart.active_only_toggle'));
  ptActWrap.setAttribute('data-ctip-body', L('ov.chart.active_only_tip'));
  const ptActChk = document.createElement('input');
  ptActChk.type = 'checkbox';
  ptActChk.checked = activeOnly;
  ptActChk.onchange = (e) => { setChartActiveHeroinesOnly(e.target.checked); rerender(); };
  ptActWrap.appendChild(ptActChk);
  ptActWrap.appendChild(document.createTextNode(L('ov.chart.active_only_toggle')));
  ptSortWrap.appendChild(ptActWrap);

  const ptHint = document.createElement('span');
  ptHint.className = 'ov-val-muted';
  ptHint.style.fontSize = 'max(12px, 0.76rem)';
  ptHint.textContent = L('ov.chart.parts_sort_hint');
  ptSortWrap.appendChild(ptHint);

  if (chartPartsSortKey !== 'default') {
    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'secondary small-btn';
    resetBtn.textContent = L('ov.chart.parts_sort_reset');
    resetBtn.onclick = () => { chartPartsSortKey = 'default'; chartPartsSortDir = 'desc'; rerender(); };
    ptSortWrap.appendChild(resetBtn);
  }
  ptHead.appendChild(ptSortWrap);
  bindChartTips(ptHead);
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

  const partsHidden = [];
  const visiblePartsRows = (partsData.rows || []).filter(r => {
    if (!activeOnly) return true;
    const hasAct = Object.values(r.acts || {}).some(v => (Number(v) || 0) > 0);
    if (r.total > 0 || hasAct) return true;
    partsHidden.push(r.hKey);
    return false;
  });

  if (activeOnly && partsHidden.length > 0) {
    const ptExclHint = document.createElement('div');
    ptExclHint.className = 'hint ov-val-muted';
    ptExclHint.style.marginBottom = '8px';
    const exclNames = partsHidden.map(k => getHeroineName(k, true)).join('、');
    ptExclHint.textContent = L('ov.chart.active_only_hidden', { n: partsHidden.length, names: exclNames });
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
    return `<th class="is-sortable ${active ? 'is-sort-active' : ''}" data-psort="${key}">${escapeHtml(label)}${ind}</th>`;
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
      ? `<span class="chart-sens-star" data-ctip-title="${escapeHtml(L('char.hero.parts_sens_lbl'))}" data-ctip-body="${escapeHtml(L('ov.chart.parts_sens_star_tip'))}">★</span>`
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
    if (r.sensitivityTrait === 'very_sensitive') {
      traitTag = `<span class="mini-tag" style="color:#ff5c93; border-color:#ff5c93aa; background:#ff5c9318; font-weight:600;" data-ctip-title="${escapeHtml(L('hero.traits.sensitivity'))}" data-ctip-body="${escapeHtml(L('hero.traits.sensitivity.very_sensitive.desc'))}">${escapeHtml(L('hero.traits.sensitivity.very_sensitive'))}</span>`;
    } else if (r.sensitivityTrait === 'sensitive') {
      traitTag = `<span class="mini-tag" style="color:#f5c2e7; border-color:#f5c2e755;" data-ctip-title="${escapeHtml(L('hero.traits.sensitivity'))}" data-ctip-body="${escapeHtml(L('hero.traits.sensitivity.sensitive.desc'))}">${escapeHtml(L('ov.chart.parts_trait_sens'))}</span>`;
    } else if (r.sensitivityTrait === 'slightly_dull') {
      traitTag = `<span class="mini-tag" data-ctip-title="${escapeHtml(L('hero.traits.sensitivity'))}" data-ctip-body="${escapeHtml(L('hero.traits.sensitivity.slightly_dull.desc'))}">${escapeHtml(L('ov.chart.parts_trait_dull'))}</span>`;
    } else if (r.sensitivityTrait === 'dull') {
      traitTag = `<span class="mini-tag" style="color:#9399b2; border-color:#585b7088;" data-ctip-title="${escapeHtml(L('hero.traits.sensitivity'))}" data-ctip-body="${escapeHtml(L('hero.traits.sensitivity.dull.desc'))}">${escapeHtml(L('hero.traits.sensitivity.dull'))}</span>`;
    }
    const leanTag = r.bodyLean
      ? `<span class="mini-tag warn">${escapeHtml(L('ov.status.alert_lean', { who: getShortActorLabel(r.bodyLean) }))}</span>`
      : '';

    const actEntries = Object.entries(r.acts || {})
      .filter(([, v]) => (Number(v) || 0) > 0)
      .sort((a, b) => (Number(b[1]) || 0) - (Number(a[1]) || 0));

    const actLblOf = (ak) => (typeof resolveChartActLabel === 'function' ? resolveChartActLabel(ak) : getChartActLabel(ak));
    const actsHtml = actEntries.length > 0
      ? `<div class="chart-act-list">${actEntries.map(([ak, av]) => `<span class="chart-act-chip">${escapeHtml(actLblOf(ak))} <strong>${av}</strong></span>`).join('')}</div>`
      : `<span class="ov-val-muted">—</span>`;

    const sensBadges = [];
    if (r.sensMouth) sensBadges.push(L('ov.chart.part_m'));
    if (r.sensBreast) sensBadges.push(L('ov.chart.part_b'));
    if (r.sensPussy) sensBadges.push(L('ov.chart.part_p'));
    const sensHtml = sensBadges.length > 0
      ? `<strong style="color:#f9e2af;">${r.sensCount}/3</strong><div class="chart-eff-sub">${escapeHtml(sensBadges.join(' · '))}</div>`
      : `<span class="ov-val-muted">0/3</span>`;

    tr.innerHTML = `
      <td style="text-align:left; padding-left:10px;">
        <div style="display:flex; align-items:center; gap:5px; flex-wrap:wrap;">
          <span class="char-link ${getHeroColorClass(r.hKey)}" role="button" tabindex="0" data-jump-char="hero:${escapeHtml(r.hKey)}">${escapeHtml(hName)}</span>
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
  bindChartTips(ptTbl);
  partsCard.appendChild(ptTbl);
  host.appendChild(partsCard);
}

// ------------------------------------------
// 4. 🕵️ 暗面行為與知情落差歸因
// ------------------------------------------
function _renderBodyDarkSidesCard(host, { darkData }) {
  const darkCard = document.createElement('div');
  darkCard.className = 'card compare-wrap';

  const dkHead = document.createElement('h3');
  dkHead.innerHTML = `<span>${L('ov.chart.dark_title')}</span>`;
  const dkMeta = document.createElement('div');
  dkMeta.style.cssText = 'display:flex; gap:6px; flex-wrap:wrap;';
  const dkMetaBits = [];
  if (darkData.summary.unaware > 0) dkMetaBits.push(`<span class="chart-noncon-tag">${L('ov.chart.dark_sum_unaware', { n: darkData.summary.unaware })}</span>`);
  if (darkData.summary.forced > 0) dkMetaBits.push(`<span class="mini-tag warn">${L('ov.chart.dark_sum_forced', { n: darkData.summary.forced })}</span>`);
  if (darkData.summary.hypnoHeroCount > 0) dkMetaBits.push(`<span class="chart-drug-tag">${L('ov.chart.dark_sum_hypno', { n: darkData.summary.hypnoHeroCount })}</span>`);
  if (darkData.summary.suggestionHeroCount > 0) {
    const sugSumLoc = L('ov.chart.dark_sum_sug', { n: darkData.summary.suggestionHeroCount });
    dkMetaBits.push(`<span class="chart-drug-tag">${(sugSumLoc && sugSumLoc !== 'ov.chart.dark_sum_sug') ? sugSumLoc : `暗示 ${darkData.summary.suggestionHeroCount} 人`}</span>`);
  }
  if (darkData.summary.menControlledCount > 0) {
    const mCtrlLoc = L('ov.chart.dark_sum_men_ctrl', { n: darkData.summary.menControlledCount });
    dkMetaBits.push(`<span class="mini-tag warn">${(mCtrlLoc && mCtrlLoc !== 'ov.chart.dark_sum_men_ctrl') ? mCtrlLoc : `受控房客 ${darkData.summary.menControlledCount} 人`}</span>`);
  }
  if (darkData.summary.cheat > 0) dkMetaBits.push(`<span class="mini-tag">${L('ov.chart.dark_sum_cheat', { n: darkData.summary.cheat })}</span>`);
  if (darkData.summary.paid > 0) dkMetaBits.push(`<span class="mini-tag">${L('ov.chart.dark_sum_paid', { n: darkData.summary.paid })}</span>`);
  if (darkData.summary.brokenPromise > 0) dkMetaBits.push(`<span class="mini-tag warn">${L('ov.chart.dark_sum_broken_prom', { n: darkData.summary.brokenPromise })}</span>`);
  dkMeta.innerHTML = dkMetaBits.join('');
  dkHead.appendChild(dkMeta);
  darkCard.appendChild(dkHead);

  const actorLinkHtml = (aId) => {
    const disp = getChartActorDisplay(aId);
    const jumpKey = aId === 'pc' ? 'pc' : `man:${aId}`;
    return isChartActorJumpable(aId)
      ? `<span class="char-link" role="button" tabindex="0" data-jump-char="${escapeHtml(jumpKey)}">${escapeHtml(disp)}</span>`
      : `<span style="color:#7f849c;">${escapeHtml(disp)}</span>`;
  };

  const hasMenCtrl = Array.isArray(darkData.controlledMen) && darkData.controlledMen.length > 0;
  if (darkData.rows.length === 0 && !hasMenCtrl) {
    const emptyEl = document.createElement('div');
    emptyEl.className = 'chart-preg-empty-bar';
    emptyEl.style.marginBottom = '0';
    emptyEl.textContent = L('ov.chart.dark_empty');
    darkCard.appendChild(emptyEl);
    host.appendChild(darkCard);
    return;
  }

  if (darkData.rows.length > 0) {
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
        const gapLine = gaps.length > 0 ? `<div class="chart-eff-sub">${L('ov.chart.dark_gap_prefix')}：${escapeHtml(gaps.join(' · '))}</div>` : '';
        return `<div class="chart-dark-entry">${actorLinkHtml(a.actorId)} <span class="chart-noncon-tag">${escapeHtml(how.join(' · ') || L('ov.chart.nc_unaware', { n: a.unawareTotal }))}</span>${gapLine}</div>`;
      }).join('');
      unawHtml = `<div class="chart-dark-cell-head">${scopeBadge}</div>${items}`;
    }

    let forcedHtml = `<span class="ov-val-muted">—</span>`;
    if (r.forcedAndCoerced.actors.length > 0) {
      const scopeBadge = r.forcedAndCoerced.actorCount === 1
        ? `<span class="mini-tag warn">${L('ov.chart.dark_single_actor')}</span>`
        : `<span class="mini-tag warn">${L('ov.chart.dark_multi_actor', { n: r.forcedAndCoerced.actorCount })}</span>`;
      const items = r.forcedAndCoerced.actors.map(a => {
        const bits = [];
        if (a.forced > 0) bits.push(`<span class="mini-tag warn">${L('ov.chart.nc_forced', { n: a.forced })}</span>`);
        if (a.hypnoRecent > 0) bits.push(`<span class="chart-drug-tag">${L('ov.chart.nc_hypno', { n: a.hypnoRecent })}</span>`);
        if (a.isCoerced || a.isSubmit) bits.push(`<span class="rel-badge chart-rel-badge rel-${safeChartCssToken(a.relation)}">${escapeHtml(REL_LABELS[a.relation] || a.relation)}</span>`);
        if (a.foul) bits.push(`<span class="mini-tag warn">${escapeHtml(L('ov.chart.nc_foul'))}</span>`);
        return `<div class="chart-dark-entry">${actorLinkHtml(a.actorId)} ${bits.join(' ')}</div>`;
      }).join('');
      forcedHtml = `<div class="chart-dark-cell-head">${scopeBadge}</div>${items}`;
    }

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

    const paidEntries = [];
    if (r.paidAndDeception.actors.length > 0) {
      r.paidAndDeception.actors.forEach(a => {
        const tags = [];
        if (a.paid > 0) tags.push(`<span class="mini-tag">${L('ov.chart.dark_paid_fmt', { n: a.paid })}</span>`);
        if (a.brokenPromise > 0) tags.push(`<span class="mini-tag warn">${L('ov.chart.dark_broken_prom_fmt', { n: a.brokenPromise })}</span>`);
        if (a.outsidePromised > 0) tags.push(`<span class="mini-tag" data-ctip-title="${escapeHtml(L('ov.chart.dark_outside_prom'))}" data-ctip-body="${escapeHtml(L('ov.chart.dark_outside_prom_tip'))}">${L('ov.chart.dark_outside_prom_n', { n: a.outsidePromised })}</span>`);
        if (a.holedRecent > 0) tags.push(`<span class="mini-tag warn">${L('ov.chart.dark_holed_fmt', { n: a.holedRecent })}</span>`);
        paidEntries.push(`<div class="chart-dark-entry">${actorLinkHtml(a.actorId)} ${tags.join(' ')}</div>`);
      });
    }
    if (r.loanBroken) {
      paidEntries.push(`<div class="chart-dark-entry"><span class="mini-tag warn">${escapeHtml(L('ov.chart.dark_loan_broken_fmt', { who: getChartActorDisplay(r.loanBroken.man), d: r.loanBroken.day || '?' }))}</span></div>`);
    }
    const paidHtml = paidEntries.length > 0 ? paidEntries.join('') : `<span class="ov-val-muted">—</span>`;

    const heroMetaTags = [];
    if (r.isHypno) heroMetaTags.push(`<span class="chart-drug-tag">${escapeHtml(L('ov.chart.rf_hypno_active'))}</span>`);
    if (r.hypnoDepth > 0) heroMetaTags.push(`<span class="chart-drug-tag">${escapeHtml(L('ov.chart.dark_hypno_depth', { d: r.hypnoDepth }))}</span>`);
    if (Array.isArray(r.suggestions) && r.suggestions.length > 0) {
      const sugTip = r.suggestions
        .map(s => (typeof formatHeroineSuggestionLabel === 'function' ? formatHeroineSuggestionLabel(s, saveData) : s))
        .join(' · ');
      const sugBadgeLoc = L('ov.chart.dark_sug_count', { n: r.suggestions.length });
      const sugBadgeTxt = (sugBadgeLoc && sugBadgeLoc !== 'ov.chart.dark_sug_count') ? sugBadgeLoc : `暗示 ×${r.suggestions.length}`;
      heroMetaTags.push(`<span class="chart-drug-tag" data-ctip-title="${escapeHtml(`${hName}｜${sugBadgeTxt}`)}" data-ctip-body="${escapeHtml(sugTip)}">${escapeHtml(sugBadgeTxt)}</span>`);
    }
    if (Array.isArray(r.hypnoAccepts) && r.hypnoAccepts.length > 0) {
      const accNames = r.hypnoAccepts.map(hk => getHeroineName(hk, true)).join('・');
      const accLoc = L('ov.chart.dark_hypno_accepts', { n: r.hypnoAccepts.length });
      const accTxt = (accLoc && accLoc !== 'ov.chart.dark_hypno_accepts') ? accLoc : `容許後宮 ×${r.hypnoAccepts.length}`;
      heroMetaTags.push(`<span class="mini-tag info" data-ctip-title="${escapeHtml(accTxt)}" data-ctip-body="${escapeHtml(accNames)}">${escapeHtml(accTxt)}</span>`);
    }
    if (r.threatened > 0) heroMetaTags.push(`<span class="mini-tag warn">${escapeHtml(L('ov.chart.dark_threatened'))}</span>`);
    const heroMetaHtml = heroMetaTags.length > 0
      ? `<div class="mini-tag-list" style="justify-content:center; margin-top:4px;">${heroMetaTags.join('')}</div>`
      : '';

    tr.innerHTML = `
      <td><span class="char-link ${getHeroColorClass(r.hKey)}" role="button" tabindex="0" data-jump-char="hero:${escapeHtml(r.hKey)}">${escapeHtml(hName)}</span>${heroMetaHtml}</td>
      <td style="text-align:left; vertical-align:top;">${unawHtml}</td>
      <td style="text-align:left; vertical-align:top;">${forcedHtml}</td>
      <td style="text-align:left; vertical-align:top;">${cheatHtml}</td>
      <td style="text-align:left; vertical-align:top;">${paidHtml}</td>
    `;
    tbody.appendChild(tr);
  });
  tbl.appendChild(tbody);
  bindChartTips(tbl);
  darkCard.appendChild(tbl);
  }

  // 房客催眠與威脅把柄受控總覽條（ver 1.00–1.02 men.*.pack.noncon）
  if (hasMenCtrl) {
    const mBox = document.createElement('div');
    mBox.style.cssText = 'margin-top:12px; padding:10px 12px; border-radius:7px; background:#11111b; border:1px solid #313244;';
    const mHead = document.createElement('div');
    mHead.style.cssText = 'display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:8px; flex-wrap:wrap;';
    const mTitle = document.createElement('strong');
    mTitle.style.cssText = 'font-size:max(13px,0.86rem); color:#cba6f7;';
    const mtLoc = L('ov.chart.dark_men_ctrl_title', { n: darkData.controlledMen.length });
    mTitle.textContent = (mtLoc && mtLoc !== 'ov.chart.dark_men_ctrl_title')
      ? mtLoc
      : `🌀 受催眠／威脅把柄控管之房客 (${darkData.controlledMen.length})`;
    const jumpHypBtn = document.createElement('button');
    jumpHypBtn.type = 'button';
    jumpHypBtn.className = 'small-btn secondary';
    const jLoc = L('ov.chart.dark_men_ctrl_jump');
    jumpHypBtn.textContent = (jLoc && jLoc !== 'ov.chart.dark_men_ctrl_jump') ? jLoc : '前往催眠系統 ↗';
    jumpHypBtn.onclick = () => {
      if (typeof switchSection === 'function') switchSection('influence', 'hypno_mgr');
    };
    mHead.append(mTitle, jumpHypBtn);
    mBox.appendChild(mHead);

    const mRowList = document.createElement('div');
    mRowList.style.cssText = 'display:flex; flex-direction:column; gap:6px;';
    darkData.controlledMen.forEach(cm => {
      const item = document.createElement('div');
      item.style.cssText = 'display:flex; align-items:center; gap:6px; flex-wrap:wrap; font-size:max(13px,0.84rem);';
      const tags = [];
      if (cm.isHypno) tags.push(`<span class="chart-drug-tag">${escapeHtml(L('ov.chart.rf_hypno_active'))}</span>`);
      if (cm.sleepDrug) tags.push(`<span class="chart-drug-tag">${escapeHtml(L('stat.sleep_drug'))}</span>`);
      (cm.suggestions || []).forEach(sg => {
        const sgLbl = (typeof formatManSuggestionLabel === 'function') ? formatManSuggestionLabel(sg, saveData) : sg;
        tags.push(`<span class="chart-drug-tag">${escapeHtml(sgLbl)}</span>`);
      });
      if (cm.hasHeld) {
        const hLoc = L('ov.chart.dark_man_held');
        tags.push(`<span class="mini-tag warn">${escapeHtml((hLoc && hLoc !== 'ov.chart.dark_man_held') ? hLoc : '握有把柄')}</span>`);
      }
      if (cm.heldHandsOff) {
        const hoLoc = L('ov.chart.dark_man_held_ho', { hero: getHeroineName(cm.heldHandsOff, true) });
        tags.push(`<span class="chart-buf-tag">${escapeHtml((hoLoc && hoLoc !== 'ov.chart.dark_man_held_ho') ? hoLoc : `禁止出手：${getHeroineName(cm.heldHandsOff, true)}`)}</span>`);
      }
      if (cm.heldSteer || cm.steerTarget) {
        const tHero = getHeroineName(cm.heldSteer || cm.steerTarget, true);
        const stLoc = L('ov.chart.dark_man_steer', { hero: tHero });
        tags.push(`<span class="chart-noncon-tag">${escapeHtml((stLoc && stLoc !== 'ov.chart.dark_man_steer') ? stLoc : `盯上目標：${tHero}`)}</span>`);
      }
      item.innerHTML = `${actorLinkHtml(cm.mKey)} ${tags.join(' ')}`;
      mRowList.appendChild(item);
    });
    mBox.appendChild(mRowList);
    bindChartTips(mBox);
    darkCard.appendChild(mBox);
  }
  host.appendChild(darkCard);
}

function renderChartsBodyView(host, ctx) {
  const { data, pairCache, rerender } = ctx;
  const { hKeys } = data;
  const activeOnly = typeof getChartActiveHeroinesOnly === 'function' ? getChartActiveHeroinesOnly() : false;
  const state = {
    hKeys,
    activeOnly,
    rerender,
    blood: data.bloodline || AnalyticsEngine.analyzePregnancyAndBloodline(saveData),
    danger: AnalyticsEngine.analyzeDangerBehavior(saveData, { scope: chartDangerScope }),
    partsData: AnalyticsEngine.analyzeBodyParts(saveData),
    darkData: AnalyticsEngine.analyzeDarkSides(saveData, { pairCache })
  };

  _renderBodyPregnancyCard(host, state);
  _renderBodyDangerCard(host, state);
  _renderBodyPartsMatrixCard(host, state);
  _renderBodyDarkSidesCard(host, state);
}
