// === 第一主分頁（Tab 0）：📊 狀態與關係總覽（v4.7：純 v0.14+ 結構，純唯讀門面＋批次編輯彈窗） ===

const OV_REL_PREFS_KEY = 'sgl_editor_ov_rel_prefs_v1';
const ovRelPrefs = (() => {
  const def = {
    base: 'f2m', // 'f2m' | 'm2f'
    both: false,
    favTarget: false,
    dev: false,
    fullFlags: false
  };
  try {
    const saved = JSON.parse(localStorage.getItem(OV_REL_PREFS_KEY) || 'null');
    if (saved && typeof saved === 'object') {
      return {
        base: saved.base === 'm2f' ? 'm2f' : 'f2m',
        both: Boolean(saved.both),
        favTarget: Boolean(saved.favTarget),
        dev: Boolean(saved.dev),
        fullFlags: Boolean(saved.fullFlags)
      };
    }
  } catch (_) {}
  return def;
})();

function saveOvRelPrefs() {
  try { localStorage.setItem(OV_REL_PREFS_KEY, JSON.stringify(ovRelPrefs)); } catch (_) {}
}

// 遊戲開局預設女角同性親密度（12×12，對齊 Trial ver 0.5 / Save v52 實檔，未列組合預設 50）
const DEFAULT_HEROINE_INTIMACY = {
  reimu:   { marisa: 70, sanae: 30, sakuya: 50, yukari: 70, ran: 50, alice: 50, kasen: 70, keine: 50, mokou: 50, nitori: 50, meiling: 50 },
  marisa:  { reimu: 70, sanae: 50, sakuya: 50, yukari: 50, ran: 50, alice: 70, kasen: 50, keine: 50, mokou: 50, nitori: 70, meiling: 30 },
  sanae:   { reimu: 30, marisa: 50, sakuya: 50, yukari: 50, ran: 50, alice: 50, kasen: 50, keine: 50, mokou: 50, nitori: 70, meiling: 50 },
  sakuya:  { reimu: 50, marisa: 50, sanae: 50, yukari: 50, ran: 50, alice: 50, kasen: 50, keine: 50, mokou: 50, nitori: 50, meiling: 70 },
  yukari:  { reimu: 70, marisa: 50, sanae: 50, sakuya: 50, ran: 90, alice: 50, kasen: 50, keine: 50, mokou: 50, nitori: 50, meiling: 50 },
  ran:     { reimu: 50, marisa: 50, sanae: 50, sakuya: 50, yukari: 90, alice: 50, kasen: 50, keine: 50, mokou: 50, nitori: 50, meiling: 50 },
  alice:   { reimu: 50, marisa: 70, sanae: 50, sakuya: 50, yukari: 50, ran: 50, kasen: 50, keine: 50, mokou: 50, nitori: 50, meiling: 50 },
  kasen:   { reimu: 70, marisa: 50, sanae: 50, sakuya: 50, yukari: 50, ran: 50, alice: 50, keine: 50, mokou: 50, nitori: 50, meiling: 50 },
  keine:   { reimu: 50, marisa: 50, sanae: 50, sakuya: 50, yukari: 50, ran: 50, alice: 50, kasen: 50, mokou: 90, nitori: 50, meiling: 50 },
  mokou:   { reimu: 50, marisa: 50, sanae: 50, sakuya: 50, yukari: 50, ran: 50, alice: 50, kasen: 50, keine: 90, nitori: 50, meiling: 50 },
  nitori:  { reimu: 50, marisa: 70, sanae: 70, sakuya: 50, yukari: 50, ran: 50, alice: 50, kasen: 50, keine: 50, mokou: 50, meiling: 50 },
  meiling: { reimu: 50, marisa: 30, sanae: 50, sakuya: 70, yukari: 50, ran: 50, alice: 50, kasen: 50, keine: 50, mokou: 50, nitori: 50 }
};

function formatExReason(reason) {
  if (!reason) return '';
  const key = `side.ex_reason.${reason}`;
  const txt = L(key);
  return (txt && txt !== key) ? txt : reason;
}

function formatLoverHow(how, howDay = 0) {
  if (!how) return '';
  const key = `side.how.${how}`;
  const txt = L(key);
  const label = (txt && txt !== key) ? txt : how;
  return Number(howDay) > 0 ? `${label} (D${howDay})` : label;
}

function getHeroColorClass(hKey) {
  return HEROINE_NAMES[hKey] ? `hc-${hKey}` : '';
}

function getHeroNameLinkHtml(hKey, showResDot = true) {
  const hObj = saveData?.heroines?.[hKey];
  const hShort = getHeroineName(hKey, true);
  const colorCls = getHeroColorClass(hKey);
  let resBadge = '';
  if (showResDot && hObj) {
    const ownRoom = saveData?.own_rooms?.[hKey];
    if (ownRoom) {
      resBadge = ` <span class="ov-res-dot" title="${L('ov.rel.badge_res_tip')}">${L('ov.rel.badge_res')}</span>`;
    } else if (hObj.lodge_with) {
      const manName = saveData?.men?.[hObj.lodge_with]?.name || hObj.lodge_with;
      resBadge = ` <span class="ov-res-dot lodge" title="${L('ov.rel.badge_lodge_tip', { man: manName })}">${L('ov.rel.badge_lodge')}</span>`;
    }
  }
  return `<span class="char-link ${colorCls}" onclick="jumpToCharacter('hero:${hKey}')">${hShort}</span>${resBadge}`;
}

function formatRoomLocationMeta(roomId) {
  if (!roomId) return { zoneShort: '', roomTitle: '—', fullTip: '' };
  const roomKey = `map.room.${roomId}`;
  const rawRoom = L(roomKey);
  const roomTitle = (rawRoom && rawRoom !== roomKey) ? rawRoom : roomId;

  let zoneTitle = '';
  let zoneShort = '';
  if (typeof MAP_ZONES_DEF !== 'undefined') {
    const z = MAP_ZONES_DEF.find(item => item.rooms.some(r => r.id === roomId));
    if (z) {
      zoneShort = typeof getMapZoneLabel === 'function' ? getMapZoneLabel(z.id, false) : L(`map.zone.${z.id}`);
      zoneTitle = typeof getMapZoneLabel === 'function' ? getMapZoneLabel(z.id, true) : `${z.icon ? z.icon + ' ' : ''}${zoneShort}`;
    }
  }
  return {
    zoneShort,
    roomTitle,
    fullTip: zoneTitle ? `${zoneTitle}｜${roomTitle} (${roomId})` : `${roomTitle} (${roomId})`
  };
}

function createRoomJumpBtn(roomId) {
  if (!roomId) {
    const sp = document.createElement('span');
    sp.style.color = '#6c7086';
    sp.textContent = '—';
    return sp;
  }
  const meta = formatRoomLocationMeta(roomId);
  const btn = document.createElement('button');
  btn.className = 'ov-room-btn';
  btn.title = `${meta.fullTip} — ${L('ov.status.open_map_tip')}`;
  btn.innerHTML = meta.zoneShort
    ? `<span class="ov-zone-sub">${meta.zoneShort}</span> ${meta.roomTitle}`
    : meta.roomTitle;
  btn.onclick = () => openCharacterMapModal(roomId);
  return btn;
}

// --- 熱力色階判斷函式 ---
function getF2MRelMeta(sideObj) {
  if (!sideObj) return { heatCls: 'heat-rel-stranger', label: '—', aff: 0, dev: 0, tags: [], tip: '' };
  const rel = sideObj.relation || 'stranger';
  const aff = Number(sideObj.affection ?? 0);
  const dev = Number(sideObj.dev ?? 0);
  let label = REL_LABELS[rel] || rel;
  if (rel === 'lover' || rel === 'wavering') {
    label += sideObj.is_public ? L('tab1.rel.public_suffix') : L('tab1.rel.secret_suffix');
  } else if (rel === 'hate') {
    label = aff <= -40 ? L('tab1.rel.hate_deep') : L('tab1.rel.hate_mild');
  }

  let heatCls = 'heat-rel-stranger';
  if (rel === 'lover') heatCls = sideObj.is_public ? 'heat-rel-lover-pub' : 'heat-rel-lover-sec';
  else if (rel === 'crush') heatCls = 'heat-rel-crush';
  else if (rel === 'wavering') heatCls = 'heat-rel-wavering';
  else if (rel === 'quarrel') heatCls = 'heat-rel-quarrel';
  else if (rel === 'friend') heatCls = 'heat-rel-friend';
  else if (rel === 'ex') heatCls = 'heat-rel-ex';
  else if (rel === 'hate') heatCls = aff <= -40 ? 'heat-rel-hate-deep' : 'heat-rel-hate-mild';
  else if (rel === 'coerced') heatCls = 'heat-rel-coerced';
  else if (rel === 'submit') heatCls = 'heat-rel-submit';
  else if (aff >= 80) heatCls = 'heat-rel-crush';
  else if (aff >= 40) heatCls = 'heat-rel-friend';

  const curDay = Number(saveData?.day) || 1;
  const tags = [];
  if ((Number(sideObj.avoid_until) || 0) >= curDay) {
    const rem = Number(sideObj.avoid_until) - curDay + 1;
    tags.push({ cls: 'warn', text: L('tab1.rel.tag_avoid', { days: rem }) });
  }
  if (sideObj.is_public && rel !== 'lover' && rel !== 'wavering') {
    tags.push({ cls: 'info', text: L('tab1.rel.tag_public') });
  }
  if (sideObj.was_lover) tags.push({ cls: '', text: L('tab1.rel.tag_was_lover') });
  if (sideObj.disdain) tags.push({ cls: 'warn', text: L('tab1.rel.tag_disdain') });
  if (sideObj.foul) tags.push({ cls: 'warn', text: L('tab1.rel.tag_foul') });
  if (sideObj.cheat_open) tags.push({ cls: 'warn', text: L('tab1.rel.tag_cheat_open') });
  if (sideObj.self_confessed) tags.push({ cls: 'info', text: L('tab1.rel.tag_confessed') });
  if (sideObj.last_dumped) tags.push({ cls: '', text: L('tab1.rel.tag_dumped') });

  const tipParts = [`${label} (${aff})`];
  if (rel === 'hate') tipParts.push(L('tab1.hero.tip_hate'));
  const moodThreshold = 40;
  if (sideObj.mood !== undefined && Number(sideObj.mood) < moodThreshold) {
    tipParts.push(L('ov.rel.tip_low_mood', { val: Number(sideObj.mood), th: moodThreshold }));
  }
  if (dev > 0) tipParts.push(`${L('rel.dev')} ${dev}`);
  if (sideObj.how) tipParts.push(L('ov.rel.tip_how', { how: formatLoverHow(sideObj.how, sideObj.how_day) }));
  if (sideObj.waver_to) tipParts.push(L('ov.rel.tip_waver', { who: getShortActorLabel(sideObj.waver_to) }));
  if (sideObj.ex_reason) tipParts.push(L('ov.rel.tip_ex', { reason: formatExReason(sideObj.ex_reason) }));
  if (Array.isArray(sideObj.accepted) && sideObj.accepted.length > 0) {
    const names = sideObj.accepted.map(k => getHeroineName(k, true)).join('、');
    tipParts.push(L('ov.rel.tip_accepted', { names }));
  }
  if (tags.length > 0) tipParts.push(tags.map(t => t.text).join(' / '));

  return { heatCls, label, aff, dev, tags, tip: tipParts.join('｜') };
}

function getManAffHeatClass(val) {
  const n = Number(val) || 0;
  if (n <= -40) return 'heat-m2f-neg-deep';
  if (n < 0) return 'heat-m2f-neg';
  if (n === 0) return 'heat-m2f-zero';
  if (n < 40) return 'heat-m2f-low';
  if (n < 80) return 'heat-m2f-mid';
  return 'heat-m2f-high';
}

function getIntimacyTier(val) {
  const n = Number(val) || 0;
  if (n < 20) return { cls: 'heat-int-hostile', label: L('ov.int.hostile') };
  if (n < 40) return { cls: 'heat-int-distant', label: L('ov.int.distant') };
  if (n < 60) return { cls: 'heat-int-friends', label: L('ov.int.friends') };
  if (n < 80) return { cls: 'heat-int-friendly', label: L('ov.int.friendly') };
  return { cls: 'heat-int-best', label: L('ov.int.best') };
}

function getHostilityHeatClass(val) {
  const n = Number(val) || 0;
  if (n >= 70) return 'heat-hos-high';
  if (n >= 30) return 'heat-hos-mid';
  return 'heat-hos-low';
}

// ==========================================
// 1. 男女關係總覽矩陣（2 選 1 底色基準 ＋ 多選疊加膠囊）
// ==========================================

function calcOverviewStickyMaxHeight(wrapEl) {
  if (!wrapEl || !wrapEl.isConnected) return;
  const rect = wrapEl.getBoundingClientRect();
  const cardEl = wrapEl.closest('.card');
  const cardStyle = cardEl ? getComputedStyle(cardEl) : null;
  const bodyStyle = getComputedStyle(document.body);
  const cardPadB = cardStyle ? (parseFloat(cardStyle.paddingBottom) || 0) : 0;
  const cardBdrB = cardStyle ? (parseFloat(cardStyle.borderBottomWidth) || 0) : 0;
  const bodyPadB = parseFloat(bodyStyle.paddingBottom) || 0;
  const reserve = Math.ceil(cardPadB + cardBdrB + bodyPadB + 10);
  const avail = Math.floor(window.innerHeight - rect.top - reserve);
  wrapEl.style.maxHeight = `${Math.max(260, avail)}px`;
}

function fitOverviewStickyWrap(wrapEl) {
  if (!wrapEl) return;
  const applyHeight = () => calcOverviewStickyMaxHeight(wrapEl);
  requestAnimationFrame(() => {
    applyHeight();
    requestAnimationFrame(applyHeight);
  });
  if (typeof ResizeObserver !== 'undefined') {
    const cardEl = wrapEl.closest('.card');
    if (cardEl && !cardEl._ovFitObserved) {
      cardEl._ovFitObserved = true;
      const ro = new ResizeObserver(() => {
        if (!wrapEl.isConnected) { ro.disconnect(); return; }
        applyHeight();
      });
      ro.observe(cardEl);
    }
  }
  if (!window._ovStickyResizeBound) {
    window._ovStickyResizeBound = true;
    window.addEventListener('resize', () => {
      document.querySelectorAll('.ov-sticky-wrap.is-viewport-fit').forEach(calcOverviewStickyMaxHeight);
    });
  }
}

function getVisualDisplayWidth(str) {
  let w = 0;
  for (const ch of String(str || '')) {
    w += ch.codePointAt(0) > 0xFF ? 2 : 1;
  }
  return w;
}

function formatCompactActorLabel(actorId) {
  if (!actorId || actorId === 'unknown') return L('common.unclear');
  if (actorId === 'pc') {
    const full = saveData?.pc?.name || L('common.pc_default');
    if (getVisualDisplayWidth(full) <= 10) return full;
    return window.CURRENT_LANG_CODE === 'en' ? 'PC' : L('common.pc_default');
  }
  const m = saveData?.men?.[actorId];
  const full = m?.name || actorId;
  if (getVisualDisplayWidth(full) <= 10) return full;
  const firstWord = String(full).trim().split(/\s+/)[0];
  if (firstWord && firstWord !== full && firstWord.length <= 6 && getVisualDisplayWidth(firstWord) <= 10) {
    return `${firstWord}…`;
  }
  const chars = Array.from(String(full).trim());
  let out = '';
  let usedW = 0;
  for (let i = 0; i < chars.length && i < 6; i++) {
    const cw = chars[i].codePointAt(0) > 0xFF ? 2 : 1;
    if (usedW + cw > 10) break;
    out += chars[i];
    usedW += cw;
  }
  return `${out || chars.slice(0, 4).join('')}…`;
}

function getOverviewHeroineStatusBadgeHtml(hObj) {
  const preg = hObj?.self?.pregnancy;
  const pDays = Number(preg?.days) || 0;
  const isPreg = pDays > 0 || Boolean(preg?.by);
  if (!isPreg) return getHeroineStatusBadgeHtml(hObj);

  const byId = preg?.by || '';
  const belId = preg?.believes || '';
  const fullBy = byId ? (byId === 'unknown' ? L('common.unclear') : getShortActorLabel(byId)) : L('common.unclear');
  const shortBy = formatCompactActorLabel(byId);

  const tipParts = [
    L('badge.preg', { days: pDays, father: fullBy }),
    `${L('tab1.hero.preg_by')}：${fullBy}`
  ];
  if (belId) {
    const fullBel = belId === 'unknown' ? L('common.unclear') : getShortActorLabel(belId);
    tipParts.push(`${L('tab1.hero.preg_believes')}：${fullBel}`);
  }
  const safeTip = tipParts.join('｜').replace(/"/g, '&quot;');
  const labelText = L('badge.preg', { days: pDays, father: shortBy });

  return `<span class="mini-tag ov-preg-badge" title="${safeTip}">${labelText}</span>`;
}

function renderRelMatrixOverview(area) {
  if (!saveData?.heroines) return;
  const manKeys = getActiveManKeys();
  const hKeys = getAllHeroineKeys();

  const card = document.createElement('div');
  card.className = 'card';

  const anchor = getSavedCycleAnchor();
  const h3 = document.createElement('h3');
  h3.innerHTML = `<span>${L('ov.rel.title')}</span>`;

  const ctrlGroup = document.createElement('div');
  ctrlGroup.className = 'ov-toolbar-right';

  // (1) 2 選 1 底色基準
  const baseSeg = document.createElement('div');
  baseSeg.className = 'ov-seg-group';
  [
    { id: 'f2m', label: L('ov.rel.base_f2m') },
    { id: 'm2f', label: L('ov.rel.base_m2f') }
  ].forEach(m => {
    const b = document.createElement('button');
    b.className = `ov-seg-btn ${ovRelPrefs.base === m.id ? 'active' : ''}`;
    b.textContent = m.label;
    b.onclick = () => { ovRelPrefs.base = m.id; saveOvRelPrefs(); renderEditor(); };
    baseSeg.appendChild(b);
  });
  ctrlGroup.appendChild(baseSeg);

  // (2) 多選疊加資訊膠囊（純 v0.14+ 目標標籤）
  const layerGroup = document.createElement('div');
  layerGroup.className = 'pill-group';
  [
    { key: 'both',      label: L('ov.rel.layer_both') },
    { key: 'favTarget', label: L('ov.rel.layer_tgt_only') },
    { key: 'dev',       label: L('ov.rel.layer_dev') },
    { key: 'fullFlags', label: L('ov.rel.layer_full_flags') }
  ].forEach(ly => {
    const p = document.createElement('span');
    p.className = `pill ${ovRelPrefs[ly.key] ? 'selected' : ''}`;
    p.textContent = ly.label;
    p.onclick = () => { ovRelPrefs[ly.key] = !ovRelPrefs[ly.key]; saveOvRelPrefs(); renderEditor(); };
    layerGroup.appendChild(p);
  });
  ctrlGroup.appendChild(layerGroup);

  // (3) 危險日基準定位
  const cycleBtn = document.createElement('button');
  cycleBtn.className = anchor ? 'small-btn secondary' : 'small-btn info-btn';
  cycleBtn.textContent = anchor ? L('tab1.rel_matrix.btn_anchor', { day: anchor.baseDay }) : L('tab1.rel_matrix.btn_cal');
  cycleBtn.onclick = () => openCycleAnchorModal();
  ctrlGroup.appendChild(cycleBtn);

  h3.appendChild(ctrlGroup);
  card.appendChild(h3);

  if (!anchor) {
    const uncalBanner = document.createElement('div');
    uncalBanner.className = 'hint';
    uncalBanner.style.cssText = 'border-left:3px solid #f9e2af; color:#f9e2af;';
    uncalBanner.innerHTML = L('tab1.rel_matrix.uncal_banner');
    card.appendChild(uncalBanner);
  }

  const tbl = document.createElement('table');
  const partnerColCount = 1 + manKeys.length;
  tbl.className = `rel-table ov-heat-table ov-rel-matrix-table${partnerColCount <= 3 ? ' is-few-cols' : ''}`;

  const showManHeaderBadges = ovRelPrefs.base === 'm2f' || ovRelPrefs.both;
  let html = `<thead><tr><th>${L('tab1.rel_matrix.th_hero')}</th>`;
  html += `<th><span class="char-link" onclick="jumpToCharacter('pc')">👤 ${saveData.pc?.name || L('common.pc_default')}</span></th>`;
  manKeys.forEach(mKey => {
    const man = saveData.men[mKey];
    let manBadges = '';
    if (showManHeaderBadges) {
      const bList = [];
      if (man.natural_ntr) bList.push(`<span class="mini-tag warn">${L('tab1.samesex.flag_ntr')}</span>`);
      if (man.gave_up) bList.push(`<span class="mini-tag">${L('tab1.samesex.flag_gave_up')}</span>`);
      if (bList.length > 0) manBadges = `<div class="mini-tag-list">${bList.join('')}</div>`;
    }
    html += `<th><span class="char-link" onclick="jumpToCharacter('man:${mKey}')">🧑 ${man.name || mKey}</span>${manBadges}</th>`;
  });
  html += `</tr></thead><tbody>`;

  hKeys.forEach(hKey => {
    const hObj = saveData.heroines[hKey];
    const statusTag = getOverviewHeroineStatusBadgeHtml(hObj);
    const owedVal = Number(hObj.owed) || 0;
    const owedHtml = owedVal > 0 ? ` <span class="mini-tag warn">${L('tab1.rel_matrix.owed_tag', { val: owedVal })}</span>` : '';

    html += `<tr><td class="ov-row-head"><div>${getHeroNameLinkHtml(hKey, true)}</div><div style="margin-top:4px;">${statusTag}${owedHtml}</div></td>`;

    // PC 欄
    html += buildRelHeatCellHtml({ sideObj: hObj.sides?.pc, manObj: null, hKey });

    // 現存男角欄
    manKeys.forEach(mKey => {
      html += buildRelHeatCellHtml({ sideObj: hObj.sides?.[mKey], manObj: saveData.men[mKey], hKey });
    });

    html += `</tr>`;
  });

  html += `</tbody>`;
  tbl.innerHTML = html;
  const tblWrap = document.createElement('div');
  tblWrap.className = 'ov-sticky-wrap is-viewport-fit';
  tblWrap.appendChild(tbl);
  card.appendChild(tblWrap);
  area.appendChild(card);
  fitOverviewStickyWrap(tblWrap);
}

function buildRelHeatCellHtml({ sideObj, manObj, hKey }) {
  const isM2FBase = ovRelPrefs.base === 'm2f';
  const showBoth = ovRelPrefs.both;
  const showFavTgt = ovRelPrefs.favTarget;
  const showDev = ovRelPrefs.dev;
  const showFull = ovRelPrefs.fullFlags;

  if (!manObj) {
    // PC 欄
    if (isM2FBase && !showBoth) {
      return `<td class="ov-heat-cell heat-m2f-zero">—</td>`;
    }
    if (!sideObj) return `<td class="ov-heat-cell heat-rel-stranger">—</td>`;
    const meta = getF2MRelMeta(sideObj);
    const heatCls = isM2FBase ? 'heat-m2f-zero' : meta.heatCls;
    const safeTip = String(meta.tip || '').replace(/"/g, '&quot;');
    const devHtml = (showDev && meta.dev > 0) ? `<div class="ov-dev-mini">💗 ${meta.dev}</div>` : '';
    let tagHtml = '';
    if (showFull && meta.tags.length > 0) {
      tagHtml = `<div class="mini-tag-list">${meta.tags.map(t => `<span class="mini-tag ${t.cls}">${t.text}</span>`).join('')}</div>`;
    } else if (!showFull && meta.tags.length > 0) {
      const hasWarn = meta.tags.some(t => t.cls === 'warn');
      tagHtml = `<div class="ov-compact-dot ${hasWarn ? 'warn' : ''}">+${meta.tags.length}</div>`;
    }
    return `<td class="ov-heat-cell ${heatCls}" title="${safeTip}"><div class="ov-rel-lbl">${meta.label}</div><div class="ov-big-num">${meta.aff}</div>${devHtml}${tagHtml}</td>`;
  }

  // 同居男角欄
  const mAff = Number(manObj.affection?.[hKey] ?? 0);
  const meta = getF2MRelMeta(sideObj);
  const heatCls = isM2FBase ? getManAffHeatClass(mAff) : meta.heatCls;

  const tipParts = [];
  if (meta.tip) tipParts.push(meta.tip);
  tipParts.push(`${L('ov.rel.both_m')}➔${L('ov.rel.both_f')} ${mAff}`);
  if (manObj.target === hKey) tipParts.push(L('ov.rel.tag_target'));
  const safeTip = tipParts.join('｜').replace(/"/g, '&quot;');

  const relLblHtml = (!isM2FBase || showBoth) ? `<div class="ov-rel-lbl">${meta.label}</div>` : '';
  let numHtml = '';
  if (showBoth) {
    numHtml = `<div class="ov-both-nums"><span class="dir-f2m">${L('ov.rel.both_f')} <strong>${meta.aff}</strong></span><span class="ov-sep">/</span><span class="dir-m2f">${L('ov.rel.both_m')} <strong>${mAff}</strong></span></div>`;
  } else {
    numHtml = `<div class="ov-big-num">${isM2FBase ? mAff : meta.aff}</div>`;
  }

  const devHtml = (showDev && meta.dev > 0) ? `<div class="ov-dev-mini">💗 ${meta.dev}</div>` : '';

  const extraTags = [];
  if (showFavTgt && manObj.target === hKey) {
    extraTags.push(`<span class="mini-tag warn">${L('ov.rel.tag_target')}</span>`);
  }
  if (showFull && meta.tags.length > 0) {
    meta.tags.forEach(t => extraTags.push(`<span class="mini-tag ${t.cls}">${t.text}</span>`));
  }

  let badgesHtml = '';
  if (extraTags.length > 0) {
    badgesHtml = `<div class="mini-tag-list">${extraTags.join('')}</div>`;
  }
  if (!showFull && (!isM2FBase || showBoth) && meta.tags.length > 0) {
    const hasWarn = meta.tags.some(t => t.cls === 'warn');
    badgesHtml += `<div class="ov-compact-dot ${hasWarn ? 'warn' : ''}">+${meta.tags.length}</div>`;
  }

  return `<td class="ov-heat-cell ${heatCls}" title="${safeTip}">${relLblHtml}${numHtml}${devHtml}${badgesHtml}</td>`;
}

// ==========================================
// 2. 角色動態狀態總覽（純唯讀儀表板）
// ==========================================
function renderStatusBoardOverview(area) {
  const pc = saveData?.pc;
  const hKeys = getAllHeroineKeys();
  const manKeys = getActiveManKeys();

  // --- 頂部：主角精簡摘要條 ---
  if (pc) {
    const pcBar = document.createElement('div');
    pcBar.className = 'card ov-pc-bar';

    const leftPart = document.createElement('div');
    leftPart.className = 'ov-pc-bar-items';
    leftPart.innerHTML = `
      <span class="char-link" onclick="jumpToCharacter('pc')">👤 ${pc.name || L('common.pc_default')}</span>
      <span class="mini-tag info">${L('stat.ap')}: <strong>${saveData.ap ?? 0}</strong></span>
      <span class="mini-tag">${L('stat.stamina')}: <strong>${pc.stamina ?? 0}/${pc.stamina_max ?? 0}</strong></span>
      <span class="mini-tag">${L('stat.money')}: <strong>${pc.money ?? 0}</strong></span>
      <span class="mini-tag">${L('stat.condoms')}: <strong>${pc.condoms ?? 0}</strong></span>
    `;
    leftPart.appendChild(createRoomJumpBtn(pc.room));
    pcBar.appendChild(leftPart);

    const rightPart = document.createElement('div');
    rightPart.className = 'ov-pc-bar-items';
    const pcDateN = Array.isArray(pc.date_plans) ? pc.date_plans.length : 0;
    const pcIntelN = Array.isArray(pc.knowledge) ? pc.knowledge.length : 0;

    const dBtn = document.createElement('button');
    dBtn.className = pcDateN > 0 ? 'small-btn info-btn' : 'small-btn secondary';
    dBtn.textContent = L('btn.dates', { n: pcDateN });
    dBtn.onclick = () => openDatePlansModal('pc');
    rightPart.appendChild(dBtn);

    const iBtn = document.createElement('button');
    iBtn.className = pcIntelN > 0 ? 'small-btn info-btn' : 'small-btn secondary';
    iBtn.textContent = L('btn.intel', { n: pcIntelN });
    iBtn.onclick = () => openKnowledgeModal('pc');
    rightPart.appendChild(iBtn);

    pcBar.appendChild(rightPart);
    area.appendChild(pcBar);
  }

  // --- 上表：女主角動態狀態總覽 ---
  const heroCard = document.createElement('div');
  heroCard.className = 'card';
  heroCard.style.marginBottom = '14px';

  const anchor = getSavedCycleAnchor();
  const hHead = document.createElement('h3');
  hHead.innerHTML = `<span>${L('ov.status.hero_title', { n: hKeys.length })}</span>`;
  const cycleBtn = document.createElement('button');
  cycleBtn.className = anchor ? 'small-btn secondary' : 'small-btn info-btn';
  cycleBtn.textContent = anchor ? L('tab1.rel_matrix.btn_anchor', { day: anchor.baseDay }) : L('tab1.rel_matrix.btn_cal');
  cycleBtn.onclick = () => openCycleAnchorModal();
  hHead.appendChild(cycleBtn);
  heroCard.appendChild(hHead);

  const hTbl = document.createElement('table');
  hTbl.className = 'rel-table ov-status-table';
  hTbl.innerHTML = `<thead><tr>
    <th>${L('ov.status.th_char')}</th>
    <th>${L('ov.status.th_cycle')}</th>
    <th>${L('ov.status.th_room')}</th>
    <th>${L('ov.status.th_lone')}</th>
    <th>${L('ov.status.th_lust')}</th>
    <th>${L('ov.status.th_drunk')}</th>
    <th>${L('ov.status.th_finance')}</th>
    <th>${L('ov.status.th_flags')}</th>
    <th>${L('ov.status.th_alerts')}</th>
  </tr></thead>`;

  const hTbody = document.createElement('tbody');
  hKeys.forEach(hKey => {
    const h = saveData.heroines[hKey];
    const self = h.self || {};
    const tr = document.createElement('tr');

    // 1. 角色
    const tdName = document.createElement('td');
    tdName.innerHTML = getHeroNameLinkHtml(hKey, true);
    tr.appendChild(tdName);

    // 2. 週期 / 懷孕
    const tdCycle = document.createElement('td');
    tdCycle.innerHTML = getOverviewHeroineStatusBadgeHtml(h);
    tr.appendChild(tdCycle);

    // 3. 所在位置
    const tdRoom = document.createElement('td');
    tdRoom.appendChild(createRoomJumpBtn(h.room));
    tr.appendChild(tdRoom);

    // 4. 寂寞
    const loneVal = Number(self.loneliness) || 0;
    const tdLone = document.createElement('td');
    tdLone.className = loneVal >= 80 ? 'ov-val-danger' : (loneVal >= 50 ? 'ov-val-warn' : '');
    tdLone.textContent = loneVal;
    tr.appendChild(tdLone);

    // 5. 性慾
    const lustVal = Number(self.lust) || 0;
    const tdLust = document.createElement('td');
    tdLust.className = lustVal >= 80 ? 'ov-val-danger' : (lustVal >= 60 ? 'ov-val-warn' : '');
    tdLust.textContent = lustVal;
    tr.appendChild(tdLust);

    // 6. 醉意
    const drunkLv = Number(self.drunk) || 0;
    const tdDrunk = document.createElement('td');
    tdDrunk.className = drunkLv >= 2 ? 'ov-val-warn' : (drunkLv === 0 ? 'ov-val-muted' : '');
    tdDrunk.textContent = DRUNK_STAGE_VALS.includes(drunkLv) ? L(`drunk.${drunkLv}`) : L('drunk.other', { val: drunkLv });
    tr.appendChild(tdDrunk);

    // 7. 財務
    const moneyVal = Number(h.money) || 0;
    const owedVal = Number(h.owed) || 0;
    const unpaidVal = Number(saveData.flags?.unpaid_today?.[hKey]) || 0;
    const tdFin = document.createElement('td');
    let finHtml = `<span>${moneyVal}</span>`;
    if (owedVal > 0) finHtml += ` <span class="mini-tag warn">${L('ov.status.owed_tag', { val: owedVal })}</span>`;
    if (unpaidVal > 0) finHtml += ` <span class="mini-tag warn">${L('ov.status.unpaid_tag', { val: unpaidVal })}</span>`;
    tdFin.innerHTML = finHtml;
    tr.appendChild(tdFin);

    // 8. 即時狀態
    const activeSelfFlags = HEROINE_SELF_FLAG_SPECS.filter(f => Boolean(self[f.prop]));
    const tdFlags = document.createElement('td');
    if (activeSelfFlags.length > 0) {
      tdFlags.innerHTML = `<div class="mini-tag-list">${activeSelfFlags.map(f => `<span class="mini-tag info">${f.label}</span>`).join('')}</div>`;
    } else {
      tdFlags.innerHTML = `<span class="ov-val-muted">—</span>`;
    }
    tr.appendChild(tdFlags);

    // 9. 異常與事件提醒
    const tdAlerts = document.createElement('td');
    const alertList = document.createElement('div');
    alertList.className = 'mini-tag-list';
    const addBadge = (text, cls = '', onClick = null, tip = '') => {
      const sp = document.createElement('span');
      sp.className = `mini-tag ${cls}`;
      sp.textContent = text;
      if (tip) sp.title = tip;
      if (onClick) {
        sp.style.cursor = 'pointer';
        sp.onclick = onClick;
      }
      alertList.appendChild(sp);
    };

    // 懷孕待見面攤牌／生父不明待詢問提醒
    const preg = self.pregnancy || {};
    const belId = preg.believes || '';
    if (preg.reveal) {
      if (belId && belId !== 'unknown') {
        const shortBel = formatCompactActorLabel(belId);
        const fullBel = getShortActorLabel(belId);
        const tipBits = [L('ov.status.alert_preg_reveal', { who: fullBel })];
        if (preg.thought) tipBits.push(L('hero.preg.thought'));
        addBadge(L('ov.status.alert_preg_reveal', { who: shortBel }), 'warn', null, tipBits.join('｜'));
      } else {
        addBadge(L('ov.status.alert_preg_unknown_talk'), 'warn', null, L('hero.preg.puzzled.tip'));
      }
    } else if (preg.known && !preg.told && !preg.puzzled && (!belId || belId === 'unknown')) {
      addBadge(L('ov.status.alert_preg_unknown_talk'), 'warn', null, L('hero.preg.puzzled.tip'));
    }

    if (h.leaving && typeof h.leaving === 'object' && Object.keys(h.leaving).length > 0) {
      const lvDays = h.leaving.days ?? h.leaving.rem_days ?? h.leaving.left ?? '';
      addBadge(lvDays !== '' ? L('ov.status.alert_leaving_days', { d: lvDays }) : L('ov.status.alert_leaving'), 'warn');
    }
    if ((Number(self.spite_days) || 0) > 0) addBadge(L('ov.status.alert_spite', { n: self.spite_days }), 'warn');
    if ((Number(self.heartbroken_days) || 0) > 0) addBadge(L('ov.status.alert_hb', { n: self.heartbroken_days }), 'warn');
    if (self.mark?.by) addBadge(L('ov.status.alert_mark', { who: getShortActorLabel(self.mark.by) }), 'warn');
    if (h.lodge_with) addBadge(L('ov.status.alert_lodge', { who: getShortActorLabel(h.lodge_with) }), 'info');
    if (self.body_lean) addBadge(L('ov.status.alert_lean', { who: getShortActorLabel(self.body_lean) }), 'warn');
    if (self.report_due?.man) addBadge(L('ov.status.alert_report', { who: getShortActorLabel(self.report_due.man) }), 'info');
    if (h.pack?.noncon?.hypno) addBadge(L('ov.status.alert_hypno'), 'warn');
    if (h.pack?.noncon?.sleep_drug) addBadge(L('ov.status.alert_sleep'), 'warn');
    if (Array.isArray(h.knowledge) && h.knowledge.length > 0) {
      addBadge(L('ov.status.alert_intel', { n: h.knowledge.length }), 'info', () => openKnowledgeModal('hero', hKey));
    }

    if (alertList.children.length === 0) {
      tdAlerts.innerHTML = `<span class="ov-val-muted">—</span>`;
    } else {
      tdAlerts.appendChild(alertList);
    }
    tr.appendChild(tdAlerts);

    hTbody.appendChild(tr);
  });
  hTbl.appendChild(hTbody);
  const hWrap = document.createElement('div');
  hWrap.className = 'ov-x-scroll-wrap';
  hWrap.appendChild(hTbl);
  heroCard.appendChild(hWrap);
  area.appendChild(heroCard);

  // --- 下表：現存同居男角動態狀態總覽 ---
  const manCard = document.createElement('div');
  manCard.className = 'card';
  manCard.innerHTML = `<h3>${L('ov.status.man_title')}</h3>`;

  if (manKeys.length === 0) {
    const emptyEl = document.createElement('div');
    emptyEl.style.color = '#7f849c';
    emptyEl.textContent = L('tab2.men_matrix.empty');
    manCard.appendChild(emptyEl);
    area.appendChild(manCard);
    return;
  }

  const fmtManAxis = (axis, val) => {
    if (!val) return '';
    const k = `man.axes.${axis}.${val}`;
    const t = L(k);
    return (t && t !== k) ? t : val;
  };

  const mTbl = document.createElement('table');
  mTbl.className = 'rel-table ov-status-table';
  mTbl.innerHTML = `<thead><tr>
    <th>${L('ov.status.th_char')}</th>
    <th>${L('ov.status.th_room')}</th>
    <th>${L('ov.status.th_taste_target')}</th>
    <th>${L('ov.status.th_mood')}</th>
    <th>${L('ov.status.th_lust')}</th>
    <th>${L('ov.status.th_drunk')}</th>
    <th>${L('ov.status.th_finance')}</th>
    <th>${L('ov.status.th_flags')}</th>
    <th>${L('ov.status.th_alerts')}</th>
  </tr></thead>`;

  const mTbody = document.createElement('tbody');
  manKeys.forEach(mKey => {
    const m = saveData.men[mKey];
    const tr = document.createElement('tr');

    // 1. 角色
    const tdName = document.createElement('td');
    tdName.innerHTML = `<span class="char-link" onclick="jumpToCharacter('man:${mKey}')">🧑 ${m.name || mKey}</span>`;
    tr.appendChild(tdName);

    // 2. 所在位置
    const tdRoom = document.createElement('td');
    tdRoom.appendChild(createRoomJumpBtn(m.room));
    tr.appendChild(tdRoom);

    // 3. 偏好 / 目標
    const tdTaste = document.createElement('td');
    const tTrait = fmtManAxis('taste_trait', m.axes?.taste_trait);
    const tScene = fmtManAxis('taste_scene', m.axes?.taste_scene);
    const tasteList = [tTrait, tScene].filter(Boolean);
    const tasteHtml = tasteList.length > 0
      ? `<span style="color:#f9e2af; font-size:0.86em;">${tasteList.join(' · ')}</span>`
      : `<span class="ov-val-muted">—</span>`;
    const tgtHtml = m.target
      ? `<div style="margin-top:2px;"><span class="${getHeroColorClass(m.target)}">🎯 ${getHeroineName(m.target, true)}</span></div>`
      : '';
    tdTaste.innerHTML = `${tasteHtml}${tgtHtml}`;
    tr.appendChild(tdTaste);

    // 4. 心情（低於 40 即跨日扣好感）
    const moodVal = Number(m.mood ?? 50);
    const tdMood = document.createElement('td');
    const isMoodDanger = moodVal < 40;
    const isMoodWarn = moodVal <= 45;
    tdMood.className = isMoodDanger ? 'ov-val-danger' : (isMoodWarn ? 'ov-val-warn' : '');
    tdMood.textContent = moodVal;
    tr.appendChild(tdMood);

    // 5. 性慾
    const lustVal = Number(m.lust) || 0;
    const tdLust = document.createElement('td');
    tdLust.className = lustVal >= 80 ? 'ov-val-danger' : (lustVal >= 60 ? 'ov-val-warn' : '');
    tdLust.textContent = lustVal;
    tr.appendChild(tdLust);

    // 6. 醉意
    const drunkLv = Number(m.drunk) || 0;
    const tdDrunk = document.createElement('td');
    tdDrunk.className = drunkLv >= 2 ? 'ov-val-warn' : (drunkLv === 0 ? 'ov-val-muted' : '');
    tdDrunk.textContent = DRUNK_STAGE_VALS.includes(drunkLv) ? L(`drunk.${drunkLv}`) : L('drunk.other', { val: drunkLv });
    tr.appendChild(tdDrunk);

    // 7. 財務
    const moneyVal = Number(m.money) || 0;
    const owedVal = Number(m.owed) || 0;
    const tdFin = document.createElement('td');
    tdFin.innerHTML = owedVal > 0
      ? `<span>${moneyVal}</span> <span class="mini-tag warn">${L('ov.status.owed_tag', { val: owedVal })}</span>`
      : `<span>${moneyVal}</span>`;
    tr.appendChild(tdFin);

    // 8. 狀態標籤
    const activeFlags = MAN_FLAG_SPECS.filter(f => Boolean(m[f.prop]));
    const tdFlags = document.createElement('td');
    if (activeFlags.length > 0) {
      tdFlags.innerHTML = `<div class="mini-tag-list">${activeFlags.map(f => `<span class="mini-tag ${f.prop === 'natural_ntr' ? 'warn' : ''}">${f.label}</span>`).join('')}</div>`;
    } else {
      tdFlags.innerHTML = `<span class="ov-val-muted">—</span>`;
    }
    tr.appendChild(tdFlags);

    // 9. 特殊提醒
    const tdAlerts = document.createElement('td');
    const alertList = document.createElement('div');
    alertList.className = 'mini-tag-list';
    const addBadge = (text, cls = '', onClick = null) => {
      const sp = document.createElement('span');
      sp.className = `mini-tag ${cls}`;
      sp.textContent = text;
      if (onClick) { sp.style.cursor = 'pointer'; sp.onclick = onClick; }
      alertList.appendChild(sp);
    };

    if (Array.isArray(m.date_plans) && m.date_plans.length > 0) {
      addBadge(L('ov.status.alert_dates', { n: m.date_plans.length }), 'info', () => openDatePlansModal('man', mKey));
    }
    if (m.pack?.noncon?.held?.kind) addBadge(L('ov.status.alert_held'), 'warn');
    if ((Number(m.hands_off?.days) || 0) > 0 && m.hands_off?.id) {
      addBadge(L('ov.status.alert_hoff', { who: getHeroineName(m.hands_off.id, true), d: m.hands_off.days }), '');
    }
    if ((Number(m.steer?.days) || 0) > 0 && m.steer?.id) {
      addBadge(L('ov.status.alert_steer', { who: getHeroineName(m.steer.id, true), d: m.steer.days }), 'warn');
    }
    const wonCount = Array.isArray(m.won) ? m.won.length : (m.won && typeof m.won === 'object' ? Object.keys(m.won).length : 0);
    if (wonCount > 0) {
      addBadge(L('ov.status.alert_won', { n: wonCount }), 'info', () => openManAdvancedModal(mKey));
    }
    if (Array.isArray(m.tossed) && m.tossed.length > 0) {
      addBadge(L('ov.status.alert_tossed', { n: m.tossed.length }), '', () => openManAdvancedModal(mKey));
    }
    if (Array.isArray(m.knowledge) && m.knowledge.length > 0) {
      addBadge(L('ov.status.alert_intel', { n: m.knowledge.length }), 'info', () => openKnowledgeModal('man', mKey));
    }

    if (alertList.children.length === 0) {
      tdAlerts.innerHTML = `<span class="ov-val-muted">—</span>`;
    } else {
      tdAlerts.appendChild(alertList);
    }
    tr.appendChild(tdAlerts);

    mTbody.appendChild(tr);
  });
  mTbl.appendChild(mTbody);
  const mWrap = document.createElement('div');
  mWrap.className = 'ov-x-scroll-wrap';
  mWrap.appendChild(mTbl);
  manCard.appendChild(mWrap);
  area.appendChild(manCard);
}

// ==========================================
// 3. 同性與敵對總覽（唯讀熱力表 ＋ 批次編輯彈窗）
// ==========================================
function renderSameSexOverview(area) {
  const hKeys = getAllHeroineKeys();
  const manKeys = getActiveManKeys();

  const headerCard = document.createElement('div');
  headerCard.className = 'card';
  headerCard.style.marginBottom = '14px';
  const h3 = document.createElement('h3');
  h3.style.marginBottom = '0';
  h3.style.borderBottom = 'none';
  h3.style.paddingBottom = '0';
  h3.innerHTML = `<span>${L('ov.samesex.title')}</span>`;

  const batchBtn = document.createElement('button');
  batchBtn.className = 'small-btn info-btn';
  batchBtn.textContent = L('ov.samesex.btn_batch');
  batchBtn.onclick = () => openSameSexBatchEditModal();
  h3.appendChild(batchBtn);
  headerCard.appendChild(h3);
  area.appendChild(headerCard);

  const grid = document.createElement('div');
  grid.className = `ov-samesex-grid${hKeys.length > 6 ? ' is-stacked' : ''}`;

  // --- 女角 N×N 親密度熱力表（缺鍵時仍以預設值 50 唯讀呈現） ---
  if (hKeys.length > 0) {
    const hCard = document.createElement('div');
    hCard.className = 'card';
    hCard.innerHTML = `<h3>${L('ov.samesex.hero_card')}</h3>`;

    const tbl = document.createElement('table');
    tbl.className = 'rel-table ov-heat-table';
    let html = `<thead><tr><th>${L('tab1.rel_matrix.th_hero')}</th>`;
    hKeys.forEach(k => {
      html += `<th><span class="char-link ${getHeroColorClass(k)}" onclick="jumpToCharacter('hero:${k}')">${getHeroineName(k, true)}</span></th>`;
    });
    html += `</tr></thead><tbody>`;

    hKeys.forEach(rKey => {
      html += `<tr><td class="ov-row-head">${getHeroNameLinkHtml(rKey, false)}</td>`;
      hKeys.forEach(cKey => {
        if (rKey === cKey) {
          html += `<td class="ov-val-muted">—</td>`;
        } else {
          const val = Number(saveData.intimacy?.[rKey]?.[cKey] ?? 50);
          const tier = getIntimacyTier(val);
          html += `<td class="ov-heat-cell ${tier.cls}"><div class="ov-big-num">${val}</div><div class="ov-sub-lbl">${tier.label}</div></td>`;
        }
      });
      html += `</tr>`;
    });
    html += `</tbody>`;
    tbl.innerHTML = html;
    const hWrap = document.createElement('div');
    hWrap.className = 'ov-x-scroll-wrap';
    hWrap.appendChild(tbl);
    hCard.appendChild(hWrap);
    grid.appendChild(hCard);
  }

  // --- 現存房客心情、對主角好感與彼此敵對熱力表 ---
  const mCard = document.createElement('div');
  mCard.className = 'card';
  mCard.innerHTML = `<h3>${L('ov.samesex.men_card')}</h3>`;

  if (manKeys.length === 0) {
    const emptyEl = document.createElement('div');
    emptyEl.style.color = '#7f849c';
    emptyEl.textContent = L('ov.samesex.men_empty');
    mCard.appendChild(emptyEl);
  } else {
    const tbl = document.createElement('table');
    tbl.className = 'rel-table ov-heat-table';
    const pcName = saveData.pc?.name || L('common.pc_default');
    let html = `<thead><tr>
      <th>${L('tab1.samesex.th_man')}</th>
      <th>${L('tab1.samesex.th_mood')}</th>
      <th>${L('tab1.samesex.th_aff_pc', { name: pcName })}</th>`;
    manKeys.forEach(mKey => {
      html += `<th>${L('tab1.samesex.th_hos', { name: saveData.men[mKey].name || mKey })}</th>`;
    });
    html += `</tr></thead><tbody>`;

    manKeys.forEach(rKey => {
      const man = saveData.men[rKey];
      const moodVal = Number(man.mood ?? 50);
      const pcAff = Number(man.affection?.pc ?? 0);
      const moodCls = moodVal < 40
        ? 'ov-val-danger'
        : (moodVal <= 45 ? 'ov-val-warn' : '');
      const pcHeat = getManAffHeatClass(pcAff);

      html += `<tr><td class="ov-row-head"><span class="char-link" onclick="jumpToCharacter('man:${rKey}')">🧑 ${man.name || rKey}</span></td>`;
      html += `<td class="${moodCls}"><strong>${moodVal}</strong></td>`;
      html += `<td class="ov-heat-cell ${pcHeat}"><div class="ov-big-num">${pcAff}</div></td>`;

      manKeys.forEach(cKey => {
        if (rKey === cKey) {
          html += `<td class="ov-val-muted">—</td>`;
        } else {
          const hos = Number(man.hostility?.[cKey] ?? 0);
          const hosCls = getHostilityHeatClass(hos);
          html += `<td class="ov-heat-cell ${hosCls}"><div class="ov-big-num">${hos}</div></td>`;
        }
      });
      html += `</tr>`;
    });
    html += `</tbody>`;
    tbl.innerHTML = html;
    const mWrap = document.createElement('div');
    mWrap.className = 'ov-x-scroll-wrap';
    mWrap.appendChild(tbl);
    mCard.appendChild(mWrap);
  }

  grid.appendChild(mCard);
  area.appendChild(grid);
}

// ==========================================
// 彈窗：同性親密度與男角敵對「批次編輯」
// ==========================================
function openSameSexBatchEditModal() {
  openModal(L('ov.samesex.modal_title'), renderSameSexBatchEditModal);
}

function renderSameSexBatchEditModal(body) {
  const hKeys = getAllHeroineKeys();
  const manKeys = getActiveManKeys();

  const hint = document.createElement('div');
  hint.className = 'hint';
  hint.textContent = L('ov.samesex.modal_hint');
  body.appendChild(hint);

  // --- 上半部：女角親密度 6×6 批次編輯（僅保留：遊戲開局預設 / 還原存檔） ---
  if (!saveData.intimacy) saveData.intimacy = {};
  const hCard = document.createElement('div');
  hCard.className = 'card compare-wrap';
  hCard.style.marginBottom = '14px';

  const hHead = document.createElement('h3');
  hHead.innerHTML = `<span>${L('tab1.samesex.hero_title')}</span>`;
  const hBtns = document.createElement('div');
  hBtns.style.cssText = 'display:flex; gap:6px; flex-wrap:wrap;';

  const btnDefInt = document.createElement('button');
  btnDefInt.className = 'small-btn secondary';
  btnDefInt.textContent = L('ov.samesex.btn_hero_default');
  btnDefInt.onclick = () => {
    hKeys.forEach(r => {
      if (!saveData.intimacy[r]) saveData.intimacy[r] = {};
      hKeys.forEach(c => {
        if (r !== c) saveData.intimacy[r][c] = DEFAULT_HEROINE_INTIMACY[r]?.[c] ?? 50;
      });
    });
    notifyDataChanged();
  };
  hBtns.appendChild(btnDefInt);

  const btnRevInt = document.createElement('button');
  btnRevInt.className = 'small-btn secondary';
  btnRevInt.textContent = L('ov.samesex.btn_revert_save');
  btnRevInt.onclick = () => {
    if (initialSaveData?.intimacy) {
      saveData.intimacy = structuredClone(initialSaveData.intimacy);
      notifyDataChanged();
    }
  };
  hBtns.appendChild(btnRevInt);

  hHead.appendChild(hBtns);
  hCard.appendChild(hHead);

  const tbl2 = document.createElement('table');
  tbl2.className = 'rel-table';
  let th2 = `<thead><tr><th>${L('tab1.rel_matrix.th_hero')}</th>`;
  hKeys.forEach(k => th2 += `<th class="${getHeroColorClass(k)}">🎀 ${getHeroineName(k, true)}</th>`);
  th2 += `</tr></thead>`;
  tbl2.innerHTML = th2;

  const tbody2 = document.createElement('tbody');
  hKeys.forEach(rKey => {
    const tr = document.createElement('tr');
    const tdName = document.createElement('td');
    tdName.innerHTML = `<strong class="${getHeroColorClass(rKey)}">🎀 ${getHeroineName(rKey, true)}</strong>`;
    tr.appendChild(tdName);

    hKeys.forEach(cKey => {
      const td = document.createElement('td');
      if (rKey === cKey) {
        td.textContent = '—';
        td.style.color = '#585b70';
      } else {
        if (!saveData.intimacy[rKey]) saveData.intimacy[rKey] = {};
        if (saveData.intimacy[rKey][cKey] === undefined) saveData.intimacy[rKey][cKey] = 50;

        const inpCtrl = createInput(saveData.intimacy[rKey], cKey, 'number', null, (num) => {
          if (!saveData.intimacy[cKey]) saveData.intimacy[cKey] = {};
          saveData.intimacy[cKey][rKey] = num;
        }, false, ['intimacy', rKey, cKey]);
        inpCtrl.querySelector('input').classList.add('w-num-sm');
        td.appendChild(inpCtrl);
      }
      tr.appendChild(td);
    });
    tbody2.appendChild(tr);
  });
  tbl2.appendChild(tbody2);
  hCard.appendChild(tbl2);
  body.appendChild(hCard);

  // --- 下半部：同居人對主角好感與敵對批次編輯（僅保留：敵對清 0 / 對主角滿 100 / 還原存檔） ---
  if (manKeys.length > 0) {
    const mCard = document.createElement('div');
    mCard.className = 'card compare-wrap';

    const mHead = document.createElement('h3');
    mHead.innerHTML = `<span>${L('ov.samesex.men_card')}</span>`;
    const mBtns = document.createElement('div');
    mBtns.style.cssText = 'display:flex; gap:6px; flex-wrap:wrap;';

    const btnHosZero = document.createElement('button');
    btnHosZero.className = 'small-btn secondary';
    btnHosZero.textContent = L('ov.samesex.btn_hos_zero');
    btnHosZero.onclick = () => {
      manKeys.forEach(r => {
        const man = saveData.men[r];
        if (!man.hostility) man.hostility = {};
        manKeys.forEach(c => { if (r !== c) man.hostility[c] = 0; });
      });
      notifyDataChanged();
    };
    mBtns.appendChild(btnHosZero);

    const btnPcMax = document.createElement('button');
    btnPcMax.className = 'small-btn green-btn';
    btnPcMax.textContent = L('ov.samesex.btn_pc_max');
    btnPcMax.onclick = () => {
      manKeys.forEach(r => {
        const man = saveData.men[r];
        if (!man.affection) man.affection = {};
        man.affection.pc = 100;
      });
      notifyDataChanged();
    };
    mBtns.appendChild(btnPcMax);

    const btnRevMen = document.createElement('button');
    btnRevMen.className = 'small-btn secondary';
    btnRevMen.textContent = L('ov.samesex.btn_revert_save');
    btnRevMen.onclick = () => {
      manKeys.forEach(r => {
        const man = saveData.men[r];
        const origMan = initialSaveData?.men?.[r];
        if (!man.affection) man.affection = {};
        if (!man.hostility) man.hostility = {};
        man.affection.pc = origMan?.affection?.pc ?? 0;
        manKeys.forEach(c => {
          if (r !== c) man.hostility[c] = origMan?.hostility?.[c] ?? 0;
        });
      });
      notifyDataChanged();
    };
    mBtns.appendChild(btnRevMen);

    mHead.appendChild(mBtns);
    mCard.appendChild(mHead);

    const tbl = document.createElement('table');
    tbl.className = 'rel-table';
    const pcName = saveData.pc?.name || L('common.pc_default');
    let thM = `<thead><tr>
      <th>${L('tab1.samesex.th_man')}</th>
      <th title="${L('common.param_prefix', { param: 'affection.pc' })}">${L('tab1.samesex.th_aff_pc', { name: pcName })}</th>`;
    manKeys.forEach(mKey => {
      thM += `<th title="${L('common.param_prefix', { param: `hostility.${mKey}` })}">${L('tab1.samesex.th_hos', { name: saveData.men[mKey].name || mKey })}</th>`;
    });
    thM += `</tr></thead>`;
    tbl.innerHTML = thM;

    const tbody = document.createElement('tbody');
    manKeys.forEach(rKey => {
      const man = saveData.men[rKey];
      if (!man.affection) man.affection = {};
      if (man.affection.pc === undefined) man.affection.pc = 0;
      if (!man.hostility) man.hostility = {};

      const tr = document.createElement('tr');
      const tdName = document.createElement('td');
      tdName.innerHTML = `<strong>🧑 ${man.name || rKey}</strong>`;
      tr.appendChild(tdName);

      const tdPcAff = document.createElement('td');
      const pcCtrl = createInput(man.affection, 'pc', 'number', null, null, false, ['men', rKey, 'affection', 'pc']);
      pcCtrl.querySelector('input').classList.add('w-num-sm');
      tdPcAff.appendChild(pcCtrl);
      tr.appendChild(tdPcAff);

      manKeys.forEach(cKey => {
        const tdHos = document.createElement('td');
        if (rKey === cKey) {
          tdHos.textContent = '—';
          tdHos.style.color = '#585b70';
        } else {
          if (man.hostility[cKey] === undefined) man.hostility[cKey] = 0;
          const hosCtrl = createInput(man.hostility, cKey, 'number', null, null, false, ['men', rKey, 'hostility', cKey]);
          hosCtrl.querySelector('input').classList.add('w-num-sm');
          tdHos.appendChild(hosCtrl);
        }
        tr.appendChild(tdHos);
      });
      tbody.appendChild(tr);
    });

    tbl.appendChild(tbody);
    mCard.appendChild(tbl);
    body.appendChild(mCard);
  }
}