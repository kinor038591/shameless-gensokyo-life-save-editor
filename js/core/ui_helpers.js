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
    if (val === curVal) o.selected = true;
    sel.appendChild(o);
  });

  sel.onchange = (e) => {
    targetObj[propName] = Number(e.target.value);
    notifyDataChanged();
  };

  wrap.appendChild(sel);

  const initVal = initPath ? getInitialByPath(initPath) : undefined;
  if (initPath && initVal !== undefined && Number(curVal) !== Number(initVal)) {
    const revBtn = document.createElement('button');
    revBtn.className = 'revert-btn';
    revBtn.title = L("common.revert_to", { val: initVal });
    revBtn.textContent = '↺';
    revBtn.onclick = () => {
      targetObj[propName] = structuredClone(initVal);
      notifyDataChanged();
    };
    wrap.appendChild(revBtn);
  }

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
  const pregDays = Number(h.self.pregnancy?.days) || 0;
  if (pregDays > 0 || h.self.pregnancy?.by) {
    const fatherShort = getHeroineShortActorName(h.self.pregnancy?.by);
    return `<span class="mini-tag warn">${L("badge.preg", { days: pregDays, father: fatherShort })}</span>`;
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
    w += ch.charCodeAt(0) > 0x024F ? 2 : 1;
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
  const isOpen = Boolean(UI_FOLD_STATE[stateKey]);
  const activeLabels = flagSpecs.filter(f => Boolean(targetObj?.[f.prop])).map(f => f.label);
  const sep = (window.CURRENT_LANG_CODE === 'en') ? ', ' : '、';
  const sepW = 2;
  const arrow = isOpen ? '▾' : '▸';

  const btn = document.createElement('button');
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
    const baseEmpty = String(emptyLabel || L('tab1.hero.btn_none_fold')).replace(/\s*[▸▾]\s*$/, '');
    btn.style.cssText = 'border:1px solid #45475a; color:#a6adc8; font-weight:normal;';
    btn.textContent = `${baseEmpty} ${arrow}`;
    if (tooltip) btn.title = tooltip;
  }

  btn.onclick = () => {
    UI_FOLD_STATE[stateKey] = !UI_FOLD_STATE[stateKey];
    refreshFoldableView();
  };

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

// 子集合素質切換膠囊（復原鈕僅還原 itemSpecs 範圍內的素質，不影響其他素質）
function createScopedTalentPills(arrOwner, arrProp, itemSpecs, initPath) {
  if (!Array.isArray(arrOwner[arrProp])) arrOwner[arrProp] = [];
  const arr = arrOwner[arrProp];
  const initArr = initPath ? (getInitialByPath(initPath) || []) : [];
  const scopedIds = new Set(itemSpecs.map(s => s.id));

  const wrap = document.createElement('div');
  wrap.className = 'pill-group';

  const hasId = (list, id) => list.some(x => x?.id === id);
  const heroKey = (Array.isArray(initPath) && initPath[0] === 'heroines') ? (initPath[1] || '') : '';
  let changed = false;

  itemSpecs.forEach(({ id, label, desc }) => {
    const isOn = hasId(arr, id);
    const wasOn = hasId(initArr, id);
    if (isOn !== wasOn) changed = true;

    const curObj = arr.find(x => x?.id === id);
    const initObj = initArr.find(x => x?.id === id);
    const dispLabel = (curObj?.arg && typeof formatTalentDisplayLabel === 'function')
      ? formatTalentDisplayLabel(curObj, label)
      : label;
    const argNote = curObj?.arg ? ` (arg: ${curObj.arg})` : '';

    const pill = document.createElement('span');
    pill.className = `pill ${isOn ? 'selected' : ''}`;
    pill.textContent = dispLabel;
    pill.title = desc ? `${id}${argNote}：${desc}` : `${id}${argNote}`;
    pill.onclick = () => {
      if (isOn) {
        arrOwner[arrProp] = arr.filter(x => x?.id !== id);
      } else {
        const nextArg = (initObj && initObj.arg)
          ? initObj.arg
          : (typeof getDefaultTalentArg === 'function' ? getDefaultTalentArg(id, heroKey) : "");
        arr.push({ arg: nextArg, day: saveData.day || 0, id });
      }
      notifyDataChanged();
    };
    wrap.appendChild(pill);
  });

  if (changed && initPath) {
    const revBtn = document.createElement('button');
    revBtn.className = 'revert-btn';
    revBtn.title = L("common.revert_group");
    revBtn.textContent = '↺';
    revBtn.onclick = () => {
      const keptOthers = arr.filter(x => !scopedIds.has(x?.id));
      const restoredScoped = initArr.filter(x => scopedIds.has(x?.id)).map(x => structuredClone(x));
      arrOwner[arrProp] = [...keptOthers, ...restoredScoped];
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
  maxVisualWidth = 18
}) {
  if (!Array.isArray(targetObj[prop])) targetObj[prop] = [];
  const arr = targetObj[prop];
  const isOpen = Boolean(UI_FOLD_STATE[stateKey]);
  const activeLabels = itemSpecs
    .map(s => {
      const found = arr.find(x => x?.id === s.id);
      if (!found) return null;
      return (found.arg && typeof formatTalentDisplayLabel === 'function')
        ? formatTalentDisplayLabel(found, s.label)
        : s.label;
    })
    .filter(Boolean);
  const sep = (window.CURRENT_LANG_CODE === 'en') ? ', ' : '、';
  const sepW = 2;
  const arrow = isOpen ? '▾' : '▸';

  const btn = document.createElement('button');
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
    const baseEmpty = String(emptyLabel || L('tab1.hero.btn_none_fold')).replace(/\s*[▸▾]\s*$/, '');
    btn.style.cssText = 'border:1px solid #45475a; color:#a6adc8; font-weight:normal;';
    btn.textContent = `${baseEmpty} ${arrow}`;
    if (tooltip) btn.title = tooltip;
  }

  btn.onclick = () => {
    UI_FOLD_STATE[stateKey] = !UI_FOLD_STATE[stateKey];
    refreshFoldableView();
  };

  let detailBox = null;
  if (isOpen) {
    detailBox = document.createElement('div');
    detailBox.className = 'inline-collapse-body';
    detailBox.appendChild(createScopedTalentPills(targetObj, prop, itemSpecs, initPath));
  }

  return { btn, detailBox, isOpen };
}