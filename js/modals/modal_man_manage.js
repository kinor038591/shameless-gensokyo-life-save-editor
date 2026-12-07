// === 共用彈窗：➕ 實驗性新增房客與本次新增房客管理（v4.7：自 tab_2_design.js 抽離，純 v0.14+ 結構） ===

let addManRoomPref = 'auto';
let addManModePref = 'default';
let addManCustomName = '';
let lastAddedManFeedback = '';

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

  // (c) 初始面板 / 隨機原型（純 v0.14 5 原型）
  const modeRow = document.createElement('div');
  modeRow.className = 'field';
  const modeLbl = document.createElement('label');
  modeLbl.textContent = L('tab2.add_man.lbl_mode');
  modeLbl.title = L('tab2.add_man.mode_tip');

  const modeSel = document.createElement('select');
  modeSel.className = 'w-sel-lg';
  const availArch = (typeof getAvailableRecruitArchetypeKeys === 'function')
    ? getAvailableRecruitArchetypeKeys()
    : (typeof RECRUIT_ARCHETYPES !== 'undefined' ? Object.keys(RECRUIT_ARCHETYPES) : []);
  const validModes = new Set(['default', 'random_archetype', 'chaos', ...availArch]);
  if (!validModes.has(addManModePref)) addManModePref = 'default';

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
