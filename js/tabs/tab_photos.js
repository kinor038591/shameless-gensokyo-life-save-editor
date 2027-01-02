// === 主分頁「🎭 關係手段」（tab_photos.js）：📷 偷拍相機管理與整合照片相簿 (pc.photos / pc.spy_cameras / pc.spy_shots) ===

let photoSourceFilter = 'all'; // 'all' | 'manual' | 'camera' | 'spy_shots'
let photoHeroFilter = 'ALL';
let photoKindFilter = 'ALL';
let photoSpentFilter = 'ALL'; // 'ALL' | 'unspent' | 'spent'
let spyCamPanelExpanded = false; // 預設摺疊已架設偷拍相機面板
const photoSelectedUids = new Set();

// 換檔與全部復原時自動重置相簿篩選、勾選與相機摺疊狀態
if (typeof registerSessionResetHook === 'function') {
  registerSessionResetHook(() => {
    photoSourceFilter = 'all';
    photoHeroFilter = 'ALL';
    photoKindFilter = 'ALL';
    photoSpentFilter = 'ALL';
    spyCamPanelExpanded = false;
    photoSelectedUids.clear();
  });
}

// ==========================================
// 子分頁 2：📷 照片與偷拍相簿 (pc.photos / pc.spy_cameras / pc.spy_shots)
// ==========================================
const PHOTO_SLOT_KEYS = ['early', 'morning', 'noon', 'evening', 'night', 'late'];
const PHOTO_KNOWN_KINDS = ['hame', 'bath', 'solo', 'sleep_sex', 'drunk_sex', 'sex'];

function formatPhotoSlot(slot) {
  const idx = Number(slot);
  if (Number.isInteger(idx) && idx >= 0 && idx < PHOTO_SLOT_KEYS.length) {
    return L(`slot.${PHOTO_SLOT_KEYS[idx]}`);
  }
  return slot ?? '?';
}

function formatPhotoRoom(roomId) {
  if (!roomId) return '-';
  if (typeof formatDynamicRoomLabel === 'function') {
    return formatDynamicRoomLabel(roomId, { withBuildingPrefix: true });
  }
  const txt = L(`map.room.${roomId}`);
  return (txt && txt !== `map.room.${roomId}`) ? txt : roomId;
}

function formatPhotoRoomFull(roomId) {
  if (!roomId) return '-';
  const opt = VERIFIED_OPTIONS.map_location.find(o => o.val === roomId);
  return opt ? opt.label : formatPhotoRoom(roomId);
}

function formatPhotoKind(kind) {
  if (!kind) return '-';
  const txt = L(`photos.item.kind.${kind}`);
  return (txt && txt !== `photos.item.kind.${kind}`) ? txt : kind;
}

function getCamRoomId(entry) {
  return typeof entry === 'string' ? entry : (entry?.room || '');
}

function renderPhotosManager(area) {
  if (!saveData?.pc) {
    area.innerHTML = `<div class="card">${L('common.need_save')}</div>`;
    return;
  }
  // B7B-BUG-08：純瀏覽唯讀回退空陣列，僅在實際新增／架設時才建立鍵
  const photos = Array.isArray(saveData.pc.photos) ? saveData.pc.photos : [];
  const spyCams = Array.isArray(saveData.pc.spy_cameras) ? saveData.pc.spy_cameras : [];
  const spyShots = Array.isArray(saveData.pc.spy_shots) ? saveData.pc.spy_shots : [];

  // ------------------------------------------
  // 1) 已架設偷拍相機管理（預設摺疊，鍵名改由懸停提示）
  // ------------------------------------------
  const camCard = document.createElement('div');
  camCard.className = 'card';
  camCard.style.marginBottom = '14px';

  const bagCount = Number(saveData.pc.items?.spy_camera) || 0;
  const camHead = document.createElement('h3');
  camHead.style.cursor = 'pointer';
  if (!spyCamPanelExpanded) {
    camHead.style.marginBottom = '0';
    camHead.style.borderBottom = 'none';
    camHead.style.paddingBottom = '0';
  }
  const camTitleSpan = document.createElement('span');
  camTitleSpan.textContent = `${spyCamPanelExpanded ? '▾' : '▸'} ${L('photos.cam.title', { n: spyCams.length })}`;
  camTitleSpan.title = L('common.param_prefix', { param: 'pc.spy_cameras' });
  camHead.appendChild(camTitleSpan);

  const camHeadRight = document.createElement('div');
  camHeadRight.style.cssText = 'display:flex; align-items:center; gap:8px; flex-wrap:wrap;';
  const bagTag = document.createElement('span');
  bagTag.className = 'mini-tag info';
  bagTag.style.padding = '3px 8px';
  bagTag.textContent = L('photos.cam.bag_count', { n: bagCount });
  camHeadRight.appendChild(bagTag);

  if (spyCamPanelExpanded && spyCams.length > 0) {
    const pickAllBtn = document.createElement('button');
    pickAllBtn.type = 'button';
    pickAllBtn.className = 'small-btn green-btn';
    pickAllBtn.textContent = L('photos.cam.btn_clear_pickup');
    pickAllBtn.onclick = async (e) => {
      e.stopPropagation();
      if (await showConfirmDialog(L('photos.cam.confirm_clear_pickup', { n: spyCams.length }))) {
        if (!saveData.pc.items) saveData.pc.items = {};
        saveData.pc.items.spy_camera = (Number(saveData.pc.items.spy_camera) || 0) + spyCams.length;
        saveData.pc.spy_cameras = [];
        notifyDataChanged();
      }
    };
    camHeadRight.appendChild(pickAllBtn);
  }

  const camToggleBtn = document.createElement('button');
  camToggleBtn.type = 'button';
  camToggleBtn.className = 'small-btn secondary';
  camToggleBtn.textContent = spyCamPanelExpanded ? L('common.btn_collapse') : L('common.btn_expand');
  camToggleBtn.onclick = (e) => {
    e.stopPropagation();
    spyCamPanelExpanded = !spyCamPanelExpanded;
    renderEditor();
  };
  camHeadRight.appendChild(camToggleBtn);

  camHead.onclick = () => {
    spyCamPanelExpanded = !spyCamPanelExpanded;
    renderEditor();
  };

  camHead.appendChild(camHeadRight);
  camCard.appendChild(camHead);

  if (spyCamPanelExpanded) {
  const camHint = document.createElement('div');
  camHint.className = 'hint';
  camHint.innerHTML = L('photos.cam.hint');
  camCard.appendChild(camHint);

  if (spyCams.length === 0) {
    const emptyCam = document.createElement('div');
    emptyCam.style.cssText = 'color:#7f849c; font-size:0.86em; margin-bottom:10px;';
    emptyCam.textContent = L('photos.cam.empty');
    camCard.appendChild(emptyCam);
  } else {
    const camList = document.createElement('div');
    camList.style.cssText = 'display:flex; flex-direction:column; gap:6px; margin-bottom:12px;';
    spyCams.forEach((entry, idx) => {
      const rId = getCamRoomId(entry);
      const row = document.createElement('div');
      row.className = 'item-row';

      const left = document.createElement('div');
      left.style.cssText = 'display:flex; align-items:center; gap:8px; flex-wrap:wrap;';
      const roomLink = document.createElement('span');
      roomLink.className = 'char-link';
      roomLink.textContent = `📹 ${formatPhotoRoomFull(rId)}`;
      roomLink.title = `${L('ov.status.open_map_tip')} (${rId})`;
      roomLink.onclick = () => {
        if (typeof openCharacterMapModal === 'function') openCharacterMapModal(rId);
      };
      const rawCode = document.createElement('code');
      rawCode.style.cssText = 'font-size:0.8em; color:#7f849c;';
      rawCode.textContent = rId;
      left.appendChild(roomLink);
      left.appendChild(rawCode);

      const actWrap = document.createElement('div');
      actWrap.style.cssText = 'display:flex; gap:6px;';

      const pickupBtn = document.createElement('button');
      pickupBtn.type = 'button';
      pickupBtn.className = 'small-btn green-btn';
      pickupBtn.textContent = L('photos.cam.btn_pickup');
      pickupBtn.onclick = () => {
        if (!saveData.pc.items) saveData.pc.items = {};
        saveData.pc.items.spy_camera = (Number(saveData.pc.items.spy_camera) || 0) + 1;
        spyCams.splice(idx, 1);
        notifyDataChanged();
      };

      const rmBtn = document.createElement('button');
      rmBtn.type = 'button';
      rmBtn.className = 'danger-btn';
      rmBtn.textContent = L('photos.cam.btn_remove');
      rmBtn.onclick = () => {
        spyCams.splice(idx, 1);
        notifyDataChanged();
      };

      actWrap.appendChild(pickupBtn);
      actWrap.appendChild(rmBtn);
      row.appendChild(left);
      row.appendChild(actWrap);
      camList.appendChild(row);
    });
    camCard.appendChild(camList);
  }

  // 直接架設相機選單列
  const installedSet = new Set(spyCams.map(getCamRoomId));
  const availRooms = VERIFIED_OPTIONS.map_location.filter(o => !installedSet.has(o.val));
  const addBar = document.createElement('div');
  addBar.style.cssText = 'display:flex; gap:8px; align-items:center; flex-wrap:wrap;';

  const roomSel = document.createElement('select');
  roomSel.style.minWidth = '240px';
  const defOpt = document.createElement('option');
  defOpt.value = '';
  defOpt.textContent = availRooms.length > 0 ? L('photos.cam.add_ph') : L('photos.cam.all_installed');
  roomSel.appendChild(defOpt);
  availRooms.forEach(o => {
    const opt = document.createElement('option');
    opt.value = o.val;
    opt.textContent = o.label;
    roomSel.appendChild(opt);
  });

  const addCamBtn = document.createElement('button');
  addCamBtn.type = 'button';
  addCamBtn.className = 'small-btn';
  addCamBtn.textContent = L('photos.cam.btn_install');
  // B7B-BUG-12：明確提示直接架設不消耗主角背包庫存
  const installTipLoc = L('photos.cam.install_tip');
  addCamBtn.title = (installTipLoc && installTipLoc !== 'photos.cam.install_tip')
    ? installTipLoc
    : '直接於選定房間架設偷拍相機，不會消耗主角背包內的相機庫存';
  addCamBtn.disabled = availRooms.length === 0;
  addCamBtn.onclick = () => {
    const rId = roomSel.value;
    if (!rId || installedSet.has(rId)) return;
    if (!Array.isArray(saveData.pc.spy_cameras)) saveData.pc.spy_cameras = [];
    saveData.pc.spy_cameras.push(rId);
    notifyDataChanged();
  };

  addBar.appendChild(roomSel);
  addBar.appendChild(addCamBtn);
  camCard.appendChild(addBar);
  }
  area.appendChild(camCard);

  // ------------------------------------------
  // 2) 照片與偷拍整合相簿 (pc.photos ＋ pc.spy_shots)
  // ------------------------------------------
  const cleanupEmptyPhotoStoreIfUninit = (storeKey) => {
    if (!saveData?.pc) return;
    const arr = saveData.pc[storeKey];
    if (Array.isArray(arr) && arr.length === 0) {
      const hadInit = Boolean(
        typeof initialSaveData !== 'undefined' &&
        initialSaveData?.pc &&
        Object.prototype.hasOwnProperty.call(initialSaveData.pc, storeKey)
      );
      if (!hadInit) delete saveData.pc[storeKey];
    }
  };

  const allEntries = [];
  photos.forEach((ph, origIdx) => {
    if (ph && typeof ph === 'object') {
      allEntries.push({ uid: `photos:${origIdx}`, store: 'photos', origIdx, ph });
    }
  });
  spyShots.forEach((ph, origIdx) => {
    if (ph && typeof ph === 'object') {
      allEntries.push({ uid: `spy_shots:${origIdx}`, store: 'spy_shots', origIdx, ph });
    }
  });

  // 剔除已失效之勾選 uid，避免換檔／刪改後殘留幽靈勾選
  const validUidSet = new Set(allEntries.map(e => e.uid));
  Array.from(photoSelectedUids).forEach(uid => {
    if (!validUidSet.has(uid)) photoSelectedUids.delete(uid);
  });

  const camPhotoCount = photos.filter(ph => ph?.via === 'camera').length;
  const manualPhotoCount = photos.length - camPhotoCount;

  // 建立動態條件選項（女角與種類），若舊篩選已不存在則自動回退 ALL
  const heroOptMap = new Map();
  const orderedHeroKeys = getAllHeroineKeys();
  const seenAboutSet = new Set(allEntries.map(e => String(e.ph?.about || '')).filter(Boolean));
  orderedHeroKeys.forEach(hk => {
    if (seenAboutSet.has(hk)) heroOptMap.set(hk, getHeroineName(hk, true));
  });
  seenAboutSet.forEach(ak => {
    if (!heroOptMap.has(ak)) heroOptMap.set(ak, getShortActorLabel(ak));
  });

  const kindOptMap = new Map();
  const seenKinds = new Set(allEntries.map(e => String(e.ph?.kind || '')).filter(Boolean));
  PHOTO_KNOWN_KINDS.forEach(k => {
    if (seenKinds.has(k)) kindOptMap.set(k, formatPhotoKind(k));
  });
  seenKinds.forEach(k => {
    if (!kindOptMap.has(k)) kindOptMap.set(k, formatPhotoKind(k));
  });

  if (photoHeroFilter !== 'ALL' && !heroOptMap.has(photoHeroFilter)) photoHeroFilter = 'ALL';
  if (photoKindFilter !== 'ALL' && !kindOptMap.has(photoKindFilter)) photoKindFilter = 'ALL';
  if (photoSpentFilter !== 'ALL' && photoSpentFilter !== 'unspent' && photoSpentFilter !== 'spent') {
    photoSpentFilter = 'ALL';
  }

  const filteredEntries = allEntries.filter(entry => {
    const ph = entry.ph;
    if (photoSourceFilter === 'spy_shots') {
      if (entry.store !== 'spy_shots') return false;
    } else if (photoSourceFilter === 'camera') {
      if (entry.store !== 'photos' || ph?.via !== 'camera') return false;
    } else if (photoSourceFilter === 'manual') {
      if (entry.store !== 'photos' || ph?.via === 'camera') return false;
    }
    if (photoHeroFilter !== 'ALL' && String(ph?.about || '') !== photoHeroFilter) return false;
    if (photoKindFilter !== 'ALL' && String(ph?.kind || '') !== photoKindFilter) return false;
    if (photoSpentFilter === 'unspent' && Boolean(ph?.spent)) return false;
    if (photoSpentFilter === 'spent' && !Boolean(ph?.spent)) return false;
    return true;
  });

  const pCard = document.createElement('div');
  pCard.className = 'card compare-wrap';
  pCard.style.marginBottom = '16px';

  const pHead = document.createElement('h3');
  const pTitleSpan = document.createElement('span');
  const titleUnifiedLoc = L('photos.item.title_unified', { p: photos.length, s: spyShots.length });
  pTitleSpan.textContent = (titleUnifiedLoc && titleUnifiedLoc !== 'photos.item.title_unified')
    ? titleUnifiedLoc
    : `📷 照片與偷拍整合相簿（相簿 ${photos.length} ＋ 偷拍暫存 ${spyShots.length}）`;
  pHead.appendChild(pTitleSpan);

  const pHeadRight = document.createElement('div');
  pHeadRight.style.cssText = 'display:flex; align-items:center; gap:8px; flex-wrap:wrap;';

  // 4 段來源膠囊
  const seg = document.createElement('div');
  seg.className = 'ov-seg-group';
  const spyFilterLoc = L('photos.item.filter_spy_shots', { n: spyShots.length });
  [
    { id: 'all',       label: L('photos.item.filter_all', { n: allEntries.length }) },
    { id: 'manual',    label: L('photos.item.filter_manual', { n: manualPhotoCount }) },
    { id: 'camera',    label: L('photos.item.filter_cam', { n: camPhotoCount }) },
    { id: 'spy_shots', label: (spyFilterLoc && spyFilterLoc !== 'photos.item.filter_spy_shots') ? spyFilterLoc : `🕵️ 偷拍暫存 (${spyShots.length})` }
  ].forEach(f => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `ov-seg-btn ${photoSourceFilter === f.id ? 'active' : ''}`;
    b.textContent = f.label;
    b.onclick = () => { photoSourceFilter = f.id; renderEditor(); };
    seg.appendChild(b);
  });
  pHeadRight.appendChild(seg);

  const addPhotoBtn = document.createElement('button');
  addPhotoBtn.type = 'button';
  addPhotoBtn.className = 'small-btn green-btn';
  const btnAddLoc = L('photos.item.btn_add');
  addPhotoBtn.textContent = (btnAddLoc && btnAddLoc !== 'photos.item.btn_add') ? btnAddLoc : '➕ 新增照片';
  addPhotoBtn.onclick = () => openPhotoEditorModal(null);
  pHeadRight.appendChild(addPhotoBtn);

  pHead.appendChild(pHeadRight);
  pCard.appendChild(pHead);

  const pHint = document.createElement('div');
  pHint.className = 'hint';
  pHint.innerHTML = L('photos.item.hint');
  pCard.appendChild(pHint);

  // 多維條件篩選 ＋ 批次勾選操作列
  const ctrlBar = document.createElement('div');
  ctrlBar.style.cssText = 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; background:#11111b; border:1px solid #313244; border-radius:6px; padding:8px 10px; margin-bottom:10px;';

  const filterWrap = document.createElement('div');
  filterWrap.style.cssText = 'display:flex; align-items:center; flex-wrap:wrap; gap:8px;';

  const optAllLoc = L('photos.item.opt_all');
  const optAllTxt = (optAllLoc && optAllLoc !== 'photos.item.opt_all') ? optAllLoc : '全部';

  const makeFilterSel = (lblKey, lblFb, curVal, optionsMap, onPick) => {
    const box = document.createElement('div');
    box.style.cssText = 'display:inline-flex; align-items:center; gap:5px; font-size:0.8em; color:#a6adc8;';
    const sp = document.createElement('span');
    sp.textContent = `${lblFb}：`;
    const sel = document.createElement('select');
    sel.style.cssText = 'width:auto; min-width:86px; padding:3px 6px;';
    const allO = document.createElement('option');
    allO.value = 'ALL';
    allO.textContent = optAllTxt;
    if (curVal === 'ALL') allO.selected = true;
    sel.appendChild(allO);
    optionsMap.forEach((txt, val) => {
      const o = document.createElement('option');
      o.value = val;
      o.textContent = txt;
      if (curVal === val) o.selected = true;
      sel.appendChild(o);
    });
    sel.onchange = (e) => { onPick(e.target.value); renderEditor(); };
    box.append(sp, sel);
    return box;
  };

  const lblHeroLoc = L('photos.item.lbl_hero');
  const lblKindLoc = L('photos.item.lbl_kind');
  const lblSpentLoc = L('photos.item.lbl_spent');
  const spentUnLoc = L('photos.item.spent_unspent');
  const spentDoneLoc = L('photos.item.spent_done');

  filterWrap.appendChild(makeFilterSel(
    'photos.item.lbl_hero',
    (lblHeroLoc && lblHeroLoc !== 'photos.item.lbl_hero') ? lblHeroLoc : '女角',
    photoHeroFilter,
    heroOptMap,
    (v) => { photoHeroFilter = v; }
  ));
  filterWrap.appendChild(makeFilterSel(
    'photos.item.lbl_kind',
    (lblKindLoc && lblKindLoc !== 'photos.item.lbl_kind') ? lblKindLoc : '種類',
    photoKindFilter,
    kindOptMap,
    (v) => { photoKindFilter = v; }
  ));
  filterWrap.appendChild(makeFilterSel(
    'photos.item.lbl_spent',
    (lblSpentLoc && lblSpentLoc !== 'photos.item.lbl_spent') ? lblSpentLoc : '消耗',
    photoSpentFilter,
    new Map([
      ['unspent', (spentUnLoc && spentUnLoc !== 'photos.item.spent_unspent') ? spentUnLoc : '未消耗'],
      ['spent',   (spentDoneLoc && spentDoneLoc !== 'photos.item.spent_done') ? spentDoneLoc : '已消耗']
    ]),
    (v) => { photoSpentFilter = v; }
  ));
  ctrlBar.appendChild(filterWrap);

  const batchWrap = document.createElement('div');
  batchWrap.style.cssText = 'display:flex; align-items:center; flex-wrap:wrap; gap:6px;';

  const visibleSelectedCount = filteredEntries.filter(e => photoSelectedUids.has(e.uid)).length;

  const selFilteredBtn = document.createElement('button');
  selFilteredBtn.type = 'button';
  selFilteredBtn.className = 'small-btn secondary';
  const selFiltLoc = L('photos.item.btn_sel_filtered', { n: filteredEntries.length });
  selFilteredBtn.textContent = (selFiltLoc && selFiltLoc !== 'photos.item.btn_sel_filtered')
    ? selFiltLoc
    : `☑ 全選目前篩選 (${filteredEntries.length})`;
  selFilteredBtn.disabled = filteredEntries.length === 0;
  selFilteredBtn.onclick = () => {
    filteredEntries.forEach(e => photoSelectedUids.add(e.uid));
    renderEditor();
  };

  const unselFilteredBtn = document.createElement('button');
  unselFilteredBtn.type = 'button';
  unselFilteredBtn.className = 'small-btn secondary';
  const unselFiltLoc = L('photos.item.btn_unsel_filtered');
  unselFilteredBtn.textContent = (unselFiltLoc && unselFiltLoc !== 'photos.item.btn_unsel_filtered')
    ? unselFiltLoc
    : '☐ 取消全選';
  unselFilteredBtn.disabled = visibleSelectedCount === 0;
  unselFilteredBtn.onclick = () => {
    filteredEntries.forEach(e => photoSelectedUids.delete(e.uid));
    renderEditor();
  };

  const delSelBtn = document.createElement('button');
  delSelBtn.type = 'button';
  delSelBtn.className = 'danger-btn';
  const delSelLoc = L('photos.item.btn_del_selected', { n: photoSelectedUids.size });
  delSelBtn.textContent = (delSelLoc && delSelLoc !== 'photos.item.btn_del_selected')
    ? delSelLoc
    : `🗑️ 刪除已勾選 (${photoSelectedUids.size})`;
  delSelBtn.disabled = photoSelectedUids.size === 0;
  delSelBtn.onclick = async () => {
    if (photoSelectedUids.size === 0) return;
    const picked = allEntries.filter(e => photoSelectedUids.has(e.uid));
    const pIdxs = picked.filter(e => e.store === 'photos').map(e => e.origIdx).sort((a, b) => b - a);
    const sIdxs = picked.filter(e => e.store === 'spy_shots').map(e => e.origIdx).sort((a, b) => b - a);
    const total = pIdxs.length + sIdxs.length;
    if (total === 0) return;
    const cfDelLoc = L('photos.item.confirm_del_selected', { total, p: pIdxs.length, s: sIdxs.length });
    const cfDelMsg = (cfDelLoc && cfDelLoc !== 'photos.item.confirm_del_selected')
      ? cfDelLoc
      : `確定要刪除已勾選的 ${total} 張照片嗎？（pc.photos：${pIdxs.length} 張、pc.spy_shots：${sIdxs.length} 張）`;
    if (!(await showConfirmDialog(cfDelMsg, { danger: true }))) return;

    if (pIdxs.length > 0 && Array.isArray(saveData.pc.photos)) {
      pIdxs.forEach(i => { if (i >= 0 && i < saveData.pc.photos.length) saveData.pc.photos.splice(i, 1); });
      cleanupEmptyPhotoStoreIfUninit('photos');
    }
    if (sIdxs.length > 0 && Array.isArray(saveData.pc.spy_shots)) {
      sIdxs.forEach(i => { if (i >= 0 && i < saveData.pc.spy_shots.length) saveData.pc.spy_shots.splice(i, 1); });
      cleanupEmptyPhotoStoreIfUninit('spy_shots');
    }
    photoSelectedUids.clear();
    notifyDataChanged();
  };

  batchWrap.append(selFilteredBtn, unselFilteredBtn, delSelBtn);
  ctrlBar.appendChild(batchWrap);
  pCard.appendChild(ctrlBar);

  if (allEntries.length === 0) {
    const empty = document.createElement('div');
    empty.style.color = '#7f849c';
    empty.textContent = L('photos.item.empty');
    pCard.appendChild(empty);
  } else if (filteredEntries.length === 0) {
    const empty = document.createElement('div');
    empty.style.color = '#7f849c';
    empty.textContent = L('photos.item.filter_empty');
    pCard.appendChild(empty);
  } else {
    const tbl = document.createElement('table');
    tbl.className = 'rel-table';

    const thead = document.createElement('thead');
    const headTr = document.createElement('tr');

    // 第 1 欄：表頭勾選框（僅同步當前篩選可見列）
    const thChk = document.createElement('th');
    thChk.style.width = '34px';
    const masterChk = document.createElement('input');
    masterChk.type = 'checkbox';
    masterChk.checked = filteredEntries.length > 0 && visibleSelectedCount === filteredEntries.length;
    masterChk.indeterminate = visibleSelectedCount > 0 && visibleSelectedCount < filteredEntries.length;
    masterChk.title = selFilteredBtn.textContent;
    masterChk.onchange = (e) => {
      if (e.target.checked) filteredEntries.forEach(entry => photoSelectedUids.add(entry.uid));
      else filteredEntries.forEach(entry => photoSelectedUids.delete(entry.uid));
      renderEditor();
    };
    thChk.appendChild(masterChk);
    headTr.appendChild(thChk);

    [
      [L('photos.item.th_time'), ''],
      [L('photos.item.th_source'), L('common.param_prefix', { param: 'via / store' })],
      [L('photos.item.th_about'), L('common.param_prefix', { param: 'about / with' })],
      [L('photos.item.th_kind'), L('common.param_prefix', { param: 'kind / cg' })],
      [L('photos.item.th_look'), L('common.param_prefix', { param: 'costume / face' })],
      [L('photos.item.th_room'), L('common.param_prefix', { param: 'room' })],
      [L('photos.item.th_preg'), L('common.param_prefix', { param: 'preg' })],
      [L('photos.item.th_spent'), L('common.param_prefix', { param: 'spent' })],
      [L('photos.item.th_act'), '']
    ].forEach(([lbl, tip]) => {
      const th = document.createElement('th');
      th.textContent = lbl;
      if (tip) th.title = tip;
      headTr.appendChild(th);
    });
    thead.appendChild(headTr);
    tbl.appendChild(thead);

    const tbody = document.createElement('tbody');
    const srcSpyLoc = L('photos.item.src_spy_shots');
    const srcSpyLbl = (srcSpyLoc && srcSpyLoc !== 'photos.item.src_spy_shots') ? srcSpyLoc : '🕵️ 偷拍暫存';
    const editBtnLoc = L('photos.item.btn_edit');
    const editBtnLbl = (editBtnLoc && editBtnLoc !== 'photos.item.btn_edit') ? editBtnLoc : '✏️ 編輯';

    filteredEntries.forEach(entry => {
      const { uid, store, ph } = entry;
      const tr = document.createElement('tr');
      const isSpyStore = store === 'spy_shots';
      const isSpyCam = !isSpyStore && ph?.via === 'camera';

      // ① 勾選欄
      const tdChk = document.createElement('td');
      const rowChk = document.createElement('input');
      rowChk.type = 'checkbox';
      rowChk.checked = photoSelectedUids.has(uid);
      rowChk.onchange = (e) => {
        if (e.target.checked) photoSelectedUids.add(uid);
        else photoSelectedUids.delete(uid);
        renderEditor();
      };
      tdChk.appendChild(rowChk);
      tr.appendChild(tdChk);

      // ② 時間
      const tdTime = document.createElement('td');
      const daySpan = document.createElement('span');
      daySpan.className = 'badge-day';
      daySpan.textContent = L('common.day_slot', { day: ph.day ?? '?', slot: formatPhotoSlot(ph.slot) });
      tdTime.appendChild(daySpan);
      tr.appendChild(tdTime);

      // ③ 來源軌（pc.photos 手拍/偷拍 vs pc.spy_shots）
      const tdSrc = document.createElement('td');
      const srcTag = document.createElement('span');
      if (isSpyStore) {
        srcTag.className = 'mini-tag warn';
        srcTag.textContent = srcSpyLbl;
        srcTag.title = `pc.spy_shots (via: ${ph.via || '-'})`;
      } else {
        srcTag.className = `mini-tag ${isSpyCam ? 'warn' : 'info'}`;
        srcTag.textContent = isSpyCam ? L('photos.item.src_cam') : L('photos.item.src_manual');
        if (isSpyCam) srcTag.title = 'pc.photos (via: camera)';
      }
      tdSrc.appendChild(srcTag);
      if (!isSpyStore && ph.secret) {
        const secTag = document.createElement('span');
        secTag.className = 'mini-tag';
        secTag.style.marginLeft = '4px';
        secTag.textContent = `🔒 ${L('photos.item.tag_secret')}`;
        secTag.title = 'secret: true';
        tdSrc.appendChild(secTag);
      }
      tr.appendChild(tdSrc);

      // ④ 對象（含 with 同框對象）
      const tdAbout = document.createElement('td');
      const aboutStrong = document.createElement('strong');
      aboutStrong.textContent = getShortActorLabel(ph.about);
      tdAbout.appendChild(aboutStrong);
      if (ph.with) {
        const withSpan = document.createElement('span');
        withSpan.style.color = '#f5c2e7';
        withSpan.textContent = ` × ${getShortActorLabel(ph.with)}`;
        tdAbout.appendChild(withSpan);
      }
      tr.appendChild(tdAbout);

      // ⑤ 種類（含 CG 細節懸停提示與💧）
      const tdKind = document.createElement('td');
      const kindSpan = document.createElement('span');
      kindSpan.textContent = formatPhotoKind(ph.kind);
      const cgTipParts = [`kind: ${ph.kind || '-'}`];
      if (ph.cg && typeof ph.cg === 'object') {
        cgTipParts.push(`CG: pos=${ph.cg.pos || '-'}, inserted=${Boolean(ph.cg.inserted)}, creampie=${Boolean(ph.cg.creampie)}, cum=${ph.cg.cum ?? 0}`);
      }
      kindSpan.title = cgTipParts.join(' | ');
      tdKind.appendChild(kindSpan);
      if (ph.cg?.creampie) {
        const crTag = document.createElement('span');
        crTag.className = 'mini-tag warn';
        crTag.style.marginLeft = '5px';
        crTag.textContent = '💧';
        crTag.title = `creampie: true (cum: ${ph.cg.cum ?? 0})`;
        tdKind.appendChild(crTag);
      }
      tr.appendChild(tdKind);

      // ⑥ 服裝 / 表情
      const tdLook = document.createElement('td');
      tdLook.innerHTML = `<code>${escapeHtml(ph.costume || '-')}</code> / <code>${escapeHtml(ph.face || '-')}</code>`;
      tr.appendChild(tdLook);

      // ⑦ 地點（點擊原地開地圖彈窗）
      const tdRoom = document.createElement('td');
      if (ph.room) {
        const rmLink = document.createElement('span');
        rmLink.className = 'char-link';
        rmLink.textContent = formatPhotoRoom(ph.room);
        rmLink.title = `${formatPhotoRoomFull(ph.room)} (${ph.room})`;
        rmLink.onclick = () => {
          if (typeof openCharacterMapModal === 'function') openCharacterMapModal(ph.room);
        };
        tdRoom.appendChild(rmLink);
      } else {
        tdRoom.textContent = '-';
      }
      tr.appendChild(tdRoom);

      // ⑧ 孕肚
      const tdPreg = document.createElement('td');
      tdPreg.textContent = ph.preg ? L('photos.item.preg_yes') : L('common.no');
      tr.appendChild(tdPreg);

      // ⑨ 已消耗（行內切換）
      const tdSpent = document.createElement('td');
      const chk = document.createElement('input');
      chk.type = 'checkbox';
      chk.checked = Boolean(ph.spent);
      chk.onchange = (e) => { ph.spent = e.target.checked; notifyDataChanged(); };
      tdSpent.appendChild(chk);
      tr.appendChild(tdSpent);

      // ⑩ 操作（✏️ 編輯彈窗；批次刪除改由頂部勾選列執行）
      const tdAct = document.createElement('td');
      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'small-btn secondary';
      editBtn.textContent = editBtnLbl;
      editBtn.onclick = () => openPhotoEditorModal(entry);
      tdAct.appendChild(editBtn);
      tr.appendChild(tdAct);

      tbody.appendChild(tr);
    });

    tbl.appendChild(tbody);
    pCard.appendChild(tbl);
  }
  area.appendChild(pCard);
}

// ==========================================
// 相簿項目新增／編輯彈窗（雙欄精簡排版；完整保留原 cg 子物件欄位與未知鍵；spy_shots 嚴禁寫入 secret）
// ==========================================
function openPhotoEditorModal(entry = null) {
  if (!saveData?.pc) return;
  const isEdit = Boolean(entry && entry.ph);
  const origStore = isEdit ? entry.store : (photoSourceFilter === 'spy_shots' ? 'spy_shots' : 'photos');
  const origIdx = isEdit ? entry.origIdx : -1;
  const origPh = isEdit ? entry.ph : null;

  const hKeys = getAllHeroineKeys();
  const activeMen = getActiveManKeys();
  const curDay = Number(saveData?.day) || 1;
  const curSlotIdx = Math.max(0, PHOTO_SLOT_KEYS.indexOf(String(saveData?.slot || 'early')));

  const draft = {
    store: origStore,
    about: isEdit ? String(origPh.about ?? '') : (hKeys[0] || 'reimu'),
    with: isEdit ? String(origPh.with ?? '') : '',
    day: isEdit ? (Number(origPh.day) || 1) : curDay,
    slot: isEdit ? (origPh.slot !== undefined ? Number(origPh.slot) : 0) : curSlotIdx,
    room: isEdit ? String(origPh.room ?? '') : (saveData.pc?.room || 'living'),
    kind: isEdit ? String(origPh.kind ?? 'sex') : (origStore === 'spy_shots' ? 'sex' : 'hame'),
    via: isEdit ? String(origPh.via ?? '') : (origStore === 'spy_shots' ? 'camera' : ''),
    costume: isEdit ? String(origPh.costume ?? '') : 'normal',
    face: isEdit ? String(origPh.face ?? '') : 'normal',
    preg: isEdit ? Boolean(origPh.preg) : false,
    spent: isEdit ? Boolean(origPh.spent) : false,
    secret: isEdit ? Boolean(origPh.secret) : false
  };

  const titleKey = isEdit ? 'photos.item.modal_edit_title' : 'photos.item.modal_add_title';
  const titleLoc = isEdit ? L('photos.item.modal_edit_title') : L('photos.item.modal_add_title');
  const modalTitle = (titleLoc && titleLoc !== titleKey)
    ? titleLoc
    : (isEdit ? '✏️ 編輯相簿照片' : '➕ 新增相簿照片');

  openModal(modalTitle, (modalBody) => {
    const wrap = document.createElement('div');
    wrap.className = 'photo-edit-modal-body';

    const grid = document.createElement('div');
    grid.className = 'photo-edit-grid';

    const addFieldCell = (lblTxt, ctrlEl, keyHint = '', spanTwo = false) => {
      const cell = document.createElement('div');
      cell.className = spanTwo ? 'photo-edit-field span-2' : 'photo-edit-field';
      const lbl = document.createElement('label');
      lbl.textContent = lblTxt;
      if (keyHint) lbl.title = L('common.param_prefix', { param: keyHint });
      cell.append(lbl, ctrlEl);
      grid.appendChild(cell);
      return cell;
    };

    // Row 1：儲存位置 (store) ｜ 拍攝來源 (via)
    const storeSel = document.createElement('select');
    const stPhotosLoc = L('photos.item.store_photos');
    const stSpyLoc = L('photos.item.store_spy_shots');
    [
      ['photos',    (stPhotosLoc && stPhotosLoc !== 'photos.item.store_photos') ? stPhotosLoc : '一般相簿 (pc.photos)'],
      ['spy_shots', (stSpyLoc && stSpyLoc !== 'photos.item.store_spy_shots') ? stSpyLoc : '偷拍暫存 (pc.spy_shots)']
    ].forEach(([val, txt]) => {
      const o = document.createElement('option');
      o.value = val;
      o.textContent = txt;
      if (draft.store === val) o.selected = true;
      storeSel.appendChild(o);
    });
    const stLblLoc = L('photos.item.field_store');
    addFieldCell((stLblLoc && stLblLoc !== 'photos.item.field_store') ? stLblLoc : '儲存位置', storeSel, 'pc.photos / pc.spy_shots');

    const viaSel = document.createElement('select');
    if (draft.via && draft.via !== 'camera') {
      const rawO = document.createElement('option');
      rawO.value = draft.via;
      rawO.textContent = L('common.raw_val', { val: draft.via });
      rawO.selected = true;
      viaSel.appendChild(rawO);
    }
    [
      ['',       L('photos.item.src_manual')],
      ['camera', L('photos.item.src_cam')]
    ].forEach(([val, txt]) => {
      const o = document.createElement('option');
      o.value = val;
      o.textContent = txt;
      if (draft.via === val) o.selected = true;
      viaSel.appendChild(o);
    });
    viaSel.onchange = (e) => { draft.via = e.target.value; };
    addFieldCell(L('photos.item.th_source'), viaSel, 'via');

    // Row 2：對象 (about) ｜ 同框對象 (with)
    const aboutSel = document.createElement('select');
    if (draft.about && !hKeys.includes(draft.about)) {
      const rawO = document.createElement('option');
      rawO.value = draft.about;
      rawO.textContent = L('common.raw_val', { val: draft.about });
      rawO.selected = true;
      aboutSel.appendChild(rawO);
    }
    hKeys.forEach(hk => {
      const o = document.createElement('option');
      o.value = hk;
      o.textContent = `🎀 ${getHeroineName(hk, true)}`;
      if (draft.about === hk) o.selected = true;
      aboutSel.appendChild(o);
    });
    aboutSel.onchange = (e) => { draft.about = e.target.value; };
    addFieldCell(L('photos.item.th_about'), aboutSel, 'about');

    const withSel = document.createElement('select');
    const allMenKeys = Object.keys(saveData.men || {});
    const knownWith = new Set(['', 'pc', ...hKeys, ...activeMen]);
    const emptyW = document.createElement('option');
    emptyW.value = '';
    emptyW.textContent = L('common.none');
    if (!draft.with) emptyW.selected = true;
    withSel.appendChild(emptyW);
    if (draft.with && !knownWith.has(draft.with)) {
      const rawO = document.createElement('option');
      rawO.value = draft.with;
      rawO.textContent = allMenKeys.includes(draft.with)
        ? `🧑 ${saveData.men[draft.with]?.name || draft.with} (${draft.with})`
        : L('common.raw_val', { val: draft.with });
      rawO.selected = true;
      withSel.appendChild(rawO);
    }
    const pcO = document.createElement('option');
    pcO.value = 'pc';
    pcO.textContent = `👤 ${saveData.pc?.name || L('common.pc_default')}`;
    if (draft.with === 'pc') pcO.selected = true;
    withSel.appendChild(pcO);
    activeMen.forEach(mk => {
      const o = document.createElement('option');
      o.value = mk;
      o.textContent = `🧑 ${saveData.men[mk]?.name || mk} (${mk})`;
      if (draft.with === mk) o.selected = true;
      withSel.appendChild(o);
    });
    hKeys.forEach(hk => {
      const o = document.createElement('option');
      o.value = hk;
      o.textContent = `🎀 ${getHeroineName(hk, true)}`;
      if (draft.with === hk) o.selected = true;
      withSel.appendChild(o);
    });
    withSel.onchange = (e) => { draft.with = e.target.value; };
    const withLblLoc = L('photos.item.field_with');
    addFieldCell((withLblLoc && withLblLoc !== 'photos.item.field_with') ? withLblLoc : '同框對象', withSel, 'with');

    // Row 3：日期 (day) ｜ 時段 (slot)
    const dayInp = document.createElement('input');
    dayInp.type = 'number';
    dayInp.min = '1';
    dayInp.value = String(draft.day);
    dayInp.onchange = (e) => { draft.day = Math.max(1, Math.floor(Number(e.target.value) || 1)); };
    addFieldCell(L('modal.intel.th_day'), dayInp, 'day');

    const slotSel = document.createElement('select');
    const slotNum = Number(draft.slot);
    if (!Number.isInteger(slotNum) || slotNum < 0 || slotNum >= PHOTO_SLOT_KEYS.length) {
      const rawO = document.createElement('option');
      rawO.value = String(draft.slot);
      rawO.textContent = L('common.raw_val', { val: draft.slot });
      rawO.selected = true;
      slotSel.appendChild(rawO);
    }
    PHOTO_SLOT_KEYS.forEach((sk, idx) => {
      const o = document.createElement('option');
      o.value = String(idx);
      o.textContent = `${idx}: ${L(`slot.${sk}`)}`;
      if (slotNum === idx) o.selected = true;
      slotSel.appendChild(o);
    });
    slotSel.onchange = (e) => { draft.slot = Number(e.target.value); };
    addFieldCell(L('modal.dates.th_slot'), slotSel, 'slot');

    // Row 4：地點 (room) ｜ 種類 (kind)
    const roomSel = document.createElement('select');
    const emptyR = document.createElement('option');
    emptyR.value = '';
    emptyR.textContent = L('common.none');
    if (!draft.room) emptyR.selected = true;
    roomSel.appendChild(emptyR);
    const knownRoomVals = new Set(VERIFIED_OPTIONS.map_location.map(o => o.val));
    if (draft.room && !knownRoomVals.has(draft.room)) {
      const rawO = document.createElement('option');
      rawO.value = draft.room;
      rawO.textContent = L('common.raw_val', { val: draft.room });
      rawO.selected = true;
      roomSel.appendChild(rawO);
    }
    VERIFIED_OPTIONS.map_location.forEach(o => {
      const opt = document.createElement('option');
      opt.value = o.val;
      opt.textContent = o.label;
      if (draft.room === o.val) opt.selected = true;
      roomSel.appendChild(opt);
    });
    roomSel.onchange = (e) => { draft.room = e.target.value; };
    addFieldCell(L('photos.item.th_room'), roomSel, 'room');

    const kindSel = document.createElement('select');
    if (draft.kind && !PHOTO_KNOWN_KINDS.includes(draft.kind)) {
      const rawO = document.createElement('option');
      rawO.value = draft.kind;
      rawO.textContent = L('common.raw_val', { val: draft.kind });
      rawO.selected = true;
      kindSel.appendChild(rawO);
    }
    PHOTO_KNOWN_KINDS.forEach(k => {
      const o = document.createElement('option');
      o.value = k;
      o.textContent = `${formatPhotoKind(k)} (${k})`;
      if (draft.kind === k) o.selected = true;
      kindSel.appendChild(o);
    });
    kindSel.onchange = (e) => { draft.kind = e.target.value; };
    addFieldCell(L('photos.item.th_kind'), kindSel, 'kind');

    // Row 5：服裝 (costume) ｜ 表情 (face)
    const cosInp = document.createElement('input');
    cosInp.type = 'text';
    cosInp.value = draft.costume;
    cosInp.onchange = (e) => { draft.costume = e.target.value.trim(); };
    const cosLblLoc = L('photos.item.field_costume');
    addFieldCell((cosLblLoc && cosLblLoc !== 'photos.item.field_costume') ? cosLblLoc : '服裝', cosInp, 'costume');

    const faceInp = document.createElement('input');
    faceInp.type = 'text';
    faceInp.value = draft.face;
    faceInp.onchange = (e) => { draft.face = e.target.value.trim(); };
    const faceLblLoc = L('photos.item.field_face');
    addFieldCell((faceLblLoc && faceLblLoc !== 'photos.item.field_face') ? faceLblLoc : '表情', faceInp, 'face');

    wrap.appendChild(grid);

    // 狀態開關橫列（孕肚 / 已消耗 / 秘密）
    const flagsBar = document.createElement('div');
    flagsBar.className = 'photo-edit-flags';

    const makeFlagPill = (labelTxt, checkedVal, keyName, onToggle) => {
      const lbl = document.createElement('label');
      lbl.className = 'photo-edit-flag-item';
      lbl.title = L('common.param_prefix', { param: keyName });
      const chk = document.createElement('input');
      chk.type = 'checkbox';
      chk.checked = Boolean(checkedVal);
      chk.onchange = (e) => onToggle(e.target.checked);
      const sp = document.createElement('span');
      sp.textContent = labelTxt;
      lbl.append(chk, sp);
      return lbl;
    };

    flagsBar.appendChild(makeFlagPill(L('photos.item.th_preg'), draft.preg, 'preg', v => { draft.preg = v; }));
    flagsBar.appendChild(makeFlagPill(L('photos.item.th_spent'), draft.spent, 'spent', v => { draft.spent = v; }));

    const secretPill = makeFlagPill(`🔒 ${L('photos.item.tag_secret')}`, draft.secret, 'secret', v => { draft.secret = v; });
    flagsBar.appendChild(secretPill);

    const spyNoSecretNote = document.createElement('span');
    spyNoSecretNote.className = 'photo-edit-flag-note';
    const noSecLoc = L('photos.item.spy_no_secret_note');
    spyNoSecretNote.textContent = (noSecLoc && noSecLoc !== 'photos.item.spy_no_secret_note')
      ? noSecLoc
      : '偷拍暫存不含 secret 鍵';
    flagsBar.appendChild(spyNoSecretNote);

    const syncSecretRowVis = () => {
      const isPhotos = draft.store === 'photos';
      secretPill.style.display = isPhotos ? 'inline-flex' : 'none';
      spyNoSecretNote.style.display = isPhotos ? 'none' : 'inline';
    };
    syncSecretRowVis();
    storeSel.onchange = (e) => {
      draft.store = e.target.value === 'spy_shots' ? 'spy_shots' : 'photos';
      syncSecretRowVis();
    };
    wrap.appendChild(flagsBar);

    // 唯讀 cg 子物件欄位保留說明與預覽
    const cgNote = document.createElement('div');
    cgNote.className = 'hint';
    cgNote.style.marginBottom = '0';
    const cgNoteLoc = L('photos.item.cg_keep_note');
    cgNote.textContent = (cgNoteLoc && cgNoteLoc !== 'photos.item.cg_keep_note')
      ? cgNoteLoc
      : '💡 儲存時將完整保留原 cg 子物件欄位與所有未知鍵名。';
    wrap.appendChild(cgNote);

    if (isEdit && origPh.cg && typeof origPh.cg === 'object' && Object.keys(origPh.cg).length > 0) {
      const cgPre = document.createElement('div');
      cgPre.style.cssText = 'background:#11111b; border:1px solid #313244; border-radius:6px; padding:6px 10px; font-size:0.78em; color:#a6adc8; word-break:break-all;';
      const cgCode = document.createElement('code');
      cgCode.textContent = `cg: ${JSON.stringify(origPh.cg)}`;
      cgPre.appendChild(cgCode);
      wrap.appendChild(cgPre);
    }

    // 底部儲存／關閉按鈕列
    const actBar = document.createElement('div');
    actBar.className = 'photo-edit-actions';

    const cancelBtn = document.createElement('button');
    cancelBtn.type = 'button';
    cancelBtn.className = 'small-btn secondary';
    cancelBtn.textContent = L('common.close');
    cancelBtn.onclick = () => { if (typeof closeModal === 'function') closeModal(); };

    const saveBtn = document.createElement('button');
    saveBtn.type = 'button';
    saveBtn.className = 'small-btn green-btn';
    const btnSaveLoc = L('photos.item.btn_save');
    saveBtn.textContent = (btnSaveLoc && btnSaveLoc !== 'photos.item.btn_save') ? btnSaveLoc : '💾 儲存照片';
    saveBtn.onclick = () => {
      const targetStore = draft.store === 'spy_shots' ? 'spy_shots' : 'photos';
      const editedCore = {
        about: draft.about,
        with: draft.with,
        day: Math.max(1, Math.floor(Number(draft.day) || 1)),
        slot: Number.isFinite(Number(draft.slot)) ? Number(draft.slot) : 0,
        room: draft.room,
        kind: draft.kind,
        via: draft.via,
        costume: draft.costume,
        face: draft.face,
        preg: Boolean(draft.preg),
        spent: Boolean(draft.spent)
      };

      const nextObj = isEdit
        ? { ...origPh, ...editedCore }
        : { ...editedCore, cg: {} };

      if (targetStore === 'photos') {
        nextObj.secret = Boolean(draft.secret);
      } else {
        // pc.spy_shots 實檔無 secret 鍵，新增或搬移時一律嚴禁寫入 secret
        delete nextObj.secret;
      }

      if (isEdit) {
        if (targetStore === origStore) {
          if (Array.isArray(saveData.pc[origStore]) && origIdx >= 0 && origIdx < saveData.pc[origStore].length) {
            saveData.pc[origStore][origIdx] = nextObj;
          }
        } else {
          if (!Array.isArray(saveData.pc[targetStore])) saveData.pc[targetStore] = [];
          saveData.pc[targetStore].push(nextObj);
          if (Array.isArray(saveData.pc[origStore]) && origIdx >= 0 && origIdx < saveData.pc[origStore].length) {
            saveData.pc[origStore].splice(origIdx, 1);
            const hadInitOrig = Boolean(
              typeof initialSaveData !== 'undefined' &&
              initialSaveData?.pc &&
              Object.prototype.hasOwnProperty.call(initialSaveData.pc, origStore)
            );
            if (saveData.pc[origStore].length === 0 && !hadInitOrig) {
              delete saveData.pc[origStore];
            }
          }
          // 跨軌搬移後清空勾選，防止舊 uid 索引錯位
          photoSelectedUids.clear();
        }
      } else {
        if (!Array.isArray(saveData.pc[targetStore])) saveData.pc[targetStore] = [];
        saveData.pc[targetStore].push(nextObj);
      }

      if (typeof closeModal === 'function') closeModal();
      notifyDataChanged();
    };

    actBar.append(cancelBtn, saveBtn);
    wrap.appendChild(actBar);
    modalBody.appendChild(wrap);
  });
}
