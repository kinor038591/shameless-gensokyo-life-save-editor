// === 主分頁「📊 總覽與戰況」（tab_overview.js）：狀態與關係總覽（純唯讀門面 ＋ 懶寫入批次編輯彈窗） ===

const OV_REL_PREFS_KEY = 'sgl_editor_ov_rel_prefs_v1';
const ovRelPrefs = (() => {
  const def = {
    base: 'f2m', // 'f2m' | 'm2f'
    both: false,
    favTarget: false,
    taste: false,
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
        taste: Boolean(saved.taste),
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

function resetOvRelPrefsState() {
  ovRelPrefs.base = 'f2m';
  ovRelPrefs.both = false;
  ovRelPrefs.favTarget = false;
  ovRelPrefs.taste = false;
  ovRelPrefs.dev = false;
  ovRelPrefs.fullFlags = false;
}

// 遊戲開局預設女角同性親密度（由 heroine_registry.js 單一事實來源提供，未列組合預設 50）
function getDefaultHeroineIntimacy(a, b) {
  if (typeof getDefaultIntimacyBetween === 'function') {
    const val = getDefaultIntimacyBetween(a, b);
    if (val !== null && val !== undefined) return val;
  }
  return 50;
}

function getHeroineIntimacyVal(a, b, root = saveData) {
  const raw = root?.intimacy?.[a]?.[b];
  return raw !== undefined ? Number(raw) : getDefaultHeroineIntimacy(a, b);
}

function formatExReason(reason) {
  if (!reason) return '';
  const txt = L(`side.ex_reason.${reason}`);
  return (txt && txt !== `side.ex_reason.${reason}`) ? txt : reason;
}

function formatLoverHow(how, howDay = 0) {
  if (!how) return '';
  const txt = L(`side.how.${how}`);
  const label = (txt && txt !== `side.how.${how}`) ? txt : how;
  return Number(howDay) > 0 ? `${label} (D${howDay})` : label;
}

function getHeroColorClass(hKey) {
  const id = String(hKey || '').trim();
  if (!id || !/^[a-zA-Z0-9_-]+$/.test(id)) return '';
  if ((typeof isKnownHeroineId === 'function' && isKnownHeroineId(id))
    || (typeof HEROINE_NAMES !== 'undefined' && HEROINE_NAMES[id])
    || (typeof saveData !== 'undefined' && saveData?.heroines?.[id])) {
    return `hc-${id}`;
  }
  return '';
}

function getHeroNameLinkHtml(hKey, showResDot = true) {
  const hObj = saveData?.heroines?.[hKey];
  const hShort = escapeHtml(getHeroineName(hKey, true));
  const colorCls = getHeroColorClass(hKey);
  let resBadge = '';
  if (showResDot && hObj) {
    // B5-BUG-06：own_rooms 與 lodge_with 改為獨立並列顯示，並存異常一目了然
    const ownRoom = saveData?.own_rooms?.[hKey];
    if (ownRoom) {
      resBadge += ` <span class="ov-res-dot" title="${escapeHtml(L('ov.rel.badge_res_tip'))}">${escapeHtml(L('ov.rel.badge_res'))}</span>`;
    }
    if (hObj.lodge_with) {
      const manName = saveData?.men?.[hObj.lodge_with]?.name || hObj.lodge_with;
      resBadge += ` <span class="ov-res-dot lodge" title="${escapeHtml(L('ov.rel.badge_lodge_tip', { man: manName }))}">${escapeHtml(L('ov.rel.badge_lodge'))}</span>`;
    }
  }
  return `<span class="char-link ${colorCls}" role="button" tabindex="0" data-jump-char="hero:${escapeHtml(hKey)}">${hShort}</span>${resBadge}`;
}

function getRoomSightLabel(sightKey) {
  if (!sightKey) return '';
  const t = L(`map.sight.${sightKey}`);
  return (t && t !== `map.sight.${sightKey}`) ? t : sightKey;
}

function formatRoomLocationMeta(roomId) {
  if (!roomId) return { zoneShort: '', roomTitle: '—', fullTip: '', sight: '', sightLabel: '', isLocked: false };
  const rawRoom = L(`map.room.${roomId}`);
  const roomTitle = (typeof formatDynamicRoomLabel === 'function')
    ? formatDynamicRoomLabel(roomId, { withBuildingPrefix: false })
    : ((rawRoom && rawRoom !== `map.room.${roomId}`) ? rawRoom : roomId);

  // B5-ENH-01：直接複用 getRoomMetaById(roomId) 的 zoneId，省去雙層線性掃描
  const rMeta = typeof getRoomMetaById === 'function' ? getRoomMetaById(roomId) : null;
  let zoneTitle = '';
  let zoneShort = '';
  const zId = rMeta?.zoneId || '';
  if (zId) {
    zoneShort = typeof getMapZoneLabel === 'function' ? getMapZoneLabel(zId, false) : L(`map.zone.${zId}`);
    zoneTitle = typeof getMapZoneLabel === 'function' ? getMapZoneLabel(zId, true) : `${rMeta.zoneIcon ? rMeta.zoneIcon + ' ' : ''}${zoneShort}`;
  } else if (typeof MAP_ZONES_DEF !== 'undefined') {
    const z = MAP_ZONES_DEF.find(item => item.rooms.some(r => r.id === roomId));
    if (z) {
      zoneShort = typeof getMapZoneLabel === 'function' ? getMapZoneLabel(z.id, false) : L(`map.zone.${z.id}`);
      zoneTitle = typeof getMapZoneLabel === 'function' ? getMapZoneLabel(z.id, true) : `${z.icon ? z.icon + ' ' : ''}${zoneShort}`;
    }
  }
  const sight = rMeta?.sight || '';
  const sightLabel = getRoomSightLabel(sight);
  const isLocked = Boolean(saveData?.locks?.[roomId]);

  const fullRoomTitle = (typeof isDynamicGuestRoomId === 'function' && isDynamicGuestRoomId(roomId) && typeof formatDynamicRoomLabel === 'function')
    ? formatDynamicRoomLabel(roomId, { withBuildingPrefix: false, maxNames: 99 })
    : roomTitle;
  const tipParts = [zoneTitle ? `${zoneTitle}｜${fullRoomTitle} (${roomId})` : `${fullRoomTitle} (${roomId})`];
  if (sightLabel) tipParts.push(`${L('map.sight.prefix')}${sightLabel}`);
  if (isLocked) tipParts.push(L('ov.status.loc_locked_note'));

  return {
    zoneShort,
    roomTitle,
    sight,
    sightLabel,
    isLocked,
    fullTip: tipParts.join('｜')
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
  btn.type = 'button';
  btn.className = 'ov-room-btn';
  if (meta.isLocked) {
    btn.style.borderColor = '#f38ba899';
  }
  btn.title = `${meta.fullTip} - ${L('ov.status.open_map_tip')}`;
  const lockHtml = meta.isLocked ? ' <span style="color:#f38ba8;">🔒</span>' : '';
  btn.innerHTML = meta.zoneShort
    ? `<span class="ov-zone-sub">${escapeHtml(meta.zoneShort)}</span> ${escapeHtml(meta.roomTitle)}${lockHtml}`
    : `${escapeHtml(meta.roomTitle)}${lockHtml}`;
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
    label += sideObj.is_public ? L('char.rel.public_suffix') : L('char.rel.secret_suffix');
  } else if (rel === 'hate') {
    label = aff < -40 ? L('char.rel.hate_deep') : L('char.rel.hate_mild');
  }

  let heatCls = 'heat-rel-stranger';
  if (rel === 'lover') heatCls = sideObj.is_public ? 'heat-rel-lover-pub' : 'heat-rel-lover-sec';
  else if (rel === 'crush') heatCls = 'heat-rel-crush';
  else if (rel === 'wavering') heatCls = 'heat-rel-wavering';
  else if (rel === 'quarrel') heatCls = 'heat-rel-quarrel';
  else if (rel === 'friend') heatCls = 'heat-rel-friend';
  else if (rel === 'ex') heatCls = 'heat-rel-ex';
  else if (rel === 'hate') heatCls = aff < -40 ? 'heat-rel-hate-deep' : 'heat-rel-hate-mild';
  else if (rel === 'coerced') heatCls = 'heat-rel-coerced';
  else if (rel === 'submit') heatCls = 'heat-rel-submit';
  else if (aff >= 80) heatCls = 'heat-rel-crush';
  else if (aff >= 40) heatCls = 'heat-rel-friend';

  const curDay = Number(saveData?.day) || 1;
  const tags = [];
  if ((Number(sideObj.avoid_until) || 0) >= curDay) {
    const rem = Number(sideObj.avoid_until) - curDay + 1;
    tags.push({ cls: 'warn', text: L('char.rel.tag_avoid', { days: rem }) });
  }
  if (sideObj.is_public && rel !== 'lover' && rel !== 'wavering') {
    tags.push({ cls: 'info', text: L('char.rel.tag_public') });
  }
  if (sideObj.was_lover && rel !== 'lover') tags.push({ cls: '', text: L('char.rel.tag_was_lover') });
  if (sideObj.disdain) tags.push({ cls: 'warn', text: L('char.rel.tag_disdain') });
  if (sideObj.foul) tags.push({ cls: 'warn', text: L('char.rel.tag_foul') });
  if (sideObj.cheat_open) tags.push({ cls: 'warn', text: L('char.rel.tag_cheat_open') });
  if (sideObj.self_confessed) tags.push({ cls: 'info', text: L('char.rel.tag_confessed') });
  if (sideObj.last_dumped) tags.push({ cls: '', text: L('char.rel.tag_dumped') });

  const tipParts = [`${label} (${aff})`];
  if (rel === 'hate') tipParts.push(L('char.hero.tip_hate'));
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
  if (n < -40) return 'heat-m2f-neg-deep';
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

function formatCompactActorLabel(actorId) {
  const measureWidth = (s) => (typeof calcVisualTextWidth === 'function' ? calcVisualTextWidth(s) : String(s || '').length);
  if (!actorId || actorId === 'unknown') return L('common.unclear');
  if (actorId === 'pc') {
    const full = saveData?.pc?.name || L('common.pc_default');
    if (measureWidth(full) <= 10) return full;
    return window.CURRENT_LANG_CODE === 'en' ? 'PC' : L('common.pc_default');
  }
  let full = '';
  if ((typeof HEROINE_NAMES !== 'undefined' && HEROINE_NAMES[actorId]) || saveData?.heroines?.[actorId]) {
    full = getHeroineName(actorId, true);
  } else {
    const m = saveData?.men?.[actorId];
    full = m?.name || actorId;
  }
  if (measureWidth(full) <= 10) return full;
  const firstWord = String(full).trim().split(/\s+/)[0];
  if (firstWord && firstWord !== full && firstWord.length <= 6 && measureWidth(firstWord) <= 10) {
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
  const activeDrugs = Array.isArray(hObj?.self?.drugs) ? hObj.self.drugs : [];
  const hasOvul = activeDrugs.includes('ovul');
  const ovulTip = escapeHtml(L('ov.chart.rf_ovul'));
  const ovulHtml = hasOvul
    ? ` <span class="mini-tag" style="border-color:#cba6f7aa; color:#f5c2e7; background:#cba6f720; padding:1px 5px;" title="${ovulTip}">💊</span>`
    : '';

  const preg = hObj?.self?.pregnancy;
  const stage = (typeof getHeroinePregnancyStageInfo === 'function')
    ? getHeroinePregnancyStageInfo(hObj)
    : (() => {
        const d = Number(preg?.days) || 0;
        const isP = d > 0 || Boolean(preg?.by);
        const k = Boolean(preg?.known);
        return { isPregnant: isP, days: d, birthDays: 14, awareDay: 7, known: k, hasBelly: isP && (k || d >= 7), isEarlyNoBelly: isP && !k && d < 7 };
      })();
  const pDays = stage.days;
  if (!stage.isPregnant) {
    const base = getHeroineStatusBadgeHtml(hObj);
    return `${base}${ovulHtml}`;
  }

  const byId = preg?.by || '';
  const belId = preg?.believes || '';
  const fullBy = byId ? (byId === 'unknown' ? L('common.unclear') : getShortActorLabel(byId)) : L('common.unclear');
  const shortBy = formatCompactActorLabel(byId);
  const badgeKey = stage.hasBelly ? 'badge.preg' : 'badge.preg_early';
  const fmtBadge = (fStr) => {
    const loc = L(badgeKey, { days: pDays, father: fStr });
    return (loc && loc !== badgeKey) ? loc : L('badge.preg', { days: pDays, father: fStr });
  };
  const stageTipKey = stage.hasBelly ? 'preg.stage.belly_tip' : 'preg.stage.early_tip';
  const stageTipLoc = L(stageTipKey, { aware: stage.awareDay, total: stage.birthDays });
  const stageTip = (stageTipLoc && stageTipLoc !== stageTipKey)
    ? stageTipLoc
    : (stage.hasBelly
        ? `已顯懷（孕肚 · 週期 ${stage.birthDays} 天）`
        : `初期未顯懷（尚無孕肚 · 第 ${stage.awareDay} 天起顯懷並察覺）`);

  const tipParts = [
    fmtBadge(fullBy),
    stageTip,
    `${L('char.hero.preg_by')}：${fullBy}`
  ];
  if (belId) {
    const fullBel = belId === 'unknown' ? L('common.unclear') : getShortActorLabel(belId);
    tipParts.push(`${L('char.hero.preg_believes')}：${fullBel}`);
  }

  // 尚未顯懷且未察覺前（days < awareDay && !known），危險日仍會影響互動（懸停補入週期倒數，僅危險日當天亮 🔥）
  let earlyDangerHtml = '';
  const isEarlyUnnoticed = stage.isEarlyNoBelly;
  if (isEarlyUnnoticed && typeof calcHeroineDangerRemDays === 'function') {
    const rem = calcHeroineDangerRemDays(hObj);
    if (rem === 0) {
      const dTip = L('ov.status.preg_danger_today_tip');
      const safeDTip = escapeHtml(dTip);
      tipParts.push(dTip);
      earlyDangerHtml = ` <span class="mini-tag warn" style="padding:1px 5px;" title="${safeDTip}">🔥</span>`;
    } else if (rem !== null && rem > 0) {
      tipParts.push(L('ov.status.preg_danger_rem_tip', { days: rem }));
    }
  }

  const safeTip = escapeHtml(tipParts.join('｜'));
  const labelText = escapeHtml(fmtBadge(shortBy));

  return `<span class="mini-tag ov-preg-badge${stage.hasBelly ? '' : ' is-early'}" title="${safeTip}">${labelText}</span>${earlyDangerHtml}${ovulHtml}`;
}

function buildOverviewRoomWithLiveTags(charId, roomId, liveWorld) {
  const frag = document.createDocumentFragment();
  frag.appendChild(createRoomJumpBtn(roomId));
  if (!liveWorld || typeof liveWorld.getCharLiveContext !== 'function') return frag;

  const ctx = liveWorld.getCharLiveContext(charId);
  const tagNodes = [];
  const shownPartners = new Set();

  // 即時互動與獨處標籤維持純狀態展示與懸停說明，不觸發意外跳頁
  const makeTag = (text, styleCss, tip) => {
    const sp = document.createElement('span');
    sp.className = 'mini-tag';
    sp.style.cssText = styleCss;
    sp.textContent = text;
    if (tip) sp.title = tip;
    return sp;
  };

  // 1) 親密互動中（即使位於多人場所亦優先顯示）
  ctx.sexWith.forEach(pId => {
    shownPartners.add(pId);
    const fullP = getShortActorLabel(pId);
    const shortP = formatCompactActorLabel(pId);
    const isCrowd = ctx.roomCount >= 3;
    const tipParts = [L('ov.status.loc_sex_tip', { who: fullP })];
    if (isCrowd) tipParts.push(L('ov.status.loc_crowd_note', { n: ctx.roomCount }));
    if (ctx.roomLocked) tipParts.push(L('ov.status.loc_locked_note'));
    tagNodes.push(makeTag(
      L('ov.status.loc_sex', { who: shortP }) + (isCrowd ? '!' : ''),
      'border-color:#f38ba8aa; color:#f38ba8; background:#f38ba81c; font-weight:bold;',
      tipParts.join('｜')
    ));
  });

  // 2) 約會中
  ctx.dateWith.forEach(pId => {
    if (shownPartners.has(pId)) return;
    shownPartners.add(pId);
    const fullP = getShortActorLabel(pId);
    const shortP = formatCompactActorLabel(pId);
    const tipParts = [L('ov.status.loc_date_tip', { who: fullP })];
    if (ctx.roomLocked) tipParts.push(L('ov.status.loc_locked_note'));
    tagNodes.push(makeTag(
      L('ov.status.loc_date', { who: shortP }),
      'border-color:#a6e3a188; color:#a6e3a1; background:#a6e3a114;',
      tipParts.join('｜')
    ));
  });

  // 3) 兩人獨處（方案 A：密室改用 🚪 暖黃標記、開放空間用 👥 青藍標記；🔒 已統一顯示於上方位置按鈕）
  if (ctx.aloneWith && !shownPartners.has(ctx.aloneWith.id)) {
    const pId = ctx.aloneWith.id;
    const fullP = getShortActorLabel(pId);
    const shortP = formatCompactActorLabel(pId);
    const isPriv = Boolean(ctx.isPrivateRoom);
    const tipParts = [isPriv
      ? L('ov.status.loc_alone_priv_tip', { who: fullP })
      : L('ov.status.loc_alone_tip', { who: fullP })];
    if (ctx.roomLocked) tipParts.push(L('ov.status.loc_locked_note'));
    tagNodes.push(makeTag(
      isPriv ? L('ov.status.loc_alone_priv', { who: shortP }) : L('ov.status.loc_alone', { who: shortP }),
      isPriv
        ? 'border-color:#f9e2af99; color:#f9e2af; background:#f9e2af14;'
        : 'border-color:#89b4fa66; color:#89dceb; background:#89b4fa12;',
      tipParts.join('｜')
    ));
  }

  if (tagNodes.length > 0) {
    const row = document.createElement('div');
    row.className = 'mini-tag-list';
    row.style.marginTop = '3px';
    tagNodes.forEach(n => row.appendChild(n));
    frag.appendChild(row);
  }
  return frag;
}

function buildOverviewDrunkTagHtml(drunkLv) {
  const lv = Number(drunkLv) || 0;
  if (lv <= 0) return '';
  const dTxt = escapeHtml(DRUNK_STAGE_VALS.includes(lv) ? L(`drunk.${lv}`) : L('drunk.other', { val: lv }));
  if (lv === 1) {
    return `<span class="mini-tag" style="border-color:#89dceb88; color:#89dceb; background:#89dceb14;">🍺 ${dTxt}</span>`;
  }
  if (lv === 2) {
    return `<span class="mini-tag" style="border-color:#fab387aa; color:#fab387; background:#fab3871c; font-weight:600;">🍺 ${dTxt}</span>`;
  }
  return `<span class="mini-tag" style="border-color:#f38ba8cc; color:#f38ba8; background:#f38ba828; font-weight:bold;">🍺 ${dTxt}</span>`;
}

function buildOverviewDrugTagHtml(drugId, labelText, tipText) {
  const safeTip = escapeHtml(tipText || '');
  const safeLbl = escapeHtml(labelText || '');
  const titleAttr = safeTip ? ` title="${safeTip}"` : '';
  if (drugId === 'ovul') {
    return `<span class="mini-tag" style="border-color:#cba6f7aa; color:#f5c2e7; background:#cba6f720;"${titleAttr}>${safeLbl}</span>`;
  }
  if (drugId === 'sleep' || drugId === 'sedative') {
    return `<span class="mini-tag" style="border-color:#b4befe99; color:#b4befe; background:#b4befe1c;"${titleAttr}>${safeLbl}</span>`;
  }
  return `<span class="mini-tag" style="border-color:#cba6f7cc; color:#cba6f7; background:#cba6f726;"${titleAttr}>${safeLbl}</span>`;
}

function buildOverviewIntelCell(holderType, holderKey, knowledgeArr) {
  const td = document.createElement('td');
  td.style.cssText = 'width:44px; padding-left:4px; padding-right:4px; text-align:center;';
  const list = Array.isArray(knowledgeArr) ? knowledgeArr : [];
  const curDay = Number(saveData?.day) || 1;
  const recentCnt = list.filter(it => (Number(it?.day) || 0) >= curDay - 1).length;
  if (recentCnt > 0) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.style.cssText = 'display:inline-flex; align-items:center; justify-content:center; min-width:22px; height:20px; padding:0 6px; border-radius:999px; border:1px solid #89b4fa55; background:#89b4fa18; color:#a6c8ff; font-size:0.78em; font-weight:600; font-variant-numeric:tabular-nums; cursor:pointer; line-height:1;';
    btn.textContent = String(recentCnt);
    btn.title = L('ov.status.alert_intel_new_tip', { recent: recentCnt, total: list.length });
    btn.onclick = () => openKnowledgeModal(holderType, holderKey, { recentOnly: true });
    td.appendChild(btn);
  } else {
    td.innerHTML = `<span class="ov-val-muted">—</span>`;
  }
  return td;
}

function renderRelMatrixOverview(area) {
  if (!saveData?.heroines) return;
  const manKeys = getActiveManKeys();
  const hKeys = getAllHeroineKeys();

  const card = document.createElement('div');
  card.className = 'card';

  const isManualCycle = typeof isCycleManualMode === 'function' && isCycleManualMode();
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
    b.type = 'button';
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
    { key: 'taste',     label: L('ov.rel.layer_taste') },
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

  // (3) 危險日調整／手動校準入口
  const cycleBtn = document.createElement('button');
  cycleBtn.type = 'button';
  cycleBtn.className = isManualCycle ? 'small-btn info-btn' : 'small-btn secondary';
  cycleBtn.textContent = isManualCycle ? L('ov.rel_matrix.btn_anchor') : L('ov.rel_matrix.btn_cal');
  cycleBtn.onclick = () => openCycleAnchorModal();
  ctrlGroup.appendChild(cycleBtn);

  h3.appendChild(ctrlGroup);
  card.appendChild(h3);

  const tbl = document.createElement('table');
  const partnerColCount = 1 + manKeys.length;
  tbl.className = `rel-table ov-heat-table ov-rel-matrix-table${partnerColCount <= 3 ? ' is-few-cols' : ''}`;

  const showManHeaderBadges = ovRelPrefs.base === 'm2f' || ovRelPrefs.both;
  let html = `<thead><tr><th>${escapeHtml(L('ov.rel_matrix.th_hero'))}</th>`;
  html += `<th><span class="char-link" role="button" tabindex="0" data-jump-char="pc">👤 ${escapeHtml(saveData.pc?.name || L('common.pc_default'))}</span></th>`;
  manKeys.forEach(mKey => {
    const man = saveData.men[mKey];
    let manBadges = '';
    if (showManHeaderBadges) {
      const bList = [];
      if (man.gave_up) bList.push(`<span class="mini-tag">${escapeHtml(L('ov.samesex.flag_gave_up'))}</span>`);
      if (bList.length > 0) manBadges = `<div class="mini-tag-list">${bList.join('')}</div>`;
    }
    html += `<th><span class="char-link" role="button" tabindex="0" data-jump-char="man:${escapeHtml(mKey)}">🧑 ${escapeHtml(man.name || mKey)}</span>${manBadges}</th>`;
  });
  html += `</tr></thead><tbody>`;

  hKeys.forEach(hKey => {
    const hObj = saveData.heroines[hKey];
    const statusTag = getOverviewHeroineStatusBadgeHtml(hObj);
    const owedVal = Number(hObj.owed) || 0;
    const owedHtml = owedVal > 0 ? ` <span class="mini-tag warn">${L('ov.rel_matrix.owed_tag', { val: owedVal })}</span>` : '';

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
  const showTaste = ovRelPrefs.taste;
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
    const safeTip = escapeHtml(meta.tip || '');
    const devHtml = (showDev && meta.dev > 0) ? `<div class="ov-dev-mini">💗 ${meta.dev}</div>` : '';
    let tagHtml = '';
    if (showFull && meta.tags.length > 0) {
      tagHtml = `<div class="mini-tag-list">${meta.tags.map(t => `<span class="mini-tag ${t.cls}">${escapeHtml(t.text)}</span>`).join('')}</div>`;
    } else if (!showFull && meta.tags.length > 0) {
      const hasWarn = meta.tags.some(t => t.cls === 'warn');
      tagHtml = `<div class="ov-compact-dot ${hasWarn ? 'warn' : ''}">+${meta.tags.length}</div>`;
    }
    return `<td class="ov-heat-cell ${heatCls}" title="${safeTip}"><div class="ov-rel-lbl">${escapeHtml(meta.label)}</div><div class="ov-big-num">${meta.aff}</div>${devHtml}${tagHtml}</td>`;
  }

  // 同居男角欄
  const mAff = Number(manObj.affection?.[hKey] ?? 0);
  const meta = getF2MRelMeta(sideObj);
  const heatCls = isM2FBase ? getManAffHeatClass(mAff) : meta.heatCls;

  const hObj = saveData?.heroines?.[hKey];
  const tasteInfo = (showTaste && typeof evalManTasteMatchForHeroine === 'function' && hObj)
    ? evalManTasteMatchForHeroine(manObj, hObj)
    : null;
  const tasteTipTxt = (tasteInfo?.matched && typeof formatTasteMatchTooltip === 'function')
    ? formatTasteMatchTooltip(tasteInfo)
    : '';

  const tipParts = [];
  if (meta.tip) tipParts.push(meta.tip);
  tipParts.push(`${L('ov.rel.both_m')}➔${L('ov.rel.both_f')} ${mAff}`);
  if (manObj.target === hKey) tipParts.push(L('ov.rel.tag_target'));
  if (tasteTipTxt) tipParts.push(tasteTipTxt);
  const safeTip = escapeHtml(tipParts.join('｜'));

  const relLblHtml = (!isM2FBase || showBoth) ? `<div class="ov-rel-lbl">${escapeHtml(meta.label)}</div>` : '';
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
  if (tasteInfo?.matched) {
    const tStyle = typeof getTasteChipStyle === 'function' ? getTasteChipStyle(tasteInfo, false) : '';
    const tColor = tasteInfo.both ? 'color:#f9e2af;' : (tasteInfo.traitHit ? 'color:#cdd6f4;' : 'color:#89b4fa;');
    const tLabel = tasteInfo.both
      ? L('ov.rel.tag_taste_both')
      : (tasteInfo.traitHit ? L('ov.rel.tag_taste_trait') : L('ov.rel.tag_taste_scene'));
    const safeTasteTip = escapeHtml(tasteTipTxt);
    extraTags.push(`<span class="mini-tag" style="${tStyle} ${tColor}" title="${safeTasteTip}">${tLabel}</span>`);
  }
  if (showFull && meta.tags.length > 0) {
    meta.tags.forEach(t => extraTags.push(`<span class="mini-tag ${t.cls}">${escapeHtml(t.text)}</span>`));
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
  const liveWorld = typeof collectLiveWorldStatus === 'function' ? collectLiveWorldStatus(saveData) : null;

  // --- 頂部：主角精簡摘要條 ---
  if (pc) {
    const pcBar = document.createElement('div');
    pcBar.className = 'card ov-pc-bar';

    const leftPart = document.createElement('div');
    leftPart.className = 'ov-pc-bar-items';
    const pcStaminaBoosted = (typeof isActorStaminaBoostActive === 'function')
      ? isActorStaminaBoostActive(pc, saveData)
      : (Number(pc.stamina_day) === (Number(saveData?.day) || 1));
    let pcStaminaTagHtml = '';
    if (pcStaminaBoosted) {
      const stLbl = typeof getDrugDisplayLabel === 'function' ? getDrugDisplayLabel('stamina') : L('item.stamina');
      const szInfo = (typeof getEffectiveSizeInfo === 'function') ? getEffectiveSizeInfo(pc, saveData) : null;
      const effSz = szInfo ? (L(`man.field.size.${szInfo.effectiveSize}`) || szInfo.effectiveSize) : '';
      const tipTxt = effSz
        ? `${L('ov.status.alert_drug_tip', { drug: stLbl })} (${effSz}★ · +5)`
        : L('ov.status.alert_drug_tip', { drug: stLbl });
      pcStaminaTagHtml = buildOverviewDrugTagHtml('stamina', `💊 ${stLbl}`, tipTxt);
    }
    leftPart.innerHTML = `
      <span class="char-link" role="button" tabindex="0" data-jump-char="pc">👤 ${escapeHtml(pc.name || L('common.pc_default'))}</span>
      <span class="mini-tag info">${escapeHtml(L('stat.ap'))}: <strong>${escapeHtml(saveData.ap ?? 0)}</strong></span>
      <span class="mini-tag">${escapeHtml(L('stat.stamina'))}: <strong>${escapeHtml(pc.stamina ?? 0)}/${escapeHtml(pc.stamina_max ?? 0)}</strong></span>
      <span class="mini-tag">${escapeHtml(L('stat.money'))}: <strong>${escapeHtml(pc.money ?? 0)}</strong></span>
      <span class="mini-tag">${escapeHtml(L('stat.condoms'))}: <strong>${escapeHtml(pc.condoms ?? 0)}</strong></span>
      ${pcStaminaTagHtml}
    `;
    leftPart.appendChild(createRoomJumpBtn(pc.room));
    pcBar.appendChild(leftPart);

    const rightPart = document.createElement('div');
    rightPart.className = 'ov-pc-bar-items';
    // B5-ENH-02：對齊男角表口徑，僅計算尚未赴約（!dp.met）之約會計畫
    const pcDateN = Array.isArray(pc.date_plans) ? pc.date_plans.filter(dp => dp && !dp.met).length : 0;
    const pcIntelN = Array.isArray(pc.knowledge) ? pc.knowledge.length : 0;

    // 主角摘要條同列顯示特殊日期事件按鈕（唯讀偵測，點擊原地開啟事件彈窗）
    {
      const curDay = Number(saveData.day) || 1;
      const fmtEv = (id) => (typeof getDailyEventDef === 'function')
        ? getDailyEventDef(id)
        : { id, icon: '📅', label: id, desc: '' };
      const todayEvId = String(saveData.flags?.today_event?.id || '').trim();
      const nextEvObj = (saveData.flags?.next_event && typeof saveData.flags.next_event === 'object') ? saveData.flags.next_event : null;
      const nextEvId = String(nextEvObj?.id || '').trim();
      const nextEvDay = nextEvId ? (Number(nextEvObj.day) || (curDay + 1)) : 0;

      const tipOpenLoc = L('ov.event.btn_tip_open');
      const tipOpenTxt = (tipOpenLoc && tipOpenLoc !== 'ov.event.btn_tip_open') ? tipOpenLoc : '點擊檢視特殊日期事件排程';

      const evBtn = document.createElement('button');
      evBtn.type = 'button';

      if (todayEvId) {
        const tDef = fmtEv(todayEvId);
        evBtn.className = 'small-btn ov-event-btn is-today';
        const btnLoc = L('ov.event.btn_today', { icon: tDef.icon, name: tDef.label });
        evBtn.textContent = (btnLoc && btnLoc !== 'ov.event.btn_today') ? btnLoc : `${tDef.icon} 今日：${tDef.label}`;
        const tipParts = [];
        if (tDef.desc) tipParts.push(tDef.desc);
        if (nextEvId) {
          const nDef = fmtEv(nextEvId);
          const alsoLoc = L('ov.event.tip_also_next', { day: nextEvDay, name: nDef.label });
          tipParts.push((alsoLoc && alsoLoc !== 'ov.event.tip_also_next') ? alsoLoc : `另已預約：Day ${nextEvDay} ${nDef.label}`);
        }
        tipParts.push(tipOpenTxt);
        evBtn.title = tipParts.join('\n');
      } else if (nextEvId) {
        const nDef = fmtEv(nextEvId);
        evBtn.className = 'small-btn ov-event-btn is-next';
        if (nextEvDay === curDay + 1) {
          const tmrLoc = L('ov.event.btn_tomorrow', { icon: nDef.icon, name: nDef.label });
          evBtn.textContent = (tmrLoc && tmrLoc !== 'ov.event.btn_tomorrow') ? tmrLoc : `${nDef.icon} 明日：${nDef.label}`;
        } else {
          const ndLoc = L('ov.event.btn_next_day', { icon: nDef.icon, day: nextEvDay, name: nDef.label });
          evBtn.textContent = (ndLoc && ndLoc !== 'ov.event.btn_next_day') ? ndLoc : `${nDef.icon} Day ${nextEvDay}：${nDef.label}`;
        }
        const tipParts = [];
        if (nDef.desc) tipParts.push(nDef.desc);
        tipParts.push(tipOpenTxt);
        evBtn.title = tipParts.join('\n');
      } else {
        evBtn.className = 'small-btn secondary ov-event-btn';
        const noneLoc = L('ov.event.btn_none');
        evBtn.textContent = (noneLoc && noneLoc !== 'ov.event.btn_none') ? noneLoc : '📅 事件：無';
        evBtn.title = tipOpenTxt;
      }

      evBtn.onclick = () => {
        if (typeof openSpecialEventsModal === 'function') openSpecialEventsModal();
      };
      rightPart.appendChild(evBtn);
    }

    const dBtn = document.createElement('button');
    dBtn.type = 'button';
    dBtn.className = pcDateN > 0 ? 'small-btn info-btn' : 'small-btn secondary';
    dBtn.textContent = L('btn.dates', { n: pcDateN });
    dBtn.onclick = () => openDatePlansModal('pc');
    rightPart.appendChild(dBtn);

    const iBtn = document.createElement('button');
    iBtn.type = 'button';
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

  const isManualCycle = typeof isCycleManualMode === 'function' && isCycleManualMode();
  const hHead = document.createElement('h3');
  hHead.innerHTML = `<span>${escapeHtml(L('ov.status.hero_title', { n: hKeys.length }))}</span>`;
  const cycleBtn = document.createElement('button');
  cycleBtn.type = 'button';
  cycleBtn.className = isManualCycle ? 'small-btn info-btn' : 'small-btn secondary';
  cycleBtn.textContent = isManualCycle ? L('ov.rel_matrix.btn_anchor') : L('ov.rel_matrix.btn_cal');
  cycleBtn.onclick = () => openCycleAnchorModal();
  hHead.appendChild(cycleBtn);
  heroCard.appendChild(hHead);

  const hTbl = document.createElement('table');
  hTbl.className = 'rel-table ov-status-table';
  const intelThTip = escapeHtml(L('ov.status.th_intel_tip'));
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
    <th style="width:44px; text-align:center;" title="${intelThTip}">🕵️</th>
  </tr></thead>`;

  const hTbody = document.createElement('tbody');
  const allDatePlans = (typeof collectAllDatePlans === 'function') ? collectAllDatePlans(saveData) : [];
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

    // 3. 所在位置（含即時親密／約會／兩人獨處提示）
    const tdRoom = document.createElement('td');
    tdRoom.appendChild(buildOverviewRoomWithLiveTags(hKey, h.room, liveWorld));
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

    // 6. 醉意 / 用藥（清醒且無藥效顯示 —；限寬自動換行避免撐寬整欄；醉意三階色差與用藥冷紫色系區隔）
    const drunkLv = Number(self.drunk) || 0;
    const tdDrunk = document.createElement('td');
    const drunkDrugTags = [];
    if (drunkLv > 0) drunkDrugTags.push(buildOverviewDrunkTagHtml(drunkLv));
    const hasPackSleep = Boolean(h.pack?.noncon?.sleep_drug);
    if (hasPackSleep) {
      const sLbl = typeof getDrugDisplayLabel === 'function' ? getDrugDisplayLabel('sleep') : L('item.sleep');
      drunkDrugTags.push(buildOverviewDrugTagHtml('sleep', L('ov.status.alert_sleep'), L('ov.status.alert_drug_tip', { drug: sLbl })));
    }
    if (Array.isArray(self.drugs) && self.drugs.length > 0) {
      const seenDrugs = new Set();
      self.drugs.forEach(dId => {
        if (!dId || seenDrugs.has(dId)) return;
        if (dId === 'sleep' && hasPackSleep) return;
        seenDrugs.add(dId);
        const dLbl = typeof getDrugDisplayLabel === 'function' ? getDrugDisplayLabel(dId) : dId;
        const tagTxt = dId === 'ovul' ? L('ov.status.ovul_short') : `💊 ${dLbl}`;
        drunkDrugTags.push(buildOverviewDrugTagHtml(dId, tagTxt, L('ov.status.alert_drug_tip', { drug: dLbl })));
      });
    }
    if (drunkDrugTags.length > 0) {
      tdDrunk.innerHTML = `<div class="mini-tag-list" style="max-width:136px; margin:0 auto;">${drunkDrugTags.join('')}</div>`;
    } else {
      tdDrunk.innerHTML = `<span class="ov-val-muted">—</span>`;
    }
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
    const isStrolling = typeof isHeroineNightStrolling === 'function' && isHeroineNightStrolling(h);
    const tdFlags = document.createElement('td');
    if (activeSelfFlags.length > 0 || isStrolling) {
      const flagChips = activeSelfFlags.map(f => `<span class="mini-tag info">${f.label}</span>`);
      if (isStrolling) {
        const stTip = escapeHtml(L('ov.status.night_stroll_tip'));
        flagChips.push(`<span class="mini-tag warn" title="${stTip}">${L('ov.status.night_stroll')}</span>`);
      }
      tdFlags.innerHTML = `<div class="mini-tag-list">${flagChips.join('')}</div>`;
    } else {
      tdFlags.innerHTML = `<span class="ov-val-muted">—</span>`;
    }
    tr.appendChild(tdFlags);

    // 9. 異常與事件提醒
    const tdAlerts = document.createElement('td');
    const alertList = document.createElement('div');
    alertList.className = 'mini-tag-list';
    alertList.style.cssText = 'max-width:240px; margin:0 auto;';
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
    const pendingHeroDates = allDatePlans.filter(dp => dp.withKey === hKey && !dp.met).length;
    if (pendingHeroDates > 0) {
      addBadge(L('ov.status.alert_dates', { n: pendingHeroDates }), 'info', () => openDatePlansModal('hero', hKey));
    }

    if (alertList.children.length === 0) {
      tdAlerts.innerHTML = `<span class="ov-val-muted">—</span>`;
    } else {
      tdAlerts.appendChild(alertList);
    }
    tr.appendChild(tdAlerts);

    // 10. 獨立情報未讀數欄（近 1 日無新增則顯示 —）
    tr.appendChild(buildOverviewIntelCell('hero', hKey, h.knowledge));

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
    emptyEl.textContent = L('design.men_matrix.empty');
    manCard.appendChild(emptyEl);
    area.appendChild(manCard);
    return;
  }

  // B5-ENH-04：直呼 L(`man.axes.<axis>.${val}`) 供 i18n Studio v2.5 靜態偵測
  const fmtManAxis = (axis, val) => {
    if (!val) return '';
    if (axis === 'taste_trait') {
      const t = L(`man.axes.taste_trait.${val}`);
      return (t && t !== `man.axes.taste_trait.${val}`) ? t : val;
    }
    if (axis === 'taste_scene') {
      const t = L(`man.axes.taste_scene.${val}`);
      return (t && t !== `man.axes.taste_scene.${val}`) ? t : val;
    }
    return val;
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
    <th style="width:44px; text-align:center;" title="${intelThTip}">🕵️</th>
  </tr></thead>`;

  const mTbody = document.createElement('tbody');
  manKeys.forEach(mKey => {
    const m = saveData.men[mKey];
    const tr = document.createElement('tr');

    // 偏好文字移至房客名懸停提示，避免重複佔用動態表欄位空間
    const tTrait = fmtManAxis('taste_trait', m.axes?.taste_trait);
    const tScene = fmtManAxis('taste_scene', m.axes?.taste_scene);
    const tasteList = [tTrait, tScene].filter(Boolean);
    const nameTipTxt = tasteList.length > 0
      ? escapeHtml(L('man.axes.taste_trait') + ' / ' + L('man.axes.taste_scene') + '：' + tasteList.join(' · '))
      : '';
    const nameTipAttr = nameTipTxt ? ` title="${nameTipTxt}"` : '';

    // 1. 角色
    const tdName = document.createElement('td');
    tdName.innerHTML = `<span class="char-link"${nameTipAttr} role="button" tabindex="0" data-jump-char="man:${escapeHtml(mKey)}">🧑 ${escapeHtml(m.name || mKey)}</span>`;
    tr.appendChild(tdName);

    // 2. 所在位置（含即時親密／約會／兩人獨處提示）
    const tdRoom = document.createElement('td');
    tdRoom.appendChild(buildOverviewRoomWithLiveTags(mKey, m.room, liveWorld));
    tr.appendChild(tdRoom);

    // 3. 偏好 / 目標（全面 DOM 化、接入共用非點擊偏好元件並避免目標與膠囊意外跳頁）
    const tdTaste = document.createElement('td');
    const hasMatches = typeof getManTasteMatchedHeroines === 'function' && getManTasteMatchedHeroines(mKey).length > 0;
    if (m.target) {
      const hasValidTgt = Boolean(saveData.heroines?.[m.target]);
      const tgtDiv = document.createElement('div');
      if (hasMatches) tgtDiv.style.marginBottom = '3px';
      const tgtSpan = document.createElement('span');
      if (hasValidTgt) {
        tgtSpan.className = getHeroColorClass(m.target);
        tgtSpan.style.fontWeight = 'bold';
      } else {
        tgtSpan.className = 'ov-val-muted';
        tgtSpan.title = String(m.target);
      }
      tgtSpan.textContent = `🎯 ${getHeroineName(m.target, true)}`;
      tgtDiv.appendChild(tgtSpan);
      tdTaste.appendChild(tgtDiv);
    }
    if (hasMatches && typeof createTasteMatchChipsEl === 'function') {
      tdTaste.appendChild(createTasteMatchChipsEl({
        mode: 'man_to_hero',
        targetKey: mKey,
        foldStrategy: 'both_first',
        foldKey: `ov_man_taste_${mKey}`,
        align: 'center',
        maxWidth: '250px',
        showPrefixIcon: true
      }));
    }
    if (!m.target && !hasMatches) {
      const mutedEl = document.createElement('span');
      mutedEl.className = 'ov-val-muted';
      mutedEl.textContent = '—';
      tdTaste.appendChild(mutedEl);
    }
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

    // 6. 醉意 / 用藥（清醒且無藥效顯示 —；限寬自動換行；醉意三階色差與用藥冷紫色系區隔）
    const curDayMan = Number(saveData?.day) || 1;
    const drunkLv = Number(m.drunk) || 0;
    const tdDrunk = document.createElement('td');
    const mDrunkDrugTags = [];
    if (drunkLv > 0) mDrunkDrugTags.push(buildOverviewDrunkTagHtml(drunkLv));
    if (m.pack?.noncon?.sleep_drug) {
      const sLbl = typeof getDrugDisplayLabel === 'function' ? getDrugDisplayLabel('sleep') : L('item.sleep');
      mDrunkDrugTags.push(buildOverviewDrugTagHtml('sleep', L('ov.status.alert_sleep'), L('ov.status.alert_drug_tip', { drug: sLbl })));
    }
    if (Number(m.stamina_day) === curDayMan) {
      const stLbl = typeof getDrugDisplayLabel === 'function' ? getDrugDisplayLabel('stamina') : L('item.stamina');
      mDrunkDrugTags.push(buildOverviewDrugTagHtml('stamina', `💊 ${stLbl}`, L('ov.status.alert_drug_tip', { drug: stLbl })));
    }
    if (Number(m.numbed_day) === curDayMan) {
      const nLbl = typeof getDrugDisplayLabel === 'function' ? getDrugDisplayLabel('sedative') : L('item.sedative');
      mDrunkDrugTags.push(buildOverviewDrugTagHtml('sedative', `💊 ${nLbl}`, L('ov.status.alert_drug_tip', { drug: nLbl })));
    }
    if (mDrunkDrugTags.length > 0) {
      tdDrunk.innerHTML = `<div class="mini-tag-list" style="max-width:136px; margin:0 auto;">${mDrunkDrugTags.join('')}</div>`;
    } else {
      tdDrunk.innerHTML = `<span class="ov-val-muted">—</span>`;
    }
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
      tdFlags.innerHTML = `<div class="mini-tag-list">${activeFlags.map(f => `<span class="mini-tag">${f.label}</span>`).join('')}</div>`;
    } else {
      tdFlags.innerHTML = `<span class="ov-val-muted">—</span>`;
    }
    tr.appendChild(tdFlags);

    // 9. 特殊提醒
    const tdAlerts = document.createElement('td');
    const alertList = document.createElement('div');
    alertList.className = 'mini-tag-list';
    alertList.style.cssText = 'max-width:240px; margin:0 auto;';
    const addBadge = (text, cls = '', onClick = null, tip = '') => {
      const sp = document.createElement('span');
      sp.className = `mini-tag ${cls}`;
      sp.textContent = text;
      if (tip) sp.title = tip;
      if (onClick) { sp.style.cursor = 'pointer'; sp.onclick = onClick; }
      alertList.appendChild(sp);
    };

    const pendingDates = Array.isArray(m.date_plans) ? m.date_plans.filter(dp => dp && !dp.met) : [];
    if (pendingDates.length > 0) {
      addBadge(L('ov.status.alert_dates', { n: pendingDates.length }), 'info', () => openDatePlansModal('man', mKey));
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
    if (alertList.children.length === 0) {
      tdAlerts.innerHTML = `<span class="ov-val-muted">—</span>`;
    } else {
      tdAlerts.appendChild(alertList);
    }
    tr.appendChild(tdAlerts);

    // 10. 獨立情報未讀數欄（近 1 日無新增則顯示 —）
    tr.appendChild(buildOverviewIntelCell('man', mKey, m.knowledge));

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
  h3.innerHTML = `<span>${escapeHtml(L('ov.samesex.title'))}</span>`;

  const batchBtn = document.createElement('button');
  batchBtn.type = 'button';
  batchBtn.className = 'small-btn info-btn';
  batchBtn.textContent = L('ov.samesex.btn_batch');
  batchBtn.onclick = () => openSameSexBatchEditModal();
  h3.appendChild(batchBtn);
  headerCard.appendChild(h3);
  area.appendChild(headerCard);

  const grid = document.createElement('div');
  grid.className = `ov-samesex-grid${hKeys.length > 6 ? ' is-stacked' : ''}`;

  // --- 女角 N×N 親密度熱力表（B5-BUG-05：缺鍵統一讀取 DEFAULT_HEROINE_INTIMACY 唯讀呈現） ---
  if (hKeys.length > 0) {
    const hCard = document.createElement('div');
    hCard.className = 'card';
    hCard.innerHTML = `<h3>${escapeHtml(L('ov.samesex.hero_card'))}</h3>`;

    const tbl = document.createElement('table');
    tbl.className = 'rel-table ov-heat-table';
    let html = `<thead><tr><th>${escapeHtml(L('ov.rel_matrix.th_hero'))}</th>`;
    hKeys.forEach(k => {
      html += `<th><span class="char-link ${getHeroColorClass(k)}" role="button" tabindex="0" data-jump-char="hero:${escapeHtml(k)}">${escapeHtml(getHeroineName(k, true))}</span></th>`;
    });
    html += `</tr></thead><tbody>`;

    hKeys.forEach(rKey => {
      html += `<tr><td class="ov-row-head">${getHeroNameLinkHtml(rKey, false)}</td>`;
      hKeys.forEach(cKey => {
        if (rKey === cKey) {
          html += `<td class="ov-val-muted">—</td>`;
        } else {
          const val = getHeroineIntimacyVal(rKey, cKey);
          const tier = getIntimacyTier(val);
          const isIntLocked = (typeof isHeroineIntimacyLocked === 'function') && isHeroineIntimacyLocked(rKey, cKey, saveData);
          const lockHtml = isIntLocked
            ? `<span class="ov-lock-mini" title="${escapeHtml(L('ov.samesex.lock_badge_tip'))}">🔒</span>`
            : '';
          html += `<td class="ov-heat-cell ${tier.cls}"><div class="ov-big-num">${val}${lockHtml}</div><div class="ov-sub-lbl">${escapeHtml(tier.label)}</div></td>`;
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
  mCard.innerHTML = `<h3>${escapeHtml(L('ov.samesex.men_card'))}</h3>`;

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
      <th>${escapeHtml(L('ov.samesex.th_man'))}</th>
      <th>${escapeHtml(L('ov.samesex.th_mood'))}</th>
      <th>${escapeHtml(L('ov.samesex.th_aff_pc', { name: pcName }))}</th>`;
    manKeys.forEach(mKey => {
      html += `<th>${escapeHtml(L('ov.samesex.th_hos', { name: saveData.men[mKey].name || mKey }))}</th>`;
    });
    html += `</tr></thead><tbody>`;

    manKeys.forEach(rKey => {
      const man = saveData.men[rKey];
      const moodVal = Number(man.mood ?? 50);
      const pcAff = Number(man.affection?.pc ?? 0);
      const moodCls = moodVal < 40
        ? 'ov-val-danger'
        : (moodVal <= 45 ? 'ov-val-warn' : '');
      // B5-ENH-01：直接沿用 style.css 定義之 .heat-m2f-neg-deep / .heat-m2f-neg，移除冗餘 inline style
      const pcHeat = getManAffHeatClass(pcAff);
      const pcTier = typeof getManToPcAffTier === 'function' ? getManToPcAffTier(pcAff) : null;
      const pcLblHtml = pcTier ? `<div class="ov-rel-lbl">${escapeHtml(pcTier.label)}</div>` : '';

      html += `<tr><td class="ov-row-head"><span class="char-link" role="button" tabindex="0" data-jump-char="man:${escapeHtml(rKey)}">🧑 ${escapeHtml(man.name || rKey)}</span></td>`;
      html += `<td class="${moodCls}"><strong>${moodVal}</strong></td>`;
      html += `<td class="ov-heat-cell ${pcHeat}">${pcLblHtml}<div class="ov-big-num">${pcAff}</div></td>`;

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
// 彈窗：同性親密度與男角敵對「批次編輯」（B5-BUG-05：零靜默寫入代理模式）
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

  // --- 上半部：女角親密度 N×N 批次編輯（純開啟關閉 0 鍵寫入） ---
  const hCard = document.createElement('div');
  hCard.className = 'card compare-wrap';
  hCard.style.marginBottom = '14px';

  const hHead = document.createElement('h3');
  hHead.innerHTML = `<span>${escapeHtml(L('ov.samesex.hero_title'))}</span>`;
  const hBtns = document.createElement('div');
  hBtns.style.cssText = 'display:flex; gap:6px; flex-wrap:wrap;';

  const btnDefInt = document.createElement('button');
  btnDefInt.type = 'button';
  btnDefInt.className = 'small-btn secondary';
  btnDefInt.textContent = L('ov.samesex.btn_hero_default');
  btnDefInt.onclick = () => {
    if (!saveData.intimacy || typeof saveData.intimacy !== 'object') saveData.intimacy = {};
    hKeys.forEach(r => {
      if (!saveData.intimacy[r]) saveData.intimacy[r] = {};
      hKeys.forEach(c => {
        if (r !== c) saveData.intimacy[r][c] = getDefaultHeroineIntimacy(r, c);
      });
    });
    notifyDataChanged();
  };
  hBtns.appendChild(btnDefInt);

  const btnRevInt = document.createElement('button');
  btnRevInt.type = 'button';
  btnRevInt.className = 'small-btn secondary';
  btnRevInt.textContent = L('ov.samesex.btn_revert_save');
  btnRevInt.onclick = () => {
    if (initialSaveData?.intimacy) {
      saveData.intimacy = structuredClone(initialSaveData.intimacy);
    } else {
      delete saveData.intimacy;
    }
    notifyDataChanged();
  };
  hBtns.appendChild(btnRevInt);

  hHead.appendChild(hBtns);
  hCard.appendChild(hHead);

  const tbl2 = document.createElement('table');
  tbl2.className = 'rel-table';
  let th2 = `<thead><tr><th>${escapeHtml(L('ov.rel_matrix.th_hero'))}</th>`;
  hKeys.forEach(k => th2 += `<th class="${getHeroColorClass(k)}">🎀 ${escapeHtml(getHeroineName(k, true))}</th>`);
  th2 += `</tr></thead>`;
  tbl2.innerHTML = th2;

  const tbody2 = document.createElement('tbody');
  hKeys.forEach(rKey => {
    const tr = document.createElement('tr');
    const tdName = document.createElement('td');
    tdName.innerHTML = `<strong class="${getHeroColorClass(rKey)}">🎀 ${escapeHtml(getHeroineName(rKey, true))}</strong>`;
    tr.appendChild(tdName);

    hKeys.forEach(cKey => {
      const td = document.createElement('td');
      if (rKey === cKey) {
        td.textContent = '—';
        td.style.color = '#585b70';
      } else {
        const defVal = getDefaultHeroineIntimacy(rKey, cKey);
        const hasCur = saveData.intimacy?.[rKey]?.[cKey] !== undefined;
        const curVal = hasCur ? Number(saveData.intimacy[rKey][cKey]) : defVal;
        const hadInit = initialSaveData?.intimacy?.[rKey]?.[cKey] !== undefined;
        const proxyObj = { [cKey]: curVal };

        const inpCtrl = createInput(proxyObj, cKey, 'number', null, (num) => {
          const n = Number(num) || 0;
          if (!saveData.intimacy || typeof saveData.intimacy !== 'object') saveData.intimacy = {};
          if (!saveData.intimacy[rKey]) saveData.intimacy[rKey] = {};
          if (!saveData.intimacy[cKey]) saveData.intimacy[cKey] = {};
          saveData.intimacy[rKey][cKey] = n;
          saveData.intimacy[cKey][rKey] = n;
        }, false, hadInit ? ['intimacy', rKey, cKey] : null);

        const rawInp = inpCtrl.querySelector('input');
        if (rawInp) rawInp.classList.add('w-num-sm');
        if (!hadInit && hasCur && curVal !== defVal) {
          if (rawInp) rawInp.classList.add('is-changed');
          const revBtn = document.createElement('button');
          revBtn.type = 'button';
          revBtn.className = 'revert-btn';
          revBtn.textContent = '↺';
          revBtn.title = L('common.revert_to', { val: defVal });
          revBtn.onclick = () => {
            if (saveData.intimacy?.[rKey]) delete saveData.intimacy[rKey][cKey];
            if (saveData.intimacy?.[cKey]) delete saveData.intimacy[cKey][rKey];
            if (saveData.intimacy?.[rKey] && Object.keys(saveData.intimacy[rKey]).length === 0) delete saveData.intimacy[rKey];
            if (saveData.intimacy?.[cKey] && Object.keys(saveData.intimacy[cKey]).length === 0) delete saveData.intimacy[cKey];
            if (saveData.intimacy && Object.keys(saveData.intimacy).length === 0 && !initialSaveData?.intimacy) {
              delete saveData.intimacy;
            }
            notifyDataChanged();
          };
          inpCtrl.insertBefore(revBtn, inpCtrl.firstChild);
        }
        if (typeof isHeroineIntimacyLocked === 'function' && typeof setHeroineIntimacyLock === 'function') {
          const isIntLocked = isHeroineIntimacyLocked(rKey, cKey, saveData);
          const initIntLocked = initialSaveData ? isHeroineIntimacyLocked(rKey, cKey, initialSaveData) : false;
          const lockBtn = document.createElement('button');
          lockBtn.type = 'button';
          lockBtn.className = `stat-lock-btn${isIntLocked ? ' is-locked' : ''}${isIntLocked !== initIntLocked ? ' is-changed' : ''}`;
          lockBtn.textContent = isIntLocked ? '🔒' : '🔓';
          lockBtn.setAttribute('aria-pressed', isIntLocked ? 'true' : 'false');
          const tipBase = isIntLocked ? L('char.lock.locked_tip') : L('char.lock.unlocked_tip');
          lockBtn.setAttribute('aria-label', tipBase);
          lockBtn.title = `${tipBase}｜${L('common.param_prefix', { param: `heroines.${rKey}.self.stat_locks.intimacy.${cKey}` })}`;
          lockBtn.onclick = () => {
            setHeroineIntimacyLock(rKey, cKey, !isIntLocked);
            notifyDataChanged();
          };
          const cellWrap = document.createElement('div');
          cellWrap.className = 'stat-lock-ctrl-wrap';
          cellWrap.append(inpCtrl, lockBtn);
          td.appendChild(cellWrap);
        } else {
          td.appendChild(inpCtrl);
        }
      }
      tr.appendChild(td);
    });
    tbody2.appendChild(tr);
  });
  tbl2.appendChild(tbody2);
  hCard.appendChild(tbl2);
  body.appendChild(hCard);

  // --- 下半部：同居人對主角好感與敵對批次編輯（代理懶寫入，純開啟關閉 0 鍵寫入） ---
  if (manKeys.length > 0) {
    const mCard = document.createElement('div');
    mCard.className = 'card compare-wrap';

    const mHead = document.createElement('h3');
    mHead.innerHTML = `<span>${escapeHtml(L('ov.samesex.men_card'))}</span>`;
    const mBtns = document.createElement('div');
    mBtns.style.cssText = 'display:flex; gap:6px; flex-wrap:wrap;';

    const btnHosZero = document.createElement('button');
    btnHosZero.type = 'button';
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
    btnPcMax.type = 'button';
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
    btnRevMen.type = 'button';
    btnRevMen.className = 'small-btn secondary';
    btnRevMen.textContent = L('ov.samesex.btn_revert_save');
    btnRevMen.onclick = () => {
      manKeys.forEach(r => {
        const man = saveData.men[r];
        const origMan = initialSaveData?.men?.[r];
        if (origMan?.affection && Object.prototype.hasOwnProperty.call(origMan.affection, 'pc')) {
          if (!man.affection) man.affection = {};
          man.affection.pc = origMan.affection.pc;
        } else if (man.affection && Object.prototype.hasOwnProperty.call(man.affection, 'pc')) {
          delete man.affection.pc;
        }
        manKeys.forEach(c => {
          if (r === c) return;
          if (origMan?.hostility && Object.prototype.hasOwnProperty.call(origMan.hostility, c)) {
            if (!man.hostility) man.hostility = {};
            man.hostility[c] = origMan.hostility[c];
          } else if (man.hostility && Object.prototype.hasOwnProperty.call(man.hostility, c)) {
            delete man.hostility[c];
          }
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
      <th>${escapeHtml(L('ov.samesex.th_man'))}</th>
      <th title="${escapeHtml(L('common.param_prefix', { param: 'affection.pc' }))}">${escapeHtml(L('ov.samesex.th_aff_pc', { name: pcName }))}</th>`;
    manKeys.forEach(mKey => {
      thM += `<th title="${escapeHtml(L('common.param_prefix', { param: `hostility.${mKey}` }))}">${escapeHtml(L('ov.samesex.th_hos', { name: saveData.men[mKey].name || mKey }))}</th>`;
    });
    thM += `</tr></thead>`;
    tbl.innerHTML = thM;

    const tbody = document.createElement('tbody');
    manKeys.forEach(rKey => {
      const man = saveData.men[rKey];

      const tr = document.createElement('tr');
      const tdName = document.createElement('td');
      tdName.innerHTML = `<strong>🧑 ${escapeHtml(man.name || rKey)}</strong>`;
      tr.appendChild(tdName);

      const tdPcAff = document.createElement('td');
      const hasCurPcAff = man.affection?.pc !== undefined;
      const curPcAff = hasCurPcAff ? Number(man.affection.pc) : 0;
      const hadInitPcAff = initialSaveData?.men?.[rKey]?.affection?.pc !== undefined;
      const pcProxy = { pc: curPcAff };
      const pcCtrl = createInput(pcProxy, 'pc', 'number', null, (num) => {
        const n = Number(num) || 0;
        if (!man.affection || typeof man.affection !== 'object') man.affection = {};
        man.affection.pc = n;
      }, false, hadInitPcAff ? ['men', rKey, 'affection', 'pc'] : null);
      const pcRawInp = pcCtrl.querySelector('input');
      if (pcRawInp) pcRawInp.classList.add('w-num-sm');
      if (!hadInitPcAff && hasCurPcAff && curPcAff !== 0) {
        if (pcRawInp) pcRawInp.classList.add('is-changed');
        const revBtn = document.createElement('button');
        revBtn.type = 'button';
        revBtn.className = 'revert-btn';
        revBtn.textContent = '↺';
        revBtn.title = L('common.revert_to', { val: 0 });
        revBtn.onclick = () => {
          if (man.affection) delete man.affection.pc;
          notifyDataChanged();
        };
        pcCtrl.insertBefore(revBtn, pcCtrl.firstChild);
      }
      tdPcAff.appendChild(pcCtrl);
      tr.appendChild(tdPcAff);

      manKeys.forEach(cKey => {
        const tdHos = document.createElement('td');
        if (rKey === cKey) {
          tdHos.textContent = '—';
          tdHos.style.color = '#585b70';
        } else {
          const hasCurHos = man.hostility?.[cKey] !== undefined;
          const curHos = hasCurHos ? Number(man.hostility[cKey]) : 0;
          const hadInitHos = initialSaveData?.men?.[rKey]?.hostility?.[cKey] !== undefined;
          const hosProxy = { [cKey]: curHos };
          const hosCtrl = createInput(hosProxy, cKey, 'number', null, (num) => {
            const n = Number(num) || 0;
            if (!man.hostility || typeof man.hostility !== 'object') man.hostility = {};
            man.hostility[cKey] = n;
          }, false, hadInitHos ? ['men', rKey, 'hostility', cKey] : null);
          const hosRawInp = hosCtrl.querySelector('input');
          if (hosRawInp) hosRawInp.classList.add('w-num-sm');
          if (!hadInitHos && hasCurHos && curHos !== 0) {
            if (hosRawInp) hosRawInp.classList.add('is-changed');
            const revBtn = document.createElement('button');
            revBtn.type = 'button';
            revBtn.className = 'revert-btn';
            revBtn.textContent = '↺';
            revBtn.title = L('common.revert_to', { val: 0 });
            revBtn.onclick = () => {
              if (man.hostility) delete man.hostility[cKey];
              notifyDataChanged();
            };
            hosCtrl.insertBefore(revBtn, hosCtrl.firstChild);
          }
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
