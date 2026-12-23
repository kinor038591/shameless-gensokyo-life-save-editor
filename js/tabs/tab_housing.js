// === 主分頁「🗺️ 地圖與住房」（tab_housing.js）：🏠 住房・同居與請離中心（住戶管理 ＋ 入住同居 ＋ 請離房客） ===

let _housingActiveView = 'residents'; // 'residents' | 'housing' | 'depart_man'

if (typeof registerSessionResetHook === 'function') {
  registerSessionResetHook(() => {
    _housingActiveView = 'residents';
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
        onChange: (val) => {
          if (!val) {
            const chk = _confirmClearManLodgers(mKey, mObj.name || mKey);
            if (!chk.confirmed) {
              notifyDataChanged();
              return;
            }
            if (typeof moveManRoom === 'function') {
              moveManRoom(mKey, '', { clearLodgeHeroines: chk.hasLodgers });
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

      if (curRoom) {
        const outBtn = document.createElement('button');
        outBtn.type = 'button';
        outBtn.className = 'danger-btn';
        outBtn.textContent = L('map_ui.btn_unset_room');
        outBtn.onclick = () => {
          const chk = _confirmClearManLodgers(mKey, mObj.name || mKey);
          if (!chk.confirmed) return;
          if (typeof moveManRoom === 'function') {
            moveManRoom(mKey, '', { clearLodgeHeroines: chk.hasLodgers });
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
