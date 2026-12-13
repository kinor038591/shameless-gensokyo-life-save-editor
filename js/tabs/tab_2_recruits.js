// === 第三主分頁（子模組）：🏢 職業介紹所待招募候選人設計與組合紀錄（v4.7：純 v0.14+ 結構） ===

let recruitGenMode = 'random_archetype';
let selectedRosterId = '';

const RECRUIT_ROSTER_STORAGE_KEY = 'sgl_editor_recruit_rosters';
const RECRUIT_CUSTOMIZED_META = new WeakMap();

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
  } catch (_) {}
}

function getRecruitNameCollisions(cand, idx, recList) {
  const name = (cand?.name || '').trim();
  if (!name) return [];
  const hits = [];
  if (saveData?.pc?.name === name) {
    hits.push(L('tab2.recruits.dup_pc'));
  }
  Object.values(saveData?.men || {}).forEach(m => {
    if (m?.name === name) hits.push(L('tab2.recruits.dup_man', { name: m.name }));
  });
  recList.forEach((r, i) => {
    if (i !== idx && r?.name === name) hits.push(L('tab2.recruits.dup_cand', { idx: i + 1 }));
  });
  return hits;
}

// 載入舊組合紀錄時單向轉譯至純 v0.14+ 結構（濾除 futanari 與 5 項舊素質、補齊 6 軸）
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

function applyRosterToRecruits(roster, mode, recList) {
  if (!roster || !Array.isArray(roster.members) || roster.members.length === 0) return;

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
    autoRename = confirm(L('tab2.recruits.roster_dup_confirm', {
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
  if (!saveData.flags) saveData.flags = {};
  if (!saveData.flags.recruits) saveData.flags.recruits = { day: saveData.day || 1, men: [] };
  if (!Array.isArray(saveData.flags.recruits.men)) saveData.flags.recruits.men = [];
  const recList = saveData.flags.recruits.men;

  const availArchKeys = (typeof getAvailableRecruitArchetypeKeys === 'function')
    ? getAvailableRecruitArchetypeKeys()
    : Object.keys(RECRUIT_ARCHETYPES || {});
  const validModes = new Set(['random_archetype', 'chaos', ...availArchKeys]);
  if (!validModes.has(recruitGenMode)) recruitGenMode = 'random_archetype';

  const topCard = document.createElement('div');
  topCard.className = 'card';
  topCard.style.marginBottom = '16px';
  topCard.innerHTML = `<h3>${L('tab2.recruits.title', { n: recList.length })}</h3>
    <div class="hint">${L('tab2.recruits.hint')}</div>`;

  // 體驗版 v0.14 關閉中途招募提示條（保留本分頁銜接正式版）
  const v14Warn = document.createElement('div');
  v14Warn.className = 'ver-warn-banner';
  v14Warn.style.marginBottom = '10px';
  v14Warn.innerHTML = `<div class="ver-warn-text">${L('tab2.recruits.v14_disabled_banner')}</div>`;
  topCard.appendChild(v14Warn);

  // 第一排：生成控制列（純 v0.14 5 原型下拉選單 + 新增按鈕）
  const ctrlBar = document.createElement('div');
  ctrlBar.style.cssText = 'display:flex; flex-wrap:wrap; align-items:center; gap:10px; margin-top:8px;';

  const modeSel = document.createElement('select');
  modeSel.style.cssText = 'width:auto; min-width:190px; padding:6px 10px;';
  modeSel.title = L('tab2.recruits.mode_tip');

  const modeOpts = [
    ['random_archetype', L('tab2.recruits.mode_random_arch')],
    ['chaos', L('tab2.recruits.mode_chaos')],
    ...availArchKeys.map(k => [k, L(`tab2.recruits.arch.${k}`)])
  ];
  modeOpts.forEach(([val, lbl]) => {
    const opt = document.createElement('option');
    opt.value = val;
    opt.textContent = lbl;
    modeSel.appendChild(opt);
  });
  modeSel.value = recruitGenMode;
  modeSel.onchange = (e) => { recruitGenMode = e.target.value; };
  ctrlBar.appendChild(modeSel);

  const addBtn = document.createElement('button');
  addBtn.textContent = L('tab2.recruits.btn_add');
  addBtn.onclick = () => {
    const newProfile = generateRecruitProfile(recruitGenMode, {
      name: pickRandomRecruitName(recList)
    });
    recList.push(newProfile);
    notifyDataChanged();
  };
  ctrlBar.appendChild(addBtn);
  topCard.appendChild(ctrlBar);

  // 第二排：組合紀錄列（儲存／讀取／追加／刪除）
  const rosters = loadRecruitRosters();
  if (selectedRosterId && !rosters.some(r => r.id === selectedRosterId)) {
    selectedRosterId = rosters[0]?.id || '';
  } else if (!selectedRosterId && rosters.length > 0) {
    selectedRosterId = rosters[0].id;
  }

  const rosterBar = document.createElement('div');
  rosterBar.style.cssText = 'display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin-top:10px; padding-top:10px; border-top:1px dashed #313244;';

  const rosterNameInp = document.createElement('input');
  rosterNameInp.type = 'text';
  rosterNameInp.placeholder = L('tab2.recruits.roster_name_ph');
  rosterNameInp.style.cssText = 'width:170px; padding:5px 8px;';

  const saveRosterBtn = document.createElement('button');
  saveRosterBtn.className = 'small-btn secondary';
  saveRosterBtn.textContent = L('tab2.recruits.roster_save');
  saveRosterBtn.onclick = () => {
    if (recList.length === 0) {
      alert(L('tab2.recruits.roster_empty_save'));
      return;
    }
    const list = loadRecruitRosters();
    const defaultName = L('tab2.recruits.roster_default_name', { idx: list.length + 1, n: recList.length });
    const name = (rosterNameInp.value || '').trim() || defaultName;
    const members = recList.map(c => {
      const copy = JSON.parse(JSON.stringify(c));
      const arch = typeof RECRUIT_ARCHETYPE_META !== 'undefined' ? RECRUIT_ARCHETYPE_META.get(c) : null;
      if (arch) copy._arch = arch;
      return copy;
    });

    const existIdx = list.findIndex(r => r.name === name);
    if (existIdx >= 0) {
      if (!confirm(L('tab2.recruits.roster_overwrite_confirm', { name }))) return;
      list[existIdx].members = members;
      selectedRosterId = list[existIdx].id;
    } else {
      const newId = `roster_${Date.now()}`;
      list.push({ id: newId, name, members });
      selectedRosterId = newId;
    }
    saveRecruitRosters(list);
    rosterNameInp.value = '';
    area.innerHTML = '';
    renderRecruitsEditor(area);
  };

  const divider = document.createElement('span');
  divider.style.cssText = 'color:#585b70; margin:0 2px;';
  divider.textContent = '|';

  const rosterSel = document.createElement('select');
  rosterSel.style.cssText = 'width:auto; min-width:170px; padding:5px 8px;';
  if (rosters.length === 0) {
    const opt = document.createElement('option');
    opt.value = '';
    opt.textContent = L('tab2.recruits.roster_select_empty');
    rosterSel.appendChild(opt);
    rosterSel.disabled = true;
  } else {
    rosters.forEach(r => {
      const opt = document.createElement('option');
      opt.value = r.id;
      opt.textContent = L('tab2.recruits.roster_opt_fmt', { name: r.name, n: r.members?.length || 0 });
      rosterSel.appendChild(opt);
    });
    rosterSel.value = selectedRosterId;
    rosterSel.onchange = (e) => { selectedRosterId = e.target.value; };
  }

  const getSelectedRoster = () => loadRecruitRosters().find(r => r.id === selectedRosterId);

  const loadRosterBtn = document.createElement('button');
  loadRosterBtn.className = 'small-btn secondary';
  loadRosterBtn.textContent = L('tab2.recruits.roster_load');
  loadRosterBtn.disabled = rosters.length === 0;
  loadRosterBtn.onclick = () => applyRosterToRecruits(getSelectedRoster(), 'replace', recList);

  const appendRosterBtn = document.createElement('button');
  appendRosterBtn.className = 'small-btn secondary';
  appendRosterBtn.textContent = L('tab2.recruits.roster_append');
  appendRosterBtn.disabled = rosters.length === 0;
  appendRosterBtn.onclick = () => applyRosterToRecruits(getSelectedRoster(), 'append', recList);

  const delRosterBtn = document.createElement('button');
  delRosterBtn.className = 'danger-btn';
  delRosterBtn.style.padding = '5px 10px';
  delRosterBtn.textContent = L('tab2.recruits.roster_del');
  delRosterBtn.disabled = rosters.length === 0;
  delRosterBtn.onclick = () => {
    const target = getSelectedRoster();
    if (!target) return;
    if (!confirm(L('tab2.recruits.roster_del_confirm', { name: target.name }))) return;
    const nextList = loadRecruitRosters().filter(r => r.id !== target.id);
    saveRecruitRosters(nextList);
    selectedRosterId = nextList[0]?.id || '';
    area.innerHTML = '';
    renderRecruitsEditor(area);
  };

  rosterBar.appendChild(rosterNameInp);
  rosterBar.appendChild(saveRosterBtn);
  rosterBar.appendChild(divider);
  rosterBar.appendChild(rosterSel);
  rosterBar.appendChild(loadRosterBtn);
  rosterBar.appendChild(appendRosterBtn);
  rosterBar.appendChild(delRosterBtn);

  const sepBackup = document.createElement('span');
  sepBackup.style.cssText = 'color:#585b70; margin:0 2px;';
  sepBackup.textContent = '|';

  const expAllBtn = document.createElement('button');
  expAllBtn.className = 'small-btn secondary';
  expAllBtn.textContent = L('bp.btn_export_all');
  expAllBtn.title = L('bp.btn_export_all_tip');
  expAllBtn.onclick = () => exportAllBlueprintsJSON();

  const impAllBtn = document.createElement('button');
  impAllBtn.className = 'small-btn secondary';
  impAllBtn.textContent = L('bp.btn_import_all');
  impAllBtn.title = L('bp.btn_import_all_tip');
  impAllBtn.onclick = () => triggerImportBlueprintsJSON(() => {
    area.innerHTML = '';
    renderRecruitsEditor(area);
  });

  rosterBar.appendChild(sepBackup);
  rosterBar.appendChild(expAllBtn);
  rosterBar.appendChild(impAllBtn);

  topCard.appendChild(rosterBar);
  area.appendChild(topCard);

  const grid = document.createElement('div');
  grid.className = 'grid';

  recList.forEach((cand, idx) => {
    if (!cand.axes) {
      cand.axes = { taste_trait: "quiet", taste_scene: "lonely", approach: "court", keep: "harem", stance: "normal", roughness: "normal" };
    }

    const rerollBtn = document.createElement('button');
    rerollBtn.className = 'small-btn secondary';
    rerollBtn.textContent = L('tab2.recruits.btn_reroll');
    rerollBtn.title = L('tab2.recruits.btn_reroll_tip');
    rerollBtn.onclick = () => {
      const nextCand = generateRecruitProfile(recruitGenMode, { name: cand.name });
      const prevSeen = RECRUIT_SEEN_NAMES.get(cand);
      if (prevSeen) RECRUIT_SEEN_NAMES.set(nextCand, prevSeen);
      recList[idx] = nextCand;
      notifyDataChanged();
    };

    const delBtn = document.createElement('button');
    delBtn.className = 'danger-btn';
    delBtn.textContent = L('tab2.recruits.btn_remove');
    delBtn.onclick = () => { recList.splice(idx, 1); notifyDataChanged(); };

    const bpBtn = document.createElement('button');
    bpBtn.className = 'small-btn secondary';
    bpBtn.textContent = L('bp.btn_open_modal');
    bpBtn.onclick = () => openBlueprintModal({
      type: 'man',
      title: L('bp.recruit_modal_title', { name: cand.name }),
      hint: L('bp.recruit_modal_hint'),
      targetObj: cand,
      targetKey: idx,
      isRecruit: true
    });

    const baseP = ["flags", "recruits", "men", String(idx)];
    const activeRecKeys = (typeof RECRUIT_TALENT_KEYS !== 'undefined') ? RECRUIT_TALENT_KEYS : [];
    const recruitTalentSpecs = VERIFIED_MEN_TALENTS
      .filter(t => activeRecKeys.includes(t.id) || Boolean(cand[t.id]))
      .map(t => ({ prop: t.id, label: t.label, tooltip: `${t.label}：${t.desc}` }));

    // 名字輸入列：輸入框 + 洗牌袋隨機鈕 + 撞名警告標註
    const collisions = getRecruitNameCollisions(cand, idx, recList);
    const nameWrap = document.createElement('div');
    nameWrap.style.cssText = 'display:flex; align-items:center; gap:6px; flex-wrap:wrap;';

    const nameInp = createInput(cand, "name", "text", null, null, false, [...baseP, "name"]);
    if (collisions.length > 0) {
      const rawInp = nameInp.tagName === 'INPUT' ? nameInp : nameInp.querySelector('input');
      if (rawInp) rawInp.style.borderColor = '#fab387';
    }
    nameWrap.appendChild(nameInp);

    const nameDiceBtn = document.createElement('button');
    nameDiceBtn.className = 'small-btn secondary';
    nameDiceBtn.style.padding = '4px 8px';
    nameDiceBtn.textContent = '🎲';
    nameDiceBtn.title = L('tab2.recruits.btn_reroll_name_tip');
    nameDiceBtn.onclick = () => {
      cand.name = pickNextShuffleName(cand, recList);
      notifyDataChanged();
    };
    nameWrap.appendChild(nameDiceBtn);

    if (collisions.length > 0) {
      const dupBadge = document.createElement('span');
      dupBadge.className = 'dup-badge';
      dupBadge.textContent = L('tab2.recruits.dup_badge');
      dupBadge.title = L('tab2.recruits.dup_tip', { who: collisions.join('、') });
      nameWrap.appendChild(dupBadge);
    }

    const mkAxis = (obj, prop, optKey, path) => (typeof createAxisPillGroup === 'function')
      ? createAxisPillGroup(obj, prop, optKey, path)
      : createPillGroup(obj, prop, optKey, null, path);

    const axesRows = [
      [L('man.axes.taste_trait'), mkAxis(cand.axes, "taste_trait", "m_taste_trait", [...baseP, "axes", "taste_trait"]), L('man.axes.taste_trait.tip'), true, "axes.taste_trait"],
      [L('man.axes.taste_scene'), mkAxis(cand.axes, "taste_scene", "m_taste_scene", [...baseP, "axes", "taste_scene"]), L('man.axes.taste_scene.tip'), true, "axes.taste_scene"],
      ...(typeof buildManTastePreviewEl === 'function' ? [[L('tab2.man_modal.lbl_taste_preview'), buildManTastePreviewEl(cand.axes), L('tab2.man_modal.tip_taste_preview'), true]] : []),
      [L('man.axes.approach'), mkAxis(cand.axes, "approach", "m_approach", [...baseP, "axes", "approach"]), L('man.axes.approach.tip'), true, "axes.approach"],
      [L('man.axes.keep'), mkAxis(cand.axes, "keep", "m_keep", [...baseP, "axes", "keep"]), L('man.axes.keep.tip'), true, "axes.keep"],
      [L('man.axes.stance'), mkAxis(cand.axes, "stance", "m_stance", [...baseP, "axes", "stance"]), L('man.axes.stance.tip'), true, "axes.stance"],
      [L('man.axes.roughness'), mkAxis(cand.axes, "roughness", "roughness", [...baseP, "axes", "roughness"]), L('man.axes.roughness.tip'), true, "axes.roughness"]
    ];

    const card = buildCard(L('tab2.recruits.card_title', { idx: idx + 1, name: cand.name }), [
      [L('stat.name'), nameWrap, null, false, "name"],
      [L('man.field.pattern'), mkAxis(cand, "pattern", "pattern", [...baseP, "pattern"]), L('man.field.pattern.tip'), true, "pattern"],
      [L('man.field.power'), createPillGroup(cand, "power", "power", null, [...baseP, "power"]), L('man.field.power.tip'), true, "power"],
      [L('man.field.size'), createPillGroup(cand, "size", "size", null, [...baseP, "size"]), L('man.field.size.tip'), true, "size"],
      [L('man.field.cum_speed'), createPillGroup(cand, "cum_speed", "cum_speed", null, [...baseP, "cum_speed"]), L('man.field.cum_speed.tip'), true, "cum_speed"],
      ...axesRows,
      [L('tab2.recruits.lbl_talents'), createMultiTogglePills(cand, recruitTalentSpecs, baseP), null, true, "talents"]
    ]);

    // 偵測手動修改任一膠囊時標記為自訂
    card.addEventListener('click', (e) => {
      if (e.target.closest('.pill')) {
        RECRUIT_CUSTOMIZED_META.set(cand, true);
      }
    }, true);

    const rolledKey = typeof RECRUIT_ARCHETYPE_META !== 'undefined' ? RECRUIT_ARCHETYPE_META.get(cand) : null;
    const isCustomized = RECRUIT_CUSTOMIZED_META.get(cand);
    const badgeWrap = document.createElement('span');
    badgeWrap.className = 'arch-badge-wrap';

    if (rolledKey) {
      const tag = document.createElement('span');
      tag.className = `arch-tag ${isCustomized ? 'faded' : ''}`;
      tag.textContent = rolledKey === 'chaos'
        ? L('tab2.recruits.mode_chaos')
        : L(`tab2.recruits.arch.${rolledKey}`);
      badgeWrap.appendChild(tag);
    }
    if (isCustomized) {
      const customTag = document.createElement('span');
      customTag.className = 'arch-tag custom';
      customTag.textContent = L('tab2.recruits.tag_customized');
      badgeWrap.appendChild(customTag);
    }
    if (badgeWrap.childNodes.length > 0) {
      card.querySelector('h3').appendChild(badgeWrap);
    }

    // 固定第二排操作列
    const actionBar = document.createElement('div');
    actionBar.className = 'action-bar recruit-action-bar';
    actionBar.appendChild(bpBtn);
    actionBar.appendChild(rerollBtn);
    actionBar.appendChild(delBtn);
    card.querySelector('h3').after(actionBar);

    grid.appendChild(card);
  });
  area.appendChild(grid);
}
