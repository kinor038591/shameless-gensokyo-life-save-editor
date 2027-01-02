// === 主分頁「🎭 關係手段」（tab_influence.js）：📅 約會排程、💊 用藥與薰香（施藥薰香工坊 ⇄ 歷史與現場清理）、🕵️ 把柄流言與現場保險套、📷 相片總路由 ===

let intelFilters = { holder: "ALL", actor: "ALL", about: "ALL", kind: "ALL", source: "ALL", sort: "day_desc", haremOnly: false };
let rumorFilters = { actor: "ALL", about: "ALL", kind: "ALL", sort: "day_desc" };
let _intelActiveSubView = 'knowledge'; // 'knowledge' | 'rumors' | 'condoms'
let _intelEditingWithItem = null;
let _drugActiveSubView = 'workshop';   // 'workshop' | 'records'
let drugLogFilters = { target: "ALL", drug: "ALL", via: "ALL", sort: "day_desc" };
let condomFilters = { hero: "ALL", actor: "ALL", found: "ALL", sort: "day_desc" };

function _makeDefaultDrugWorkshopState() {
  return {
    mode: 'apply_drug',       // 'apply_drug' | 'place_incense' | 'clear_status'
    targetIds: [],
    drugType: 'aphro',        // 'aphro' | 'ovul' | 'sleep' | 'sedative' | 'stamina'
    aphroBoostLust: true,
    sleepMode: 'instant',     // 'instant' | 'nap'
    moveMode: 'none',         // 'none' | 'home' | 'pc_room' | 'custom'
    customRoom: 'room_pc',
    writeDrugLog: false,
    drugVia: 'feed',          // 'feed' | 'meal' | 'tea' | ''
    roomId: 'living',
    incenseItem: 'aphro_incense', // 'aphro_incense' | 'sleep_incense'
    pullActorIds: [],
    showPullPicker: false,
    applyToOccupants: true,
    clearOpts: { aphro: true, ovul: true, sleep: true, nap: true, sedative: true, stamina: true }
  };
}
let _drugWsState = _makeDefaultDrugWorkshopState();
let _drugWsFlashMsg = '';

const INFLUENCE_SLOT_KEYS = ['early', 'morning', 'noon', 'evening', 'night', 'late'];
const INFLUENCE_INCENSE_ITEMS = ['aphro_incense', 'sleep_incense'];

function openIntelHubForHolder(holderId = "ALL") {
  _intelActiveSubView = 'knowledge';
  _intelEditingWithItem = null;
  intelFilters = {
    holder: holderId || "ALL",
    actor: "ALL",
    about: "ALL",
    kind: "ALL",
    source: "ALL",
    sort: "day_desc",
    haremOnly: false
  };
  if (typeof switchSection === 'function') {
    const targetSec = (typeof MAIN_SECTION_ORDER !== 'undefined' && Array.isArray(MAIN_SECTION_ORDER) && MAIN_SECTION_ORDER.includes('influence'))
      ? 'influence'
      : 'audit';
    switchSection(targetSec, 'intel_lib');
  }
}

// 換檔與全部復原時自動重置關係手段篩選與展開狀態
if (typeof registerSessionResetHook === 'function') {
  registerSessionResetHook(() => {
    _intelActiveSubView = 'knowledge';
    _intelEditingWithItem = null;
    _drugActiveSubView = 'workshop';
    intelFilters = { holder: "ALL", actor: "ALL", about: "ALL", kind: "ALL", source: "ALL", sort: "day_desc", haremOnly: false };
    rumorFilters = { actor: "ALL", about: "ALL", kind: "ALL", sort: "day_desc" };
    drugLogFilters = { target: "ALL", drug: "ALL", via: "ALL", sort: "day_desc" };
    condomFilters = { hero: "ALL", actor: "ALL", found: "ALL", sort: "day_desc" };
    _drugWsState = _makeDefaultDrugWorkshopState();
    _drugWsFlashMsg = '';
  });
}

// 新主分頁「🎭 關係手段」總入口

function _infL(key, fallback, vars = null) {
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

function renderInfluenceTab(area) {
  if (currentSubTab === "dates_mgr") {
    if (typeof renderDatePlansModalContent === 'function') {
      renderDatePlansModalContent(area, 'all', null, { embedded: true });
    }
  } else if (currentSubTab === "drug_log") {
    renderDrugLogEditor(area);
  } else if (currentSubTab === "intel_lib") {
    renderIntelEditor(area);
  } else if (currentSubTab === "man_ok_mgr") {
    renderManOkManager(area);
  } else if (currentSubTab === "photos_mgr") {
    if (typeof renderPhotosManager === 'function') renderPhotosManager(area);
  } else if (currentSubTab === "hypno_mgr") {
    if (typeof renderHypnoTab === 'function') renderHypnoTab(area);
  }
}

function _formatInfluenceRoomShort(roomId) {
  if (!roomId) return '—';
  if (typeof formatDynamicRoomLabel === 'function') {
    return formatDynamicRoomLabel(roomId, { withBuildingPrefix: true });
  }
  const loc = L(`map.room.${roomId}`);
  return (loc && loc !== `map.room.${roomId}`) ? loc : roomId;
}

function _formatInfluenceRoomFull(roomId) {
  if (!roomId) return '—';
  const opt = (typeof VERIFIED_OPTIONS !== 'undefined' && Array.isArray(VERIFIED_OPTIONS.map_location))
    ? VERIFIED_OPTIONS.map_location.find(o => o.val === roomId)
    : null;
  if (opt) return opt.label;
  return _formatInfluenceRoomShort(roomId);
}

function _formatInfluenceSlotLabel(slot) {
  if (slot === undefined || slot === null || slot === '') return '?';
  const str = String(slot).trim();
  if (INFLUENCE_SLOT_KEYS.includes(str)) return L(`slot.${str}`);
  const idx = Number(str);
  if (Number.isInteger(idx) && idx >= 0 && idx < INFLUENCE_SLOT_KEYS.length) {
    return L(`slot.${INFLUENCE_SLOT_KEYS[idx]}`);
  }
  return str;
}

function _isInfluenceHeroine(id) {
  return Boolean(id && (saveData?.heroines?.[id] || (typeof HEROINE_NAMES !== 'undefined' && HEROINE_NAMES[id])));
}

function _getInfluenceCleanActorName(id) {
  if (typeof getShortActorLabel === 'function') return getShortActorLabel(id);
  if (!id || id === 'unknown') return L('common.unclear');
  if (id === 'pc') return saveData?.pc?.name || L('common.pc_default');
  if (_isInfluenceHeroine(id)) return getHeroineName(id, true);
  if (saveData?.men?.[id]) return saveData.men[id].name || id;
  return id;
}

function _getInfluenceActorOptionLabel(id) {
  const name = _getInfluenceCleanActorName(id);
  if (id === 'pc') return `👤 ${name}`;
  if (_isInfluenceHeroine(id)) return `🎀 ${name}`;
  if (saveData?.men?.[id]) return `🧑 ${name}`;
  return name;
}

function _buildInfluenceActorBadgeEl(id) {
  const sp = document.createElement('span');
  const cleanName = _getInfluenceCleanActorName(id);
  if (_isInfluenceHeroine(id)) {
    const cls = (typeof getHeroColorClass === 'function') ? getHeroColorClass(id) : '';
    sp.className = cls ? `inf-actor-name ${cls}` : 'inf-actor-name';
    sp.textContent = cleanName;
  } else if (id === 'pc') {
    sp.className = 'inf-actor-name inf-actor-pc';
    sp.textContent = cleanName;
  } else if (saveData?.men?.[id]) {
    sp.className = 'inf-actor-name inf-actor-man';
    sp.textContent = cleanName;
  } else {
    sp.className = 'inf-actor-name';
    sp.textContent = cleanName;
  }
  if (id) sp.title = L('common.param_prefix', { param: id });
  return sp;
}

function _parseIncenseStamp(stamp) {
  const curDay = Number(saveData?.day) || 1;
  const curSlot = INFLUENCE_SLOT_KEYS.includes(String(saveData?.slot || '')) ? String(saveData.slot) : 'early';
  const raw = String(stamp || '').trim();
  const m = raw.match(/^(\d+):([a-z_]+)$/i);
  if (!m) return { day: curDay, slot: curSlot };
  const d = Math.max(1, parseInt(m[1], 10) || curDay);
  const s = INFLUENCE_SLOT_KEYS.includes(m[2]) ? m[2] : curSlot;
  return { day: d, slot: s };
}

function _getIncenseItemLabel(itemId) {
  if (!itemId) return L('common.unknown');
  const loc = L(`item.${itemId}`);
  return (loc && loc !== `item.${itemId}`) ? loc : itemId;
}

function _getAllInfluenceActorIds(includeGoneMen = false) {
  const list = [];
  const hKeys = typeof getAllHeroineKeys === 'function' ? getAllHeroineKeys() : Object.keys(saveData?.heroines || {});
  hKeys.forEach(hk => { if (saveData?.heroines?.[hk]) list.push(hk); });
  const mKeys = includeGoneMen
    ? Object.keys(saveData?.men || {}).sort((a, b) => (typeof compareManKeys === 'function' ? compareManKeys(a, b) : a.localeCompare(b)))
    : (typeof getActiveManKeys === 'function' ? getActiveManKeys() : Object.keys(saveData?.men || {}));
  mKeys.forEach(mk => { if (saveData?.men?.[mk]) list.push(mk); });
  return list;
}

// 共用多條件下拉欄位生成器（把柄庫／流言庫／保險套證據／用藥歷史共用）
function _buildInfluenceFilterSelect(label, key, mapObj, stateObj) {
  const box = document.createElement('div');
  box.style.cssText = 'display:flex; flex-direction:column; gap:4px; font-size:0.78em; color:#a6adc8;';
  const lbl = document.createElement('span');
  lbl.textContent = label;
  box.appendChild(lbl);
  const sel = document.createElement('select');
  sel.style.width = '100%';
  mapObj.forEach((txt, val) => {
    const opt = document.createElement('option');
    opt.value = val;
    opt.textContent = txt;
    if (stateObj[key] === val) opt.selected = true;
    sel.appendChild(opt);
  });
  sel.onchange = (e) => { stateObj[key] = e.target.value; renderEditor(); };
  box.appendChild(sel);
  return box;
}

// ==========================================
// ==========================================
// 子分頁 3：🕵️ 把柄與流言庫（純收集輔助 ＋ 3 子頁獨立渲染器）
// ==========================================
function _collectAllIntelEntries() {
  const allEntries = [];
  const holdersSet = new Map([["ALL", L('influence.intel.all_holder')]]);
  const actorsSet = new Map([["ALL", L('influence.intel.all_actor')]]);
  const aboutsSet = new Map([["ALL", L('influence.intel.all_about')]]);
  const kindsSet = new Map([["ALL", L('influence.intel.all_kind')]]);
  const sourcesSet = new Map([["ALL", L('influence.intel.all_source')]]);
  let haremCount = 0;

  const addEntries = (hId, hLabel, arr) => {
    if (!Array.isArray(arr)) return;
    if (arr.length > 0) holdersSet.set(hId, hLabel);
    arr.forEach((item, idx) => {
      if (item.actor) actorsSet.set(item.actor, _getInfluenceActorOptionLabel(item.actor));
      if (item.about) aboutsSet.set(item.about, _getInfluenceActorOptionLabel(item.about));
      if (Array.isArray(item.with) && item.with.length > 0) {
        haremCount += 1;
        item.with.forEach(wId => {
          if (wId) aboutsSet.set(wId, _getInfluenceActorOptionLabel(wId));
        });
      }
      if (item.kind) kindsSet.set(item.kind, SPECIAL_EVENT_LABELS[item.kind] || item.kind);
      if (item.source) sourcesSet.set(item.source, SOURCE_LABELS[item.source] || item.source);
      allEntries.push({ hId, hLabel, item, arr, idx });
    });
  };

  if (saveData.pc?.knowledge) addEntries("pc", `👤 ${saveData.pc.name || L('common.pc_default')}`, saveData.pc.knowledge);
  getAllHeroineKeys().forEach(hKey => {
    if (saveData.heroines?.[hKey]?.knowledge) addEntries(hKey, `🎀 ${getHeroineName(hKey, true)}`, saveData.heroines[hKey].knowledge);
  });
  Object.keys(saveData.men || {}).forEach(mKey => {
    if (saveData.men[mKey]?.knowledge) addEntries(mKey, `🧑 ${saveData.men[mKey].name || mKey}`, saveData.men[mKey].knowledge);
  });

  return { allEntries, holdersSet, actorsSet, aboutsSet, kindsSet, sourcesSet, haremCount };
}

function _buildIntelWithEditorRow(item, colSpan) {
  const trEdit = document.createElement('tr');
  trEdit.className = 'intel-with-edit-row';
  const td = document.createElement('td');
  td.colSpan = colSpan;
  td.style.cssText = 'text-align:left; background:#11111b; padding:8px 12px;';

  const wrap = document.createElement('div');
  wrap.style.cssText = 'display:flex; flex-wrap:wrap; align-items:center; gap:6px;';

  const lbl = document.createElement('span');
  lbl.style.cssText = 'font-size:0.82em; color:#89dceb; font-weight:bold;';
  lbl.textContent = L('influence.intel.edit_with_label');
  wrap.appendChild(lbl);

  const curWith = Array.isArray(item.with) ? item.with.filter(Boolean) : [];
  const curSet = new Set(curWith);
  const allHeroKeys = (typeof getAllHeroineKeys === 'function')
    ? getAllHeroineKeys()
    : Object.keys(saveData?.heroines || {});
  const extraUnknowns = curWith.filter(w => !allHeroKeys.includes(w));
  const pool = [...allHeroKeys, ...extraUnknowns].filter(hk => hk !== item.about);

  pool.forEach(hk => {
    const selected = curSet.has(hk);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `pill ${selected ? 'selected' : ''}`;
    btn.textContent = `🎀 ${getHeroineName(hk, true)}`;
    btn.onclick = () => {
      const next = selected ? curWith.filter(x => x !== hk) : [...curWith, hk];
      if (next.length === 0) {
        delete item.with;
      } else {
        item.with = next;
      }
      notifyDataChanged();
    };
    wrap.appendChild(btn);
  });

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'small-btn secondary';
  closeBtn.style.marginLeft = 'auto';
  closeBtn.textContent = L('common.close');
  closeBtn.onclick = () => {
    _intelEditingWithItem = null;
    renderEditor();
  };
  wrap.appendChild(closeBtn);

  td.appendChild(wrap);
  trEdit.appendChild(td);
  return trEdit;
}

// 第 3 層子頁 1：🕵️ 角色掌握的目擊把柄與秘密（統一表格式 ＋ with[] 多人同場 ＋ 批次刪除）
function _renderIntelKnowledgeSubView(area, intelData) {
  const { allEntries, holdersSet, actorsSet, aboutsSet, kindsSet, sourcesSet, haremCount } = intelData;

  if (intelFilters.holder !== "ALL" && !holdersSet.has(intelFilters.holder)) intelFilters.holder = "ALL";
  if (intelFilters.actor !== "ALL" && !actorsSet.has(intelFilters.actor)) intelFilters.actor = "ALL";
  if (intelFilters.about !== "ALL" && !aboutsSet.has(intelFilters.about)) intelFilters.about = "ALL";
  if (intelFilters.kind !== "ALL" && !kindsSet.has(intelFilters.kind)) intelFilters.kind = "ALL";
  if (intelFilters.source !== "ALL" && !sourcesSet.has(intelFilters.source)) intelFilters.source = "ALL";

  const filtered = allEntries.filter(e => {
    if (intelFilters.holder !== "ALL" && e.hId !== intelFilters.holder) return false;
    if (intelFilters.actor !== "ALL" && e.item.actor !== intelFilters.actor) return false;
    if (intelFilters.about !== "ALL") {
      const hitAbout = e.item.about === intelFilters.about;
      const hitWith = Array.isArray(e.item.with) && e.item.with.includes(intelFilters.about);
      if (!hitAbout && !hitWith) return false;
    }
    if (intelFilters.kind !== "ALL" && e.item.kind !== intelFilters.kind) return false;
    if (intelFilters.source !== "ALL" && e.item.source !== intelFilters.source) return false;
    if (intelFilters.haremOnly && !(Array.isArray(e.item.with) && e.item.with.length > 0)) return false;
    return true;
  });
  if (intelFilters.sort === "day_desc") filtered.sort((a, b) => (b.item.day || 0) - (a.item.day || 0));
  else if (intelFilters.sort === "day_asc") filtered.sort((a, b) => (a.item.day || 0) - (b.item.day || 0));
  else filtered.sort((a, b) => a.hId.localeCompare(b.hId) || ((b.item.day || 0) - (a.item.day || 0)));

  const kCard = document.createElement('div');
  kCard.className = 'card';

  const kHead = document.createElement('h3');
  const kHeadSpan = document.createElement('span');
  kHeadSpan.textContent = L('influence.intel.title');
  kHeadSpan.title = L('common.param_prefix', { param: 'pc.knowledge / heroines.*.knowledge / men.*.knowledge' });
  kHead.appendChild(kHeadSpan);

  const headRight = document.createElement('div');
  headRight.style.cssText = 'display:inline-flex; align-items:center; gap:8px; flex-wrap:wrap;';

  const haremLbl = document.createElement('label');
  haremLbl.className = 'progress-toggle-pill';
  haremLbl.style.padding = '4px 9px';
  const haremChk = document.createElement('input');
  haremChk.type = 'checkbox';
  haremChk.checked = Boolean(intelFilters.haremOnly);
  haremChk.onchange = (e) => {
    intelFilters.haremOnly = e.target.checked;
    renderEditor();
  };
  const haremSp = document.createElement('span');
  haremSp.textContent = L('influence.intel.harem_only', { n: haremCount });
  haremLbl.append(haremChk, haremSp);
  headRight.appendChild(haremLbl);

  const batchDelBtn = document.createElement('button');
  batchDelBtn.type = 'button';
  batchDelBtn.className = 'danger-btn';
  batchDelBtn.textContent = L('influence.intel.btn_batch_del', { n: filtered.length });
  batchDelBtn.disabled = filtered.length === 0;
  batchDelBtn.onclick = async () => {
    if (filtered.length === 0) return;
    if (!(await showConfirmDialog(L('influence.intel.confirm_batch_del', { n: filtered.length }), { danger: true }))) return;
    const byArr = new Map();
    filtered.forEach(entry => {
      if (!byArr.has(entry.arr)) byArr.set(entry.arr, new Set());
      byArr.get(entry.arr).add(entry.item);
    });
    byArr.forEach((itemSet, arr) => {
      for (let i = arr.length - 1; i >= 0; i--) {
        if (itemSet.has(arr[i])) arr.splice(i, 1);
      }
    });
    _intelEditingWithItem = null;
    notifyDataChanged();
  };
  headRight.appendChild(batchDelBtn);
  kHead.appendChild(headRight);
  kCard.appendChild(kHead);

  const fGrid = document.createElement('div');
  fGrid.style.cssText = 'display:grid; grid-template-columns:repeat(auto-fill, minmax(160px, 1fr)); gap:8px; background:#11111b; padding:10px; border-radius:6px; border:1px solid #313244; margin-bottom:10px;';
  fGrid.appendChild(_buildInfluenceFilterSelect(L('influence.intel.lbl_holder'), "holder", holdersSet, intelFilters));
  fGrid.appendChild(_buildInfluenceFilterSelect(L('influence.intel.lbl_actor'), "actor", actorsSet, intelFilters));
  fGrid.appendChild(_buildInfluenceFilterSelect(L('influence.intel.lbl_about'), "about", aboutsSet, intelFilters));
  fGrid.appendChild(_buildInfluenceFilterSelect(L('influence.intel.lbl_kind'), "kind", kindsSet, intelFilters));
  fGrid.appendChild(_buildInfluenceFilterSelect(L('influence.intel.lbl_source'), "source", sourcesSet, intelFilters));
  fGrid.appendChild(_buildInfluenceFilterSelect(L('influence.intel.lbl_sort'), "sort", new Map([
    ["day_desc", L('influence.intel.sort_desc')],
    ["day_asc", L('influence.intel.sort_asc')],
    ["holder", L('influence.intel.sort_holder')]
  ]), intelFilters));
  kCard.appendChild(fGrid);

  if (filtered.length === 0) {
    const emp = document.createElement('div');
    emp.style.color = '#7f849c';
    emp.textContent = L('influence.intel.empty');
    kCard.appendChild(emp);
    area.appendChild(kCard);
    return;
  }

  const tblWrap = document.createElement('div');
  tblWrap.className = 'influence-table-wrap';
  const tbl = document.createElement('table');
  tbl.className = 'rel-table influence-table';
  tbl.innerHTML = `<thead><tr>
    <th>${escapeHtml(L('modal.intel.th_day'))}</th>
    <th>${escapeHtml(L('influence.intel.lbl_holder'))}</th>
    <th>${escapeHtml(L('modal.intel.th_actor'))}</th>
    <th>${escapeHtml(L('modal.intel.th_about'))}</th>
    <th>${escapeHtml(L('modal.intel.th_kind'))}</th>
    <th>${escapeHtml(L('modal.intel.th_source'))}</th>
    <th>${escapeHtml(L('modal.intel.th_room'))}</th>
    <th>${escapeHtml(L('modal.intel.th_act'))}</th>
  </tr></thead>`;

  const tbody = document.createElement('tbody');
  filtered.forEach(entry => {
    const { hId, item, arr } = entry;
    const tr = document.createElement('tr');

    const tdDay = document.createElement('td');
    tdDay.innerHTML = `<span class="badge-day">Day ${escapeHtml(item.day ?? '?')}</span>`;

    const tdHolder = document.createElement('td');
    tdHolder.appendChild(_buildInfluenceActorBadgeEl(hId));

    const tdActor = document.createElement('td');
    tdActor.appendChild(_buildInfluenceActorBadgeEl(item.actor));

    const tdAbout = document.createElement('td');
    tdAbout.appendChild(_buildInfluenceActorBadgeEl(item.about));
    const withList = Array.isArray(item.with) ? item.with.filter(Boolean) : [];
    if (withList.length > 0) {
      const withBox = document.createElement('div');
      withBox.style.cssText = 'display:inline-flex; flex-wrap:wrap; gap:4px; align-items:center; justify-content:center; margin-top:4px;';
      withBox.title = L('common.param_prefix', { param: 'knowledge[].with' });
      const wPref = document.createElement('span');
      wPref.className = 'mini-tag info';
      wPref.textContent = L('influence.intel.with_prefix');
      withBox.appendChild(wPref);
      withList.forEach(wId => {
        withBox.appendChild(_buildInfluenceActorBadgeEl(wId));
      });
      tdAbout.appendChild(withBox);
    }

    const tdKind = document.createElement('td');
    const kindCode = document.createElement('code');
    kindCode.textContent = SPECIAL_EVENT_LABELS[item.kind] || item.kind || L('common.unknown');
    if (item.kind) kindCode.title = L('common.param_prefix', { param: item.kind });
    tdKind.appendChild(kindCode);

    const tdSrc = document.createElement('td');
    tdSrc.textContent = SOURCE_LABELS[item.source] || item.source || L('common.unknown');
    if (item.source) tdSrc.title = L('common.param_prefix', { param: item.source });

    const tdRoom = document.createElement('td');
    const rId = item.room || item.place || '';
    if (rId) {
      const rLink = document.createElement('button');
      rLink.type = 'button';
      rLink.className = 'char-link';
      rLink.style.cssText = 'background:none; border:none; padding:0; font:inherit; cursor:pointer;';
      rLink.textContent = _formatInfluenceRoomShort(rId);
      rLink.title = `${L('ov.status.open_map_tip')} (${rId})`;
      rLink.onclick = () => {
        if (typeof openCharacterMapModal === 'function') openCharacterMapModal(rId);
      };
      tdRoom.appendChild(rLink);
    } else {
      tdRoom.textContent = '—';
      tdRoom.style.color = 'var(--text-muted)';
    }

    const tdAct = document.createElement('td');
    const actGrp = document.createElement('div');
    actGrp.style.cssText = 'display:inline-flex; gap:5px; align-items:center; justify-content:center; flex-wrap:wrap;';

    const withBtn = document.createElement('button');
    withBtn.type = 'button';
    withBtn.className = `small-btn ${_intelEditingWithItem === item ? 'info-btn' : 'secondary'}`;
    withBtn.textContent = L('influence.intel.btn_edit_with');
    withBtn.title = L('influence.intel.btn_edit_with_tip');
    withBtn.onclick = () => {
      _intelEditingWithItem = (_intelEditingWithItem === item) ? null : item;
      renderEditor();
    };
    actGrp.appendChild(withBtn);

    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'danger-btn';
    del.textContent = L('common.btn_delete');
    del.onclick = () => {
      if (_intelEditingWithItem === item) _intelEditingWithItem = null;
      const curIdx = arr.indexOf(item);
      if (curIdx >= 0) arr.splice(curIdx, 1);
      notifyDataChanged();
    };
    actGrp.appendChild(del);
    tdAct.appendChild(actGrp);

    tr.append(tdDay, tdHolder, tdActor, tdAbout, tdKind, tdSrc, tdRoom, tdAct);
    tbody.appendChild(tr);

    if (_intelEditingWithItem === item) {
      tbody.appendChild(_buildIntelWithEditorRow(item, 8));
    }
  });
  tbl.appendChild(tbody);
  tblWrap.appendChild(tbl);
  kCard.appendChild(tblWrap);
  area.appendChild(kCard);
}

// 第 3 層子頁 2：🗣️ 人里流言資料庫（新增流言 ＋ 篩選排序 ＋ 行內編輯擴散度 ＋ 批次刪除）
function _renderIntelRumorsSubView(area, rumors) {
  const rActorSet = new Map([["ALL", L('influence.intel.all_actor')]]);
  const rAboutSet = new Map([["ALL", L('influence.intel.all_about')]]);
  const rKindSet = new Map([["ALL", L('influence.intel.all_kind')]]);

  rumors.forEach(r => {
    if (r.actor) rActorSet.set(r.actor, _getInfluenceActorOptionLabel(r.actor));
    if (r.about) rAboutSet.set(r.about, _getInfluenceActorOptionLabel(r.about));
    if (r.kind) rKindSet.set(r.kind, SPECIAL_EVENT_LABELS[r.kind] || r.kind);
  });

  if (rumorFilters.actor !== "ALL" && !rActorSet.has(rumorFilters.actor)) rumorFilters.actor = "ALL";
  if (rumorFilters.about !== "ALL" && !rAboutSet.has(rumorFilters.about)) rumorFilters.about = "ALL";
  if (rumorFilters.kind !== "ALL" && !rKindSet.has(rumorFilters.kind)) rumorFilters.kind = "ALL";

  const filteredRumors = rumors.filter(r => {
    if (rumorFilters.actor !== "ALL" && r.actor !== rumorFilters.actor) return false;
    if (rumorFilters.about !== "ALL" && r.about !== rumorFilters.about) return false;
    if (rumorFilters.kind !== "ALL" && r.kind !== rumorFilters.kind) return false;
    return true;
  });

  if (rumorFilters.sort === 'day_asc') {
    filteredRumors.sort((a, b) => (Number(a.day) || 0) - (Number(b.day) || 0));
  } else if (rumorFilters.sort === 'power_desc') {
    filteredRumors.sort((a, b) => (Number(b.power) || 0) - (Number(a.power) || 0) || ((Number(b.day) || 0) - (Number(a.day) || 0)));
  } else if (rumorFilters.sort === 'power_asc') {
    filteredRumors.sort((a, b) => (Number(a.power) || 0) - (Number(b.power) || 0) || ((Number(b.day) || 0) - (Number(a.day) || 0)));
  } else {
    filteredRumors.sort((a, b) => (Number(b.day) || 0) - (Number(a.day) || 0));
  }

  const rCard = document.createElement('div');
  rCard.className = 'card';
  const rHead = document.createElement('h3');
  const rHeadSpan = document.createElement('span');
  rHeadSpan.textContent = L('influence.rumor.title');
  rHeadSpan.title = L('common.param_prefix', { param: 'flags.town_rumors' });
  rHead.appendChild(rHeadSpan);

  if (rumors.length > 0) {
    const batchDelRumorBtn = document.createElement('button');
    batchDelRumorBtn.type = 'button';
    batchDelRumorBtn.className = 'danger-btn';
    batchDelRumorBtn.textContent = L('influence.rumor.btn_batch_del', { n: filteredRumors.length });
    batchDelRumorBtn.disabled = filteredRumors.length === 0;
    batchDelRumorBtn.onclick = async () => {
      if (filteredRumors.length === 0) return;
      if (!(await showConfirmDialog(L('influence.rumor.confirm_batch_del', { n: filteredRumors.length }), { danger: true }))) return;
      const delSet = new Set(filteredRumors);
      for (let i = rumors.length - 1; i >= 0; i--) {
        if (delSet.has(rumors[i])) rumors.splice(i, 1);
      }
      notifyDataChanged();
    };
    rHead.appendChild(batchDelRumorBtn);
  }
  rCard.appendChild(rHead);

  // 新增／捏造人里流言列（依 save_22 實檔格式：{ about, actor, day, fake, kind, place, power: 10, via: "pc" }）
  const allHeroIdsR = (typeof getAllHeroineKeys === 'function' ? getAllHeroineKeys() : Object.keys(saveData?.heroines || {}))
    .filter(k => Boolean(saveData?.heroines?.[k]));
  const activeManIdsR = (typeof getActiveManKeys === 'function' ? getActiveManKeys() : Object.keys(saveData?.men || {}));
  const actorChoicesR = [...activeManIdsR, 'pc'];
  const rumorKindOpts = ['sex', 'date', 'date_plan', 'kissed', 'lover', 'broke_up', 'entered', 'paid', 'force', 'pregnancy', 'pregnant_look', 'trace'];
  const allRoomOptsR = (typeof VERIFIED_OPTIONS !== 'undefined' && Array.isArray(VERIFIED_OPTIONS.map_location))
    ? VERIFIED_OPTIONS.map_location
    : [];

  const addRBar = document.createElement('div');
  addRBar.className = 'rumor-add-bar';

  const addActorSel = document.createElement('select');
  addActorSel.style.width = 'auto';
  addActorSel.title = L('influence.intel.lbl_actor');
  actorChoicesR.forEach(aid => {
    const o = document.createElement('option');
    o.value = aid;
    o.textContent = _getInfluenceActorOptionLabel(aid);
    addActorSel.appendChild(o);
  });

  const addAboutSel = document.createElement('select');
  addAboutSel.style.width = 'auto';
  addAboutSel.title = L('influence.intel.lbl_about');
  allHeroIdsR.forEach(hk => {
    const o = document.createElement('option');
    o.value = hk;
    o.textContent = `🎀 ${getHeroineName(hk, true)}`;
    addAboutSel.appendChild(o);
  });

  const addKindSel = document.createElement('select');
  addKindSel.style.width = 'auto';
  addKindSel.title = L('influence.intel.lbl_kind');
  rumorKindOpts.forEach(kd => {
    const o = document.createElement('option');
    o.value = kd;
    o.textContent = (typeof SPECIAL_EVENT_LABELS !== 'undefined' && SPECIAL_EVENT_LABELS[kd]) ? SPECIAL_EVENT_LABELS[kd] : kd;
    addKindSel.appendChild(o);
  });

  const addFakeSel = document.createElement('select');
  addFakeSel.style.width = 'auto';
  addFakeSel.title = L('common.param_prefix', { param: 'fake' });
  [
    { val: 'false', label: _infL('influence.rumor.opt_real', '真實流言 (fake: false)') },
    { val: 'true',  label: _infL('influence.rumor.opt_fake', '捏造流言 (fake: true)') }
  ].forEach(it => {
    const o = document.createElement('option');
    o.value = it.val;
    o.textContent = it.label;
    addFakeSel.appendChild(o);
  });

  const addPlaceSel = document.createElement('select');
  addPlaceSel.style.cssText = 'width:auto; min-width:165px;';
  addPlaceSel.title = L('common.param_prefix', { param: 'place' });
  const emptyPlaceOpt = document.createElement('option');
  emptyPlaceOpt.value = '';
  emptyPlaceOpt.textContent = _infL('influence.rumor.place_none', '地點：不指定');
  addPlaceSel.appendChild(emptyPlaceOpt);
  allRoomOptsR.forEach(ro => {
    const o = document.createElement('option');
    o.value = ro.val;
    o.textContent = ro.label;
    addPlaceSel.appendChild(o);
  });
  addFakeSel.onchange = () => {
    const isFake = addFakeSel.value === 'true';
    addPlaceSel.disabled = isFake;
    if (isFake) addPlaceSel.value = '';
  };

  const addPowInp = document.createElement('input');
  addPowInp.type = 'number';
  addPowInp.min = '1';
  addPowInp.max = '99';
  addPowInp.className = 'w-num-sm';
  addPowInp.value = '10';
  addPowInp.title = `${L('influence.rumor.th_power')} (power)`;

  const deductLbl = document.createElement('label');
  deductLbl.style.cssText = 'display:inline-flex; align-items:center; gap:4px; font-size:0.8em; color:var(--text-sub); cursor:pointer; user-select:none;';
  deductLbl.title = _infL('influence.rumor.deduct_trust_tip', '依實測規則同步扣除涉事房客信用 10 點（僅對象為房客時生效）');
  const deductChk = document.createElement('input');
  deductChk.type = 'checkbox';
  deductChk.checked = false;
  deductLbl.append(deductChk, document.createTextNode(_infL('influence.rumor.deduct_trust', '涉事房客信用 -10')));

  const addRBtn = document.createElement('button');
  addRBtn.type = 'button';
  addRBtn.className = 'small-btn';
  addRBtn.textContent = _infL('influence.rumor.btn_add', '➕ 散播流言');
  addRBtn.disabled = actorChoicesR.length === 0 || allHeroIdsR.length === 0;
  addRBtn.onclick = () => {
    const actId = addActorSel.value;
    const abtId = addAboutSel.value;
    if (!actId || !abtId) return;
    if (typeof appendTownRumorEntry === 'function') {
      appendTownRumorEntry(saveData, {
        actor: actId,
        about: abtId,
        kind: addKindSel.value || 'sex',
        fake: addFakeSel.value === 'true',
        place: addFakeSel.value === 'true' ? '' : (addPlaceSel.value || ''),
        power: parseInt(addPowInp.value, 10) || 10,
        via: 'pc',
        deductActorTrust: deductChk.checked
      });
    }
    notifyDataChanged();
  };

  addRBar.append(addActorSel, addAboutSel, addKindSel, addFakeSel, addPlaceSel, addPowInp, deductLbl, addRBtn);
  rCard.appendChild(addRBar);

  if (rumors.length === 0) {
    const emp = document.createElement('div');
    emp.style.color = '#7f849c';
    emp.textContent = L('influence.rumor.empty');
    rCard.appendChild(emp);
    area.appendChild(rCard);
    return;
  }

  const fGrid = document.createElement('div');
  fGrid.style.cssText = 'display:grid; grid-template-columns:repeat(auto-fill, minmax(160px, 1fr)); gap:8px; background:#11111b; padding:10px; border-radius:6px; border:1px solid #313244; margin-bottom:10px;';
  fGrid.appendChild(_buildInfluenceFilterSelect(L('influence.intel.lbl_actor'), 'actor', rActorSet, rumorFilters));
  fGrid.appendChild(_buildInfluenceFilterSelect(L('influence.intel.lbl_about'), 'about', rAboutSet, rumorFilters));
  fGrid.appendChild(_buildInfluenceFilterSelect(L('influence.intel.lbl_kind'), 'kind', rKindSet, rumorFilters));
  fGrid.appendChild(_buildInfluenceFilterSelect(L('influence.intel.lbl_sort'), 'sort', new Map([
    ['day_desc',   L('influence.intel.sort_desc')],
    ['day_asc',    L('influence.intel.sort_asc')],
    ['power_desc', L('influence.rumor.sort_power_desc')],
    ['power_asc',  L('influence.rumor.sort_power_asc')]
  ]), rumorFilters));
  rCard.appendChild(fGrid);

  if (filteredRumors.length === 0) {
    const noMatch = document.createElement('div');
    noMatch.style.color = '#7f849c';
    noMatch.textContent = L('influence.rumor.empty_filtered');
    rCard.appendChild(noMatch);
  } else {
    const tblWrap = document.createElement('div');
    tblWrap.className = 'influence-table-wrap';
    const tbl = document.createElement('table');
    tbl.className = 'rel-table influence-table';
    tbl.innerHTML = `<thead><tr>
      <th>${escapeHtml(L('modal.intel.th_day'))}</th>
      <th>${escapeHtml(L('modal.intel.th_actor'))}</th>
      <th>${escapeHtml(L('modal.intel.th_about'))}</th>
      <th>${escapeHtml(L('modal.intel.th_kind'))}</th>
      <th>${escapeHtml(_infL('influence.rumor.th_meta', '性質 / 地點 / 來源'))}</th>
      <th title="${escapeHtml(L('common.param_prefix', { param: 'flags.town_rumors[].power' }))}">${escapeHtml(L('influence.rumor.th_power'))}</th>
      <th>${escapeHtml(L('modal.intel.th_act'))}</th>
    </tr></thead>`;

    const tbody = document.createElement('tbody');
    filteredRumors.forEach(r => {
      const tr = document.createElement('tr');

      const tdDay = document.createElement('td');
      tdDay.innerHTML = `<span class="badge-day">Day ${escapeHtml(r.day ?? '?')}</span>`;

      const tdActor = document.createElement('td');
      tdActor.appendChild(_buildInfluenceActorBadgeEl(r.actor));

      const tdAbout = document.createElement('td');
      tdAbout.appendChild(_buildInfluenceActorBadgeEl(r.about));

      const tdKind = document.createElement('td');
      const kindCode = document.createElement('code');
      kindCode.textContent = SPECIAL_EVENT_LABELS[r.kind] || r.kind || L('common.unknown');
      if (r.kind) kindCode.title = L('common.param_prefix', { param: r.kind });
      tdKind.appendChild(kindCode);

      const tdMeta = document.createElement('td');
      const metaWrap = document.createElement('div');
      metaWrap.style.cssText = 'display:inline-flex; flex-wrap:wrap; gap:4px; align-items:center; justify-content:center;';
      const fakeTag = document.createElement('span');
      fakeTag.className = r.fake ? 'mini-tag warn' : 'mini-tag';
      fakeTag.textContent = r.fake
        ? _infL('influence.rumor.badge_fake', '捏造')
        : _infL('influence.rumor.badge_real', '真實');
      metaWrap.appendChild(fakeTag);
      if (r.place) {
        const plTag = document.createElement('span');
        plTag.className = 'mini-tag';
        plTag.textContent = _formatInfluenceRoomShort(r.place);
        plTag.title = _formatInfluenceRoomFull(r.place);
        metaWrap.appendChild(plTag);
      }
      if (r.via) {
        const viaTag = document.createElement('span');
        viaTag.className = r.via === 'pc' ? 'mini-tag info' : 'mini-tag';
        viaTag.textContent = r.via === 'pc'
          ? `👤 ${saveData.pc?.name || L('common.pc_default')}`
          : String(r.via);
        viaTag.title = L('common.param_prefix', { param: `via: ${r.via}` });
        metaWrap.appendChild(viaTag);
      }
      tdMeta.appendChild(metaWrap);

      const tdPower = document.createElement('td');
      const powInp = document.createElement('input');
      powInp.type = 'number';
      powInp.min = '0';
      powInp.className = 'w-num-sm';
      powInp.value = String(r.power ?? 0);
      powInp.title = L('common.param_prefix', { param: 'power' });
      powInp.onchange = (e) => {
        r.power = Math.max(0, parseInt(e.target.value, 10) || 0);
        notifyDataChanged();
      };
      tdPower.appendChild(powInp);

      const tdAct = document.createElement('td');
      const del = document.createElement('button');
      del.type = 'button';
      del.className = 'danger-btn';
      del.textContent = L('common.btn_delete');
      del.onclick = () => {
        const curIdx = rumors.indexOf(r);
        if (curIdx >= 0) rumors.splice(curIdx, 1);
        notifyDataChanged();
      };
      tdAct.appendChild(del);

      tr.append(tdDay, tdActor, tdAbout, tdKind, tdMeta, tdPower, tdAct);
      tbody.appendChild(tr);
    });
    tbl.appendChild(tbody);
    tblWrap.appendChild(tbl);
    rCard.appendChild(tblWrap);
  }
  area.appendChild(rCard);
}

function renderIntelEditor(area) {
  if (!saveData) {
    area.innerHTML = `<div class="card">${L('common.need_save')}</div>`;
    return;
  }

  const intelData = _collectAllIntelEntries();
  const rumors = Array.isArray(saveData.flags?.town_rumors) ? saveData.flags.town_rumors : [];
  const usedCondomsObj = (saveData.flags?.used_condoms && typeof saveData.flags.used_condoms === 'object' && !Array.isArray(saveData.flags.used_condoms))
    ? saveData.flags.used_condoms
    : {};
  const condomCount = Object.keys(usedCondomsObj).length;

  if (!['knowledge', 'rumors', 'condoms'].includes(_intelActiveSubView)) {
    _intelActiveSubView = 'knowledge';
  }

  const viewBar = document.createElement('div');
  viewBar.className = 'chart-view-bar';
  const viewSeg = document.createElement('div');
  viewSeg.className = 'ov-seg-group chart-view-seg';
  [
    { id: 'knowledge', label: L('influence.intel.tab_knowledge', { n: intelData.allEntries.length }) },
    { id: 'rumors',    label: L('influence.intel.tab_rumors', { n: rumors.length }) },
    { id: 'condoms',   label: L('influence.intel.tab_condoms', { n: condomCount }) }
  ].forEach(vd => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `ov-seg-btn ${_intelActiveSubView === vd.id ? 'active' : ''}`;
    b.textContent = vd.label;
    b.onclick = () => {
      _intelActiveSubView = vd.id;
      _intelEditingWithItem = null;
      renderEditor();
    };
    viewSeg.appendChild(b);
  });
  viewBar.appendChild(viewSeg);
  area.appendChild(viewBar);

  if (_intelActiveSubView === 'knowledge') {
    _renderIntelKnowledgeSubView(area, intelData);
    return;
  }
  if (_intelActiveSubView === 'rumors') {
    _renderIntelRumorsSubView(area, rumors);
    return;
  }
  renderUsedCondomsEditor(area, usedCondomsObj);
}

// ==========================================
// 現場用過保險套管理 (flags.used_condoms) — 篩選 ＋ 排序 ＋ 統一表格式行內編輯
// ==========================================
function renderUsedCondomsEditor(area, usedCondomsObj) {
  const roomIds = Object.keys(usedCondomsObj);
  const card = document.createElement('div');
  card.className = 'card';

  const h3 = document.createElement('h3');
  const hSpan = document.createElement('span');
  hSpan.textContent = L('influence.condom.title', { n: roomIds.length });
  hSpan.title = L('common.param_prefix', { param: 'flags.used_condoms' });
  h3.appendChild(hSpan);

  if (roomIds.length > 0) {
    const clrBtn = document.createElement('button');
    clrBtn.type = 'button';
    clrBtn.className = 'danger-btn';
    clrBtn.textContent = L('influence.condom.btn_clear');
    clrBtn.onclick = async () => {
      if (await showConfirmDialog(L('influence.condom.confirm_clear', { n: roomIds.length }), { danger: true })) {
        if (saveData.flags) saveData.flags.used_condoms = {};
        notifyDataChanged();
      }
    };
    h3.appendChild(clrBtn);
  }
  card.appendChild(h3);

  const hint = document.createElement('div');
  hint.className = 'hint';
  hint.textContent = L('influence.condom.hint');
  card.appendChild(hint);

  // 新增現場用過保險套列
  const allHeroIds = (typeof getAllHeroineKeys === 'function' ? getAllHeroineKeys() : Object.keys(saveData?.heroines || []))
    .filter(k => Boolean(saveData?.heroines?.[k]));
  const allMaleIds = ['pc', ...Object.keys(saveData?.men || {}).sort((a, b) => (typeof compareManKeys === 'function' ? compareManKeys(a, b) : a.localeCompare(b)))];
  const existingSet = new Set(roomIds);
  const availRooms = (typeof VERIFIED_OPTIONS !== 'undefined' && Array.isArray(VERIFIED_OPTIONS.map_location))
    ? VERIFIED_OPTIONS.map_location.filter(o => !existingSet.has(o.val))
    : [];

  const addBar = document.createElement('div');
  addBar.style.cssText = 'display:flex; gap:8px; align-items:center; flex-wrap:wrap; background:#11111b; padding:9px 12px; border:1px solid #313244; border-radius:6px; margin-bottom:12px;';

  const addRoomSel = document.createElement('select');
  addRoomSel.style.minWidth = '220px';
  const defROpt = document.createElement('option');
  defROpt.value = '';
  defROpt.textContent = availRooms.length > 0 ? L('influence.condom.add_room_ph') : L('influence.condom.all_occupied');
  addRoomSel.appendChild(defROpt);
  availRooms.forEach(o => {
    const opt = document.createElement('option');
    opt.value = o.val;
    opt.textContent = o.label;
    addRoomSel.appendChild(opt);
  });

  const addHeroSel = document.createElement('select');
  addHeroSel.style.width = 'auto';
  allHeroIds.forEach(hk => {
    const opt = document.createElement('option');
    opt.value = hk;
    opt.textContent = `🎀 ${getHeroineName(hk, true)}`;
    addHeroSel.appendChild(opt);
  });

  const addActorSel = document.createElement('select');
  addActorSel.style.width = 'auto';
  allMaleIds.forEach(aid => {
    const opt = document.createElement('option');
    opt.value = aid;
    opt.textContent = _getInfluenceActorOptionLabel(aid);
    addActorSel.appendChild(opt);
  });

  const addBtn = document.createElement('button');
  addBtn.type = 'button';
  addBtn.className = 'small-btn';
  addBtn.textContent = L('influence.condom.btn_add');
  addBtn.disabled = availRooms.length === 0 || allHeroIds.length === 0;
  addBtn.onclick = () => {
    const rId = addRoomSel.value;
    if (!rId) return;
    if (!saveData.flags) saveData.flags = {};
    if (!saveData.flags.used_condoms || typeof saveData.flags.used_condoms !== 'object') {
      saveData.flags.used_condoms = {};
    }
    const curSlotIdx = Math.max(0, INFLUENCE_SLOT_KEYS.indexOf(String(saveData.slot || 'early')));
    saveData.flags.used_condoms[rId] = {
      actor: addActorSel.value || 'pc',
      day: Number(saveData.day) || 1,
      id: addHeroSel.value || allHeroIds[0],
      slot: curSlotIdx
    };
    notifyDataChanged();
  };

  addBar.append(addRoomSel, addHeroSel, addActorSel, addBtn);
  card.appendChild(addBar);

  if (roomIds.length === 0) {
    const empty = document.createElement('div');
    empty.style.color = '#7f849c';
    empty.textContent = L('influence.condom.empty');
    card.appendChild(empty);
    area.appendChild(card);
    return;
  }

  // 篩選與排序列
  const heroSet = new Map([["ALL", L('influence.condom.all_hero')]]);
  const actorSet = new Map([["ALL", L('influence.condom.all_actor')]]);
  const entries = roomIds.map(roomId => {
    const rec = usedCondomsObj[roomId] || {};
    if (rec.id) heroSet.set(rec.id, _getInfluenceActorOptionLabel(rec.id));
    if (rec.actor) actorSet.set(rec.actor, _getInfluenceActorOptionLabel(rec.actor));
    return { roomId, rec };
  });

  if (condomFilters.hero !== "ALL" && !heroSet.has(condomFilters.hero)) condomFilters.hero = "ALL";
  if (condomFilters.actor !== "ALL" && !actorSet.has(condomFilters.actor)) condomFilters.actor = "ALL";

  const fGrid = document.createElement('div');
  fGrid.style.cssText = 'display:grid; grid-template-columns:repeat(auto-fill, minmax(160px, 1fr)); gap:8px; background:#11111b; padding:10px; border-radius:6px; border:1px solid #313244; margin-bottom:10px;';
  fGrid.appendChild(_buildInfluenceFilterSelect(L('influence.condom.lbl_hero'), 'hero', heroSet, condomFilters));
  fGrid.appendChild(_buildInfluenceFilterSelect(L('influence.condom.lbl_actor'), 'actor', actorSet, condomFilters));
  fGrid.appendChild(_buildInfluenceFilterSelect(L('influence.condom.lbl_found'), 'found', new Map([
    ['ALL', L('influence.condom.found_all')],
    ['found', L('influence.condom.found_yes')],
    ['unfound', L('influence.condom.found_no')]
  ]), condomFilters));
  fGrid.appendChild(_buildInfluenceFilterSelect(L('influence.intel.lbl_sort'), 'sort', new Map([
    ['day_desc', L('influence.intel.sort_desc')],
    ['day_asc', L('influence.intel.sort_asc')]
  ]), condomFilters));
  card.appendChild(fGrid);

  const filtered = entries.filter(({ rec }) => {
    if (condomFilters.hero !== "ALL" && rec.id !== condomFilters.hero) return false;
    if (condomFilters.actor !== "ALL" && rec.actor !== condomFilters.actor) return false;
    const isFound = Boolean(rec.found);
    if (condomFilters.found === 'found' && !isFound) return false;
    if (condomFilters.found === 'unfound' && isFound) return false;
    return true;
  });

  filtered.sort((a, b) => {
    const da = Number(a.rec.day) || 0;
    const db = Number(b.rec.day) || 0;
    if (da !== db) return condomFilters.sort === 'day_asc' ? da - db : db - da;
    const sa = Number(a.rec.slot) || 0;
    const sb = Number(b.rec.slot) || 0;
    if (sa !== sb) return condomFilters.sort === 'day_asc' ? sa - sb : sb - sa;
    return a.roomId.localeCompare(b.roomId);
  });

  if (filtered.length === 0) {
    const noMatch = document.createElement('div');
    noMatch.style.color = '#7f849c';
    noMatch.textContent = L('influence.condom.empty_filtered');
    card.appendChild(noMatch);
  } else {
    const tblWrap = document.createElement('div');
    tblWrap.className = 'influence-table-wrap';
    const tbl = document.createElement('table');
    tbl.className = 'rel-table influence-table';
    tbl.innerHTML = `<thead><tr>
      <th>${escapeHtml(L('influence.condom.th_time'))}</th>
      <th>${escapeHtml(L('modal.intel.th_room'))}</th>
      <th>${escapeHtml(L('influence.condom.lbl_hero'))}</th>
      <th>${escapeHtml(L('influence.condom.lbl_actor'))}</th>
      <th>${escapeHtml(L('influence.condom.lbl_found'))}</th>
      <th>${escapeHtml(L('modal.intel.th_act'))}</th>
    </tr></thead>`;

    const tbody = document.createElement('tbody');
    filtered.forEach(({ roomId, rec }) => {
      const tr = document.createElement('tr');

      // 1) 時間 (Day + Slot)
      const tdTime = document.createElement('td');
      const timeWrap = document.createElement('div');
      timeWrap.style.cssText = 'display:inline-flex; align-items:center; gap:5px;';
      const dayLbl = document.createElement('span');
      dayLbl.style.color = 'var(--text-sub)';
      dayLbl.textContent = 'Day';
      const dayInp = document.createElement('input');
      dayInp.type = 'number';
      dayInp.min = '1';
      dayInp.className = 'w-num-sm';
      dayInp.value = String(rec.day ?? 1);
      dayInp.title = L('common.param_prefix', { param: `flags.used_condoms.${roomId}.day` });
      dayInp.onchange = (e) => {
        rec.day = Math.max(1, parseInt(e.target.value, 10) || 1);
        notifyDataChanged();
      };
      const slotSel = document.createElement('select');
      slotSel.style.width = 'auto';
      slotSel.title = L('common.param_prefix', { param: `flags.used_condoms.${roomId}.slot` });
      const curSlotNum = Number(rec.slot);
      INFLUENCE_SLOT_KEYS.forEach((sk, idx) => {
        const o = document.createElement('option');
        o.value = String(idx);
        o.textContent = L(`slot.${sk}`);
        if (curSlotNum === idx) o.selected = true;
        slotSel.appendChild(o);
      });
      slotSel.onchange = (e) => {
        rec.slot = parseInt(e.target.value, 10) || 0;
        notifyDataChanged();
      };
      timeWrap.append(dayLbl, dayInp, slotSel);
      tdTime.appendChild(timeWrap);

      // 2) 地點（點擊開啟地圖）
      const tdRoom = document.createElement('td');
      const roomLink = document.createElement('span');
      roomLink.className = 'char-link';
      roomLink.style.fontWeight = 'bold';
      roomLink.textContent = _formatInfluenceRoomFull(roomId);
      roomLink.title = `${L('ov.status.open_map_tip')} (${roomId})`;
      roomLink.onclick = () => {
        if (typeof openCharacterMapModal === 'function') openCharacterMapModal(roomId);
      };
      tdRoom.appendChild(roomLink);

      // 3) 女主角
      const tdHero = document.createElement('td');
      const hSel = document.createElement('select');
      hSel.style.width = 'auto';
      hSel.title = L('common.param_prefix', { param: `flags.used_condoms.${roomId}.id` });
      const hChoices = [...allHeroIds];
      if (rec.id && !hChoices.includes(rec.id)) hChoices.push(rec.id);
      hChoices.forEach(hk => {
        const o = document.createElement('option');
        o.value = hk;
        o.textContent = `🎀 ${getHeroineName(hk, true)}`;
        if (hk === rec.id) o.selected = true;
        hSel.appendChild(o);
      });
      hSel.onchange = (e) => { rec.id = e.target.value; notifyDataChanged(); };
      tdHero.appendChild(hSel);

      // 4) 男方
      const tdActor = document.createElement('td');
      const aSel = document.createElement('select');
      aSel.style.width = 'auto';
      aSel.title = L('common.param_prefix', { param: `flags.used_condoms.${roomId}.actor` });
      const aChoices = [...allMaleIds];
      if (rec.actor && !aChoices.includes(rec.actor)) aChoices.push(rec.actor);
      aChoices.forEach(aid => {
        const o = document.createElement('option');
        o.value = aid;
        o.textContent = _getInfluenceActorOptionLabel(aid);
        if (aid === rec.actor) o.selected = true;
        aSel.appendChild(o);
      });
      aSel.onchange = (e) => { rec.actor = e.target.value; notifyDataChanged(); };
      tdActor.appendChild(aSel);

      // 5) 發現狀態
      const tdFound = document.createElement('td');
      const foundLbl = document.createElement('label');
      foundLbl.style.cssText = 'display:inline-flex; align-items:center; justify-content:center; gap:5px; cursor:pointer; user-select:none;';
      foundLbl.title = L('common.param_prefix', { param: `flags.used_condoms.${roomId}.found` });
      const foundChk = document.createElement('input');
      foundChk.type = 'checkbox';
      foundChk.checked = Boolean(rec.found);
      foundChk.onchange = (e) => {
        if (e.target.checked) rec.found = true;
        else delete rec.found;
        notifyDataChanged();
      };
      const foundTxt = document.createElement('span');
      foundTxt.textContent = Boolean(rec.found) ? L('influence.condom.found_yes') : L('influence.condom.found_no');
      foundTxt.style.color = Boolean(rec.found) ? '#f9e2af' : 'var(--text-muted)';
      foundLbl.append(foundChk, foundTxt);
      tdFound.appendChild(foundLbl);

      // 6) 操作
      const tdAct = document.createElement('td');
      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'danger-btn';
      delBtn.textContent = L('common.btn_delete');
      delBtn.onclick = () => {
        if (saveData.flags?.used_condoms) {
          delete saveData.flags.used_condoms[roomId];
        }
        notifyDataChanged();
      };
      tdAct.appendChild(delBtn);

      tr.append(tdTime, tdRoom, tdHero, tdActor, tdFound, tdAct);
      tbody.appendChild(tr);
    });
    tbl.appendChild(tbody);
    tblWrap.appendChild(tbl);
    card.appendChild(tblWrap);
  }

  area.appendChild(card);
}

// ==========================================
// 子分頁 2：💊 用藥與薰香（第 3 層級切換：💉 施藥與薰香工坊 ⇄ 📜 紀錄與現場薰香）
// ==========================================
function renderDrugLogEditor(area) {
  if (!saveData?.pc) {
    area.innerHTML = `<div class="card">${L('common.need_save')}</div>`;
    return;
  }

  // 純瀏覽唯讀回退，絕不寫入空鍵
  const incenseObj = (saveData.flags?.incense && typeof saveData.flags.incense === 'object' && !Array.isArray(saveData.flags.incense))
    ? saveData.flags.incense
    : {};
  const incenseCount = Object.keys(incenseObj).length;
  const logs = Array.isArray(saveData.pc.drug_log) ? saveData.pc.drug_log : [];

  if (!['workshop', 'records'].includes(_drugActiveSubView)) {
    _drugActiveSubView = 'workshop';
  }

  // 第 3 層級左上切換列（對齊戰況排行／懷孕／住房／把柄庫）
  const viewBar = document.createElement('div');
  viewBar.className = 'chart-view-bar';
  const viewSeg = document.createElement('div');
  viewSeg.className = 'ov-seg-group chart-view-seg';
  [
    { id: 'workshop', label: L('influence.drug.tab_workshop') },
    { id: 'records',  label: L('influence.drug.tab_records', { n: logs.length + incenseCount }) }
  ].forEach(vd => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `ov-seg-btn ${_drugActiveSubView === vd.id ? 'active' : ''}`;
    b.textContent = vd.label;
    b.onclick = () => {
      _drugActiveSubView = vd.id;
      _drugWsFlashMsg = '';
      renderEditor();
    };
    viewSeg.appendChild(b);
  });
  viewBar.appendChild(viewSeg);
  area.appendChild(viewBar);

  if (_drugActiveSubView === 'workshop') {
    renderDrugWorkshopView(area);
    return;
  }

  // 視角 2：左 💊 用藥與薰香歷史（唯讀表格＋刪除）｜右 🕯️ 房間殘留薰香（純檢視＋移除）
  const splitGrid = document.createElement('div');
  splitGrid.className = 'drug-records-grid';

  const leftCol = document.createElement('div');
  leftCol.className = 'drug-split-col';
  renderDrugHistoryListCard(leftCol, logs);

  const rightCol = document.createElement('div');
  rightCol.className = 'drug-split-col';
  renderRoomIncenseReadOnlyCard(rightCol, incenseObj);

  splitGrid.append(leftCol, rightCol);
  area.appendChild(splitGrid);
}

// ------------------------------------------
// 視角 1：💉 施藥與薰香工坊（共用選擇器 ＋ 3 模式表單 ＋ 預覽卡獨立拆分）
// ------------------------------------------
function _buildDrugWsTargetPicker(selectedArr, onChange, ctx, { allowPc = true, showLiveStatus = true } = {}) {
  const { hKeys, mKeys } = ctx;
  const wrap = document.createElement('div');
  wrap.style.cssText = 'display:flex; flex-direction:column; gap:7px; width:100%;';

  const quickRow = document.createElement('div');
  quickRow.style.cssText = 'display:flex; gap:5px; flex-wrap:wrap;';
  const mkQBtn = (txt, fn) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'small-btn secondary';
    b.style.padding = '2px 7px';
    b.textContent = txt;
    b.onclick = fn;
    return b;
  };
  quickRow.appendChild(mkQBtn(L('influence.ws.q_all_heroes'), () => {
    const s = new Set(selectedArr);
    hKeys.forEach(k => s.add(k));
    onChange(Array.from(s));
  }));
  if (mKeys.length > 0) {
    quickRow.appendChild(mkQBtn(L('influence.ws.q_all_men'), () => {
      const s = new Set(selectedArr);
      mKeys.forEach(k => s.add(k));
      onChange(Array.from(s));
    }));
  }
  if (showLiveStatus) {
    quickRow.appendChild(mkQBtn(L('influence.ws.q_has_status'), () => {
      const list = [];
      const pool = allowPc ? ['pc', ...hKeys, ...mKeys] : [...hKeys, ...mKeys];
      pool.forEach(k => {
        if (typeof getCharacterActiveDrugBadges === 'function' && getCharacterActiveDrugBadges(k, saveData).length > 0) {
          list.push(k);
        }
      });
      onChange(list);
    }));
  }
  quickRow.appendChild(mkQBtn(L('influence.ws.q_clear'), () => onChange([])));
  wrap.appendChild(quickRow);

  const pills = document.createElement('div');
  pills.className = 'pill-group';
  const pool = allowPc ? ['pc', ...hKeys, ...mKeys] : [...hKeys, ...mKeys];
  const selSet = new Set(selectedArr);

  pool.forEach(charKey => {
    const p = document.createElement('button');
    p.type = 'button';
    p.className = `pill drug-ws-actor-pill ${selSet.has(charKey) ? 'selected' : ''}`;
    const badges = (showLiveStatus && typeof getCharacterActiveDrugBadges === 'function')
      ? getCharacterActiveDrugBadges(charKey, saveData)
      : [];
    const iconPrefix = charKey === 'pc' ? '👤 ' : (_isInfluenceHeroine(charKey) ? '🎀 ' : '🧑 ');
    const badgeIcons = badges.length > 0 ? ` ${badges.map(b => b.icon).join('')}` : '';
    p.textContent = `${iconPrefix}${_getInfluenceCleanActorName(charKey)}${badgeIcons}`;
    if (badges.length > 0) {
      p.title = badges.map(b => `${b.icon} ${L(b.labelKey)}`).join(' / ');
    }
    p.onclick = () => {
      const next = new Set(selectedArr);
      if (next.has(charKey)) next.delete(charKey);
      else next.add(charKey);
      onChange(Array.from(next));
    };
    pills.appendChild(p);
  });

  wrap.appendChild(pills);
  return wrap;
}

function _renderDrugWsApplyModeForm(formCard, st, ctx) {
  const { addWsField, allRooms, rerenderWs } = ctx;
  const modeHint = document.createElement('div');
  modeHint.className = 'hint';
  modeHint.textContent = L('influence.ws.hint_drug');
  formCard.appendChild(modeHint);

  const drugPills = document.createElement('div');
  drugPills.className = 'pill-group';
  [
    { id: 'aphro',    icon: '💗', label: L('item.aphro') },
    { id: 'ovul',     icon: '🥚', label: L('item.ovul') },
    { id: 'sleep',    icon: '💤', label: L('item.sleep') },
    { id: 'sedative', icon: '🧊', label: L('item.sedative') },
    { id: 'stamina',  icon: '🔥', label: L('item.stamina') }
  ].forEach(d => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `pill ${st.drugType === d.id ? 'selected' : ''}`;
    b.textContent = `${d.icon} ${d.label}`;
    b.onclick = () => { st.drugType = d.id; rerenderWs(); };
    drugPills.appendChild(b);
  });
  addWsField(L('influence.ws.lbl_drug_type'), drugPills, '', true);

  if (st.drugType === 'aphro') {
    const chk = document.createElement('input');
    chk.type = 'checkbox';
    chk.checked = st.aphroBoostLust;
    chk.onchange = (e) => { st.aphroBoostLust = e.target.checked; rerenderWs(); };
    addWsField(L('influence.ws.opt_aphro_lust'), chk, L('influence.ws.opt_aphro_lust_tip'));
  } else if (st.drugType === 'sleep') {
    const smWrap = document.createElement('div');
    smWrap.className = 'pill-group';
    [
      { id: 'instant', label: L('influence.ws.sleep_instant') },
      { id: 'nap',     label: L('influence.ws.sleep_nap') }
    ].forEach(opt => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `pill ${st.sleepMode === opt.id ? 'selected' : ''}`;
      b.textContent = opt.label;
      b.onclick = () => { st.sleepMode = opt.id; rerenderWs(); };
      smWrap.appendChild(b);
    });
    addWsField(L('influence.ws.lbl_sleep_mode'), smWrap, L('influence.ws.lbl_sleep_mode_tip'), true);
  }

  const allowPcForDrug = st.drugType === 'stamina';
  addWsField(
    L('influence.ws.lbl_targets', { n: st.targetIds.length }),
    _buildDrugWsTargetPicker(st.targetIds, (next) => { st.targetIds = next; rerenderWs(); }, ctx, { allowPc: allowPcForDrug, showLiveStatus: true }),
    '',
    true
  );

  const moveWrap = document.createElement('div');
  moveWrap.style.cssText = 'display:flex; flex-direction:column; gap:6px; width:100%;';
  const moveSel = document.createElement('select');
  moveSel.style.width = '100%';
  [
    { val: 'none',    txt: L('influence.ws.move_none') },
    { val: 'home',    txt: L('influence.ws.move_home') },
    { val: 'pc_room', txt: L('influence.ws.move_pc_room') },
    { val: 'custom',  txt: L('influence.ws.move_custom') }
  ].forEach(o => {
    const opt = document.createElement('option');
    opt.value = o.val;
    opt.textContent = o.txt;
    if (st.moveMode === o.val) opt.selected = true;
    moveSel.appendChild(opt);
  });
  moveSel.onchange = (e) => { st.moveMode = e.target.value; rerenderWs(); };
  moveWrap.appendChild(moveSel);

  if (st.moveMode === 'custom') {
    const rSel = document.createElement('select');
    rSel.style.width = '100%';
    allRooms.forEach(o => {
      const opt = document.createElement('option');
      opt.value = o.val;
      opt.textContent = o.label;
      if (o.val === st.customRoom) opt.selected = true;
      rSel.appendChild(opt);
    });
    rSel.onchange = (e) => { st.customRoom = e.target.value; rerenderWs(); };
    moveWrap.appendChild(rSel);
  }
  addWsField(L('influence.ws.lbl_move'), moveWrap, L('influence.ws.lbl_move_tip'), true);

  const logCtrl = document.createElement('div');
  logCtrl.style.cssText = 'display:flex; align-items:center; gap:8px; flex-wrap:wrap;';
  const logChk = document.createElement('input');
  logChk.type = 'checkbox';
  logChk.checked = st.writeDrugLog;
  logChk.onchange = (e) => { st.writeDrugLog = e.target.checked; rerenderWs(); };
  logCtrl.appendChild(logChk);
  if (st.writeDrugLog) {
    const viaSel = document.createElement('select');
    viaSel.style.width = 'auto';
    [
      { val: 'feed', txt: L('influence.drug.via_feed') },
      { val: 'meal', txt: L('influence.drug.via_meal') },
      { val: 'tea',  txt: L('influence.drug.via_tea') },
      { val: '',     txt: L('influence.drug.via_direct') }
    ].forEach(o => {
      const opt = document.createElement('option');
      opt.value = o.val;
      opt.textContent = o.txt;
      if (st.drugVia === o.val) opt.selected = true;
      viaSel.appendChild(opt);
    });
    viaSel.onchange = (e) => { st.drugVia = e.target.value; rerenderWs(); };
    logCtrl.appendChild(viaSel);
  }
  addWsField(L('influence.ws.opt_write_log'), logCtrl, L('influence.ws.opt_write_log_tip'));
}

function _renderDrugWsIncenseModeForm(formCard, st, ctx) {
  const { addWsField, allRooms, rerenderWs } = ctx;
  const modeHint = document.createElement('div');
  modeHint.className = 'hint';
  modeHint.textContent = L('influence.ws.hint_incense');
  formCard.appendChild(modeHint);

  const incPills = document.createElement('div');
  incPills.className = 'pill-group';
  [
    { id: 'aphro_incense', icon: '💗', label: _getIncenseItemLabel('aphro_incense') },
    { id: 'sleep_incense', icon: '💤', label: _getIncenseItemLabel('sleep_incense') }
  ].forEach(it => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `pill ${st.incenseItem === it.id ? 'selected' : ''}`;
    b.textContent = `${it.icon} ${it.label}`;
    b.onclick = () => { st.incenseItem = it.id; rerenderWs(); };
    incPills.appendChild(b);
  });
  addWsField(L('influence.ws.lbl_incense_type'), incPills, '', true);

  const roomSel = document.createElement('select');
  roomSel.style.width = '100%';
  allRooms.forEach(o => {
    const occ = (typeof _getRoomNonPcOccupants === 'function') ? _getRoomNonPcOccupants(o.val, saveData) : [];
    const hasInc = Boolean(saveData.flags?.incense?.[o.val]);
    const opt = document.createElement('option');
    opt.value = o.val;
    const suffix = [];
    if (occ.length > 0) suffix.push(L('influence.ws.room_occ_tag', { n: occ.length }));
    if (hasInc) suffix.push('🕯️');
    opt.textContent = suffix.length > 0 ? `${o.label} [${suffix.join(' ')}]` : o.label;
    if (o.val === st.roomId) opt.selected = true;
    roomSel.appendChild(opt);
  });
  roomSel.onchange = (e) => { st.roomId = e.target.value; rerenderWs(); };
  addWsField(L('influence.ws.lbl_target_room'), roomSel, '', true);

  const curOcc = (typeof _getRoomNonPcOccupants === 'function') ? _getRoomNonPcOccupants(st.roomId, saveData) : [];
  const occBar = document.createElement('div');
  occBar.className = 'drug-ws-occ-bar';
  const occLbl = document.createElement('span');
  occLbl.style.cssText = 'font-size:0.8em; color:var(--text-sub);';
  occLbl.textContent = L('influence.ws.cur_occupants', { n: curOcc.length });
  occBar.appendChild(occLbl);
  if (curOcc.length === 0) {
    const noneSp = document.createElement('span');
    noneSp.style.cssText = 'font-size:0.8em; color:var(--text-muted);';
    noneSp.textContent = L('common.none');
    occBar.appendChild(noneSp);
  } else {
    curOcc.forEach(k => {
      const chip = document.createElement('span');
      chip.className = 'mini-tag';
      chip.appendChild(_buildInfluenceActorBadgeEl(k));
      occBar.appendChild(chip);
    });
  }
  formCard.appendChild(occBar);

  const pullHeader = document.createElement('div');
  pullHeader.style.cssText = 'display:flex; justify-content:space-between; align-items:center; gap:8px; margin:8px 0 6px;';
  const pullLbl = document.createElement('span');
  pullLbl.style.cssText = 'font-size:0.82em; color:var(--text-sub);';
  pullLbl.textContent = L('influence.ws.lbl_pull_actors', { n: st.pullActorIds.length });
  const pullToggle = document.createElement('button');
  pullToggle.type = 'button';
  pullToggle.className = 'small-btn secondary';
  pullToggle.textContent = st.showPullPicker ? L('common.btn_collapse') : L('common.btn_expand');
  pullToggle.onclick = () => { st.showPullPicker = !st.showPullPicker; rerenderWs(); };
  pullHeader.append(pullLbl, pullToggle);
  formCard.appendChild(pullHeader);

  if (st.showPullPicker) {
    const pullBox = document.createElement('div');
    pullBox.style.cssText = 'background:#11111b; border:1px dashed #313244; border-radius:6px; padding:8px; margin-bottom:10px;';
    pullBox.appendChild(_buildDrugWsTargetPicker(st.pullActorIds, (next) => { st.pullActorIds = next; rerenderWs(); }, ctx, { allowPc: false, showLiveStatus: true }));
    formCard.appendChild(pullBox);
  }

  const effChk = document.createElement('input');
  effChk.type = 'checkbox';
  effChk.checked = st.applyToOccupants;
  effChk.onchange = (e) => { st.applyToOccupants = e.target.checked; rerenderWs(); };
  addWsField(L('influence.ws.opt_incense_apply'), effChk, L('influence.ws.opt_incense_apply_tip'));

  const logChk = document.createElement('input');
  logChk.type = 'checkbox';
  logChk.checked = st.writeDrugLog;
  logChk.onchange = (e) => { st.writeDrugLog = e.target.checked; rerenderWs(); };
  addWsField(L('influence.ws.opt_write_log'), logChk, L('influence.ws.opt_write_log_tip'));
}

function _renderDrugWsClearModeForm(formCard, st, ctx) {
  const { addWsField, rerenderWs } = ctx;
  const modeHint = document.createElement('div');
  modeHint.className = 'hint';
  modeHint.textContent = L('influence.ws.hint_clear');
  formCard.appendChild(modeHint);

  addWsField(
    L('influence.ws.lbl_targets', { n: st.targetIds.length }),
    _buildDrugWsTargetPicker(st.targetIds, (next) => { st.targetIds = next; rerenderWs(); }, ctx, { allowPc: true, showLiveStatus: true }),
    '',
    true
  );

  const clrPills = document.createElement('div');
  clrPills.className = 'pill-group';
  [
    { id: 'aphro',    icon: '💗', label: L('item.aphro') },
    { id: 'ovul',     icon: '🥚', label: L('item.ovul') },
    { id: 'sleep',    icon: '💤', label: L('stat.sleep_drug') },
    { id: 'nap',      icon: '😴', label: L('influence.ws.badge_nap') },
    { id: 'sedative', icon: '🧊', label: L('item.sedative') },
    { id: 'stamina',  icon: '🔥', label: L('item.stamina') }
  ].forEach(c => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `pill ${st.clearOpts[c.id] ? 'selected' : ''}`;
    b.textContent = `${c.icon} ${c.label}`;
    b.onclick = () => { st.clearOpts[c.id] = !st.clearOpts[c.id]; rerenderWs(); };
    clrPills.appendChild(b);
  });
  addWsField(L('influence.ws.lbl_clear_types'), clrPills, '', true);
}

function _renderDrugWsPreviewCard(st) {
  const rightCol = document.createElement('div');
  const previewCard = document.createElement('div');
  previewCard.className = 'card';
  previewCard.style.marginBottom = '0';

  const plan = (typeof buildDrugWorkshopPlan === 'function')
    ? buildDrugWorkshopPlan(st, saveData)
    : { valid: false, diffs: [], effects: [], warnings: [], actions: [], logEntries: [] };
  const totalChanges = plan.diffs.length + plan.logEntries.length;

  const pHead = document.createElement('h3');
  const pHeadSpan = document.createElement('span');
  pHeadSpan.textContent = L('scenario.preview.title');
  pHead.appendChild(pHeadSpan);
  const countBadge = document.createElement('span');
  countBadge.className = (plan.valid && totalChanges > 0) ? 'mini-tag info' : 'mini-tag';
  countBadge.textContent = (plan.valid && totalChanges > 0)
    ? L('scenario.preview.count', { n: totalChanges })
    : L('scenario.preview.none');
  pHead.appendChild(countBadge);
  previewCard.appendChild(pHead);

  if (plan.warnings.length > 0) {
    plan.warnings.forEach(w => {
      const wEl = document.createElement('div');
      wEl.className = 'hint';
      wEl.style.cssText = 'border-left:3px solid #f9e2af; color:#f9e2af;';
      wEl.textContent = w;
      previewCard.appendChild(wEl);
    });
  }

  if (!plan.valid) {
    if (plan.warnings.length === 0) {
      const emptyEl = document.createElement('div');
      emptyEl.className = 'hint';
      emptyEl.textContent = L('scenario.preview.already_match');
      previewCard.appendChild(emptyEl);
    }
  } else {
    if (plan.diffs.length > 0) {
      const diffGrid = document.createElement('div');
      diffGrid.className = 'bp-diff-grid';
      diffGrid.style.maxWidth = '100%';
      plan.diffs.forEach(d => {
        const item = document.createElement('div');
        item.className = 'bp-diff-item is-diff';
        const lblSpan = document.createElement('span');
        lblSpan.className = 'bp-lbl';
        lblSpan.textContent = d.label;
        if (d.tip) {
          lblSpan.title = d.tip;
          lblSpan.style.cursor = 'help';
        }
        const valWrap = document.createElement('span');
        const curSpan = document.createElement('span');
        curSpan.className = 'bp-cur';
        curSpan.textContent = d.cur;
        const nextSpan = document.createElement('span');
        nextSpan.className = 'bp-next';
        nextSpan.textContent = d.next;
        valWrap.append(curSpan, document.createTextNode(' ➔ '), nextSpan);
        item.append(lblSpan, valWrap);
        diffGrid.appendChild(item);
      });
      previewCard.appendChild(diffGrid);
    }

    if (plan.effects.length > 0) {
      const effList = document.createElement('ul');
      effList.className = 'macro-effects-list';
      effList.style.marginTop = '10px';
      plan.effects.forEach(txt => {
        const li = document.createElement('li');
        li.textContent = txt;
        effList.appendChild(li);
      });
      previewCard.appendChild(effList);
    }
  }

  const applyBar = document.createElement('div');
  applyBar.style.cssText = 'display:flex; justify-content:flex-end; align-items:center; gap:8px; margin-top:14px; padding-top:10px; border-top:1px dashed #313244;';
  const applyBtn = document.createElement('button');
  applyBtn.type = 'button';
  applyBtn.className = 'green-btn';
  applyBtn.disabled = !plan.valid;
  applyBtn.textContent = L('influence.ws.btn_apply');
  applyBtn.onclick = () => {
    if (!plan.valid || typeof applyDrugWorkshopPlan !== 'function') return;
    const opLabel = st.mode === 'place_incense'
      ? `${_getIncenseItemLabel(st.incenseItem)} · ${_formatInfluenceRoomShort(st.roomId)}`
      : (st.mode === 'clear_status' ? L('influence.ws.mode_clear') : L(`item.${st.drugType}`));
    if (applyDrugWorkshopPlan(st, opLabel)) {
      _drugWsFlashMsg = L('influence.ws.applied_msg', { name: opLabel });
      renderEditor();
    }
  };
  applyBar.appendChild(applyBtn);
  previewCard.appendChild(applyBar);

  rightCol.appendChild(previewCard);
  return rightCol;
}

function renderDrugWorkshopView(area) {
  const st = _drugWsState;
  const hKeys = (typeof getAllHeroineKeys === 'function')
    ? getAllHeroineKeys().filter(k => Boolean(saveData.heroines?.[k]))
    : Object.keys(saveData.heroines || {});
  const mKeys = (typeof getActiveManKeys === 'function')
    ? getActiveManKeys()
    : Object.keys(saveData.men || {}).filter(k => saveData.men[k] && !saveData.men[k].gone);
  const validActorSet = new Set(['pc', ...hKeys, ...mKeys]);

  st.targetIds = st.targetIds.filter(k => validActorSet.has(k));
  st.pullActorIds = st.pullActorIds.filter(k => k !== 'pc' && validActorSet.has(k));

  const allRooms = (typeof VERIFIED_OPTIONS !== 'undefined' && Array.isArray(VERIFIED_OPTIONS.map_location))
    ? VERIFIED_OPTIONS.map_location
    : [];
  if (allRooms.length > 0 && !allRooms.some(o => o.val === st.roomId)) {
    st.roomId = allRooms[0].val;
  }
  if (allRooms.length > 0 && !allRooms.some(o => o.val === st.customRoom)) {
    st.customRoom = allRooms[0].val;
  }

  const rerenderWs = () => {
    _drugWsFlashMsg = '';
    renderEditor();
  };

  if (_drugWsFlashMsg) {
    const okBar = document.createElement('div');
    okBar.className = 'macro-ok-banner';
    const msgSpan = document.createElement('span');
    msgSpan.textContent = _drugWsFlashMsg;
    const goRecBtn = document.createElement('button');
    goRecBtn.type = 'button';
    goRecBtn.className = 'small-btn secondary';
    goRecBtn.textContent = L('influence.ws.btn_go_records');
    goRecBtn.onclick = () => {
      _drugActiveSubView = 'records';
      _drugWsFlashMsg = '';
      renderEditor();
    };
    okBar.append(msgSpan, goRecBtn);
    area.appendChild(okBar);
  }

  const layout = document.createElement('div');
  layout.className = 'macro-layout';

  const leftCol = document.createElement('div');
  const formCard = document.createElement('div');
  formCard.className = 'card';
  formCard.style.marginBottom = '0';

  const fHead = document.createElement('h3');
  const fHeadSpan = document.createElement('span');
  fHeadSpan.textContent = L('influence.ws.title');
  fHead.appendChild(fHeadSpan);

  const headActs = document.createElement('div');
  headActs.style.cssText = 'display:flex; align-items:center; gap:6px; flex-wrap:wrap;';
  const hasUndo = typeof hasMacroUndo === 'function' && hasMacroUndo();
  const isDirty = typeof isMacroPostApplyDirty === 'function' && isMacroPostApplyDirty();
  const undoBtn = document.createElement('button');
  undoBtn.type = 'button';
  undoBtn.className = `small-btn ${hasUndo ? (isDirty ? 'danger-btn' : 'secondary') : 'secondary'}`;
  undoBtn.disabled = !hasUndo;
  const undoName = hasUndo && typeof getLastMacroUndoLabel === 'function' ? getLastMacroUndoLabel() : '';
  undoBtn.textContent = hasUndo
    ? L('scenario.btn_undo_named', { name: undoName })
    : L('scenario.btn_undo_empty');
  if (isDirty) undoBtn.title = L('scenario.undo_dirty_tip');
  undoBtn.onclick = async () => {
    if (!hasUndo) return;
    const cfMsg = isDirty
      ? L('scenario.confirm_undo_dirty', { name: undoName })
      : L('scenario.confirm_undo', { name: undoName });
    if (!(await showConfirmDialog(cfMsg, { danger: isDirty }))) return;
    if (typeof undoLastMacro === 'function') {
      undoLastMacro();
      _drugWsFlashMsg = '';
    }
  };
  headActs.appendChild(undoBtn);
  fHead.appendChild(headActs);
  formCard.appendChild(fHead);

  const modeBar = document.createElement('div');
  modeBar.className = 'pill-group drug-ws-mode-bar';
  [
    { id: 'apply_drug',    label: L('influence.ws.mode_drug') },
    { id: 'place_incense', label: L('influence.ws.mode_incense') },
    { id: 'clear_status',  label: L('influence.ws.mode_clear') }
  ].forEach(md => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `pill ${st.mode === md.id ? 'selected' : ''}`;
    b.textContent = md.label;
    b.onclick = () => {
      st.mode = md.id;
      rerenderWs();
    };
    modeBar.appendChild(b);
  });
  formCard.appendChild(modeBar);

  const addWsField = (label, ctrlEl, tip = '', isBlock = false) => {
    const row = document.createElement('div');
    row.className = isBlock ? 'field block-field' : 'field';
    const lbl = document.createElement('label');
    lbl.textContent = label;
    if (tip) lbl.title = tip;
    row.append(lbl, ctrlEl);
    formCard.appendChild(row);
  };

  const ctx = { hKeys, mKeys, allRooms, addWsField, rerenderWs };
  if (st.mode === 'apply_drug') {
    _renderDrugWsApplyModeForm(formCard, st, ctx);
  } else if (st.mode === 'place_incense') {
    _renderDrugWsIncenseModeForm(formCard, st, ctx);
  } else {
    _renderDrugWsClearModeForm(formCard, st, ctx);
  }

  leftCol.appendChild(formCard);
  layout.append(leftCol, _renderDrugWsPreviewCard(st));
  area.appendChild(layout);
}

// ------------------------------------------
// 視角 2 右欄：🕯️ 房間殘留薰香（純唯讀檢視 ＋ 移除／全部清空）
// ------------------------------------------
function renderRoomIncenseReadOnlyCard(area, incenseObj) {
  const roomIds = Object.keys(incenseObj);
  const card = document.createElement('div');
  card.className = 'card';
  card.style.marginBottom = '0';

  const h3 = document.createElement('h3');
  const hSpan = document.createElement('span');
  hSpan.textContent = L('influence.incense.title', { n: roomIds.length });
  hSpan.title = L('common.param_prefix', { param: 'flags.incense' });
  h3.appendChild(hSpan);

  if (roomIds.length > 0) {
    const clrBtn = document.createElement('button');
    clrBtn.type = 'button';
    clrBtn.className = 'danger-btn';
    clrBtn.textContent = L('influence.incense.btn_clear');
    clrBtn.onclick = async () => {
      if (await showConfirmDialog(L('influence.incense.confirm_clear', { n: roomIds.length }), { danger: true })) {
        if (saveData.flags) saveData.flags.incense = {};
        notifyDataChanged();
      }
    };
    h3.appendChild(clrBtn);
  }
  card.appendChild(h3);

  const hint = document.createElement('div');
  hint.className = 'hint';
  hint.textContent = L('influence.incense.hint');
  card.appendChild(hint);

  if (roomIds.length === 0) {
    const empty = document.createElement('div');
    empty.style.color = '#7f849c';
    empty.textContent = L('influence.incense.empty');
    card.appendChild(empty);
    area.appendChild(card);
    return;
  }

  const sep = (typeof window !== 'undefined' && window.CURRENT_LANG_CODE === 'en') ? ', ' : '、';
  const list = document.createElement('div');
  list.style.cssText = 'display:flex; flex-direction:column; gap:8px; max-height:560px; overflow-y:auto;';

  roomIds.sort().forEach(roomId => {
    const rec = incenseObj[roomId] || {};
    const parsedStamp = _parseIncenseStamp(rec.stamp);
    const hitArr = Array.isArray(rec.hit) ? rec.hit : [];
    const dosedArr = Array.isArray(rec.dosed) ? rec.dosed : [];
    const isSleep = rec.item === 'sleep_incense';

    const box = document.createElement('div');
    box.className = 'drug-ro-incense-card';

    const topRow = document.createElement('div');
    topRow.style.cssText = 'display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px;';

    const leftGrp = document.createElement('div');
    leftGrp.style.cssText = 'display:flex; align-items:center; flex-wrap:wrap; gap:7px;';

    const roomLink = document.createElement('span');
    roomLink.className = 'char-link';
    roomLink.style.fontWeight = 'bold';
    roomLink.textContent = `🕯️ ${_formatInfluenceRoomFull(roomId)}`;
    roomLink.title = `${L('ov.status.open_map_tip')} (${roomId})`;
    roomLink.onclick = () => {
      if (typeof openCharacterMapModal === 'function') openCharacterMapModal(roomId);
    };

    const itemBadge = document.createElement('span');
    itemBadge.className = `mini-tag ${isSleep ? 'info' : 'warn'}`;
    itemBadge.textContent = `${isSleep ? '💤' : '💗'} ${_getIncenseItemLabel(rec.item)}`;
    if (rec.item) itemBadge.title = L('common.param_prefix', { param: rec.item });

    const stampBadge = document.createElement('span');
    stampBadge.className = 'badge-day';
    stampBadge.textContent = `Day ${parsedStamp.day} · ${L(`slot.${parsedStamp.slot}`)}`;
    if (rec.stamp) stampBadge.title = L('common.param_prefix', { param: `stamp: ${rec.stamp}` });

    leftGrp.append(roomLink, itemBadge, stampBadge);

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'danger-btn';
    delBtn.textContent = L('common.btn_delete');
    delBtn.onclick = () => {
      if (saveData.flags?.incense) {
        delete saveData.flags.incense[roomId];
      }
      notifyDataChanged();
    };

    topRow.append(leftGrp, delBtn);
    box.appendChild(topRow);

    const buildReadOnlyList = (arr, labelKey, propName, color) => {
      const row = document.createElement('div');
      row.style.cssText = 'display:flex; align-items:baseline; flex-wrap:wrap; gap:4px; font-size:0.82em; color:var(--text-sub); border-top:1px dashed #2b2d42; padding-top:5px;';
      const lbl = document.createElement('strong');
      lbl.style.color = color;
      lbl.textContent = L(labelKey, { n: arr.length });
      lbl.title = L('common.param_prefix', { param: `flags.incense.${roomId}.${propName}` });
      row.appendChild(lbl);
      if (arr.length === 0) {
        const noneSp = document.createElement('span');
        noneSp.style.color = 'var(--text-muted)';
        noneSp.textContent = L('common.none');
        row.appendChild(noneSp);
      } else {
        arr.forEach((aid, i) => {
          if (i > 0) row.appendChild(document.createTextNode(sep));
          row.appendChild(_buildInfluenceActorBadgeEl(aid));
        });
      }
      return row;
    };

    box.appendChild(buildReadOnlyList(hitArr, 'influence.incense.lbl_hit', 'hit', '#89dceb'));
    box.appendChild(buildReadOnlyList(dosedArr, 'influence.incense.lbl_dosed', 'dosed', '#f38ba8'));
    list.appendChild(box);
  });

  card.appendChild(list);
  area.appendChild(card);
}

// ------------------------------------------
// 視角 2 左欄：💊 用藥與薰香使用歷史 (pc.drug_log) — 純唯讀篩選表格＋單筆／清空移除
// ------------------------------------------
function renderDrugHistoryListCard(area, logs) {
  const card = document.createElement('div');
  card.className = 'card';
  card.style.marginBottom = '0';

  const h3 = document.createElement('h3');
  const hSpan = document.createElement('span');
  hSpan.textContent = L('influence.drug.title', { n: logs.length });
  hSpan.title = L('common.param_prefix', { param: 'pc.drug_log' });
  h3.appendChild(hSpan);

  if (logs.length > 0) {
    const clrBtn = document.createElement('button');
    clrBtn.type = 'button';
    clrBtn.className = 'danger-btn';
    clrBtn.textContent = L('influence.drug.btn_clear');
    clrBtn.onclick = async () => {
      if (await showConfirmDialog(L('influence.drug.confirm_clear', { n: logs.length }), { danger: true })) {
        saveData.pc.drug_log = [];
        notifyDataChanged();
      }
    };
    h3.appendChild(clrBtn);
  }
  card.appendChild(h3);

  const drugLabelMap = new Map(VERIFIED_ITEMS.map(i => [i.id, i.label]));
  const resolveViaKey = (via) => {
    const s = String(via || '').trim();
    return s || '_direct';
  };
  const resolveViaLabel = (viaKey) => {
    if (viaKey === '_direct') return L('influence.drug.via_direct');
    const locKey = `influence.drug.via_${viaKey}`;
    const loc = L(locKey);
    return (loc && loc !== locKey) ? loc : viaKey;
  };

  if (logs.length === 0) {
    const empty = document.createElement('div');
    empty.style.color = '#7f849c';
    empty.textContent = L('influence.drug.empty');
    card.appendChild(empty);
  } else {
    const targetsSet = new Map([["ALL", L('influence.drug.all_target')]]);
    const drugsSet = new Map([["ALL", L('influence.drug.all_drug')]]);
    const viasSet = new Map([["ALL", L('influence.drug.all_via')]]);

    const entries = logs.map((item, origIdx) => {
      const targetId = String(item?.id || '');
      const drugId = String(item?.drug || '');
      const viaKey = resolveViaKey(item?.via);
      if (targetId) targetsSet.set(targetId, _getInfluenceActorOptionLabel(targetId));
      if (drugId) drugsSet.set(drugId, drugLabelMap.get(drugId) || drugId);
      viasSet.set(viaKey, resolveViaLabel(viaKey));
      return { item, origIdx, targetId, drugId, viaKey };
    });

    if (drugLogFilters.target !== "ALL" && !targetsSet.has(drugLogFilters.target)) drugLogFilters.target = "ALL";
    if (drugLogFilters.drug !== "ALL" && !drugsSet.has(drugLogFilters.drug)) drugLogFilters.drug = "ALL";
    if (drugLogFilters.via !== "ALL" && !viasSet.has(drugLogFilters.via)) drugLogFilters.via = "ALL";

    const fGrid = document.createElement('div');
    fGrid.style.cssText = 'display:grid; grid-template-columns:repeat(auto-fill, minmax(135px, 1fr)); gap:8px; background:#11111b; padding:10px; border-radius:6px; border:1px solid #313244; margin-bottom:10px;';
    fGrid.appendChild(_buildInfluenceFilterSelect(L('influence.drug.lbl_target'), "target", targetsSet, drugLogFilters));
    fGrid.appendChild(_buildInfluenceFilterSelect(L('influence.drug.lbl_drug'), "drug", drugsSet, drugLogFilters));
    fGrid.appendChild(_buildInfluenceFilterSelect(L('influence.drug.lbl_via'), "via", viasSet, drugLogFilters));
    fGrid.appendChild(_buildInfluenceFilterSelect(L('influence.intel.lbl_sort'), "sort", new Map([
      ["day_desc", L('influence.intel.sort_desc')],
      ["day_asc", L('influence.intel.sort_asc')]
    ]), drugLogFilters));
    card.appendChild(fGrid);

    const filtered = entries.filter(e => {
      if (drugLogFilters.target !== "ALL" && e.targetId !== drugLogFilters.target) return false;
      if (drugLogFilters.drug !== "ALL" && e.drugId !== drugLogFilters.drug) return false;
      if (drugLogFilters.via !== "ALL" && e.viaKey !== drugLogFilters.via) return false;
      return true;
    });

    filtered.sort((a, b) => {
      const da = Number(a.item?.day) || 0;
      const db = Number(b.item?.day) || 0;
      if (da !== db) return drugLogFilters.sort === 'day_asc' ? da - db : db - da;
      const sa = Number(a.item?.slot) || 0;
      const sb = Number(b.item?.slot) || 0;
      if (sa !== sb) return drugLogFilters.sort === 'day_asc' ? sa - sb : sb - sa;
      return drugLogFilters.sort === 'day_asc' ? a.origIdx - b.origIdx : b.origIdx - a.origIdx;
    });

    if (filtered.length === 0) {
      const noMatch = document.createElement('div');
      noMatch.style.color = '#7f849c';
      noMatch.textContent = L('influence.drug.empty_filtered');
      card.appendChild(noMatch);
    } else {
      const tblWrap = document.createElement('div');
      tblWrap.className = 'influence-table-wrap';
      const tbl = document.createElement('table');
      tbl.className = 'rel-table influence-table';
      tbl.innerHTML = `<thead><tr>
        <th>${escapeHtml(L('influence.drug.th_time'))}</th>
        <th>${escapeHtml(L('influence.drug.th_target'))}</th>
        <th>${escapeHtml(L('influence.drug.th_drug'))}</th>
        <th>${escapeHtml(L('influence.drug.th_via'))}</th>
        <th>${escapeHtml(L('modal.intel.th_act'))}</th>
      </tr></thead>`;

      const tbody = document.createElement('tbody');
      filtered.forEach(({ item, viaKey }) => {
        const tr = document.createElement('tr');

        const tdTime = document.createElement('td');
        const slotTxt = _formatInfluenceSlotLabel(item.slot);
        tdTime.innerHTML = `<span class="badge-day">Day ${escapeHtml(item.day ?? '?')} · ${escapeHtml(slotTxt)}</span>`;

        const tdTarget = document.createElement('td');
        tdTarget.appendChild(_buildInfluenceActorBadgeEl(item.id));

        const tdDrug = document.createElement('td');
        const drugCode = document.createElement('code');
        drugCode.textContent = drugLabelMap.get(item.drug) || item.drug || L('influence.drug.unknown');
        if (item.drug) drugCode.title = L('common.param_prefix', { param: item.drug });
        tdDrug.appendChild(drugCode);

        const tdVia = document.createElement('td');
        tdVia.textContent = resolveViaLabel(viaKey);
        if (item.via) tdVia.title = L('common.param_prefix', { param: item.via });

        const tdAct = document.createElement('td');
        const del = document.createElement('button');
        del.type = 'button';
        del.className = 'danger-btn';
        del.textContent = L('common.btn_delete');
        del.onclick = () => {
          const curIdx = logs.indexOf(item);
          if (curIdx >= 0) logs.splice(curIdx, 1);
          notifyDataChanged();
        };
        tdAct.appendChild(del);

        tr.append(tdTime, tdTarget, tdDrug, tdVia, tdAct);
        tbody.appendChild(tr);
      });
      tbl.appendChild(tbody);
      tblWrap.appendChild(tbl);
      card.appendChild(tblWrap);
    }
  }
  area.appendChild(card);
}


// ==========================================
// v4.11.10：「“和他可以” 出借許可矩陣」（heroines.<h>.sides.pc.man_ok）
// ==========================================
function renderManOkManager(area) {
  if (!saveData?.heroines) {
    area.innerHTML = `<div class="card">${L('common.need_save')}</div>`;
    return;
  }

  const heroKeys = (typeof getAllHeroineKeys === 'function')
    ? getAllHeroineKeys()
    : Object.keys(saveData.heroines || {});
  const manKeys = (typeof getActiveManKeys === 'function')
    ? getActiveManKeys()
    : Object.keys(saveData.men || {}).filter(k => !saveData.men[k]?.gone);

  const card = document.createElement('div');
  card.className = 'card';

  const h3 = document.createElement('h3');
  const hSpan = document.createElement('span');
  hSpan.textContent = _infL('influence.man_ok.title', '🤝 「和他可以」出借許可矩陣');
  hSpan.title = L('common.param_prefix', { param: 'heroines.<hero>.sides.pc.man_ok' });
  h3.appendChild(hSpan);

  const topActs = document.createElement('div');
  topActs.style.cssText = 'display:inline-flex; gap:6px; flex-wrap:wrap;';
  const totalOn = (typeof countTotalManOkPermissions === 'function') ? countTotalManOkPermissions(saveData) : 0;

  if (totalOn > 0) {
    const clrAllBtn = document.createElement('button');
    clrAllBtn.type = 'button';
    clrAllBtn.className = 'danger-btn';
    clrAllBtn.textContent = _infL('influence.man_ok.btn_clear_all', '🗑️ 全部設為不允許 ({n})', { n: totalOn });
    clrAllBtn.onclick = async () => {
      if (!(await showConfirmDialog(_infL('influence.man_ok.confirm_clear_all', '確定要清除全部 {n} 條「和他可以」出借許可設定嗎？', { n: totalOn }), { danger: true }))) return;
      heroKeys.forEach(hk => {
        const map = saveData.heroines?.[hk]?.sides?.pc?.man_ok;
        if (map && typeof map === 'object') {
          Object.keys(map).forEach(mk => {
            if (typeof setHeroineManOkLevel === 'function') {
              setHeroineManOkLevel(saveData, initialSaveData, hk, mk, '');
            } else {
              delete map[mk];
            }
          });
        }
      });
      notifyDataChanged();
    };
    topActs.appendChild(clrAllBtn);
  }
  h3.appendChild(topActs);
  card.appendChild(h3);

  const hint = document.createElement('div');
  hint.className = 'hint';
  hint.textContent = _infL(
    'influence.man_ok.hint',
    '💡 對應遊戲內印象操縱「“和他可以”」設定：為每位女主角分別決定允許哪位房客做到哪一步（只到用嘴 / 戴套 / 全部）；與允許的房客上床不算出軌。設為「不允許」會保持零鍵不汙染存檔。'
  );
  card.appendChild(hint);

  if (manKeys.length === 0) {
    const emp = document.createElement('div');
    emp.style.color = '#7f849c';
    emp.textContent = L('ov.samesex.men_empty');
    card.appendChild(emp);
    area.appendChild(card);
    return;
  }

  const levelSpecs = [
    { val: '',       label: _infL('influence.man_ok.lv_none',   '不允許') },
    { val: 'oral',   label: _infL('influence.man_ok.lv_oral',   '只到用嘴') },
    { val: 'condom', label: _infL('influence.man_ok.lv_condom', '戴套') },
    { val: 'all',    label: _infL('influence.man_ok.lv_all',    '全部') }
  ];

  const tblWrap = document.createElement('div');
  tblWrap.className = 'influence-table-wrap';
  const tbl = document.createElement('table');
  tbl.className = 'rel-table man-ok-matrix-table';

  const thead = document.createElement('thead');
  const headTr = document.createElement('tr');
  const thHero = document.createElement('th');
  thHero.textContent = L('ov.rel_matrix.th_hero');
  headTr.appendChild(thHero);

  manKeys.forEach(mk => {
    const th = document.createElement('th');
    const mName = saveData.men?.[mk]?.name || mk;
    th.innerHTML = `<span class="char-link" role="button" tabindex="0" data-jump-char="man:${escapeHtml(mk)}">🧑 ${escapeHtml(mName)}</span>`;
    headTr.appendChild(th);
  });

  const thStat = document.createElement('th');
  thStat.textContent = _infL('influence.man_ok.th_status', '出借狀態與快捷');
  headTr.appendChild(thStat);
  thead.appendChild(headTr);
  tbl.appendChild(thead);

  const tbody = document.createElement('tbody');
  heroKeys.forEach(hk => {
    const h = saveData.heroines?.[hk];
    if (!h) return;
    const tr = document.createElement('tr');

    const tdHero = document.createElement('td');
    tdHero.className = 'man-ok-hero-cell';
    const relPc = h.sides?.pc?.relation || 'stranger';
    const relLbl = (typeof REL_LABELS !== 'undefined' && REL_LABELS[relPc]) ? REL_LABELS[relPc] : relPc;
    const heroLink = (typeof getHeroNameLinkHtml === 'function')
      ? getHeroNameLinkHtml(hk, false)
      : `<span class="char-link" role="button" tabindex="0" data-jump-char="hero:${escapeHtml(hk)}">${escapeHtml(getHeroineName(hk, true))}</span>`;
    tdHero.innerHTML = `<div>🎀 ${heroLink}</div><div style="font-size:0.75em; color:var(--text-muted); margin-top:2px;">${escapeHtml(relLbl)}</div>`;
    tr.appendChild(tdHero);

    manKeys.forEach(mk => {
      const td = document.createElement('td');
      const curLv = (typeof getHeroineManOkLevel === 'function')
        ? getHeroineManOkLevel(saveData, hk, mk)
        : (h.sides?.pc?.man_ok?.[mk] || '');
      const initLv = (typeof getHeroineManOkLevel === 'function' && typeof initialSaveData !== 'undefined')
        ? getHeroineManOkLevel(initialSaveData, hk, mk)
        : '';

      const pGroup = document.createElement('div');
      pGroup.className = 'pill-group man-ok-pills';

      levelSpecs.forEach(sp => {
        const pill = document.createElement('span');
        const isSel = curLv === sp.val;
        pill.className = `pill${isSel ? ' selected' : ''}${sp.val && isSel ? ` is-lv-${sp.val}` : ''}`;
        pill.textContent = sp.label;
        pill.title = sp.val ? `sides.pc.man_ok.${mk} = "${sp.val}"` : `sides.pc.man_ok.${mk}: ${sp.label}`;
        pill.onclick = () => {
          if (curLv === sp.val) return;
          if (typeof setHeroineManOkLevel === 'function') {
            setHeroineManOkLevel(saveData, initialSaveData, hk, mk, sp.val);
          }
          notifyDataChanged();
        };
        pGroup.appendChild(pill);
      });

      if (curLv && !levelSpecs.some(s => s.val === curLv)) {
        const rawP = document.createElement('span');
        rawP.className = 'pill selected';
        rawP.style.borderStyle = 'dashed';
        rawP.textContent = L('common.raw_val', { val: curLv });
        pGroup.appendChild(rawP);
      }

      if (curLv !== initLv) {
        const revBtn = document.createElement('button');
        revBtn.type = 'button';
        revBtn.className = 'revert-btn';
        revBtn.textContent = '↺';
        revBtn.title = L('common.revert_to', { val: initLv || levelSpecs[0].label });
        revBtn.onclick = () => {
          if (typeof setHeroineManOkLevel === 'function') {
            setHeroineManOkLevel(saveData, initialSaveData, hk, mk, initLv);
          }
          notifyDataChanged();
        };
        pGroup.appendChild(revBtn);
      }

      td.appendChild(pGroup);
      tr.appendChild(td);
    });

    const tdStat = document.createElement('td');
    const stWrap = document.createElement('div');
    stWrap.className = 'man-ok-status-col';

    const quickRow = document.createElement('div');
    quickRow.style.cssText = 'display:inline-flex; gap:4px; flex-wrap:wrap; justify-content:center;';
    [
      { lv: '',       lbl: _infL('influence.man_ok.q_none',   '全關') },
      { lv: 'condom', lbl: _infL('influence.man_ok.q_condom', '全戴套') },
      { lv: 'all',    lbl: _infL('influence.man_ok.q_all',    '全允許') }
    ].forEach(q => {
      const qb = document.createElement('button');
      qb.type = 'button';
      qb.className = 'small-btn secondary';
      qb.style.cssText = 'padding:2px 6px; font-size:0.74em;';
      qb.textContent = q.lbl;
      qb.onclick = () => {
        manKeys.forEach(mk => {
          if (typeof setHeroineManOkLevel === 'function') {
            setHeroineManOkLevel(saveData, initialSaveData, hk, mk, q.lv);
          }
        });
        notifyDataChanged();
      };
      quickRow.appendChild(qb);
    });
    stWrap.appendChild(quickRow);

    const badgeRow = document.createElement('div');
    badgeRow.style.cssText = 'display:inline-flex; gap:4px; flex-wrap:wrap; justify-content:center; margin-top:4px;';
    if (Number(h.loan_accepted) > 0) {
      const accTag = document.createElement('span');
      accTag.className = 'mini-tag info';
      accTag.textContent = _infL('influence.man_ok.badge_accepted', '接受 {n} 次', { n: h.loan_accepted });
      accTag.title = L('common.param_prefix', { param: 'loan_accepted' });
      badgeRow.appendChild(accTag);
    }
    if (h.sent_to_man && typeof h.sent_to_man === 'object' && h.sent_to_man.man) {
      const sObj = h.sent_to_man;
      const mShort = saveData.men?.[sObj.man]?.name || sObj.man;
      const sTag = document.createElement('span');
      sTag.className = sObj.broken ? 'mini-tag warn' : 'mini-tag';
      sTag.textContent = _infL('influence.man_ok.badge_sent', '派往 {man} ({lv})', { man: mShort, lv: sObj.level || '?' });
      sTag.title = `sent_to_man: ${JSON.stringify(sObj)}`;
      badgeRow.appendChild(sTag);
    }
    if (h.loan_broken && typeof h.loan_broken === 'object' && h.loan_broken.man) {
      const bObj = h.loan_broken;
      const mShort = saveData.men?.[bObj.man]?.name || bObj.man;
      const bBtn = document.createElement('button');
      bBtn.type = 'button';
      bBtn.className = 'small-btn danger-btn';
      bBtn.style.cssText = 'padding:1px 6px; font-size:0.74em;';
      bBtn.textContent = _infL('influence.man_ok.badge_broken', '⚠️ 破戒 ({man}) ✕', { man: mShort });
      bBtn.title = _infL('influence.man_ok.clear_broken_tip', '點擊清除此女角的出借破戒紀錄 (loan_broken)');
      bBtn.onclick = () => {
        delete h.loan_broken;
        if (h.sent_to_man && typeof h.sent_to_man === 'object' && h.sent_to_man.broken) {
          delete h.sent_to_man.broken;
        }
        notifyDataChanged();
      };
      badgeRow.appendChild(bBtn);
    }
    if (badgeRow.childNodes.length > 0) stWrap.appendChild(badgeRow);

    tdStat.appendChild(stWrap);
    tr.appendChild(tdStat);
    tbody.appendChild(tr);
  });

  tbl.appendChild(tbody);
  tblWrap.appendChild(tbl);
  card.appendChild(tblWrap);
  area.appendChild(card);
}
