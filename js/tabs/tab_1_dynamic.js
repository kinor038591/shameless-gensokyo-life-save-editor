// === 第二主分頁：角色動態編輯（v4.9.2：懶寫入防汙染 ＋ 列表／卡片雙模式 ＋ 左側狀態欄收合） ===

const TAB1_PREFS_KEY = 'sgl_editor_tab1_prefs_v1';
const tab1Prefs = (() => {
  const def = { viewMode: 'list', leftCollapsed: false };
  try {
    const saved = JSON.parse(localStorage.getItem(TAB1_PREFS_KEY) || 'null');
    if (saved && typeof saved === 'object') {
      return {
        viewMode: saved.viewMode === 'card' ? 'card' : 'list',
        leftCollapsed: Boolean(saved.leftCollapsed)
      };
    }
  } catch (_) {}
  return def;
})();

function saveTab1Prefs() {
  try { localStorage.setItem(TAB1_PREFS_KEY, JSON.stringify(tab1Prefs)); } catch (_) {}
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
        switchSection('audit', 'intel_lib');
      }
    };
    rightGrp.appendChild(hubBtn);

    const clearBtn = document.createElement('button');
    clearBtn.type = 'button';
    clearBtn.className = 'danger-btn';
    clearBtn.style.padding = '5px 10px';
    clearBtn.textContent = L('modal.intel.btn_clear');
    clearBtn.disabled = list.length === 0;
    clearBtn.onclick = () => {
      if (!confirm(L('modal.intel.confirm_clear', { name: holderName, n: list.length }))) return;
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
      const kindLabel = SPECIAL_EVENT_LABELS[item.kind] || item.kind || L('tab1.hero.intel_unknown');
      const srcLabel = SOURCE_LABELS[item.source] || item.source || L('common.unknown');
      const roomLabel = formatRoom(item.room || item.place);

      tr.innerHTML = `
        <td><span class="badge-day">Day ${escapeHtml(item.day ?? '?')}</span></td>
        <td><strong>${escapeHtml(getShortActorLabel(item.actor))}</strong></td>
        <td><strong>${escapeHtml(getShortActorLabel(item.about))}</strong></td>
        <td><code>${escapeHtml(kindLabel)}</code></td>
        <td>${escapeHtml(srcLabel)}</td>
        <td>${escapeHtml(roomLabel)}</td>
      `;
      const tdAct = document.createElement('td');
      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'danger-btn';
      delBtn.textContent = L('tab1.hero.btn_del_intel');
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
  return L('tab1.mood_drop_tip_v14');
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

// 共用元件：Tab 1 右側控制列（收合／展開左側狀態欄 ＋ 列表／卡片雙模式切換）
function buildTab1RightPane({ charName, relCount, buildCards, buildTable }) {
  const wrap = document.createElement('div');
  wrap.className = 'split-right-wrap';

  const bar = document.createElement('div');
  bar.className = 'tab1-rel-toolbar';

  const leftGrp = document.createElement('div');
  leftGrp.className = 'tab1-rel-toolbar-left';

  const toggleLeftBtn = document.createElement('button');
  toggleLeftBtn.type = 'button';
  toggleLeftBtn.className = `small-btn tab1-collapse-btn ${tab1Prefs.leftCollapsed ? 'info-btn' : 'secondary'}`;
  toggleLeftBtn.textContent = tab1Prefs.leftCollapsed
    ? L('tab1.rel_bar.expand_left', { name: charName })
    : L('tab1.rel_bar.collapse_left');
  toggleLeftBtn.onclick = () => {
    tab1Prefs.leftCollapsed = !tab1Prefs.leftCollapsed;
    saveTab1Prefs();
    refreshTab1View();
  };
  leftGrp.appendChild(toggleLeftBtn);

  const titleEl = document.createElement('span');
  titleEl.className = 'tab1-rel-toolbar-title';
  titleEl.textContent = L('tab1.rel_bar.title', { n: relCount });
  leftGrp.appendChild(titleEl);

  const seg = document.createElement('div');
  seg.className = 'ov-seg-group';
  [
    { id: 'list', label: L('tab1.rel_bar.view_list') },
    { id: 'card', label: L('tab1.rel_bar.view_card') }
  ].forEach(m => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `ov-seg-btn ${tab1Prefs.viewMode === m.id ? 'active' : ''}`;
    b.textContent = m.label;
    b.onclick = () => {
      if (tab1Prefs.viewMode === m.id) return;
      tab1Prefs.viewMode = m.id;
      saveTab1Prefs();
      refreshTab1View();
    };
    seg.appendChild(b);
  });

  bar.append(leftGrp, seg);
  wrap.appendChild(bar);

  if (tab1Prefs.viewMode === 'list') {
    wrap.appendChild(buildTable());
  } else {
    const rightGrid = document.createElement('div');
    rightGrid.className = 'split-right';
    buildCards(rightGrid);
    wrap.appendChild(rightGrid);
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
    ? L('tab1.rel_tbl.th_f2pc_aff')
    : L('tab1.rel_tbl.th_f2m_aff');
  const moodF2MHead = isPcView
    ? L('tab1.rel_tbl.th_f2pc_mood')
    : L('tab1.rel_tbl.th_f2m_mood');
  const affM2FHead = L('tab1.rel_tbl.th_m2f_aff');

  let theadHtml = `<thead><tr>
    <th>${L('tab1.rel_tbl.th_target')}</th>
    <th title="${L('tab1.hero.tip_hate')}">${L('rel.relation')}</th>
    <th class="lbl-f2m">${affF2MHead}</th>
    <th class="lbl-f2m" title="${getMoodDropTooltip()}">${moodF2MHead}</th>`;
  if (includeM2F) {
    theadHtml += `<th class="lbl-m2f">${affM2FHead}</th>`;
  }
  theadHtml += `
    <th>${L('rel.dev')}</th>
    <th title="${L('rel.flags_tip')}">${L('rel.flags')}</th>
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
      tdRel.appendChild(makeCompactRelCtrl(
        createInput(spec.side, "relation", "text", "relation", null, false, [...spec.sideInitPath, "relation"]),
        true
      ));
    } else {
      tdRel.innerHTML = '<span class="ov-val-muted">—</span>';
    }
    tr.appendChild(tdRel);

    // 3. 女 -> 對方好感
    const tdAff = document.createElement('td');
    if (spec.side) {
      tdAff.appendChild(makeCompactRelCtrl(
        createInput(spec.side, "affection", "number", null, null, false, [...spec.sideInitPath, "affection"])
      ));
    } else {
      tdAff.innerHTML = '<span class="ov-val-muted">—</span>';
    }
    tr.appendChild(tdAff);

    // 4. 女 -> 對方心情
    const tdMood = document.createElement('td');
    if (spec.side) {
      tdMood.appendChild(makeCompactRelCtrl(
        createMoodInputWithWarn(spec.side, "mood", [...spec.sideInitPath, "mood"])
      ));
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
      tdDev.appendChild(makeCompactRelCtrl(
        createInput(spec.side, "dev", "number", null, null, false, [...spec.sideInitPath, "dev"])
      ));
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
    ? L('tab1.man.rel_card_title', { name: hShort })
    : L('tab1.hero.rel_card_title', { actor: `🧑 ${manName}` });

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

    rows.push([L("rel.relation"), createInput(side, "relation", "text", "relation", null, false, ["heroines", hKey, "sides", mKey, "relation"]), L('tab1.hero.tip_hate'), false, "relation"]);
    rows.push([L("rel.flags"), flagsFold.btn, L("rel.flags_tip"), false]);
    rows.push([L("rel.f2m_aff", { name: hShort }), createInput(side, "affection", "number", null, null, false, ["heroines", hKey, "sides", mKey, "affection"]), null, false, "affection", "lbl-f2m"]);
    rows.push([L("rel.f2m_mood", { name: hShort }), createMoodInputWithWarn(side, "mood", ["heroines", hKey, "sides", mKey, "mood"]), getMoodDropTooltip(), false, "mood", "lbl-f2m"]);
  }

  if (man) {
    rows.push([L("rel.m2f_aff", { name: hShort }), createLazyManAffInput(man, mKey, hKey), null, false, `men.${mKey}.affection.${hKey}`, "lbl-m2f"]);
  }

  if (side) {
    rows.push([L("rel.dev"), createInput(side, "dev", "number", null, null, false, ["heroines", hKey, "sides", mKey, "dev"]), null, false, "dev"]);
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
function renderPcEditor(area) {
  const pc = saveData.pc;
  if (!pc) return;

  const pcName = pc.name || L('common.pc_default');
  const layout = document.createElement('div');
  layout.className = `split-layout${tab1Prefs.leftCollapsed ? ' is-left-collapsed' : ''}`;

  const leftCol = document.createElement('div');
  leftCol.className = 'split-left';

  const pcDateCount = Array.isArray(pc.date_plans) ? pc.date_plans.length : 0;
  const pcIntelCount = Array.isArray(pc.knowledge) ? pc.knowledge.length : 0;

  const pcCard = buildCard(L('tab1.pc.card_title', { name: pcName }), [
    [L("stat.ap"), createInput(saveData, "ap", "number", null, null, false, ["ap"]), L('tab1.pc.ap_tip'), false, "ap"],
    [L("stat.name"), createInput(pc, "name", "text", null, () => renderSubNav(), false, ["pc", "name"]), null, false, "pc.name"],
    [L("stat.money"), createInput(pc, "money", "number", null, null, false, ["pc", "money"]), null, false, "pc.money"],
    [L("stat.condoms"), createTab1LazyNumInput(() => pc, () => pc, "condoms", 2, ["pc", "condoms"]), L('tab1.pc.condoms_tip'), false, "pc.condoms"],
    [L("stat.charm"), createInput(pc, "charm", "number", null, null, false, ["pc", "charm"]), L('tab1.pc.charm_tip'), false, "pc.charm"],
    [L("stat.skill"), createInput(pc, "skill", "number", null, null, false, ["pc", "skill"]), L('tab1.pc.skill_tip'), false, "pc.skill"],
    [L("stat.stealth"), createInput(pc, "stealth", "number", null, null, false, ["pc", "stealth"]), L('tab1.pc.stealth_tip'), false, "pc.stealth"],
    [L("stat.stamina"), createInput(pc, "stamina", "number", null, null, false, ["pc", "stamina"]), null, false, "pc.stamina"],
    [L("stat.stamina_max"), createInput(pc, "stamina_max", "number", null, null, false, ["pc", "stamina_max"]), L('tab1.pc.stamina_max_tip'), false, "pc.stamina_max"],
    [L("stat.trust"), pc.reputation ? createInput(pc.reputation, "trust", "number", null, null, false, ["pc", "reputation", "trust"]) : document.createTextNode("-"), L('tab1.pc.trust_tip'), false, "pc.reputation.trust"],
    [L("man.field.size"), createInput(pc, "size", "text", "size", null, false, ["pc", "size"]), null, false, "pc.size"],
    [L("man.field.cum_speed"), createInput(pc, "cum_speed", "text", "cum_speed", null, false, ["pc", "cum_speed"]), null, false, "pc.cum_speed"]
  ]);

  const titlePts = (typeof getPcTitlePointsInfo === 'function')
    ? getPcTitlePointsInfo(saveData)
    : { spent: 0, total: 1, rem: 1, openCount: 0 };

  const actionBar = buildActionBar([
    { label: L("btn.assets"), className: 'small-btn purple-btn', onClick: () => openPcAssetsModal() },
    {
      label: L("btn.titles", { spent: titlePts.spent, total: titlePts.total }),
      className: titlePts.rem > 0 ? 'small-btn info-btn' : 'small-btn secondary',
      style: titlePts.rem < 0 ? 'border:1px solid #fab387; color:#fab387;' : '',
      title: L("btn.titles_tip", titlePts),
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
        targetHtml: `🎀 ${typeof getHeroNameLinkHtml === 'function' ? getHeroNameLinkHtml(hKey, false) : `<span class="char-link" onclick="jumpToCharacter('hero:${escapeHtml(hKey)}')">${escapeHtml(getHeroineName(hKey, true))}</span>`}`,
        side: saveData.heroines[hKey].sides.pc,
        sideInitPath: ["heroines", hKey, "sides", "pc"],
        flagStateKey: `pc_${hKey}_flags`,
        hKey,
        actorKey: "pc"
      }))
    }),
    buildCards: (rightCol) => {
      heroKeys.forEach(hKey => {
        const side = saveData.heroines[hKey].sides.pc;
        const hShort = getHeroineName(hKey, true);
        const flagsFold = createFoldableFlagPills({
          targetObj: side,
          flagSpecs: SIDE_FLAG_SPECS,
          initPath: ["heroines", hKey, "sides", "pc"],
          stateKey: `pc_${hKey}_flags`,
          tooltip: L("rel.flags_tip"),
          onToggle: (prop, val) => { if (prop === "is_public") syncPublicLoverKnowledge(hKey, "pc", val); }
        });
        const relCard = buildCard(L('tab1.pc.rel_card_title', { name: hShort }), [
          [L("rel.relation"), createInput(side, "relation", "text", "relation", null, false, ["heroines", hKey, "sides", "pc", "relation"]), L('tab1.hero.tip_hate'), false, "relation"],
          [L("rel.flags"), flagsFold.btn, L("rel.flags_tip"), false],
          [L("rel.f2pc_aff", { name: hShort }), createInput(side, "affection", "number", null, null, false, ["heroines", hKey, "sides", "pc", "affection"]), null, false, "affection", "lbl-f2m"],
          [L("rel.f2pc_mood", { name: hShort }), createMoodInputWithWarn(side, "mood", ["heroines", hKey, "sides", "pc", "mood"]), getMoodDropTooltip(), false, "mood", "lbl-f2m"],
          [L("rel.dev"), createInput(side, "dev", "number", null, null, false, ["heroines", hKey, "sides", "pc", "dev"]), null, false, "dev"]
        ]);
        if (flagsFold.detailBox) {
          flagsFold.btn.closest('.field')?.insertAdjacentElement('afterend', flagsFold.detailBox);
        }
        rightCol.appendChild(relCard);
      });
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
  const ensureHPreg = () => {
    const s = ensureHSelf();
    if (!s.pregnancy || typeof s.pregnancy !== 'object') s.pregnancy = {};
    return s.pregnancy;
  };
  // flags.unpaid_today 採懶寫入（Save v52 新存檔預設不建立此鍵，僅於使用者實際異動非 0 時寫入）

  const hShort = getHeroineName(hKey, true);
  const layout = document.createElement('div');
  layout.className = `split-layout${tab1Prefs.leftCollapsed ? ' is-left-collapsed' : ''}`;

  const leftCol = document.createElement('div');
  leftCol.className = 'split-left';

  const formatReadOnlyActor = (actorVal) => {
    if (!actorVal) return L('tab1.hero.ro_empty');
    if (actorVal === "unknown") return L('tab1.hero.ro_unknown');
    if (actorVal === "pc") return `👤 ${saveData.pc?.name || L('common.pc_default')} (pc)`;
    if (saveData.men?.[actorVal]) return `🧑 ${saveData.men[actorVal].name || actorVal} (${actorVal})`;
    return actorVal;
  };

  const makeReadOnlyFieldEl = (textVal) => {
    const wrap = document.createElement('div');
    wrap.className = 'ctrl-wrap';
    const inp = document.createElement('input');
    inp.type = 'text';
    inp.readOnly = true;
    inp.value = textVal;
    inp.title = L('tab1.hero.ro_tip');
    wrap.appendChild(inp);
    return wrap;
  };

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

  // 拆分為「開發敏感素質 (3 項)」與「後天素質 (8 項 + 存檔偵測未知項)」
  const hTalents = Array.isArray(h.talents) ? h.talents : [];
  const innateIds = new Set(INNATE_HEROINE_TALENTS.map(t => t.id));
  const sensIds = new Set(['sensitive_mouth', 'sensitive_breast', 'sensitive_pussy']);
  const sensSpecs = ACQUIRED_HEROINE_TALENTS.filter(t => sensIds.has(t.id));
  const acqEventSpecs = ACQUIRED_HEROINE_TALENTS.filter(t => !sensIds.has(t.id));
  hTalents.forEach(t => {
    if (t?.id && !innateIds.has(t.id) && !sensIds.has(t.id) && !acqEventSpecs.some(x => x.id === t.id)) {
      acqEventSpecs.push({ id: t.id, label: L('tab1.hero.detected_talent', { id: t.id }) });
    }
  });

  const dailyInc = HEROINE_DAILY_INCOME[hKey];
  const moneyLabel = dailyInc ? L('tab1.hero.money_daily', { inc: dailyInc }) : L("stat.money");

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
    tooltip: L('tab1.hero.finance_tip'),
    style: hasDebt
      ? 'border:1px solid #f38ba8aa; color:#cdd6f4; background:#f38ba818;'
      : 'border:1px solid #45475a; color:#cdd6f4;'
  });

  let financeDetailBox = null;
  if (financeFold.isOpen) {
    financeDetailBox = document.createElement('div');
    financeDetailBox.className = 'inline-collapse-body';
    appendSubRowToBox(financeDetailBox, moneyLabel, createInput(h, "money", "number", null, null, false, ["heroines", hKey, "money"]), null, false, "money");
    appendSubRowToBox(financeDetailBox, L('tab1.hero.owed_lbl'), createInput(h, "owed", "number", null, null, false, ["heroines", hKey, "owed"]), L('tab1.hero.owed_tip'), false, "owed");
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
    appendSubRowToBox(financeDetailBox, L('tab1.hero.unpaid_lbl'), unpaidCtrl, L('tab1.hero.unpaid_tip'), false, "flags.unpaid_today");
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
  calBtn.title = L('tab1.hero.btn_cal_danger');
  calBtn.onclick = () => openCycleAnchorModal(hKey);
  dangerCtrlEl.appendChild(calBtn);

  // 3) 懷孕狀態折疊按鈕
  const isPregnant = (Number(hPreg.days) || 0) > 0 || Boolean(hPreg.by);
  const fatherShort = hPreg.by ? getHeroineShortActorName(hPreg.by) : L('tab1.hero.father_unset');
  const pregFold = createFoldableSummaryBtn({
    stateKey: `hero_${hKey}_preg`,
    label: isPregnant
      ? L('tab1.hero.preg_btn_on', { days: hPreg.days || 0, father: fatherShort })
      : L('tab1.hero.btn_none_fold'),
    tooltip: L('tab1.hero.tip_preg'),
    style: isPregnant
      ? 'border:1px solid #cba6f788; color:#f5c2e7; background:#cba6f718; font-weight:bold;'
      : 'border:1px solid #45475a; color:#a6adc8; font-weight:normal;'
  });

  let pregDetailBox = null;
  if (pregFold.isOpen) {
    pregDetailBox = document.createElement('div');
    pregDetailBox.className = 'inline-collapse-body';
    if (isPregnant) pregDetailBox.style.borderColor = '#cba6f766';

    appendSubRowToBox(pregDetailBox, L('tab1.hero.preg_days'), createTab1LazyNumInput(() => h.self?.pregnancy || null, ensureHPreg, "days", 0, ["heroines", hKey, "self", "pregnancy", "days"]), L('tab1.hero.preg_stage_tip'), false, "pregnancy.days");

    const daysStageHint = document.createElement('div');
    daysStageHint.style.cssText = 'font-size:0.75em; color:#a6adc8; margin:-4px 0 8px 0;';
    daysStageHint.textContent = L('tab1.hero.preg_stage_hint');
    pregDetailBox.appendChild(daysStageHint);

    const pregTarget = h.self?.pregnancy || ensureHPreg();
    appendSubRowToBox(pregDetailBox, L('tab1.hero.preg_flags'), createMultiTogglePills(pregTarget, HEROINE_PREG_FLAG_SPECS, ["heroines", hKey, "self", "pregnancy"]), null, true);
    appendSubRowToBox(pregDetailBox, L('tab1.hero.preg_by'), makeReadOnlyFieldEl(formatReadOnlyActor(hPreg.by)), null, false, "pregnancy.by");
    appendSubRowToBox(pregDetailBox, L('tab1.hero.preg_believes'), makeReadOnlyFieldEl(formatReadOnlyActor(hPreg.believes)), null, false, "pregnancy.believes");
    appendSubRowToBox(pregDetailBox, L('tab1.hero.preg_raised_by'), makeReadOnlyFieldEl(formatReadOnlyActor(hPreg.raised_by)), null, false, "pregnancy.raised_by");
  }

  // 4) 即時狀態標籤（方案 A 多選摺疊）
  const selfFlagsFold = createFoldableFlagPills({
    targetObj: h.self,
    flagSpecs: HEROINE_SELF_FLAG_SPECS,
    initPath: ["heroines", hKey, "self"],
    stateKey: `hero_${hKey}_selfFlags`,
    tooltip: L('tab1.hero.tip_self_flags')
  });

  // 5) 後天素質（方案 A 多選摺疊，不含 3 項部位敏感）
  const acqTalentsFold = createFoldableTalentPills({
    targetObj: h,
    prop: "talents",
    itemSpecs: acqEventSpecs,
    initPath: ["heroines", hKey, "talents"],
    stateKey: `hero_${hKey}_acqTalents`,
    tooltip: L('tab1.hero.tip_acq_talents')
  });

  // 6) 部位開發程度 Lv（部位名旁顯示 ★ 敏感標記，展開內含 3 項敏感素質開關）
  let partsFold = null;
  let partsDetailBox = null;
  if (h.self.parts) {
    const mLv = Number(h.self.parts.mouth) || 0;
    const bLv = Number(h.self.parts.breast) || 0;
    const pLv = Number(h.self.parts.pussy) || 0;
    const hasSensM = hTalents.some(t => t?.id === 'sensitive_mouth');
    const hasSensB = hTalents.some(t => t?.id === 'sensitive_breast');
    const hasSensP = hTalents.some(t => t?.id === 'sensitive_pussy');

    const hasAnySens = hasSensM || hasSensB || hasSensP;
    const fmtPartSeg = (lbl, lv, isSens) => isSens
      ? `<span style="color:#f9e2af; font-weight:bold;">${lbl}★ ${lv}</span>`
      : `<span>${lbl} ${lv}</span>`;

    const partsHtml = [
      fmtPartSeg(L('ov.chart.part_m'), mLv, hasSensM),
      fmtPartSeg(L('ov.chart.part_b'), bLv, hasSensB),
      fmtPartSeg(L('ov.chart.part_p'), pLv, hasSensP)
    ].join(' <span style="color:#585b70;">/</span> ');

    partsFold = createFoldableSummaryBtn({
      stateKey: `hero_${hKey}_parts`,
      labelHtml: partsHtml,
      tooltip: L('tab1.hero.parts_tip'),
      style: hasAnySens
        ? 'border:1px solid #f9e2afaa; color:#cdd6f4; background:#f9e2af14;'
        : 'border:1px solid #45475a; color:#cdd6f4;'
    });

    if (partsFold.isOpen) {
      partsDetailBox = document.createElement('div');
      partsDetailBox.className = 'inline-collapse-body';
      appendSubRowToBox(partsDetailBox, L('tab1.hero.parts_mouth'), createInput(h.self.parts, "mouth", "number", null, null, false, ["heroines", hKey, "self", "parts", "mouth"]), null, false, "parts.mouth");
      appendSubRowToBox(partsDetailBox, L('tab1.hero.parts_breast'), createInput(h.self.parts, "breast", "number", null, null, false, ["heroines", hKey, "self", "parts", "breast"]), null, false, "parts.breast");
      appendSubRowToBox(partsDetailBox, L('tab1.hero.parts_pussy'), createInput(h.self.parts, "pussy", "number", null, null, false, ["heroines", hKey, "self", "parts", "pussy"]), null, false, "parts.pussy");
      appendSubRowToBox(partsDetailBox, L('tab1.hero.parts_sens_lbl'), createScopedTalentPills(h, "talents", sensSpecs, ["heroines", hKey, "talents"]), null, true, "talents");
    }
  }

  const statusRows = [
    [L('tab1.hero.lbl_finance'), financeFold.btn, L('tab1.hero.finance_tip')],
    [L("rel.loneliness"), createTab1LazyNumInput(() => h.self || null, ensureHSelf, "loneliness", 0, ["heroines", hKey, "self", "loneliness"]), L('tab1.hero.tip_loneliness'), false, "self.loneliness"],
    [L("stat.lust"), createInput(h.self, "lust", "number", null, null, false, ["heroines", hKey, "self", "lust"]), null, false, "self.lust"],
    [L("stat.drunk"), createDrunkSelect(h.self, "drunk", ["heroines", hKey, "self", "drunk"]), null, false, "self.drunk"],
    [L('tab1.hero.lbl_fertility'), createInput(h.self, "fertility", "text", "fertility", null, false, ["heroines", hKey, "self", "fertility"]), null, false, "self.fertility"],
    [L('tab1.hero.lbl_danger_cal'), dangerCtrlEl, null, false, "self.cycle_phase"],
    [L('tab1.hero.lbl_preg'), pregFold.btn, L('tab1.hero.tip_preg')],
    [L('tab1.hero.lbl_self_flags'), selfFlagsFold.btn, L('tab1.hero.tip_self_flags')],
    [L('tab1.hero.lbl_acq_talents'), acqTalentsFold.btn, L('tab1.hero.tip_acq_talents'), false, "talents"]
  ];
  if (partsFold) {
    statusRows.push([L('tab1.hero.parts_lbl'), partsFold.btn, L('tab1.hero.parts_tip'), false, "self.parts"]);
  }

  if (typeof getHeroineTasteMatchedMen === 'function') {
    const matchedMen = getHeroineTasteMatchedMen(hKey);
    const tasteWrap = document.createElement('div');
    tasteWrap.style.cssText = 'display:inline-flex; flex-wrap:wrap; gap:4px; justify-content:flex-end; align-items:center; max-width:100%;';
    if (matchedMen.length === 0) {
      const noneSpan = document.createElement('span');
      noneSpan.className = 'ov-val-muted';
      noneSpan.textContent = '—';
      tasteWrap.appendChild(noneSpan);
    } else {
      const foldKey = `hero_${hKey}_taste_men`;
      const bothList = matchedMen.filter(it => it.both);
      const singleList = matchedMen.filter(it => !it.both);
      const needFold = singleList.length > 0 && matchedMen.length > 3;
      const isExpanded = !needFold || Boolean(UI_FOLD_STATE[foldKey]);
      const makeManChip = (it) => {
        const mObj = saveData.men?.[it.mKey];
        const fullName = mObj?.name || it.mKey;
        const tag = document.createElement('span');
        tag.className = 'mini-tag';
        const baseSt = typeof getTasteChipStyle === 'function'
          ? getTasteChipStyle(it, false)
          : (it.both ? 'border:1px solid #f9e2afaa; background:#f9e2af18; font-weight:bold;' : 'border:1px solid #585b70;');
        tag.style.cssText = `cursor:pointer; ${baseSt} color:${it.both ? '#f9e2af' : '#cdd6f4'}; max-width:7.5em; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; display:inline-block; vertical-align:middle;`;
        tag.textContent = `${it.both ? '★' : ''}${fullName}`;
        tag.title = `${fullName}｜${formatTasteMatchTooltip(it)}`;
        tag.onclick = () => jumpToCharacter(`man:${it.mKey}`);
        return tag;
      };

      if (!isExpanded) {
        const showCount = Math.max(3, bothList.length);
        const shown = matchedMen.slice(0, showCount);
        const hidden = matchedMen.slice(showCount);
        shown.forEach(it => tasteWrap.appendChild(makeManChip(it)));
        if (hidden.length > 0) {
          const more = document.createElement('span');
          more.className = 'mini-tag';
          more.style.cssText = 'cursor:pointer; border-color:#f5c2e766; color:#f5c2e7; background:#f5c2e712;';
          more.textContent = `+${hidden.length} ▸`;
          more.title = hidden.map(it => `${saveData.men?.[it.mKey]?.name || it.mKey} (${formatTasteMatchTooltip(it)})`).join('\n');
          more.onclick = () => { UI_FOLD_STATE[foldKey] = true; renderEditor(); };
          tasteWrap.appendChild(more);
        }
      } else {
        matchedMen.forEach(it => tasteWrap.appendChild(makeManChip(it)));
        if (needFold) {
          const col = document.createElement('span');
          col.className = 'mini-tag';
          col.style.cssText = 'cursor:pointer; border-color:#585b70; color:#a6adc8;';
          col.textContent = '▴';
          col.onclick = () => { UI_FOLD_STATE[foldKey] = false; renderEditor(); };
          tasteWrap.appendChild(col);
        }
      }
    }
    statusRows.push([L('tab1.hero.lbl_taste_match'), tasteWrap, L('tab1.hero.tip_taste_match')]);
  }

  const statusCard = buildCard(L('tab1.hero.card_title', { name: hShort }), statusRows);

  const sortManFn = (typeof compareManKeys === 'function')
    ? compareManKeys
    : (a, b) => (parseInt(a.replace('man', '')) || 999) - (parseInt(b.replace('man', '')) || 999);
  const allManSideKeys = Object.keys(h.sides || {}).filter(k => k !== 'pc').sort(sortManFn);
  const activeManSideKeys = allManSideKeys.filter(k => !saveData.men?.[k]?.gone);
  const goneManSideKeys = allManSideKeys.filter(k => Boolean(saveData.men?.[k]?.gone));

  const heroIntelCount = Array.isArray(h.knowledge) ? h.knowledge.length : 0;
  const hActionBtns = [
    { label: L("btn.map"), className: 'small-btn green-btn', onClick: () => openCharacterMapModal(h.room) },
    { label: L("btn.hero_design"), className: 'small-btn secondary', onClick: () => openModal(L('tab1.hero.design_modal_title', { name: getHeroineName(hKey) }), (b) => renderSingleHeroineDesignModal(b, hKey)) },
    { label: L("btn.intel", { n: heroIntelCount }), className: heroIntelCount > 0 ? 'small-btn info-btn' : 'small-btn secondary', onClick: () => openKnowledgeModal('hero', hKey) },
    { label: L("btn.advanced"), className: 'small-btn secondary', onClick: () => openHeroineAdvancedModal(hKey) }
  ];
  if (goneManSideKeys.length > 0) {
    hActionBtns.push({
      label: L('tab1.hero.btn_gone_rels', { n: goneManSideKeys.length }),
      className: 'small-btn secondary',
      onClick: () => openModal(L('tab1.hero.gone_rels_title', { name: hShort, n: goneManSideKeys.length }), (b) => {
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
  if (pregDetailBox) pregFold.btn.closest('.field')?.insertAdjacentElement('afterend', pregDetailBox);
  if (selfFlagsFold.detailBox) selfFlagsFold.btn.closest('.field')?.insertAdjacentElement('afterend', selfFlagsFold.detailBox);
  if (acqTalentsFold.detailBox) acqTalentsFold.btn.closest('.field')?.insertAdjacentElement('afterend', acqTalentsFold.detailBox);
  if (partsDetailBox && partsFold) partsFold.btn.closest('.field')?.insertAdjacentElement('afterend', partsDetailBox);

  leftCol.appendChild(statusCard);

  const relRowsSpec = [];
  if (h.sides?.pc) {
    const pcName = saveData.pc?.name || L('common.pc_default');
    relRowsSpec.push({
      targetHtml: `<span class="char-link" onclick="jumpToCharacter('pc')">👤 ${escapeHtml(pcName)}</span>`,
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
      targetHtml: `<span class="char-link" onclick="jumpToCharacter('man:${escapeHtml(mKey)}')">🧑 ${escapeHtml(manName)}</span>`,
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
    buildCards: (rightCol) => {
      if (h.sides?.pc) {
        const pcSide = h.sides.pc;
        const pcActorName = `👤 ${saveData.pc?.name || L('common.pc_default')}`;
        const pcFlagsFold = createFoldableFlagPills({
          targetObj: pcSide,
          flagSpecs: SIDE_FLAG_SPECS,
          initPath: ["heroines", hKey, "sides", "pc"],
          stateKey: `hero_${hKey}_pc_flags`,
          tooltip: L("rel.flags_tip"),
          onToggle: (prop, val) => { if (prop === "is_public") syncPublicLoverKnowledge(hKey, "pc", val); }
        });
        const pcRelCard = buildCard(L('tab1.hero.rel_card_title', { actor: pcActorName }), [
          [L("rel.relation"), createInput(pcSide, "relation", "text", "relation", null, false, ["heroines", hKey, "sides", "pc", "relation"]), L('tab1.hero.tip_hate'), false, "relation"],
          [L("rel.flags"), pcFlagsFold.btn, L("rel.flags_tip"), false],
          [L("rel.f2pc_aff", { name: hShort }), createInput(pcSide, "affection", "number", null, null, false, ["heroines", hKey, "sides", "pc", "affection"]), null, false, "affection", "lbl-f2m"],
          [L("rel.f2pc_mood", { name: hShort }), createMoodInputWithWarn(pcSide, "mood", ["heroines", hKey, "sides", "pc", "mood"]), getMoodDropTooltip(), false, "mood", "lbl-f2m"],
          [L("rel.dev"), createInput(pcSide, "dev", "number", null, null, false, ["heroines", hKey, "sides", "pc", "dev"]), null, false, "dev"]
        ]);
        if (pcFlagsFold.detailBox) {
          pcFlagsFold.btn.closest('.field')?.insertAdjacentElement('afterend', pcFlagsFold.detailBox);
        }
        rightCol.appendChild(pcRelCard);
      }

      activeManSideKeys.forEach(mKey => {
        rightCol.appendChild(buildHeroManRelCard(hKey, mKey, 'hero'));
      });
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
  layout.className = `split-layout${tab1Prefs.leftCollapsed ? ' is-left-collapsed' : ''}`;

  const leftCol = document.createElement('div');
  leftCol.className = 'split-left';

  const manDateCount = Array.isArray(man.date_plans) ? man.date_plans.length : 0;
  const manIntelCount = Array.isArray(man.knowledge) ? man.knowledge.length : 0;

  // 1) 四維數值折疊按鈕
  const stats4Fold = createFoldableSummaryBtn({
    stateKey: `man_${manKey}_stats4`,
    label: L('tab1.man.stats4_btn', {
      c: Number(man.charm) || 0,
      s: Number(man.skill) || 0,
      v: Number(man.vitality) || 0,
      st: Number(man.stealth) || 0
    })
  });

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
    tooltip: L('tab1.man.finance_tip'),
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
    tooltip: L('tab1.man.flags_tip')
  });

  // 房客偏好摘要按鈕（點擊直開特質設計彈窗；B7A-ENH-03 直呼 L(`man.axes.*`) 對齊靜態偵測）
  const rawTrait = man.axes?.taste_trait;
  const rawScene = man.axes?.taste_scene;
  const locTrait = rawTrait ? L(`man.axes.taste_trait.${rawTrait}`) : '';
  const locScene = rawScene ? L(`man.axes.taste_scene.${rawScene}`) : '';
  const traitTxt = rawTrait ? ((locTrait && locTrait !== `man.axes.taste_trait.${rawTrait}`) ? locTrait : rawTrait) : L('common.none');
  const sceneTxt = rawScene ? ((locScene && locScene !== `man.axes.taste_scene.${rawScene}`) ? locScene : rawScene) : L('common.none');
  const tasteBtn = document.createElement('button');
  tasteBtn.type = 'button';
  tasteBtn.className = 'small-btn secondary';
  tasteBtn.style.cssText = 'border:1px solid #45475a; color:#f9e2af; font-weight:normal; white-space:normal; text-align:right; line-height:1.35;';
  tasteBtn.textContent = `${traitTxt} · ${sceneTxt} ↗`;
  tasteBtn.title = L('tab1.man.taste_tip');
  tasteBtn.onclick = () => openModal(L('tab1.man.design_modal_title', { name: manName }), (b) => renderSingleManDesignModal(b, manKey));
  const tasteRow = [L('tab1.man.lbl_taste'), tasteBtn, L('tab1.man.taste_tip'), false, "axes.taste_trait / axes.taste_scene"];

  const statusCard = buildCard(L('tab1.man.card_title', { name: manName }), [
    [L("stat.name"), createInput(man, "name", "text", null, (v) => { man.short = v; renderSubNav(); }, false, ["men", manKey, "name"]), null, false, "name & short"],
    tasteRow,
    [L('tab1.man.lbl_target'), createInput(man, "target", "text", "target_heroine", null, false, ["men", manKey, "target"]), null, false, "target"],
    [L('tab1.man.stats4_lbl'), stats4Fold.btn, null, false, "charm / skill / vitality / stealth"],
    [L("stat.self_trust"), man.reputation ? createInput(man.reputation, "trust", "number", null, null, false, ["men", manKey, "reputation", "trust"]) : document.createTextNode("-"), null, false, "reputation.trust"],
    [L("tab1.samesex.th_mood"), (() => {
      const ctrl = createTab1LazyNumInput(() => man, () => man, "mood", 50, ["men", manKey, "mood"]);
      if (Number(man.mood ?? 50) < getMoodDropThreshold()) {
        const rawInp = ctrl.querySelector('input');
        if (rawInp) rawInp.title = getMoodDropTooltip();
      }
      return ctrl;
    })(), getMoodDropTooltip(), false, "mood"],
    [L("stat.lust"), createInput(man, "lust", "number", null, null, false, ["men", manKey, "lust"]), null, false, "lust"],
    [L("stat.drunk"), createDrunkSelect(man, "drunk", ["men", manKey, "drunk"]), L('tab1.man.tip_drunk'), false, "drunk"],
    [L('tab1.hero.lbl_finance'), manFinanceFold.btn, L('tab1.man.finance_tip')],
    [L('tab1.man.lbl_flags'), manFlagsFold.btn, L('tab1.man.flags_tip'), false]
  ]);

  // B7A-BUG-04：已離開男角彈窗內（inModal）隱藏無意義之「🗺️ 地圖」按鈕
  const mActionItems = [];
  if (!inModal && !man.gone) {
    mActionItems.push({ label: L("btn.map"), className: 'small-btn green-btn', onClick: () => openCharacterMapModal(man.room) });
  }
  mActionItems.push(
    { label: L("btn.man_design"), className: 'small-btn secondary', onClick: () => openModal(L('tab1.man.design_modal_title', { name: manName }), (b) => renderSingleManDesignModal(b, manKey)) },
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

  if (stats4Fold.isOpen) {
    const stats4Box = document.createElement('div');
    stats4Box.className = 'inline-collapse-body';
    appendMiniRow(stats4Box, L("stat.charm"), createInput(man, "charm", "number", null, null, false, ["men", manKey, "charm"]), "charm");
    appendMiniRow(stats4Box, L("stat.skill"), createInput(man, "skill", "number", null, null, false, ["men", manKey, "skill"]), "skill");
    appendMiniRow(stats4Box, L("stat.vitality"), createInput(man, "vitality", "number", null, null, false, ["men", manKey, "vitality"]), "vitality");
    appendMiniRow(stats4Box, L("stat.stealth"), createInput(man, "stealth", "number", null, null, false, ["men", manKey, "stealth"]), "stealth");
    stats4Fold.btn.closest('.field')?.insertAdjacentElement('afterend', stats4Box);
  }

  if (manFinanceFold.isOpen) {
    const finBox = document.createElement('div');
    finBox.className = 'inline-collapse-body';
    appendMiniRow(finBox, L("stat.money"), createInput(man, "money", "number", null, null, false, ["men", manKey, "money"]), "money");
    appendMiniRow(finBox, L("stat.owed"), createTab1LazyNumInput(() => man, () => man, "owed", 0, ["men", manKey, "owed"]), "owed", L('tab1.man.tip_owed'));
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
          ? `🎀 <span class="char-link ${hCls}" onclick="if(typeof closeAllModals==='function')closeAllModals();jumpToCharacter('hero:${escapeHtml(hKey)}')">${escapeHtml(getHeroineName(hKey, true))}</span>`
          : `🎀 ${typeof getHeroNameLinkHtml === 'function' ? getHeroNameLinkHtml(hKey, false) : `<span class="char-link ${hCls}" onclick="jumpToCharacter('hero:${escapeHtml(hKey)}')">${escapeHtml(getHeroineName(hKey, true))}</span>`}`;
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
    buildCards: (rightCol) => {
      heroKeys.forEach(hKey => {
        rightCol.appendChild(buildHeroManRelCard(hKey, manKey, 'man'));
      });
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

  openModal(L('tab1.gone_modal.title', { n: initGoneKeys.length }), (body) => {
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
    hint.textContent = L('tab1.gone_modal.hint');
    body.appendChild(hint);

    const nav = document.createElement('div');
    nav.className = 'sub-nav';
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
    body.appendChild(nav);

    const content = document.createElement('div');
    // B7A-BUG-04：傳入 inModal: true，點擊女角名時關閉多層彈窗並隱藏無意義地圖鈕
    renderManEditor(content, selectedGoneManKey, { inModal: true });
    body.appendChild(content);
  });
}
