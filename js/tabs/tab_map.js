// === 主分頁「🗺️ 地圖與住房」（tab_map.js）：🗺️ 幻想鄉 8 區 49 房視覺化全圖與門鎖調度 ===
const getZoneTitle = (z) => (typeof getMapZoneLabel === 'function' ? getMapZoneLabel(z.id, true) : `${z.icon ? z.icon + ' ' : ''}${L(`map.zone.${z.id}`)}`);
const getRoomTitle = (rm) => (
  typeof formatDynamicRoomLabel === 'function'
    ? formatDynamicRoomLabel(rm.id, { withBuildingPrefix: false })
    : L(`map.room.${rm.id}`)
);
const getRoomNote = (rm) => rm.noteKey ? L(rm.noteKey) : '';

let modalMapMode = "zone"; // "zone" | "world"
let modalZoneId = "house";
const MAP_COLS_STORAGE_KEY = 'sgl_editor_map_cols_v1';
let worldZoneColsCount = (() => {
  try {
    const v = Number(localStorage.getItem(MAP_COLS_STORAGE_KEY));
    if (v === 2 || v === 3 || v === 4) return v;
  } catch (_) {}
  return 2;
})();

function resetMapColsPrefState() {
  worldZoneColsCount = 2;
}

function collectAllMapCharacters() {
  const liveWorld = typeof collectLiveWorldStatus === 'function' ? collectLiveWorldStatus(saveData) : null;
  const makeEntry = (id, type, name, obj) => {
    const liveCtx = liveWorld ? liveWorld.getCharLiveContext(id) : null;
    const icons = typeof buildCharLiveIcons === 'function' ? buildCharLiveIcons(id, type, obj, liveCtx) : '';
    return { id, type, name, obj, icons, liveCtx };
  };

  const list = [];
  if (saveData.pc) {
    list.push(makeEntry('pc', 'pc', saveData.pc.name || L('common.pc_default'), saveData.pc));
  }
  getAllHeroineKeys().forEach(hKey => {
    const h = saveData.heroines?.[hKey];
    if (h) list.push(makeEntry(hKey, 'heroine', getHeroineName(hKey, true), h));
  });
  getActiveManKeys().forEach(mKey => {
    const m = saveData.men[mKey];
    if (m) list.push(makeEntry(mKey, 'man', m.name || mKey, m));
  });
  return list;
}

function buildWorldOverviewCanvas(allChars, activeZoneId, onZoneClick) {
  const canvas = document.createElement('div');
  canvas.className = 'world-canvas';

  MAP_ZONES_DEF.forEach(z => {
    const validRoomIds = new Set(z.rooms.map(r => r.id));
    const zoneChars = allChars.filter(c => validRoomIds.has(c.obj.room));
    const zoneOrbs = (saveData.orbs || []).filter(o => validRoomIds.has(o.room)).length;
    const spyCams = Array.isArray(saveData.pc?.spy_cameras) ? saveData.pc.spy_cameras : [];
    const zoneCams = spyCams.filter(c => validRoomIds.has(c) || validRoomIds.has(c.room)).length;
    const locksObj = (saveData.locks && typeof saveData.locks === 'object') ? saveData.locks : {};
    const zoneLocks = z.rooms.filter(r => Boolean(locksObj[r.id])).length;

    const node = document.createElement('div');
    node.className = `world-node ${activeZoneId === z.id ? 'active-zone' : ''}`;
    node.style.left = z.pos.left;
    node.style.top = z.pos.top;
    node.onclick = (ev) => {
      ev.stopPropagation();
      onZoneClick(z.id);
    };

    const extraBadges = [];
    if (zoneLocks > 0) extraBadges.push(`🔒${zoneLocks}`);
    if (zoneOrbs > 0) extraBadges.push(`🔮${zoneOrbs}`);
    if (zoneCams > 0) extraBadges.push(`📷${zoneCams}`);

    const nHead = document.createElement('div');
    nHead.className = 'world-node-head';
    nHead.innerHTML = `<span>${getZoneTitle(z)}</span><span>${extraBadges.join(' ')}</span>`;
    node.appendChild(nHead);

    const nChars = document.createElement('div');
    nChars.className = 'world-node-chars';
    if (zoneChars.length === 0) {
      nChars.innerHTML = `<span class="world-node-empty">${L('map_ui.no_chars_zone')}</span>`;
    } else {
      zoneChars.forEach(c => {
        const chip = document.createElement('span');
        chip.className = `char-chip ${c.type}`;
        chip.textContent = `${c.name}${c.icons}`;
        nChars.appendChild(chip);
      });
    }
    node.appendChild(nChars);
    canvas.appendChild(node);
  });

  return canvas;
}

function buildCompactZoneCard(z, allChars) {
  const zBox = document.createElement('div');
  zBox.className = 'map-zone-box';
  zBox.dataset.zoneBoxId = z.id;

  const zTitle = document.createElement('div');
  zTitle.className = 'map-zone-title';
  zTitle.innerHTML = `<span>${getZoneTitle(z)}</span>`;
  zBox.appendChild(zTitle);

  const metaById = new Map(z.rooms.map(r => [r.id, r]));
  const hasRowSpan = z.compactRows.some(rowItems => rowItems.some(it => (it.rowSpan || 1) > 1));

  if (hasRowSpan) {
    const totalCols = Math.max(
      ...z.compactRows.map(rowItems => rowItems.reduce((acc, it) => acc + (it.span || 1), 0)),
      3
    );
    const grid = document.createElement('div');
    grid.style.cssText = `display:grid; grid-template-columns:repeat(${totalCols}, minmax(0, 1fr)); gap:7px; align-items:stretch;`;

    const occupied = [];
    const isCellUsed = (r, c) => Boolean(occupied[r] && occupied[r][c]);
    const markCellUsed = (r, c) => {
      if (!occupied[r]) occupied[r] = [];
      occupied[r][c] = true;
    };

    z.compactRows.forEach((rowItems, rowIdx) => {
      let colCursor = 0;
      rowItems.forEach(it => {
        const colSpan = it.span || 1;
        const rowSpan = it.rowSpan || 1;
        while (isCellUsed(rowIdx, colCursor)) colCursor++;
        const startCol = colCursor;
        for (let dr = 0; dr < rowSpan; dr++) {
          for (let dc = 0; dc < colSpan; dc++) {
            markCellUsed(rowIdx + dr, startCol + dc);
          }
        }
        colCursor = startCol + colSpan;

        if (it.isSpacer) {
          const sp = document.createElement('div');
          sp.style.visibility = 'hidden';
          sp.style.gridColumn = `${startCol + 1} / span ${colSpan}`;
          if (rowSpan > 1) sp.style.gridRow = `${rowIdx + 1} / span ${rowSpan}`;
          grid.appendChild(sp);
          return;
        }
        const origRm = metaById.get(it.id) || {};
        const tile = buildRoomTileElement({
          ...origRm,
          id: it.id,
          isSleepRoom: it.isSleepRoom ?? origRm.isSleepRoom,
          noteKey: it.noteKey ?? origRm.noteKey
        }, allChars);
        tile.style.gridColumn = `${startCol + 1} / span ${colSpan}`;
        if (rowSpan > 1) tile.style.gridRow = `${rowIdx + 1} / span ${rowSpan}`;
        grid.appendChild(tile);
      });
    });

    zBox.appendChild(grid);
    return zBox;
  }

  const rowsWrap = document.createElement('div');
  rowsWrap.style.cssText = 'display:flex; flex-direction:column; gap:7px;';

  z.compactRows.forEach(rowItems => {
    const totalSpan = rowItems.reduce((acc, it) => acc + (it.span || 1), 0) || 3;
    const rowGrid = document.createElement('div');
    rowGrid.style.cssText = `display:grid; grid-template-columns:repeat(${totalSpan}, minmax(0, 1fr)); gap:7px;`;

    rowItems.forEach(it => {
      if (it.isSpacer) {
        const sp = document.createElement('div');
        sp.style.visibility = 'hidden';
        if (it.span > 1) sp.style.gridColumn = `span ${it.span}`;
        rowGrid.appendChild(sp);
        return;
      }
      const origRm = metaById.get(it.id) || {};
      const tile = buildRoomTileElement({
        ...origRm,
        id: it.id,
        isSleepRoom: it.isSleepRoom ?? origRm.isSleepRoom,
        noteKey: it.noteKey ?? origRm.noteKey
      }, allChars);
      if (it.span > 1) tile.style.gridColumn = `span ${it.span}`;
      rowGrid.appendChild(tile);
    });

    rowsWrap.appendChild(rowGrid);
  });

  zBox.appendChild(rowsWrap);
  return zBox;
}

function buildModalScaledZoneCard(z, allChars, onSwitchToWorld) {
  const zBox = document.createElement('div');
  zBox.className = 'map-zone-box focused map-modal-zone';

  const zTitle = document.createElement('div');
  zTitle.className = 'map-zone-title';
  zTitle.innerHTML = `<span>${getZoneTitle(z)}</span>`;
  zBox.appendChild(zTitle);

  const gridCols = Math.max(...z.rooms.map(r => (r.x - 1) + r.w));
  const gridRows = Math.max(...z.rooms.map(r => (r.y - 1) + r.h));

  const grid = document.createElement('div');
  grid.style.cssText = `display:grid; grid-template-columns:repeat(${gridCols}, minmax(0, 1fr)); grid-template-rows:repeat(${gridRows}, minmax(26px, auto)); gap:6px; width:100%; min-width:0;`;

  z.rooms.forEach(sr => {
    const tile = buildRoomTileElement(sr, allChars);
    tile.style.gridColumn = `${sr.x} / span ${sr.w}`;
    tile.style.gridRow = `${sr.y} / span ${sr.h}`;
    grid.appendChild(tile);
  });

  zBox.appendChild(grid);

  if (onSwitchToWorld) {
    const footer = document.createElement('div');
    footer.className = 'zone-footer-bar';
    const toWorldBtn = document.createElement('button');
    toWorldBtn.type = 'button';
    toWorldBtn.className = 'small-btn info-btn';
    toWorldBtn.textContent = L('map_ui.btn_to_world');
    toWorldBtn.onclick = onSwitchToWorld;
    footer.appendChild(toWorldBtn);
    zBox.appendChild(footer);
  }

  return zBox;
}

function renderFullWorldMapPage(area) {
  const allChars = collectAllMapCharacters();

  const topBar = document.createElement('div');
  topBar.className = 'card';
  topBar.style.marginBottom = '12px';

  const h3 = document.createElement('h3');
  h3.innerHTML = `<span>${L('map_ui.page_title')}</span>`;

  const rightCtrls = document.createElement('div');
  rightCtrls.style.cssText = 'display:flex; gap:6px; align-items:center; flex-wrap:wrap;';

  const colSeg = document.createElement('div');
  colSeg.className = 'ov-seg-group';
  [2, 3, 4].forEach(nCols => {
    const colBtn = document.createElement('button');
    colBtn.type = 'button';
    colBtn.className = `ov-seg-btn ${worldZoneColsCount === nCols ? 'active' : ''}`;
    colBtn.textContent = L('map_ui.cols_btn', { n: nCols });
    colBtn.onclick = () => {
      worldZoneColsCount = nCols;
      try { localStorage.setItem(MAP_COLS_STORAGE_KEY, String(nCols)); } catch (_) {}
      renderEditor();
    };
    colSeg.appendChild(colBtn);
  });
  rightCtrls.appendChild(colSeg);

  const lockedIds = Object.keys(saveData.locks || {}).filter(k => Boolean(saveData.locks[k]));
  if (lockedIds.length > 0) {
    const unlockAllBtn = document.createElement('button');
    unlockAllBtn.type = 'button';
    unlockAllBtn.className = 'small-btn info-btn';
    unlockAllBtn.textContent = L('map_ui.btn_unlock_all', { n: lockedIds.length });
    unlockAllBtn.title = L('map_ui.btn_unlock_all_tip');
    unlockAllBtn.onclick = () => {
      saveData.locks = {};
      notifyDataChanged();
    };
    rightCtrls.appendChild(unlockAllBtn);
  }

  if (typeof MAIN_SECTION_ORDER !== 'undefined' && Array.isArray(MAIN_SECTION_ORDER) && MAIN_SECTION_ORDER.includes('map')) {
    const goHousingBtn = document.createElement('button');
    goHousingBtn.type = 'button';
    goHousingBtn.className = 'small-btn secondary';
    const goHLoc = L('sub.housing_mgr');
    goHousingBtn.textContent = `${(goHLoc && goHLoc !== 'sub.housing_mgr') ? goHLoc : '🏠 住房・同居與請離'} ↗`;
    goHousingBtn.onclick = () => {
      if (typeof switchSection === 'function') switchSection('map', 'housing_mgr');
    };
    rightCtrls.appendChild(goHousingBtn);

    const goEstateBtn = document.createElement('button');
    goEstateBtn.type = 'button';
    goEstateBtn.className = 'small-btn secondary';
    const goELoc = L('sub.estate_mgr');
    goEstateBtn.textContent = `${(goELoc && goELoc !== 'sub.estate_mgr') ? goELoc : '🏯 宅邸改裝與生活費'} ↗`;
    goEstateBtn.onclick = () => {
      if (typeof switchSection === 'function') switchSection('map', 'estate_mgr');
    };
    rightCtrls.appendChild(goEstateBtn);
  }

  h3.appendChild(rightCtrls);
  topBar.appendChild(h3);

  const legend = document.createElement('div');
  legend.className = 'hint';
  legend.style.marginBottom = '0';
  legend.innerHTML = L('map_ui.legend_html');
  topBar.appendChild(legend);
  area.appendChild(topBar);

  const canvas = buildWorldOverviewCanvas(allChars, null, (zoneId) => {
    const targetCard = area.querySelector(`[data-zone-box-id="${zoneId}"]`);
    if (targetCard) {
      targetCard.scrollIntoView({ behavior: 'auto', block: 'center' });
      targetCard.classList.remove('jump-highlight');
      void targetCard.offsetWidth;
      targetCard.classList.add('jump-highlight');
    }
  });
  area.appendChild(canvas);

  const zonesWrap = document.createElement('div');
  zonesWrap.className = `map-zones-grid cols-${worldZoneColsCount}`;
  zonesWrap.style.gridTemplateColumns = `repeat(${worldZoneColsCount}, minmax(0, 1fr))`;
  MAP_ZONES_DEF.forEach(z => {
    zonesWrap.appendChild(buildCompactZoneCard(z, allChars));
  });
  area.appendChild(zonesWrap);
}

function openCharacterMapModal(roomId) {
  const foundZone = MAP_ZONES_DEF.find(z => z.rooms.some(r => r.id === roomId));
  modalZoneId = foundZone ? foundZone.id : 'house';
  modalMapMode = 'zone';

  openModal(L('map_ui.modal_map_title'), (modalBody) => {
    renderCharacterMapModalContent(modalBody);
  });
}

function renderCharacterMapModalContent(container) {
  const allChars = collectAllMapCharacters();

  const topCtrl = document.createElement('div');
  topCtrl.style.cssText = 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;';
  topCtrl.innerHTML = `<span style="font-size:0.82em; color:#89dceb;">${modalMapMode === 'zone' ? L('map_ui.modal_hint_zone') : L('map_ui.modal_hint_world')}</span>`;

  const resMgrBtn = document.createElement('button');
  resMgrBtn.type = 'button';
  resMgrBtn.className = 'small-btn purple-btn';
  resMgrBtn.textContent = L('map_ui.btn_residents');
  resMgrBtn.onclick = () => openModal(L('map_ui.modal_residents_title'), renderResidentsManagerModal);
  topCtrl.appendChild(resMgrBtn);
  container.appendChild(topCtrl);

  if (modalMapMode === 'world') {
    const canvas = buildWorldOverviewCanvas(allChars, modalZoneId, (pickedZoneId) => {
      modalZoneId = pickedZoneId;
      modalMapMode = 'zone';
      container.innerHTML = '';
      renderCharacterMapModalContent(container);
    });
    canvas.classList.add('map-modal-world');
    container.appendChild(canvas);
  } else {
    const zoneObj = MAP_ZONES_DEF.find(z => z.id === modalZoneId) || MAP_ZONES_DEF[0];
    const card = buildModalScaledZoneCard(zoneObj, allChars, () => {
      modalMapMode = 'world';
      container.innerHTML = '';
      renderCharacterMapModalContent(container);
    });
    container.appendChild(card);
  }
}

function buildRoomTileElement(rm, allChars) {
  const tile = document.createElement('div');
  const hereChars = allChars.filter(c => c.obj.room === rm.id);
  const rmTitle = getRoomTitle(rm);
  const noteText = getRoomNote(rm);

  const isLocked = Boolean(saveData.locks?.[rm.id]);
  const isLockable = Boolean(rm.lockable);

  tile.className = `room-tile ${hereChars.length > 0 ? 'has-chars' : ''}`;
  if (isLocked) {
    tile.style.borderColor = '#f38ba8aa';
    tile.style.boxShadow = 'inset 0 0 0 1px #f38ba844';
  }
  const dynTip = (typeof isDynamicGuestRoomId === 'function' && isDynamicGuestRoomId(rm.id) && typeof getDynamicRoomTooltip === 'function')
    ? getDynamicRoomTooltip(rm.id, saveData)
    : '';
  const combinedTileTip = [dynTip, noteText].filter(Boolean).join('｜');
  if (combinedTileTip) tile.title = combinedTileTip;

  const orbCount = (saveData.orbs || []).filter(o => o.room === rm.id).length;
  const spyCams = Array.isArray(saveData.pc?.spy_cameras) ? saveData.pc.spy_cameras : [];
  const hasCam = spyCams.some(c => c === rm.id || c.room === rm.id);

  const badges = [];
  if (orbCount > 0) badges.push(`🔮${orbCount}`);
  if (hasCam) badges.push('📷');
  if (noteText) badges.push('⚠️');

  const head = document.createElement('div');
  head.className = 'room-tile-head';
  head.innerHTML = `<strong>${escapeHtml(rmTitle)} ${escapeHtml(badges.join(''))}</strong>`;

  if (isLockable || isLocked || rm.isSleepRoom) {
    const headBtns = document.createElement('span');
    headBtns.style.cssText = 'display:inline-flex; align-items:center; gap:3px; flex-shrink:0;';

    if (isLockable || isLocked) {
      const lockBtn = document.createElement('button');
      lockBtn.type = 'button';
      lockBtn.className = 'small-btn secondary room-sleep-btn';
      lockBtn.textContent = isLocked ? '🔒' : '🔓';
      if (isLocked) {
        lockBtn.style.cssText = 'border-color:#f38ba8aa; color:#f38ba8; background:#f38ba822;';
        lockBtn.title = L('map_ui.lock_btn_locked_tip');
      } else {
        lockBtn.style.cssText = 'opacity:0.45;';
        lockBtn.title = L('map_ui.lock_btn_unlocked_tip');
      }
      lockBtn.onclick = (ev) => {
        ev.stopPropagation();
        if (!saveData.locks || typeof saveData.locks !== 'object') saveData.locks = {};
        if (isLocked) {
          delete saveData.locks[rm.id];
        } else {
          saveData.locks[rm.id] = true;
        }
        notifyDataChanged();
      };
      headBtns.appendChild(lockBtn);
    }

    if (rm.isSleepRoom) {
      const sleepBtn = document.createElement('button');
      sleepBtn.type = 'button';
      sleepBtn.className = 'small-btn secondary room-sleep-btn';
      sleepBtn.textContent = '🏠';
      sleepBtn.title = L('map_ui.sleep_btn_tip');
      sleepBtn.onclick = () => openModal(L('map_ui.modal_room_title', { title: rmTitle }), (b) => renderSingleRoomResidentsModal(b, rm));
      headBtns.appendChild(sleepBtn);
    }
    head.appendChild(headBtns);
  }
  tile.appendChild(head);

  if (rm.isSleepRoom) {
    const resList = [];
    Object.entries(saveData.own_rooms || {}).forEach(([hKey, rId]) => {
      if (rId === rm.id) resList.push(getHeroineName(hKey, true));
    });
    const roomManKeys = [];
    getActiveManKeys().forEach(mKey => {
      const mObj = saveData.men[mKey];
      if (mObj?.own_room === rm.id) {
        resList.push(mObj.name || mKey);
        roomManKeys.push(mKey);
      }
    });
    if (roomManKeys.length > 0) {
      const roomManSet = new Set(roomManKeys);
      getAllHeroineKeys().forEach(hKey => {
        const hObj = saveData.heroines?.[hKey];
        if (hObj?.lodge_with && roomManSet.has(hObj.lodge_with)) {
          resList.push(L('map_ui.lodge_suffix', { name: getHeroineName(hKey, true) }));
        }
      });
    }
    if (resList.length > 0) {
      const sep = (window.CURRENT_LANG_CODE === 'en') ? ', ' : '、';
      const rBar = document.createElement('div');
      rBar.className = 'room-residents-bar';
      rBar.textContent = L('map_ui.residents_bar', { names: resList.join(sep) });
      tile.appendChild(rBar);
    }
  } else if (rm.defaultOwner && rm.defaultOwner !== 'pc' && saveData.heroines?.[rm.defaultOwner]) {
    const ownerKey = rm.defaultOwner;
    const ownerObj = saveData.heroines[ownerKey];
    const movedOut = Boolean(saveData.own_rooms?.[ownerKey] || ownerObj?.lodge_with);
    const rBar = document.createElement('div');
    rBar.className = 'room-residents-bar';
    if (movedOut) {
      rBar.style.cssText = 'color:#7f849c; opacity:0.85;';
      rBar.textContent = L('map_ui.home_owner_moved', { name: getHeroineName(ownerKey, true) });
    } else {
      rBar.style.cssText = 'color:#89dceb;';
      rBar.textContent = L('map_ui.home_owner_stay', { name: getHeroineName(ownerKey, true) });
    }
    tile.appendChild(rBar);
  }

  const occ = document.createElement('div');
  occ.className = 'room-occupants';
  hereChars.forEach(c => {
    const chip = document.createElement('span');
    chip.className = `char-chip ${c.type}`;
    chip.textContent = `${c.name}${c.icons}`;
    occ.appendChild(chip);
  });
  tile.appendChild(occ);

  const moveBar = document.createElement('div');
  moveBar.className = 'room-move-bar';
  const sel = document.createElement('select');
  const defOpt = document.createElement('option');
  defOpt.value = '';
  defOpt.textContent = L('map_ui.move_placeholder');
  sel.appendChild(defOpt);

  const appendMoveGroup = (label, icon, items) => {
    const filtered = items.filter(c => c.obj.room !== rm.id);
    if (filtered.length === 0) return;
    const og = document.createElement('optgroup');
    og.label = label;
    filtered.forEach(c => {
      const o = document.createElement('option');
      o.value = c.id;
      o.textContent = `${icon} ${c.name}`;
      og.appendChild(o);
    });
    sel.appendChild(og);
  };
  appendMoveGroup(L('map_ui.grp_pc'), '👤', allChars.filter(c => c.type === 'pc'));
  appendMoveGroup(L('map_ui.grp_hero'), '🎀', allChars.filter(c => c.type === 'heroine'));
  appendMoveGroup(L('map_ui.grp_man'), '🧑', allChars.filter(c => c.type === 'man'));

  sel.onchange = (e) => {
    const targetId = e.target.value;
    if (!targetId) return;
    if (targetId === 'pc') saveData.pc.room = rm.id;
    else if (saveData.heroines?.[targetId]) saveData.heroines[targetId].room = rm.id;
    else if (saveData.men?.[targetId]) saveData.men[targetId].room = rm.id;
    notifyDataChanged();
  };

  moveBar.appendChild(sel);
  tile.appendChild(moveBar);
  return tile;
}

const HOUSE_VACANT_ROOMS = (typeof MANSION_GUEST_ROOM_IDS !== 'undefined' && Array.isArray(MANSION_GUEST_ROOM_IDS))
  ? [...MANSION_GUEST_ROOM_IDS]
  : ['room_1', 'room_2', 'room_3', 'room_4', 'room_5'];
const NAGAYA_VACANT_ROOMS = (typeof NAGAYA_ROOM_IDS !== 'undefined' && Array.isArray(NAGAYA_ROOM_IDS))
  ? [...NAGAYA_ROOM_IDS]
  : ['nagaya_room_1', 'nagaya_room_2', 'nagaya_room_3', 'nagaya_room_4', 'nagaya_room_5'];

function buildPermanentRoomOccupantsMap() {
  const map = new Map();
  const addOcc = (roomId, id, name) => {
    if (!roomId) return;
    if (!map.has(roomId)) map.set(roomId, []);
    map.get(roomId).push({ id, name });
  };
  getAllHeroineKeys().forEach(hKey => {
    const rId = saveData?.own_rooms?.[hKey];
    if (rId) addOcc(rId, `hero:${hKey}`, getHeroineName(hKey, true));
  });
  getActiveManKeys().forEach(mKey => {
    const m = saveData?.men?.[mKey];
    if (m?.own_room) addOcc(m.own_room, `man:${mKey}`, m.name || mKey);
  });
  return map;
}

function buildHousingRoomSelect({ currentVal, initVal, selfTag, occMap, includePcRoom = true, onChange, onRevert }) {
  const wrap = document.createElement('div');
  wrap.className = 'ctrl-wrap';

  const normCur = currentVal || '';
  const normInit = initVal === undefined ? '' : String(initVal || '');

  if (initVal !== undefined && normCur !== normInit && typeof onRevert === 'function') {
    const revBtn = document.createElement('button');
    revBtn.type = 'button';
    revBtn.className = 'revert-btn';
    const initOpt = (VERIFIED_OPTIONS.permanent_room || []).find(o => o.val === normInit);
    revBtn.title = L('common.revert_to', { val: initOpt ? initOpt.label : (normInit || L('common.none')) });
    revBtn.textContent = '↺';
    revBtn.onclick = () => onRevert();
    wrap.appendChild(revBtn);
  }

  const sel = document.createElement('select');
  sel.className = 'housing-room-select';

  const allOpts = VERIFIED_OPTIONS.permanent_room || [];
  const labelByVal = new Map(allOpts.map(o => [o.val, o.label]));
  const sep = (window.CURRENT_LANG_CODE === 'en') ? ', ' : '、';

  const fmtRoomOpt = (rId) => {
    if (!rId) return labelByVal.get('') || L('common.none');
    if (rId === 'room_pc') return L('map.room.room_pc');
    if (typeof formatDynamicRoomLabel === 'function') {
      return formatDynamicRoomLabel(rId, { withBuildingPrefix: false });
    }
    const baseLbl = labelByVal.get(rId) || rId;
    const others = (occMap.get(rId) || []).filter(o => o.id !== selfTag).map(o => o.name);
    return others.length > 0 ? `${baseLbl} [${others.join(sep)}]` : baseLbl;
  };

  const optEmpty = document.createElement('option');
  optEmpty.value = '';
  optEmpty.textContent = labelByVal.get('') || L('common.none');
  if (normCur === '') optEmpty.selected = true;
  sel.appendChild(optEmpty);

  const houseRoomIds = includePcRoom ? ['room_pc', ...HOUSE_VACANT_ROOMS] : [...HOUSE_VACANT_ROOMS];
  const validOptSet = new Set(['', ...houseRoomIds, ...NAGAYA_VACANT_ROOMS]);

  const appendGrp = (grpLabel, roomIds) => {
    const og = document.createElement('optgroup');
    og.label = grpLabel;
    roomIds.forEach(rId => {
      const o = document.createElement('option');
      o.value = rId;
      o.textContent = fmtRoomOpt(rId);
      if (normCur === rId) o.selected = true;
      og.appendChild(o);
    });
    sel.appendChild(og);
  };

  appendGrp(
    typeof getMapZoneLabel === 'function' ? getMapZoneLabel('house', true) : L('map.zone.house'),
    houseRoomIds
  );
  appendGrp(
    typeof getMapZoneLabel === 'function' ? getMapZoneLabel('nagaya', true) : L('map.zone.nagaya'),
    NAGAYA_VACANT_ROOMS
  );

  if (normCur && !validOptSet.has(normCur)) {
    const rawOpt = document.createElement('option');
    rawOpt.value = normCur;
    rawOpt.textContent = L('common.raw_val', { val: normCur });
    rawOpt.selected = true;
    sel.appendChild(rawOpt);
  }

  sel.onchange = (e) => onChange(e.target.value);
  wrap.appendChild(sel);
  return wrap;
}

async function _confirmClearManLodgers(mKey, manName) {
  const lodgers = getAllHeroineKeys().filter(hk => saveData?.heroines?.[hk]?.lodge_with === mKey);
  if (lodgers.length === 0) return { hasLodgers: false, confirmed: true };
  const sep = (window.CURRENT_LANG_CODE === 'en') ? ', ' : '、';
  const names = lodgers.map(hk => getHeroineName(hk, true)).join(sep);
  const loc = L('map_ui.confirm_unset_unlodge', { man: manName, names });
  const msg = (loc && loc !== 'map_ui.confirm_unset_unlodge')
    ? loc
    : `房客【${manName}】目前有同居女角（${names}）。解除睡房將一併解除她們的同居狀態，確定要繼續嗎？`;
  return { hasLodgers: true, confirmed: await showConfirmDialog(msg, { danger: true }) };
}

function renderSingleRoomResidentsModal(body, rm) {
  const ownRooms = (saveData.own_rooms && typeof saveData.own_rooms === 'object') ? saveData.own_rooms : {};

  const modalWrap = document.createElement('div');
  modalWrap.className = 'room-res-modal-body';

  const hint = document.createElement('div');
  hint.className = 'hint';
  hint.textContent = L('map_ui.room_modal_hint', { title: getRoomTitle(rm), id: rm.id });
  modalWrap.appendChild(hint);

  const curBox = document.createElement('div');
  curBox.style.cssText = 'display:flex; flex-direction:column; gap:8px; margin-bottom:14px;';

  let count = 0;
  getAllHeroineKeys().forEach(hKey => {
    if (ownRooms[hKey] === rm.id) {
      count++;
      const row = document.createElement('div');
      row.className = 'item-row';
      row.innerHTML = `<span>${L('map_ui.hero_res_since', { name: escapeHtml(getHeroineName(hKey)), day: escapeHtml(saveData.heroines[hKey]?.resident_since ?? '?') })}</span>`;
      const outBtn = document.createElement('button');
      outBtn.type = 'button';
      outBtn.className = 'danger-btn';
      outBtn.textContent = L('map_ui.btn_checkout');
      outBtn.onclick = () => {
        if (typeof checkoutHeroineRoom === 'function') {
          checkoutHeroineRoom(hKey);
        } else {
          if (saveData.own_rooms) {
            delete saveData.own_rooms[hKey];
            if (initialSaveData?.own_rooms === undefined && Object.keys(saveData.own_rooms).length === 0) delete saveData.own_rooms;
          }
          if (saveData.heroines[hKey]) {
            saveData.heroines[hKey].resident_since = -1;
            saveData.heroines[hKey].resident_reason = "";
          }
          if (typeof reconcileFullHouseTitle === 'function') reconcileFullHouseTitle(saveData, initialSaveData);
        }
        notifyDataChanged();
      };
      row.appendChild(outBtn);
      curBox.appendChild(row);
    }
  });

  getActiveManKeys().forEach(mKey => {
    const mObj = saveData.men[mKey];
    if (mObj?.own_room === rm.id) {
      count++;
      const row = document.createElement('div');
      row.className = 'item-row';
      row.innerHTML = `<span>${L('map_ui.man_res_lbl', { name: escapeHtml(mObj.name || mKey) })}</span>`;
      const outBtn = document.createElement('button');
      outBtn.type = 'button';
      outBtn.className = 'danger-btn';
      outBtn.textContent = L('map_ui.btn_unset_room');
      outBtn.onclick = async () => {
        const chk = await _confirmClearManLodgers(mKey, mObj.name || mKey);
        if (!chk.confirmed) return;
        if (typeof moveManRoom === 'function') {
          moveManRoom(mKey, '', { clearLodgeHeroines: chk.hasLodgers });
        } else {
          mObj.own_room = "";
          if (typeof reconcileFullHouseTitle === 'function') reconcileFullHouseTitle(saveData, initialSaveData);
        }
        notifyDataChanged();
      };
      row.appendChild(outBtn);
      curBox.appendChild(row);
    }
  });

  const roomManKeys = getActiveManKeys().filter(mKey => saveData.men[mKey]?.own_room === rm.id);
  if (roomManKeys.length > 0) {
    const roomManSet = new Set(roomManKeys);
    getAllHeroineKeys().forEach(hKey => {
      const hObj = saveData.heroines?.[hKey];
      if (hObj?.lodge_with && roomManSet.has(hObj.lodge_with)) {
        count++;
        const mObj = saveData.men[hObj.lodge_with];
        const row = document.createElement('div');
        row.className = 'item-row';
        row.innerHTML = `<span>${L('map_ui.hero_lodge_lbl', { name: escapeHtml(getHeroineName(hKey)), man: escapeHtml(mObj?.name || hObj.lodge_with) })}</span>`;
        const unlodgeBtn = document.createElement('button');
        unlodgeBtn.type = 'button';
        unlodgeBtn.className = 'danger-btn';
        unlodgeBtn.textContent = L('map_ui.btn_unlodge');
        unlodgeBtn.onclick = () => {
          hObj.lodge_with = "";
          if (!saveData.own_rooms?.[hKey]) {
            hObj.resident_since = -1;
            hObj.resident_reason = "";
          }
          notifyDataChanged();
        };
        row.appendChild(unlodgeBtn);
        curBox.appendChild(row);
      }
    });
  }

  if (count === 0) {
    const emptyEl = document.createElement('div');
    emptyEl.style.cssText = 'color:#7f849c; font-size:0.85em;';
    emptyEl.textContent = L('map_ui.room_empty');
    curBox.appendChild(emptyEl);
  }
  modalWrap.appendChild(curBox);

  const addBar = document.createElement('div');
  addBar.style.cssText = 'display:flex; gap:8px; align-items:center; flex-wrap:wrap;';
  const sel = document.createElement('select');
  sel.classList.add('w-sel-lg');
  const heroOpts = getAllHeroineKeys().filter(hKey => saveData.heroines?.[hKey] && ownRooms[hKey] !== rm.id);
  if (heroOpts.length > 0) {
    const ogH = document.createElement('optgroup');
    ogH.label = L('map_ui.grp_hero');
    heroOpts.forEach(hKey => {
      const o = document.createElement('option');
      o.value = `hero:${hKey}`;
      o.textContent = `🎀 ${getHeroineName(hKey)}`;
      ogH.appendChild(o);
    });
    sel.appendChild(ogH);
  }
  // B2-BUG-04：room_pc 僅限女角與主角同居，禁止指派男房客
  if (rm.id !== 'room_pc') {
    const manOpts = getActiveManKeys().filter(mKey => saveData.men[mKey]?.own_room !== rm.id);
    if (manOpts.length > 0) {
      const ogM = document.createElement('optgroup');
      ogM.label = L('map_ui.grp_man');
      manOpts.forEach(mKey => {
        const mObj = saveData.men[mKey];
        const o = document.createElement('option');
        o.value = `man:${mKey}`;
        o.textContent = `🧑 ${mObj.name || mKey}`;
        ogM.appendChild(o);
      });
      sel.appendChild(ogM);
    }
  }

  const addBtn = document.createElement('button');
  addBtn.type = 'button';
  addBtn.className = 'small-btn green-btn';
  addBtn.textContent = L('map_ui.btn_assign');
  addBtn.onclick = () => {
    const val = sel.value;
    if (!val) return;
    const [type, id] = val.split(':');
    if (type === 'hero') {
      if (typeof assignHeroineRoom === 'function') {
        assignHeroineRoom(id, rm.id, { reason: 'invited' });
      } else {
        if (!saveData.own_rooms || typeof saveData.own_rooms !== 'object') saveData.own_rooms = {};
        saveData.own_rooms[id] = rm.id;
        if (saveData.heroines[id].resident_since === undefined || saveData.heroines[id].resident_since < 0) {
          saveData.heroines[id].resident_since = Number(saveData.day) || 1;
          saveData.heroines[id].resident_reason = "invited";
        }
        if (typeof reconcileFullHouseTitle === 'function') reconcileFullHouseTitle(saveData, initialSaveData);
      }
    } else if (type === 'man') {
      if (typeof moveManRoom === 'function') {
        moveManRoom(id, rm.id, { markLeftManor: null, moveCurrentRoom: 'if_same' });
      } else {
        saveData.men[id].own_room = rm.id;
        if (typeof reconcileFullHouseTitle === 'function') reconcileFullHouseTitle(saveData, initialSaveData);
      }
    }
    notifyDataChanged();
  };

  addBar.appendChild(sel);
  addBar.appendChild(addBtn);
  modalWrap.appendChild(addBar);
  body.appendChild(modalWrap);
}

// 主分頁「🗺️ 地圖與住房」總入口
function renderMapSectionTab(area) {
  if (currentSubTab === 'estate_mgr') {
    if (typeof renderEstateManagerTab === 'function') {
      renderEstateManagerTab(area);
      return;
    }
  }
  if (currentSubTab === 'housing_mgr') {
    if (typeof renderHousingTab === 'function') {
      renderHousingTab(area);
      return;
    }
  }
  renderFullWorldMapPage(area);
}
