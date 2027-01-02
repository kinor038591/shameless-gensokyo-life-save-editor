// === 主分頁「🗺️ 地圖與住房」（tab_housing.js）：🏠 住房・同居與請離中心（住戶管理 ＋ 入住同居 ＋ 請離房客） ===

let _housingActiveView = 'residents'; // 'residents' | 'housing' | 'depart_man'
let _estateShowNonResidents = false;

if (typeof registerSessionResetHook === 'function') {
  registerSessionResetHook(() => {
    _housingActiveView = 'residents';
    _estateShowNonResidents = false;
  });
}

function _housingL(key, fallback, vars = null) {
  if (typeof L === 'function') {
    const val = L(key, vars);
    if (val && val !== key) return val;
  }
  let out = String(fallback || '');
  if (vars) {
    Object.entries(vars).forEach(([k, v]) => {
      out = out.replaceAll(`{${k}}`, String(v));
    });
  }
  return out;
}

function renderResidentsManagerModal(body, opts = null) {
  const isEmbedded = Boolean(opts && opts.embedded);
  const ownRooms = (saveData.own_rooms && typeof saveData.own_rooms === 'object') ? saveData.own_rooms : {};
  const hKeys = getAllHeroineKeys().filter(k => Boolean(saveData.heroines?.[k]));
  const manKeys = getActiveManKeys();
  const occMap = buildPermanentRoomOccupantsMap();
  const sep = (window.CURRENT_LANG_CODE === 'en') ? ', ' : '、';

  const houseUsed = HOUSE_VACANT_ROOMS.filter(r => (occMap.get(r)?.length || 0) > 0).length;
  const nagayaUsed = NAGAYA_VACANT_ROOMS.filter(r => (occMap.get(r)?.length || 0) > 0).length;

  // B2-BUG-07：以 Set 去重計算同居女角人數（涵蓋主角房、女角同房、lodge_with 與與房客自然同房）
  const heroRoomCounts = new Map();
  hKeys.forEach(k => {
    const r = ownRooms[k];
    if (r && r !== 'room_pc') heroRoomCounts.set(r, (heroRoomCounts.get(r) || 0) + 1);
  });
  const manOwnRooms = new Set(manKeys.map(mk => saveData.men?.[mk]?.own_room).filter(Boolean));
  const cohabHeroSet = new Set();
  hKeys.forEach(k => {
    const r = ownRooms[k];
    if (r === 'room_pc') cohabHeroSet.add(k);
    if (saveData.heroines[k]?.lodge_with) cohabHeroSet.add(k);
    if (r && r !== 'room_pc' && (heroRoomCounts.get(r) || 0) >= 2) cohabHeroSet.add(k);
    if (r && r !== 'room_pc' && manOwnRooms.has(r)) cohabHeroSet.add(k);
  });
  const totalCohab = cohabHeroSet.size;

  const wrap = document.createElement('div');
  wrap.className = isEmbedded ? 'housing-modal-body housing-embedded' : 'housing-modal-body';

  // 頂部房況與同居統計摘要條
  const summaryBar = document.createElement('div');
  summaryBar.className = 'housing-summary-bar';
  summaryBar.innerHTML = `
    <span class="mini-tag ${houseUsed < HOUSE_VACANT_ROOMS.length ? 'info' : 'warn'}">${L('map_ui.mgr_stat_house', { used: houseUsed, total: HOUSE_VACANT_ROOMS.length, free: HOUSE_VACANT_ROOMS.length - houseUsed })}</span>
    <span class="mini-tag ${nagayaUsed < NAGAYA_VACANT_ROOMS.length ? 'info' : 'warn'}">${L('map_ui.mgr_stat_nagaya', { used: nagayaUsed, total: NAGAYA_VACANT_ROOMS.length, free: NAGAYA_VACANT_ROOMS.length - nagayaUsed })}</span>
    <span class="mini-tag ${totalCohab > 0 ? 'warn' : ''}">${L('map_ui.mgr_stat_cohab', { n: totalCohab })}</span>
    <span class="housing-summary-tip">${L('map_ui.mgr_summary_tip')}</span>
  `;
  wrap.appendChild(summaryBar);

  const tablesGrid = document.createElement('div');
  tablesGrid.className = 'housing-tables-grid';

  // =========================================================
  // 區塊 1：女主角住處與同居管理
  // =========================================================
  const hCard = document.createElement('div');
  hCard.className = 'card housing-section-card';
  hCard.innerHTML = `<h3><span>${L('map_ui.mgr_sec_hero', { n: hKeys.length })}</span></h3>`;

  const hTblWrap = document.createElement('div');
  hTblWrap.className = 'housing-table-wrap';
  const hTbl = document.createElement('table');
  hTbl.className = 'rel-table housing-table';
  hTbl.innerHTML = `<thead><tr>
    <th>${L('map_ui.th_char')}</th>
    <th>${L('map_ui.th_status')}</th>
    <th title="${escapeHtml(L('common.param_prefix', { param: 'own_rooms' }))}">${L('map_ui.th_own_room')}</th>
    <th>${L('map_ui.th_action')}</th>
  </tr></thead>`;

  const hTbody = document.createElement('tbody');
  hKeys.forEach(hKey => {
    const h = saveData.heroines[hKey];
    const curRoom = ownRooms[hKey] || '';
    const initRoom = initialSaveData?.own_rooms?.[hKey] ?? '';
    const colorCls = typeof getHeroColorClass === 'function' ? getHeroColorClass(hKey) : '';

    const tr = document.createElement('tr');

    // 1. 角色名（雙層彈窗時呼叫 closeAllModals 一次全關防遮擋）
    const tdName = document.createElement('td');
    tdName.className = 'housing-char-cell';
    const link = document.createElement('span');
    link.className = `char-link ${colorCls}`.trim();
    link.textContent = `🎀 ${getHeroineName(hKey, true)}`;
    link.title = getHeroineName(hKey);
    link.onclick = () => { closeAllModals(); jumpToCharacter(`hero:${hKey}`); };
    tdName.appendChild(link);
    tr.appendChild(tdName);

    // 2. 目前狀態（清楚辨識同居／自然同房／獨住／自宅）
    const tdStatus = document.createElement('td');
    tdStatus.className = 'housing-status-cell';
    const badges = [];
    if (curRoom === 'room_pc') {
      badges.push(`<span class="mini-tag housing-badge-pc">${L('map_ui.status_pc_cohab')}</span>`);
    } else if (curRoom) {
      const roommates = hKeys.filter(ok => ok !== hKey && ownRooms[ok] === curRoom).map(ok => getHeroineName(ok, true));
      const sameRoomMen = manKeys.filter(mk => saveData.men?.[mk]?.own_room === curRoom).map(mk => saveData.men[mk].name || mk);
      if (roommates.length > 0) {
        badges.push(`<span class="mini-tag housing-badge-hero">${L('map_ui.status_hero_cohab', { names: escapeHtml(roommates.join(sep)) })}</span>`);
      }
      if (sameRoomMen.length > 0) {
        const manCohabLoc = L('map_ui.status_man_cohab', { names: escapeHtml(sameRoomMen.join(sep)) });
        const manCohabTxt = (manCohabLoc && manCohabLoc !== 'map_ui.status_man_cohab')
          ? manCohabLoc
          : `🧑 與【${escapeHtml(sameRoomMen.join(sep))}】同房`;
        badges.push(`<span class="mini-tag warn">${manCohabTxt}</span>`);
      }
      if (roommates.length === 0 && sameRoomMen.length === 0) {
        const sinceDay = Number(h.resident_since);
        const dayStr = sinceDay > 0 ? ` D${sinceDay}` : '';
        badges.push(`<span class="mini-tag info">${L('map_ui.status_resident')}${dayStr}</span>`);
      }
    }
    if (h.lodge_with) {
      const mObj = saveData.men?.[h.lodge_with];
      const manName = mObj?.name || h.lodge_with;
      const mRoomId = mObj?.own_room || '';
      const mRoomLbl = mRoomId ? (VERIFIED_OPTIONS.permanent_room.find(o => o.val === mRoomId)?.label || mRoomId) : '';
      const tipAttr = mRoomLbl ? ` title="${escapeHtml(mRoomLbl)}"` : '';
      badges.push(`<span class="mini-tag warn"${tipAttr}>${L('map_ui.status_man_lodge', { man: escapeHtml(manName) })}</span>`);
    }
    if (badges.length === 0) {
      const homeId = (typeof HERO_DEFAULT_HOME_ROOMS !== 'undefined') ? HERO_DEFAULT_HOME_ROOMS[hKey] : '';
      if (homeId) {
        const homeRoomName = L(`map.room.${homeId}`);
        const homeMeta = typeof getRoomMetaById === 'function' ? getRoomMetaById(homeId) : null;
        const zoneLbl = homeMeta ? L(`map.zone.${homeMeta.zoneId}`) : '';
        const tipTxt = zoneLbl ? `${homeMeta.zoneIcon || ''} ${zoneLbl} · ${homeRoomName}`.trim() : '';
        const tipAttr = tipTxt ? ` title="${escapeHtml(tipTxt)}"` : '';
        tdStatus.innerHTML = `<span class="ov-val-muted"${tipAttr}>${L('map_ui.status_home_room', { room: escapeHtml(homeRoomName) })}</span>`;
      } else {
        tdStatus.innerHTML = `<span class="ov-val-muted">${L('map_ui.status_outside')}</span>`;
      }
    } else {
      tdStatus.innerHTML = `<div class="mini-tag-list" style="margin-top:0;">${badges.join('')}</div>`;
    }
    tr.appendChild(tdStatus);

    // 3. 永久住處選單（自適應寬度＋房內住戶標註＋左側復原鈕）
    const tdSel = document.createElement('td');
    tdSel.appendChild(buildHousingRoomSelect({
      currentVal: curRoom,
      initVal: initialSaveData ? initRoom : undefined,
      selfTag: `hero:${hKey}`,
      occMap,
      includePcRoom: true,
      onChange: (val) => {
        if (val) {
          if (typeof assignHeroineRoom === 'function') {
            assignHeroineRoom(hKey, val, { reason: 'invited' });
          } else {
            if (!saveData.own_rooms || typeof saveData.own_rooms !== 'object') saveData.own_rooms = {};
            saveData.own_rooms[hKey] = val;
            if (h.resident_since === undefined || h.resident_since < 0) {
              h.resident_since = Number(saveData.day) || 1;
              h.resident_reason = "invited";
            }
            if (typeof reconcileFullHouseTitle === 'function') reconcileFullHouseTitle(saveData, initialSaveData);
          }
        } else {
          if (typeof checkoutHeroineRoom === 'function') {
            checkoutHeroineRoom(hKey);
          } else {
            if (saveData.own_rooms) {
              if (saveData.own_rooms) {
            delete saveData.own_rooms[hKey];
            if (initialSaveData?.own_rooms === undefined && Object.keys(saveData.own_rooms).length === 0) delete saveData.own_rooms;
          }
              if (initialSaveData?.own_rooms === undefined && Object.keys(saveData.own_rooms).length === 0) delete saveData.own_rooms;
            }
            h.resident_since = -1;
            h.resident_reason = "";
            if (typeof reconcileFullHouseTitle === 'function') reconcileFullHouseTitle(saveData, initialSaveData);
          }
        }
        notifyDataChanged();
      },
      onRevert: () => {
        if (initRoom) {
          if (!saveData.own_rooms || typeof saveData.own_rooms !== 'object') saveData.own_rooms = {};
          saveData.own_rooms[hKey] = initRoom;
        } else if (saveData.own_rooms) {
          delete saveData.own_rooms[hKey];
          if (initialSaveData?.own_rooms === undefined && Object.keys(saveData.own_rooms).length === 0) delete saveData.own_rooms;
        }
        if (initialSaveData?.heroines?.[hKey]) {
          h.resident_since = initialSaveData.heroines[hKey].resident_since ?? -1;
          h.resident_reason = initialSaveData.heroines[hKey].resident_reason ?? "";
        }
        if (typeof reconcileFullHouseTitle === 'function') reconcileFullHouseTitle(saveData, initialSaveData);
        notifyDataChanged();
      }
    }));
    tr.appendChild(tdSel);

    // 4. 智慧操作欄（無住處時不亮紅鈕）
    const tdAct = document.createElement('td');
    const actWrap = document.createElement('div');
    actWrap.className = 'housing-act-wrap';
    if (h.lodge_with) {
      const unlodgeBtn = document.createElement('button');
      unlodgeBtn.type = 'button';
      unlodgeBtn.className = 'danger-btn';
      unlodgeBtn.textContent = L('map_ui.btn_unlodge');
      unlodgeBtn.onclick = () => {
        h.lodge_with = "";
        if (!saveData.own_rooms?.[hKey]) {
          h.resident_since = -1;
          h.resident_reason = "";
        }
        notifyDataChanged();
      };
      actWrap.appendChild(unlodgeBtn);
    }
    if (curRoom) {
      const outBtn = document.createElement('button');
      outBtn.type = 'button';
      outBtn.className = 'danger-btn';
      outBtn.textContent = L('map_ui.btn_checkout');
      outBtn.onclick = () => {
        if (typeof checkoutHeroineRoom === 'function') {
          checkoutHeroineRoom(hKey);
        } else {
          delete saveData.own_rooms[hKey];
          h.resident_since = -1;
          h.resident_reason = "";
          if (typeof reconcileFullHouseTitle === 'function') reconcileFullHouseTitle(saveData, initialSaveData);
        }
        notifyDataChanged();
      };
      actWrap.appendChild(outBtn);
    }
    if (actWrap.children.length === 0) {
      tdAct.innerHTML = '<span class="ov-val-muted">—</span>';
    } else {
      tdAct.appendChild(actWrap);
    }
    tr.appendChild(tdAct);
    hTbody.appendChild(tr);
  });

  hTbl.appendChild(hTbody);
  hTblWrap.appendChild(hTbl);
  hCard.appendChild(hTblWrap);
  tablesGrid.appendChild(hCard);

  // =========================================================
  // 區塊 2：現存房客睡房管理（含搬至長屋 ⇄ 邀回宅邸、自然同房標示）
  // =========================================================
  const mCard = document.createElement('div');
  mCard.className = 'card housing-section-card';
  const mTitle = document.createElement('h3');
  const mTitleSpan = document.createElement('span');
  mTitleSpan.textContent = L('map_ui.mgr_sec_man', { n: manKeys.length });
  mTitle.appendChild(mTitleSpan);
  mCard.appendChild(mTitle);

  if (manKeys.length === 0) {
    // B2-BUG-08：改用 createElement + appendChild 追加空態提示
    const emptyManDiv = document.createElement('div');
    emptyManDiv.style.cssText = 'color:#7f849c; font-size:0.86em;';
    emptyManDiv.textContent = L('design.men_matrix.empty');
    mCard.appendChild(emptyManDiv);
  } else {
    const mTblWrap = document.createElement('div');
    mTblWrap.className = 'housing-table-wrap';
    const mTbl = document.createElement('table');
    mTbl.className = 'rel-table housing-table';
    mTbl.innerHTML = `<thead><tr>
      <th>${L('map_ui.th_char')}</th>
      <th>${L('map_ui.th_lodgers')}</th>
      <th title="${escapeHtml(L('common.param_prefix', { param: 'men.*.own_room' }))}">${L('map_ui.th_own_room')}</th>
      <th>${L('map_ui.th_action')}</th>
    </tr></thead>`;

    const mTbody = document.createElement('tbody');
    manKeys.forEach(mKey => {
      const mObj = saveData.men[mKey];
      const curRoom = mObj.own_room || '';
      const initRoom = initialSaveData?.men?.[mKey]?.own_room ?? '';
      const lodgers = hKeys.filter(hk => saveData.heroines[hk]?.lodge_with === mKey);
      const sameRoomHeroines = curRoom
        ? hKeys.filter(hk => ownRooms[hk] === curRoom && saveData.heroines[hk]?.lodge_with !== mKey)
        : [];

      const tr = document.createElement('tr');

      const tdName = document.createElement('td');
      tdName.className = 'housing-char-cell';
      const link = document.createElement('span');
      link.className = 'char-link';
      link.textContent = `🧑 ${mObj.name || mKey}`;
      link.onclick = () => { closeAllModals(); jumpToCharacter(`man:${mKey}`); };
      tdName.appendChild(link);
      tr.appendChild(tdName);

      const tdLodgers = document.createElement('td');
      tdLodgers.className = 'housing-status-cell';
      const cohabChips = [];
      if (!curRoom) {
        cohabChips.push(`<span class="mini-tag warn">${escapeHtml(L('map_ui.status_homeless_man'))}</span>`);
      }
      lodgers.forEach(hk => {
        cohabChips.push(`<span class="mini-tag warn">💕 ${escapeHtml(getHeroineName(hk, true))}</span>`);
      });
      sameRoomHeroines.forEach(hk => {
        cohabChips.push(`<span class="mini-tag info">🏠 ${escapeHtml(getHeroineName(hk, true))}</span>`);
      });
      if (cohabChips.length > 0) {
        tdLodgers.innerHTML = `<div class="mini-tag-list" style="margin-top:0;">${cohabChips.join('')}</div>`;
      } else {
        tdLodgers.innerHTML = '<span class="ov-val-muted">—</span>';
      }
      tr.appendChild(tdLodgers);

      const tdSel = document.createElement('td');
      tdSel.appendChild(buildHousingRoomSelect({
        currentVal: curRoom,
        initVal: initialSaveData?.men?.[mKey] ? initRoom : undefined,
        selfTag: `man:${mKey}`,
        occMap,
        includePcRoom: false,
        onChange: async (val) => {
          if (!val) {
            const chk = await _confirmClearManLodgers(mKey, mObj.name || mKey);
            if (!chk.confirmed) {
              notifyDataChanged();
              return;
            }
            if (typeof moveManRoom === 'function') {
              moveManRoom(mKey, '', { clearLodgeHeroines: chk.hasLodgers, moveCurrentRoom: 'nagaya_living' });
            } else {
              mObj.own_room = '';
              if (typeof reconcileFullHouseTitle === 'function') reconcileFullHouseTitle(saveData, initialSaveData);
            }
          } else if (typeof moveManRoom === 'function') {
            moveManRoom(mKey, val, { markLeftManor: null, moveCurrentRoom: 'if_same' });
          } else {
            mObj.own_room = val;
            if (typeof reconcileFullHouseTitle === 'function') reconcileFullHouseTitle(saveData, initialSaveData);
          }
          notifyDataChanged();
        },
        onRevert: () => {
          mObj.own_room = initRoom;
          const initMan = initialSaveData?.men?.[mKey];
          if (initMan) {
            if (Object.prototype.hasOwnProperty.call(initMan, 'left_manor')) {
              mObj.left_manor = initMan.left_manor;
            } else {
              delete mObj.left_manor;
            }
            if (initMan.since_day !== undefined) mObj.since_day = initMan.since_day;
          }
          if (typeof reconcileFullHouseTitle === 'function') reconcileFullHouseTitle(saveData, initialSaveData);
          notifyDataChanged();
        }
      }));
      tr.appendChild(tdSel);

      const tdAct = document.createElement('td');
      const actWrap = document.createElement('div');
      actWrap.className = 'housing-act-wrap';

      if (HOUSE_VACANT_ROOMS.includes(curRoom)) {
        const moveNagayaBtn = document.createElement('button');
        moveNagayaBtn.type = 'button';
        moveNagayaBtn.className = 'small-btn secondary';
        const nagayaLoc = L('map_ui.btn_move_nagaya');
        moveNagayaBtn.textContent = (nagayaLoc && nagayaLoc !== 'map_ui.btn_move_nagaya') ? nagayaLoc : '🛖 搬至長屋';
        const nagayaTipLoc = L('map_ui.btn_move_nagaya_tip');
        moveNagayaBtn.title = (nagayaTipLoc && nagayaTipLoc !== 'map_ui.btn_move_nagaya_tip')
          ? nagayaTipLoc
          : '將房客遷至長屋空房（寫入 left_manor 與當日 since_day；同房女角保留原宅邸房間）';
        moveNagayaBtn.onclick = () => {
          const targetNagaya = NAGAYA_VACANT_ROOMS.find(r => !occMap.has(r)) || NAGAYA_VACANT_ROOMS[0];
          if (typeof moveManRoom === 'function') {
            moveManRoom(mKey, targetNagaya, { markLeftManor: true, moveCurrentRoom: true });
          } else {
            mObj.own_room = targetNagaya;
            mObj.room = targetNagaya;
            mObj.left_manor = true;
            mObj.since_day = Number(saveData.day) || 1;
            if (typeof reconcileFullHouseTitle === 'function') reconcileFullHouseTitle(saveData, initialSaveData);
          }
          notifyDataChanged();
        };
        actWrap.appendChild(moveNagayaBtn);
      } else if (NAGAYA_VACANT_ROOMS.includes(curRoom)) {
        const inviteMansionBtn = document.createElement('button');
        inviteMansionBtn.type = 'button';
        inviteMansionBtn.className = 'small-btn info-btn';
        const invLoc = L('map_ui.btn_invite_mansion');
        inviteMansionBtn.textContent = (invLoc && invLoc !== 'map_ui.btn_invite_mansion') ? invLoc : '🏠 邀回宅邸';
        const invTipLoc = L('map_ui.btn_invite_mansion_tip');
        inviteMansionBtn.title = (invTipLoc && invTipLoc !== 'map_ui.btn_invite_mansion_tip')
          ? invTipLoc
          : '邀請長屋房客回宅邸客房（保留 left_manor 與 since_day，滿 5 房自動同步稱號）';
        inviteMansionBtn.onclick = () => {
          const targetMansion = HOUSE_VACANT_ROOMS.find(r => !occMap.has(r))
            || HOUSE_VACANT_ROOMS.find(r => !(occMap.get(r) || []).some(o => o.id.startsWith('man:')))
            || HOUSE_VACANT_ROOMS[0];
          if (typeof moveManRoom === 'function') {
            moveManRoom(mKey, targetMansion, { markLeftManor: false, moveCurrentRoom: false });
          } else {
            mObj.own_room = targetMansion;
            if (typeof reconcileFullHouseTitle === 'function') reconcileFullHouseTitle(saveData, initialSaveData);
          }
          notifyDataChanged();
        };
        actWrap.appendChild(inviteMansionBtn);
      }

      if (!curRoom) {
        const assignBtn = document.createElement('button');
        assignBtn.type = 'button';
        assignBtn.className = 'small-btn info-btn';
        assignBtn.textContent = L('map_ui.btn_assign_free_room');
        assignBtn.title = L('map_ui.btn_assign_free_room_tip');
        assignBtn.onclick = () => {
          const hStat = (typeof getResidentHousingStatus === 'function') ? getResidentHousingStatus(saveData) : null;
          const freeRoom = hStat ? (hStat.freeHouseRooms[0] || hStat.freeNagayaRoomsRev[0] || '') : '';
          if (!freeRoom) {
            showToast(L('map_ui.msg_no_free_room_homeless'), { type: 'warn' });
            return;
          }
          if (typeof moveManRoom === 'function') {
            moveManRoom(mKey, freeRoom, { markLeftManor: false, moveCurrentRoom: false });
          } else {
            mObj.own_room = freeRoom;
            if (typeof reconcileFullHouseTitle === 'function') reconcileFullHouseTitle(saveData, initialSaveData);
          }
          notifyDataChanged();
        };
        actWrap.appendChild(assignBtn);
      }

      if (curRoom) {
        const outBtn = document.createElement('button');
        outBtn.type = 'button';
        outBtn.className = 'danger-btn';
        outBtn.textContent = L('map_ui.btn_unset_room');
        outBtn.onclick = async () => {
          const chk = await _confirmClearManLodgers(mKey, mObj.name || mKey);
          if (!chk.confirmed) return;
          if (typeof moveManRoom === 'function') {
            moveManRoom(mKey, '', { clearLodgeHeroines: chk.hasLodgers, moveCurrentRoom: 'nagaya_living' });
          } else {
            mObj.own_room = "";
            if (typeof reconcileFullHouseTitle === 'function') reconcileFullHouseTitle(saveData, initialSaveData);
          }
          notifyDataChanged();
        };
        actWrap.appendChild(outBtn);
      }

      if (actWrap.children.length === 0) {
        tdAct.innerHTML = '<span class="ov-val-muted">—</span>';
      } else {
        tdAct.appendChild(actWrap);
      }
      tr.appendChild(tdAct);

      mTbody.appendChild(tr);
    });

    mTbl.appendChild(mTbody);
    mTblWrap.appendChild(mTbl);
    mCard.appendChild(mTblWrap);
  }
  tablesGrid.appendChild(mCard);
  wrap.appendChild(tablesGrid);

  body.appendChild(wrap);
}

// Tab 5-2「🏠 住房・同居與請離中心」總入口
function renderHousingTab(area) {
  if (!saveData?.heroines) {
    area.innerHTML = `<div class="card">${L('common.need_save')}</div>`;
    return;
  }

  // 若由外部彈窗（如房客管理「↗ 前往請離」）跳轉並指定聚焦子區塊，消費一次性標記
  if (typeof window !== 'undefined' && window._pendingHousingSection) {
    const targetSec = window._pendingHousingSection;
    window._pendingHousingSection = null;
    if (targetSec === 'residents' || targetSec === 'housing' || targetSec === 'depart_man') {
      _housingActiveView = targetSec;
    }
  }

  if (!['residents', 'housing', 'depart_man'].includes(_housingActiveView)) {
    _housingActiveView = 'residents';
  }

  const wrap = document.createElement('div');
  wrap.className = 'housing-hub-wrap';

  // 第 3 層級切換列（對齊戰況排行與趨勢左上分段樣式）
  const viewBar = document.createElement('div');
  viewBar.className = 'chart-view-bar';

  const seg = document.createElement('div');
  seg.className = 'ov-seg-group chart-view-seg';
  const viewDefs = [
    { id: 'residents',  label: _housingL('housing.view_residents', '🛎️ 住戶入住／退房') },
    { id: 'housing',    label: _housingL('housing.view_cohab', '💕 入住與同居安排') },
    { id: 'depart_man', label: _housingL('housing.view_depart', '🚪 請離房客') }
  ];
  viewDefs.forEach(vd => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `ov-seg-btn ${_housingActiveView === vd.id ? 'active' : ''}`;
    b.textContent = vd.label;
    b.onclick = () => {
      _housingActiveView = vd.id;
      renderEditor();
    };
    seg.appendChild(b);
  });

  viewBar.appendChild(seg);
  wrap.appendChild(viewBar);

  // 區塊 1：🛎️ 住戶入住／退房管理
  if (_housingActiveView === 'residents') {
    const resCard = document.createElement('div');
    resCard.className = 'card';
    resCard.style.marginBottom = '0';
    const resHead = document.createElement('h3');
    resHead.textContent = L('map_ui.modal_residents_title');
    resCard.appendChild(resHead);
    renderResidentsManagerModal(resCard, { embedded: true });
    wrap.appendChild(resCard);
  } else if (_housingActiveView === 'housing') {
    // 區塊 2：💕 入住與同居安排（共用情境設定面板）
    const hHost = document.createElement('div');
    hHost.className = 'housing-scenario-host';
    if (typeof renderEmbeddedScenarioPanel === 'function') {
      renderEmbeddedScenarioPanel(hHost, 'housing');
    }
    wrap.appendChild(hHost);
  } else if (_housingActiveView === 'depart_man') {
    // 區塊 3：🚪 請離房客（請出幻想鄉）（共用情境設定面板）
    const dHost = document.createElement('div');
    dHost.className = 'depart-scenario-host';
    if (typeof renderEmbeddedScenarioPanel === 'function') {
      renderEmbeddedScenarioPanel(dHost, 'depart_man');
    }
    wrap.appendChild(dHost);
  }

  area.appendChild(wrap);
}

// ==========================================
// Tab 5-3「🏯 宅邸改裝與生活費」（estate.upgrades ＋ pc.items.master_key 連動 ＋ estate.rent ＋ 住戶欠款管理）
// ==========================================
function _buildHeroineUnpaidInput(hKey) {
  const hadInitUnpaid = Boolean(initialSaveData?.flags?.unpaid_today && Object.prototype.hasOwnProperty.call(initialSaveData.flags.unpaid_today, hKey));
  const curUnpaid = Number(saveData.flags?.unpaid_today?.[hKey]) || 0;
  const unpaidProxy = { [hKey]: curUnpaid };
  const unpaidInp = createInput(unpaidProxy, hKey, 'number', null, (val) => {
    const num = Math.max(0, Math.round(Number(val) || 0));
    if (num !== 0 || hadInitUnpaid) {
      if (!saveData.flags) saveData.flags = {};
      if (!saveData.flags.unpaid_today) saveData.flags.unpaid_today = {};
      saveData.flags.unpaid_today[hKey] = num;
    } else if (saveData.flags?.unpaid_today) {
      delete saveData.flags.unpaid_today[hKey];
      if (initialSaveData?.flags?.unpaid_today === undefined && Object.keys(saveData.flags.unpaid_today).length === 0) {
        delete saveData.flags.unpaid_today;
      }
    }
  }, false, hadInitUnpaid ? ['flags', 'unpaid_today', hKey] : null);

  if (!hadInitUnpaid && curUnpaid !== 0) {
    const revBtn = document.createElement('button');
    revBtn.type = 'button';
    revBtn.className = 'revert-btn';
    revBtn.title = L('common.revert_to', { val: 0 });
    revBtn.textContent = '↺';
    revBtn.onclick = () => {
      if (saveData.flags?.unpaid_today) {
        delete saveData.flags.unpaid_today[hKey];
        if (initialSaveData?.flags?.unpaid_today === undefined && Object.keys(saveData.flags.unpaid_today).length === 0) {
          delete saveData.flags.unpaid_today;
        }
      }
      notifyDataChanged();
    };
    unpaidInp.insertBefore(revBtn, unpaidInp.firstChild);
  }
  const unpaidRaw = unpaidInp.querySelector('input');
  if (unpaidRaw) {
    unpaidRaw.classList.add('w-num-sm');
    unpaidRaw.min = '0';
    unpaidRaw.title = `${L('system.rules.unpaid_tip')}｜${L('common.param_prefix', { param: `flags.unpaid_today.${hKey}` })}`;
    if (curUnpaid > 0) unpaidRaw.classList.add('estate-debt-warn');
  }
  return unpaidInp;
}

function _clearActorDebts(actorId, kind, obj) {
  if (obj && Object.prototype.hasOwnProperty.call(obj, 'owed')) {
    obj.owed = 0;
  }
  if (kind === 'heroine' && saveData.flags?.unpaid_today && Object.prototype.hasOwnProperty.call(saveData.flags.unpaid_today, actorId)) {
    const hadInit = Boolean(initialSaveData?.flags?.unpaid_today && Object.prototype.hasOwnProperty.call(initialSaveData.flags.unpaid_today, actorId));
    if (hadInit) {
      saveData.flags.unpaid_today[actorId] = 0;
    } else {
      delete saveData.flags.unpaid_today[actorId];
      if (initialSaveData?.flags?.unpaid_today === undefined && Object.keys(saveData.flags.unpaid_today).length === 0) {
        delete saveData.flags.unpaid_today;
      }
    }
  }
}

function renderEstateManagerTab(area) {
  if (!saveData) {
    area.innerHTML = `<div class="card">${L('common.need_save')}</div>`;
    return;
  }

  const wrap = document.createElement('div');
  wrap.className = 'estate-mgr-wrap';

  // =========================================================
  // 卡片 1：🏯 宅邸改裝（estate.upgrades ＋ 舒適度 X/8 ＋ 萬能鑰匙連動）
  // =========================================================
  const upCard = document.createElement('div');
  upCard.className = 'card';
  upCard.style.marginBottom = '0';

  const curUpgrades = Array.isArray(saveData.estate?.upgrades) ? saveData.estate.upgrades : [];
  const curUpSet = new Set(curUpgrades);
  const rawInitUp = getInitialByPath(['estate', 'upgrades']);
  const hadInitUp = rawInitUp !== undefined;
  const initUpArr = Array.isArray(rawInitUp) ? rawInitUp : [];
  const initUpSet = new Set(initUpArr);

  const comfortIds = (typeof ESTATE_COMFORT_UPGRADE_IDS !== 'undefined')
    ? ESTATE_COMFORT_UPGRADE_IDS
    : ['futon', 'kotatsu', 'tatami', 'garden', 'roof', 'lamp', 'pump', 'bath'];
  const comfortOwned = comfortIds.filter(id => curUpSet.has(id)).length;

  const estHead = document.createElement('h3');
  const headLeft = document.createElement('span');
  headLeft.style.cssText = 'display:inline-flex; align-items:center; gap:8px; flex-wrap:wrap;';
  const titleSpan = document.createElement('span');
  titleSpan.textContent = L('modal.assets.estate_title');
  const comfortBadge = document.createElement('span');
  comfortBadge.className = `mini-tag ${comfortOwned >= comfortIds.length ? 'info' : ''}`;
  comfortBadge.textContent = _housingL('estate.comfort_badge', '居住舒適度物品 {n} / {total}', { n: comfortOwned, total: comfortIds.length });
  headLeft.append(titleSpan, comfortBadge);

  const btnGrp = document.createElement('div');
  btnGrp.style.cssText = 'display:flex; gap:6px; align-items:center; flex-wrap:wrap;';

  const allBtn = document.createElement('button');
  allBtn.type = 'button';
  allBtn.className = 'small-btn';
  allBtn.textContent = L('modal.assets.btn_all');
  allBtn.onclick = () => {
    if (!saveData.estate || typeof saveData.estate !== 'object') saveData.estate = {};
    const prevUps = Array.isArray(saveData.estate.upgrades) ? saveData.estate.upgrades : [];
    saveData.estate.upgrades = [...new Set([...prevUps, ...VERIFIED_UPGRADES.map(u => u.id)])];
    if (typeof syncEstateUpgradeTitles === 'function') syncEstateUpgradeTitles(saveData);
    notifyDataChanged();
  };

  const clrBtn = document.createElement('button');
  clrBtn.type = 'button';
  clrBtn.className = 'small-btn secondary';
  clrBtn.textContent = L('modal.assets.btn_clear');
  clrBtn.onclick = () => {
    if (!hadInitUp) {
      if (saveData.estate) {
        delete saveData.estate.upgrades;
        if (initialSaveData?.estate === undefined && Object.keys(saveData.estate).length === 0) {
          delete saveData.estate;
        }
      }
    } else {
      if (!saveData.estate || typeof saveData.estate !== 'object') saveData.estate = {};
      saveData.estate.upgrades = [];
    }
    if (typeof reconcileEstateUpgradeTitles === 'function') reconcileEstateUpgradeTitles(saveData);
    notifyDataChanged();
  };

  btnGrp.append(allBtn, clrBtn);
  estHead.append(headLeft, btnGrp);
  upCard.appendChild(estHead);

  const estHint = document.createElement('div');
  estHint.className = 'hint';
  estHint.innerHTML = L('modal.assets.estate_hint');
  upCard.appendChild(estHint);

  const upSpecMap = new Map(VERIFIED_UPGRADES.map(u => [u.id, u]));
  const rankASet = (typeof ESTATE_A_RANK_TITLES !== 'undefined') ? ESTATE_A_RANK_TITLES : new Set(['gold_statue', 'koi_pond', 'signboard']);

  const toggleUpgradeId = (id, isCurrentlyOn) => {
    const curList = Array.isArray(saveData.estate?.upgrades) ? saveData.estate.upgrades : [];
    if (isCurrentlyOn) {
      const next = curList.filter(x => x !== id);
      if (!hadInitUp && next.length === 0) {
        if (saveData.estate) {
          delete saveData.estate.upgrades;
          if (initialSaveData?.estate === undefined && Object.keys(saveData.estate).length === 0) delete saveData.estate;
        }
      } else {
        if (!saveData.estate || typeof saveData.estate !== 'object') saveData.estate = {};
        saveData.estate.upgrades = next;
      }
      if (typeof reconcileEstateUpgradeTitles === 'function') reconcileEstateUpgradeTitles(saveData);
    } else {
      if (!saveData.estate || typeof saveData.estate !== 'object') saveData.estate = {};
      saveData.estate.upgrades = [...curList, id];
      if (typeof syncEstateUpgradeTitles === 'function') syncEstateUpgradeTitles(saveData, [id]);
    }
    notifyDataChanged();
  };

  const buildUpgradeGroupRow = (grpTitle, ids, { includeMasterKey = false } = {}) => {
    const row = document.createElement('div');
    row.className = 'estate-upgrade-group';

    const lbl = document.createElement('div');
    lbl.className = 'estate-upgrade-group-lbl';
    lbl.textContent = grpTitle;
    row.appendChild(lbl);

    const pillsWrap = document.createElement('div');
    pillsWrap.className = 'pill-group';

    let grpChanged = false;
    ids.forEach((id, idx) => {
      // 在「潛入與機能」組中將萬能鑰匙排於窺視孔與暗道之間，與遊戲實機第 1 排順序一致
      if (includeMasterKey && idx === 1 && typeof buildSingleItemToggleControl === 'function') {
        const mkSpec = (typeof VERIFIED_ITEMS !== 'undefined') ? VERIFIED_ITEMS.find(i => i.id === 'master_key') : null;
        pillsWrap.appendChild(buildSingleItemToggleControl('master_key', mkSpec?.label || L('item.master_key'), mkSpec?.desc || '', { prefix: '🔑 ' }));
      }
      const spec = upSpecMap.get(id) || { id, label: L('common.raw_val', { val: id }), desc: '' };
      const isOn = curUpSet.has(id);
      const wasOn = initUpSet.has(id);
      if (isOn !== wasOn) grpChanged = true;

      const p = document.createElement('span');
      p.className = `pill${isOn ? ' selected' : ''}`;
      p.textContent = rankASet.has(id) ? L('modal.assets.rank_a_tag', { label: spec.label }) : spec.label;
      const valTip = L('common.value_prefix', { val: id });
      p.title = spec.desc ? `${spec.desc}｜${valTip}` : valTip;
      p.onclick = () => toggleUpgradeId(id, isOn);
      pillsWrap.appendChild(p);
    });

    if (grpChanged) {
      const revBtn = document.createElement('button');
      revBtn.type = 'button';
      revBtn.className = 'revert-btn';
      revBtn.textContent = '↺';
      revBtn.title = L('common.revert_group');
      revBtn.onclick = () => {
        const scopedSet = new Set(ids);
        const curList = Array.isArray(saveData.estate?.upgrades) ? saveData.estate.upgrades : [];
        const kept = curList.filter(x => !scopedSet.has(x));
        const restored = initUpArr.filter(x => scopedSet.has(x));
        const next = [...kept, ...restored];
        if (!hadInitUp && next.length === 0) {
          if (saveData.estate) {
            delete saveData.estate.upgrades;
            if (initialSaveData?.estate === undefined && Object.keys(saveData.estate).length === 0) delete saveData.estate;
          }
        } else {
          if (!saveData.estate || typeof saveData.estate !== 'object') saveData.estate = {};
          saveData.estate.upgrades = next;
        }
        if (typeof reconcileEstateUpgradeTitles === 'function') reconcileEstateUpgradeTitles(saveData);
        notifyDataChanged();
      };
      pillsWrap.appendChild(revBtn);
    }

    row.appendChild(pillsWrap);
    return row;
  };

  const groupsDef = (typeof ESTATE_UPGRADE_GROUPS !== 'undefined') ? ESTATE_UPGRADE_GROUPS : [
    { id: 'stealth',  ids: ['peephole', 'secret_passage'] },
    { id: 'facility', ids: ['big_bed', 'liquor_shelf', 'kitchen', 'grand_bath'] },
    { id: 'comfort',  ids: comfortIds },
    { id: 'rank_a',   ids: ['gold_statue', 'koi_pond', 'signboard'] }
  ];
  const coveredUpIds = new Set();
  groupsDef.forEach(g => {
    g.ids.forEach(id => coveredUpIds.add(id));
    let grpLbl = '';
    if (g.id === 'stealth') grpLbl = _housingL('estate.grp.stealth', '🕵️ 潛入與機能（萬能鑰匙連動 pc.items.master_key）');
    else if (g.id === 'facility') grpLbl = _housingL('estate.grp.facility', '🏠 核心設施');
    else if (g.id === 'comfort') grpLbl = _housingL('estate.grp.comfort', '✨ 居住舒適度（{n} / {total}）', { n: comfortOwned, total: comfortIds.length });
    else if (g.id === 'rank_a') grpLbl = _housingL('estate.grp.rank_a', '🏆 信用 A 成就裝潢');
    else grpLbl = g.id;
    upCard.appendChild(buildUpgradeGroupRow(grpLbl, g.ids, { includeMasterKey: g.id === 'stealth' }));
  });

  const unknownUps = curUpgrades.filter(id => !coveredUpIds.has(id));
  if (unknownUps.length > 0) {
    upCard.appendChild(buildUpgradeGroupRow(_housingL('estate.grp.unknown', '📦 其他未知改裝'), unknownUps));
  }
  wrap.appendChild(upCard);

  // =========================================================
  // 卡片 2：💰 每日生活費（estate.rent）與債務管理（單一整合總表）
  // =========================================================
  const rentCard = document.createElement('div');
  rentCard.className = 'card';
  rentCard.style.marginBottom = '0';

  const ownRooms = (saveData.own_rooms && typeof saveData.own_rooms === 'object') ? saveData.own_rooms : {};
  const rentObj = (saveData.estate?.rent && typeof saveData.estate.rent === 'object') ? saveData.estate.rent : {};
  const initRentRoot = getInitialByPath(['estate', 'rent']);
  const hadInitRentRoot = initRentRoot !== undefined && initRentRoot !== null && typeof initRentRoot === 'object';

  const allRows = [];
  const seenActorIds = new Set();
  const nonResidentHeroRows = [];

  // 1) 女角：區分現入住住戶、已退房但有殘帳／rent 鍵、其餘未入住女角
  getAllHeroineKeys().forEach(hKey => {
    const h = saveData.heroines?.[hKey];
    if (!h) return;
    const roomId = ownRooms[hKey] || '';
    const isResident = Boolean(roomId || h.lodge_with);
    const hasRentKey = Object.prototype.hasOwnProperty.call(rentObj, hKey);
    const curOwed = Number(h.owed) || 0;
    const curUnpaid = Number(saveData.flags?.unpaid_today?.[hKey]) || 0;
    const hasDebt = curOwed > 0 || curUnpaid > 0;

    let roomDisp = '';
    if (roomId) {
      roomDisp = VERIFIED_OPTIONS.permanent_room.find(o => o.val === roomId)?.label || roomId;
    } else if (h.lodge_with) {
      roomDisp = L('map_ui.status_man_lodge', { man: saveData.men?.[h.lodge_with]?.name || h.lodge_with });
    } else if (hasDebt || hasRentKey) {
      roomDisp = _housingL('estate.rent.status_left_debt', '已退房（殘帳）');
    } else {
      roomDisp = _housingL('estate.rent.status_non_resident', '未入住');
    }

    const rowSpec = {
      id: hKey,
      kind: 'heroine',
      obj: h,
      name: `🎀 ${getHeroineName(hKey, true)}`,
      roomDisp,
      isResident,
      hasRentKey,
      curOwed,
      curUnpaid
    };

    if (isResident || hasRentKey || hasDebt) {
      seenActorIds.add(hKey);
      allRows.push(rowSpec);
    } else {
      nonResidentHeroRows.push(rowSpec);
    }
  });

  // 2) 現存在場男房客
  getActiveManKeys().forEach(mKey => {
    const m = saveData.men?.[mKey];
    if (!m) return;
    seenActorIds.add(mKey);
    const roomId = m.own_room || '';
    const roomDisp = roomId
      ? (VERIFIED_OPTIONS.permanent_room.find(o => o.val === roomId)?.label || roomId)
      : L('estate.rent.status_homeless');
    allRows.push({
      id: mKey,
      kind: 'man',
      obj: m,
      name: `🧑 ${m.name || mKey}`,
      roomDisp,
      isResident: true,
      hasRentKey: Object.prototype.hasOwnProperty.call(rentObj, mKey),
      curOwed: Number(m.owed) || 0,
      curUnpaid: 0
    });
  });

  // 3) 存檔 estate.rent 中其餘殘留鍵（如已離場房客）
  Object.keys(rentObj).forEach(k => {
    if (seenActorIds.has(k)) return;
    seenActorIds.add(k);
    const m = saveData.men?.[k];
    allRows.push({
      id: k,
      kind: m ? 'man_gone' : 'raw',
      obj: m || null,
      name: m ? `🚪 ${m.name || k} (${k})` : L('common.raw_val', { val: k }),
      roomDisp: _housingL('estate.rent.status_left_debt', '已退房（殘帳）'),
      isResident: false,
      hasRentKey: true,
      curOwed: Number(m?.owed) || 0,
      curUnpaid: 0
    });
  });

  const rentTiers = [
    { val: 'low',  label: _housingL('estate.rent.low', '優惠'),    desc: _housingL('estate.rent.low.desc', '幾乎不會有付不起的早上。每天早上好感度略微上升（男房客只有金額會變化）') },
    { val: '',     label: _housingL('estate.rent.normal', '基本'), desc: _housingL('estate.rent.normal.desc', '目前的生活費（也包括因居住舒適度以及廚房和餐廳的改裝而上漲的部分）') },
    { val: 'high', label: _housingL('estate.rent.high', '偏高'),   desc: _housingL('estate.rent.high.desc', '容易出現付不起的早上（也可以讓她用身體抵付）。每天早上好感度和心情略微下降（男房客只有金額會變化）') }
  ];

  const writeRentSingle = (actorId, nextVal) => {
    if (!nextVal) {
      if (saveData.estate?.rent && Object.prototype.hasOwnProperty.call(saveData.estate.rent, actorId)) {
        delete saveData.estate.rent[actorId];
      }
      if (!hadInitRentRoot && saveData.estate?.rent && Object.keys(saveData.estate.rent).length === 0) {
        delete saveData.estate.rent;
        if (initialSaveData?.estate === undefined && Object.keys(saveData.estate).length === 0) {
          delete saveData.estate;
        }
      }
    } else {
      if (!saveData.estate || typeof saveData.estate !== 'object') saveData.estate = {};
      if (!saveData.estate.rent || typeof saveData.estate.rent !== 'object') saveData.estate.rent = {};
      saveData.estate.rent[actorId] = nextVal;
    }
  };

  const applyRentVal = (actorId, nextVal) => {
    writeRentSingle(actorId, nextVal);
    notifyDataChanged();
  };

  const activeRentRows = allRows.filter(r => r.isResident);
  const totalDebtActors = allRows.filter(r => r.curOwed > 0 || r.curUnpaid > 0);
  const displayRows = _estateShowNonResidents ? [...allRows, ...nonResidentHeroRows] : allRows;

  // 標題列：標題 ＋ 批次全體設定 ＋ 一鍵清空全部欠款 ＋ 「顯示未入住女角」開關
  const rentH3 = document.createElement('h3');
  const rentTitleSpan = document.createElement('span');
  rentTitleSpan.textContent = _housingL('estate.rent.card_title', '💰 每日生活費（estate.rent）與債務管理');

  const rentTools = document.createElement('div');
  rentTools.className = 'estate-rent-toolbar';

  if (activeRentRows.length > 0) {
    const batchWrap = document.createElement('div');
    batchWrap.className = 'estate-batch-group';
    const batchLbl = document.createElement('span');
    batchLbl.className = 'estate-batch-lbl';
    batchLbl.textContent = _housingL('estate.rent.batch_lbl', '全體住戶：');
    batchWrap.appendChild(batchLbl);
    rentTiers.forEach(trSpec => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'small-btn secondary';
      b.textContent = trSpec.label;
      b.title = trSpec.desc;
      b.onclick = () => {
        activeRentRows.forEach(r => writeRentSingle(r.id, trSpec.val));
        notifyDataChanged();
      };
      batchWrap.appendChild(b);
    });
    rentTools.appendChild(batchWrap);
  }

  if (totalDebtActors.length > 0) {
    const clrAllDebtBtn = document.createElement('button');
    clrAllDebtBtn.type = 'button';
    clrAllDebtBtn.className = 'small-btn danger-btn';
    clrAllDebtBtn.textContent = _housingL('estate.rent.btn_clear_all_debt', '🧹 清空全部欠款 ({n})', { n: totalDebtActors.length });
    clrAllDebtBtn.onclick = () => {
      totalDebtActors.forEach(r => _clearActorDebts(r.id, r.kind, r.obj));
      notifyDataChanged();
    };
    rentTools.appendChild(clrAllDebtBtn);
  }

  if (nonResidentHeroRows.length > 0) {
    const toggleLbl = document.createElement('label');
    toggleLbl.className = 'progress-toggle-pill';
    toggleLbl.style.padding = '3px 9px';
    const toggleChk = document.createElement('input');
    toggleChk.type = 'checkbox';
    toggleChk.checked = _estateShowNonResidents;
    toggleChk.onchange = (e) => {
      _estateShowNonResidents = e.target.checked;
      renderEditor();
    };
    const toggleTxt = document.createElement('span');
    toggleTxt.textContent = _housingL('estate.rent.toggle_non_residents', '顯示未入住女角 ({n})', { n: nonResidentHeroRows.length });
    toggleLbl.append(toggleChk, toggleTxt);
    rentTools.appendChild(toggleLbl);
  }

  rentH3.append(rentTitleSpan, rentTools);
  rentCard.appendChild(rentH3);

  const rentHint = document.createElement('div');
  rentHint.className = 'hint';
  rentHint.textContent = _housingL(
    'estate.rent.card_hint',
    '對應遊戲「宅邸管理 ➔ 生活費」：僅在設為「優惠 (low)」或「偏高 (high)」時寫入 estate.rent；選回「基本」自動移除鍵值。表格同步顯示持有金錢、累計欠款與今日未繳，有欠款時可單列或批次清零。'
  );
  rentCard.appendChild(rentHint);

  if (displayRows.length === 0) {
    const emptyMsg = document.createElement('div');
    emptyMsg.style.cssText = 'padding:12px; color:var(--text-muted); font-size:0.86em; background:#11111b; border-radius:6px;';
    emptyMsg.textContent = _housingL('estate.rent.empty', '目前沒有入住宅邸或長屋的住戶。');
    rentCard.appendChild(emptyMsg);
  } else {
    const tblWrap = document.createElement('div');
    tblWrap.className = 'housing-table-wrap';

    const tbl = document.createElement('table');
    tbl.className = 'rel-table estate-rent-table';
    const thead = document.createElement('thead');
    const htr = document.createElement('tr');
    [
      { txt: L('map_ui.th_char'), tip: '' },
      { txt: L('map_ui.th_own_room'), tip: '' },
      { txt: L('stat.money'), tip: L('common.param_prefix', { param: 'money' }) },
      { txt: _housingL('estate.rent.th_tier', '生活費檔位'), tip: L('common.param_prefix', { param: 'estate.rent' }) },
      { txt: L('char.hero.owed_lbl'), tip: `${L('system.rules.owed_tip')}｜${L('common.param_prefix', { param: 'owed' })}` },
      { txt: L('char.hero.unpaid_lbl'), tip: `${L('system.rules.unpaid_tip')}｜${L('common.param_prefix', { param: 'flags.unpaid_today' })}` },
      { txt: L('map_ui.th_status'), tip: '' }
    ].forEach(col => {
      const th = document.createElement('th');
      th.textContent = col.txt;
      if (col.tip) th.title = col.tip;
      htr.appendChild(th);
    });
    thead.appendChild(htr);
    tbl.appendChild(thead);

    const tbody = document.createElement('tbody');
    displayRows.forEach(r => {
      const tr = document.createElement('tr');
      if (!r.isResident && !r.hasRentKey && r.curOwed === 0 && r.curUnpaid === 0) {
        tr.className = 'estate-non-resident-row';
      }

      // 1. 住戶
      const tdName = document.createElement('td');
      if (r.kind === 'heroine' || r.kind === 'man') {
        const lk = document.createElement('span');
        const colorCls = (r.kind === 'heroine' && typeof getHeroColorClass === 'function') ? getHeroColorClass(r.id) : '';
        lk.className = `char-link ${colorCls}`.trim();
        lk.textContent = r.name;
        lk.onclick = () => jumpToCharacter(r.kind === 'heroine' ? `hero:${r.id}` : `man:${r.id}`);
        tdName.appendChild(lk);
      } else {
        tdName.textContent = r.name;
      }

      // 2. 住處
      const tdRoom = document.createElement('td');
      tdRoom.style.cssText = 'color:var(--text-sub); white-space:nowrap;';
      tdRoom.textContent = r.roomDisp;

      // 3. 持有金錢（唯讀對照，低於 30 文標色提醒）
      const tdMoney = document.createElement('td');
      tdMoney.style.whiteSpace = 'nowrap';
      if (r.obj && Object.prototype.hasOwnProperty.call(r.obj, 'money')) {
        const mVal = Number(r.obj.money) || 0;
        const mSpan = document.createElement('span');
        mSpan.className = `estate-money-val${mVal < 30 ? ' is-low' : ''}`;
        mSpan.textContent = `💰 ${mVal}`;
        const mKeyPath = r.kind === 'heroine' ? `heroines.${r.id}.money` : `men.${r.id}.money`;
        mSpan.title = L('common.param_prefix', { param: mKeyPath });
        tdMoney.appendChild(mSpan);
      } else {
        const dash = document.createElement('span');
        dash.className = 'ov-val-muted';
        dash.textContent = '-';
        tdMoney.appendChild(dash);
      }

      // 4. 每日生活費檔位 (estate.rent)
      const tdRent = document.createElement('td');
      if (r.isResident || r.hasRentKey) {
        const curRent = Object.prototype.hasOwnProperty.call(rentObj, r.id) ? String(rentObj[r.id] ?? '') : '';
        const initRent = (hadInitRentRoot && Object.prototype.hasOwnProperty.call(initRentRoot, r.id))
          ? String(initRentRoot[r.id] ?? '')
          : '';
        const isRentChanged = curRent !== initRent;

        const rentGrp = document.createElement('div');
        rentGrp.className = 'pill-group';
        if (isRentChanged) {
          const revBtn = document.createElement('button');
          revBtn.type = 'button';
          revBtn.className = 'revert-btn';
          revBtn.textContent = '↺';
          revBtn.title = L('common.revert_to', { val: initRent || _housingL('estate.rent.normal', '基本') });
          revBtn.onclick = () => applyRentVal(r.id, initRent);
          rentGrp.appendChild(revBtn);
        }
        rentTiers.forEach(trSpec => {
          const pill = document.createElement('span');
          pill.className = `pill${curRent === trSpec.val ? ' selected' : ''}`;
          pill.textContent = trSpec.label;
          const valTip = trSpec.val
            ? L('common.value_prefix', { val: trSpec.val })
            : _housingL('estate.rent.default_key_tip', '預設（不寫入 estate.rent）');
          pill.title = `${trSpec.desc}｜${valTip}`;
          pill.onclick = () => applyRentVal(r.id, trSpec.val);
          rentGrp.appendChild(pill);
        });
        if (curRent && curRent !== 'low' && curRent !== 'high') {
          const extra = document.createElement('span');
          extra.className = 'pill selected';
          extra.style.borderStyle = 'dashed';
          extra.textContent = L('common.raw_val', { val: curRent });
          extra.title = L('common.value_prefix', { val: curRent });
          rentGrp.appendChild(extra);
        }
        tdRent.appendChild(rentGrp);
      } else {
        const tag = document.createElement('span');
        tag.className = 'ov-val-muted';
        tag.textContent = _housingL('estate.rent.status_non_resident', '未入住');
        tdRent.appendChild(tag);
      }

      // 5. 累計欠款 (owed)
      const tdOwed = document.createElement('td');
      if (r.obj && Object.prototype.hasOwnProperty.call(r.obj, 'owed')) {
        const owedPath = r.kind === 'heroine' ? ['heroines', r.id, 'owed'] : ['men', r.id, 'owed'];
        const owedInp = createInput(r.obj, 'owed', 'number', null, null, false, owedPath);
        const owedRaw = owedInp.querySelector('input');
        if (owedRaw) {
          owedRaw.classList.add('w-num-sm');
          owedRaw.min = '0';
          owedRaw.title = `${L('system.rules.owed_tip')}｜${L('common.param_prefix', { param: owedPath.join('.') })}`;
          if (r.curOwed > 0) owedRaw.classList.add('estate-debt-warn');
        }
        tdOwed.appendChild(owedInp);
      } else {
        const dash = document.createElement('span');
        dash.className = 'ov-val-muted';
        dash.textContent = '-';
        tdOwed.appendChild(dash);
      }

      // 6. 今日未繳 (flags.unpaid_today，女角專用)
      const tdUnpaid = document.createElement('td');
      if (r.kind === 'heroine') {
        tdUnpaid.appendChild(_buildHeroineUnpaidInput(r.id));
      } else {
        const dash = document.createElement('span');
        dash.className = 'ov-val-muted';
        dash.textContent = '-';
        tdUnpaid.appendChild(dash);
      }

      // 7. 狀態 / 快捷清零
      const tdStatus = document.createElement('td');
      tdStatus.style.whiteSpace = 'nowrap';
      if (r.curOwed > 0 || r.curUnpaid > 0) {
        const clrBtn = document.createElement('button');
        clrBtn.type = 'button';
        clrBtn.className = 'small-btn danger-btn';
        clrBtn.textContent = _housingL('estate.rent.btn_clear_debt', '清零');
        clrBtn.onclick = () => {
          _clearActorDebts(r.id, r.kind, r.obj);
          notifyDataChanged();
        };
        tdStatus.appendChild(clrBtn);
      } else {
        const okTxt = document.createElement('span');
        okTxt.className = 'ov-val-muted';
        okTxt.textContent = _housingL('estate.rent.no_arrears', '無拖欠');
        tdStatus.appendChild(okTxt);
      }

      tr.append(tdName, tdRoom, tdMoney, tdRent, tdOwed, tdUnpaid, tdStatus);
      tbody.appendChild(tr);
    });
    tbl.appendChild(tbody);
    tblWrap.appendChild(tbl);
    rentCard.appendChild(tblWrap);
  }

  wrap.appendChild(rentCard);
  area.appendChild(wrap);
}
