// === 主分頁「📊 總覽與戰況」（tab_overview_charts_rivalry.js）：視角 1 ⚔️ 競爭與節奏（女角爭奪擂台 2.0・效率／節奏對比・男方競技場 2.0） ===
// 依賴：AnalyticsEngine (js/logic/analytics_engine.js) 與 tab_overview_charts.js 提供的共用輔助函式。

let chartEffSubMode = 'table';    // 'table' (效率與滿足) | 'rhythm' (節奏與極限) | 'bars' (總量堆疊)
let chartEffHeroFilter = 'all';   // 'all' | heroineKey
let chartEffSort = 'hero';        // 'hero' | 'avg_org' | 'sex' | 'sat' | 'wanted' | 'cheat'
let chartRhythmSort = 'hero';     // 'hero' | 'together' | 'faints' | 'creampie' | 'wanted' | 'fast'

function fmtChartManTasteTip(mObj) {
  if (!mObj) return '';
  const parts = [];
  const tt = mObj.axes?.taste_trait;
  const ts = mObj.axes?.taste_scene;
  if (tt) {
    const v = L(`man.axes.taste_trait.${tt}`);
    parts.push(`${L('man.axes.taste_trait')}：${v !== `man.axes.taste_trait.${tt}` ? v : tt}`);
  }
  if (ts) {
    const v = L(`man.axes.taste_scene.${ts}`);
    parts.push(`${L('man.axes.taste_scene')}：${v !== `man.axes.taste_scene.${ts}` ? v : ts}`);
  }
  if (mObj.target) {
    parts.push(`${L('char.man.lbl_target')}：${getHeroineName(mObj.target, true)}`);
  }
  return parts.join(' ｜ ');
}

function buildChartBestFlags(b) {
  const fl = [];
  if (b.cheat) fl.push(L('intimacy.sex.flag_cheat'));
  if (b.drunk) fl.push(L('intimacy.sex.flag_drunk'));
  if (b.forced) fl.push(L('intimacy.sex.flag_forced'));
  if (b.coerced) fl.push(L('intimacy.sex.flag_coerced'));
  if (b.sleeping) fl.push(L('intimacy.sex.flag_sleeping'));
  if (b.hypno) fl.push(L('intimacy.sex.flag_hypno'));
  if (b.paid) fl.push(L('intimacy.sex.flag_paid'));
  if (b.condom) fl.push(L('intimacy.sex.flag_condom'));
  return fl;
}

// 改採明確短文字標註非主觀／非意願紀錄（取代容易誤認的單獨圖示）
function buildChartNonconText(nc) {
  if (!nc || !nc.hasNoncon) return '';
  const bits = [];
  if (nc.unawareSleep > 0) bits.push(L('ov.chart.nc_sleep', { n: nc.unawareSleep }));
  if (nc.unawareDrunk > 0) bits.push(L('ov.chart.nc_drunk', { n: nc.unawareDrunk }));
  const otherUnaw = Math.max(0, nc.unawareSex - nc.unawareSleep - nc.unawareDrunk);
  if (otherUnaw > 0) bits.push(L('ov.chart.nc_unaware', { n: otherUnaw }));
  if (nc.forced > 0) bits.push(L('ov.chart.nc_forced', { n: nc.forced }));
  if (nc.isCoerced) bits.push(REL_LABELS.coerced || 'coerced');
  if (nc.isSubmit) bits.push(REL_LABELS.submit || 'submit');
  return bits.join(' · ');
}

function buildChartNonconTipBody(nc) {
  if (!nc || !nc.hasNoncon) return '';
  const lines = [];
  const detailBits = [];
  if (nc.unawareSleep > 0) detailBits.push(L('ov.chart.nc_sleep', { n: nc.unawareSleep }));
  if (nc.unawareDrunk > 0) detailBits.push(L('ov.chart.nc_drunk', { n: nc.unawareDrunk }));
  const otherUnaw = Math.max(0, nc.unawareSex - nc.unawareSleep - nc.unawareDrunk);
  if (otherUnaw > 0) detailBits.push(L('ov.chart.nc_unaware', { n: otherUnaw }));
  if (nc.forced > 0) detailBits.push(L('ov.chart.nc_forced', { n: nc.forced }));
  if (detailBits.length > 0) lines.push(`<div>${escapeHtml(detailBits.join(' ｜ '))}</div>`);
  lines.push(`<div class="ov-val-muted" style="margin-top:3px;">${escapeHtml(L('ov.chart.tip_noncon_note'))}</div>`);
  return lines.join('');
}

function formatChartRecentSessions(sessions) {
  if (!Array.isArray(sessions) || sessions.length === 0) return '';
  return sessions
    .map(s => L('ov.chart.rec_item_fmt', { d: s.day || '?', o: s.orgasms || 0, sat: s.satisfaction || 0 }))
    .join(' ／ ');
}

// B6B-BUG-05：回傳未跳脫純文字，統一於寫入 data-ctip-body 前單次 escapeHtml() 避免雙重跳脫
function buildChartMomTipBody(p, isAllMode = true) {
  const m = (isAllMode ? p.momentum?.all : p.momentum?.voluntary) || p.momentum;
  const recList = formatChartRecentSessions(m.recentSessions);
  if (m.tag === 'surging') {
    return L('ov.chart.tip_mom_surging', {
      n: (m.recentSessions || []).length,
      list: recList || `D${m.lastSexDay}`,
      fd: m.firstSexDay,
      ld: m.lastSexDay
    });
  }
  if (m.tag === 'warming') {
    return L('ov.chart.tip_mom_warming', {
      fd: m.firstSexDay,
      ld: m.lastSexDay,
      list: recList || `D${m.lastSexDay}`
    });
  }
  if (m.tag === 'cooling') {
    return L('ov.chart.tip_mom_cooling', { ld: m.lastSexDay, days: m.daysSinceLastSex ?? 0 });
  }
  return '';
}

function renderChartsRivalryView(host, ctx) {
  const { data, pairCache, showTip, moveTip, hideTip, rerender } = ctx;
  const { hKeys, activeMen, goneMen, allActorIds, activeManIndexMap } = data;
  const isAllMode = chartRecordMode === 'all';
  const mode = isAllMode ? 'all' : 'voluntary';

  // ------------------------------------------
  // 1. ⚔️ 女角爭奪擂台 2.0（初吻／初體驗對照 ＋ 互動活躍度 ＋ 非意願分離）
  // ------------------------------------------
  const rivalCard = document.createElement('div');
  rivalCard.className = 'card';
  rivalCard.style.marginBottom = '14px';

  const rvHead = document.createElement('h3');
  rvHead.innerHTML = `<span>${L('ov.chart.rivalry_title')}</span>`;
  const rvModeNote = document.createElement('span');
  rvModeNote.className = isAllMode ? 'mini-tag chart-mode-all-badge' : 'mini-tag info';
  rvModeNote.textContent = isAllMode ? L('ov.chart.rec_badge_all') : L('ov.chart.rec_badge_vol');
  rvHead.appendChild(rvModeNote);
  rivalCard.appendChild(rvHead);

  const rivalGrid = document.createElement('div');
  rivalGrid.className = 'chart-rival-grid';

  const relRankScore = { lover: 5, wavering: 4, quarrel: 4, crush: 3, friend: 2, submit: 2, coerced: 1, ex: 1, stranger: 0, hate: -1 };
  const activeActorSet = new Set(['pc', ...activeMen]);

  // 快取各女角分析結果，供下方效率對照表直接複用
  const rivalryByHero = {};

  hKeys.forEach(hKey => {
    const h = saveData.heroines[hKey];
    const rv = AnalyticsEngine.analyzeHeroineRivalry(saveData, hKey, { mode, pairCache });
    if (!rv) return;
    rivalryByHero[hKey] = rv;

    const box = document.createElement('div');
    box.className = 'chart-rival-box';

    // 卡片標題列
    const head = document.createElement('div');
    head.className = 'chart-rival-head';
    let headBadges = '';
    if (isAllMode && h.self?.body_lean) {
      headBadges += `<span class="mini-tag warn">${escapeHtml(L('ov.status.alert_lean', { who: getShortActorLabel(h.self.body_lean) }))}</span>`;
    }
    if (h.lodge_with) {
      headBadges += `<span class="mini-tag info">${escapeHtml(L('ov.status.alert_lodge', { who: getShortActorLabel(h.lodge_with) }))}</span>`;
    }
    head.innerHTML = `
      <span class="char-link ${getHeroColorClass(hKey)}" onclick="jumpToCharacter('hero:${escapeHtml(hKey)}')">${escapeHtml(getHeroineName(hKey, true))}</span>
      <div style="display:flex; gap:4px; flex-wrap:wrap;">${headBadges}</div>
    `;
    box.appendChild(head);

    // 初吻 / 初體驗里程碑條（主觀意願模式徹底不破梗；切換至全部實績時揭曉真相與記憶差異）
    const firstStrip = document.createElement('div');
    firstStrip.className = 'chart-first-strip';

    const makeFirstChip = (icon, lblText, fObj) => {
      const shown = isAllMode ? fObj.all : fObj.aware;
      const chip = document.createElement('span');
      chip.className = 'chart-first-chip';
      if (!shown.actor) {
        chip.innerHTML = `<span class="ov-val-muted">${icon} ${escapeHtml(lblText)}：—</span>`;
        return chip;
      }
      const actorTxt = getShortActorLabel(shown.actor);
      const dayTxt = shown.day > 0 ? ` D${shown.day}` : '';
      let extraMark = '';
      if (isAllMode) {
        const aTags = [];
        if (shown.sleeping || shown.unaware) aTags.push(L('intimacy.sex.flag_sleeping'));
        if (shown.drunk) aTags.push(L('intimacy.sex.flag_drunk'));
        if (shown.forced) aTags.push(L('intimacy.sex.flag_forced'));
        if (aTags.length > 0) extraMark += `<span class="chart-noncon-tag">${escapeHtml(aTags.join('/'))}</span>`;
        if (fObj.mismatch) extraMark += `<span class="chart-mismatch-tag">${escapeHtml(L('ov.chart.badge_mem_diff'))}</span>`;
      }
      chip.innerHTML = `${icon} ${escapeHtml(lblText)}：<strong>${escapeHtml(actorTxt)}</strong><span class="ov-val-muted">${dayTxt}</span>${extraMark}`;

      if (isAllMode && (fObj.mismatch || shown.sleeping || shown.drunk || shown.forced || shown.unaware)) {
        chip.style.cursor = 'help';
        chip.addEventListener('mouseenter', (ev) => {
          const awStr = fObj.aware.actor
            ? `${getChartActorDisplay(fObj.aware.actor)} (Day ${fObj.aware.day || '?'})`
            : L('common.none');
          const allFlags = [];
          if (fObj.all.sleeping || fObj.all.unaware) allFlags.push(L('intimacy.sex.flag_sleeping'));
          if (fObj.all.drunk) allFlags.push(L('intimacy.sex.flag_drunk'));
          if (fObj.all.forced) allFlags.push(L('intimacy.sex.flag_forced'));
          const allStr = fObj.all.actor
            ? `${getChartActorDisplay(fObj.all.actor)} (Day ${fObj.all.day || '?'})${allFlags.length ? ` · ${allFlags.join('/')}` : ''}`
            : L('common.none');
          showTip(
            ev,
            `${getHeroineName(hKey, true)}｜${lblText}`,
            fObj.mismatch ? L('ov.chart.first_mismatch_badge') : '',
            `<div>${escapeHtml(L('ov.chart.first_tip_aware'))}：<strong>${escapeHtml(awStr)}</strong></div>` +
            `<div>${escapeHtml(L('ov.chart.first_tip_all'))}：<strong style="color:#f38ba8;">${escapeHtml(allStr)}</strong></div>`
          );
        });
        chip.addEventListener('mousemove', moveTip);
        chip.addEventListener('mouseleave', hideTip);
      }
      return chip;
    };

    firstStrip.appendChild(makeFirstChip('💋', L('ov.chart.swim_ev_kiss'), rv.firstKiss));
    firstStrip.appendChild(makeFirstChip('❤️', L('ov.chart.swim_ev_sex'), rv.firstSex));
    box.appendChild(firstStrip);

    // 篩選前 3 位活躍追求者（僅計在場對象；主觀意願模式下排除僅靠無意識才產生紀錄的無交集對象）
    const contenders = rv.pairs
      .filter(p => {
        if (!activeActorSet.has(p.actorId)) return false;
        if (isAllMode) return true;
        return p.voluntary.sex > 0 || p.relation.dateCount > 0 || p.relation.affection > 0 ||
          p.relation.relation !== 'stranger' || p.relation.isTarget;
      })
      .map(p => {
        const rel = p.relation.relation;
        const score = (relRankScore[rel] ?? 0) * 1000
          + p.relation.affection * 3
          + p.relation.dev * 2
          + p.relation.surpassCount * 40
          + (p.relation.isTarget ? 25 : 0);
        return { p, score };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);

    // 歷史最高滿足紀錄單行條
    let best = isAllMode ? rv.bestRecord.all : rv.bestRecord.aware;
    if (!isAllMode && best?.forced) {
      const alt = rv.pairs
        .filter(p => p.voluntary.bestSat > 0)
        .sort((a, b) => b.voluntary.bestSat - a.voluntary.bestSat)[0];
      best = alt ? { actor: alt.actorId, satisfaction: alt.voluntary.bestSat, pct: alt.voluntary.bestPct, day: alt.voluntary.bestDay } : null;
    }

    if (best && best.actor && (Number(best.satisfaction) || Number(best.pct))) {
      const sat = Number(best.satisfaction) || 0;
      const pct = Number(best.pct) || 0;
      const actorDisp = getChartActorDisplay(best.actor);
      const isNotLead = contenders.length > 0 && contenders[0].p.actorId !== best.actor;
      const roomLbl = best.room
        ? (typeof formatDynamicRoomLabel === 'function'
            ? formatDynamicRoomLabel(best.room, { withBuildingPrefix: true })
            : ((L(`map.room.${best.room}`) !== `map.room.${best.room}`) ? L(`map.room.${best.room}`) : best.room))
        : L('common.unknown');
      const relLbl = REL_LABELS[best.relation] || best.relation || '-';
      const flags = buildChartBestFlags(best);

      const detailLine = L('ov.chart.best_detail_meta', {
        room: roomLbl,
        rel: relLbl,
        org: Number(best.orgasms) || 0,
        fn: Number(best.faints) || 0,
        cr: Number(best.cum_inside) || 0,
        tog: Number(best.together) || 0
      });

      const bestDarkTags = [];
      if (isAllMode) {
        if (best.sleeping) bestDarkTags.push(L('intimacy.sex.flag_sleeping'));
        if (best.drunk) bestDarkTags.push(L('intimacy.sex.flag_drunk'));
        if (best.forced) bestDarkTags.push(L('intimacy.sex.flag_forced'));
        if (best.coerced) bestDarkTags.push(L('intimacy.sex.flag_coerced'));
        if (best.hypno) bestDarkTags.push(L('intimacy.sex.flag_hypno'));
      }
      const bestDarkBadge = bestDarkTags.length > 0
        ? `<span class="chart-noncon-tag">${escapeHtml(bestDarkTags.join('/'))}</span>`
        : '';

      const strip = document.createElement('div');
      strip.className = `chart-best-strip ${isNotLead ? 'is-mismatch' : ''}`;
      strip.innerHTML = `
        <div class="chart-best-strip-main">
          <span>🏆 ${L('ov.chart.best_strip_lbl')} <strong style="color:#f9e2af;">${sat}</strong> <span style="color:#89dceb;">(${pct}%)</span> · <strong>${escapeHtml(actorDisp)}</strong> · D${best.day ?? '?'}</span>
          ${bestDarkBadge}
          ${isNotLead ? `<span class="mini-tag warn">${L('ov.chart.best_not_lead')}</span>` : ''}
        </div>
      `;
      strip.addEventListener('mouseenter', (ev) => {
        const fStr = flags.length > 0 ? `<div style="margin-top:4px; color:#f9e2af;">${flags.map(escapeHtml).join(' · ')}</div>` : '';
        showTip(
          ev,
          `🏆 ${getHeroineName(hKey, true)} × ${actorDisp}`,
          `${sat} (${pct}%) · Day ${best.day ?? '?'}`,
          `${escapeHtml(detailLine)}${fStr}`
        );
      });
      strip.addEventListener('mousemove', moveTip);
      strip.addEventListener('mouseleave', hideTip);
      box.appendChild(strip);
    }

    if (contenders.length === 0) {
      const emptyEl = document.createElement('div');
      emptyEl.className = 'ov-val-muted';
      emptyEl.style.cssText = 'font-size:0.8em; padding:6px 0;';
      emptyEl.textContent = L('ov.chart.rivalry_empty');
      box.appendChild(emptyEl);
    } else {
      const list = document.createElement('div');
      list.className = 'chart-rival-list';

      contenders.forEach(({ p }, idx) => {
        const row = document.createElement('div');
        row.className = `chart-rival-row ${idx === 0 ? 'is-lead' : ''}`;

        const aId = p.actorId;
        const jumpKey = aId === 'pc' ? 'pc' : `man:${aId}`;
        const rel = p.relation.relation;
        const aff = p.relation.affection;
        const dev = p.relation.dev;
        const sat = isAllMode ? p.all.bestSat : p.voluntary.bestSat;
        const sexCnt = isAllMode ? p.all.sex : p.voluntary.sex;
        const avgOrg = isAllMode ? p.all.avgOrgasms : p.voluntary.avgOrgasms;

        let relLbl = REL_LABELS[rel] || rel;
        if (rel === 'hate') {
          relLbl = aff <= -40 ? L('char.rel.hate_deep') : L('char.rel.hate_mild');
        }
        const pubTag = (rel === 'lover' || rel === 'wavering')
          ? (p.relation.isPublic ? L('char.rel.public_suffix') : L('char.rel.secret_suffix'))
          : '';
        const hasHoverInfo = isAllMode ? (p.all.sex > 0 || p.noncon.hasNoncon) : (p.voluntary.sex > 0);
        const hateTipAttr = (rel === 'hate' && !hasHoverInfo) ? ` title="${escapeHtml(L('char.hero.tip_hate'))}"` : '';

        let extraTags = '';
        if (p.relation.isTarget) extraTags += `<span class="mini-tag warn">${L('ov.rel.tag_target')}</span>`;
        if (rel === 'wavering' && p.relation.waverTo) {
          extraTags += `<span class="mini-tag warn">${escapeHtml(L('ov.rel.tip_waver', { who: getShortActorLabel(p.relation.waverTo) }))}</span>`;
        }
        // 初吻 / 初體驗微標記
        const firstIcons = [];
        if (isAllMode ? p.isFirstKiss : (rv.firstKiss.aware.actor === aId)) firstIcons.push('💋');
        if (isAllMode ? p.isFirstSex : p.isAwareFirstSex) firstIcons.push('❤️');
        if (firstIcons.length > 0) {
          extraTags += `<span class="mini-tag" style="padding:0 4px;">${firstIcons.join('')}</span>`;
        }
        // 互動活躍度徽章（依目前視角獨立計算）
        const mom = (isAllMode ? p.momentum.all : p.momentum.voluntary) || p.momentum;
        const mTag = mom.tag;
        if (mTag === 'surging' || mTag === 'warming' || mTag === 'cooling') {
          extraTags += `<span class="chart-mom-tag is-${mTag}">${L(`ov.chart.mom_${mTag}`)}</span>`;
        }
        // 非主觀/非意願獨立標記（僅於全部實績模式揭露）
        if (isAllMode && p.noncon.hasNoncon) {
          const ncTxt = buildChartNonconText(p.noncon);
          if (ncTxt) extraTags += `<span class="chart-noncon-tag">${escapeHtml(ncTxt)}</span>`;
        }

        let subLine = '';
        const subBits = [];
        if (p.relation.surpassCount > 0) {
          subBits.push(`<span style="color:#ff85ad;">${L('ov.chart.rivalry_surpass', { n: p.relation.surpassCount })}</span>`);
        }
        if (sexCnt > 0 && mom.firstSexDay > 0) {
          const spanStr = mom.firstSexDay === mom.lastSexDay
            ? `D${mom.firstSexDay}`
            : `D${mom.firstSexDay}～D${mom.lastSexDay}`;
          const effPart = ` · ${L('ov.chart.pair_avg_fmt', { n: sexCnt, avg: avgOrg })}`;
          subBits.push(`<span class="ov-val-muted">${spanStr}${effPart}</span>`);
        }
        if (subBits.length > 0) {
          subLine = `<div class="chart-surpass-row" style="justify-content:space-between; flex-wrap:wrap;">${subBits.join('')}</div>`;
        }

        row.innerHTML = `
          <div class="chart-rival-top">
            <div style="display:flex; align-items:center; gap:4px; flex-wrap:wrap;">
              <span class="chart-rank-num">#${idx + 1}</span>
              ${isChartActorJumpable(aId)
                ? `<span class="char-link" onclick="jumpToCharacter('${escapeHtml(jumpKey)}')">${escapeHtml(getChartActorDisplay(aId))}</span>`
                : `<span style="color:#7f849c;">${escapeHtml(getChartActorDisplay(aId))}</span>`}
              <span class="rel-badge chart-rel-badge rel-${rel}"${hateTipAttr}>${escapeHtml(relLbl + pubTag)}</span>
              ${extraTags}
            </div>
            <div class="chart-rival-nums">
              ${L('scenario.lbl.aff')} <strong>${aff}</strong> · ${L('rel.dev')} <strong>${dev}</strong>${sat > 0 ? ` · ${L('ov.chart.rivalry_max_sat')} <strong style="color:#f9e2af;">${sat}</strong>` : ''}
            </div>
          </div>
          ${subLine}
        `;

        // 懸停顯示明細（主觀意願：中性純淨、不破梗；全部實績：完整對照與暗面揭露）
        if (hasHoverInfo) {
          row.style.cursor = 'help';
          row.addEventListener('mouseenter', (ev) => {
            const lines = [];
            if (!isAllMode) {
              lines.push(`<div>${L('ov.chart.tt_exp_line', { s: p.voluntary.sex, o: p.voluntary.orgasms, avg: p.voluntary.avgOrgasms, sat: p.voluntary.bestSat })}</div>`);
              if (mom.firstSexDay > 0) {
                lines.push(`<div>${L('ov.chart.tt_mom_line', { fd: mom.firstSexDay, ld: mom.lastSexDay })}</div>`);
                const recList = formatChartRecentSessions(mom.recentSessions);
                if (recList) {
                  lines.push(`<div style="color:#bac2de;">${L('ov.chart.tt_recent_line', { n: mom.recentSessions.length, list: recList })}</div>`);
                } else if (mom.fallbackSession) {
                  const fbStr = formatChartRecentSessions([mom.fallbackSession]);
                  if (fbStr) {
                    lines.push(`<div style="color:#bac2de;">${L('ov.chart.tt_mem_fallback', { item: fbStr })}</div>`);
                  }
                }
                if (mom.tag === 'cooling') {
                  lines.push(`<div style="color:#89dceb;">${L('ov.chart.tip_mom_cooling', { ld: mom.lastSexDay, days: mom.daysSinceLastSex ?? 0 })}</div>`);
                }
              }
            } else {
              const sameVolAll = (
                p.all.sex === p.voluntary.sex &&
                p.all.orgasms === p.voluntary.orgasms &&
                p.all.bestSat === p.voluntary.bestSat
              );
              lines.push(`<div>${L('ov.chart.tt_all_line', { s: p.all.sex, o: p.all.orgasms, avg: p.all.avgOrgasms, sat: p.all.bestSat })}</div>`);
              if (!sameVolAll) {
                lines.push(`<div class="ov-val-muted">${L('ov.chart.tt_vol_line', { s: p.voluntary.sex, o: p.voluntary.orgasms, avg: p.voluntary.avgOrgasms, sat: p.voluntary.bestSat })}</div>`);
              }
              if (mom.firstSexDay > 0) {
                lines.push(`<div>${L('ov.chart.tt_mom_line', { fd: mom.firstSexDay, ld: mom.lastSexDay })}</div>`);
                const recList = formatChartRecentSessions(mom.recentSessions);
                if (recList) {
                  lines.push(`<div style="color:#bac2de;">${L('ov.chart.tt_recent_line', { n: mom.recentSessions.length, list: recList })}</div>`);
                }
                if (mom.tag === 'cooling') {
                  lines.push(`<div style="color:#89dceb;">${L('ov.chart.tip_mom_cooling', { ld: mom.lastSexDay, days: mom.daysSinceLastSex ?? 0 })}</div>`);
                }
              }
              if (p.noncon.hasNoncon) {
                lines.push(`<div style="color:#f38ba8;">${L('ov.chart.tt_noncon_line', { s: p.noncon.unawareSleep, d: p.noncon.unawareDrunk, f: p.noncon.forced })}</div>`);
              }
              if (p.discrepancy.firstSexMismatch) {
                const gapMsg = p.aware.firstSexDay > 0
                  ? L('ov.chart.tt_first_gap', { ad: p.all.firstSexDay, wd: p.aware.firstSexDay })
                  : L('ov.chart.tt_first_gap_none', { ad: p.all.firstSexDay });
                lines.push(`<div style="color:#f9e2af;">${gapMsg}</div>`);
              }
            }
            if (rel === 'hate') {
              lines.push(`<div class="ov-val-muted" style="margin-top:3px;">${escapeHtml(L('char.hero.tip_hate'))}</div>`);
            }
            showTip(ev, `${getHeroineName(hKey, true)} × ${getChartActorDisplay(aId)}`, REL_LABELS[rel] || rel, lines.join(''));
          });
          row.addEventListener('mousemove', moveTip);
          row.addEventListener('mouseleave', hideTip);
        }

        list.appendChild(row);
      });
      box.appendChild(list);
    }

    rivalGrid.appendChild(box);
  });

  rivalCard.appendChild(rivalGrid);
  host.appendChild(rivalCard);

  // ------------------------------------------
  // 2. ⚡ 女角×對象效率對比表 ／ 📊 總量堆疊條
  // ------------------------------------------
  const effCard = document.createElement('div');
  effCard.className = 'card compare-wrap';
  effCard.style.marginBottom = '14px';

  const efHead = document.createElement('h3');
  efHead.innerHTML = `<span>${L('ov.chart.eff_title')}</span>`;
  effCard.appendChild(efHead);

  // 固定雙端控制列：左側固定 3 段視角切換（不隨右側排序／指標組寬度變化而位移）；右側放對應排序或指標組
  const efBar = document.createElement('div');
  efBar.className = 'chart-danger-bar';

  const efModeSeg = document.createElement('div');
  efModeSeg.className = 'ov-seg-group';
  [
    { id: 'table',  label: L('ov.chart.eff_sub_table') },
    { id: 'rhythm', label: L('ov.chart.eff_sub_rhythm') },
    { id: 'bars',   label: L('ov.chart.eff_sub_bars') }
  ].forEach(m => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `ov-seg-btn ${chartEffSubMode === m.id ? 'active' : ''}`;
    b.textContent = m.label;
    b.onclick = () => { chartEffSubMode = m.id; rerender(); };
    efModeSeg.appendChild(b);
  });
  efBar.appendChild(efModeSeg);

  if (chartEffSubMode === 'bars') {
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
      b.type = 'button';
      b.className = `ov-seg-btn ${chartHeroMetric === m.id ? 'active' : ''}`;
      b.textContent = m.label;
      b.onclick = () => { chartHeroMetric = m.id; rerender(); };
      hbSeg.appendChild(b);
    });
    const barRight = document.createElement('div');
    barRight.style.cssText = 'display:flex; align-items:center; gap:8px; flex-wrap:wrap;';
    barRight.appendChild(hbSeg);

    const bWlArr = AnalyticsEngine.DEMO_INTIMACY_WHITELIST || [];
    const bWlNames = bWlArr.map(k => getHeroineName(k, true)).join(' / ');
    const bWlWrap = document.createElement('label');
    bWlWrap.className = 'graph-inline-check';
    bWlWrap.setAttribute('data-ctip-title', L('ov.chart.danger_wl_toggle'));
    bWlWrap.setAttribute('data-ctip-body', escapeHtml(L('ov.chart.danger_wl_tip', { names: bWlNames })));
    const bWlChk = document.createElement('input');
    bWlChk.type = 'checkbox';
    bWlChk.checked = getChartWhitelistOnly();
    bWlChk.onchange = (e) => { setChartWhitelistOnly(e.target.checked); rerender(); };
    bWlWrap.appendChild(bWlChk);
    bWlWrap.appendChild(document.createTextNode(L('ov.chart.danger_wl_toggle')));
    barRight.appendChild(bWlWrap);
    bindChartTips(barRight);

    efBar.appendChild(barRight);
  } else if (chartEffSubMode === 'rhythm') {
    const rSeg = document.createElement('div');
    rSeg.className = 'ov-seg-group';
    [
      { id: 'hero',     label: L('ov.chart.eff_sort_hero') },
      { id: 'together', label: L('ov.chart.rhy_sort_tog') },
      { id: 'faints',   label: L('ov.chart.rhy_sort_faint') },
      { id: 'creampie', label: L('ov.chart.rhy_sort_cr') },
      { id: 'wanted',   label: L('ov.chart.eff_sort_wanted') },
      { id: 'fast',     label: L('ov.chart.rhy_sort_fast') }
    ].forEach(s => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `ov-seg-btn ${chartRhythmSort === s.id ? 'active' : ''}`;
      b.textContent = s.label;
      b.onclick = () => { chartRhythmSort = s.id; rerender(); };
      rSeg.appendChild(b);
    });
    efBar.appendChild(rSeg);
  } else {
    const sortSeg = document.createElement('div');
    sortSeg.className = 'ov-seg-group';
    [
      { id: 'hero',    label: L('ov.chart.eff_sort_hero') },
      { id: 'avg_org', label: L('ov.chart.eff_sort_avg') },
      { id: 'sex',     label: L('ov.chart.eff_sort_sex') },
      { id: 'sat',     label: L('ov.chart.eff_sort_sat') },
      { id: 'wanted',  label: L('ov.chart.eff_sort_wanted') },
      { id: 'cheat',   label: L('ov.chart.eff_sort_cheat') }
    ].forEach(s => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `ov-seg-btn ${chartEffSort === s.id ? 'active' : ''}`;
      b.textContent = s.label;
      b.onclick = () => { chartEffSort = s.id; rerender(); };
      sortSeg.appendChild(b);
    });
    efBar.appendChild(sortSeg);
  }

  effCard.appendChild(efBar);

  if (chartEffSubMode === 'table' || chartEffSubMode === 'rhythm') {
    const allSexPairs = [];
    const heroHasSex = new Set();
    hKeys.forEach(hKey => {
      const rv = rivalryByHero[hKey];
      if (!rv) return;
      rv.pairs.forEach(p => {
        const modeSex = isAllMode ? p.all.sex : p.voluntary.sex;
        if (modeSex > 0) {
          heroHasSex.add(hKey);
          allSexPairs.push(p);
        }
      });
    });

    if (chartEffHeroFilter !== 'all' && !heroHasSex.has(chartEffHeroFilter)) {
      chartEffHeroFilter = 'all';
    }

    if (heroHasSex.size > 1) {
      const fBar = document.createElement('div');
      fBar.className = 'pill-group';
      fBar.style.marginBottom = '10px';
      const allPill = document.createElement('span');
      allPill.className = `pill ${chartEffHeroFilter === 'all' ? 'selected' : ''}`;
      allPill.textContent = L('ov.chart.eff_filter_all', { n: allSexPairs.length });
      allPill.onclick = () => { chartEffHeroFilter = 'all'; rerender(); };
      fBar.appendChild(allPill);

      hKeys.filter(k => heroHasSex.has(k)).forEach(k => {
        const p = document.createElement('span');
        p.className = `pill ${chartEffHeroFilter === k ? 'selected' : ''}`;
        p.textContent = getHeroineName(k, true);
        p.onclick = () => { chartEffHeroFilter = k; rerender(); };
        fBar.appendChild(p);
      });
      effCard.appendChild(fBar);
    }

    const filteredPairs = chartEffHeroFilter === 'all'
      ? allSexPairs
      : allSexPairs.filter(p => p.hKey === chartEffHeroFilter);

    const mSex = (p) => (isAllMode ? p.all.sex : p.voluntary.sex);
    const mOrg = (p) => (isAllMode ? p.all.orgasms : p.voluntary.orgasms);
    const mAvg = (p) => (isAllMode ? p.all.avgOrgasms : p.voluntary.avgOrgasms);
    const mSat = (p) => (isAllMode ? p.all.bestSat : p.voluntary.bestSat);
    const mPct = (p) => (isAllMode ? p.all.bestPct : p.voluntary.bestPct);
    const mCr  = (p) => (isAllMode ? p.all.creampie : p.voluntary.creampie);
    const mCw  = (p) => (isAllMode ? p.all.creampieWanted : p.voluntary.creampieWanted);
    const mCwAvg = (p) => (isAllMode ? p.all.avgCreampieWanted : p.voluntary.avgCreampieWanted);
    const mCrAvg = (p) => (isAllMode ? p.all.avgCreampie : p.voluntary.avgCreampie);
    const mTog = (p) => (isAllMode ? p.all.together : p.voluntary.together);
    const mTogAvg = (p) => (isAllMode ? p.all.avgTogether : p.voluntary.avgTogether);
    // B6B-BUG-06（決策 4）：表視角讀取引擎 voluntary.faints / avgFaints（回傳 null ➔ UI 顯示 —）
    const mFn  = (p) => (isAllMode ? p.all.faints : p.voluntary.faints);
    const mFnAvg = (p) => (isAllMode ? p.all.avgFaints : p.voluntary.avgFaints);
    const mFast = (p) => (isAllMode ? p.all.climaxFast : p.voluntary.climaxFast);
    const mSlow = (p) => (isAllMode ? p.all.climaxSlow : p.voluntary.climaxSlow);
    const mCh  = (p) => (isAllMode ? p.all.cheat : p.voluntary.cheat);
    const mChR = (p) => (isAllMode ? p.all.cheatRate : p.voluntary.cheatRate);

    const heroOrderMap = new Map(hKeys.map((k, i) => [k, i]));
    const isRhythm = chartEffSubMode === 'rhythm';
    const sortedPairs = [...filteredPairs].sort((a, b) => {
      if (isRhythm) {
        if (chartRhythmSort === 'together') return mTogAvg(b) - mTogAvg(a) || mTog(b) - mTog(a);
        if (chartRhythmSort === 'faints') return (mFnAvg(b) ?? -1) - (mFnAvg(a) ?? -1) || (mFn(b) ?? -1) - (mFn(a) ?? -1);
        if (chartRhythmSort === 'creampie') return mCrAvg(b) - mCrAvg(a) || mCr(b) - mCr(a);
        if (chartRhythmSort === 'wanted') return mCwAvg(b) - mCwAvg(a) || mCw(b) - mCw(a);
        if (chartRhythmSort === 'fast') return mFast(b) - mFast(a) || mSlow(b) - mSlow(a);
        const ho = (heroOrderMap.get(a.hKey) ?? 99) - (heroOrderMap.get(b.hKey) ?? 99);
        return ho !== 0 ? ho : (mTogAvg(b) - mTogAvg(a) || (mFnAvg(b) ?? -1) - (mFnAvg(a) ?? -1) || mSex(b) - mSex(a));
      }
      if (chartEffSort === 'avg_org') return mAvg(b) - mAvg(a) || mSat(b) - mSat(a);
      if (chartEffSort === 'sex') return mSex(b) - mSex(a) || mAvg(b) - mAvg(a);
      if (chartEffSort === 'sat') return mSat(b) - mSat(a) || mAvg(b) - mAvg(a);
      if (chartEffSort === 'wanted') return mCwAvg(b) - mCwAvg(a) || mCw(b) - mCw(a);
      if (chartEffSort === 'cheat') return mChR(b) - mChR(a) || mCh(b) - mCh(a);
      const ho = (heroOrderMap.get(a.hKey) ?? 99) - (heroOrderMap.get(b.hKey) ?? 99);
      return ho !== 0 ? ho : (mAvg(b) - mAvg(a) || mSex(b) - mSex(a));
    });

    if (sortedPairs.length === 0) {
      const emptyEl = document.createElement('div');
      emptyEl.className = 'ov-val-muted';
      emptyEl.style.cssText = 'font-size:0.84em; padding:10px 4px;';
      emptyEl.textContent = L('ov.chart.no_record');
      effCard.appendChild(emptyEl);
    } else if (isRhythm) {
      // 💓 節奏與極限對照表（同時高潮・暈厥・內射／求內射・快慢高潮，皆依對象展開並採場均口徑）
      const topTog = Math.max(0, ...sortedPairs.map(mTogAvg));
      const topFn  = Math.max(0, ...sortedPairs.map(p => mFnAvg(p) ?? 0));
      const topCr  = Math.max(0, ...sortedPairs.map(mCrAvg));

      const tbl = document.createElement('table');
      tbl.className = 'rel-table';
      const thead = document.createElement('thead');
      thead.innerHTML = `<tr>
        <th>${L('ov.status.th_char')}</th>
        <th>${L('intimacy.sex.th_actor')}</th>
        <th>${L('ov.chart.eff_th_sex')}</th>
        <th>${L('ov.chart.rhy_th_together')}</th>
        <th>${L('ov.chart.rhy_th_faints')}</th>
        <th>${L('ov.chart.rhy_th_creampie')}</th>
        <th>${L('ov.chart.rhy_th_climax')}</th>
      </tr>`;
      tbl.appendChild(thead);

      const tbody = document.createElement('tbody');
      sortedPairs.forEach(p => {
        const tr = document.createElement('tr');
        const hName = getHeroineName(p.hKey, true);
        const aDisp = getChartActorDisplay(p.actorId);
        const isJumpable = isChartActorJumpable(p.actorId);
        const aJump = p.actorId === 'pc' ? 'pc' : `man:${p.actorId}`;
        const rel = p.relation.relation;
        const relLbl = rel === 'hate'
          ? (p.relation.affection <= -40 ? L('char.rel.hate_deep') : L('char.rel.hate_mild'))
          : (REL_LABELS[rel] || rel);

        const sx = mSex(p);
        const tog = mTog(p);
        const togAvg = mTogAvg(p);
        const fn = mFn(p);
        const fnAvg = mFnAvg(p);
        const cr = mCr(p);
        const crAvg = mCrAvg(p);
        const cw = mCw(p);
        const cwAvg = mCwAvg(p);
        const cf = mFast(p);
        const cs = mSlow(p);

        const actorHtml = isJumpable
          ? `<span class="char-link" onclick="jumpToCharacter('${escapeHtml(aJump)}')">${escapeHtml(aDisp)}</span>`
          : `<span style="color:#7f849c;">${escapeHtml(aDisp)}</span>`;

        const togHtml = tog > 0
          ? `<strong style="color:${topTog > 0 && togAvg === topTog ? '#f9e2af' : '#a6e3a1'};">${tog}</strong><div class="chart-eff-sub">${L('ov.chart.rhy_avg_fmt', { v: togAvg.toFixed(2) })}</div>`
          : `<span class="ov-val-muted">0</span>`;

        const fnHtml = fn === null
          ? `<span class="ov-val-muted">—</span>`
          : (fn > 0
            ? `<strong style="color:${topFn > 0 && fnAvg === topFn ? '#f9e2af' : '#cba6f7'};">${fn}</strong><div class="chart-eff-sub">${L('ov.chart.rhy_avg_fmt', { v: (fnAvg ?? 0).toFixed(2) })}</div>`
            : `<span class="ov-val-muted">0</span>`);

        const crLines = [];
        if (cr > 0) {
          crLines.push(`${L('ov.chart.rhy_cr_short')} <strong style="color:${topCr > 0 && crAvg === topCr ? '#f9e2af' : '#fab387'};">${cr}</strong> <span class="ov-val-muted">(${L('ov.chart.rhy_avg_short', { v: crAvg.toFixed(2) })})</span>`);
        }
        if (cw > 0) {
          crLines.push(`<span data-ctip-title="${escapeHtml(L('ov.chart.eff_cw_short'))}" data-ctip-body="${escapeHtml(L('ov.chart.tip_cw_note'))}">${L('ov.chart.eff_cw_short')} <strong style="color:#f38ba8;">${cw}</strong> <span class="ov-val-muted">(${L('ov.chart.rhy_avg_short', { v: cwAvg.toFixed(2) })})</span></span>`);
        }
        const crHtml = crLines.length > 0 ? crLines.join('<br>') : `<span class="ov-val-muted">—</span>`;

        let climaxHtml = `<span class="ov-val-muted">—</span>`;
        if (cf > 0 || cs > 0) {
          const totCl = cf + cs;
          const fastPct = Math.round((cf / totCl) * 100);
          const paceTag = (cf >= 3 && fastPct >= 75)
            ? `<div class="chart-eff-sub" style="color:#fab387;">${L('ov.chart.rhy_pace_fast', { pct: fastPct })}</div>`
            : ((cs >= 3 && fastPct <= 25)
              ? `<div class="chart-eff-sub" style="color:#89dceb;">${L('ov.chart.rhy_pace_slow', { pct: 100 - fastPct })}</div>`
              : '');
          climaxHtml = `<span data-ctip-title="${escapeHtml(L('ov.chart.rhy_th_climax'))}" data-ctip-body="${escapeHtml(L('ov.chart.tip_climax_pace'))}">${L('ov.chart.qual_fast_slow', { f: cf, s: cs })}</span>${paceTag}`;
        }

        tr.innerHTML = `
          <td><span class="char-link ${getHeroColorClass(p.hKey)}" onclick="jumpToCharacter('hero:${p.hKey}')">${escapeHtml(hName)}</span></td>
          <td>
            <div style="display:flex; align-items:center; gap:5px; flex-wrap:wrap;">
              ${actorHtml}
              <span class="rel-badge chart-rel-badge rel-${rel}">${escapeHtml(relLbl)}</span>
            </div>
          </td>
          <td style="font-variant-numeric:tabular-nums;"><strong>${sx}</strong></td>
          <td style="font-variant-numeric:tabular-nums;">${togHtml}</td>
          <td style="font-variant-numeric:tabular-nums;">${fnHtml}</td>
          <td style="font-variant-numeric:tabular-nums;">${crHtml}</td>
          <td style="font-variant-numeric:tabular-nums;">${climaxHtml}</td>
        `;
        tbody.appendChild(tr);
      });
      tbl.appendChild(tbody);
      bindChartTips(tbl);
      effCard.appendChild(tbl);
    } else {
      const topAvgVal = Math.max(0, ...sortedPairs.map(mAvg));
      const tbl = document.createElement('table');
      tbl.className = 'rel-table';
      const thead = document.createElement('thead');
      thead.innerHTML = `<tr>
        <th>${L('ov.status.th_char')}</th>
        <th>${L('intimacy.sex.th_actor')}</th>
        <th>${L('ov.chart.eff_th_sex')}</th>
        <th>${L('ov.chart.eff_th_avg_org')}</th>
        <th>${L('ov.chart.eff_th_best')}</th>
        <th>${L('ov.chart.eff_th_wanted_cheat')}</th>
        <th>${L('ov.chart.eff_th_insight')}</th>
      </tr>`;
      tbl.appendChild(thead);

      const tbody = document.createElement('tbody');
      sortedPairs.forEach(p => {
        const tr = document.createElement('tr');
        const hName = getHeroineName(p.hKey, true);
        const aDisp = getChartActorDisplay(p.actorId);
        const isJumpable = isChartActorJumpable(p.actorId);
        const aJump = p.actorId === 'pc' ? 'pc' : `man:${p.actorId}`;
        const rel = p.relation.relation;
        const relLbl = rel === 'hate'
          ? (p.relation.affection <= -40 ? L('char.rel.hate_deep') : L('char.rel.hate_mild'))
          : (REL_LABELS[rel] || rel);

        const sx = mSex(p);
        const og = mOrg(p);
        const av = mAvg(p);
        const st = mSat(p);
        const pc = mPct(p);
        const cw = mCw(p);
        const cwAvg = mCwAvg(p);
        const ch = mCh(p);
        const chPct = Math.round(mChR(p) * 100);

        const ncTxt = isAllMode ? buildChartNonconText(p.noncon) : '';
        const ncTipBody = isAllMode ? buildChartNonconTipBody(p.noncon) : '';
        const ncHtml = ncTxt
          ? ` <span class="chart-noncon-tag" data-ctip-title="${escapeHtml(`${hName} × ${aDisp}`)}" data-ctip-badge="${escapeHtml(L('ov.chart.tip_noncon_badge'))}" data-ctip-body="${escapeHtml(ncTipBody)}">${escapeHtml(ncTxt)}</span>`
          : '';

        const avgStyle = (topAvgVal > 0 && av === topAvgVal && sx > 0) ? 'color:#f9e2af; font-weight:bold;' : 'color:#89dceb; font-weight:bold;';
        const firstMark = (isAllMode ? p.isFirstSex : p.isAwareFirstSex)
          ? `<span data-ctip-title="${escapeHtml(`${hName} × ${aDisp}`)}" data-ctip-body="${escapeHtml(L('ov.chart.tip_first_sex_mark', { d: (isAllMode ? p.all.firstSexDay : p.aware.firstSexDay) || '?' }))}"> ❤️</span>`
          : '';

        let mismatchTag = '';
        if (isAllMode && p.discrepancy.firstSexMismatch) {
          const gapBody = p.aware.firstSexDay > 0
            ? L('ov.chart.tt_first_gap', { ad: p.all.firstSexDay, wd: p.aware.firstSexDay })
            : L('ov.chart.tt_first_gap_none', { ad: p.all.firstSexDay });
          mismatchTag = `<span class="chart-mismatch-tag" data-ctip-title="${escapeHtml(`${hName} × ${aDisp}`)}" data-ctip-badge="${escapeHtml(L('ov.chart.badge_first_unaware'))}" data-ctip-body="${escapeHtml(gapBody)}">${escapeHtml(L('ov.chart.badge_first_unaware'))}</span>`;
        }

        const pMom = (isAllMode ? p.momentum.all : p.momentum.voluntary) || p.momentum;
        const insTags = [];
        if (p.contrastTag === 'low_vol_high_eff') {
          insTags.push(`<span class="mini-tag" style="border-color:#a6e3a1; color:#a6e3a1;" data-ctip-title="${escapeHtml(L('ov.chart.tag_low_vol_high_eff'))}" data-ctip-body="${escapeHtml(L('ov.chart.tip_low_vol_high_eff'))}">${L('ov.chart.tag_low_vol_high_eff')}</span>`);
        } else if (p.contrastTag === 'high_vol_low_eff') {
          insTags.push(`<span class="mini-tag warn" data-ctip-title="${escapeHtml(L('ov.chart.tag_high_vol_low_eff'))}" data-ctip-body="${escapeHtml(L('ov.chart.tip_high_vol_low_eff'))}">${L('ov.chart.tag_high_vol_low_eff')}</span>`);
        }
        const mt = pMom.tag;
        if (mt === 'surging' || mt === 'warming' || mt === 'cooling') {
          const mTip = buildChartMomTipBody(p, isAllMode);
          insTags.push(`<span class="chart-mom-tag is-${mt}" data-ctip-title="${escapeHtml(L(`ov.chart.mom_${mt}`))}" data-ctip-body="${escapeHtml(mTip)}">${L(`ov.chart.mom_${mt}`)}</span>`);
        }
        if (isAllMode && p.relation.isBodyLean) {
          insTags.push(`<span class="mini-tag warn" data-ctip-title="${escapeHtml(L('hero.field.body_lean'))}" data-ctip-body="${escapeHtml(L('hero.field.body_lean.tip'))}">${L('hero.field.body_lean')}</span>`);
        }

        const actorHtml = isJumpable
          ? `<span class="char-link" onclick="jumpToCharacter('${escapeHtml(aJump)}')">${escapeHtml(aDisp)}</span>`
          : `<span style="color:#7f849c;">${escapeHtml(aDisp)}</span>`;

        const wcBits = [];
        if (cw > 0) wcBits.push(`<span data-ctip-title="${escapeHtml(L('ov.chart.eff_cw_short'))}" data-ctip-body="${escapeHtml(L('ov.chart.tip_cw_note'))}">${L('ov.chart.eff_cw_short')} <strong style="color:#f38ba8;">${cw}</strong> <span class="ov-val-muted">(${L('ov.chart.rhy_avg_short', { v: cwAvg.toFixed(2) })})</span></span>`);
        if (ch > 0) wcBits.push(`${L('ov.chart.eff_ch_short')} <strong style="color:#f9e2af;">${chPct}%</strong> <span class="ov-val-muted">(${ch})</span>`);

        tr.innerHTML = `
          <td><span class="char-link ${getHeroColorClass(p.hKey)}" onclick="jumpToCharacter('hero:${p.hKey}')">${escapeHtml(hName)}</span></td>
          <td>
            <div style="display:flex; align-items:center; gap:5px; flex-wrap:wrap;">
              ${actorHtml}${firstMark}${mismatchTag}
              <span class="rel-badge chart-rel-badge rel-${rel}">${escapeHtml(relLbl)}</span>
            </div>
          </td>
          <td style="font-variant-numeric:tabular-nums;">
            <strong>${sx}</strong>${ncHtml}
          </td>
          <td style="font-variant-numeric:tabular-nums;">
            ${sx > 0 ? `<span style="${avgStyle}">${av.toFixed(2)}</span><div class="chart-eff-sub">${L('ov.chart.eff_org_total', { o: og })}</div>` : `<span class="ov-val-muted">—</span>`}
          </td>
          <td style="font-variant-numeric:tabular-nums;">
            ${st > 0 ? `<strong style="color:#f9e2af;">${st}</strong> <span class="ov-val-muted">(${pc}%)</span>` : `<span class="ov-val-muted">—</span>`}
          </td>
          <td style="font-variant-numeric:tabular-nums;">
            ${wcBits.length > 0 ? wcBits.join('<br>') : `<span class="ov-val-muted">—</span>`}
          </td>
          <td>
            <div class="mini-tag-list" style="justify-content:flex-start;">
              ${insTags.length > 0 ? insTags.join('') : `<span class="ov-val-muted">D${pMom.firstSexDay || '?'}～D${pMom.lastSexDay || '?'}</span>`}
            </div>
          </td>
        `;
        tbody.appendChild(tr);
      });
      tbl.appendChild(tbody);
      bindChartTips(tbl);
      effCard.appendChild(tbl);
    }
  } else {
    // 保留原堆疊長條圖（總量分佈視角，對接共用白名單開關與引擎單一來源；表視角昏厥顯示 —）
    const wlOnly = getChartWhitelistOnly();
    const isMetricHiddenInVol = !isAllMode && chartHeroMetric === 'faints';
    const usedActors = new Set();
    const bWlArr = AnalyticsEngine.DEMO_INTIMACY_WHITELIST || [];
    const barsExcluded = [];
    const allHeroRows = hKeys.map(hKey => {
      const segs = [];
      let sum = 0;
      allActorIds.forEach(aId => {
        const val = getPairMetricValue(hKey, aId, chartHeroMetric, mode, pairCache);
        if (val !== null && val > 0) {
          segs.push({ actorId: aId, val, color: getChartActorColor(aId, activeManIndexMap) });
          sum += val;
        }
      });
      return { hKey, segs, sum };
    });
    const heroRows = allHeroRows.filter(row => {
      if (!wlOnly || bWlArr.includes(row.hKey) || row.sum > 0) {
        row.segs.forEach(s => usedActors.add(s.actorId));
        return true;
      }
      barsExcluded.push(row.hKey);
      return false;
    });
    const maxHeroSum = Math.max(1, ...heroRows.map(r => r.sum));

    if (wlOnly && barsExcluded.length > 0) {
      const bExclHint = document.createElement('div');
      bExclHint.className = 'hint ov-val-muted';
      bExclHint.style.marginBottom = '8px';
      const exclNames = barsExcluded.map(k => getHeroineName(k, true)).join('、');
      bExclHint.textContent = L('ov.chart.danger_wl_excluded', { n: barsExcluded.length, names: exclNames });
      effCard.appendChild(bExclHint);
    }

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
      effCard.appendChild(leg);
    }

    const hbList = document.createElement('div');
    hbList.className = 'chart-bar-list';
    heroRows.forEach(row => {
      const hName = getHeroineName(row.hKey, true);
      const line = document.createElement('div');
      line.className = 'chart-bar-row';
      line.innerHTML = `<div class="chart-bar-lbl"><span class="char-link ${getHeroColorClass(row.hKey)}" onclick="jumpToCharacter('hero:${row.hKey}')">${escapeHtml(hName)}</span></div>`;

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
      valEl.className = `chart-bar-val ${(isMetricHiddenInVol || row.sum === 0) ? 'ov-val-muted' : ''}`;
      valEl.textContent = isMetricHiddenInVol ? '—' : row.sum;
      line.appendChild(valEl);
      hbList.appendChild(line);
    });
    effCard.appendChild(hbList);
  }
  host.appendChild(effCard);

  // ------------------------------------------
  // 3. 💪 男方競技場 2.0（總量 vs 單次實力・最佳對象・流派定位・非意願獨立標註）
  // ------------------------------------------
  const arenaCard = document.createElement('div');
  arenaCard.className = 'card compare-wrap';

  const aHead = document.createElement('h3');
  aHead.innerHTML = `<span>${L('ov.chart.arena_title')}</span>`;

  const aCtrls = document.createElement('div');
  aCtrls.style.cssText = 'display:flex; align-items:center; gap:8px; flex-wrap:wrap;';

  const aSeg = document.createElement('div');
  aSeg.className = 'ov-seg-group';
  [
    { id: 'sex',     label: L('ov.chart.arena_sort_sex') },
    { id: 'avg_org', label: L('ov.chart.arena_sort_avg') },
    { id: 'orgasms', label: L('ov.chart.arena_sort_org') },
    { id: 'sat',     label: L('ov.chart.arena_sort_sat') },
    { id: 'cheat',   label: L('ov.chart.arena_sort_cheat') }
  ].forEach(s => {
    const b = document.createElement('button');
    b.type = 'button';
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

  const arenaData = AnalyticsEngine.analyzeMenArena(saveData, {
    includeGone: chartIncludeGoneMen,
    mode,
    pairCache
  });

  const aSex = (r) => (isAllMode ? r.totalSexAll : r.totalSexVoluntary);
  const aOrg = (r) => (isAllMode ? r.totalOrgasmsAll : r.totalOrgasmsVol);

  arenaData.sort((a, b) => {
    if (chartArenaSort === 'avg_org') return b.effAvg - a.effAvg || b.effMaxSat - a.effMaxSat;
    if (chartArenaSort === 'orgasms') return aOrg(b) - aOrg(a);
    if (chartArenaSort === 'sat') return b.effMaxSat - a.effMaxSat;
    if (chartArenaSort === 'cheat') return b.totalCheat - a.totalCheat;
    return aSex(b) - aSex(a) || b.effAvg - a.effAvg;
  });

  const topSex = Math.max(0, ...arenaData.map(aSex));
  const topAvg = Math.max(0, ...arenaData.map(r => r.effAvg));
  const topSat = Math.max(0, ...arenaData.map(r => r.effMaxSat));

  const aTbl = document.createElement('table');
  aTbl.className = 'rel-table';
  const aThead = document.createElement('thead');
  aThead.innerHTML = `<tr>
    <th>${L('ov.chart.arena_th_char')}</th>
    <th>${L('ov.chart.arena_th_spec')} / ${L('ov.chart.arena_th_power')}</th>
    <th>${L('ov.chart.arena_th_conq')}</th>
    <th>${L('ov.chart.arena_th_counts')}</th>
    <th>${L('ov.chart.arena_th_eff')}</th>
    <th>${L('ov.chart.arena_th_ntr')}</th>
  </tr>`;
  aTbl.appendChild(aThead);

  const aTbody = document.createElement('tbody');
  arenaData.forEach(r => {
    const tr = document.createElement('tr');
    const obj = r.isPc ? saveData.pc : saveData.men?.[r.actorId];
    const jumpKey = r.isPc ? 'pc' : `man:${r.actorId}`;

    const sizeLbl = obj?.size ? L(`man.field.size.${obj.size}`) : '—';
    const cumLbl = obj?.cum_speed ? L(`man.field.cum_speed.${obj.cum_speed}`) : '—';
    const powerText = r.isPc
      ? L('ov.chart.arena_power_pc', { c: obj?.charm ?? 0, s: obj?.skill ?? 0, st: obj?.stealth ?? 0 })
      : L('ov.chart.arena_power_man', { c: obj?.charm ?? 0, s: obj?.skill ?? 0, v: obj?.vitality ?? 0, st: obj?.stealth ?? 0 });

    const tasteTip = !r.isPc ? fmtChartManTasteTip(obj) : '';
    const archTag = (r.archetype && r.archetype !== 'none')
      ? `<div style="margin-top:3px;"><span class="chart-arch-tag is-${r.archetype}" data-ctip-title="${escapeHtml(L(`ov.chart.arch_${r.archetype}`))}" data-ctip-body="${escapeHtml(L(`ov.chart.arch_${r.archetype}_tip`))}">${L(`ov.chart.arch_${r.archetype}`)}</span></div>`
      : '';

    const nameTipAttr = tasteTip
      ? ` data-ctip-title="${escapeHtml(getChartActorDisplay(r.actorId))}" data-ctip-body="${escapeHtml(tasteTip)}"`
      : '';
    const nameHtml = isChartActorJumpable(r.actorId)
      ? `<span class="char-link"${nameTipAttr} onclick="jumpToCharacter('${escapeHtml(jumpKey)}')">${escapeHtml(getChartActorDisplay(r.actorId))}</span>`
      : `<span style="color:#7f849c;"${nameTipAttr}>${escapeHtml(getChartActorDisplay(r.actorId))}</span>`;

    // 戀人 / 已攻略對象清單
    const conqChips = [];
    hKeys.forEach(hKey => {
      const ps = r.perHeroine[hKey];
      if (!ps) return;
      const isLov = ps.relation.relation === 'lover' || ps.relation.relation === 'wavering';
      const hasSexMode = isAllMode ? ps.all.sex > 0 : ps.voluntary.sex > 0;
      if (isLov || hasSexMode) {
        conqChips.push(`<span class="mini-tag ${getHeroColorClass(hKey)}" style="border-color:${isLov ? '#ff5c93' : '#45475a'};">${isLov ? '💕' : ''}${escapeHtml(getHeroineName(hKey, true))}</span>`);
      }
    });
    const conqHtml = conqChips.length > 0 ? `<div class="mini-tag-list">${conqChips.join('')}</div>` : `<span class="ov-val-muted">—</span>`;

    const sexVal = aSex(r);
    const orgVal = aOrg(r);
    const countsCls = (topSex > 0 && sexVal === topSex) ? 'style="color:#f9e2af; font-weight:bold; font-variant-numeric:tabular-nums;"' : 'style="font-variant-numeric:tabular-nums;"';


    // 單次實力（場均高潮 ＋ 最高滿足 ＋ 最佳狀態對象）
    let effHtml = `<span class="ov-val-muted">—</span>`;
    if (sexVal > 0 || r.effMaxSat > 0) {
      const avgColor = (topAvg > 0 && r.effAvg === topAvg) ? '#f9e2af' : '#a6e3a1';
      const satColor = (topSat > 0 && r.effMaxSat === topSat) ? '#f9e2af' : '#89dceb';
      const bpHtml = r.bestPartner
        ? `<div class="chart-eff-sub">${L('ov.chart.arena_best_partner')} <span class="${getHeroColorClass(r.bestPartner.hKey)}">${escapeHtml(getHeroineName(r.bestPartner.hKey, true))}</span></div>`
        : '';
      effHtml = `<strong style="color:${avgColor};">${r.effAvg.toFixed(2)}</strong> <span class="ov-val-muted">${L('ov.chart.arena_org_unit')}</span> · <strong style="color:${satColor};">${r.effMaxSat}</strong>${bpHtml}`;
    }

    // 出軌 / 昏厥 ＋ 非意願獨立列示（含即時懸停說明）
    const nonconLine = (isAllMode && r.totalNoncon > 0)
      ? `<div class="chart-noncon-row"><span class="chart-noncon-tag" data-ctip-title="${escapeHtml(getChartActorDisplay(r.actorId))}" data-ctip-badge="${escapeHtml(L('ov.chart.tip_noncon_badge'))}" data-ctip-body="${escapeHtml(L('ov.chart.tip_noncon_note'))}">${L('ov.chart.arena_noncon_fmt', { u: r.totalUnaware, f: r.totalForced })}</span></div>`
      : '';

    const actEntries = Object.entries(r.acts || {})
      .filter(([, v]) => (Number(v) || 0) > 0)
      .sort((a, b) => (Number(b[1]) || 0) - (Number(a[1]) || 0));
    let actsTipAttr = '';
    if (actEntries.length > 0) {
      const denom = Math.max(1, r.actsSessions || r.totalSexAll || 1);
      const actLblOf = (ak) => (typeof resolveChartActLabel === 'function' ? resolveChartActLabel(ak) : getChartActLabel(ak));
      const actLines = actEntries.map(([ak, av]) => {
        const pctA = Math.min(100, Math.round((Number(av) / denom) * 100));
        return `${actLblOf(ak)} ${av} (${pctA}%)`;
      }).join(' · ');
      const tipBody = `<div>${escapeHtml(actLines)}</div>${tasteTip ? `<div class="ov-val-muted" style="margin-top:4px;">${escapeHtml(tasteTip)}</div>` : ''}`;
      actsTipAttr = ` data-ctip-title="${escapeHtml(getChartActorDisplay(r.actorId))}" data-ctip-badge="${escapeHtml(L('ov.chart.arena_acts_badge'))}" data-ctip-body="${escapeHtml(tipBody)}"`;
    }

    tr.innerHTML = `
      <td>${nameHtml}${archTag}</td>
      <td${actsTipAttr}>
        <div>${escapeHtml(sizeLbl)} / ${escapeHtml(cumLbl)}</div>
        <div class="chart-eff-sub">${escapeHtml(powerText)}</div>
      </td>
      <td>${conqHtml}</td>
      <td ${countsCls}>${L('ov.chart.arena_counts_fmt', { sex: sexVal, cr: r.totalCreampie, org: orgVal, d: r.totalDates })}</td>
      <td style="font-variant-numeric:tabular-nums;">${effHtml}</td>
      <td style="font-variant-numeric:tabular-nums;">${L('ov.chart.arena_ntr_fmt', { ch: r.totalCheat, fn: r.totalFaints === null ? '—' : r.totalFaints })}${nonconLine}</td>
    `;
    aTbody.appendChild(tr);
  });
  aTbl.appendChild(aTbody);
  bindChartTips(aTbl);
  arenaCard.appendChild(aTbl);
  host.appendChild(arenaCard);
}
