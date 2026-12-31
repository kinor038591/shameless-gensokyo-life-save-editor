// === 共用介面輔助函式 ===

const DRUNK_STAGE_VALS = [0, 1, 2, 3];

function createDrunkSelect(targetObj, propName, initPath) {
  const wrap = document.createElement('div');
  wrap.className = 'ctrl-wrap';

  const curVal = Number(targetObj[propName] ?? 0);
  const sel = document.createElement('select');
  const exists = DRUNK_STAGE_VALS.includes(curVal);

  if (!exists) {
    const extraOpt = document.createElement('option');
    extraOpt.value = curVal;
    extraOpt.textContent = L("drunk.other", { val: curVal });
    extraOpt.selected = true;
    sel.appendChild(extraOpt);
  }

  DRUNK_STAGE_VALS.forEach(val => {
    const o = document.createElement('option');
    o.value = val;
    o.textContent = L(`drunk.${val}`);
    o.title = L("common.value_prefix", { val });
    if (val === curVal) o.selected = true;
    sel.appendChild(o);
  });

  const drunkKeyStr = initPath ? initPath.join('.') : propName;
  if (drunkKeyStr) sel.title = L("common.param_prefix", { param: `${drunkKeyStr} = ${curVal}` });

  sel.onchange = (e) => {
    targetObj[propName] = Number(e.target.value);
    if (drunkKeyStr) sel.title = L("common.param_prefix", { param: `${drunkKeyStr} = ${targetObj[propName]}` });
    notifyDataChanged();
  };

  const initVal = initPath ? getInitialByPath(initPath) : undefined;
  if (initPath && initVal !== undefined && Number(curVal) !== Number(initVal)) {
    const revBtn = document.createElement('button');
    revBtn.type = 'button';
    revBtn.className = 'revert-btn';
    revBtn.title = L("common.revert_to", { val: initVal });
    revBtn.textContent = '↺';
    revBtn.onclick = () => {
      targetObj[propName] = structuredClone(initVal);
      notifyDataChanged();
    };
    wrap.appendChild(revBtn);
  }

  wrap.appendChild(sel);

  return wrap;
}

function getActorDisplayName(id) {
  if (!id) return L("common.none_unknown");
  if (id === "pc") return `${saveData?.pc?.name || L("common.pc_default")} (pc)`;
  if (HEROINE_NAMES[id] || saveData?.heroines?.[id]) return `${getHeroineName(id, true)} (${id})`;
  if (saveData?.men?.[id]) return `${saveData.men[id].name || id} (${id})`;
  if (SPECIAL_EVENT_LABELS[id]) return SPECIAL_EVENT_LABELS[id];
  return id;
}

function getShortActorLabel(id) {
  if (!id || id === "unknown") return L("common.unclear");
  if (id === "pc") return saveData?.pc?.name || L("common.pc_default");
  if (id === "solo") return L("hero.flag.solo");
  if (HEROINE_NAMES[id] || saveData?.heroines?.[id]) return getHeroineName(id, true);
  if (saveData?.men?.[id]) return saveData.men[id].name || id;
  if (typeof SPECIAL_EVENT_LABELS !== "undefined" && SPECIAL_EVENT_LABELS[id]) return SPECIAL_EVENT_LABELS[id];
  return id;
}

function getHeroineShortActorName(actorId) {
  return getShortActorLabel(actorId);
}

function getHeroineStatusBadgeHtml(h) {
  if (!h || !h.self) return "";
  const stage = (typeof getHeroinePregnancyStageInfo === 'function')
    ? getHeroinePregnancyStageInfo(h)
    : (() => {
        const d = Number(h.self.pregnancy?.days) || 0;
        const isP = d > 0 || Boolean(h.self.pregnancy?.by);
        const k = Boolean(h.self.pregnancy?.known);
        return { isPregnant: isP, days: d, awareDay: 7, hasBelly: isP && (k || d >= 7) };
      })();
  if (stage.isPregnant) {
    const fatherShort = escapeHtml(getHeroineShortActorName(h.self.pregnancy?.by));
    const badgeKey = stage.hasBelly ? "badge.preg" : "badge.preg_early";
    const loc = L(badgeKey, { days: stage.days, father: fatherShort });
    const txt = (loc && loc !== badgeKey) ? loc : L("badge.preg", { days: stage.days, father: fatherShort });
    return `<span class="mini-tag ov-preg-badge${stage.hasBelly ? '' : ' is-early'}">${txt}</span>`;
  }
  const rem = calcHeroineDangerRemDays(h);
  if (rem === null) return "";
  const isManual = typeof isCycleManualMode === 'function' && isCycleManualMode();
  const phaseSuffix = isManual ? ` · ${L("modal.cycle.phase_badge", { val: h.self.cycle_phase ?? 0 })}` : '';
  if (rem === 0) return `<span class="mini-tag warn">${L("badge.danger_today")}${phaseSuffix}</span>`;
  return `<span class="mini-tag info">${L("badge.danger_rem", { days: rem })}${phaseSuffix}</span>`;
}

// === 通用摺疊元件（獨立狀態表，同時相容主畫面與彈窗重繪） ===
const UI_FOLD_STATE = {};

function calcVisualTextWidth(str) {
  let w = 0;
  for (const ch of String(str || '')) {
    w += (ch.codePointAt(0) || 0) > 0xFF ? 2 : 1;
  }
  return w;
}

function refreshFoldableView() {
  if (typeof activeModalRenderer === 'function' && activeModalRenderer) {
    activeModalRenderer();
  } else if (typeof renderEditor === 'function') {
    renderEditor();
  }
}

// 共用視覺字寬摺疊摘要按鈕（供多選標記與多選素質摺疊元件共用）
function buildFoldableSummaryButton({
  activeLabels = [],
  stateKey,
  emptyLabel = null,
  tooltip = '',
  maxVisualWidth = 18
}) {
  const isOpen = Boolean(UI_FOLD_STATE[stateKey]);
  const sep = (window.CURRENT_LANG_CODE === 'en') ? ', ' : '、';
  const sepW = 2;
  const arrow = isOpen ? '▾' : '▸';

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'small-btn secondary';

  if (activeLabels.length > 0) {
    const shown = [];
    let usedW = 0;
    for (let i = 0; i < activeLabels.length; i++) {
      const lbl = activeLabels[i];
      const lw = calcVisualTextWidth(lbl);
      const reserveMoreW = (i < activeLabels.length - 1) ? 4 : 0;
      const addW = (shown.length > 0 ? sepW : 0) + lw;
      if (shown.length === 0 || usedW + addW + reserveMoreW <= maxVisualWidth) {
        shown.push(lbl);
        usedW += addW;
      } else {
        break;
      }
    }
    const rest = activeLabels.length - shown.length;
    const summary = rest > 0 ? `${shown.join(sep)} +${rest}` : shown.join(sep);
    btn.style.cssText = 'border:1px solid #f9e2af; color:#f9e2af; background:#f9e2af22; font-weight:bold; max-width:210px; overflow:hidden; text-overflow:ellipsis;';
    btn.textContent = `${summary} ${arrow}`;
    btn.title = activeLabels.join(sep);
  } else {
    const baseEmpty = String(emptyLabel || L('char.hero.btn_none_fold')).replace(/\s*[▸▾]\s*$/, '');
    btn.style.cssText = 'border:1px solid #45475a; color:#a6adc8; font-weight:normal;';
    btn.textContent = `${baseEmpty} ${arrow}`;
    if (tooltip) btn.title = tooltip;
  }

  btn.onclick = () => {
    UI_FOLD_STATE[stateKey] = !UI_FOLD_STATE[stateKey];
    refreshFoldableView();
  };

  return { btn, isOpen };
}

// 類型一：多選標記摺疊按鈕（方案 A：依視覺字寬動態決定顯示項數）
function createFoldableFlagPills({
  targetObj,
  flagSpecs,
  initPath,
  stateKey,
  emptyLabel = null,
  tooltip = '',
  onToggle = null,
  maxVisualWidth = 18
}) {
  const activeLabels = flagSpecs.filter(f => Boolean(targetObj?.[f.prop])).map(f => f.label);
  const { btn, isOpen } = buildFoldableSummaryButton({
    activeLabels,
    stateKey,
    emptyLabel,
    tooltip,
    maxVisualWidth
  });

  let detailBox = null;
  if (isOpen) {
    detailBox = document.createElement('div');
    detailBox.className = 'inline-collapse-body';
    detailBox.appendChild(createMultiTogglePills(targetObj, flagSpecs, initPath, onToggle));
  }

  return { btn, detailBox, isOpen };
}

// 類型二：摘要數值摺疊按鈕（自動切換 ▸ / ▾ 箭頭，支援純文字或局部上色 HTML）
function createFoldableSummaryBtn({
  stateKey,
  label = '',
  labelHtml = null,
  tooltip = '',
  style = 'border:1px solid #45475a; color:#cdd6f4;'
}) {
  const isOpen = Boolean(UI_FOLD_STATE[stateKey]);
  const arrow = isOpen ? '▾' : '▸';
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'small-btn secondary';
  if (style) btn.style.cssText = style;
  if (labelHtml !== null) {
    btn.innerHTML = `${labelHtml} ${arrow}`;
  } else {
    const cleanLabel = String(label || '').replace(/\s*[▸▾]\s*$/, '');
    btn.textContent = `${cleanLabel} ${arrow}`;
  }
  if (tooltip) btn.title = tooltip;
  btn.onclick = () => {
    UI_FOLD_STATE[stateKey] = !UI_FOLD_STATE[stateKey];
    refreshFoldableView();
  };
  return { btn, isOpen };
}

// 子集合素質切換膠囊（復原鈕僅還原 itemSpecs 範圍內的素質；opts.defaultDay 可鎖定開局 day: 0）
function createScopedTalentPills(arrOwner, arrProp, itemSpecs, initPath, opts = null) {
  const arr = Array.isArray(arrOwner?.[arrProp]) ? arrOwner[arrProp] : [];
  const rawInit = initPath ? getInitialByPath(initPath) : undefined;
  const hadInitArr = rawInit !== undefined;
  const initArr = Array.isArray(rawInit) ? rawInit : [];
  const scopedIds = new Set(itemSpecs.map(s => s.id));
  const defaultDay = (typeof opts === 'number')
    ? opts
    : (opts && typeof opts.defaultDay === 'number' ? opts.defaultDay : null);

  const wrap = document.createElement('div');
  wrap.className = 'pill-group';

  const hasId = (list, id) => list.some(x => x?.id === id);
  const heroKey = (Array.isArray(initPath) && initPath[0] === 'heroines') ? (initPath[1] || '') : '';
  let changed = false;

  itemSpecs.forEach(({ id, label, desc }) => {
    const isOn = hasId(arr, id);
    const wasOn = hasId(initArr, id);
    const curObj = arr.find(x => x?.id === id);
    const initObj = initArr.find(x => x?.id === id);
    if (isOn !== wasOn) {
      changed = true;
    } else if (isOn && String(curObj?.arg ?? '') !== String(initObj?.arg ?? '')) {
      changed = true;
    }

    const dispLabel = (curObj?.arg && typeof formatTalentDisplayLabel === 'function')
      ? formatTalentDisplayLabel(curObj, label)
      : label;
    const argNote = curObj?.arg ? ` (arg: ${curObj.arg})` : '';

    const pill = document.createElement('span');
    pill.className = `pill ${isOn ? 'selected' : ''}`;
    pill.textContent = dispLabel;
    const valTip = L("common.value_prefix", { val: `${id}${argNote}` });
    pill.title = desc ? `${desc}｜${valTip}` : valTip;
    pill.onclick = () => {
      const curList = Array.isArray(arrOwner?.[arrProp]) ? arrOwner[arrProp] : [];
      if (isOn) {
        const nextArr = curList.filter(x => x?.id !== id);
        if (!hadInitArr && nextArr.length === 0) delete arrOwner[arrProp];
        else arrOwner[arrProp] = nextArr;
      } else {
        const nextArg = (initObj && initObj.arg)
          ? initObj.arg
          : (typeof getDefaultTalentArg === 'function' ? getDefaultTalentArg(id, heroKey) : "");
        const nextDay = (defaultDay !== null) ? defaultDay : (saveData?.day || 0);
        arrOwner[arrProp] = [...curList, { arg: nextArg, day: nextDay, id }];
      }
      notifyDataChanged();
    };
    wrap.appendChild(pill);
  });

  if (changed && initPath) {
    const revBtn = document.createElement('button');
    revBtn.type = 'button';
    revBtn.className = 'revert-btn';
    revBtn.title = L("common.revert_group");
    revBtn.textContent = '↺';
    revBtn.onclick = () => {
      const curList = Array.isArray(arrOwner?.[arrProp]) ? arrOwner[arrProp] : [];
      const keptOthers = curList.filter(x => !scopedIds.has(x?.id));
      const restoredScoped = initArr.filter(x => scopedIds.has(x?.id)).map(x => structuredClone(x));
      const nextArr = [...keptOthers, ...restoredScoped];
      if (!hadInitArr && nextArr.length === 0) delete arrOwner[arrProp];
      else arrOwner[arrProp] = nextArr;
      notifyDataChanged();
    };
    wrap.appendChild(revBtn);
  }

  return wrap;
}

// 多選素質摺疊按鈕（採用方案 A 動態字寬，展開時使用子集合素質切換）
function createFoldableTalentPills({
  targetObj,
  prop = 'talents',
  itemSpecs,
  initPath,
  stateKey,
  emptyLabel = null,
  tooltip = '',
  maxVisualWidth = 18,
  defaultDay = null
}) {
  const arr = Array.isArray(targetObj?.[prop]) ? targetObj[prop] : [];
  const activeLabels = itemSpecs
    .map(s => {
      const found = arr.find(x => x?.id === s.id);
      if (!found) return null;
      return (found.arg && typeof formatTalentDisplayLabel === 'function')
        ? formatTalentDisplayLabel(found, s.label)
        : s.label;
    })
    .filter(Boolean);

  const { btn, isOpen } = buildFoldableSummaryButton({
    activeLabels,
    stateKey,
    emptyLabel,
    tooltip,
    maxVisualWidth
  });

  let detailBox = null;
  if (isOpen) {
    detailBox = document.createElement('div');
    detailBox.className = 'inline-collapse-body';
    const scopedOpts = (typeof defaultDay === 'number') ? { defaultDay } : null;
    detailBox.appendChild(createScopedTalentPills(targetObj, prop, itemSpecs, initPath, scopedOpts));
  }

  return { btn, detailBox, isOpen };
}

// 共用非點擊偏好命中膠囊元件（v4.9.3：全站統一零跳轉、支援 both_first / top_n / none 折疊與彈窗重繪）
function createTasteMatchChipsEl({
  mode = 'man_to_hero',       // 'man_to_hero' | 'hero_to_man'
  targetKey = null,           // mode==='man_to_hero' 時為 mKey（若傳 axesObj 則可略）；mode==='hero_to_man' 時為 hKey
  axesObj = null,             // 僅 mode==='man_to_hero' 且為招募候選人／自訂軸預覽時傳入
  foldStrategy = 'none',      // 'both_first' | 'top_n' | 'none'
  foldKey = '',               // 寫入 UI_FOLD_STATE[foldKey] 之鍵名（foldStrategy !== 'none' 時必填）
  topN = 3,                   // foldStrategy === 'top_n' 時最少顯示顆數（含全部雙命中）
  showPotential = false,      // true 時補顯示潛在易寂寞女角（虛線淡色膠囊，僅 man_to_hero）
  compact = false,            // true 時限制 max-width:228px 並置中（供 Tab 2 橫向表）
  align = 'left',             // 'left' | 'center' | 'right'
  maxWidth = '',              // 可選自訂容器 max-width（如 '250px'）
  showPrefixIcon = false      // true 時開頭附加 💘 圖示（附 L('ov.status.taste_match_tip') 提示）
} = {}) {
  const wrap = document.createElement('div');
  const effAlign = compact ? 'center' : align;
  const justifyMap = { left: 'flex-start', center: 'center', right: 'flex-end' };
  const justify = justifyMap[effAlign] || 'flex-start';
  const gapPx = (compact || effAlign === 'center') ? '3px' : '4px';
  const effMaxW = maxWidth || (compact ? '228px' : '100%');
  const marginCss = effAlign === 'center' ? ' margin:0 auto;' : '';
  wrap.style.cssText = `display:flex; flex-wrap:wrap; gap:${gapPx}; align-items:center; justify-content:${justify}; max-width:${effMaxW};${marginCss}`;

  const appendEmpty = () => {
    const emptyEl = document.createElement('span');
    emptyEl.className = 'ov-val-muted';
    emptyEl.textContent = '—';
    wrap.appendChild(emptyEl);
    return wrap;
  };

  if (!saveData?.heroines) return appendEmpty();

  let matches = [];
  const potential = [];

  if (mode === 'hero_to_man') {
    if (!targetKey || typeof getHeroineTasteMatchedMen !== 'function') return appendEmpty();
    matches = getHeroineTasteMatchedMen(targetKey);
  } else {
    const effAxes = axesObj || saveData?.men?.[targetKey]?.axes || null;
    if (!effAxes) return appendEmpty();

    if (axesObj || showPotential) {
      if (typeof evalManTasteMatchForHeroine !== 'function') return appendEmpty();
      const fakeMan = { axes: effAxes };
      const isLonelyScene = effAxes.taste_scene === 'lonely';
      getAllHeroineKeys().forEach(hKey => {
        const h = saveData.heroines[hKey];
        if (!h) return;
        const info = evalManTasteMatchForHeroine(fakeMan, h);
        const loneTrait = h.traits?.loneliness;
        const isEasyLonely = isLonelyScene && !info.sceneHit && (loneTrait === 'needy' || loneTrait === 'lonely');
        if (info.matched) {
          matches.push({ hKey, ...info, isEasyLonely });
        } else if (showPotential && isEasyLonely) {
          potential.push({ hKey, ...info, loneTrait });
        }
      });
      const rankFn = (typeof getTasteMatchRank === 'function')
        ? getTasteMatchRank
        : (it => (it.both ? 2 : (it.traitHit ? 1 : 0)));
      matches.sort((a, b) => rankFn(b) - rankFn(a));
    } else if (targetKey && typeof getManTasteMatchedHeroines === 'function') {
      matches = getManTasteMatchedHeroines(targetKey);
    }
  }

  if (matches.length === 0 && potential.length === 0) {
    return appendEmpty();
  }

  if (showPrefixIcon && matches.length > 0) {
    const iconSpan = document.createElement('span');
    iconSpan.style.cssText = 'color:#f5c2e7; font-size:0.78em;';
    iconSpan.title = L('ov.status.taste_match_tip');
    iconSpan.textContent = '💘';
    wrap.appendChild(iconSpan);
  }

  const makeHeroChip = (it) => {
    const sp = document.createElement('span');
    const heroCls = (typeof getHeroColorClass === 'function') ? getHeroColorClass(it.hKey) : '';
    sp.className = heroCls ? `mini-tag ${heroCls}` : 'mini-tag';
    sp.style.cssText = (typeof getTasteChipStyle === 'function')
      ? getTasteChipStyle(it, false)
      : (it.both ? 'border:1px solid #f9e2afaa; background:#f9e2af18; font-weight:bold;' : 'border:1px solid #585b70; background:#181825;');
    sp.textContent = `${it.both ? '★' : ''}${getHeroineName(it.hKey, true)}`;
    const tipParts = [typeof formatTasteMatchTooltip === 'function' ? formatTasteMatchTooltip(it) : ''];
    if (it.isEasyLonely) tipParts.push(L('design.man_modal.taste_potential_lonely'));
    sp.title = tipParts.filter(Boolean).join('｜');
    return sp;
  };

  const makeManChip = (it) => {
    const mObj = saveData.men?.[it.mKey];
    const fullName = mObj?.name || it.mKey;
    const tag = document.createElement('span');
    tag.className = 'mini-tag';
    const baseSt = (typeof getTasteChipStyle === 'function')
      ? getTasteChipStyle(it, false)
      : (it.both ? 'border:1px solid #f9e2afaa; background:#f9e2af18; font-weight:bold;' : 'border:1px solid #585b70; background:#181825;');
    tag.style.cssText = `${baseSt} color:${it.both ? '#f9e2af' : '#cdd6f4'}; max-width:7.5em; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; display:inline-block; vertical-align:middle;`;
    tag.textContent = `${it.both ? '★' : ''}${fullName}`;
    const tipTxt = typeof formatTasteMatchTooltip === 'function' ? formatTasteMatchTooltip(it) : '';
    tag.title = tipTxt ? `${fullName}｜${tipTxt}` : fullName;
    return tag;
  };

  const makeChip = (it) => (mode === 'hero_to_man' ? makeManChip(it) : makeHeroChip(it));

  const formatHiddenTip = (list) => list.map(it => {
    const name = mode === 'hero_to_man'
      ? (saveData.men?.[it.mKey]?.name || it.mKey)
      : getHeroineName(it.hKey, true);
    const tip = typeof formatTasteMatchTooltip === 'function' ? formatTasteMatchTooltip(it) : '';
    return tip ? `${name} (${tip})` : name;
  }).join('\n');

  const makeFoldToggleBtn = (label, isCollapse, tip = '') => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = isCollapse ? 'mini-tag taste-fold-btn is-collapse' : 'mini-tag taste-fold-btn';
    btn.textContent = label;
    if (tip) btn.title = tip;
    btn.onclick = () => {
      UI_FOLD_STATE[foldKey] = !isCollapse;
      refreshFoldableView();
    };
    return btn;
  };

  const bothList = matches.filter(it => it.both);
  const singleList = matches.filter(it => !it.both);

  if (foldStrategy === 'both_first' && foldKey) {
    const needFold = singleList.length > 0 && (bothList.length > 0 || singleList.length > 3);
    const isExpanded = !needFold || Boolean(UI_FOLD_STATE[foldKey]);
    if (!isExpanded) {
      bothList.forEach(it => wrap.appendChild(makeChip(it)));
      const moreLbl = bothList.length > 0 ? `+${singleList.length} ▸` : `${singleList.length} ▸`;
      wrap.appendChild(makeFoldToggleBtn(moreLbl, false, formatHiddenTip(singleList)));
    } else {
      matches.forEach(it => wrap.appendChild(makeChip(it)));
      if (needFold) wrap.appendChild(makeFoldToggleBtn('▴', true));
    }
  } else if (foldStrategy === 'top_n' && foldKey) {
    const effTopN = Math.max(1, Number(topN) || 3);
    const needFold = singleList.length > 0 && matches.length > effTopN;
    const isExpanded = !needFold || Boolean(UI_FOLD_STATE[foldKey]);
    if (!isExpanded) {
      const showCount = Math.max(effTopN, bothList.length);
      const shown = matches.slice(0, showCount);
      const hidden = matches.slice(showCount);
      shown.forEach(it => wrap.appendChild(makeChip(it)));
      if (hidden.length > 0) {
        wrap.appendChild(makeFoldToggleBtn(`+${hidden.length} ▸`, false, formatHiddenTip(hidden)));
      }
    } else {
      matches.forEach(it => wrap.appendChild(makeChip(it)));
      if (needFold) wrap.appendChild(makeFoldToggleBtn('▴', true));
    }
  } else {
    matches.forEach(it => wrap.appendChild(makeChip(it)));
    if (mode === 'man_to_hero' && showPotential && potential.length > 0) {
      potential.forEach(({ hKey }) => {
        const sp = document.createElement('span');
        const heroCls = (typeof getHeroColorClass === 'function') ? getHeroColorClass(hKey) : '';
        sp.className = heroCls ? `mini-tag ${heroCls}` : 'mini-tag';
        sp.style.cssText = (typeof getTasteChipStyle === 'function')
          ? getTasteChipStyle(null, true)
          : 'border:1px dashed #6c708688; background:transparent; opacity:0.55;';
        sp.textContent = getHeroineName(hKey, true);
        sp.title = L('design.man_modal.taste_potential_lonely');
        wrap.appendChild(sp);
      });
    }
  }

  return wrap;
}

// 房客偏好命中女角預覽膠囊（向下相容薄封裝，供 Tab 2 總表、單角彈窗與職業介紹所共用）
function buildManTastePreviewEl(axesObj, opts = {}) {
  const isCompact = Boolean(opts?.compact);
  return createTasteMatchChipsEl({
    mode: 'man_to_hero',
    axesObj,
    foldStrategy: 'none',
    showPotential: true,
    compact: isCompact,
    align: isCompact ? 'center' : 'left'
  });
}
