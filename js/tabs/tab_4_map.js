// === 第四主分頁（子分頁 1）：🗺️ 全地圖位置與住房視覺化調度（v4 多語抽離版） ===
const getZoneTitle = (z) => L(`map.zone.${z.id}`);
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
  const curDay = Number(saveData?.day) || 1;
  const curSlot = String(saveData?.slot || "");

  const sexIds = new Set();
  Object.values(saveData?.ongoing_sex || {}).forEach(entry => {
    if (entry.actor) sexIds.add(entry.actor);
    if (entry.id) sexIds.add(entry.id);
  });

  const datingIds = new Set();
  Object.entries(saveData?.men || {}).forEach(([mId, mObj]) => {
    if (mObj.date_now?.with) { datingIds.add(mId); datingIds.add(mObj.date_now.with); }
    (mObj.date_plans || []).forEach(dp => {
      if (dp.day === curDay && dp.slot === curSlot && dp.with) { datingIds.add(mId); datingIds.add(dp.with); }
    });
  });
  (saveData?.pc?.date_plans || []).forEach(dp => {
    if (dp.day === curDay && dp.slot === curSlot && dp.with) { datingIds.add('pc'); datingIds.add(dp.with); }
  });

  const buildIcons = (id, type, obj) => {
    const icons = [];
    if (sexIds.has(id)) icons.push('💕');
    if (datingIds.has(id)) icons.push('❤️');
    if (type === 'heroine') {
      if (obj.self?.asleep) icons.push('💤');
      if (obj.self?.bathing_home) icons.push('🛁');
      if (obj.self?.solo) icons.push('💓');
      if (obj.self?.clothing === 'nude') icons.push('👙');
      const dLv = Number(obj.self?.drunk) || 0;
      if (dLv >= 1) icons.push(`🍺${dLv}`);
    } else if (type === 'man') {
      if (obj.sedated) icons.push('💤');
      const dLv = Number(obj.drunk) || 0;
      if (dLv >= 1) icons.push(`🍺${dLv}`);
    }
    return icons.join('');
  };

  const list = [];
  if (saveData.pc) {
    list.push({ id: 'pc', type: 'pc', name: saveData.pc.name || L('common.pc_default'), obj: saveData.pc, icons: buildIcons('pc', 'pc', saveData.pc) });
  }
  getAllHeroineKeys().forEach(hKey => {
    const h = saveData.heroines?.[hKey];
    if (h) list.push({ id: hKey, type: 'heroine', name: getHeroineName(hKey, true), obj: h, icons: buildIcons(hKey, 'heroine', h) });
  });
  getActiveManKeys().forEach(mKey => {
    const m = saveData.men[mKey];
    if (m) list.push({ id: mKey, type: 'man', name: m.name || mKey, obj: m, icons: buildIcons(mKey, 'man', m) });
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
    const zoneCams = (saveData.pc?.spy_cameras || []).filter(c => validRoomIds.has(c) || validRoomIds.has(c.room)).length;

    const node = document.createElement('div');
    node.className = `world-node ${activeZoneId === z.id ? 'active-zone' : ''}`;
    node.style.left = z.pos.left;
    node.style.top = z.pos.top;
    node.onclick = (ev) => {
      ev.stopPropagation();
      onZoneClick(z.id);
    };

    const extraBadges = [];
    if (zoneOrbs > 0) extraBadges.push(`🔮${zoneOrbs}`);
    if (zoneCams > 0) extraBadges.push(`📷${zoneCams}`);

    const nHead = document.createElement('div');
    nHead.className = 'world-node-head';
    nHead.innerHTML = `<span>${getZoneTitle(z)}</span><span>${extraBadges.join(' ')}</span>`;
    node.appendChild(nHead);

    const nChars = document.createElement('div');
    nChars.className = 'world-node-chars';
    if (zoneChars.length === 0) {
      nChars.innerHTML = `<span style="font-size:0.73em; color:#6c7086;">${L('tab4.map.no_chars_zone')}</span>`;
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
  zBox.className = 'map-zone-box focused';

  const zTitle = document.createElement('div');
  zTitle.className = 'map-zone-title';
  zTitle.innerHTML = `<span>${getZoneTitle(z)}</span>`;
  zBox.appendChild(zTitle);

  const gridCols = Math.max(...z.rooms.map(r => (r.x - 1) + r.w));
  const gridRows = Math.max(...z.rooms.map(r => (r.y - 1) + r.h));

  const grid = document.createElement('div');
  grid.style.cssText = `display:grid; grid-template-columns:repeat(${gridCols}, minmax(0, 1fr)); grid-template-rows:repeat(${gridRows}, minmax(44px, auto)); gap:4px; width:100%; min-width:0;`;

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

  tile.className = `room-tile ${hereChars.length > 0 ? 'has-chars' : ''}`;
  if (noteText) tile.title = noteText;

  const orbCount = (saveData.orbs || []).filter(o => o.room === rm.id).length;
  const hasCam = (saveData.pc?.spy_cameras || []).some(c => c === rm.id || c.room === rm.id);

  const badges = [];
  if (orbCount > 0) badges.push(`🔮${orbCount}`);
  if (hasCam) badges.push('📷');
  if (noteText) badges.push('⚠️');

  const head = document.createElement('div');
  head.className = 'room-tile-head';
  head.innerHTML = `<strong>${rmTitle} ${badges.join('')}</strong>`;

  if (rm.isSleepRoom) {
    const sleepBtn = document.createElement('button');
    sleepBtn.className = 'small-btn secondary';
    sleepBtn.style.cssText = 'padding:1px 5px; font-size:0.72em;';
    sleepBtn.textContent = '🏠';
    sleepBtn.title = L('tab4.map.sleep_btn_tip');
    sleepBtn.onclick = () => openModal(L('tab4.map.modal_room_title', { title: rmTitle }), (b) => renderSingleRoomResidentsModal(b, rm));
    head.appendChild(sleepBtn);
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

function renderSingleRoomResidentsModal(body, rm) {
  if (!saveData.own_rooms) saveData.own_rooms = {};

  const hint = document.createElement('div');
  hint.className = 'hint';
  hint.textContent = L('tab4.map.room_modal_hint', { title: getRoomTitle(rm), id: rm.id });
  body.appendChild(hint);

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
  body.appendChild(curBox);

  const addBar = document.createElement('div');
  addBar.style.cssText = 'display:flex; gap:8px; align-items:center;';
  const sel = document.createElement('select');
  sel.style.width = '200px';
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
      if (saveData.heroines[id].resident_since === -1) {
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
  body.appendChild(addBar);
}

function renderResidentsManagerModal(body) {
  if (!saveData.own_rooms) saveData.own_rooms = {};
  const tbl = document.createElement('table');
  tbl.className = 'rel-table';
  tbl.innerHTML = `<thead><tr>
    <th>${L('tab4.map.th_char')}</th>
    <th title="${L('common.param_prefix', { param: 'own_rooms / own_room' })}">${L('tab4.map.th_own_room')}</th>
    <th>${L('tab4.map.th_checkout')}</th>
  </tr></thead>`;
  const tbody = document.createElement('tbody');

  getAllHeroineKeys().forEach(hKey => {
    const h = saveData.heroines?.[hKey];
    if (!h) return;
    const tr = document.createElement('tr');
    tr.innerHTML = `<td><strong>${getHeroineName(hKey)}</strong></td>`;

    const tdSel = document.createElement('td');
    tdSel.appendChild(createInput(saveData.own_rooms, hKey, "text", "permanent_room", (val) => {
      if (val) {
        if (h.resident_since === -1) { h.resident_since = Number(saveData.day) || 1; h.resident_reason = "invited"; }
        if (typeof syncFullHouseTitle === 'function') syncFullHouseTitle(saveData);
      } else {
        delete saveData.own_rooms[hKey];
        h.resident_since = -1;
        h.resident_reason = "";
      }
    }, false, ["own_rooms", hKey]));

    if (h.lodge_with) {
      const mObj = saveData.men?.[h.lodge_with];
      const manName = mObj?.name || h.lodge_with;
      const manRoomId = mObj?.own_room || '';
      const roomLabel = manRoomId
        ? (VERIFIED_OPTIONS.permanent_room.find(o => o.val === manRoomId)?.label || manRoomId)
        : '';
      const lodgeNote = document.createElement('div');
      lodgeNote.style.cssText = 'margin-top:5px; font-size:0.78em; color:#f5c2e7; display:flex; justify-content:center; align-items:center; gap:6px; flex-wrap:wrap;';
      const noteSpan = document.createElement('span');
      noteSpan.textContent = roomLabel
        ? L('tab4.map.mgr_lodge_room', { man: manName, room: roomLabel })
        : L('tab4.map.mgr_lodge_noroom', { man: manName });
      const unlodgeBtn = document.createElement('button');
      unlodgeBtn.className = 'danger-btn';
      unlodgeBtn.textContent = L('tab4.map.btn_unlodge');
      unlodgeBtn.onclick = () => { h.lodge_with = ""; notifyDataChanged(); };
      lodgeNote.appendChild(noteSpan);
      lodgeNote.appendChild(unlodgeBtn);
      tdSel.appendChild(lodgeNote);
    }

    tr.appendChild(tdSel);

    const tdOut = document.createElement('td');
    const outBtn = document.createElement('button');
    outBtn.className = 'danger-btn';
    outBtn.textContent = L('tab4.map.btn_checkout');
    outBtn.disabled = !saveData.own_rooms[hKey];
    outBtn.onclick = () => {
      delete saveData.own_rooms[hKey];
      h.resident_since = -1;
      h.resident_reason = "";
      notifyDataChanged();
    };
    tdOut.appendChild(outBtn);
    tr.appendChild(tdOut);
    tbody.appendChild(tr);
  });

  getActiveManKeys().forEach(mKey => {
    const mObj = saveData.men[mKey];
    const tr = document.createElement('tr');
    tr.innerHTML = `<td><strong>${mObj.name || mKey}</strong></td>`;

    const tdSel = document.createElement('td');
    tdSel.appendChild(createInput(mObj, "own_room", "text", "permanent_room", (val) => {
      if (val && typeof syncFullHouseTitle === 'function') syncFullHouseTitle(saveData);
    }, false, ["men", mKey, "own_room"]));
    tr.appendChild(tdSel);

    const tdOut = document.createElement('td');
    const outBtn = document.createElement('button');
    outBtn.className = 'danger-btn';
    outBtn.textContent = L('tab4.map.btn_unset_room');
    outBtn.disabled = !mObj.own_room;
    outBtn.onclick = () => { mObj.own_room = ""; notifyDataChanged(); };
    tdOut.appendChild(outBtn);
    tr.appendChild(tdOut);
    tbody.appendChild(tr);
  });

  tbl.appendChild(tbody);
  body.appendChild(tbl);
}