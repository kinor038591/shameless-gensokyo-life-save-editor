// === 主分頁「🎛️ 人設與招募」（tab_recruits.js）：🏢 職業介紹所待招募候選人精簡對比表與組合紀錄 ===

let selectedRosterId = '';

const RECRUIT_ROSTER_STORAGE_KEY = 'sgl_editor_recruit_rosters';
const RECRUIT_INIT_IDX_META = new WeakMap();
let _recruitsInitBoundSaveRef = null;

if (typeof registerSessionResetHook === 'function') {
  registerSessionResetHook(() => {
    _recruitsInitBoundSaveRef = null;
  });
}

// B4-BUG-08：僅在實際新增／載入候選人時才建立 saveData.flags.recruits，避免純瀏覽汙染乾淨 Save v52 存檔
function ensureRecruitsList() {
  if (!saveData.flags || typeof saveData.flags !== 'object') saveData.flags = {};
  if (!saveData.flags.recruits || typeof saveData.flags.recruits !== 'object') {
    saveData.flags.recruits = { day: Number(saveData.day) || 1, men: [] };
  }
  if (!Array.isArray(saveData.flags.recruits.men)) saveData.flags.recruits.men = [];
  return saveData.flags.recruits.men;
}

// 當名單清空且原檔未存在 flags.recruits 時自動剪枝，避免殘留空父鍵汙染存檔
function pruneRecruitsIfEmpty() {
  if (!saveData?.flags?.recruits || typeof saveData.flags.recruits !== 'object') return;
  const men = saveData.flags.recruits.men;
  if (Array.isArray(men) && men.length === 0) {
    if (initialSaveData?.flags?.recruits === undefined) {
      delete saveData.flags.recruits;
      if (
        initialSaveData?.flags === undefined &&
        saveData.flags &&
        typeof saveData.flags === 'object' &&
        Object.keys(saveData.flags).length === 0
      ) {
        delete saveData.flags;
      }
    }
  }
}

function loadRecruitRosters() {
  try {
    const raw = localStorage.getItem(RECRUIT_ROSTER_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (_) {
    return [];
  }
}

function saveRecruitRosters(list) {
  try {
    localStorage.setItem(RECRUIT_ROSTER_STORAGE_KEY, JSON.stringify(list));
    return { ok: true };
  } catch (err) {
    return { ok: false, reason: err?.name || err?.message || 'StorageError' };
  }
}

function getRecruitNameCollisions(cand, idx, recList) {
  if (typeof getActorNameCollisions === 'function') {
    return getActorNameCollisions(cand?.name, {
      excludeRecruitIdx: idx,
      excludeRecruitObj: cand,
      recruitList: recList
    });
  }
  const name = (cand?.name || '').trim();
  if (!name) return [];
  const hits = [];
  if (saveData?.pc?.name === name) hits.push(L('recruit.dup_pc'));
  Object.values(saveData?.men || {}).forEach(m => {
    if (m?.name === name) hits.push(L('recruit.dup_man', { name: m.name }));
  });
  recList.forEach((r, i) => {
    if (i !== idx && r?.name === name) hits.push(L('recruit.dup_cand', { idx: i + 1 }));
  });
  return hits;
}

// 載入舊組合紀錄時單向轉譯至現行結構（濾除 futanari 與舊素質、補齊 6 軸）
function sanitizeRecruitCandidateV14(raw) {
  const clone = JSON.parse(JSON.stringify(raw || {}));
  const legacyTalents = [];
  if (typeof LEGACY_REMOVED_MEN_TALENT_IDS !== 'undefined') {
    LEGACY_REMOVED_MEN_TALENT_IDS.forEach(oldId => {
      if (clone[oldId]) legacyTalents.push(oldId);
      delete clone[oldId];
    });
  }
  if (clone.pattern === 'futanari') clone.pattern = 'femboy';
  if (typeof resolveManAxesV14 === 'function') {
    clone.axes = resolveManAxesV14(clone.axes, null, legacyTalents);
  } else if (!clone.axes) {
    clone.axes = { taste_trait: 'quiet', taste_scene: 'lonely', approach: 'court', keep: 'harem', stance: 'normal', roughness: 'normal' };
  }
  return clone;
}

async function applyRosterToRecruits(roster, mode) {
  if (!roster || !Array.isArray(roster.members) || roster.members.length === 0) return;
  const recList = ensureRecruitsList();

  const baseUsed = new Set([
    saveData?.pc?.name,
    ...Object.values(saveData?.men || {}).map(m => m?.name),
    ...(mode === 'append' ? recList.map(r => r?.name) : [])
  ].filter(Boolean));

  // 偵測撞名（含外部既有角色與組合內部重複）
  const seenInIncoming = new Set();
  const collidingIndices = [];
  const collidingNames = [];
  roster.members.forEach((m, i) => {
    const nm = (m?.name || '').trim();
    if (nm && (baseUsed.has(nm) || seenInIncoming.has(nm))) {
      collidingIndices.push(i);
      if (!collidingNames.includes(nm)) collidingNames.push(nm);
    }
    if (nm) seenInIncoming.add(nm);
  });

  let autoRename = false;
  if (collidingIndices.length > 0) {
    autoRename = await showConfirmDialog(L('recruit.roster_dup_confirm', {
      n: collidingIndices.length,
      names: collidingNames.join('、')
    }));
  }

  if (mode === 'replace') recList.length = 0;

  const collidingSet = new Set(collidingIndices);
  const availArchSet = new Set((typeof getAvailableRecruitArchetypeKeys === 'function') ? getAvailableRecruitArchetypeKeys() : []);
  roster.members.forEach((rawM, i) => {
    const clone = sanitizeRecruitCandidateV14(rawM);
    const archKey = clone._arch || null;
    delete clone._arch;

    if (autoRename && collidingSet.has(i)) {
      clone.name = pickRandomRecruitName(recList);
    }
    if (archKey && (archKey === 'chaos' || availArchSet.has(archKey)) && typeof RECRUIT_ARCHETYPE_META !== 'undefined') {
      RECRUIT_ARCHETYPE_META.set(clone, archKey);
    }
    recList.push(clone);
  });

  notifyDataChanged();
}

function renderRecruitsEditor(area) {
  // B4-BUG-08：唯讀讀取，不在純瀏覽時寫入 flags.recruits
  const hasRecruitsArr = Array.isArray(saveData.flags?.recruits?.men);
  const recList = hasRecruitsArr ? saveData.flags.recruits.men : [];
  const initRecList = Array.isArray(initialSaveData?.flags?.recruits?.men) ? initialSaveData.flags.recruits.men : null;
  if (_recruitsInitBoundSaveRef !== saveData) {
    if (hasRecruitsArr && initRecList) {
      recList.forEach((c, i) => {
        if (c && typeof c === 'object' && i < initRecList.length) {
          RECRUIT_INIT_IDX_META.set(c, i);
        }
      });
    }
    _recruitsInitBoundSaveRef = saveData;
  }

  // 頂部精簡控制卡（名單層級操作、組合紀錄與水平捲動定位點）
  const topCard = document.createElement('div');
  topCard.className = 'card recruit-top-card';

  const topHead = document.createElement('div');
  topHead.className = 'recruit-top-head';

  const titleWrap = document.createElement('div');
  titleWrap.className = 'recruit-top-title-wrap';
  const h3 = document.createElement('h3');
  h3.textContent = L('recruit.title', { n: recList.length });
  const hint = document.createElement('span');
  hint.className = 'recruit-top-hint';
  hint.textContent = L('recruit.hint');
  titleWrap.append(h3, hint);

  const scrollAnchor = document.createElement('div');
  scrollAnchor.className = 'recruit-scroll-anchor';

  topHead.append(titleWrap, scrollAnchor);
  topCard.appendChild(topHead);

  // 第一排：名單控制列（新增預設候選人 + 名單日期／對齊今日 + 清空名單）
  const ctrlBar = document.createElement('div');
  ctrlBar.className = 'recruit-ctrl-bar';

  const addBtn = document.createElement('button');
  addBtn.type = 'button';
  addBtn.textContent = L('recruit.btn_add');
  addBtn.onclick = () => {
    const targetList = ensureRecruitsList();
    const newProfile = generateRecruitProfile('random_archetype', {
      name: pickRandomRecruitName(targetList)
    });
    targetList.push(newProfile);
    notifyDataChanged();
  };
  ctrlBar.appendChild(addBtn);

  const ctrlSep1 = document.createElement('span');
  ctrlSep1.className = 'recruit-bar-sep';
  ctrlSep1.textContent = '|';
  ctrlBar.appendChild(ctrlSep1);

  // 名單日期（flags.recruits.day）唯讀顯示，修改時才懶建立
  const todayVal = Number(saveData.day) || 1;
  const curRecDay = saveData.flags?.recruits?.day;
  const initRecDay = initialSaveData?.flags?.recruits?.day;
  const hasDayDiff = (initRecDay !== undefined)
    ? (curRecDay !== initRecDay)
    : (curRecDay !== undefined);

  const dayCtrl = document.createElement('div');
  dayCtrl.className = 'recruit-day-ctrl';

  const dayLbl = document.createElement('span');
  dayLbl.className = 'recruit-day-lbl';
  dayLbl.textContent = L('recruit.lbl_day');
  dayLbl.title = L('recruit.day_tip');
  dayCtrl.appendChild(dayLbl);

  if (hasDayDiff) {
    const dayRevBtn = document.createElement('button');
    dayRevBtn.type = 'button';
    dayRevBtn.className = 'revert-btn';
    dayRevBtn.title = L('common.revert_to', { val: initRecDay !== undefined ? initRecDay : L('common.none') });
    dayRevBtn.textContent = '↺';
    dayRevBtn.onclick = () => {
      if (initRecDay !== undefined) {
        ensureRecruitsList();
        saveData.flags.recruits.day = structuredClone(initRecDay);
      } else if (saveData.flags?.recruits && typeof saveData.flags.recruits === 'object') {
        delete saveData.flags.recruits.day;
        pruneRecruitsIfEmpty();
      }
      notifyDataChanged();
    };
    dayCtrl.appendChild(dayRevBtn);
  }

  const dayInp = document.createElement('input');
  dayInp.type = 'number';
  dayInp.min = '1';
  dayInp.value = (curRecDay !== undefined && curRecDay !== null) ? String(curRecDay) : '';
  dayInp.placeholder = String(todayVal);
  dayInp.title = L('recruit.day_tip');
  dayInp.onchange = (e) => {
    const raw = String(e.target.value || '').trim();
    if (!raw) {
      if (saveData.flags?.recruits && typeof saveData.flags.recruits === 'object') {
        delete saveData.flags.recruits.day;
        pruneRecruitsIfEmpty();
      }
    } else {
      ensureRecruitsList();
      saveData.flags.recruits.day = Math.max(1, parseInt(raw, 10) || 1);
    }
    notifyDataChanged();
  };
  dayCtrl.appendChild(dayInp);

  const syncDayBtn = document.createElement('button');
  syncDayBtn.type = 'button';
  syncDayBtn.className = 'small-btn secondary';
  syncDayBtn.textContent = L('recruit.btn_sync_day');
  syncDayBtn.disabled = (curRecDay !== undefined && Number(curRecDay) === todayVal);
  syncDayBtn.onclick = () => {
    ensureRecruitsList();
    saveData.flags.recruits.day = todayVal;
    notifyDataChanged();
  };
  dayCtrl.appendChild(syncDayBtn);
  ctrlBar.appendChild(dayCtrl);

  const ctrlSep2 = document.createElement('span');
  ctrlSep2.className = 'recruit-bar-sep';
  ctrlSep2.textContent = '|';
  ctrlBar.appendChild(ctrlSep2);

  const clearAllBtn = document.createElement('button');
  clearAllBtn.type = 'button';
  clearAllBtn.className = 'danger-btn';
  clearAllBtn.textContent = L('recruit.btn_clear_all');
  clearAllBtn.disabled = recList.length === 0;
  clearAllBtn.onclick = async () => {
    if (recList.length === 0) return;
    if (!(await showConfirmDialog(L('recruit.confirm_clear_all', { n: recList.length }), { danger: true }))) return;
    recList.length = 0;
    pruneRecruitsIfEmpty();
    notifyDataChanged();
  };
  ctrlBar.appendChild(clearAllBtn);
  topCard.appendChild(ctrlBar);

  // 第二排：組合紀錄列（儲存／讀取／追加／刪除／備份匯出匯入）
  const rosters = loadRecruitRosters();
  if (selectedRosterId && !rosters.some(r => r.id === selectedRosterId)) {
    selectedRosterId = rosters[0]?.id || '';
  } else if (!selectedRosterId && rosters.length > 0) {
    selectedRosterId = rosters[0].id;
  }

  const rosterBar = document.createElement('div');
  rosterBar.className = 'recruit-roster-bar';

  const rosterNameInp = document.createElement('input');
  rosterNameInp.type = 'text';
  rosterNameInp.placeholder = L('recruit.roster_name_ph');
  rosterNameInp.style.cssText = 'width:160px; padding:4px 8px;';

  const saveRosterBtn = document.createElement('button');
  saveRosterBtn.type = 'button';
  saveRosterBtn.className = 'small-btn secondary';
  saveRosterBtn.textContent = L('recruit.roster_save');
  saveRosterBtn.onclick = async () => {
    if (recList.length === 0) {
      showToast(L('recruit.roster_empty_save'), { type: 'warn' });
      return;
    }
    const list = loadRecruitRosters();
    const defaultName = L('recruit.roster_default_name', { idx: list.length + 1, n: recList.length });
    const name = (rosterNameInp.value || '').trim() || defaultName;
    const members = recList.map(c => {
      const copy = JSON.parse(JSON.stringify(c));
      const arch = typeof RECRUIT_ARCHETYPE_META !== 'undefined' ? RECRUIT_ARCHETYPE_META.get(c) : null;
      if (arch) copy._arch = arch;
      return copy;
    });

    const existIdx = list.findIndex(r => r.name === name);
    if (existIdx >= 0) {
      if (!(await showConfirmDialog(L('recruit.roster_overwrite_confirm', { name }), { danger: true }))) return;
      list[existIdx].members = members;
      selectedRosterId = list[existIdx].id;
    } else {
      const newId = `roster_${Date.now()}`;
      list.push({ id: newId, name, members });
      selectedRosterId = newId;
    }
    const saveRes = saveRecruitRosters(list);
    if (saveRes && saveRes.ok === false && typeof notifyStorageWriteFailure === 'function') {
      notifyStorageWriteFailure(saveRes.reason);
    }
    rosterNameInp.value = '';
    area.innerHTML = '';
    renderRecruitsEditor(area);
  };

  const divider = document.createElement('span');
  divider.className = 'recruit-bar-sep';
  divider.textContent = '|';

  const rosterSel = document.createElement('select');
  rosterSel.style.cssText = 'width:auto; min-width:165px; padding:4px 8px;';
  if (rosters.length === 0) {
    const opt = document.createElement('option');
    opt.value = '';
    opt.textContent = L('recruit.roster_select_empty');
    rosterSel.appendChild(opt);
    rosterSel.disabled = true;
  } else {
    rosters.forEach(r => {
      const opt = document.createElement('option');
      opt.value = r.id;
      opt.textContent = L('recruit.roster_opt_fmt', { name: r.name, n: r.members?.length || 0 });
      rosterSel.appendChild(opt);
    });
    rosterSel.value = selectedRosterId;
    rosterSel.onchange = (e) => { selectedRosterId = e.target.value; };
  }

  const getSelectedRoster = () => loadRecruitRosters().find(r => r.id === selectedRosterId);

  const loadRosterBtn = document.createElement('button');
  loadRosterBtn.type = 'button';
  loadRosterBtn.className = 'small-btn secondary';
  loadRosterBtn.textContent = L('recruit.roster_load');
  loadRosterBtn.disabled = rosters.length === 0;
  loadRosterBtn.onclick = () => applyRosterToRecruits(getSelectedRoster(), 'replace');

  const appendRosterBtn = document.createElement('button');
  appendRosterBtn.type = 'button';
  appendRosterBtn.className = 'small-btn secondary';
  appendRosterBtn.textContent = L('recruit.roster_append');
  appendRosterBtn.disabled = rosters.length === 0;
  appendRosterBtn.onclick = () => applyRosterToRecruits(getSelectedRoster(), 'append');

  const delRosterBtn = document.createElement('button');
  delRosterBtn.type = 'button';
  delRosterBtn.className = 'danger-btn';
  delRosterBtn.style.padding = '4px 9px';
  delRosterBtn.textContent = L('recruit.roster_del');
  delRosterBtn.disabled = rosters.length === 0;
  delRosterBtn.onclick = async () => {
    const target = getSelectedRoster();
    if (!target) return;
    if (!(await showConfirmDialog(L('recruit.roster_del_confirm', { name: target.name }), { danger: true }))) return;
    const nextList = loadRecruitRosters().filter(r => r.id !== target.id);
    const saveRes = saveRecruitRosters(nextList);
    if (saveRes && saveRes.ok === false && typeof notifyStorageWriteFailure === 'function') {
      notifyStorageWriteFailure(saveRes.reason);
    }
    selectedRosterId = nextList[0]?.id || '';
    area.innerHTML = '';
    renderRecruitsEditor(area);
  };

  const sepBackup = document.createElement('span');
  sepBackup.className = 'recruit-bar-sep';
  sepBackup.textContent = '|';

  const expAllBtn = document.createElement('button');
  expAllBtn.type = 'button';
  expAllBtn.className = 'small-btn secondary';
  expAllBtn.textContent = L('bp.btn_export_all');
  expAllBtn.title = L('bp.btn_export_all_tip');
  expAllBtn.onclick = () => exportAllBlueprintsJSON();

  const impAllBtn = document.createElement('button');
  impAllBtn.type = 'button';
  impAllBtn.className = 'small-btn secondary';
  impAllBtn.textContent = L('bp.btn_import_all');
  impAllBtn.title = L('bp.btn_import_all_tip');
  impAllBtn.onclick = () => triggerImportBlueprintsJSON(() => {
    area.innerHTML = '';
    renderRecruitsEditor(area);
  });

  rosterBar.append(
    rosterNameInp, saveRosterBtn, divider,
    rosterSel, loadRosterBtn, appendRosterBtn, delRosterBtn,
    sepBackup, expAllBtn, impAllBtn
  );
  topCard.appendChild(rosterBar);
  area.appendChild(topCard);

  if (recList.length === 0) {
    const emptyCard = document.createElement('div');
    emptyCard.className = 'card recruit-empty-card';
    const emptyTitle = document.createElement('div');
    emptyTitle.className = 'recruit-empty-title';
    emptyTitle.textContent = L('recruit.empty_title');
    const emptyDesc = document.createElement('div');
    emptyDesc.className = 'recruit-empty-desc';
    emptyDesc.textContent = L('recruit.empty_desc');
    emptyCard.append(emptyTitle, emptyDesc);
    area.appendChild(emptyCard);
    return;
  }

  // 官方 8 項招募素質；若存檔候選人原帶舊版 3 項（night_raid / ply_drink / blackmail）才動態顯示並標註舊版殘留（採稀疏鍵，關閉即 delete）
  const activeRecKeys = (typeof RECRUIT_TALENT_KEYS !== 'undefined') ? RECRUIT_TALENT_KEYS : [];
  const activeRecKeySet = new Set(activeRecKeys);
  const talentById = new Map(VERIFIED_MEN_TALENTS.map(t => [t.id, t]));
  const presentLegacyIds = new Set();
  [...recList, ...(Array.isArray(initRecList) ? initRecList : [])].forEach(c => {
    if (!c || typeof c !== 'object') return;
    VERIFIED_MEN_TALENTS.forEach(t => {
      if (!activeRecKeySet.has(t.id) && c[t.id]) presentLegacyIds.add(t.id);
    });
  });
  const orderedTalents = [
    ...activeRecKeys.map(id => talentById.get(id)).filter(Boolean),
    ...VERIFIED_MEN_TALENTS.filter(t => presentLegacyIds.has(t.id))
  ];
  const legTagLoc = L('man.talent.legacy_tag');
  const legTag = (legTagLoc && legTagLoc !== 'man.talent.legacy_tag') ? legTagLoc : '舊版殘留';
  const recruitTalentSpecs = orderedTalents.map(t => {
    const isManualOnly = !activeRecKeySet.has(t.id);
    return {
      prop: t.id,
      label: isManualOnly ? `${t.label} [${legTag}]` : t.label,
      tooltip: `${t.label}：${t.desc}`,
      sparse: isManualOnly,
      pillClass: isManualOnly ? 'is-manual-only' : ''
    };
  });

  // 彙整各欄候選人唯讀情境（零靜默寫入 cand.axes）
  const colCtxs = recList.map((cand, idx) => {
    // B4-BUG-09：僅在陣列長度未變且候選人物件仍位於初始索引時掛載 initPath，防止刪除後跨位誤復原
    const canBindInitPath = Boolean(
      initRecList &&
      initRecList.length === recList.length &&
      RECRUIT_INIT_IDX_META.get(cand) === idx
    );
    const baseP = canBindInitPath ? ["flags", "recruits", "men", String(idx)] : null;
    const subPath = (...parts) => (baseP ? [...baseP, ...parts] : null);
    const lazyCandAxes = makeLazySubObj(cand, 'axes', subPath('axes'));

    const mkAxis = (obj, prop, optKey, path) => (
      (typeof createAxisPillGroup === 'function')
        ? createAxisPillGroup(obj, prop, optKey, path)
        : createPillGroup(obj, prop, optKey, null, path)
    );

    return { cand, idx, baseP, subPath, lazyCandAxes, mkAxis };
  });

  // 精簡矩陣對比表（統一固定欄寬：1～5 人平順新增零跳動、超過自動橫捲不壓扁＋凍結左欄）
  const wrap = document.createElement('div');
  wrap.className = 'compare-wrap';

  const tbl = document.createElement('table');
  tbl.className = 'compare-table recruit-matrix-table';

  const thead = document.createElement('thead');
  const hRow = document.createElement('tr');
  const firstTh = document.createElement('th');
  firstTh.textContent = L('design.men_matrix.th_item');
  hRow.appendChild(firstTh);

  colCtxs.forEach(({ cand, idx, subPath }) => {
    const th = document.createElement('th');
    th.className = 'recruit-col-th';

    // 表頭第 1 行：序號 ＋ 範本/重骰彈窗 ＋ 移除（精簡切齊 Tab 6-1）
    const headRow = document.createElement('div');
    headRow.className = 'recruit-th-head';

    const idxSpan = document.createElement('span');
    idxSpan.className = 'recruit-idx-lbl';
    idxSpan.textContent = `#${idx + 1}`;
    headRow.appendChild(idxSpan);

    const bpBtn = document.createElement('button');
    bpBtn.type = 'button';
    bpBtn.className = 'small-btn secondary recruit-th-bp-btn';
    bpBtn.textContent = L('bp.btn_open_man_modal');
    bpBtn.onclick = () => openBlueprintModal({
      type: 'man',
      title: L('bp.recruit_modal_title', { name: cand.name }),
      hint: L('bp.recruit_modal_hint'),
      targetObj: cand,
      targetKey: idx,
      isRecruit: true
    });
    headRow.appendChild(bpBtn);

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'danger-btn recruit-th-del-btn';
    delBtn.textContent = '🗑️';
    delBtn.title = L('recruit.btn_remove');
    delBtn.onclick = () => {
      recList.splice(idx, 1);
      pruneRecruitsIfEmpty();
      notifyDataChanged();
    };
    headRow.appendChild(delBtn);
    th.appendChild(headRow);

    // 表頭第 2 行：姓名輸入框 ＋ 洗牌換名鈕 ＋ 雙向撞名提示
    const collisions = getRecruitNameCollisions(cand, idx, recList);
    const nameRow = document.createElement('div');
    nameRow.className = 'recruit-th-name';

    const nameInp = createInput(cand, "name", "text", null, null, false, subPath("name"));
    if (collisions.length > 0) {
      const rawInp = nameInp.tagName === 'INPUT' ? nameInp : nameInp.querySelector('input');
      if (rawInp) rawInp.style.borderColor = '#fab387';
    }
    nameRow.appendChild(nameInp);

    const nameDiceBtn = document.createElement('button');
    nameDiceBtn.type = 'button';
    nameDiceBtn.className = 'small-btn secondary recruit-dice-btn';
    nameDiceBtn.textContent = '🎲';
    nameDiceBtn.title = L('recruit.btn_reroll_name_tip');
    nameDiceBtn.onclick = () => {
      cand.name = pickNextShuffleName(cand, recList);
      notifyDataChanged();
    };
    nameRow.appendChild(nameDiceBtn);

    if (collisions.length > 0) {
      const dupBadge = document.createElement('span');
      dupBadge.className = 'dup-badge';
      dupBadge.textContent = L('recruit.dup_badge');
      dupBadge.title = L('recruit.dup_tip', { who: collisions.join('、') });
      nameRow.appendChild(dupBadge);
    }
    th.appendChild(nameRow);

    hRow.appendChild(th);
  });

  thead.appendChild(hRow);
  tbl.appendChild(thead);

  const tbody = document.createElement('tbody');
  const addSectionRow = (title) => {
    const tr = document.createElement('tr');
    tr.className = 'section-divider';
    const td = document.createElement('td');
    td.colSpan = colCtxs.length + 1;
    td.textContent = title;
    tr.appendChild(td);
    tbody.appendChild(tr);
  };
  const addCompareRow = (label, cellBuilder, rowDesc = '', paramKey = null, rowClass = '') => {
    const tr = document.createElement('tr');
    if (rowClass) tr.className = rowClass;
    const tdLabel = document.createElement('td');
    tdLabel.textContent = label;
    const tips = [rowDesc, paramKey ? L('common.param_prefix', { param: paramKey }) : null].filter(Boolean);
    if (tips.length > 0) {
      tdLabel.title = tips.join('｜');
      tdLabel.style.cursor = 'help';
    }
    tr.appendChild(tdLabel);
    colCtxs.forEach(ctx => {
      const td = document.createElement('td');
      td.appendChild(cellBuilder(ctx));
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  };

  // 分區 1：基礎設定（精簡無四維）
  addSectionRow(L('bp.preview.sec_base'));
  addCompareRow(L('man.field.pattern'), ({ cand, mkAxis, subPath }) => mkAxis(cand, "pattern", "pattern", subPath("pattern")), L('man.field.pattern.tip'), "pattern");
  addCompareRow(L('man.field.power'), ({ cand, subPath }) => createPillGroup(cand, "power", "power", null, subPath("power")), L('man.field.power.tip'), "power");
  addCompareRow(L('man.field.size'), ({ cand, subPath }) => createPillGroup(cand, "size", "size", null, subPath("size")), "", "size");
  addCompareRow(L('man.field.cum_speed'), ({ cand, subPath }) => createPillGroup(cand, "cum_speed", "cum_speed", null, subPath("cum_speed")), "", "cum_speed");

  // 分區 2：偏好與行為六軸
  addSectionRow(L('design.men_matrix.sec_axes_v14'));
  addCompareRow(L('man.axes.taste_trait'), ({ lazyCandAxes, mkAxis, subPath }) => mkAxis(lazyCandAxes, "taste_trait", "m_taste_trait", subPath("axes", "taste_trait")), L('man.axes.taste_trait.tip'), "axes.taste_trait");
  addCompareRow(L('man.axes.taste_scene'), ({ lazyCandAxes, mkAxis, subPath }) => mkAxis(lazyCandAxes, "taste_scene", "m_taste_scene", subPath("axes", "taste_scene")), L('man.axes.taste_scene.tip'), "axes.taste_scene");
  if (typeof buildManTastePreviewEl === 'function') {
    addCompareRow(L('design.man_modal.lbl_taste_preview'), ({ cand }) => buildManTastePreviewEl(cand.axes || {}, { compact: true }), L('design.man_modal.tip_taste_preview'));
  }
  addCompareRow(L('man.axes.approach'), ({ lazyCandAxes, mkAxis, subPath }) => mkAxis(lazyCandAxes, "approach", "m_approach", subPath("axes", "approach")), L('man.axes.approach.tip'), "axes.approach");
  addCompareRow(L('man.axes.keep'), ({ lazyCandAxes, mkAxis, subPath }) => mkAxis(lazyCandAxes, "keep", "m_keep", subPath("axes", "keep")), L('man.axes.keep.tip'), "axes.keep");
  addCompareRow(L('man.axes.stance'), ({ lazyCandAxes, mkAxis, subPath }) => mkAxis(lazyCandAxes, "stance", "m_stance", subPath("axes", "stance")), L('man.axes.stance.tip'), "axes.stance");
  addCompareRow(L('man.axes.roughness'), ({ lazyCandAxes, mkAxis, subPath }) => mkAxis(lazyCandAxes, "roughness", "roughness", subPath("axes", "roughness")), L('man.axes.roughness.tip'), "axes.roughness");

  // 精簡素質列：單列 11 項多選膠囊（8 項常規 ＋ 3 項高風險手動稀疏鍵）
  addCompareRow(
    L('recruit.lbl_talents'),
    ({ cand, baseP }) => createMultiTogglePills(cand, recruitTalentSpecs, baseP),
    '',
    'talents',
    'recruit-talents-row'
  );

  tbl.appendChild(tbody);
  wrap.appendChild(tbl);
  area.appendChild(wrap);
  if (typeof attachCompareScrollControls === 'function') {
    attachCompareScrollControls(area, wrap, scrollAnchor);
  }
}
