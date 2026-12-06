// === 第二主分頁：🎛️ 角色人設與招募設計（含角色頁專屬彈窗編輯器，v4 多語抽離版） ===

let addManRoomPref = 'auto';
let addManModePref = 'default';
let addManCustomName = '';
let lastAddedManFeedback = '';

function attachCompareScrollControls(area, wrap) {
  const bar = document.createElement('div');
  bar.className = 'compare-scroll-bar';

  const leftBtn = document.createElement('button');
  leftBtn.className = 'small-btn secondary';
  leftBtn.textContent = '◀';
  leftBtn.onclick = () => { wrap.scrollLeft -= 320; };

  const rightBtn = document.createElement('button');
  rightBtn.className = 'small-btn secondary';
  rightBtn.textContent = '▶';
  rightBtn.onclick = () => { wrap.scrollLeft += 320; };

  bar.appendChild(leftBtn);
  bar.appendChild(rightBtn);
  area.insertBefore(bar, wrap);

  const syncVisibility = () => {
    const hasOverflow = wrap.scrollWidth > wrap.clientWidth + 2;
    bar.style.display = hasOverflow ? 'flex' : 'none';
  };
  requestAnimationFrame(syncVisibility);
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(syncVisibility).observe(wrap);
  }
}

// 動態軸膠囊：若存檔含有尚未收錄的新軸值，自動補掛虛線膠囊避免遺失或誤覆蓋
function createAxisPillGroup(axesObj, prop, optionKey, initPath) {
  const wrap = createPillGroup(axesObj, prop, optionKey, null, initPath);
  const curVal = axesObj?.[prop];
  const opts = PILL_OPTIONS[optionKey] || [];
  if (curVal && !opts.some(o => o.val === curVal)) {
    const groupEl = wrap.classList?.contains('pill-group') ? wrap : (wrap.querySelector('.pill-group') || wrap);
    const extra = document.createElement('span');
    extra.className = 'pill selected';
    extra.style.borderStyle = 'dashed';
    extra.textContent = L('common.raw_val', { val: curVal });
    extra.title = L('tab2.man.unknown_axis_tip', { prop, val: curVal });
    groupEl.appendChild(extra);
  }
  return wrap;
}

function getMenTalentsWithDetected(menObjects, v14Mode) {
  const baseList = (typeof getActiveMenTalents === 'function')
    ? [...getActiveMenTalents(v14Mode)]
    : [...VERIFIED_MEN_TALENTS];
  const seen = new Set(baseList.map(t => t.id));
  const fullMap = new Map(VERIFIED_MEN_TALENTS.map(t => [t.id, t]));
  (menObjects || []).forEach(m => {
    (Array.isArray(m?.talents) ? m.talents : []).forEach(t => {
      if (t?.id && !seen.has(t.id)) {
        seen.add(t.id);
        baseList.push(fullMap.get(t.id) || { id: t.id, label: L('tab1.hero.detected_talent', { id: t.id }), desc: '' });
      }
    });
  });
  return baseList;
}

function createMatrixTalentToggle(holderObj, talentSpec, initPath) {
  if (!Array.isArray(holderObj.talents)) holderObj.talents = [];
  const isOn = holderObj.talents.some(x => x.id === talentSpec.id);
  const btn = document.createElement('span');
  btn.className = `talent-toggle ${isOn ? 'active' : ''}`;
  btn.textContent = isOn ? L('tab2.talent.on') : L('tab2.talent.off');
  if (talentSpec.desc) btn.title = `${talentSpec.label}：${talentSpec.desc}`;
  if (initPath) btn.dataset.path = `${initPath.join(".")}.${talentSpec.id}`;
  btn.onclick = () => {
    if (isOn) {
      holderObj.talents = holderObj.talents.filter(x => x.id !== talentSpec.id);
    } else {
      holderObj.talents.push({ arg: "", day: 0, id: talentSpec.id });
    }
    notifyDataChanged();
  };
  return btn;
}

// ==========================================
// 彈窗專用：單一女主角個性與先天素質設計視窗（不跳離原分頁）
// ==========================================
function renderSingleHeroineDesignModal(body, hKey) {
  const hObj = saveData.heroines?.[hKey];
  if (!hObj) return;
  if (!hObj.traits) hObj.traits = {};
  if (!hObj.self) hObj.self = {};

  const topBar = document.createElement('div');
  topBar.style.cssText = 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;';
  topBar.innerHTML = `<span style="font-size:0.84em; color:#89dceb;">${L('tab2.hero_modal.hint', { name: getHeroineName(hKey) })}</span>`;

  const jumpAllBtn = document.createElement('button');
  jumpAllBtn.className = 'small-btn secondary';
  jumpAllBtn.textContent = L('tab2.hero_modal.btn_all');
  jumpAllBtn.onclick = () => {
    closeModal();
    switchSection('compare', 'hero_matrix');
  };
  topBar.appendChild(jumpAllBtn);
  body.appendChild(topBar);

  const grid = document.createElement('div');
  grid.className = 'grid';

  const traitRows = [
    [L('tab2.trait.fertility'), createPillGroup(hObj.self, "fertility", "fertility", null, ["heroines", hKey, "self", "fertility"]), L('tab2.trait.fertility_tip'), true, "self.fertility"],
    [L('tab2.trait.sociability'), createPillGroup(hObj.traits, "sociability", "h_sociability", null, ["heroines", hKey, "traits", "sociability"]), null, true, "traits.sociability"],
    [L('tab2.trait.chastity'), createPillGroup(hObj.traits, "chastity", "h_chastity", null, ["heroines", hKey, "traits", "chastity"]), null, true, "traits.chastity"],
    [L('tab2.trait.fickleness'), createPillGroup(hObj.traits, "fickleness", "h_fickleness", null, ["heroines", hKey, "traits", "fickleness"]), null, true, "traits.fickleness"],
    [L('tab2.trait.jealousy'), createPillGroup(hObj.traits, "jealousy", "h_jealousy", null, ["heroines", hKey, "traits", "jealousy"]), null, true, "traits.jealousy"],
    [L('tab2.trait.initiative'), createPillGroup(hObj.traits, "initiative", "h_initiative", null, ["heroines", hKey, "traits", "initiative"]), null, true, "traits.initiative"],
    [L('tab2.trait.sensitivity'), createPillGroup(hObj.traits, "sensitivity", "h_sensitivity", null, ["heroines", hKey, "traits", "sensitivity"]), null, true, "traits.sensitivity"],
    [L('tab2.trait.loneliness'), createPillGroup(hObj.traits, "loneliness", "h_loneliness", null, ["heroines", hKey, "traits", "loneliness"]), null, true, "traits.loneliness"],
    [L('tab2.trait.libido'), createPillGroup(hObj.traits, "libido", "h_libido", null, ["heroines", hKey, "traits", "libido"]), null, true, "traits.libido"],
    [L('tab2.trait.shyness'), createPillGroup(hObj.traits, "shyness", "h_shyness", null, ["heroines", hKey, "traits", "shyness"]), null, true, "traits.shyness"]
  ];
  grid.appendChild(buildCard(L('tab2.hero_modal.card_traits', { name: getHeroineName(hKey, true) }), traitRows));

  const talentCard = buildCard(L('tab2.hero_modal.card_talents', { name: getHeroineName(hKey, true) }), [
    [L('tab2.hero_modal.lbl_talents'), createScopedTalentPills(hObj, "talents", INNATE_HEROINE_TALENTS, ["heroines", hKey, "talents"]), null, true, "talents"]
  ]);
  grid.appendChild(talentCard);

  body.appendChild(grid);
}

// ==========================================
// 彈窗專用：單一同居男角特質與能力設計視窗（不跳離原分頁）
// ==========================================
function renderSingleManDesignModal(body, mKey) {
  const m = saveData.men?.[mKey];
  if (!m) return;
  if (!m.axes) m.axes = {};

  const topBar = document.createElement('div');
  topBar.style.cssText = 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;';
  topBar.innerHTML = `<span style="font-size:0.84em; color:#89dceb;">${L('tab2.man_modal.hint', { name: m.name || mKey })}</span>`;

  const jumpAllBtn = document.createElement('button');
  jumpAllBtn.className = 'small-btn secondary';
  jumpAllBtn.textContent = L('tab2.man_modal.btn_all');
  jumpAllBtn.onclick = () => {
    closeModal();
    switchSection('compare', 'men_matrix');
  };
  topBar.appendChild(jumpAllBtn);
  body.appendChild(topBar);

  const v14 = (typeof isManV14 === 'function') ? isManV14(m) : false;
  const patKey = v14 ? "pattern" : "pattern_v13";
  const grid = document.createElement('div');
  grid.className = 'grid';

  const baseRows = [
    [L('tab2.man.pattern'), createAxisPillGroup(m, "pattern", patKey, ["men", mKey, "pattern"]), L('tab2.man.pattern_tip'), true, "pattern"],
    [L('tab2.man.power'), createPillGroup(m, "power", "power", (newP) => {
      if (!v14) {
        const v = POWER_STAT_MAP[newP];
        if (v !== undefined) { m.charm = v; m.skill = v; m.vitality = v; m.stealth = v; }
      }
    }, ["men", mKey, "power"]), L(v14 ? 'tab2.man.power_tip_v14' : 'tab2.man.power_tip'), true, "power"],
    [L('tab2.man.size'), createPillGroup(m, "size", "size", null, ["men", mKey, "size"]), L('tab2.man.size_tip'), true, "size"],
    [L('tab2.man.cum_speed'), createPillGroup(m, "cum_speed", "cum_speed", null, ["men", mKey, "cum_speed"]), L('tab2.man.cum_speed_tip'), true, "cum_speed"]
  ];
  if (!v14) {
    baseRows.push([L('tab2.man.favorite'), createPillGroup(m, "favorite", "favorite", null, ["men", mKey, "favorite"]), L('tab2.man.favorite_tip'), true, "favorite"]);
  }
  baseRows.push(
    [L('stat.charm'), createInput(m, "charm", "number", null, null, false, ["men", mKey, "charm"]), null, false, "charm"],
    [L('stat.skill'), createInput(m, "skill", "number", null, null, false, ["men", mKey, "skill"]), null, false, "skill"],
    [L('stat.vitality'), createInput(m, "vitality", "number", null, null, false, ["men", mKey, "vitality"]), null, false, "vitality"],
    [L('stat.stealth'), createInput(m, "stealth", "number", null, null, false, ["men", mKey, "stealth"]), null, false, "stealth"],
    [L('tab2.man.initiative'), createInput(m, "initiative", "number", null, null, false, ["men", mKey, "initiative"]), null, false, "initiative"]
  );
  grid.appendChild(buildCard(L('tab2.man_modal.card_base', { name: m.name || mKey }), baseRows));

  const talentPool = getMenTalentsWithDetected([m], v14);
  const axesRows = v14 ? [
    [L('tab2.man.taste_trait'), createAxisPillGroup(m.axes, "taste_trait", "m_taste_trait", ["men", mKey, "axes", "taste_trait"]), L('tab2.man.taste_trait_tip'), true, "axes.taste_trait"],
    [L('tab2.man.taste_scene'), createAxisPillGroup(m.axes, "taste_scene", "m_taste_scene", ["men", mKey, "axes", "taste_scene"]), L('tab2.man.taste_scene_tip'), true, "axes.taste_scene"],
    [L('tab2.man.approach'), createAxisPillGroup(m.axes, "approach", "m_approach", ["men", mKey, "axes", "approach"]), L('tab2.man.approach_tip'), true, "axes.approach"],
    [L('tab2.man.keep'), createAxisPillGroup(m.axes, "keep", "m_keep", ["men", mKey, "axes", "keep"]), L('tab2.man.keep_tip'), true, "axes.keep"],
    [L('tab2.man.stance'), createAxisPillGroup(m.axes, "stance", "m_stance", ["men", mKey, "axes", "stance"]), L('tab2.man.stance_tip'), true, "axes.stance"],
    [L('tab2.man.roughness'), createAxisPillGroup(m.axes, "roughness", "roughness", ["men", mKey, "axes", "roughness"]), L('tab2.man.roughness_tip'), true, "axes.roughness"]
  ] : [
    [L('tab2.man.eagerness'), createPillGroup(m.axes, "eagerness", "eagerness", null, ["men", mKey, "axes", "eagerness"]), L('tab2.man.eagerness_tip'), true, "axes.eagerness"],
    [L('tab2.man.pushiness'), createPillGroup(m.axes, "pushiness", "pushiness", null, ["men", mKey, "axes", "pushiness"]), L('tab2.man.pushiness_tip'), true, "axes.pushiness"],
    [L('tab2.man.roughness'), createPillGroup(m.axes, "roughness", "roughness", null, ["men", mKey, "axes", "roughness"]), L('tab2.man.roughness_tip'), true, "axes.roughness"],
    [L('tab2.man.levity'), createPillGroup(m.axes, "levity", "levity", null, ["men", mKey, "axes", "levity"]), L('tab2.man.levity_tip'), true, "axes.levity"]
  ];
  axesRows.push([L('tab2.man_modal.lbl_talents'), createArrayTogglePills(m, "talents", talentPool, ["men", mKey, "talents"], true), null, true, "talents"]);

  const axesAndTalents = buildCard(L(v14 ? 'tab2.man_modal.card_axes_v14' : 'tab2.man_modal.card_axes'), axesRows);
  grid.appendChild(axesAndTalents);

  body.appendChild(grid);
}

// ==========================================
// 實驗性：新增房客彈窗 ＋ 單行精簡入口 ＋ 本次新增房客安全刪除
// ==========================================
function formatRoomLabelSimple(roomId) {
  if (!roomId) return L('common.none');
  const k = `map.room.${roomId}`;
  const t = L(k);
  return (t && t !== k) ? t : roomId;
}

function confirmAndRemoveSessionMan(mKey) {
  if (typeof isSessionAddedMan !== 'function' || !isSessionAddedMan(mKey)) return;
  const man = saveData?.men?.[mKey];
  if (!man) return;
  const roomLbl = formatRoomLabelSimple(man.own_room);
  const ok = confirm(L('tab2.add_man.confirm_del', {
    name: man.name || mKey,
    key: mKey,
    room: roomLbl
  }));
  if (!ok) return;
  const res = removeSessionAddedResidentMan(mKey);
  if (res.ok) {
    lastAddedManFeedback = L('tab2.add_man.removed_msg', {
      name: res.name,
      key: res.manKey,
      seq: res.menSeq
    });
    if (typeof renderSubNav === 'function') renderSubNav();
    notifyDataChanged();
  }
}

function openAddResidentModal() {
  lastAddedManFeedback = '';
  openModal(L('tab2.add_man.modal_title'), renderAddResidentModal);
}

function renderAddResidentModal(body) {
  const wrap = document.createElement('div');
  wrap.className = 'add-man-modal-body';

  const manKeys = getActiveManKeys();
  const v14Mode = manKeys.some(k => typeof isManV14 === 'function' && isManV14(saveData.men[k]))
    || (typeof isV14Save === 'function' && isV14Save());
  const housing = (typeof getResidentHousingStatus === 'function')
    ? getResidentHousingStatus(saveData)
    : { activeMenCount: manKeys.length, maxMen: 5, freeHouseRooms: [], freeNagayaRooms: [] };
  const totalFree = housing.freeHouseRooms.length + housing.freeNagayaRooms.length;
  const isAtCap = housing.activeMenCount >= housing.maxMen;

  // 1. 狀態徽章列
  const statusBar = document.createElement('div');
  statusBar.className = 'add-man-meta';
  statusBar.style.marginBottom = '12px';
  statusBar.innerHTML = `
    <span class="mini-tag ${isAtCap ? 'warn' : 'info'}">${L('tab2.add_man.badge_count', { cur: housing.activeMenCount, max: housing.maxMen })}</span>
    <span class="mini-tag ${housing.freeHouseRooms.length === 0 ? 'warn' : ''}" title="${L('tab2.add_man.house_tip')}">${L('tab2.add_man.badge_house', { n: housing.freeHouseRooms.length })}</span>
    <span class="mini-tag ${housing.freeNagayaRooms.length === 0 ? 'warn' : ''}" title="${L('tab2.add_man.nagaya_tip')}">${L('tab2.add_man.badge_nagaya', { n: housing.freeNagayaRooms.length })}</span>
  `;
  wrap.appendChild(statusBar);

  // 2. 新增設定表單卡（新增完不自動關閉彈窗，方便連續新增多位房客）
  const formCard = document.createElement('div');
  formCard.className = 'card';
  formCard.style.cssText = 'background:#11111b; margin-bottom:12px;';

  // (a) 自訂姓名（選填）+ 骰子隨機名
  const nameRow = document.createElement('div');
  nameRow.className = 'field';
  const nameLbl = document.createElement('label');
  nameLbl.textContent = L('tab2.add_man.lbl_name');
  nameLbl.title = L('tab2.add_man.name_tip');

  const nameCtrl = document.createElement('div');
  nameCtrl.className = 'ctrl-wrap';
  const nameInp = document.createElement('input');
  nameInp.type = 'text';
  nameInp.className = 'w-sel-md';
  nameInp.placeholder = L('tab2.add_man.name_ph');
  nameInp.value = addManCustomName;
  nameInp.oninput = (e) => { addManCustomName = e.target.value; };

  const diceBtn = document.createElement('button');
  diceBtn.type = 'button';
  diceBtn.className = 'small-btn secondary';
  diceBtn.textContent = '🎲';
  diceBtn.title = L('tab2.recruits.btn_reroll_name_tip');
  diceBtn.onclick = () => {
    addManCustomName = (typeof pickRandomRecruitName === 'function') ? pickRandomRecruitName([]) : '';
    nameInp.value = addManCustomName;
  };
  nameCtrl.append(nameInp, diceBtn);
  nameRow.append(nameLbl, nameCtrl);
  formCard.appendChild(nameRow);

  // (b) 入住房間 / 區域（支援自動配房與直接指定任一空房）
  const roomRow = document.createElement('div');
  roomRow.className = 'field';
  const roomLbl = document.createElement('label');
  roomLbl.textContent = L('tab2.add_man.lbl_room');
  roomLbl.title = L('tab2.add_man.zone_tip');

  const roomSel = document.createElement('select');
  roomSel.className = 'w-sel-lg';

  const validChoices = new Set(['auto', 'house', 'nagaya']);
  const autoGrp = document.createElement('optgroup');
  autoGrp.label = L('tab2.add_man.grp_auto');
  [
    ['auto',   L('tab2.add_man.zone_auto'), totalFree === 0],
    ['house',  L('tab2.add_man.zone_house', { n: housing.freeHouseRooms.length }), housing.freeHouseRooms.length === 0],
    ['nagaya', L('tab2.add_man.zone_nagaya', { n: housing.freeNagayaRooms.length }), housing.freeNagayaRooms.length === 0]
  ].forEach(([val, lbl, isDis]) => {
    const o = document.createElement('option');
    o.value = val;
    o.textContent = lbl;
    if (isDis && val !== 'auto') o.disabled = true;
    autoGrp.appendChild(o);
  });
  roomSel.appendChild(autoGrp);

  if (housing.freeHouseRooms.length > 0) {
    const hGrp = document.createElement('optgroup');
    hGrp.label = L('tab2.add_man.grp_house_rooms');
    housing.freeHouseRooms.forEach(rId => {
      validChoices.add(rId);
      const o = document.createElement('option');
      o.value = rId;
      o.textContent = `🏠 ${formatRoomLabelSimple(rId)} (${rId})`;
      hGrp.appendChild(o);
    });
    roomSel.appendChild(hGrp);
  }
  if (housing.freeNagayaRooms.length > 0) {
    const nGrp = document.createElement('optgroup');
    nGrp.label = L('tab2.add_man.grp_nagaya_rooms');
    housing.freeNagayaRooms.forEach(rId => {
      validChoices.add(rId);
      const o = document.createElement('option');
      o.value = rId;
      o.textContent = `🏘️ ${formatRoomLabelSimple(rId)} (${rId})`;
      nGrp.appendChild(o);
    });
    roomSel.appendChild(nGrp);
  }

  if (!validChoices.has(addManRoomPref)
    || (addManRoomPref === 'house' && housing.freeHouseRooms.length === 0)
    || (addManRoomPref === 'nagaya' && housing.freeNagayaRooms.length === 0)) {
    addManRoomPref = 'auto';
  }
  roomSel.value = addManRoomPref;
  roomSel.onchange = (e) => { addManRoomPref = e.target.value; };
  roomRow.append(roomLbl, roomSel);
  formCard.appendChild(roomRow);

  // (c) 初始面板 / 隨機原型
  const modeRow = document.createElement('div');
  modeRow.className = 'field';
  const modeLbl = document.createElement('label');
  modeLbl.textContent = L('tab2.add_man.lbl_mode');
  modeLbl.title = L('tab2.add_man.mode_tip');

  const modeSel = document.createElement('select');
  modeSel.className = 'w-sel-lg';
  const availArch = (typeof getAvailableRecruitArchetypeKeys === 'function')
    ? getAvailableRecruitArchetypeKeys(v14Mode)
    : (typeof RECRUIT_ARCHETYPES !== 'undefined' ? Object.keys(RECRUIT_ARCHETYPES) : []);
  if (v14Mode && addManModePref === 'futanari') addManModePref = 'default';
  [
    ['default',          L('tab2.add_man.mode_default')],
    ['random_archetype', L('tab2.recruits.mode_random_arch')],
    ['chaos',            L('tab2.recruits.mode_chaos')],
    ...availArch.map(k => [k, L(`tab2.recruits.arch.${k}`)])
  ].forEach(([val, lbl]) => {
    const o = document.createElement('option');
    o.value = val;
    o.textContent = lbl;
    modeSel.appendChild(o);
  });
  modeSel.value = addManModePref;
  modeSel.onchange = (e) => { addManModePref = e.target.value; };
  modeRow.append(modeLbl, modeSel);
  formCard.appendChild(modeRow);

  // (d) 執行按鈕列
  const actRow = document.createElement('div');
  actRow.style.cssText = 'display:flex; justify-content:flex-end; align-items:center; gap:8px; margin-top:12px; padding-top:10px; border-top:1px dashed #313244;';

  const addBtn = document.createElement('button');
  addBtn.className = 'green-btn';
  addBtn.textContent = L('tab2.add_man.btn_confirm_add');
  addBtn.disabled = isAtCap || totalFree === 0;
  if (isAtCap) addBtn.title = L('tab2.add_man.err_max_men', { max: housing.maxMen });
  else if (totalFree === 0) addBtn.title = L('tab2.add_man.err_no_room');
  else addBtn.title = L('tab2.add_man.btn_tip');

  addBtn.onclick = () => {
    if (typeof addExperimentalResidentMan !== 'function') return;
    const isZoneChoice = ['auto', 'house', 'nagaya'].includes(addManRoomPref);
    const res = addExperimentalResidentMan({
      zone: isZoneChoice ? addManRoomPref : 'auto',
      roomId: isZoneChoice ? '' : addManRoomPref,
      customName: addManCustomName,
      profileMode: addManModePref
    });
    if (!res.ok) {
      const msgKey = res.reason === 'max_men'
        ? 'tab2.add_man.err_max_men'
        : (res.reason === 'no_house_room'
            ? 'tab2.add_man.err_no_house'
            : (res.reason === 'no_nagaya_room' ? 'tab2.add_man.err_no_nagaya' : 'tab2.add_man.err_no_room'));
      alert(L(msgKey, { max: housing.maxMen }));
      return;
    }
    addManCustomName = '';
    if (!isZoneChoice) addManRoomPref = 'auto';
    lastAddedManFeedback = L('tab2.add_man.added_msg', {
      name: res.name,
      key: res.manKey,
      room: formatRoomLabelSimple(res.roomId),
      seq: res.menSeq
    });
    if (typeof renderSubNav === 'function') renderSubNav();
    notifyDataChanged();
  };

  actRow.appendChild(addBtn);
  formCard.appendChild(actRow);

  const noteDiv = document.createElement('div');
  noteDiv.className = 'add-man-note';
  noteDiv.textContent = L('tab2.add_man.housing_note');
  formCard.appendChild(noteDiv);

  if (lastAddedManFeedback) {
    const fb = document.createElement('div');
    fb.className = 'add-man-feedback';
    fb.textContent = lastAddedManFeedback;
    formCard.appendChild(fb);
  }
  wrap.appendChild(formCard);

  // 3. 本次新增房客清單（提供當場安全刪除）
  const sessionAddedKeys = manKeys.filter(k => typeof isSessionAddedMan === 'function' && isSessionAddedMan(k));
  const sessCard = document.createElement('div');
  sessCard.className = 'card';
  sessCard.style.background = '#11111b';
  sessCard.innerHTML = `
    <h3>${L('tab2.add_man.session_title', { n: sessionAddedKeys.length })}</h3>
    <div class="hint" style="margin-bottom:8px;">${L('tab2.add_man.session_hint')}</div>
  `;

  if (sessionAddedKeys.length === 0) {
    const emptyEl = document.createElement('div');
    emptyEl.style.cssText = 'font-size:0.82em; color:var(--text-muted);';
    emptyEl.textContent = L('tab2.add_man.session_empty');
    sessCard.appendChild(emptyEl);
  } else {
    const listEl = document.createElement('div');
    listEl.className = 'add-man-session-list';
    sessionAddedKeys.forEach(mKey => {
      const mObj = saveData.men[mKey];
      const item = document.createElement('div');
      item.className = 'add-man-session-item';

      const info = document.createElement('div');
      info.style.cssText = 'display:flex; align-items:center; gap:7px; flex-wrap:wrap;';
      info.innerHTML = `<strong>🧑 ${mObj.name || mKey}</strong><span class="mini-tag">${mKey}</span><span class="mini-tag info">📍 ${formatRoomLabelSimple(mObj.own_room)}</span>`;

      const delBtn = document.createElement('button');
      delBtn.className = 'danger-btn';
      delBtn.textContent = L('tab2.add_man.btn_del_short');
      delBtn.title = L('tab2.add_man.btn_del_tip');
      delBtn.onclick = () => confirmAndRemoveSessionMan(mKey);

      item.append(info, delBtn);
      listEl.appendChild(item);
    });
    sessCard.appendChild(listEl);
  }

  wrap.appendChild(sessCard);
  body.appendChild(wrap);
}

// 精簡「+」新增房客按鈕（滿 5 人自動隱藏；無空房時變灰並保留懸停提示說明原因）
function createAddResidentPlusBtn() {
  const housing = (typeof getResidentHousingStatus === 'function')
    ? getResidentHousingStatus(saveData)
    : { activeMenCount: getActiveManKeys().length, maxMen: 5, freeHouseRooms: [], freeNagayaRooms: [] };

  if (housing.activeMenCount >= housing.maxMen) return null;

  const totalFree = housing.freeHouseRooms.length + housing.freeNagayaRooms.length;
  const noRoom = totalFree === 0;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = `add-man-plus-btn${noRoom ? ' is-disabled' : ''}`;
  btn.textContent = '+';
  btn.setAttribute('aria-label', L('tab2.add_man.btn_add'));
  if (noRoom) {
    btn.setAttribute('aria-disabled', 'true');
    btn.title = L('tab2.add_man.err_no_room');
    btn.onclick = (e) => { e.preventDefault(); };
  } else {
    btn.title = L('tab2.add_man.btn_open_modal_tip');
    btn.onclick = () => openAddResidentModal();
  }
  return btn;
}

// ==========================================
// 全角色橫向對比總表（主分頁 2）
// ==========================================
function renderMenCompareMatrix(area) {
  const manKeys = getActiveManKeys();
  const v14 = manKeys.some(k => typeof isManV14 === 'function' && isManV14(saveData.men[k]))
    || (typeof isV14Save === 'function' && isV14Save());
  const plusBtn = createAddResidentPlusBtn();

  if (manKeys.length === 0) {
    const emptyCard = document.createElement('div');
    emptyCard.className = 'card men-matrix-empty-row';
    const msg = document.createElement('div');
    msg.style.color = 'var(--text-sub)';
    msg.textContent = L('tab2.men_matrix.empty');
    emptyCard.appendChild(msg);
    if (plusBtn) {
      plusBtn.classList.add('is-compact');
      emptyCard.appendChild(plusBtn);
    }
    area.appendChild(emptyCard);
    return;
  }

  const wrap = document.createElement('div');
  wrap.className = 'compare-wrap';

  const hintDiv = document.createElement('div');
  hintDiv.className = 'hint';
  hintDiv.innerHTML = L('tab2.men_matrix.hint');
  wrap.appendChild(hintDiv);

  const tbl = document.createElement('table');
  tbl.className = `compare-table${manKeys.length <= 3 ? ' is-few-cols' : ''}`;

  const thead = document.createElement('thead');
  const hRow = document.createElement('tr');
  hRow.innerHTML = `<th>${L('tab2.men_matrix.th_item')}</th>`;
  manKeys.forEach(mKey => {
    const man = saveData.men[mKey];
    const th = document.createElement('th');
    const linkDiv = document.createElement('div');
    linkDiv.style.cssText = 'display:flex; justify-content:center; align-items:center; gap:6px; margin-bottom:4px; flex-wrap:wrap;';
    linkDiv.innerHTML = `<span class="char-link" title="${L('tab2.jump_char_tip')}" onclick="jumpToCharacter('man:${mKey}')">${mKey} ↗</span>`;
    const bpBtn = document.createElement('button');
    bpBtn.className = 'small-btn secondary';
    bpBtn.style.cssText = 'padding:2px 6px; font-size:0.78em;';
    bpBtn.textContent = L('bp.btn_open_modal');
    bpBtn.onclick = () => openBlueprintModal({
      type: 'man',
      title: L('bp.man_modal_title', { name: man.name || mKey }),
      hint: L('bp.man_modal_hint', { name: man.name || mKey }),
      targetObj: man,
      targetKey: mKey,
      isRecruit: false
    });
    linkDiv.appendChild(bpBtn);

    if (typeof isSessionAddedMan === 'function' && isSessionAddedMan(mKey)) {
      const delBtn = document.createElement('button');
      delBtn.className = 'danger-btn';
      delBtn.style.cssText = 'padding:2px 6px; font-size:0.78em;';
      delBtn.textContent = '🗑️';
      delBtn.title = L('tab2.add_man.btn_del_tip');
      delBtn.onclick = () => confirmAndRemoveSessionMan(mKey);
      linkDiv.appendChild(delBtn);
    }

    th.appendChild(linkDiv);
    th.appendChild(createInput(man, "name", "text", null, (v) => { man.short = v; renderSubNav(); }, false, ["men", mKey, "name"]));
    hRow.appendChild(th);
  });
  thead.appendChild(hRow);
  tbl.appendChild(thead);

  const tbody = document.createElement('tbody');
  const addSectionRow = (title) => {
    const tr = document.createElement('tr');
    tr.className = 'section-divider';
    tr.innerHTML = `<td colspan="${manKeys.length + 1}">${title}</td>`;
    tbody.appendChild(tr);
  };
  const addCompareRow = (label, cellBuilder, rowDesc = "", paramKey = null) => {
    const tr = document.createElement('tr');
    const tdLabel = document.createElement('td');
    tdLabel.textContent = label;
    const tips = [rowDesc, paramKey ? L('common.param_prefix', { param: paramKey }) : null].filter(Boolean);
    if (tips.length > 0) { tdLabel.title = tips.join('｜'); tdLabel.style.cursor = "help"; }
    tr.appendChild(tdLabel);
    manKeys.forEach(mKey => {
      const td = document.createElement('td');
      td.appendChild(cellBuilder(saveData.men[mKey], mKey));
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  };

  const patKey = v14 ? "pattern" : "pattern_v13";

  addSectionRow(L('tab2.men_matrix.sec_base'));
  addCompareRow(L('tab2.man.pattern'), (m, k) => createAxisPillGroup(m, "pattern", patKey, ["men", k, "pattern"]), L('tab2.man.pattern_tip'), "pattern");
  addCompareRow(L('tab2.man.power'), (m, k) => createPillGroup(m, "power", "power", (newP) => {
    if (!v14) {
      const v = POWER_STAT_MAP[newP];
      if (v !== undefined) { m.charm = v; m.skill = v; m.vitality = v; m.stealth = v; }
    }
  }, ["men", k, "power"]), L(v14 ? 'tab2.man.power_tip_v14' : 'tab2.man.power_tip'), "power");

  addCompareRow(L('tab2.men_matrix.row_stats'), (m, k) => {
    const box = document.createElement('div');
    box.className = 'mini-stats';
    [
      [L('stat.charm'), 'charm'],
      [L('stat.skill'), 'skill'],
      [L('stat.vitality'), 'vitality'],
      [L('stat.stealth'), 'stealth'],
      [L('tab2.man.initiative_short'), 'initiative'],
      [L('tab2.man.money_short'), 'money']
    ].forEach(([lbl, prop]) => {
      const item = document.createElement('div');
      item.className = 'mini-stat-box';
      item.dataset.path = `men.${k}.${prop}`;
      item.title = L('common.param_prefix', { param: prop });
      item.innerHTML = `<span>${lbl}</span>`;
      const inp = document.createElement('input');
      inp.type = 'number'; inp.value = m[prop] ?? 0;
      inp.onchange = (e) => { m[prop] = Number(e.target.value); notifyDataChanged(); };
      item.appendChild(inp);
      box.appendChild(item);
    });
    return box;
  });

  addCompareRow(L('tab2.man.size'), (m, k) => createPillGroup(m, "size", "size", null, ["men", k, "size"]), L('tab2.man.size_tip'), "size");
  addCompareRow(L('tab2.man.cum_speed'), (m, k) => createPillGroup(m, "cum_speed", "cum_speed", null, ["men", k, "cum_speed"]), L('tab2.man.cum_speed_tip'), "cum_speed");
  if (!v14) {
    addCompareRow(L('tab2.man.favorite'), (m, k) => createPillGroup(m, "favorite", "favorite", null, ["men", k, "favorite"]), L('tab2.man.favorite_tip'), "favorite");
  }

  addSectionRow(L(v14 ? 'tab2.men_matrix.sec_axes_v14' : 'tab2.men_matrix.sec_axes'));
  if (v14) {
    addCompareRow(L('tab2.man.taste_trait'), (m, k) => createAxisPillGroup(m.axes || (m.axes = {}), "taste_trait", "m_taste_trait", ["men", k, "axes", "taste_trait"]), L('tab2.man.taste_trait_tip'), "axes.taste_trait");
    addCompareRow(L('tab2.man.taste_scene'), (m, k) => createAxisPillGroup(m.axes || (m.axes = {}), "taste_scene", "m_taste_scene", ["men", k, "axes", "taste_scene"]), L('tab2.man.taste_scene_tip'), "axes.taste_scene");
    addCompareRow(L('tab2.man.approach'), (m, k) => createAxisPillGroup(m.axes || (m.axes = {}), "approach", "m_approach", ["men", k, "axes", "approach"]), L('tab2.man.approach_tip'), "axes.approach");
    addCompareRow(L('tab2.man.keep'), (m, k) => createAxisPillGroup(m.axes || (m.axes = {}), "keep", "m_keep", ["men", k, "axes", "keep"]), L('tab2.man.keep_tip'), "axes.keep");
    addCompareRow(L('tab2.man.stance'), (m, k) => createAxisPillGroup(m.axes || (m.axes = {}), "stance", "m_stance", ["men", k, "axes", "stance"]), L('tab2.man.stance_tip'), "axes.stance");
    addCompareRow(L('tab2.man.roughness'), (m, k) => createAxisPillGroup(m.axes || (m.axes = {}), "roughness", "roughness", ["men", k, "axes", "roughness"]), L('tab2.man.roughness_tip'), "axes.roughness");
  } else {
    addCompareRow(L('tab2.man.eagerness'), (m, k) => createPillGroup(m.axes || (m.axes = {}), "eagerness", "eagerness", null, ["men", k, "axes", "eagerness"]), L('tab2.man.eagerness_tip'), "axes.eagerness");
    addCompareRow(L('tab2.man.pushiness'), (m, k) => createPillGroup(m.axes || (m.axes = {}), "pushiness", "pushiness", null, ["men", k, "axes", "pushiness"]), L('tab2.man.pushiness_tip'), "axes.pushiness");
    addCompareRow(L('tab2.man.roughness'), (m, k) => createPillGroup(m.axes || (m.axes = {}), "roughness", "roughness", null, ["men", k, "axes", "roughness"]), L('tab2.man.roughness_tip'), "axes.roughness");
    addCompareRow(L('tab2.man.levity'), (m, k) => createPillGroup(m.axes || (m.axes = {}), "levity", "levity", null, ["men", k, "axes", "levity"]), L('tab2.man.levity_tip'), "axes.levity");
  }

  addSectionRow(L('tab2.men_matrix.sec_talents'));
  const matrixTalents = getMenTalentsWithDetected(manKeys.map(k => saveData.men[k]), v14);
  matrixTalents.forEach(t => {
    addCompareRow(t.label, (m, k) => createMatrixTalentToggle(m, t, ["men", k, "talents"]), t.desc, t.id);
  });

  tbl.appendChild(tbody);
  if (plusBtn) {
    const stage = document.createElement('div');
    stage.className = `men-matrix-stage${manKeys.length <= 3 ? ' is-few-cols' : ''}`;
    stage.append(tbl, plusBtn);
    wrap.appendChild(stage);
  } else {
    wrap.appendChild(tbl);
  }
  area.appendChild(wrap);
  attachCompareScrollControls(area, wrap);
}

function renderHeroCompareMatrix(area) {
  const hKeys = getAllHeroineKeys();
  const wrap = document.createElement('div');
  wrap.className = 'compare-wrap';
  const tbl = document.createElement('table');
  tbl.className = 'compare-table';

  const thead = document.createElement('thead');
  const hRow = document.createElement('tr');
  hRow.innerHTML = `<th>${L('tab2.hero_matrix.th_item')}</th>`;
  hKeys.forEach(k => {
    const th = document.createElement('th');
    const headWrap = document.createElement('div');
    headWrap.style.cssText = 'display:flex; justify-content:center; align-items:center; gap:8px;';
    headWrap.innerHTML = `<span class="char-link" title="${L('tab2.jump_char_tip')}" onclick="jumpToCharacter('hero:${k}')">🎀 ${getHeroineName(k, true)} ↗</span>`;
    const bpBtn = document.createElement('button');
    bpBtn.className = 'small-btn secondary';
    bpBtn.style.cssText = 'padding:2px 6px; font-size:0.78em;';
    bpBtn.textContent = L('bp.btn_open_modal');
    bpBtn.onclick = () => openBlueprintModal({
      type: 'hero',
      title: L('bp.hero_modal_title', { name: getHeroineName(k) }),
      hint: L('bp.hero_modal_hint', { name: getHeroineName(k, true) }),
      targetObj: saveData.heroines[k],
      heroKey: k
    });
    headWrap.appendChild(bpBtn);
    th.appendChild(headWrap);
    hRow.appendChild(th);
  });
  thead.appendChild(hRow);
  tbl.appendChild(thead);

  const tbody = document.createElement('tbody');
  const addSection = (title) => {
    const tr = document.createElement('tr');
    tr.className = 'section-divider';
    tr.innerHTML = `<td colspan="${hKeys.length + 1}">${title}</td>`;
    tbody.appendChild(tr);
  };
  const addRow = (label, builder, desc = "", paramKey = null) => {
    const tr = document.createElement('tr');
    const tdL = document.createElement('td');
    tdL.textContent = label;
    const tips = [desc, paramKey ? L('common.param_prefix', { param: paramKey }) : null].filter(Boolean);
    if (tips.length > 0) { tdL.title = tips.join('｜'); tdL.style.cursor = "help"; }
    tr.appendChild(tdL);
    hKeys.forEach(k => {
      const td = document.createElement('td');
      const hObj = saveData.heroines[k];
      if (!hObj.traits) hObj.traits = {};
      if (!hObj.self) hObj.self = {};
      td.appendChild(builder(hObj, k));
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  };

  addSection(L('tab2.hero_matrix.sec_traits'));
  addRow(L('tab2.trait.fertility'), (h, k) => createPillGroup(h.self, "fertility", "fertility", null, ["heroines", k, "self", "fertility"]), L('tab2.trait.fertility_tip'), "self.fertility");
  addRow(L('tab2.trait.sociability'), (h, k) => createPillGroup(h.traits, "sociability", "h_sociability", null, ["heroines", k, "traits", "sociability"]), "", "traits.sociability");
  addRow(L('tab2.trait.chastity'), (h, k) => createPillGroup(h.traits, "chastity", "h_chastity", null, ["heroines", k, "traits", "chastity"]), "", "traits.chastity");
  addRow(L('tab2.trait.fickleness'), (h, k) => createPillGroup(h.traits, "fickleness", "h_fickleness", null, ["heroines", k, "traits", "fickleness"]), "", "traits.fickleness");
  addRow(L('tab2.trait.jealousy'), (h, k) => createPillGroup(h.traits, "jealousy", "h_jealousy", null, ["heroines", k, "traits", "jealousy"]), "", "traits.jealousy");
  addRow(L('tab2.trait.initiative'), (h, k) => createPillGroup(h.traits, "initiative", "h_initiative", null, ["heroines", k, "traits", "initiative"]), "", "traits.initiative");
  addRow(L('tab2.trait.sensitivity'), (h, k) => createPillGroup(h.traits, "sensitivity", "h_sensitivity", null, ["heroines", k, "traits", "sensitivity"]), "", "traits.sensitivity");
  addRow(L('tab2.trait.loneliness'), (h, k) => createPillGroup(h.traits, "loneliness", "h_loneliness", null, ["heroines", k, "traits", "loneliness"]), "", "traits.loneliness");
  addRow(L('tab2.trait.libido'), (h, k) => createPillGroup(h.traits, "libido", "h_libido", null, ["heroines", k, "traits", "libido"]), "", "traits.libido");
  addRow(L('tab2.trait.shyness'), (h, k) => createPillGroup(h.traits, "shyness", "h_shyness", null, ["heroines", k, "traits", "shyness"]), "", "traits.shyness");

  addSection(L('tab2.hero_matrix.sec_talents'));
  INNATE_HEROINE_TALENTS.forEach(t => {
    addRow(t.label, (h, k) => createMatrixTalentToggle(h, t, ["heroines", k, "talents"]), t.desc, t.id);
  });

  tbl.appendChild(tbody);
  wrap.appendChild(tbl);
  area.appendChild(wrap);
  attachCompareScrollControls(area, wrap);
}
