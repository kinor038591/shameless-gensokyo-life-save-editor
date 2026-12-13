// === 第四主分頁（子分頁 1）：🗺️ 全地圖位置與住房視覺化調度（v4 多語抽離版） ===
const getZoneTitle = (z) => (typeof getMapZoneLabel === 'function' ? getMapZoneLabel(z.id, true) : `${z.icon ? z.icon + ' ' : ''}${L(`map.zone.${z.id}`)}`);
const getRoomTitle = (rm) => L(`map.room.${rm.id}`);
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
      nChars.innerHTML = `<span class="world-node-empty">${L('tab4.map.no_chars_zone')}</span>`;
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
    toWorldBtn.className = 'small-btn info-btn';
    toWorldBtn.textContent = L('tab4.map.btn_to_world');
    toWorldBtn.onclick = onSwitchToWorld;
    footer.appendChild(toWorldBtn);
    zBox.appendChild(footer);
  }

  return zBox;
}

function renderFullWorldMapPage(area) {
  if (!saveData.own_rooms) saveData.own_rooms = {};
  const allChars = collectAllMapCharacters();

  const topBar = document.createElement('div');
  topBar.className = 'card';
  topBar.style.marginBottom = '12px';

  const h3 = document.createElement('h3');
  h3.innerHTML = `<span>${L('tab4.map.page_title')}</span>`;

  const rightCtrls = document.createElement('div');
  rightCtrls.style.cssText = 'display:flex; gap:6px; align-items:center; flex-wrap:wrap;';

  const colSeg = document.createElement('div');
  colSeg.className = 'ov-seg-group';
  [2, 3, 4].forEach(nCols => {
    const colBtn = document.createElement('button');
    colBtn.className = `ov-seg-btn ${worldZoneColsCount === nCols ? 'active' : ''}`;
    colBtn.textContent = L('tab4.map.cols_btn', { n: nCols });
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
    unlockAllBtn.textContent = L('tab4.map.btn_unlock_all', { n: lockedIds.length });
    unlockAllBtn.title = L('tab4.map.btn_unlock_all_tip');
    unlockAllBtn.onclick = () => {
      saveData.locks = {};
      notifyDataChanged();
    };
    rightCtrls.appendChild(unlockAllBtn);
  }

  const resMgrBtn = document.createElement('button');
  resMgrBtn.className = 'small-btn purple-btn';
  resMgrBtn.textContent = L('tab4.map.btn_residents');
  resMgrBtn.onclick = () => openModal(L('tab4.map.modal_residents_title'), renderResidentsManagerModal);
  rightCtrls.appendChild(resMgrBtn);

  h3.appendChild(rightCtrls);
  topBar.appendChild(h3);

  const legend = document.createElement('div');
  legend.className = 'hint';
  legend.style.marginBottom = '0';
  legend.innerHTML = L('tab4.map.legend_html');
  topBar.appendChild(legend);
  area.appendChild(topBar);

  const canvas = buildWorldOverviewCanvas(allChars, null, (zoneId) => {
    const targetCard = area.querySelector(`[data-zone-box-id="${zoneId}"]`);
    if (targetCard) {
      targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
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

  openModal(L('tab4.map.modal_map_title'), (modalBody) => {
    renderCharacterMapModalContent(modalBody);
  });
}

function renderCharacterMapModalContent(container) {
  if (!saveData.own_rooms) saveData.own_rooms = {};
  const allChars = collectAllMapCharacters();

  const topCtrl = document.createElement('div');
  topCtrl.style.cssText = 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;';
  topCtrl.innerHTML = `<span style="font-size:0.82em; color:#89dceb;">${modalMapMode === 'zone' ? L('tab4.map.modal_hint_zone') : L('tab4.map.modal_hint_world')}</span>`;

  const resMgrBtn = document.createElement('button');
  resMgrBtn.className = 'small-btn purple-btn';
  resMgrBtn.textContent = L('tab4.map.btn_residents');
  resMgrBtn.onclick = () => openModal(L('tab4.map.modal_residents_title'), renderResidentsManagerModal);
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
  if (noteText) tile.title = noteText;

  const orbCount = (saveData.orbs || []).filter(o => o.room === rm.id).length;
  const spyCams = Array.isArray(saveData.pc?.spy_cameras) ? saveData.pc.spy_cameras : [];
  const hasCam = spyCams.some(c => c === rm.id || c.room === rm.id);

  const badges = [];
  if (orbCount > 0) badges.push(`🔮${orbCount}`);
  if (hasCam) badges.push('📷');
  if (noteText) badges.push('⚠️');

  const head = document.createElement('div');
  head.className = 'room-tile-head';
  head.innerHTML = `<strong>${rmTitle} ${badges.join('')}</strong>`;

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
        lockBtn.title = L('tab4.map.lock_btn_locked_tip');
      } else {
        lockBtn.style.cssText = 'opacity:0.45;';
        lockBtn.title = L('tab4.map.lock_btn_unlocked_tip');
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
      sleepBtn.title = L('tab4.map.sleep_btn_tip');
      sleepBtn.onclick = () => openModal(L('tab4.map.modal_room_title', { title: rmTitle }), (b) => renderSingleRoomResidentsModal(b, rm));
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
          resList.push(L('tab4.map.lodge_suffix', { name: getHeroineName(hKey, true) }));
        }
      });
    }
    if (resList.length > 0) {
      const sep = (window.CURRENT_LANG_CODE === 'en') ? ', ' : '、';
      const rBar = document.createElement('div');
      rBar.className = 'room-residents-bar';
      rBar.textContent = L('tab4.map.residents_bar', { names: resList.join(sep) });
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
      rBar.textContent = L('tab4.map.home_owner_moved', { name: getHeroineName(ownerKey, true) });
    } else {
      rBar.style.cssText = 'color:#89dceb;';
      rBar.textContent = L('tab4.map.home_owner_stay', { name: getHeroineName(ownerKey, true) });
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
  defOpt.textContent = L('tab4.map.move_placeholder');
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
  appendMoveGroup(L('tab4.map.grp_pc'), '👤', allChars.filter(c => c.type === 'pc'));
  appendMoveGroup(L('tab4.map.grp_hero'), '🎀', allChars.filter(c => c.type === 'heroine'));
  appendMoveGroup(L('tab4.map.grp_man'), '🧑', allChars.filter(c => c.type === 'man'));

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

function _mapText(key, fallback, vars = null) {
  const txt = L(key, vars || undefined);
  if (txt && txt !== key) return txt;
  let out = fallback;
  if (vars && typeof out === 'string') {
    Object.entries(vars).forEach(([k, v]) => {
      out = out.replaceAll(`{${k}}`, String(v));
    });
  }
  return out;
}

const HOUSE_VACANT_ROOMS = ['room_1', 'room_2', 'room_3', 'room_4', 'room_5'];
const NAGAYA_VACANT_ROOMS = ['nagaya_room_1', 'nagaya_room_2', 'nagaya_room_3', 'nagaya_room_4', 'nagaya_room_5'];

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

function buildHousingRoomSelect({ currentVal, initVal, selfTag, occMap, onChange, onRevert }) {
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
    const baseLbl = labelByVal.get(rId) || rId;
    if (!rId) return baseLbl;
    const others = (occMap.get(rId) || []).filter(o => o.id !== selfTag).map(o => o.name);
    return others.length > 0 ? `${baseLbl} [${others.join(sep)}]` : baseLbl;
  };

  const optEmpty = document.createElement('option');
  optEmpty.value = '';
  optEmpty.textContent = labelByVal.get('') || L('common.none');
  if (normCur === '') optEmpty.selected = true;
  sel.appendChild(optEmpty);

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
    ['room_pc', ...HOUSE_VACANT_ROOMS]
  );
  appendGrp(
    typeof getMapZoneLabel === 'function' ? getMapZoneLabel('nagaya', true) : L('map.zone.nagaya'),
    NAGAYA_VACANT_ROOMS
  );

  if (normCur && !labelByVal.has(normCur)) {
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

function renderSingleRoomResidentsModal(body, rm) {
  if (!saveData.own_rooms) saveData.own_rooms = {};

  const modalWrap = document.createElement('div');
  modalWrap.className = 'room-res-modal-body';

  const hint = document.createElement('div');
  hint.className = 'hint';
  hint.textContent = L('tab4.map.room_modal_hint', { title: getRoomTitle(rm), id: rm.id });
  modalWrap.appendChild(hint);

  const curBox = document.createElement('div');
  curBox.style.cssText = 'display:flex; flex-direction:column; gap:8px; margin-bottom:14px;';

  let count = 0;
  getAllHeroineKeys().forEach(hKey => {
    if (saveData.own_rooms[hKey] === rm.id) {
      count++;
      const row = document.createElement('div');
      row.className = 'item-row';
      row.innerHTML = `<span>${L('tab4.map.hero_res_since', { name: getHeroineName(hKey), day: saveData.heroines[hKey]?.resident_since ?? '?' })}</span>`;
      const outBtn = document.createElement('button');
      outBtn.className = 'danger-btn';
      outBtn.textContent = L('tab4.map.btn_checkout');
      outBtn.onclick = () => {
        delete saveData.own_rooms[hKey];
        if (saveData.heroines[hKey]) {
          saveData.heroines[hKey].resident_since = -1;
          saveData.heroines[hKey].resident_reason = "";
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
      row.innerHTML = `<span>${L('tab4.map.man_res_lbl', { name: mObj.name || mKey })}</span>`;
      const outBtn = document.createElement('button');
      outBtn.className = 'danger-btn';
      outBtn.textContent = L('tab4.map.btn_unset_room');
      outBtn.onclick = () => { mObj.own_room = ""; notifyDataChanged(); };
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
        row.innerHTML = `<span>${L('tab4.map.hero_lodge_lbl', { name: getHeroineName(hKey), man: mObj?.name || hObj.lodge_with })}</span>`;
        const unlodgeBtn = document.createElement('button');
        unlodgeBtn.className = 'danger-btn';
        unlodgeBtn.textContent = L('tab4.map.btn_unlodge');
        unlodgeBtn.onclick = () => { hObj.lodge_with = ""; notifyDataChanged(); };
        row.appendChild(unlodgeBtn);
        curBox.appendChild(row);
      }
    });
  }

  if (count === 0) {
    curBox.innerHTML = `<div style="color:#7f849c; font-size:0.85em;">${L('tab4.map.room_empty')}</div>`;
  }
  modalWrap.appendChild(curBox);

  const addBar = document.createElement('div');
  addBar.style.cssText = 'display:flex; gap:8px; align-items:center; flex-wrap:wrap;';
  const sel = document.createElement('select');
  sel.classList.add('w-sel-lg');
  const heroOpts = getAllHeroineKeys().filter(hKey => saveData.heroines?.[hKey] && saveData.own_rooms[hKey] !== rm.id);
  if (heroOpts.length > 0) {
    const ogH = document.createElement('optgroup');
    ogH.label = L('tab4.map.grp_hero');
    heroOpts.forEach(hKey => {
      const o = document.createElement('option');
      o.value = `hero:${hKey}`;
      o.textContent = `🎀 ${getHeroineName(hKey)}`;
      ogH.appendChild(o);
    });
    sel.appendChild(ogH);
  }
  const manOpts = getActiveManKeys().filter(mKey => saveData.men[mKey]?.own_room !== rm.id);
  if (manOpts.length > 0) {
    const ogM = document.createElement('optgroup');
    ogM.label = L('tab4.map.grp_man');
    manOpts.forEach(mKey => {
      const mObj = saveData.men[mKey];
      const o = document.createElement('option');
      o.value = `man:${mKey}`;
      o.textContent = `🧑 ${mObj.name || mKey}`;
      ogM.appendChild(o);
    });
    sel.appendChild(ogM);
  }

  const addBtn = document.createElement('button');
  addBtn.className = 'small-btn green-btn';
  addBtn.textContent = L('tab4.map.btn_assign');
  addBtn.onclick = () => {
    const val = sel.value;
    if (!val) return;
    const [type, id] = val.split(':');
    if (type === 'hero') {
      saveData.own_rooms[id] = rm.id;
      if (saveData.heroines[id].resident_since === undefined || saveData.heroines[id].resident_since < 0) {
        saveData.heroines[id].resident_since = Number(saveData.day) || 1;
        saveData.heroines[id].resident_reason = "invited";
      }
    } else if (type === 'man') {
      saveData.men[id].own_room = rm.id;
    }
    if (typeof syncFullHouseTitle === 'function') syncFullHouseTitle(saveData);
    notifyDataChanged();
  };

  addBar.appendChild(sel);
  addBar.appendChild(addBtn);
  modalWrap.appendChild(addBar);
  body.appendChild(modalWrap);
}

function renderResidentsManagerModal(body) {
  if (!saveData.own_rooms) saveData.own_rooms = {};
  const hKeys = getAllHeroineKeys().filter(k => Boolean(saveData.heroines?.[k]));
  const manKeys = getActiveManKeys();
  const occMap = buildPermanentRoomOccupantsMap();
  const sep = (window.CURRENT_LANG_CODE === 'en') ? ', ' : '、';

  const houseUsed = HOUSE_VACANT_ROOMS.filter(r => (occMap.get(r)?.length || 0) > 0).length;
  const nagayaUsed = NAGAYA_VACANT_ROOMS.filter(r => (occMap.get(r)?.length || 0) > 0).length;
  const pcCohabCount = hKeys.filter(k => saveData.own_rooms[k] === 'room_pc').length;
  const manLodgeCount = hKeys.filter(k => Boolean(saveData.heroines[k]?.lodge_with)).length;
  const heroRoomCounts = new Map();
  hKeys.forEach(k => {
    const r = saveData.own_rooms[k];
    if (r && r !== 'room_pc') heroRoomCounts.set(r, (heroRoomCounts.get(r) || 0) + 1);
  });
  const heroSharedCount = hKeys.filter(k => {
    const r = saveData.own_rooms[k];
    return r && r !== 'room_pc' && (heroRoomCounts.get(r) || 0) >= 2;
  }).length;
  const totalCohab = pcCohabCount + manLodgeCount + heroSharedCount;

  const wrap = document.createElement('div');
  wrap.className = 'housing-modal-body';

  // 頂部房況與同居統計摘要條
  const summaryBar = document.createElement('div');
  summaryBar.className = 'housing-summary-bar';
  summaryBar.innerHTML = `
    <span class="mini-tag ${houseUsed < HOUSE_VACANT_ROOMS.length ? 'info' : 'warn'}">${_mapText('tab4.map.mgr_stat_house', '🏠 宅邸已用 {used}/{total}（空 {free}）', { used: houseUsed, total: HOUSE_VACANT_ROOMS.length, free: HOUSE_VACANT_ROOMS.length - houseUsed })}</span>
    <span class="mini-tag ${nagayaUsed < NAGAYA_VACANT_ROOMS.length ? 'info' : 'warn'}">${_mapText('tab4.map.mgr_stat_nagaya', '🛖 長屋已用 {used}/{total}（空 {free}）', { used: nagayaUsed, total: NAGAYA_VACANT_ROOMS.length, free: NAGAYA_VACANT_ROOMS.length - nagayaUsed })}</span>
    <span class="mini-tag ${totalCohab > 0 ? 'warn' : ''}">${_mapText('tab4.map.mgr_stat_cohab', '💞 同居中：{n} 人', { n: totalCohab })}</span>
    <span class="housing-summary-tip">${_mapText('tab4.map.mgr_summary_tip', '下拉選單括號內為該房現有住戶；女角互選同房即為女角同居。')}</span>
  `;
  wrap.appendChild(summaryBar);

  // =========================================================
  // 區塊 1：女主角住處與同居管理
  // =========================================================
  const hCard = document.createElement('div');
  hCard.className = 'card housing-section-card';
  hCard.innerHTML = `<h3><span>${_mapText('tab4.map.mgr_sec_hero', '🎀 女主角住處與同居（{n} 人）', { n: hKeys.length })}</span></h3>`;

  const hTblWrap = document.createElement('div');
  hTblWrap.className = 'housing-table-wrap';
  const hTbl = document.createElement('table');
  hTbl.className = 'rel-table housing-table';
  hTbl.innerHTML = `<thead><tr>
    <th>${L('tab4.map.th_char')}</th>
    <th>${_mapText('tab4.map.th_status', '目前狀態')}</th>
    <th title="${L('common.param_prefix', { param: 'own_rooms' })}">${L('tab4.map.th_own_room')}</th>
    <th>${_mapText('tab4.map.th_action', '操作')}</th>
  </tr></thead>`;

  const hTbody = document.createElement('tbody');
  hKeys.forEach(hKey => {
    const h = saveData.heroines[hKey];
    const curRoom = saveData.own_rooms[hKey] || '';
    const initRoom = initialSaveData?.own_rooms?.[hKey] ?? '';
    const colorCls = typeof getHeroColorClass === 'function' ? getHeroColorClass(hKey) : '';

    const tr = document.createElement('tr');

    // 1. 角色名
    const tdName = document.createElement('td');
    tdName.className = 'housing-char-cell';
    const link = document.createElement('span');
    link.className = `char-link ${colorCls}`.trim();
    link.textContent = `🎀 ${getHeroineName(hKey, true)}`;
    link.title = getHeroineName(hKey);
    link.onclick = () => { closeModal(); jumpToCharacter(`hero:${hKey}`); };
    tdName.appendChild(link);
    tr.appendChild(tdName);

    // 2. 目前狀態（清楚辨識三種同居／獨住／自宅）
    const tdStatus = document.createElement('td');
    tdStatus.className = 'housing-status-cell';
    const badges = [];
    if (curRoom === 'room_pc') {
      badges.push(`<span class="mini-tag housing-badge-pc">${_mapText('tab4.map.status_pc_cohab', '💕 與主角同居')}</span>`);
    } else if (curRoom) {
      const roommates = hKeys.filter(ok => ok !== hKey && saveData.own_rooms[ok] === curRoom).map(ok => getHeroineName(ok, true));
      if (roommates.length > 0) {
        badges.push(`<span class="mini-tag housing-badge-hero">${_mapText('tab4.map.status_hero_cohab', '👭 與【{names}】同居', { names: roommates.join(sep) })}</span>`);
      } else {
        const sinceDay = Number(h.resident_since);
        const dayStr = sinceDay > 0 ? ` D${sinceDay}` : '';
        badges.push(`<span class="mini-tag info">${_mapText('tab4.map.status_resident', '🏠 入住中')}${dayStr}</span>`);
      }
    }
    if (h.lodge_with) {
      const mObj = saveData.men?.[h.lodge_with];
      const manName = mObj?.name || h.lodge_with;
      const mRoomId = mObj?.own_room || '';
      const mRoomLbl = mRoomId ? (VERIFIED_OPTIONS.permanent_room.find(o => o.val === mRoomId)?.label || mRoomId) : '';
      const tipAttr = mRoomLbl ? ` title="${mRoomLbl}"` : '';
      badges.push(`<span class="mini-tag warn"${tipAttr}>${_mapText('tab4.map.status_man_lodge', '🧑 與【{man}】同居', { man: manName })}</span>`);
    }
    if (badges.length === 0) {
      const homeId = (typeof HERO_DEFAULT_HOME_ROOMS !== 'undefined') ? HERO_DEFAULT_HOME_ROOMS[hKey] : '';
      if (homeId) {
        const homeRoomName = L(`map.room.${homeId}`);
        const homeMeta = typeof getRoomMetaById === 'function' ? getRoomMetaById(homeId) : null;
        const zoneLbl = homeMeta ? L(`map.zone.${homeMeta.zoneId}`) : '';
        const tipTxt = zoneLbl ? `${homeMeta.zoneIcon || ''} ${zoneLbl} · ${homeRoomName}`.trim().replace(/"/g, '&quot;') : '';
        const tipAttr = tipTxt ? ` title="${tipTxt}"` : '';
        tdStatus.innerHTML = `<span class="ov-val-muted"${tipAttr}>${_mapText('tab4.map.status_home_room', '自宅（{room}）', { room: homeRoomName })}</span>`;
      } else {
        tdStatus.innerHTML = `<span class="ov-val-muted">${_mapText('tab4.map.status_outside', '— 住自宅')}</span>`;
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
      onChange: (val) => {
        if (val) {
          saveData.own_rooms[hKey] = val;
          if (h.resident_since === undefined || h.resident_since < 0) {
            h.resident_since = Number(saveData.day) || 1;
            h.resident_reason = "invited";
          }
          if (typeof syncFullHouseTitle === 'function') syncFullHouseTitle(saveData);
        } else {
          delete saveData.own_rooms[hKey];
          h.resident_since = -1;
          h.resident_reason = "";
        }
        notifyDataChanged();
      },
      onRevert: () => {
        if (initRoom) {
          saveData.own_rooms[hKey] = initRoom;
        } else {
          delete saveData.own_rooms[hKey];
        }
        if (initialSaveData?.heroines?.[hKey]) {
          h.resident_since = initialSaveData.heroines[hKey].resident_since ?? -1;
          h.resident_reason = initialSaveData.heroines[hKey].resident_reason ?? "";
        }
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
      unlodgeBtn.textContent = L('tab4.map.btn_unlodge');
      unlodgeBtn.onclick = () => { h.lodge_with = ""; notifyDataChanged(); };
      actWrap.appendChild(unlodgeBtn);
    }
    if (curRoom) {
      const outBtn = document.createElement('button');
      outBtn.type = 'button';
      outBtn.className = 'danger-btn';
      outBtn.textContent = L('tab4.map.btn_checkout');
      outBtn.onclick = () => {
        delete saveData.own_rooms[hKey];
        h.resident_since = -1;
        h.resident_reason = "";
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
  wrap.appendChild(hCard);

  // =========================================================
  // 區塊 2：現存房客睡房管理
  // =========================================================
  const mCard = document.createElement('div');
  mCard.className = 'card housing-section-card';
  mCard.innerHTML = `<h3><span>${_mapText('tab4.map.mgr_sec_man', '🧑 現存房客睡房（{n} 人）', { n: manKeys.length })}</span></h3>`;

  if (manKeys.length === 0) {
    mCard.innerHTML += `<div style="color:#7f849c; font-size:0.86em;">${L('tab2.men_matrix.empty')}</div>`;
  } else {
    const mTblWrap = document.createElement('div');
    mTblWrap.className = 'housing-table-wrap';
    const mTbl = document.createElement('table');
    mTbl.className = 'rel-table housing-table';
    mTbl.innerHTML = `<thead><tr>
      <th>${L('tab4.map.th_char')}</th>
      <th>${_mapText('tab4.map.th_lodgers', '同居女角')}</th>
      <th title="${L('common.param_prefix', { param: 'men.*.own_room' })}">${L('tab4.map.th_own_room')}</th>
      <th>${_mapText('tab4.map.th_action', '操作')}</th>
    </tr></thead>`;

    const mTbody = document.createElement('tbody');
    manKeys.forEach(mKey => {
      const mObj = saveData.men[mKey];
      const curRoom = mObj.own_room || '';
      const initRoom = initialSaveData?.men?.[mKey]?.own_room ?? '';
      const lodgers = hKeys.filter(hk => saveData.heroines[hk]?.lodge_with === mKey);

      const tr = document.createElement('tr');

      const tdName = document.createElement('td');
      tdName.className = 'housing-char-cell';
      const link = document.createElement('span');
      link.className = 'char-link';
      link.textContent = `🧑 ${mObj.name || mKey}`;
      link.onclick = () => { closeModal(); jumpToCharacter(`man:${mKey}`); };
      tdName.appendChild(link);
      tr.appendChild(tdName);

      const tdLodgers = document.createElement('td');
      tdLodgers.className = 'housing-status-cell';
      if (lodgers.length > 0) {
        tdLodgers.innerHTML = `<div class="mini-tag-list" style="margin-top:0;">${lodgers.map(hk => `<span class="mini-tag warn">💕 ${getHeroineName(hk, true)}</span>`).join('')}</div>`;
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
        onChange: (val) => {
          mObj.own_room = val;
          if (val && typeof syncFullHouseTitle === 'function') syncFullHouseTitle(saveData);
          notifyDataChanged();
        },
        onRevert: () => {
          mObj.own_room = initRoom;
          notifyDataChanged();
        }
      }));
      tr.appendChild(tdSel);

      const tdAct = document.createElement('td');
      if (curRoom) {
        const outBtn = document.createElement('button');
        outBtn.type = 'button';
        outBtn.className = 'danger-btn';
        outBtn.textContent = L('tab4.map.btn_unset_room');
        outBtn.onclick = () => { mObj.own_room = ""; notifyDataChanged(); };
        tdAct.appendChild(outBtn);
      } else {
        tdAct.innerHTML = '<span class="ov-val-muted">—</span>';
      }
      tr.appendChild(tdAct);

      mTbody.appendChild(tr);
    });

    mTbl.appendChild(mTbody);
    mTblWrap.appendChild(mTbl);
    mCard.appendChild(mTblWrap);
  }
  wrap.appendChild(mCard);

  body.appendChild(wrap);
}
