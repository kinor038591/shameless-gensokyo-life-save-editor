// === 共用彈窗：⚙️ 房客管理（新增、編號排序草稿、補齊缺號、房間變更與安全刪除）[實驗] ===

let manManageShowLocked = false;
let manManageAllowOverCap = false;
let manManageAllowHomeless = false;
let manManageDraft = null; // Array<{ origKey, targetKey }>，僅在有未套用順序變更時存在
let lastManManageFeedback = '';

if (typeof registerSessionResetHook === 'function') {
  registerSessionResetHook(() => {
    manManageAllowOverCap = false;
    manManageAllowHomeless = false;
    manManageDraft = null;
    lastManManageFeedback = '';
  });
}

function formatRoomLabelSimple(roomId) {
  if (!roomId) return L('common.none');
  if (typeof formatDynamicRoomLabel === 'function') {
    return formatDynamicRoomLabel(roomId, { withBuildingPrefix: true });
  }
  const t = L(`map.room.${roomId}`);
  return (t && t !== `map.room.${roomId}`) ? t : roomId;
}

function _getSessionAddedManKeysSorted() {
  return getActiveManKeys()
    .filter(k => typeof isSessionAddedMan === 'function' && isSessionAddedMan(k))
    .sort((a, b) => parseManNum(a) - parseManNum(b));
}

function _getLockedManKeysSorted() {
  const allKeys = Object.keys(saveData?.men || {});
  return allKeys
    .filter(k => !(typeof isSessionAddedMan === 'function' && isSessionAddedMan(k)))
    .sort((a, b) => parseManNum(a) - parseManNum(b));
}

function _getEffectiveDraftEntries() {
  const liveSessionKeys = _getSessionAddedManKeysSorted();
  if (!manManageDraft) {
    return liveSessionKeys.map(k => ({ origKey: k, targetKey: k }));
  }
  const liveSet = new Set(liveSessionKeys);
  const validDraft = manManageDraft.filter(item => liveSet.has(item.origKey));
  if (validDraft.length !== liveSessionKeys.length) {
    manManageDraft = null;
    return liveSessionKeys.map(k => ({ origKey: k, targetKey: k }));
  }
  return [...validDraft].sort((a, b) => parseManNum(a.targetKey) - parseManNum(b.targetKey));
}

function _getPendingOrderChangePairs() {
  if (!manManageDraft) return [];
  return _getEffectiveDraftEntries().filter(x => x.origKey !== x.targetKey);
}

function _hasPendingOrderChanges() {
  return _getPendingOrderChangePairs().length > 0;
}

function _normalizeOrClearDraft(entries) {
  const sorted = [...entries].sort((a, b) => parseManNum(a.targetKey) - parseManNum(b.targetKey));
  if (sorted.every(x => x.origKey === x.targetKey)) {
    manManageDraft = null;
  } else {
    manManageDraft = sorted;
  }
}

function _swapDraftEntry(origKey, delta) {
  const entries = _getEffectiveDraftEntries().map(x => ({ ...x }));
  const idx = entries.findIndex(x => x.origKey === origKey);
  const swapIdx = idx + delta;
  if (idx < 0 || swapIdx < 0 || swapIdx >= entries.length) return;

  const tmpTarget = entries[idx].targetKey;
  entries[idx].targetKey = entries[swapIdx].targetKey;
  entries[swapIdx].targetKey = tmpTarget;
  _normalizeOrClearDraft(entries);
}

function _fillDraftGaps() {
  const entries = _getEffectiveDraftEntries();
  if (entries.length === 0) return;
  const orderedOrigKeys = entries.map(x => x.origKey);
  const res = computeCompactSessionManMap(orderedOrigKeys, saveData, initialSaveData);
  _normalizeOrClearDraft(res.pairs);
}

function _canFillGapsNow() {
  const entries = _getEffectiveDraftEntries();
  if (entries.length === 0) return false;
  const orderedOrigKeys = entries.map(x => x.origKey);
  const res = computeCompactSessionManMap(orderedOrigKeys, saveData, initialSaveData);
  return res.pairs.some((p, i) => p.targetKey !== entries[i].targetKey);
}

async function confirmAndRemoveSessionMan(mKey) {
  if (typeof isSessionAddedMan !== 'function' || !isSessionAddedMan(mKey)) return;
  const man = saveData?.men?.[mKey];
  if (!man) return;
  const roomLbl = formatRoomLabelSimple(man.own_room);
  const ok = await showConfirmDialog(L('modal.man_manage.confirm_del', {
    name: man.name || mKey,
    key: mKey,
    room: roomLbl
  }), { danger: true });
  if (!ok) return;
  const res = removeSessionAddedResidentMan(mKey);
  if (res.ok) {
    manManageDraft = null;
    lastManManageFeedback = L('modal.man_manage.removed_msg', {
      name: res.name,
      key: res.manKey,
      seq: res.menSeq
    });
    if (typeof renderSubNav === 'function') renderSubNav();
    notifyDataChanged();
  }
}

function openManManageModal() {
  manManageDraft = null;
  lastManManageFeedback = '';
  openModal(L('modal.man_manage.modal_title'), renderManManageModal, {
    beforeClose: async () => {
      const pending = _getPendingOrderChangePairs();
      if (pending.length === 0) return true;
      const discard = await showConfirmDialog(L('modal.man_manage.confirm_discard_order', { n: pending.length }), { danger: true });
      if (!discard) return false;
      manManageDraft = null;
      return true;
    }
  });
}

// 向後相容別名
function openAddResidentModal() {
  openManManageModal();
}

function _buildSessionRoomSelect(mKey, currentRoomId, disabled, disabledTip, onRoomChanged, { allowHomeless = false } = {}) {
  const sel = document.createElement('select');
  sel.className = 'man-room-select';
  sel.disabled = disabled;
  sel.title = disabled ? disabledTip : L('modal.man_manage.room_sel_tip');

  if (allowHomeless || !currentRoomId) {
    const hlOpt = document.createElement('option');
    hlOpt.value = '';
    hlOpt.textContent = L('modal.man_manage.opt_homeless');
    if (!currentRoomId) hlOpt.selected = true;
    sel.appendChild(hlOpt);
  }

  const addGroup = (label, roomIds, icon) => {
    const og = document.createElement('optgroup');
    og.label = label;
    roomIds.forEach(rId => {
      const o = document.createElement('option');
      o.value = rId;
      const occ = (typeof getRoomOccupantInfo === 'function') ? getRoomOccupantInfo(rId, mKey, saveData) : null;
      const roomLbl = (typeof formatDynamicRoomLabel === 'function')
        ? formatDynamicRoomLabel(rId, { withBuildingPrefix: false })
        : formatRoomLabelSimple(rId);
      o.textContent = `${icon} ${roomLbl}`;
      if (occ) {
        o.disabled = true;
      }
      if (rId === currentRoomId) o.selected = true;
      og.appendChild(o);
    });
    sel.appendChild(og);
  };

  addGroup(L('modal.man_manage.grp_house_rooms'), MANSION_ROOMS_REV, '🏠');
  addGroup(L('modal.man_manage.grp_nagaya_rooms'), NAGAYA_SINGLE_ROOMS, '🛖');

  if (currentRoomId && sel.value !== currentRoomId) {
    const rawOpt = document.createElement('option');
    rawOpt.value = currentRoomId;
    rawOpt.textContent = formatRoomLabelSimple(currentRoomId);
    rawOpt.selected = true;
    sel.insertBefore(rawOpt, sel.firstChild);
  }

  sel.onchange = (e) => {
    if (disabled) return;
    const nextRoom = e.target.value;
    if (typeof onRoomChanged === 'function') onRoomChanged(nextRoom);
  };
  return sel;
}

function renderManManageModal(body) {
  body.innerHTML = '';
  const wrap = document.createElement('div');
  wrap.className = 'add-man-modal-body';

  const manKeys = getActiveManKeys();
  const housing = (typeof getResidentHousingStatus === 'function')
    ? getResidentHousingStatus(saveData)
    : { activeMenCount: manKeys.length, maxMen: 5, expMaxMen: 10, isOverCap: manKeys.length > 5, freeHouseRooms: [], freeNagayaRooms: [] };
  const totalFree = housing.freeHouseRooms.length + housing.freeNagayaRooms.length;
  const effCap = manManageAllowOverCap ? (housing.expMaxMen || 10) : housing.maxMen;
  const isAtCap = housing.activeMenCount >= effCap;
  const isOverNativeCap = housing.activeMenCount > housing.maxMen;
  const draftEntries = _getEffectiveDraftEntries();
  const pendingPairs = _getPendingOrderChangePairs();
  const hasPending = pendingPairs.length > 0;
  const canAddWithRoom = !isAtCap && (totalFree > 0 || manManageAllowHomeless) && !hasPending;
  const lockedKeys = _getLockedManKeysSorted();
  const pendingLockTip = L('modal.man_manage.pending_lock_tip');

  // 1. 頂部操作卡：狀態徽章 ＋ 一鍵新增 ＋ 補齊缺號 ＋ 鎖定編號顯示開關
  const topCard = document.createElement('div');
  topCard.className = 'card';
  topCard.style.cssText = 'background:#11111b; margin-bottom:12px;';

  const statusBar = document.createElement('div');
  statusBar.className = 'add-man-meta';
  statusBar.style.marginBottom = '10px';
  const countBadgeTxt = isOverNativeCap
    ? L('modal.man_manage.badge_count_over', { cur: housing.activeMenCount, max: housing.maxMen })
    : L('modal.man_manage.badge_count', { cur: housing.activeMenCount, max: effCap });
  statusBar.innerHTML = `
    <span class="mini-tag ${isAtCap || isOverNativeCap ? 'warn' : 'info'}">${escapeHtml(countBadgeTxt)}</span>
    <span class="mini-tag ${housing.freeHouseRooms.length === 0 ? 'warn' : ''}" title="${escapeHtml(L('modal.man_manage.house_tip'))}">${escapeHtml(L('modal.man_manage.badge_house', { n: housing.freeHouseRooms.length }))}</span>
    <span class="mini-tag ${housing.freeNagayaRooms.length === 0 ? 'warn' : ''}" title="${escapeHtml(L('modal.man_manage.nagaya_tip'))}">${escapeHtml(L('modal.man_manage.badge_nagaya', { n: housing.freeNagayaRooms.length }))}</span>
  `;
  topCard.appendChild(statusBar);

  const actionRow = document.createElement('div');
  actionRow.style.cssText = 'display:flex; flex-wrap:wrap; align-items:center; gap:8px;';

  // (a) 一鍵新增房客（最小空號、標準開局面板、自動配房 room_5→1 滿轉長屋 5→1；啟用流浪漢時滿房亦可新增無住房）
  const addBtn = document.createElement('button');
  addBtn.type = 'button';
  addBtn.className = 'small-btn green-btn';
  addBtn.textContent = L('modal.man_manage.btn_add');
  addBtn.disabled = !canAddWithRoom;
  if (hasPending) addBtn.title = pendingLockTip;
  else if (isAtCap) addBtn.title = L('modal.man_manage.err_max_men', { max: effCap });
  else if (totalFree === 0 && !manManageAllowHomeless) addBtn.title = L('modal.man_manage.err_no_room');
  else addBtn.title = L('modal.man_manage.btn_tip');

  addBtn.onclick = () => {
    if (hasPending || typeof addExperimentalResidentMan !== 'function') return;
    const res = addExperimentalResidentMan({
      zone: 'auto',
      profileMode: 'default',
      allowOverCap: manManageAllowOverCap,
      allowHomeless: manManageAllowHomeless
    });
    if (!res.ok) {
      showToast(res.reason === 'max_men'
        ? L('modal.man_manage.err_max_men', { max: effCap })
        : L('modal.man_manage.err_no_room'), { type: 'warn' });
      return;
    }
    lastManManageFeedback = L('modal.man_manage.added_msg', {
      name: res.name,
      key: res.manKey,
      room: res.roomId ? formatRoomLabelSimple(res.roomId) : L('modal.man_manage.opt_homeless'),
      seq: res.menSeq
    });
    if (typeof renderSubNav === 'function') renderSubNav();
    notifyDataChanged();
  };
  actionRow.appendChild(addBtn);

  if (manManageAllowHomeless) {
    const addHlBtn = document.createElement('button');
    addHlBtn.type = 'button';
    addHlBtn.className = 'small-btn purple-btn';
    addHlBtn.textContent = L('modal.man_manage.btn_add_homeless');
    addHlBtn.title = hasPending ? pendingLockTip : L('modal.man_manage.btn_add_homeless_tip');
    addHlBtn.disabled = isAtCap || hasPending;
    addHlBtn.onclick = () => {
      if (hasPending || typeof addExperimentalResidentMan !== 'function') return;
      const res = addExperimentalResidentMan({
        zone: 'homeless',
        profileMode: 'default',
        allowOverCap: manManageAllowOverCap,
        allowHomeless: true
      });
      if (!res.ok) {
        showToast(L('modal.man_manage.err_max_men', { max: effCap }), { type: 'warn' });
        return;
      }
      lastManManageFeedback = L('modal.man_manage.added_msg', {
        name: res.name,
        key: res.manKey,
        room: L('modal.man_manage.opt_homeless'),
        seq: res.menSeq
      });
      if (typeof renderSubNav === 'function') renderSubNav();
      notifyDataChanged();
    };
    actionRow.appendChild(addHlBtn);
  }

  // (b) 補齊缺號（寫入草稿，確認後才實際重映射）
  const canFill = _canFillGapsNow();
  const fillBtn = document.createElement('button');
  fillBtn.type = 'button';
  fillBtn.className = 'small-btn secondary';
  fillBtn.textContent = L('modal.man_manage.btn_fill_gaps');
  fillBtn.disabled = !canFill;
  fillBtn.title = canFill ? L('modal.man_manage.btn_fill_gaps_tip') : L('modal.man_manage.no_gaps_tip');
  fillBtn.onclick = () => {
    _fillDraftGaps();
    renderManManageModal(body);
  };
  actionRow.appendChild(fillBtn);

  // (c) 顯示既有／已離開鎖定編號開關
  const lockedLbl = document.createElement('label');
  lockedLbl.style.cssText = 'display:inline-flex; align-items:center; gap:5px; font-size:0.82em; color:var(--text-sub); cursor:pointer; user-select:none; margin-left:auto;';
  lockedLbl.title = L('modal.man_manage.show_locked_tip');
  const lockedChk = document.createElement('input');
  lockedChk.type = 'checkbox';
  lockedChk.checked = manManageShowLocked;
  lockedChk.onchange = (e) => {
    manManageShowLocked = e.target.checked;
    renderManManageModal(body);
  };
  lockedLbl.append(
    lockedChk,
    document.createTextNode(L('modal.man_manage.show_locked', { n: lockedKeys.length }))
  );
  actionRow.appendChild(lockedLbl);

  topCard.appendChild(actionRow);

  // 實驗選項列：突破 5 人上限（預設關閉）＋ 允許無住房流浪漢（預設關閉）
  const expRow = document.createElement('div');
  expRow.style.cssText = 'display:flex; flex-wrap:wrap; align-items:center; gap:12px; margin-top:10px; padding-top:8px; border-top:1px dashed #313244;';

  const mkExpToggle = (checked, labelText, tipText, onChg) => {
    const lbl = document.createElement('label');
    lbl.style.cssText = 'display:inline-flex; align-items:center; gap:5px; font-size:0.82em; color:#f9e2af; cursor:pointer; user-select:none;';
    lbl.title = tipText;
    const chk = document.createElement('input');
    chk.type = 'checkbox';
    chk.checked = checked;
    chk.onchange = (e) => { onChg(e.target.checked); renderManManageModal(body); };
    lbl.append(chk, document.createTextNode(labelText));
    return lbl;
  };
  expRow.append(
    mkExpToggle(
      manManageAllowOverCap,
      L('modal.man_manage.exp_over_cap', { max: housing.expMaxMen || 10 }),
      L('modal.man_manage.exp_over_cap_tip', { max: housing.expMaxMen || 10 }),
      (v) => { manManageAllowOverCap = v; }
    ),
    mkExpToggle(
      manManageAllowHomeless,
      L('modal.man_manage.exp_homeless'),
      L('modal.man_manage.exp_homeless_tip'),
      (v) => { manManageAllowHomeless = v; }
    )
  );
  topCard.appendChild(expRow);

  if (manManageAllowOverCap || manManageAllowHomeless || isOverNativeCap) {
    const expWarn = document.createElement('div');
    expWarn.className = 'hint';
    expWarn.style.cssText = 'margin-top:8px; margin-bottom:0; border-left:3px solid #fab387; color:#fab387;';
    expWarn.textContent = L('modal.man_manage.exp_warn_banner');
    topCard.appendChild(expWarn);
  }

  const noteDiv = document.createElement('div');
  noteDiv.className = 'add-man-note';
  noteDiv.style.marginTop = '10px';
  noteDiv.textContent = L('modal.man_manage.housing_note');
  topCard.appendChild(noteDiv);

  if (lastManManageFeedback) {
    const fb = document.createElement('div');
    fb.className = 'add-man-feedback';
    fb.textContent = lastManManageFeedback;
    topCard.appendChild(fb);
  }
  wrap.appendChild(topCard);

  // 2. 房客清單卡（本次新增房客，視開關穿插顯示鎖定之既有／已離開房客）
  const listCard = document.createElement('div');
  listCard.className = 'card';
  listCard.style.background = '#11111b';
  listCard.innerHTML = `
    <h3>${L('modal.man_manage.session_title', { n: draftEntries.length })}</h3>
    <div class="hint" style="margin-bottom:8px;">${L('modal.man_manage.session_hint')}</div>
  `;

  // 組合顯示列（若開啟顯示鎖定編號，依目標編號數字順序混合穿插顯示）
  const displayRows = draftEntries.map((entry, idx) => ({
    kind: 'session',
    origKey: entry.origKey,
    targetKey: entry.targetKey,
    sessionIdx: idx,
    sortNum: parseManNum(entry.targetKey)
  }));
  if (manManageShowLocked) {
    lockedKeys.forEach(k => {
      displayRows.push({
        kind: 'locked',
        origKey: k,
        targetKey: k,
        sortNum: parseManNum(k)
      });
    });
  }
  displayRows.sort((a, b) => a.sortNum - b.sortNum);

  if (displayRows.length === 0) {
    const emptyEl = document.createElement('div');
    emptyEl.style.cssText = 'font-size:0.82em; color:var(--text-muted);';
    emptyEl.textContent = L('modal.man_manage.session_empty');
    listCard.appendChild(emptyEl);
  } else {
    const listEl = document.createElement('div');
    listEl.className = 'add-man-session-list';

    displayRows.forEach(row => {
      const mObj = saveData.men?.[row.origKey];
      if (!mObj) return;
      const item = document.createElement('div');
      item.className = 'add-man-session-item';

      const buildGoDepartBtn = (mKeyTarget) => {
        const goBtn = document.createElement('button');
        goBtn.type = 'button';
        goBtn.className = 'small-btn secondary';
        const lblLoc = L('modal.man_manage.btn_go_depart');
        goBtn.textContent = (lblLoc && lblLoc !== 'modal.man_manage.btn_go_depart') ? lblLoc : '↗ 前往請離';
        const tipLoc = L('modal.man_manage.btn_go_depart_tip');
        goBtn.title = (tipLoc && tipLoc !== 'modal.man_manage.btn_go_depart_tip')
          ? tipLoc
          : '前往情境劇本執行「🚪 請離房客（請出幻想鄉）」，支援差異預覽與單步復原';
        goBtn.onclick = async () => {
          const pending = _getPendingOrderChangePairs();
          if (pending.length > 0) {
            if (!(await showConfirmDialog(L('modal.man_manage.confirm_discard_order', { n: pending.length }), { danger: true }))) return;
            manManageDraft = null;
          }
          if (typeof closeAllModals === 'function') closeAllModals(true);
          if (typeof openScenarioWithPreset === 'function') {
            openScenarioWithPreset('depart_man', { mKey: mKeyTarget });
          } else if (typeof openMacroWithPreset === 'function') {
            openMacroWithPreset('depart_man', { mKey: mKeyTarget });
          } else if (typeof switchSection === 'function') {
            switchSection('map', 'housing_mgr');
          }
        };
        return goBtn;
      };

      if (row.kind === 'locked') {
        item.style.cssText = 'opacity:0.76; border-style:dashed; background:#181825;';
        const isGone = Boolean(mObj.gone);
        const lockTag = isGone ? L('modal.man_manage.tag_gone') : L('modal.man_manage.tag_existing');
        const info = document.createElement('div');
        info.style.cssText = 'display:flex; align-items:center; gap:7px; flex-wrap:wrap;';
        const roomHtml = !isGone
          ? (mObj.own_room
              ? `<span class="mini-tag">📍 ${escapeHtml(formatRoomLabelSimple(mObj.own_room))}</span>`
              : `<span class="mini-tag warn">${escapeHtml(L('modal.man_manage.homeless_badge'))}</span>`)
          : '';
        info.innerHTML = `<span class="mini-tag">${escapeHtml(row.origKey)}</span><strong>🧑 ${escapeHtml(mObj.name || row.origKey)}</strong><span class="mini-tag ${isGone ? 'warn' : ''}">${escapeHtml(lockTag)}</span>${roomHtml}`;

        const rightBox = document.createElement('div');
        rightBox.style.cssText = 'display:flex; align-items:center; gap:6px; flex-wrap:wrap;';
        const lockNote = document.createElement('span');
        lockNote.style.cssText = 'font-size:0.78em; color:var(--text-muted);';
        lockNote.textContent = lockTag;
        rightBox.appendChild(lockNote);
        if (!isGone) {
          rightBox.appendChild(buildGoDepartBtn(row.origKey));
        }
        item.title = L('modal.man_manage.locked_row_tip');
        item.append(info, rightBox);
        listEl.appendChild(item);
        return;
      }

      // 本次新增房客列
      const isChanged = row.origKey !== row.targetKey;
      if (isChanged) {
        item.style.borderColor = '#fab387';
        item.style.background = 'rgba(250, 179, 135, 0.07)';
      }

      const info = document.createElement('div');
      info.style.cssText = 'display:flex; align-items:center; gap:7px; flex-wrap:wrap;';
      const keyBadge = isChanged
        ? `<span class="mini-tag warn" style="font-weight:bold;">${escapeHtml(row.origKey)} ➔ ${escapeHtml(row.targetKey)}</span>`
        : `<span class="mini-tag info">🆕 ${escapeHtml(row.origKey)}</span>`;
      info.innerHTML = `${keyBadge}<strong>🧑 ${escapeHtml(mObj.name || row.origKey)}</strong>`;

      const controls = document.createElement('div');
      controls.style.cssText = 'display:flex; align-items:center; gap:6px; flex-wrap:wrap;';

      // 房間下拉選單（有未套用順序變更時暫時鎖定；啟用流浪漢開關時允許切換無住房）
      const roomSel = _buildSessionRoomSelect(row.origKey, mObj.own_room, hasPending, pendingLockTip, (nextRoom) => {
        const res = changeSessionManRoom(row.origKey, nextRoom, saveData, initialSaveData, { allowHomeless: manManageAllowHomeless });
        if (res.ok && !res.unchanged) {
          lastManManageFeedback = L('modal.man_manage.room_changed_msg', {
            name: res.name,
            key: res.manKey,
            room: res.roomId ? formatRoomLabelSimple(res.roomId) : L('modal.man_manage.opt_homeless')
          });
          notifyDataChanged();
        }
      }, { allowHomeless: manManageAllowHomeless });
      controls.appendChild(roomSel);

      // ▲ / ▼ 調整編號順序（僅修改草稿）
      const upBtn = document.createElement('button');
      upBtn.type = 'button';
      upBtn.className = 'small-btn secondary';
      upBtn.style.padding = '3px 7px';
      upBtn.textContent = '▲';
      upBtn.disabled = row.sessionIdx <= 0;
      upBtn.title = L('modal.man_manage.move_up_tip');
      upBtn.onclick = () => {
        _swapDraftEntry(row.origKey, -1);
        renderManManageModal(body);
      };

      const downBtn = document.createElement('button');
      downBtn.type = 'button';
      downBtn.className = 'small-btn secondary';
      downBtn.style.padding = '3px 7px';
      downBtn.textContent = '▼';
      downBtn.disabled = row.sessionIdx >= draftEntries.length - 1;
      downBtn.title = L('modal.man_manage.move_down_tip');
      downBtn.onclick = () => {
        _swapDraftEntry(row.origKey, 1);
        renderManManageModal(body);
      };

      // ↗ 前往請離引導鈕
      const goDepartBtn = buildGoDepartBtn(row.origKey);

      // 🗑️ 刪除按鈕（有未套用順序變更時暫時鎖定）
      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'danger-btn';
      delBtn.textContent = L('modal.man_manage.btn_del_short');
      delBtn.disabled = hasPending;
      delBtn.title = hasPending ? pendingLockTip : L('modal.man_manage.btn_del_tip');
      delBtn.onclick = () => {
        if (hasPending) return;
        confirmAndRemoveSessionMan(row.origKey);
      };

      controls.append(upBtn, downBtn, goDepartBtn, delBtn);
      item.append(info, controls);
      listEl.appendChild(item);
    });

    listCard.appendChild(listEl);
  }

  // 3. 待套用順序變更提示列（二次確認 ＋ 對比預覽 ＋ 一鍵還原）
  if (hasPending) {
    const pendingBar = document.createElement('div');
    pendingBar.style.cssText = 'margin-top:12px; padding:10px 12px; border-radius:6px; background:rgba(250,179,135,0.12); border:1px solid #fab387; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;';

    const leftMsg = document.createElement('div');
    leftMsg.style.cssText = 'font-size:0.84em; color:#fab387; font-weight:bold;';
    leftMsg.textContent = L('modal.man_manage.pending_bar', { n: pendingPairs.length });

    const btnWrap = document.createElement('div');
    btnWrap.style.cssText = 'display:flex; align-items:center; gap:8px; flex-wrap:wrap;';

    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'small-btn secondary';
    resetBtn.textContent = L('modal.man_manage.btn_reset_order');
    resetBtn.onclick = () => {
      manManageDraft = null;
      renderManManageModal(body);
    };

    const applyBtn = document.createElement('button');
    applyBtn.type = 'button';
    applyBtn.className = 'small-btn green-btn';
    applyBtn.textContent = L('modal.man_manage.btn_apply_order');
    applyBtn.onclick = async () => {
      const pairs = _getPendingOrderChangePairs();
      if (pairs.length === 0) return;
      const diffLines = pairs.map(p => {
        const name = saveData.men?.[p.origKey]?.name || p.origKey;
        return `• ${name}：${p.origKey} ➔ ${p.targetKey}`;
      }).join('\n');
      const ok = await showConfirmDialog(L('modal.man_manage.confirm_apply_order', { n: pairs.length, list: diffLines }));
      if (!ok) return;

      const idMap = {};
      pairs.forEach(p => { idMap[p.origKey] = p.targetKey; });
      const res = remapSessionManKeys(idMap);
      if (!res.ok) {
        const errLoc = L('modal.man_manage.err_remap_failed', { reason: res.reason });
        showToast((errLoc && errLoc !== 'modal.man_manage.err_remap_failed')
          ? errLoc
          : `房客編號變更套用失敗（原因：${res.reason}）。`, { type: 'error' });
        return;
      }
      manManageDraft = null;
      lastManManageFeedback = L('modal.man_manage.order_applied_msg', { n: res.count, seq: res.menSeq });
      if (typeof renderSubNav === 'function') renderSubNav();
      notifyDataChanged();
    };

    btnWrap.append(resetBtn, applyBtn);
    pendingBar.append(leftMsg, btnWrap);
    listCard.appendChild(pendingBar);
  }

  wrap.appendChild(listCard);
  body.appendChild(wrap);
}

// 方案 1：置於房客設計表正上方控制列右側的醒目按鈕（顯示目前房客數／上限，不佔用表格水平寬度）
function createManManageBarBtn() {
  const manKeys = (typeof getActiveManKeys === 'function') ? getActiveManKeys() : [];
  const housing = (typeof getResidentHousingStatus === 'function')
    ? getResidentHousingStatus(saveData)
    : { activeMenCount: manKeys.length, maxMen: 5 };
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'small-btn man-manage-bar-btn';
  btn.textContent = L('modal.man_manage.btn_manage_bar', {
    cur: housing.activeMenCount,
    max: housing.maxMen
  });
  btn.setAttribute('aria-label', L('modal.man_manage.modal_title'));
  btn.title = L('modal.man_manage.btn_open_modal_tip');
  btn.onclick = () => openManManageModal();
  return btn;
}

// 向後相容別名
function createManManageGearBtn() {
  return createManManageBarBtn();
}
function createAddResidentPlusBtn() {
  return createManManageBarBtn();
}
