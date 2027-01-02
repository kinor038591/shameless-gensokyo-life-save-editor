// === 主分頁「👤 角色狀態」（tab_characters.js）：左側即時狀態欄（含單顆強精開關）＋ 右側「對象關係 ⇄ 個性與素質」雙視角（懶寫入防汙染） ===

const TAB1_PREFS_KEY = 'sgl_editor_tab1_prefs_v1';
const tab1Prefs = (() => {
  const def = { rightTab: 'relations' };
  try {
    const saved = JSON.parse(localStorage.getItem(TAB1_PREFS_KEY) || 'null');
    if (saved && typeof saved === 'object') {
      return {
        rightTab: saved.rightTab === 'design' ? 'design' : 'relations'
      };
    }
  } catch (_) {}
  return def;
})();

function saveTab1Prefs() {
  try { localStorage.setItem(TAB1_PREFS_KEY, JSON.stringify(tab1Prefs)); } catch (_) {}
}

function resetTab1PrefsState() {
  tab1Prefs.rightTab = 'relations';
}

// B7A-BUG-02：Tab 1 通用懶寫入數值／字典輸入（瀏覽角色頁零新增鍵；歸預設且原檔無此鍵時自動 delete）
function createTab1LazyNumInput(getTarget, ensureTarget, prop, defaultVal, initPath, onAfterDelete = null) {
  const curTarget = getTarget();
  const hasCur = Boolean(curTarget && Object.prototype.hasOwnProperty.call(curTarget, prop));
  const curVal = hasCur ? Number(curTarget[prop]) : defaultVal;
  const initVal = initPath ? getInitialByPath(initPath) : undefined;
  const hadInit = initVal !== undefined;
  const proxyObj = { [prop]: curVal };

  const ctrlEl = createInput(proxyObj, prop, 'number', null, (nextVal) => {
    const n = Number(nextVal) || 0;
    if (!hadInit && n === defaultVal) {
      const t = getTarget();
      if (t && Object.prototype.hasOwnProperty.call(t, prop)) {
        delete t[prop];
        if (typeof onAfterDelete === 'function') onAfterDelete();
      }
    } else {
      ensureTarget()[prop] = n;
    }
  }, false, hadInit ? initPath : null);

  if (!hadInit && hasCur && curVal !== defaultVal) {
    const revBtn = document.createElement('button');
    revBtn.type = 'button';
    revBtn.className = 'revert-btn';
    revBtn.title = L('common.revert_to', { val: defaultVal });
    revBtn.textContent = '↺';
    revBtn.onclick = () => {
      const t = getTarget();
      if (t && Object.prototype.hasOwnProperty.call(t, prop)) {
        delete t[prop];
        if (typeof onAfterDelete === 'function') onAfterDelete();
      }
      notifyDataChanged();
    };
    ctrlEl.insertBefore(revBtn, ctrlEl.firstChild);
  }
  return ctrlEl;
}

function createLazyManAffInput(manObj, mKey, hKey) {
  return createTab1LazyNumInput(
    () => (manObj?.affection && typeof manObj.affection === 'object') ? manObj.affection : null,
    () => {
      if (!manObj.affection || typeof manObj.affection !== 'object') manObj.affection = {};
      return manObj.affection;
    },
    hKey,
    0,
    ['men', mKey, 'affection', hKey],
    () => {
      if (initialSaveData?.men?.[mKey]?.affection === undefined && manObj.affection && Object.keys(manObj.affection).length === 0) {
        delete manObj.affection;
      }
    }
  );
}

function refreshTab1View() {
  renderEditor();
  if (typeof activeModalRenderer === 'function' && activeModalRenderer) activeModalRenderer();
}

// 共用彈窗：主角／女角／男角「🕵️ 掌握情報 (knowledge)」（B7A-BUG-03 動態重查防閉包鎖死 ＋ B7A-BUG-08 跳脫與關多層彈窗）
function openKnowledgeModal(holderType, holderKey = null, opts = {}) {
  const resolveHolder = () => {
    if (holderType === 'pc') {
      const obj = saveData?.pc || null;
      return { holderObj: obj, holderName: obj?.name || L('common.pc_default') };
    }
    if (holderType === 'hero') {
      const obj = saveData?.heroines?.[holderKey] || null;
      return { holderObj: obj, holderName: getHeroineName(holderKey, true) };
    }
    if (holderType === 'man') {
      const obj = saveData?.men?.[holderKey] || null;
      return { holderObj: obj, holderName: obj?.name || holderKey };
    }
    return { holderObj: null, holderName: '' };
  };

  const initResolved = resolveHolder();
  if (!initResolved.holderObj) return;

  let intelScope = opts?.recentOnly ? 'recent' : 'all';

  openModal(L('modal.intel.title', { name: initResolved.holderName }), (body) => {
    const { holderObj, holderName } = resolveHolder();
    if (!holderObj) {
      if (typeof closeModal === 'function') closeModal();
      return;
    }

    // 懶讀取：純瀏覽不建立空的 knowledge 陣列
    const list = Array.isArray(holderObj.knowledge) ? holderObj.knowledge : [];
    const curDay = Number(saveData?.day) || 1;
    const recentIndexed = list.map((item, idx) => ({ item, idx }))
      .filter(({ item }) => (Number(item?.day) || 0) >= curDay - 1)
      .sort((a, b) => (Number(b.item.day) || 0) - (Number(a.item.day) || 0));
    const allIndexed = list.map((item, idx) => ({ item, idx }))
      .sort((a, b) => (Number(b.item.day) || 0) - (Number(a.item.day) || 0));

    const wrap = document.createElement('div');
    wrap.className = 'intel-modal-body';

    const topBar = document.createElement('div');
    topBar.style.cssText = 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;';

    const leftGrp = document.createElement('div');
    leftGrp.style.cssText = 'display:flex; align-items:center; gap:8px; flex-wrap:wrap; flex:1;';

    const seg = document.createElement('div');
    seg.className = 'ov-seg-group';
    [
      { id: 'recent', label: L('modal.intel.scope_recent', { n: recentIndexed.length }) },
      { id: 'all',    label: L('modal.intel.scope_all', { n: allIndexed.length }) }
    ].forEach(sc => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `ov-seg-btn ${intelScope === sc.id ? 'active' : ''}`;
      b.textContent = sc.label;
      b.onclick = () => {
        intelScope = sc.id;
        if (typeof activeModalRenderer === 'function') activeModalRenderer();
      };
      seg.appendChild(b);
    });
    leftGrp.appendChild(seg);

    const dayTag = document.createElement('span');
    dayTag.className = 'badge-day';
    dayTag.style.cssText = 'border-color:#89dceb88; color:#89dceb; font-weight:bold;';
    dayTag.textContent = L('modal.intel.cur_day_tag', { day: curDay });
    leftGrp.appendChild(dayTag);

    const sumSpan = document.createElement('span');
    sumSpan.className = 'hint';
    sumSpan.style.margin = '0';
    sumSpan.innerHTML = L('modal.intel.summary', { name: escapeHtml(holderName), n: list.length });
    leftGrp.appendChild(sumSpan);
    topBar.appendChild(leftGrp);

    const rightGrp = document.createElement('div');
    rightGrp.style.cssText = 'display:flex; align-items:center; gap:6px; flex-wrap:wrap;';

    const hubBtn = document.createElement('button');
    hubBtn.type = 'button';
    hubBtn.className = 'small-btn secondary';
    hubBtn.textContent = L('modal.intel.btn_go_hub');
    hubBtn.title = L('modal.intel.btn_go_hub_tip');
    hubBtn.onclick = () => {
      if (typeof closeAllModals === 'function') closeAllModals();
      else if (typeof closeModal === 'function') closeModal();
      const targetHolderId = holderType === 'pc' ? 'pc' : (holderKey || 'ALL');
      if (typeof openIntelHubForHolder === 'function') {
        openIntelHubForHolder(list.length > 0 ? targetHolderId : 'ALL');
      } else if (typeof switchSection === 'function') {
        switchSection('influence', 'intel_lib');
      }
    };
    rightGrp.appendChild(hubBtn);

    const clearBtn = document.createElement('button');
    clearBtn.type = 'button';
    clearBtn.className = 'danger-btn';
    clearBtn.style.padding = '5px 10px';
    clearBtn.textContent = L('modal.intel.btn_clear');
    clearBtn.disabled = list.length === 0;
    clearBtn.onclick = async () => {
      if (!(await showConfirmDialog(L('modal.intel.confirm_clear', { name: holderName, n: list.length }), { danger: true }))) return;
      holderObj.knowledge = [];
      notifyDataChanged();
    };
    rightGrp.appendChild(clearBtn);
    topBar.appendChild(rightGrp);
    wrap.appendChild(topBar);

    const indexed = intelScope === 'recent' ? recentIndexed : allIndexed;

    if (indexed.length === 0) {
      const emptyEl = document.createElement('div');
      emptyEl.className = 'card';
      emptyEl.style.color = '#7f849c';
      emptyEl.textContent = intelScope === 'recent' && list.length > 0
        ? L('modal.intel.empty_recent')
        : L('modal.intel.empty');
      wrap.appendChild(emptyEl);
      body.appendChild(wrap);
      return;
    }

    const formatRoom = (rId) => {
      if (!rId) return '—';
      if (typeof formatDynamicRoomLabel === 'function') {
        return formatDynamicRoomLabel(rId, { withBuildingPrefix: true });
      }
      const txt = L(`map.room.${rId}`);
      return (txt && txt !== `map.room.${rId}`) ? txt : rId;
    };

    const tblWrap = document.createElement('div');
    tblWrap.className = 'compare-wrap';
    tblWrap.style.padding = '8px';

    const tbl = document.createElement('table');
    tbl.className = 'rel-table';
    tbl.innerHTML = `<thead><tr>
      <th>${escapeHtml(L('modal.intel.th_day'))}</th>
      <th>${escapeHtml(L('modal.intel.th_actor'))}</th>
      <th>${escapeHtml(L('modal.intel.th_about'))}</th>
      <th>${escapeHtml(L('modal.intel.th_kind'))}</th>
      <th>${escapeHtml(L('modal.intel.th_source'))}</th>
      <th>${escapeHtml(L('modal.intel.th_room'))}</th>
      <th>${escapeHtml(L('modal.intel.th_act'))}</th>
    </tr></thead>`;

    const tbody = document.createElement('tbody');
    indexed.forEach(({ item, idx }) => {
      const tr = document.createElement('tr');
      const kindLabel = SPECIAL_EVENT_LABELS[item.kind] || item.kind || L('char.hero.intel_unknown');
      const srcLabel = SOURCE_LABELS[item.source] || item.source || L('common.unknown');
      const roomLabel = formatRoom(item.room || item.place);

      const withList = Array.isArray(item.with) ? item.with.filter(Boolean) : [];
      const sep = (typeof window !== 'undefined' && window.CURRENT_LANG_CODE === 'en') ? ', ' : '、';
      const withHtml = withList.length > 0
        ? `<div style="margin-top:3px;"><span class="mini-tag info" title="${escapeHtml(L('common.param_prefix', { param: 'knowledge[].with' }))}">${escapeHtml(L('influence.intel.with_prefix'))}${escapeHtml(withList.map(wId => getShortActorLabel(wId)).join(sep))}</span></div>`
        : '';

      tr.innerHTML = `
        <td><span class="badge-day">Day ${escapeHtml(item.day ?? '?')}</span></td>
        <td><strong>${escapeHtml(getShortActorLabel(item.actor))}</strong></td>
        <td><strong>${escapeHtml(getShortActorLabel(item.about))}</strong>${withHtml}</td>
        <td><code>${escapeHtml(kindLabel)}</code></td>
        <td>${escapeHtml(srcLabel)}</td>
        <td>${escapeHtml(roomLabel)}</td>
      `;
      const tdAct = document.createElement('td');
      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'danger-btn';
      delBtn.textContent = L('char.hero.btn_del_intel');
      delBtn.onclick = () => {
        if (Array.isArray(holderObj.knowledge)) {
          holderObj.knowledge.splice(idx, 1);
        }
        notifyDataChanged();
      };
      tdAct.appendChild(delBtn);
      tr.appendChild(tdAct);
      tbody.appendChild(tr);
    });
    tbl.appendChild(tbody);
    tblWrap.appendChild(tbl);
    wrap.appendChild(tblWrap);
    body.appendChild(wrap);
  });
}

const MOOD_DROP_THRESHOLD = 40;

function getMoodDropThreshold() {
  return MOOD_DROP_THRESHOLD;
}

function getMoodDropTooltip() {
  return L('char.mood_drop_tip');
}

function createMoodInputWithWarn(targetObj, prop, initPath) {
  const ctrl = createInput(targetObj, prop, 'number', null, null, false, initPath);
  const val = Number(targetObj?.[prop] ?? 50);
  const th = getMoodDropThreshold();
  if (val < th) {
    const rawInp = ctrl.tagName === 'INPUT' ? ctrl : ctrl.querySelector('input');
    if (rawInp) rawInp.title = getMoodDropTooltip();
  }
  return ctrl;
}

// 輔助：將輸入控制項套用表格專用緊湊寬度
function makeCompactRelCtrl(ctrlEl, isSelect = false) {
  const inp = ctrlEl.querySelector(isSelect ? 'select' : 'input');
  if (inp) inp.classList.add(isSelect ? 'w-sel-sm' : 'w-num-sm');
  return ctrlEl;
}

// 輔助：建立精簡數值鎖定按鈕（stat_locks，零靜默寫入）
function _createStatLockToggleBtn({ isLocked, initLocked = false, paramPath = '', onToggle }) {
  const locked = Boolean(isLocked);
  const changed = locked !== Boolean(initLocked);
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = `stat-lock-btn${locked ? ' is-locked' : ''}${changed ? ' is-changed' : ''}`;
  btn.textContent = locked ? '🔒' : '🔓';
  btn.setAttribute('aria-pressed', locked ? 'true' : 'false');
  const baseTip = locked ? L('char.lock.locked_tip') : L('char.lock.unlocked_tip');
  btn.setAttribute('aria-label', baseTip);
  btn.title = paramPath ? `${baseTip}｜${L('common.param_prefix', { param: paramPath })}` : baseTip;
  btn.onclick = () => {
    if (typeof onToggle === 'function') onToggle(!locked);
    notifyDataChanged();
  };
  return btn;
}

function _wrapCtrlWithStatLock(ctrlEl, lockOpts) {
  const wrap = document.createElement('div');
  wrap.className = 'stat-lock-ctrl-wrap';
  wrap.append(ctrlEl, _createStatLockToggleBtn(lockOpts));
  return wrap;
}

function _wrapSideStatLockCtrl(ctrlEl, hKey, actorKey, statKey) {
  if (!hKey || !actorKey || typeof isHeroineSideStatLocked !== 'function') return ctrlEl;
  return _wrapCtrlWithStatLock(ctrlEl, {
    isLocked: isHeroineSideStatLocked(hKey, actorKey, statKey, saveData),
    initLocked: initialSaveData ? isHeroineSideStatLocked(hKey, actorKey, statKey, initialSaveData) : false,
    paramPath: `heroines.${hKey}.self.stat_locks.${actorKey}.${statKey}`,
    onToggle: (next) => setHeroineSideStatLock(hKey, actorKey, statKey, next)
  });
}

// 共用元件：Tab 1 右側控制列（收合／展開左側狀態欄 ＋ 列表／卡片雙模式切換）
function buildTab1RightPane({ charName, relCount, buildTable, buildDesign }) {
  const wrap = document.createElement('div');
  wrap.className = 'split-right-wrap';

  const bar = document.createElement('div');
  bar.className = 'tab1-rel-toolbar';

  const seg = document.createElement('div');
  seg.className = 'ov-seg-group';
  const curRightTab = (tab1Prefs.rightTab === 'design' && typeof buildDesign === 'function') ? 'design' : 'relations';

  [
    { id: 'relations', label: L('char.rel_bar.title', { n: relCount }) },
    { id: 'design',    label: _charL('char.rel_bar.tab_design', '🎛️ 個性與素質') }
  ].forEach(m => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `ov-seg-btn ${curRightTab === m.id ? 'active' : ''}`;
    b.textContent = m.label;
    b.onclick = () => {
      if (tab1Prefs.rightTab === m.id) return;
      tab1Prefs.rightTab = m.id;
      saveTab1Prefs();
      refreshTab1View();
    };
    seg.appendChild(b);
  });

  const actionsSlot = document.createElement('div');
  actionsSlot.className = 'tab1-rel-toolbar-actions';

  bar.append(seg, actionsSlot);
  wrap.appendChild(bar);

  if (curRightTab === 'design' && typeof buildDesign === 'function') {
    buildDesign(wrap, actionsSlot);
  } else {
    wrap.appendChild(buildTable());
  }

  return wrap;
}

// 共用元件：常駐直編關係列表（取代重複標籤卡片，低頻標記點擊後在該列下方展開）
function buildTab1RelListTable({ rowsSpec, includeM2F = true, isPcView = false }) {
  const card = document.createElement('div');
  card.className = 'card compare-wrap tab1-rel-table-wrap';

  const tbl = document.createElement('table');
  tbl.className = 'rel-table tab1-rel-table';

  const colCount = includeM2F ? 7 : 6;
  const affF2MHead = isPcView
    ? L('char.rel_tbl.th_f2pc_aff')
    : L('char.rel_tbl.th_f2m_aff');
  const moodF2MHead = isPcView
    ? L('char.rel_tbl.th_f2pc_mood')
    : L('char.rel_tbl.th_f2m_mood');
  const affM2FHead = L('char.rel_tbl.th_m2f_aff');

  const relThTip = [L('char.hero.tip_hate'), L('common.param_prefix', { param: 'sides.*.relation' })].filter(Boolean).join('｜');
  const affF2mTip = L('common.param_prefix', { param: 'sides.*.affection' });
  const moodF2mTip = [getMoodDropTooltip(), L('common.param_prefix', { param: 'sides.*.mood' })].filter(Boolean).join('｜');
  const affM2fTip = L('common.param_prefix', { param: 'men.*.affection.*' });
  const devThTip = L('common.param_prefix', { param: 'sides.*.dev' });
  const flagsThTip = [L('rel.flags_tip'), L('common.param_prefix', { param: 'sides.* (flags)' })].filter(Boolean).join('｜');

  let theadHtml = `<thead><tr>
    <th>${L('char.rel_tbl.th_target')}</th>
    <th title="${escapeHtml(relThTip)}">${L('rel.relation')}</th>
    <th class="lbl-f2m" title="${escapeHtml(affF2mTip)}">${affF2MHead}</th>
    <th class="lbl-f2m" title="${escapeHtml(moodF2mTip)}">${moodF2MHead}</th>`;
  if (includeM2F) {
    theadHtml += `<th class="lbl-m2f" title="${escapeHtml(affM2fTip)}">${affM2FHead}</th>`;
  }
  theadHtml += `
    <th title="${escapeHtml(devThTip)}">${L('rel.dev')}</th>
    <th title="${escapeHtml(flagsThTip)}">${L('rel.flags')}</th>
  </tr></thead>`;
  tbl.innerHTML = theadHtml;

  const tbody = document.createElement('tbody');
  rowsSpec.forEach(spec => {
    const tr = document.createElement('tr');

    // 1. 對象名
    const tdTarget = document.createElement('td');
    tdTarget.className = 'tab1-rel-target-cell';
    tdTarget.innerHTML = spec.targetHtml;
    tr.appendChild(tdTarget);

    // 2. 關係狀態
    const tdRel = document.createElement('td');
    if (spec.side) {
      tdRel.appendChild(_wrapSideStatLockCtrl(makeCompactRelCtrl(
        createInput(spec.side, "relation", "text", "relation", null, false, [...spec.sideInitPath, "relation"]),
        true
      ), spec.hKey, spec.actorKey, 'relation'));
    } else {
      tdRel.innerHTML = '<span class="ov-val-muted">—</span>';
    }
    tr.appendChild(tdRel);

    // 3. 女 -> 對方好感
    const tdAff = document.createElement('td');
    if (spec.side) {
      tdAff.appendChild(_wrapSideStatLockCtrl(makeCompactRelCtrl(
        createInput(spec.side, "affection", "number", null, null, false, [...spec.sideInitPath, "affection"])
      ), spec.hKey, spec.actorKey, 'affection'));
    } else {
      tdAff.innerHTML = '<span class="ov-val-muted">—</span>';
    }
    tr.appendChild(tdAff);

    // 4. 女 -> 對方心情
    const tdMood = document.createElement('td');
    if (spec.side) {
      tdMood.appendChild(_wrapSideStatLockCtrl(makeCompactRelCtrl(
        createMoodInputWithWarn(spec.side, "mood", [...spec.sideInitPath, "mood"])
      ), spec.hKey, spec.actorKey, 'mood'));
    } else {
      tdMood.innerHTML = '<span class="ov-val-muted">—</span>';
    }
    tr.appendChild(tdMood);

    // 5. 男 -> 女好感（選配）
    if (includeM2F) {
      const tdM2F = document.createElement('td');
      if (spec.manObj && spec.hKey) {
        tdM2F.appendChild(makeCompactRelCtrl(
          createLazyManAffInput(spec.manObj, spec.mKey, spec.hKey)
        ));
      } else {
        tdM2F.innerHTML = '<span class="ov-val-muted">—</span>';
      }
      tr.appendChild(tdM2F);
    }

    // 6. 開發度
    const tdDev = document.createElement('td');
    if (spec.side) {
      tdDev.appendChild(_wrapSideStatLockCtrl(makeCompactRelCtrl(
        createInput(spec.side, "dev", "number", null, null, false, [...spec.sideInitPath, "dev"])
      ), spec.hKey, spec.actorKey, 'dev'));
    } else {
      tdDev.innerHTML = '<span class="ov-val-muted">—</span>';
    }
    tr.appendChild(tdDev);

    // 7. 關係標記（點擊於下方展開獨立列）
    const tdFlags = document.createElement('td');
    let flagsFold = null;
    if (spec.side) {
      flagsFold = createFoldableFlagPills({
        targetObj: spec.side,
        flagSpecs: SIDE_FLAG_SPECS,
        initPath: spec.sideInitPath,
        stateKey: spec.flagStateKey,
        tooltip: L("rel.flags_tip"),
        onToggle: (prop, val) => {
          if (prop === "is_public") syncPublicLoverKnowledge(spec.hKey, spec.actorKey, val);
        }
      });
      tdFlags.appendChild(flagsFold.btn);
    } else {
      tdFlags.innerHTML = '<span class="ov-val-muted">—</span>';
    }
    tr.appendChild(tdFlags);
    tbody.appendChild(tr);

    if (flagsFold?.detailBox) {
      const expTr = document.createElement('tr');
      expTr.className = 'tab1-flag-expand-row';
      const expTd = document.createElement('td');
      expTd.colSpan = colCount;
      flagsFold.detailBox.style.margin = '0';
      expTd.appendChild(flagsFold.detailBox);
      expTr.appendChild(expTd);
      tbody.appendChild(expTr);
    }
  });

  tbl.appendChild(tbody);
  card.appendChild(tbl);
  return card;
}

// 共用元件：男女角雙向關係卡（女角頁與男角頁完全統一 6 列結構）
function buildHeroManRelCard(hKey, mKey, viewMode = 'hero') {
  const h = saveData?.heroines?.[hKey];
  const man = saveData?.men?.[mKey];
  const side = h?.sides?.[mKey];
  const hShort = getHeroineName(hKey, true);
  const manName = man?.name || mKey;

  const title = viewMode === 'man'
    ? L('char.man.rel_card_title', { name: hShort })
    : L('char.hero.rel_card_title', { actor: `🧑 ${manName}` });

  const rows = [];
  let flagsFold = null;

  if (side) {
    flagsFold = createFoldableFlagPills({
      targetObj: side,
      flagSpecs: SIDE_FLAG_SPECS,
      initPath: ["heroines", hKey, "sides", mKey],
      stateKey: `${viewMode}_${hKey}_${mKey}_flags`,
      tooltip: L("rel.flags_tip"),
      onToggle: (prop, val) => {
        if (prop === "is_public") syncPublicLoverKnowledge(hKey, mKey, val);
      }
    });

    rows.push([L("rel.relation"), _wrapSideStatLockCtrl(createInput(side, "relation", "text", "relation", null, false, ["heroines", hKey, "sides", mKey, "relation"]), hKey, mKey, 'relation'), L('char.hero.tip_hate'), false, "relation"]);
    rows.push([L("rel.flags"), flagsFold.btn, L("rel.flags_tip"), false]);
    rows.push([L("rel.f2m_aff", { name: hShort }), _wrapSideStatLockCtrl(createInput(side, "affection", "number", null, null, false, ["heroines", hKey, "sides", mKey, "affection"]), hKey, mKey, 'affection'), null, false, "affection", "lbl-f2m"]);
    rows.push([L("rel.f2m_mood", { name: hShort }), _wrapSideStatLockCtrl(createMoodInputWithWarn(side, "mood", ["heroines", hKey, "sides", mKey, "mood"]), hKey, mKey, 'mood'), getMoodDropTooltip(), false, "mood", "lbl-f2m"]);
  }

  if (man) {
    rows.push([L("rel.m2f_aff", { name: hShort }), createLazyManAffInput(man, mKey, hKey), null, false, `men.${mKey}.affection.${hKey}`, "lbl-m2f"]);
  }

  if (side) {
    rows.push([L("rel.dev"), _wrapSideStatLockCtrl(createInput(side, "dev", "number", null, null, false, ["heroines", hKey, "sides", mKey, "dev"]), hKey, mKey, 'dev'), null, false, "dev"]);
  }

  const card = buildCard(title, rows);
  if (flagsFold?.detailBox) {
    flagsFold.btn.closest('.field')?.insertAdjacentElement('afterend', flagsFold.detailBox);
  }
  card.querySelectorAll('.field').forEach(fEl => fEl.classList.add('man-rel-field'));
  return card;
}

// ==========================================
// 3. 主角 (PC) 頁面
// ==========================================

// ==========================================
// 主角與房客共用單顆「💊 強精劑」當日開關（尺寸與快慢統一置於右側「個性與素質」）
// ==========================================
function _charL(key, fallback, vars = null) {
  let out = fallback;
  if (typeof L === 'function') {
    const v = L(key, vars);
    if (v && v !== key) out = v;
  }
  if (vars && typeof out === 'string') {
    out = out.replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? String(vars[k]) : m));
  }
  return out;
}

function buildStaminaToggleControl({
  actorObj,
  initActorObj = null,
  onRefresh = null
}) {
  const sizeInfo = (typeof getEffectiveSizeInfo === 'function')
    ? getEffectiveSizeInfo(actorObj, saveData)
    : {
        baseSize: actorObj?.size || 'small',
        effectiveSize: actorObj?.size || 'small',
        boosted: Number(actorObj?.stamina_day) === (Number(saveData?.day) || 1),
        upgraded: false,
        capped: false,
        curDay: Number(saveData?.day) || 1
      };

  const getSizeText = (sz) => {
    if (!sz) return L('common.none');
    const loc = L(`man.field.size.${sz}`);
    return (loc && loc !== `man.field.size.${sz}`) ? loc : sz;
  };
  const baseSizeTxt = getSizeText(sizeInfo.baseSize);
  const effSizeTxt = getSizeText(sizeInfo.effectiveSize);
  const isBoosted = Boolean(sizeInfo.boosted);

  const stamWrap = document.createElement('div');
  stamWrap.style.cssText = 'display:flex; flex-direction:column; align-items:flex-end; gap:4px;';

  const stamToggleBtn = document.createElement('button');
  stamToggleBtn.type = 'button';
  stamToggleBtn.className = isBoosted ? 'small-btn' : 'small-btn secondary';
  stamToggleBtn.style.cssText = isBoosted
    ? 'background:#fab38729; border:1px solid #fab387; color:#fab387; font-weight:bold; box-shadow:0 0 0 1px #fab38733;'
    : 'border:1px solid #45475a; color:#a6adc8;';
  stamToggleBtn.textContent = isBoosted
    ? _charL('char.stamina_phys.btn_on', '💊 當日生效中 (Day {day}) ✓', { day: sizeInfo.curDay })
    : _charL('char.stamina_phys.btn_off', '💊 啟用當日強精劑');
  stamToggleBtn.title = isBoosted
    ? _charL('char.stamina_phys.btn_on_tip', '點擊取消：還原載入前原值或移除當日強精劑狀態')
    : _charL('char.stamina_phys.btn_off_tip', '點擊開啟：寫入當前天數 Day {day}，尺寸臨時 +1 級（封頂特大）且射精量 +5', { day: sizeInfo.curDay });
  stamToggleBtn.onclick = () => {
    if (typeof toggleActorStaminaDay === 'function') {
      toggleActorStaminaDay(actorObj, !isBoosted, initActorObj, saveData);
    } else if (!isBoosted) {
      actorObj.stamina_day = sizeInfo.curDay;
    } else {
      delete actorObj.stamina_day;
    }
    notifyDataChanged();
    if (typeof onRefresh === 'function') onRefresh();
  };
  stamWrap.appendChild(stamToggleBtn);

  if (isBoosted) {
    const boostNote = document.createElement('div');
    boostNote.className = 'tab1-size-boost-note';
    boostNote.textContent = sizeInfo.upgraded
      ? _charL('char.stamina_phys.note_upgraded', '實戰尺寸：{base} ➔ {eff}（強精劑 +1 級・射精量 +5）', { base: baseSizeTxt, eff: effSizeTxt })
      : _charL('char.stamina_phys.note_capped', '實戰尺寸：{eff}（已達上限・射精量 +5）', { eff: effSizeTxt });
    stamWrap.appendChild(boostNote);
  } else if (actorObj?.stamina_day !== undefined && actorObj?.stamina_day !== null && actorObj?.stamina_day !== '') {
    const histNote = document.createElement('div');
    histNote.style.cssText = 'font-size:0.74em; color:var(--text-muted); text-align:right;';
    histNote.textContent = _charL('char.stamina_phys.note_hist', '歷史紀錄：Day {day}（非今日，未生效）', { day: actorObj.stamina_day });
    stamWrap.appendChild(histNote);
  }

  return stamWrap;
}

function renderPcEditor(area) {
  const pc = saveData.pc;
  if (!pc) return;

  const pcName = pc.name || L('common.pc_default');
  const layout = document.createElement('div');
  layout.className = 'split-layout';

  const leftCol = document.createElement('div');
  leftCol.className = 'split-left';

  const pcDateCount = Array.isArray(pc.date_plans) ? pc.date_plans.length : 0;
  const pcIntelCount = Array.isArray(pc.knowledge) ? pc.knowledge.length : 0;

  const pcStamCtrl = buildStaminaToggleControl({
    actorObj: pc,
    initActorObj: (typeof initialSaveData !== 'undefined' && initialSaveData?.pc) ? initialSaveData.pc : null
  });

  const pcCard = buildCard(L('char.pc.card_title', { name: pcName }), [
    [L("stat.name"), createInput(pc, "name", "text", null, () => renderSubNav(), false, ["pc", "name"]), null, false, "pc.name"],
    [L("stat.ap"), createInput(saveData, "ap", "number", null, null, false, ["ap"]), L('char.pc.ap_tip'), false, "ap"],
    [L("stat.stamina"), createInput(pc, "stamina", "number", null, null, false, ["pc", "stamina"]), `${L("stat.stamina_max")}: ${pc.stamina_max ?? 0}`, false, "pc.stamina"],
    [L("stat.money"), createInput(pc, "money", "number", null, null, false, ["pc", "money"]), null, false, "pc.money"],
    [L("stat.condoms"), createTab1LazyNumInput(() => pc, () => pc, "condoms", 2, ["pc", "condoms"]), L('char.pc.condoms_tip'), false, "pc.condoms"],
    [_charL('char.stamina_phys.lbl_stamina', '💊 強精劑'), pcStamCtrl, _charL('char.stamina_phys.stamina_tip', '當日啟用強精劑時：陰莖尺寸臨時 +1 級（封頂特大）、射精量 +5（不改寫存檔原尺寸）'), false, "pc.stamina_day"]
  ]);

  const titlePts = (typeof getPcTitlePointsInfo === 'function')
    ? getPcTitlePointsInfo(saveData)
    : { spent: 0, total: 1, rem: 1, openCount: 0, isAchievementMode: false, achCount: 0, landlordLevel: 1, maxLandlordLevel: 20 };

  const titleBtnLabel = titlePts.isAchievementMode
    ? _charL('btn.titles_ach', '🏆 成就與心得 (Lv {lv} · {spent}/{total}pt)', {
        lv: titlePts.landlordLevel || 1,
        spent: titlePts.spent,
        total: titlePts.total,
        ach: titlePts.achCount
      })
    : L("btn.titles", { spent: titlePts.spent, total: titlePts.total });
  const titleBtnTip = titlePts.isAchievementMode
    ? _charL('btn.titles_ach_tip', '房東等級 Lv {lv}/{maxLv} · 已解鎖成就 {ach} 項 · 心得已配置 {spent}/{total} 點', {
        lv: titlePts.landlordLevel || 1,
        maxLv: titlePts.maxLandlordLevel || 20,
        spent: titlePts.spent,
        total: titlePts.total,
        ach: titlePts.achCount
      })
    : L("btn.titles_tip", titlePts);

  const actionBar = buildActionBar([
    { label: L("btn.assets"), className: 'small-btn purple-btn', onClick: () => openPcAssetsModal() },
    {
      label: titleBtnLabel,
      className: (titlePts.rem > 0) ? 'small-btn info-btn' : 'small-btn secondary',
      style: (titlePts.rem < 0) ? 'border:1px solid #fab387; color:#fab387;' : '',
      title: titleBtnTip,
      onClick: () => openPcTitlesModal()
    },
    { label: L("btn.map"), className: 'small-btn green-btn', onClick: () => openCharacterMapModal(pc.room) },
    { label: L("btn.dates", { n: pcDateCount }), className: pcDateCount > 0 ? 'small-btn info-btn' : 'small-btn secondary', onClick: () => openDatePlansModal('pc') },
    { label: L("btn.intel", { n: pcIntelCount }), className: pcIntelCount > 0 ? 'small-btn info-btn' : 'small-btn secondary', onClick: () => openKnowledgeModal('pc') },
    { label: L("btn.advanced"), className: 'small-btn secondary', onClick: () => openPcAdvancedModal() }
  ]);
  pcCard.querySelector('h3').insertAdjacentElement('afterend', actionBar);
  leftCol.appendChild(pcCard);

  const heroKeys = getAllHeroineKeys().filter(k => Boolean(saveData.heroines?.[k]?.sides?.pc));

  const rightPane = buildTab1RightPane({
    charName: pcName,
    relCount: heroKeys.length,
    buildTable: () => buildTab1RelListTable({
      includeM2F: false,
      isPcView: true,
      rowsSpec: heroKeys.map(hKey => ({
        targetHtml: `🎀 ${typeof getHeroNameLinkHtml === 'function' ? getHeroNameLinkHtml(hKey, false) : `<span class="char-link" role="button" tabindex="0" data-jump-char="hero:${escapeHtml(hKey)}">${escapeHtml(getHeroineName(hKey, true))}</span>`}`,
        side: saveData.heroines[hKey].sides.pc,
        sideInitPath: ["heroines", hKey, "sides", "pc"],
        flagStateKey: `pc_${hKey}_flags`,
        hKey,
        actorKey: "pc"
      }))
    }),
    buildDesign: (designHost, actionsSlot) => {
      if (typeof renderSinglePcDesignModal === 'function') {
        renderSinglePcDesignModal(designHost, { embeddedInCharTab: true, toolbarSlot: actionsSlot });
      }
    }
  });

  layout.appendChild(leftCol);
  layout.appendChild(rightPane);
  area.appendChild(layout);
}

// ==========================================
// 4. 女主角個體動態精修
// ==========================================
function renderHeroineEditor(area, hKey) {
  const h = saveData?.heroines?.[hKey];
  if (!h) return;
  const hSelf = h.self || {};
  const ensureHSelf = () => {
    if (!h.self || typeof h.self !== 'object') h.self = {};
    return h.self;
  };
  const hPreg = hSelf.pregnancy || {};
  // flags.unpaid_today 採懶寫入（Save v52 新存檔預設不建立此鍵，僅於使用者實際異動非 0 時寫入）

  const hShort = getHeroineName(hKey, true);
  const layout = document.createElement('div');
  layout.className = 'split-layout';

  const leftCol = document.createElement('div');
  leftCol.className = 'split-left';

  const appendSubRowToBox = (boxEl, labelText, inputEl, tooltip = null, isBlock = false, paramKey = null) => {
    const row = document.createElement('div');
    row.className = isBlock ? 'field block-field' : 'field';
    const label = document.createElement('label');
    label.textContent = labelText;
    const tips = [tooltip, paramKey ? L("common.param_prefix", { param: paramKey }) : null].filter(Boolean);
    if (tips.length > 0) label.title = tips.join("｜");
    row.appendChild(label);
    row.appendChild(inputEl);
    boxEl.appendChild(row);
  };

  const dailyInc = HEROINE_DAILY_INCOME[hKey];
  const moneyLabel = dailyInc ? L('char.hero.money_daily', { inc: dailyInc }) : L("stat.money");

  // 1) 財務狀況折疊按鈕（有借款或今日拖欠時局部高亮並套用警示外框）
  const curMoney = Number(h.money) || 0;
  const curOwed = Number(h.owed) || 0;
  const curUnpaid = Number(saveData.flags?.unpaid_today?.[hKey]) || 0;
  const hasDebt = curOwed > 0 || curUnpaid > 0;
  const finParts = [`<span>${L('stat.money')} ${curMoney}</span>`];
  if (curOwed > 0) {
    finParts.push(`<span style="color:#f38ba8; font-weight:bold;">${L('ov.status.owed_tag', { val: curOwed })}</span>`);
  }
  if (curUnpaid > 0) {
    finParts.push(`<span style="color:#fab387; font-weight:bold;">${L('ov.status.unpaid_tag', { val: curUnpaid })}</span>`);
  }
  const financeFold = createFoldableSummaryBtn({
    stateKey: `hero_${hKey}_finance`,
    labelHtml: finParts.join(' <span style="color:#585b70;">/</span> '),
    tooltip: L('char.hero.finance_tip'),
    style: hasDebt
      ? 'border:1px solid #f38ba8aa; color:#cdd6f4; background:#f38ba818;'
      : 'border:1px solid #45475a; color:#cdd6f4;'
  });

  let financeDetailBox = null;
  if (financeFold.isOpen) {
    financeDetailBox = document.createElement('div');
    financeDetailBox.className = 'inline-collapse-body';
    appendSubRowToBox(financeDetailBox, moneyLabel, createInput(h, "money", "number", null, null, false, ["heroines", hKey, "money"]), null, false, "money");
    appendSubRowToBox(financeDetailBox, L('char.hero.owed_lbl'), createInput(h, "owed", "number", null, null, false, ["heroines", hKey, "owed"]), L('char.hero.owed_tip'), false, "owed");
    const hadInitUnpaid = Boolean(initialSaveData?.flags?.unpaid_today && Object.prototype.hasOwnProperty.call(initialSaveData.flags.unpaid_today, hKey));
    const unpaidProxy = { [hKey]: curUnpaid };
    const cleanEmptyUnpaidToday = () => {
      // B7A-ENH-01：歸零刪除後若原檔無 flags.unpaid_today 且物件已空，順手清理空物件
      if (!initialSaveData?.flags?.unpaid_today && saveData.flags?.unpaid_today && Object.keys(saveData.flags.unpaid_today).length === 0) {
        delete saveData.flags.unpaid_today;
      }
    };
    const unpaidCtrl = createInput(unpaidProxy, hKey, "number", null, (val) => {
      const num = Number(val) || 0;
      if (num !== 0 || hadInitUnpaid) {
        if (!saveData.flags) saveData.flags = {};
        if (!saveData.flags.unpaid_today) saveData.flags.unpaid_today = {};
        saveData.flags.unpaid_today[hKey] = num;
      } else if (saveData.flags?.unpaid_today) {
        delete saveData.flags.unpaid_today[hKey];
        cleanEmptyUnpaidToday();
      }
    }, false, hadInitUnpaid ? ["flags", "unpaid_today", hKey] : null);
    if (!hadInitUnpaid && curUnpaid !== 0) {
      const revBtn = document.createElement('button');
      revBtn.type = 'button';
      revBtn.className = 'revert-btn';
      revBtn.title = L("common.revert_to", { val: 0 });
      revBtn.textContent = '↺';
      revBtn.onclick = () => {
        if (saveData.flags?.unpaid_today) {
          delete saveData.flags.unpaid_today[hKey];
          cleanEmptyUnpaidToday();
        }
        notifyDataChanged();
      };
      unpaidCtrl.insertBefore(revBtn, unpaidCtrl.firstChild);
    }
    appendSubRowToBox(financeDetailBox, L('char.hero.unpaid_lbl'), unpaidCtrl, L('char.hero.unpaid_tip'), false, "flags.unpaid_today");
  }

  // 2) 生理週期與危險日調整（預設自動推算，僅於手動校準模式顯示相位值）
  const remDays = calcHeroineDangerRemDays(h);
  const isManualCycle = typeof isCycleManualMode === 'function' && isCycleManualMode();
  let dangerCtrlEl = document.createElement('div');
  dangerCtrlEl.style.cssText = 'display:inline-flex; align-items:center; gap:6px; flex-wrap:wrap;';
  const initPhase = initialSaveData?.heroines?.[hKey]?.self?.cycle_phase;
  if (initPhase !== undefined && Number(h.self.cycle_phase) !== Number(initPhase)) {
    const revBtn = document.createElement('button');
    revBtn.type = 'button';
    revBtn.className = 'revert-btn';
    revBtn.title = L("common.revert_to", { val: initPhase });
    revBtn.textContent = '↺';
    revBtn.onclick = () => { h.self.cycle_phase = initPhase; notifyDataChanged(); };
    dangerCtrlEl.appendChild(revBtn);
  }
  if (remDays !== null) {
    const dSel = document.createElement('select');
    dSel.classList.add('cycle-select');
    [
      { v: 0, t: L('modal.cycle.opt_0_fire') },
      { v: 1, t: L('modal.cycle.opt_rem', { n: 1 }) },
      { v: 2, t: L('modal.cycle.opt_rem', { n: 2 }) },
      { v: 3, t: L('modal.cycle.opt_rem', { n: 3 }) }
    ].forEach(opt => {
      const o = document.createElement('option');
      o.value = opt.v; o.textContent = opt.t;
      if (opt.v === remDays) o.selected = true;
      dSel.appendChild(o);
    });
    dSel.onchange = (e) => {
      const newP = calcPhaseFromDangerRemDays(Number(e.target.value));
      if (newP !== null) { h.self.cycle_phase = newP; notifyDataChanged(); }
    };
    dangerCtrlEl.appendChild(dSel);
  }
  if (isManualCycle) {
    const phTag = document.createElement('span');
    phTag.className = 'mini-tag';
    phTag.textContent = L('modal.cycle.phase_badge', { val: h.self.cycle_phase ?? 0 });
    dangerCtrlEl.appendChild(phTag);
  }
  const calBtn = document.createElement('button');
  calBtn.type = 'button';
  calBtn.className = isManualCycle ? 'small-btn info-btn' : 'small-btn secondary';
  calBtn.style.cssText = 'padding:2px 7px; font-size:0.78em;';
  calBtn.textContent = isManualCycle ? '🧭' : '🌙';
  calBtn.title = L('char.hero.btn_cal_danger');
  calBtn.onclick = () => openCycleAnchorModal(hKey);
  dangerCtrlEl.appendChild(calBtn);

  // 3) 懷孕狀態直連按鈕（依顯懷進度區分 🌱 初期尚無孕肚 vs 🤰 已顯懷孕肚；點擊跳往 Tab 3-1）
  const pregStage = (typeof getHeroinePregnancyStageInfo === 'function')
    ? getHeroinePregnancyStageInfo(h)
    : (() => {
        const d = Number(hPreg.days) || 0;
        const isP = d > 0 || Boolean(hPreg.by);
        const k = Boolean(hPreg.known);
        return { isPregnant: isP, days: d, birthDays: 14, awareDay: 7, hasBelly: isP && (k || d >= 7) };
      })();
  const isPregnant = pregStage.isPregnant;
  const fatherShort = hPreg.by ? getHeroineShortActorName(hPreg.by) : L('char.hero.father_unset');
  const pregJumpBtn = document.createElement('button');
  pregJumpBtn.type = 'button';
  pregJumpBtn.className = 'small-btn secondary';
  if (!isPregnant) {
    pregJumpBtn.style.cssText = 'border:1px solid #45475a; color:#a6adc8; font-weight:normal;';
  } else if (pregStage.hasBelly) {
    pregJumpBtn.style.cssText = 'border:1px solid #cba6f788; color:#f5c2e7; background:#cba6f718; font-weight:bold;';
  } else {
    pregJumpBtn.style.cssText = 'border:1px dashed #94e2d599; color:#94e2d5; background:#94e2d514; font-weight:bold;';
  }
  const btnKey = pregStage.hasBelly ? 'char.hero.preg_btn_on' : 'char.hero.preg_btn_early';
  const rawPregLbl = isPregnant
    ? (() => {
        const loc = L(btnKey, { days: pregStage.days, father: fatherShort });
        return (loc && loc !== btnKey) ? loc : L('char.hero.preg_btn_on', { days: pregStage.days, father: fatherShort });
      })()
    : L('common.none');
  const pregBaseLbl = String(rawPregLbl).replace(/\s*[▸▾]\s*$/, '');
  pregJumpBtn.textContent = `${pregBaseLbl} ↗`;
  if (isPregnant) {
    const stKey = pregStage.hasBelly ? 'preg.stage.belly_tip' : 'preg.stage.early_tip';
    const stLoc = L(stKey, { aware: pregStage.awareDay, total: pregStage.birthDays });
    const stNote = (stLoc && stLoc !== stKey)
      ? stLoc
      : (pregStage.hasBelly
          ? `已顯懷（孕肚 · 週期 ${pregStage.birthDays} 天）`
          : `初期未顯懷（尚無孕肚 · 第 ${pregStage.awareDay} 天起顯懷並察覺）`);
    pregJumpBtn.title = `${stNote}｜${L('char.hero.tip_preg')}`;
  } else {
    pregJumpBtn.title = L('char.hero.tip_preg');
  }
  pregJumpBtn.onclick = () => {
    if (typeof window !== 'undefined') window._pendingPregnancySection = 'active_preg';
    if (typeof switchSection === 'function') switchSection('intimacy', 'pregnancy_mgr');
  };

  // 4) 即時狀態標籤（方案 A 多選摺疊）
  const selfFlagsFold = createFoldableFlagPills({
    targetObj: h.self,
    flagSpecs: HEROINE_SELF_FLAG_SPECS,
    initPath: ["heroines", hKey, "self"],
    stateKey: `hero_${hKey}_selfFlags`,
    tooltip: L('char.hero.tip_self_flags')
  });

  const loneCtrl = (typeof isHeroineSelfStatLocked === 'function')
    ? _wrapCtrlWithStatLock(
        createTab1LazyNumInput(() => h.self || null, ensureHSelf, "loneliness", 0, ["heroines", hKey, "self", "loneliness"]),
        {
          isLocked: isHeroineSelfStatLocked(hKey, 'loneliness', saveData),
          initLocked: initialSaveData ? isHeroineSelfStatLocked(hKey, 'loneliness', initialSaveData) : false,
          paramPath: `heroines.${hKey}.self.stat_locks.loneliness`,
          onToggle: (next) => setHeroineSelfStatLock(hKey, 'loneliness', next)
        }
      )
    : createTab1LazyNumInput(() => h.self || null, ensureHSelf, "loneliness", 0, ["heroines", hKey, "self", "loneliness"]);

  const lustCtrl = (typeof isHeroineSelfStatLocked === 'function')
    ? _wrapCtrlWithStatLock(
        createInput(h.self, "lust", "number", null, null, false, ["heroines", hKey, "self", "lust"]),
        {
          isLocked: isHeroineSelfStatLocked(hKey, 'lust', saveData),
          initLocked: initialSaveData ? isHeroineSelfStatLocked(hKey, 'lust', initialSaveData) : false,
          paramPath: `heroines.${hKey}.self.stat_locks.lust`,
          onToggle: (next) => setHeroineSelfStatLock(hKey, 'lust', next)
        }
      )
    : createInput(h.self, "lust", "number", null, null, false, ["heroines", hKey, "self", "lust"]);

  const statusRows = [
    [L('char.hero.lbl_finance'), financeFold.btn, L('char.hero.finance_tip')],
    [L("rel.loneliness"), loneCtrl, L('char.hero.tip_loneliness'), false, "self.loneliness"],
    [L("stat.lust"), lustCtrl, null, false, "self.lust"],
    [L("stat.drunk"), createDrunkSelect(h.self, "drunk", ["heroines", hKey, "self", "drunk"]), null, false, "self.drunk"],
    [L('char.hero.lbl_danger_cal'), dangerCtrlEl, null, false, "self.cycle_phase"],
    [L('char.hero.lbl_preg'), pregJumpBtn, L('char.hero.tip_preg')],
    [L('char.hero.lbl_self_flags'), selfFlagsFold.btn, L('char.hero.tip_self_flags')]
  ];

  if (typeof createTasteMatchChipsEl === 'function') {
    const tasteWrap = createTasteMatchChipsEl({
      mode: 'hero_to_man',
      targetKey: hKey,
      foldStrategy: 'top_n',
      topN: 3,
      foldKey: `hero_${hKey}_taste_men`,
      align: 'right'
    });
    statusRows.push([L('char.hero.lbl_taste_match'), tasteWrap, L('char.hero.tip_taste_match')]);
  }

  const statusCard = buildCard(L('char.hero.card_title', { name: hShort }), statusRows);

  const sortManFn = (typeof compareManKeys === 'function')
    ? compareManKeys
    : (a, b) => (parseInt(a.replace('man', '')) || 999) - (parseInt(b.replace('man', '')) || 999);
  const allManSideKeys = Object.keys(h.sides || {}).filter(k => k !== 'pc').sort(sortManFn);
  const activeManSideKeys = allManSideKeys.filter(k => !saveData.men?.[k]?.gone);
  const goneManSideKeys = allManSideKeys.filter(k => Boolean(saveData.men?.[k]?.gone));

  const heroDateCount = (typeof collectAllDatePlans === 'function')
    ? collectAllDatePlans(saveData).filter(dp => dp.withKey === hKey && !dp.met).length
    : 0;
  const heroIntelCount = Array.isArray(h.knowledge) ? h.knowledge.length : 0;
  const hActionBtns = [
    { label: L("btn.map"), className: 'small-btn green-btn', onClick: () => openCharacterMapModal(h.room) },
    { label: L("btn.dates", { n: heroDateCount }), className: heroDateCount > 0 ? 'small-btn info-btn' : 'small-btn secondary', onClick: () => openDatePlansModal('hero', hKey) },
    { label: L("btn.intel", { n: heroIntelCount }), className: heroIntelCount > 0 ? 'small-btn info-btn' : 'small-btn secondary', onClick: () => openKnowledgeModal('hero', hKey) },
    { label: L("btn.advanced"), className: 'small-btn secondary', onClick: () => openHeroineAdvancedModal(hKey) }
  ];
  if (typeof countHeroineStatLocks === 'function' && typeof setAllHeroineStatLocks === 'function') {
    const lockStats = countHeroineStatLocks(hKey, saveData);
    hActionBtns.push({
      label: L('char.lock.btn_all', { cur: lockStats.locked, total: lockStats.total }),
      className: lockStats.locked > 0 ? 'small-btn info-btn' : 'small-btn secondary',
      title: L('char.lock.btn_all_tip'),
      onClick: () => {
        setAllHeroineStatLocks(hKey, true);
        notifyDataChanged();
      }
    });
    if (lockStats.locked > 0) {
      hActionBtns.push({
        label: L('char.lock.btn_unlock_all'),
        className: 'small-btn secondary',
        title: L('char.lock.btn_unlock_all_tip'),
        onClick: () => {
          setAllHeroineStatLocks(hKey, false);
          notifyDataChanged();
        }
      });
    }
  }
  if (goneManSideKeys.length > 0) {
    hActionBtns.push({
      label: L('char.hero.btn_gone_rels', { n: goneManSideKeys.length }),
      className: 'small-btn secondary',
      onClick: () => openModal(L('char.hero.gone_rels_title', { name: hShort, n: goneManSideKeys.length }), (b) => {
        // B7A-BUG-03：動態重查 saveData 內該女角對已離開男角的關係清單，防止閉包鎖死舊資料
        const curH = saveData?.heroines?.[hKey];
        const curGone = curH
          ? Object.keys(curH.sides || {}).filter(k => k !== 'pc' && Boolean(saveData?.men?.[k]?.gone)).sort(sortManFn)
          : [];
        if (!curH || curGone.length === 0) {
          if (typeof closeModal === 'function') closeModal();
          return;
        }
        const g = document.createElement('div');
        const colCls = curGone.length === 1 ? 'modal-grid-1' : (curGone.length === 2 ? 'modal-grid-2' : 'modal-grid-3');
        g.className = `grid ${colCls}`;
        curGone.forEach(aKey => g.appendChild(buildHeroManRelCard(hKey, aKey, 'hero')));
        b.appendChild(g);
      })
    });
  }
  const hActionBar = buildActionBar(hActionBtns);
  statusCard.querySelector('h3').insertAdjacentElement('afterend', hActionBar);

  if (financeDetailBox) financeFold.btn.closest('.field')?.insertAdjacentElement('afterend', financeDetailBox);
  if (selfFlagsFold.detailBox) selfFlagsFold.btn.closest('.field')?.insertAdjacentElement('afterend', selfFlagsFold.detailBox);


  leftCol.appendChild(statusCard);

  const relRowsSpec = [];
  if (h.sides?.pc) {
    const pcName = saveData.pc?.name || L('common.pc_default');
    relRowsSpec.push({
      targetHtml: `<span class="char-link" role="button" tabindex="0" data-jump-char="pc">👤 ${escapeHtml(pcName)}</span>`,
      side: h.sides.pc,
      sideInitPath: ["heroines", hKey, "sides", "pc"],
      flagStateKey: `hero_${hKey}_pc_flags`,
      hKey,
      actorKey: "pc",
      manObj: null,
      mKey: null
    });
  }
  activeManSideKeys.forEach(mKey => {
    const man = saveData.men?.[mKey];
    const manName = man?.name || mKey;
    relRowsSpec.push({
      targetHtml: `<span class="char-link" role="button" tabindex="0" data-jump-char="man:${escapeHtml(mKey)}">🧑 ${escapeHtml(manName)}</span>`,
      side: h.sides?.[mKey] || null,
      sideInitPath: ["heroines", hKey, "sides", mKey],
      flagStateKey: `hero_${hKey}_${mKey}_flags`,
      hKey,
      actorKey: mKey,
      manObj: man || null,
      mKey
    });
  });

  const rightPane = buildTab1RightPane({
    charName: hShort,
    relCount: relRowsSpec.length,
    buildTable: () => buildTab1RelListTable({
      includeM2F: activeManSideKeys.length > 0,
      isPcView: activeManSideKeys.length === 0,
      rowsSpec: relRowsSpec
    }),
    buildDesign: (designHost, actionsSlot) => {
      if (typeof renderSingleHeroineDesignModal === 'function') {
        renderSingleHeroineDesignModal(designHost, hKey, { embeddedInCharTab: true, toolbarSlot: actionsSlot });
      }
    }
  });

  layout.appendChild(leftCol);
  layout.appendChild(rightPane);
  area.appendChild(layout);
}

// ==========================================
// 5. 同居男角個體動態精修
// ==========================================
function renderManEditor(area, manKey, opts = {}) {
  const man = saveData?.men?.[manKey];
  if (!man) return;
  const inModal = Boolean(opts && opts.inModal);

  const manName = man.name || manKey;
  const layout = document.createElement('div');
  layout.className = 'split-layout';

  const leftCol = document.createElement('div');
  leftCol.className = 'split-left';

  const manDateCount = Array.isArray(man.date_plans) ? man.date_plans.length : 0;
  const manIntelCount = Array.isArray(man.knowledge) ? man.knowledge.length : 0;

  // 2) 財務狀況折疊按鈕（合併所持金與借款，有欠款時局部高亮並套用警示外框）
  const curMoney = Number(man.money) || 0;
  const curOwed = Number(man.owed) || 0;
  const hasManDebt = curOwed > 0;
  const manFinParts = [`<span>${L('stat.money')} ${curMoney}</span>`];
  if (curOwed > 0) {
    manFinParts.push(`<span style="color:#f38ba8; font-weight:bold;">${L('ov.status.owed_tag', { val: curOwed })}</span>`);
  }
  const manFinanceFold = createFoldableSummaryBtn({
    stateKey: `man_${manKey}_finance`,
    labelHtml: manFinParts.join(' <span style="color:#585b70;">/</span> '),
    tooltip: L('char.man.finance_tip'),
    style: hasManDebt
      ? 'border:1px solid #f38ba8aa; color:#cdd6f4; background:#f38ba818;'
      : 'border:1px solid #45475a; color:#cdd6f4;'
  });

  // 3) 狀態標籤（方案 A 多選摺疊）
  const manFlagsFold = createFoldableFlagPills({
    targetObj: man,
    flagSpecs: MAN_FLAG_SPECS,
    initPath: ["men", manKey],
    stateKey: `man_${manKey}_flags`,
    tooltip: L('char.man.flags_tip')
  });

  // 4) 單顆「💊 強精劑」當日開關（尺寸與快慢統一置於右側「個性與素質」）
  const manStamCtrl = buildStaminaToggleControl({
    actorObj: man,
    initActorObj: (typeof initialSaveData !== 'undefined' && initialSaveData?.men?.[manKey]) ? initialSaveData.men[manKey] : null
  });

  const statusCard = buildCard(L('char.man.card_title', { name: manName }), [
    [L("stat.name"), createInput(man, "name", "text", null, (v) => { man.short = v; renderSubNav(); }, false, ["men", manKey, "name"]), null, false, "name & short"],
    [L('char.man.lbl_target'), createInput(man, "target", "text", "target_heroine", null, false, ["men", manKey, "target"]), null, false, "target"],
    [L("stat.self_trust"), man.reputation ? createInput(man.reputation, "trust", "number", null, null, false, ["men", manKey, "reputation", "trust"]) : document.createTextNode("-"), null, false, "reputation.trust"],
    [L("ov.samesex.th_mood"), (() => {
      const ctrl = createTab1LazyNumInput(() => man, () => man, "mood", 50, ["men", manKey, "mood"]);
      if (Number(man.mood ?? 50) < getMoodDropThreshold()) {
        const rawInp = ctrl.querySelector('input');
        if (rawInp) rawInp.title = getMoodDropTooltip();
      }
      return ctrl;
    })(), getMoodDropTooltip(), false, "mood"],
    [L("stat.lust"), (typeof isManStatLocked === 'function')
      ? _wrapCtrlWithStatLock(
          createInput(man, "lust", "number", null, null, false, ["men", manKey, "lust"]),
          {
            isLocked: isManStatLocked(manKey, 'lust', saveData),
            initLocked: initialSaveData ? isManStatLocked(manKey, 'lust', initialSaveData) : false,
            paramPath: `men.${manKey}.stat_locks.lust`,
            onToggle: (next) => setManStatLock(manKey, 'lust', next)
          }
        )
      : createInput(man, "lust", "number", null, null, false, ["men", manKey, "lust"]), null, false, "lust"],
    [L("stat.drunk"), createDrunkSelect(man, "drunk", ["men", manKey, "drunk"]), L('char.man.tip_drunk'), false, "drunk"],
    [L('char.hero.lbl_finance'), manFinanceFold.btn, L('char.man.finance_tip')],
    [L('char.man.lbl_flags'), manFlagsFold.btn, L('char.man.flags_tip'), false],
    [_charL('char.stamina_phys.lbl_stamina', '💊 強精劑'), manStamCtrl, _charL('char.stamina_phys.stamina_tip', '當日啟用強精劑時：陰莖尺寸臨時 +1 級（封頂特大）、射精量 +5（不改寫存檔原尺寸）'), false, "stamina_day"]
  ]);

  // B7A-BUG-04：已離開男角彈窗內（inModal）隱藏無意義之「🗺️ 地圖」按鈕
  const mActionItems = [];
  if (!inModal && !man.gone) {
    mActionItems.push({ label: L("btn.map"), className: 'small-btn green-btn', onClick: () => openCharacterMapModal(man.room) });
  }
  mActionItems.push(
    { label: L("btn.dates", { n: manDateCount }), className: manDateCount > 0 ? 'small-btn info-btn' : 'small-btn secondary', onClick: () => openDatePlansModal('man', manKey) },
    { label: L("btn.intel", { n: manIntelCount }), className: manIntelCount > 0 ? 'small-btn info-btn' : 'small-btn secondary', onClick: () => openKnowledgeModal('man', manKey) },
    { label: L("btn.advanced"), className: 'small-btn secondary', onClick: () => openManAdvancedModal(manKey) }
  );
  const mActionBar = buildActionBar(mActionItems);
  statusCard.querySelector('h3').insertAdjacentElement('afterend', mActionBar);

  const appendMiniRow = (box, lTxt, ctrlEl, pKey, tip = null) => {
    const r = document.createElement('div');
    r.className = 'field';
    const l = document.createElement('label');
    l.textContent = lTxt;
    const tips = [tip, pKey ? L("common.param_prefix", { param: pKey }) : null].filter(Boolean);
    if (tips.length > 0) l.title = tips.join("｜");
    r.appendChild(l);
    r.appendChild(ctrlEl);
    box.appendChild(r);
  };

  if (manFinanceFold.isOpen) {
    const finBox = document.createElement('div');
    finBox.className = 'inline-collapse-body';
    appendMiniRow(finBox, L("stat.money"), createInput(man, "money", "number", null, null, false, ["men", manKey, "money"]), "money");
    appendMiniRow(finBox, L("stat.owed"), createTab1LazyNumInput(() => man, () => man, "owed", 0, ["men", manKey, "owed"]), "owed", L('char.man.tip_owed'));
    manFinanceFold.btn.closest('.field')?.insertAdjacentElement('afterend', finBox);
  }

  if (manFlagsFold.detailBox) {
    manFlagsFold.btn.closest('.field')?.insertAdjacentElement('afterend', manFlagsFold.detailBox);
  }
  leftCol.appendChild(statusCard);

  const heroKeys = getAllHeroineKeys().filter(k => Boolean(saveData.heroines?.[k]));

  const rightPane = buildTab1RightPane({
    charName: manName,
    relCount: heroKeys.length,
    buildTable: () => buildTab1RelListTable({
      includeM2F: true,
      isPcView: false,
      rowsSpec: heroKeys.map(hKey => {
        const hCls = typeof getHeroColorClass === 'function' ? getHeroColorClass(hKey) : '';
        const targetHtml = inModal
          ? `🎀 <span class="char-link ${hCls}" role="button" tabindex="0" data-jump-char="hero:${escapeHtml(hKey)}" data-close-modals="1">${escapeHtml(getHeroineName(hKey, true))}</span>`
          : `🎀 ${typeof getHeroNameLinkHtml === 'function' ? getHeroNameLinkHtml(hKey, false) : `<span class="char-link ${hCls}" role="button" tabindex="0" data-jump-char="hero:${escapeHtml(hKey)}">${escapeHtml(getHeroineName(hKey, true))}</span>`}`;
        return {
          targetHtml,
          side: saveData.heroines[hKey]?.sides?.[manKey] || null,
          sideInitPath: ["heroines", hKey, "sides", manKey],
          flagStateKey: `man_${hKey}_${manKey}_flags`,
          hKey,
          actorKey: manKey,
          manObj: man,
          mKey: manKey
        };
      })
    }),
    buildDesign: (designHost, actionsSlot) => {
      if (typeof renderSingleManDesignModal === 'function') {
        renderSingleManDesignModal(designHost, manKey, { embeddedInCharTab: true, toolbarSlot: actionsSlot });
      }
    }
  });

  layout.appendChild(leftCol);
  layout.appendChild(rightPane);
  area.appendChild(layout);
}

let selectedGoneManKey = null;

function openGoneMenModal() {
  const initGoneKeys = getGoneManKeys();
  if (initGoneKeys.length === 0) return;
  if (!selectedGoneManKey || !initGoneKeys.includes(selectedGoneManKey)) {
    selectedGoneManKey = initGoneKeys[0];
  }

  openModal(L('char.gone_modal.title', { n: initGoneKeys.length }), (body) => {
    // B7A-BUG-03：每次重繪即時重查已離開男角清單，若全數移除或換檔則自動關閉彈窗
    const goneKeys = getGoneManKeys();
    if (goneKeys.length === 0) {
      if (typeof closeModal === 'function') closeModal();
      return;
    }
    if (!selectedGoneManKey || !goneKeys.includes(selectedGoneManKey)) {
      selectedGoneManKey = goneKeys[0];
    }

    const hint = document.createElement('div');
    hint.className = 'hint';
    hint.textContent = L('char.gone_modal.hint');
    body.appendChild(hint);

    const navRow = document.createElement('div');
    navRow.style.cssText = 'display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap; margin-bottom:6px;';

    const nav = document.createElement('div');
    nav.className = 'sub-nav';
    nav.style.marginBottom = '0';
    goneKeys.forEach(mKey => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `sub-btn man-sub ${selectedGoneManKey === mKey ? 'active' : ''}`;
      btn.textContent = `🧑 ${saveData.men[mKey]?.name || mKey} (${mKey})`;
      btn.onclick = () => {
        selectedGoneManKey = mKey;
        if (activeModalRenderer) activeModalRenderer();
      };
      nav.appendChild(btn);
    });

    const retBtn = document.createElement('button');
    retBtn.type = 'button';
    retBtn.className = 'small-btn info-btn';
    retBtn.textContent = L('char.gone_modal.btn_return');
    retBtn.title = L('char.gone_modal.btn_return_tip');
    retBtn.onclick = () => {
      const targetKey = selectedGoneManKey;
      if (typeof closeAllModals === 'function') closeAllModals(true);
      if (typeof openScenarioWithPreset === 'function') {
        openScenarioWithPreset('depart_man', { mode: 'return', mKey: targetKey });
      }
    };

    navRow.append(nav, retBtn);
    body.appendChild(navRow);

    const content = document.createElement('div');
    // B7A-BUG-04：傳入 inModal: true，點擊女角名時關閉多層彈窗並隱藏無意義地圖鈕
    renderManEditor(content, selectedGoneManKey, { inModal: true });
    body.appendChild(content);
  });
}
