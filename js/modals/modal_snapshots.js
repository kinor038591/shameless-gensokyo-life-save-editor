// === 共用彈窗：📸 數值快照與讀檔自動套用管理（v4.9.3：對接 modal_changes.js 插槽 ＋ 預覽挑項 ＋ 編輯 ＋ 讀檔確認） ===

const _selectedSnapshotIds = new Set();
let _snapPresetDrawerOpen = false;
let _snapPresetHeroKey = '';
let _snapFeedbackMsg = '';

if (typeof registerSessionResetHook === 'function') {
  registerSessionResetHook(() => {
    _selectedSnapshotIds.clear();
    _snapPresetDrawerOpen = false;
    _snapFeedbackMsg = '';
  });
}

function _fmtSnapVal(v) {
  if (v === undefined) {
    const mLoc = L('modal.changes.val_missing');
    return (mLoc && mLoc !== 'modal.changes.val_missing') ? mLoc : '(無)';
  }
  if (v === null) return 'null';
  if (v === '') return '""';
  if (typeof v === 'boolean') return v ? L('common.yes') : L('common.no');
  if (typeof v === 'object') {
    try {
      const s = JSON.stringify(v);
      return s.length > 48 ? `${s.slice(0, 46)}…` : s;
    } catch (_) {
      return '[Object]';
    }
  }
  return String(v);
}

// ------------------------------------------
// 1) Batch 3 modal_changes.js 頂部右側無縫插槽
// ------------------------------------------
function buildChangesSnapshotButtonsEl(summary) {
  if (!summary || !Array.isArray(summary.allItems)) return null;
  const hasEligible = summary.allItems.some(it => it && it.snapshotEligible);
  if (!hasEligible) return null;

  const box = document.createElement('div');
  box.style.cssText = 'display:inline-flex; align-items:center; gap:6px; flex-wrap:wrap;';

  const handleSaveFromChanges = async (mode, btnEl) => {
    if (typeof captureSnapshotFromChanges !== 'function' || typeof upsertSnapshot !== 'function') return;
    const draft = captureSnapshotFromChanges(summary, mode, {
      fileName: typeof originalFileName === 'string' ? originalFileName : '',
      day: saveData?.day
    });
    if (!draft || draft.items.length === 0) return;
    const entered = await showPromptDialog(draft.name, draft.name);
    if (entered === null) return;
    const cleanName = entered.trim() || draft.name;
    draft.name = cleanName;
    upsertSnapshot(draft);
    const stErr = typeof getLastSnapshotStorageError === 'function' ? getLastSnapshotStorageError() : null;
    if (stErr && typeof notifyStorageWriteFailure === 'function') {
      notifyStorageWriteFailure(stErr.message);
      return;
    }
    if (typeof updateSnapshotsBtnBadge === 'function') updateSnapshotsBtnBadge();

    if (!btnEl.dataset.origLabel) btnEl.dataset.origLabel = btnEl.textContent;
    if (btnEl._fbTimer) clearTimeout(btnEl._fbTimer);
    btnEl.textContent = `✓ ${cleanName} (${draft.items.length})`;
    btnEl._fbTimer = setTimeout(() => {
      btnEl.textContent = btnEl.dataset.origLabel || btnEl.textContent;
      btnEl._fbTimer = null;
    }, 1800);
  };

  const beforeBtn = document.createElement('button');
  beforeBtn.type = 'button';
  beforeBtn.className = 'small-btn secondary';
  const bLblLoc = L('modal.changes.btn_snap_before');
  beforeBtn.textContent = (bLblLoc && bLblLoc !== 'modal.changes.btn_snap_before') ? bLblLoc : '📸 存修改前原始快照';
  const bTipLoc = L('modal.changes.btn_snap_before_tip');
  beforeBtn.title = (bTipLoc && bTipLoc !== 'modal.changes.btn_snap_before_tip')
    ? bTipLoc
    : '記錄本次變更前的原始數值（預設啟用一次性標記），方便互動後選擇性還原';
  beforeBtn.onclick = () => handleSaveFromChanges('before', beforeBtn);

  const afterBtn = document.createElement('button');
  afterBtn.type = 'button';
  afterBtn.className = 'small-btn secondary';
  const aLblLoc = L('modal.changes.btn_snap_after');
  afterBtn.textContent = (aLblLoc && aLblLoc !== 'modal.changes.btn_snap_after') ? aLblLoc : '📸 存修改後目標快照';
  const aTipLoc = L('modal.changes.btn_snap_after_tip');
  afterBtn.title = (aTipLoc && aTipLoc !== 'modal.changes.btn_snap_after_tip')
    ? aTipLoc
    : '記錄本次變更後的目標數值，方便日後一鍵套用或讀檔自動套用';
  afterBtn.onclick = () => handleSaveFromChanges('after', afterBtn);

  box.append(beforeBtn, afterBtn);
  return box;
}

// ------------------------------------------
// 2) 主管理彈窗：openSnapshotsModal()
// ------------------------------------------
function openSnapshotsModal() {
  const titleLoc = L('modal.snapshots.title');
  const title = (titleLoc && titleLoc !== 'modal.snapshots.title') ? titleLoc : '📸 數值快照與自動套用管理';
  _snapFeedbackMsg = '';
  openModal(title, (modalBody) => {
    renderSnapshotsModalContent(modalBody);
  });
}

function renderSnapshotsModalContent(body) {
  const rerenderSelf = () => {
    if (typeof activeModalRenderer === 'function' && activeModalRenderer) activeModalRenderer();
  };

  const prefs = (typeof loadEditorGlobalPrefs === 'function')
    ? loadEditorGlobalPrefs()
    : { snapshotAutoApply: true, snapshotAutoReminderMode: 'banner' };
  const snaps = (typeof loadSnapshots === 'function') ? loadSnapshots() : [];
  const validIds = new Set(snaps.map(s => s.id));
  Array.from(_selectedSnapshotIds).forEach(id => {
    if (!validIds.has(id)) _selectedSnapshotIds.delete(id);
  });

  const wrap = document.createElement('div');
  wrap.className = 'snapshots-modal-body';
  wrap.style.cssText = 'display:flex; flex-direction:column; gap:10px;';

  // --- 頂部工具列 ---
  const topBar = document.createElement('div');
  topBar.style.cssText = 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; background:#11111b; border:1px solid #313244; border-radius:7px; padding:8px 11px;';

  const topLeft = document.createElement('div');
  topLeft.style.cssText = 'display:flex; align-items:center; flex-wrap:wrap; gap:10px;';

  const autoLbl = document.createElement('label');
  autoLbl.style.cssText = 'display:inline-flex; align-items:center; gap:6px; font-size:0.84em; color:#cdd6f4; cursor:pointer; user-select:none; font-weight:600;';
  const autoChk = document.createElement('input');
  autoChk.type = 'checkbox';
  autoChk.checked = Boolean(prefs.snapshotAutoApply);
  autoChk.onchange = (e) => {
    if (typeof saveEditorGlobalPrefs === 'function') {
      saveEditorGlobalPrefs({ snapshotAutoApply: e.target.checked });
      const stErr = typeof getLastSnapshotStorageError === 'function' ? getLastSnapshotStorageError() : null;
      if (stErr && typeof notifyStorageWriteFailure === 'function') notifyStorageWriteFailure(stErr.message);
    }
    if (typeof updateSnapshotsBtnBadge === 'function') updateSnapshotsBtnBadge();
    rerenderSelf();
  };
  const autoMasterLoc = L('modal.snapshots.auto_master');
  const autoTxt = document.createElement('span');
  autoTxt.textContent = (autoMasterLoc && autoMasterLoc !== 'modal.snapshots.auto_master') ? autoMasterLoc : '⚡ 讀檔自動套用總開關';
  autoLbl.append(autoChk, autoTxt);
  topLeft.appendChild(autoLbl);

  const modeLblMap = {
    banner: (() => { const v = L('modal.settings.mode_banner'); return (v && v !== 'modal.settings.mode_banner') ? v : '橫幅通知＋一鍵撤銷（預設）'; })(),
    confirm: (() => { const v = L('modal.settings.mode_confirm'); return (v && v !== 'modal.settings.mode_confirm') ? v : '套用前先彈窗確認'; })(),
    silent: (() => { const v = L('modal.settings.mode_silent'); return (v && v !== 'modal.settings.mode_silent') ? v : '靜默套用（僅更新異動計數）'; })()
  };
  const modeBtn = document.createElement('button');
  modeBtn.type = 'button';
  modeBtn.className = 'small-btn secondary';
  modeBtn.textContent = `⚙️ ${modeLblMap[prefs.snapshotAutoReminderMode] || modeLblMap.banner}`;
  modeBtn.onclick = () => {
    if (typeof openSettingsModal === 'function') openSettingsModal();
  };
  topLeft.appendChild(modeBtn);
  topBar.appendChild(topLeft);

  const topRight = document.createElement('div');
  topRight.style.cssText = 'display:flex; align-items:center; flex-wrap:wrap; gap:6px;';

  const presetBtn = document.createElement('button');
  presetBtn.type = 'button';
  presetBtn.className = `small-btn ${_snapPresetDrawerOpen ? 'info-btn' : 'secondary'}`;
  const prLoc = L('modal.snapshots.btn_preset');
  presetBtn.textContent = (prLoc && prLoc !== 'modal.snapshots.btn_preset') ? prLoc : '➕ 常用模板擷取';
  presetBtn.disabled = !saveData;
  presetBtn.onclick = () => {
    _snapPresetDrawerOpen = !_snapPresetDrawerOpen;
    rerenderSelf();
  };

  const newBtn = document.createElement('button');
  newBtn.type = 'button';
  newBtn.className = 'small-btn secondary';
  const nwLoc = L('modal.snapshots.btn_new');
  newBtn.textContent = (nwLoc && nwLoc !== 'modal.snapshots.btn_new') ? nwLoc : '➕ 空白新增';
  newBtn.onclick = () => openSnapshotEditorModal(null);

  const impBtn = document.createElement('button');
  impBtn.type = 'button';
  impBtn.className = 'small-btn secondary';
  const impLoc = L('modal.snapshots.btn_import');
  impBtn.textContent = (impLoc && impLoc !== 'modal.snapshots.btn_import') ? impLoc : '📥 匯入 JSON';
  impBtn.onclick = () => {
    const inp = document.createElement('input');
    inp.type = 'file';
    inp.accept = '.json,application/json';
    inp.onchange = (e) => {
      const f = e.target.files?.[0];
      e.target.value = '';
      if (!f) return;
      const reader = new FileReader();
      reader.onerror = () => {
        showToast(L('msg.json_parse_err', { err: reader.error?.message || 'File read error' }), { type: 'error' });
      };
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          const res = importSnapshotsPayload(parsed);
          if (!res.ok) {
            if (res.storageError && typeof notifyStorageWriteFailure === 'function') {
              notifyStorageWriteFailure(res.reason);
            } else {
              showToast(L('bp.import_invalid'), { type: 'error' });
            }
            return;
          }
          const impOkLoc = L('modal.snapshots.msg_imported', { n: res.count });
          _snapFeedbackMsg = (impOkLoc && impOkLoc !== 'modal.snapshots.msg_imported') ? impOkLoc : `✓ 已匯入 ${res.count} 組數值快照。`;
          if (typeof updateSnapshotsBtnBadge === 'function') updateSnapshotsBtnBadge();
          rerenderSelf();
        } catch (err) {
          showToast(L('msg.json_parse_err', { err: err.message }), { type: 'error' });
        }
      };
      reader.readAsText(f);
    };
    inp.click();
  };

  const expBtn = document.createElement('button');
  expBtn.type = 'button';
  expBtn.className = 'small-btn secondary';
  const expLoc = L('modal.snapshots.btn_export');
  expBtn.textContent = (expLoc && expLoc !== 'modal.snapshots.btn_export') ? expLoc : '📤 匯出 JSON';
  expBtn.disabled = snaps.length === 0;
  expBtn.onclick = () => {
    const payload = buildSnapshotsExportPayload();
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sgl_snapshots_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  topRight.append(presetBtn, newBtn, impBtn, expBtn);
  topBar.appendChild(topRight);
  wrap.appendChild(topBar);

  // --- 常用模板擷取抽屜 ---
  if (_snapPresetDrawerOpen && saveData) {
    const drawer = document.createElement('div');
    drawer.className = 'card';
    drawer.style.cssText = 'background:#11111b; border:1px dashed #89b4fa88; padding:10px 12px; display:flex; flex-direction:column; gap:8px;';

    const hKeys = (typeof getAllHeroineKeys === 'function') ? getAllHeroineKeys(saveData) : Object.keys(saveData.heroines || {});
    if (!_snapPresetHeroKey || !hKeys.includes(_snapPresetHeroKey)) {
      _snapPresetHeroKey = hKeys[0] || '';
    }

    const row1 = document.createElement('div');
    row1.style.cssText = 'display:flex; align-items:center; flex-wrap:wrap; gap:6px;';

    const runPreset = (presetId, extraOpts = {}) => {
      const snap = captureSnapshotFromPreset(presetId, saveData, {
        fileName: typeof originalFileName === 'string' ? originalFileName : '',
        ...extraOpts
      });
      if (!snap || snap.items.length === 0) {
        const pEmpLoc = L('modal.snapshots.msg_preset_empty');
        _snapFeedbackMsg = (pEmpLoc && pEmpLoc !== 'modal.snapshots.msg_preset_empty') ? pEmpLoc : '⚠️ 目前存檔無符合該模板之可擷取欄位。';
        rerenderSelf();
        return;
      }
      upsertSnapshot(snap);
      const stErr = typeof getLastSnapshotStorageError === 'function' ? getLastSnapshotStorageError() : null;
      if (stErr && typeof notifyStorageWriteFailure === 'function') {
        notifyStorageWriteFailure(stErr.message);
      } else {
        const pOkLoc = L('modal.snapshots.msg_created', { name: snap.name, n: snap.items.length });
        _snapFeedbackMsg = (pOkLoc && pOkLoc !== 'modal.snapshots.msg_created') ? pOkLoc : `✓ 已建立快照「${snap.name}」（共 ${snap.items.length} 項）。`;
      }
      if (typeof updateSnapshotsBtnBadge === 'function') updateSnapshotsBtnBadge();
      rerenderSelf();
    };

    const mkPBtn = (label, onClick) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'small-btn secondary';
      b.textContent = label;
      b.onclick = onClick;
      return b;
    };

    const pResLoc = L('modal.snapshots.preset_pc_res');
    const pItmLoc = L('modal.snapshots.preset_pc_items');
    const pFertLoc = L('modal.snapshots.preset_all_fert');
    row1.append(
      mkPBtn((pResLoc && pResLoc !== 'modal.snapshots.preset_pc_res') ? pResLoc : '💰 主角資源（AP／體力／金錢／保險套）', () => runPreset('pc_resources')),
      mkPBtn((pItmLoc && pItmLoc !== 'modal.snapshots.preset_pc_items') ? pItmLoc : '🎒 主角持有道具（非零項）', () => runPreset('pc_items')),
      mkPBtn((pFertLoc && pFertLoc !== 'modal.snapshots.preset_all_fert') ? pFertLoc : '🤰 全女角受孕難易度', () => runPreset('all_hero_fertility'))
    );
    drawer.appendChild(row1);

    if (hKeys.length > 0) {
      const row2 = document.createElement('div');
      row2.style.cssText = 'display:flex; align-items:center; flex-wrap:wrap; gap:6px;';
      const hSel = document.createElement('select');
      hSel.className = 'w-sel-auto';
      hKeys.forEach(hk => {
        const o = document.createElement('option');
        o.value = hk;
        o.textContent = `🎀 ${getHeroineName(hk, true)}`;
        if (hk === _snapPresetHeroKey) o.selected = true;
        hSel.appendChild(o);
      });
      hSel.onchange = (e) => { _snapPresetHeroKey = e.target.value; };
      row2.append(
        hSel,
        mkPBtn((() => { const v = L('modal.snapshots.preset_hero_pre'); return (v && v !== 'modal.snapshots.preset_hero_pre') ? v : '🎀 擷取該女角互動前狀態'; })(), () => runPreset('hero_pre_sex', { hKey: _snapPresetHeroKey }))
      );
      drawer.appendChild(row2);
    }
    wrap.appendChild(drawer);
  }

  // --- 順序提示與即時回饋 ---
  const orderHint = document.createElement('div');
  orderHint.className = 'hint';
  orderHint.style.marginBottom = '0';
  const ohLoc = L('modal.snapshots.order_hint');
  orderHint.textContent = (ohLoc && ohLoc !== 'modal.snapshots.order_hint')
    ? ohLoc
    : '💡 勾選多組或啟用自動套用時，將依清單「由上而下」依序套用（下方優先覆蓋上方）。';
  wrap.appendChild(orderHint);

  if (_snapFeedbackMsg) {
    const fbBar = document.createElement('div');
    fbBar.className = 'add-man-feedback';
    fbBar.style.marginTop = '0';
    fbBar.textContent = _snapFeedbackMsg;
    wrap.appendChild(fbBar);
  }

  // --- 快照清單 ---
  if (snaps.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'hint';
    empty.style.color = '#7f849c';
    const empLoc = L('modal.snapshots.empty');
    empty.textContent = (empLoc && empLoc !== 'modal.snapshots.empty')
      ? empLoc
      : '目前尚未建立任何數值快照。可由上方「➕ 常用模板擷取」，或於「📋 本次異動」內直接存為快照。';
    wrap.appendChild(empty);
  } else {
    const listWrap = document.createElement('div');
    listWrap.style.cssText = 'display:flex; flex-direction:column; gap:8px; max-height:52vh; overflow-y:auto; padding-right:2px;';

    const curDay = saveData ? (Number(saveData.day) || 1) : null;
    const tagOneLoc = L('modal.snapshots.tag_oneshot');
    const tagOneLbl = (tagOneLoc && tagOneLoc !== 'modal.snapshots.tag_oneshot') ? tagOneLoc : '1× 一次性';
    const tagAutoLoc = L('modal.snapshots.tag_auto');
    const tagAutoLbl = (tagAutoLoc && tagAutoLoc !== 'modal.snapshots.tag_auto') ? tagAutoLoc : '⚡ 自動';
    const pickBtnLoc = L('modal.snapshots.btn_pick_apply');
    const pickBtnLbl = (pickBtnLoc && pickBtnLoc !== 'modal.snapshots.btn_pick_apply') ? pickBtnLoc : '🔎 預覽／挑項套用';

    snaps.forEach((snap, idx) => {
      const card = document.createElement('div');
      card.className = 'card';
      card.style.cssText = `background:#11111b; border:1px solid ${snap.autoApply ? '#89b4fa88' : '#313244'}; padding:9px 12px; display:flex; flex-direction:column; gap:6px;`;

      const mainRow = document.createElement('div');
      mainRow.style.cssText = 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;';

      const leftSide = document.createElement('div');
      leftSide.style.cssText = 'display:flex; align-items:center; flex-wrap:wrap; gap:7px; flex:1; min-width:220px;';

      const chk = document.createElement('input');
      chk.type = 'checkbox';
      chk.checked = _selectedSnapshotIds.has(snap.id);
      chk.onchange = (e) => {
        if (e.target.checked) _selectedSnapshotIds.add(snap.id);
        else _selectedSnapshotIds.delete(snap.id);
        rerenderSelf();
      };
      leftSide.appendChild(chk);

      const upBtn = document.createElement('button');
      upBtn.type = 'button';
      upBtn.className = 'small-btn secondary';
      upBtn.style.padding = '2px 6px';
      upBtn.textContent = '▲';
      upBtn.disabled = idx === 0;
      upBtn.onclick = () => {
        if (moveSnapshotOrder(snap.id, -1)) {
          const stErr = typeof getLastSnapshotStorageError === 'function' ? getLastSnapshotStorageError() : null;
          if (stErr && typeof notifyStorageWriteFailure === 'function') notifyStorageWriteFailure(stErr.message);
          rerenderSelf();
        }
      };

      const dnBtn = document.createElement('button');
      dnBtn.type = 'button';
      dnBtn.className = 'small-btn secondary';
      dnBtn.style.padding = '2px 6px';
      dnBtn.textContent = '▼';
      dnBtn.disabled = idx === snaps.length - 1;
      dnBtn.onclick = () => {
        if (moveSnapshotOrder(snap.id, 1)) {
          const stErr = typeof getLastSnapshotStorageError === 'function' ? getLastSnapshotStorageError() : null;
          if (stErr && typeof notifyStorageWriteFailure === 'function') notifyStorageWriteFailure(stErr.message);
          rerenderSelf();
        }
      };
      leftSide.append(upBtn, dnBtn);

      const nameEl = document.createElement('strong');
      nameEl.style.color = '#cdd6f4';
      nameEl.textContent = snap.name;
      leftSide.appendChild(nameEl);

      const cntLoc = L('modal.snapshots.tag_items', { n: snap.items.length });
      const cntTag = document.createElement('span');
      cntTag.className = 'mini-tag info';
      cntTag.textContent = (cntLoc && cntLoc !== 'modal.snapshots.tag_items') ? cntLoc : `${snap.items.length} 項`;
      leftSide.appendChild(cntTag);

      if (snap.oneShot) {
        const oneTag = document.createElement('span');
        oneTag.className = 'mini-tag warn';
        oneTag.textContent = snap.appliedCount > 0 ? `${tagOneLbl} (${snap.appliedCount})` : tagOneLbl;
        leftSide.appendChild(oneTag);
      } else if (snap.appliedCount > 0) {
        const runTag = document.createElement('span');
        runTag.className = 'mini-tag';
        runTag.textContent = `×${snap.appliedCount}`;
        leftSide.appendChild(runTag);
      }

      if (snap.sourceHint && (snap.sourceHint.fileName || snap.sourceHint.day !== null)) {
        const srcTag = document.createElement('span');
        srcTag.className = 'mini-tag';
        const parts = [];
        if (snap.sourceHint.fileName) parts.push(snap.sourceHint.fileName);
        if (snap.sourceHint.day !== null) parts.push(`Day ${snap.sourceHint.day}`);
        srcTag.textContent = parts.join(' · ');
        leftSide.appendChild(srcTag);

        if (curDay !== null && snap.sourceHint.day !== null && Math.abs(curDay - snap.sourceHint.day) >= 5) {
          const gap = Math.abs(curDay - snap.sourceHint.day);
          const gapTag = document.createElement('span');
          gapTag.className = 'mini-tag warn';
          gapTag.textContent = `⚠️ ±${gap}d`;
          const gapLoc = L('modal.snapshots.day_gap_warn', { srcDay: snap.sourceHint.day, curDay, gap });
          gapTag.title = (gapLoc && gapLoc !== 'modal.snapshots.day_gap_warn')
            ? gapLoc
            : `⚠️ 快照來源為 Day ${snap.sourceHint.day}，與目前存檔 Day ${curDay} 相差 ${gap} 天，請確認是否套用。`;
          leftSide.appendChild(gapTag);
        }
      }

      mainRow.appendChild(leftSide);

      const rightSide = document.createElement('div');
      rightSide.style.cssText = 'display:flex; align-items:center; flex-wrap:wrap; gap:6px;';

      const autoToggleBtn = document.createElement('button');
      autoToggleBtn.type = 'button';
      autoToggleBtn.className = `small-btn ${snap.autoApply ? 'info-btn' : 'secondary'}`;
      autoToggleBtn.textContent = tagAutoLbl;
      autoToggleBtn.onclick = () => {
        upsertSnapshot({ ...snap, autoApply: !snap.autoApply });
        const stErr = typeof getLastSnapshotStorageError === 'function' ? getLastSnapshotStorageError() : null;
        if (stErr && typeof notifyStorageWriteFailure === 'function') notifyStorageWriteFailure(stErr.message);
        if (typeof updateSnapshotsBtnBadge === 'function') updateSnapshotsBtnBadge();
        rerenderSelf();
      };

      const pickBtn = document.createElement('button');
      pickBtn.type = 'button';
      pickBtn.className = 'small-btn secondary';
      pickBtn.textContent = pickBtnLbl;
      pickBtn.disabled = !saveData || snap.items.length === 0;
      pickBtn.onclick = () => openSnapshotPickApplyModal(snap.id);

      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'small-btn secondary';
      const edLoc = L('photos.item.btn_edit');
      editBtn.textContent = (edLoc && edLoc !== 'photos.item.btn_edit') ? edLoc : '✏️ 編輯';
      editBtn.onclick = () => openSnapshotEditorModal(snap.id);

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'danger-btn';
      delBtn.textContent = L('common.btn_delete');
      delBtn.onclick = async () => {
        if (!(await showConfirmDialog(L('bp.del_confirm', { name: snap.name }), { danger: true }))) return;
        deleteSnapshot(snap.id);
        const stErr = typeof getLastSnapshotStorageError === 'function' ? getLastSnapshotStorageError() : null;
        if (stErr && typeof notifyStorageWriteFailure === 'function') notifyStorageWriteFailure(stErr.message);
        _selectedSnapshotIds.delete(snap.id);
        if (typeof updateSnapshotsBtnBadge === 'function') updateSnapshotsBtnBadge();
        rerenderSelf();
      };

      rightSide.append(autoToggleBtn, pickBtn, editBtn, delBtn);
      mainRow.appendChild(rightSide);
      card.appendChild(mainRow);

      if (snap.note) {
        const noteLine = document.createElement('div');
        noteLine.style.cssText = 'font-size:0.78em; color:#a6adc8; padding-left:24px;';
        noteLine.textContent = snap.note;
        card.appendChild(noteLine);
      }

      listWrap.appendChild(card);
    });

    wrap.appendChild(listWrap);
  }

  // --- 底部批次操作列 ---
  const footer = document.createElement('div');
  footer.className = 'changes-footer';

  const applyCheckedBtn = document.createElement('button');
  applyCheckedBtn.type = 'button';
  applyCheckedBtn.className = 'small-btn green-btn';
  const pickedSnaps = snaps.filter(s => _selectedSnapshotIds.has(s.id));
  const acLoc = L('modal.snapshots.btn_apply_checked', { n: pickedSnaps.length });
  applyCheckedBtn.textContent = (acLoc && acLoc !== 'modal.snapshots.btn_apply_checked')
    ? acLoc
    : `▶ 依序套用已勾選快照 (${pickedSnaps.length})`;
  applyCheckedBtn.disabled = !saveData || pickedSnaps.length === 0;
  applyCheckedBtn.onclick = () => {
    if (!saveData || pickedSnaps.length === 0) return;
    const res = applySnapshotsToSave(saveData, pickedSnaps, { initRoot: initialSaveData });
    let skNote = '';
    if (res.skippedCount > 0) {
      const skL = L('app.snap_banner.skipped_note', { n: res.skippedCount });
      skNote = (skL && skL !== 'app.snap_banner.skipped_note') ? skL : `，略過 ${res.skippedCount} 項`;
    }
    const apMultiLoc = L('modal.snapshots.msg_applied_multi', { snaps: pickedSnaps.length, applied: res.appliedCount, skippedNote: skNote });
    _snapFeedbackMsg = (apMultiLoc && apMultiLoc !== 'modal.snapshots.msg_applied_multi')
      ? apMultiLoc
      : `✓ 已套用 ${pickedSnaps.length} 組快照（更新 ${res.appliedCount} 項${skNote}）。`;
    if (typeof updateSnapshotsBtnBadge === 'function') updateSnapshotsBtnBadge();
    notifyDataChanged();
  };

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'small-btn secondary';
  closeBtn.textContent = L('common.close');
  closeBtn.onclick = () => { if (typeof closeModal === 'function') closeModal(); };

  footer.append(applyCheckedBtn, closeBtn);
  wrap.appendChild(footer);
  body.appendChild(wrap);
}

// ------------------------------------------
// 3) 挑項預覽與套用子彈窗：openSnapshotPickApplyModal(snapId)
// ------------------------------------------
function openSnapshotPickApplyModal(snapId) {
  if (!saveData || !snapId) return;
  const initSnap = loadSnapshots().find(s => s.id === snapId);
  if (!initSnap) return;

  const pickedItemIds = new Set();
  const initPreview = previewSnapshotsApplication(saveData, [initSnap]);
  initPreview.entries.forEach(en => {
    if (en.status === 'apply') pickedItemIds.add(en.itemId);
  });

  const titleLoc = L('modal.snapshots.pick_title', { name: initSnap.name });
  const title = (titleLoc && titleLoc !== 'modal.snapshots.pick_title')
    ? titleLoc
    : `🔎 預覽與挑項套用：${initSnap.name}`;

  openModal(title, (modalBody) => {
    const snap = loadSnapshots().find(s => s.id === snapId);
    if (!snap || !saveData) {
      if (typeof closeModal === 'function') closeModal();
      return;
    }
    const preview = previewSnapshotsApplication(saveData, [snap]);
    const rerenderSelf = () => {
      if (typeof activeModalRenderer === 'function' && activeModalRenderer) activeModalRenderer();
    };

    const wrap = document.createElement('div');
    wrap.className = 'snapshots-modal-body';
    wrap.style.cssText = 'display:flex; flex-direction:column; gap:10px;';

    if (preview.dayGapWarnings.length > 0) {
      const gw = preview.dayGapWarnings[0];
      const warnBar = document.createElement('div');
      warnBar.className = 'hint';
      warnBar.style.cssText = 'border-left:3px solid #f9e2af; color:#f9e2af; margin-bottom:0;';
      const gwLoc = L('modal.snapshots.day_gap_warn', { srcDay: gw.srcDay, curDay: gw.curDay, gap: gw.gap });
      warnBar.textContent = (gwLoc && gwLoc !== 'modal.snapshots.day_gap_warn')
        ? gwLoc
        : `⚠️ 快照來源為 Day ${gw.srcDay}，與目前存檔 Day ${gw.curDay} 相差 ${gw.gap} 天，請確認是否套用。`;
      wrap.appendChild(warnBar);
    }

    const bar = document.createElement('div');
    bar.style.cssText = 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;';
    const statSpan = document.createElement('span');
    statSpan.style.cssText = 'font-size:0.84em; color:#89dceb;';
    const pStatLoc = L('modal.snapshots.pick_summary', { apply: preview.applyCount, same: preview.sameCount, skip: preview.skipCount });
    statSpan.textContent = (pStatLoc && pStatLoc !== 'modal.snapshots.pick_summary')
      ? pStatLoc
      : `將更新 ${preview.applyCount} 項 · 已相同 ${preview.sameCount} 項 · 缺對象略過 ${preview.skipCount} 項`;

    const selBtns = document.createElement('div');
    selBtns.style.cssText = 'display:flex; gap:6px; flex-wrap:wrap;';
    const selAllBtn = document.createElement('button');
    selAllBtn.type = 'button';
    selAllBtn.className = 'small-btn secondary';
    const selUpdLoc = L('modal.snapshots.btn_sel_updates');
    selAllBtn.textContent = (selUpdLoc && selUpdLoc !== 'modal.snapshots.btn_sel_updates') ? selUpdLoc : '☑ 全選將更新項';
    selAllBtn.onclick = () => {
      preview.entries.forEach(en => { if (en.status === 'apply') pickedItemIds.add(en.itemId); });
      rerenderSelf();
    };
    const clrAllBtn = document.createElement('button');
    clrAllBtn.type = 'button';
    clrAllBtn.className = 'small-btn secondary';
    const unselLoc = L('photos.item.btn_unsel_filtered');
    clrAllBtn.textContent = (unselLoc && unselLoc !== 'photos.item.btn_unsel_filtered') ? unselLoc : '☐ 取消全選';
    clrAllBtn.onclick = () => {
      pickedItemIds.clear();
      rerenderSelf();
    };
    selBtns.append(selAllBtn, clrAllBtn);
    bar.append(statSpan, selBtns);
    wrap.appendChild(bar);

    const tblWrap = document.createElement('div');
    tblWrap.className = 'compare-wrap';
    tblWrap.style.cssText = 'padding:8px; max-height:52vh; overflow-y:auto;';
    const tbl = document.createElement('table');
    tbl.className = 'rel-table';
    const thFieldLoc = L('modal.snapshots.th_field');
    const thDiffLoc = L('modal.snapshots.th_diff');
    const thStLoc = L('modal.snapshots.th_status');
    tbl.innerHTML = `<thead><tr><th style="width:36px;"></th><th>${escapeHtml((thFieldLoc && thFieldLoc !== 'modal.snapshots.th_field') ? thFieldLoc : '欄位名稱')}</th><th>${escapeHtml((thDiffLoc && thDiffLoc !== 'modal.snapshots.th_diff') ? thDiffLoc : '目前值 ➔ 快照值')}</th><th>${escapeHtml((thStLoc && thStLoc !== 'modal.snapshots.th_status') ? thStLoc : '狀態')}</th></tr></thead>`;
    const tbody = document.createElement('tbody');

    preview.entries.forEach(en => {
      const tr = document.createElement('tr');

      const tdChk = document.createElement('td');
      const chk = document.createElement('input');
      chk.type = 'checkbox';
      chk.disabled = en.status === 'skip_missing_parent';
      chk.checked = !chk.disabled && pickedItemIds.has(en.itemId);
      chk.onchange = (e) => {
        if (e.target.checked) pickedItemIds.add(en.itemId);
        else pickedItemIds.delete(en.itemId);
        rerenderSelf();
      };
      tdChk.appendChild(chk);

      const tdLbl = document.createElement('td');
      tdLbl.style.textAlign = 'left';
      const lDiv = document.createElement('div');
      lDiv.style.fontWeight = '600';
      lDiv.textContent = en.label;
      const pCode = document.createElement('code');
      pCode.style.cssText = 'font-size:0.8em; color:#7f849c;';
      pCode.textContent = en.path;
      tdLbl.append(lDiv, pCode);

      const tdVal = document.createElement('td');
      const oldS = document.createElement('span');
      oldS.className = 'changes-val-old';
      oldS.textContent = _fmtSnapVal(en.curVal);
      const arrS = document.createElement('span');
      arrS.textContent = ' ➔ ';
      const newS = document.createElement('span');
      newS.className = 'changes-val-new';
      const delValLoc = L('modal.changes.val_deleted');
      newS.textContent = en.op === 'delete' ? ((delValLoc && delValLoc !== 'modal.changes.val_deleted') ? delValLoc : '(已刪除)') : _fmtSnapVal(en.nextVal);
      tdVal.append(oldS, arrS, newS);

      const tdSt = document.createElement('td');
      const stTag = document.createElement('span');
      if (en.status === 'apply') {
        stTag.className = 'mini-tag info';
        const stAppLoc = L('modal.snapshots.st_apply');
        stTag.textContent = (stAppLoc && stAppLoc !== 'modal.snapshots.st_apply') ? stAppLoc : '將更新';
      } else if (en.status === 'same') {
        stTag.className = 'mini-tag';
        const stSameLoc = L('modal.snapshots.st_same');
        stTag.textContent = (stSameLoc && stSameLoc !== 'modal.snapshots.st_same') ? stSameLoc : '已相同';
      } else {
        stTag.className = 'mini-tag warn';
        const stSkipLoc = L('modal.snapshots.st_skip');
        stTag.textContent = (stSkipLoc && stSkipLoc !== 'modal.snapshots.st_skip') ? stSkipLoc : '⚠️ 缺對象略過';
      }
      tdSt.appendChild(stTag);

      tr.append(tdChk, tdLbl, tdVal, tdSt);
      tbody.appendChild(tr);
    });
    tbl.appendChild(tbody);
    tblWrap.appendChild(tbl);
    wrap.appendChild(tblWrap);

    const activeCount = preview.entries.filter(en => en.status !== 'skip_missing_parent' && pickedItemIds.has(en.itemId)).length;
    const footer = document.createElement('div');
    footer.className = 'changes-footer';

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'small-btn secondary';
    closeBtn.textContent = L('common.close');
    closeBtn.onclick = () => { if (typeof closeModal === 'function') closeModal(); };

    const applyBtn = document.createElement('button');
    applyBtn.type = 'button';
    applyBtn.className = 'small-btn green-btn';
    applyBtn.disabled = activeCount === 0;
    const apPickLoc = L('modal.snapshots.btn_apply_items', { n: activeCount });
    applyBtn.textContent = (apPickLoc && apPickLoc !== 'modal.snapshots.btn_apply_items') ? apPickLoc : `▶ 套用已勾選項目 (${activeCount})`;
    applyBtn.onclick = () => {
      const pickMap = new Map([[snap.id, new Set(pickedItemIds)]]);
      const res = applySnapshotsToSave(saveData, [snap], { enabledItemIdMap: pickMap, initRoot: initialSaveData });
      let skNote = '';
      if (res.skippedCount > 0) {
        const skL = L('app.snap_banner.skipped_note', { n: res.skippedCount });
        skNote = (skL && skL !== 'app.snap_banner.skipped_note') ? skL : `，略過 ${res.skippedCount} 項`;
      }
      const apOneLoc = L('modal.snapshots.msg_applied_one', { name: snap.name, applied: res.appliedCount, skippedNote: skNote });
      _snapFeedbackMsg = (apOneLoc && apOneLoc !== 'modal.snapshots.msg_applied_one') ? apOneLoc : `✓ 已套用「${snap.name}」（更新 ${res.appliedCount} 項${skNote}）。`;
      if (typeof updateSnapshotsBtnBadge === 'function') updateSnapshotsBtnBadge();
      if (typeof closeModal === 'function') closeModal();
      notifyDataChanged();
    };

    footer.append(closeBtn, applyBtn);
    wrap.appendChild(footer);
    modalBody.appendChild(wrap);
  });
}

// ------------------------------------------
// 4) 編輯／空白新增子彈窗：openSnapshotEditorModal(snapId = null)
// ------------------------------------------
function openSnapshotEditorModal(snapId = null) {
  const existing = snapId ? loadSnapshots().find(s => s.id === snapId) : null;
  const draft = existing
    ? structuredClone(existing)
    : {
        id: `snap_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        name: '',
        note: '',
        sourceHint: saveData ? { fileName: typeof originalFileName === 'string' ? originalFileName : '', day: Number(saveData.day) || 1 } : null,
        autoApply: false,
        oneShot: false,
        appliedCount: 0,
        createdAt: '',
        items: []
      };

  const titleLoc = existing
    ? L('modal.snapshots.edit_title', { name: existing.name })
    : L('modal.snapshots.edit_title_new');
  const titleKey = existing ? 'modal.snapshots.edit_title' : 'modal.snapshots.edit_title_new';
  const title = (titleLoc && titleLoc !== titleKey)
    ? titleLoc
    : (existing ? `✏️ 編輯數值快照：${existing.name}` : '➕ 新增數值快照');

  let pathErrMsg = '';
  let manualPathVal = '';
  let manualRawVal = '';

  const parseLooseVal = (raw) => {
    const s = String(raw ?? '').trim();
    if (s === '') return '';
    if (s === 'true') return true;
    if (s === 'false') return false;
    if (s === 'null') return null;
    if (/^-?\d+(\.\d+)?$/.test(s)) return Number(s);
    if ((s.startsWith('[') && s.endsWith(']')) || (s.startsWith('{') && s.endsWith('}'))) {
      try { return JSON.parse(s); } catch (_) {}
    }
    return s;
  };

  openModal(title, (modalBody) => {
    const rerenderSelf = () => {
      if (typeof activeModalRenderer === 'function' && activeModalRenderer) activeModalRenderer();
    };

    const wrap = document.createElement('div');
    wrap.className = 'snapshots-modal-body';
    wrap.style.cssText = 'display:flex; flex-direction:column; gap:10px;';

    const metaCard = document.createElement('div');
    metaCard.className = 'card';
    metaCard.style.cssText = 'background:#11111b; padding:10px 12px; display:flex; flex-direction:column; gap:8px;';

    const nameRow = document.createElement('div');
    nameRow.className = 'field';
    const nLbl = document.createElement('label');
    const nLblLoc = L('modal.snapshots.lbl_name');
    nLbl.textContent = (nLblLoc && nLblLoc !== 'modal.snapshots.lbl_name') ? nLblLoc : '快照名稱';
    const nInp = document.createElement('input');
    nInp.type = 'text';
    nInp.style.width = 'clamp(220px, 24em, 420px)';
    nInp.value = draft.name;
    const nPhLoc = L('modal.snapshots.ph_name');
    nInp.placeholder = (nPhLoc && nPhLoc !== 'modal.snapshots.ph_name') ? nPhLoc : '例如：測試開局體力與 AP';
    nInp.oninput = (e) => { draft.name = e.target.value; };
    nameRow.append(nLbl, nInp);

    const noteRow = document.createElement('div');
    noteRow.className = 'field';
    const ntLbl = document.createElement('label');
    const ntLblLoc = L('modal.snapshots.lbl_note');
    ntLbl.textContent = (ntLblLoc && ntLblLoc !== 'modal.snapshots.lbl_note') ? ntLblLoc : '備註說明';
    const ntInp = document.createElement('input');
    ntInp.type = 'text';
    ntInp.style.width = 'clamp(220px, 24em, 420px)';
    ntInp.value = draft.note;
    const ntPhLoc = L('modal.snapshots.ph_note');
    ntInp.placeholder = (ntPhLoc && ntPhLoc !== 'modal.snapshots.ph_note') ? ntPhLoc : '選填備註…';
    ntInp.oninput = (e) => { draft.note = e.target.value; };
    noteRow.append(ntLbl, ntInp);

    const flagsRow = document.createElement('div');
    flagsRow.style.cssText = 'display:flex; flex-wrap:wrap; gap:14px; font-size:0.84em;';
    const mkFlag = (txt, checked, onChg) => {
      const lb = document.createElement('label');
      lb.style.cssText = 'display:inline-flex; align-items:center; gap:6px; cursor:pointer; user-select:none;';
      const c = document.createElement('input');
      c.type = 'checkbox';
      c.checked = Boolean(checked);
      c.onchange = (e) => onChg(e.target.checked);
      const sp = document.createElement('span');
      sp.textContent = txt;
      lb.append(c, sp);
      return lb;
    };
    const fAutoLoc = L('modal.snapshots.flag_auto');
    const fOneLoc = L('modal.snapshots.flag_oneshot');
    flagsRow.append(
      mkFlag((fAutoLoc && fAutoLoc !== 'modal.snapshots.flag_auto') ? fAutoLoc : '⚡ 讀檔自動套用', draft.autoApply, v => { draft.autoApply = v; }),
      mkFlag((fOneLoc && fOneLoc !== 'modal.snapshots.flag_oneshot') ? fOneLoc : '1× 一次性（成功套用後自動關閉）', draft.oneShot, v => { draft.oneShot = v; })
    );
    metaCard.append(nameRow, noteRow, flagsRow);
    wrap.appendChild(metaCard);

    const itemsCard = document.createElement('div');
    itemsCard.className = 'card';
    itemsCard.style.cssText = 'background:#11111b; padding:10px 12px; display:flex; flex-direction:column; gap:8px;';

    const iHead = document.createElement('div');
    iHead.style.cssText = 'font-size:0.86em; font-weight:bold; color:#fab387;';
    const iHeadLoc = L('modal.snapshots.items_head', { n: draft.items.length });
    iHead.textContent = (iHeadLoc && iHeadLoc !== 'modal.snapshots.items_head') ? iHeadLoc : `快照欄位清單（共 ${draft.items.length} 項）`;
    itemsCard.appendChild(iHead);

    if (draft.items.length > 0) {
      const listBox = document.createElement('div');
      listBox.style.cssText = 'display:flex; flex-direction:column; gap:6px; max-height:30vh; overflow-y:auto;';
      draft.items.forEach((it, idx) => {
        const row = document.createElement('div');
        row.style.cssText = 'display:flex; align-items:center; flex-wrap:wrap; gap:6px; background:#181825; border:1px solid #313244; border-radius:6px; padding:6px 8px; font-size:0.82em;';

        const enChk = document.createElement('input');
        enChk.type = 'checkbox';
        enChk.checked = it.enabled !== false;
        enChk.onchange = (e) => { it.enabled = e.target.checked; };

        const info = document.createElement('div');
        info.style.cssText = 'flex:1 1 200px; min-width:150px;';
        const lSpan = document.createElement('div');
        lSpan.textContent = it.label || it.path;
        const pCode = document.createElement('code');
        pCode.style.cssText = 'font-size:0.82em; color:#7f849c;';
        pCode.textContent = it.path;
        info.append(lSpan, pCode);

        const opSel = document.createElement('select');
        opSel.className = 'w-num-md';
        const opSetLoc = L('modal.snapshots.op_set');
        const opDelLoc = L('modal.snapshots.op_delete');
        [['set', (opSetLoc && opSetLoc !== 'modal.snapshots.op_set') ? opSetLoc : '設為 (set)'], ['delete', (opDelLoc && opDelLoc !== 'modal.snapshots.op_delete') ? opDelLoc : '刪除鍵 (delete)']].forEach(([v, txt]) => {
          const o = document.createElement('option');
          o.value = v;
          o.textContent = txt;
          if (it.op === v) o.selected = true;
          opSel.appendChild(o);
        });
        opSel.onchange = (e) => {
          it.op = e.target.value;
          if (it.op === 'delete') it.value = null;
          rerenderSelf();
        };

        const valInp = document.createElement('input');
        valInp.type = 'text';
        valInp.style.width = 'clamp(110px, 11em, 180px)';
        valInp.disabled = it.op === 'delete';
        valInp.value = it.op === 'delete' ? '' : (typeof it.value === 'object' && it.value !== null ? JSON.stringify(it.value) : String(it.value ?? ''));
        valInp.onchange = (e) => { it.value = parseLooseVal(e.target.value); };

        const rmBtn = document.createElement('button');
        rmBtn.type = 'button';
        rmBtn.className = 'danger-btn';
        rmBtn.textContent = '✕';
        rmBtn.onclick = () => {
          draft.items.splice(idx, 1);
          rerenderSelf();
        };

        row.append(enChk, info, opSel, valInp, rmBtn);
        listBox.appendChild(row);
      });
      itemsCard.appendChild(listBox);
    }

    const addBox = document.createElement('div');
    addBox.style.cssText = 'display:flex; flex-direction:column; gap:6px; padding-top:8px; border-top:1px dashed #313244;';

    const quickRow = document.createElement('div');
    quickRow.style.cssText = 'display:flex; align-items:center; flex-wrap:wrap; gap:6px;';
    const qSel = document.createElement('select');
    qSel.className = 'w-sel-lg';
    const qPhLoc = L('modal.snapshots.quick_pick_ph');
    const pcLbl = L('common.pc_default');
    const qOpts = [
      ['', (qPhLoc && qPhLoc !== 'modal.snapshots.quick_pick_ph') ? qPhLoc : '-- 下拉快速挑選常用安全欄位 --'],
      ['ap', `${pcLbl} · ${L('stat.ap')} (ap)`],
      ['pc.stamina', `${pcLbl} · ${L('stat.stamina')} (pc.stamina)`],
      ['pc.stamina_max', `${pcLbl} · ${L('stat.stamina_max')} (pc.stamina_max)`],
      ['pc.money', `${pcLbl} · ${L('stat.money')} (pc.money)`],
      ['pc.condoms', `${pcLbl} · ${L('stat.condoms')} (pc.condoms)`],
      ['rules.difficulty', `${L('system.rules.difficulty')} (rules.difficulty)`],
      ['rules.orb_days', `${L('system.rules.orb_days')} (rules.orb_days)`]
    ];
    qOpts.forEach(([v, txt]) => {
      const o = document.createElement('option');
      o.value = v;
      o.textContent = txt;
      qSel.appendChild(o);
    });
    qSel.onchange = (e) => {
      const pStr = e.target.value;
      if (!pStr) return;
      manualPathVal = pStr;
      if (saveData) {
        const pRes = parseSnapshotPathTokens(pStr);
        if (pRes.ok) {
          let cur = saveData;
          for (const tk of pRes.tokens) cur = (cur && typeof cur === 'object') ? cur[tk] : undefined;
          if (cur !== undefined) manualRawVal = typeof cur === 'object' ? JSON.stringify(cur) : String(cur);
        }
      }
      pathErrMsg = '';
      rerenderSelf();
    };
    quickRow.appendChild(qSel);
    addBox.appendChild(quickRow);

    const manRow = document.createElement('div');
    manRow.style.cssText = 'display:flex; align-items:center; flex-wrap:wrap; gap:6px;';
    const pInp = document.createElement('input');
    pInp.type = 'text';
    pInp.style.cssText = 'flex:1 1 200px; min-width:160px;';
    const pPhLoc = L('modal.snapshots.ph_path');
    pInp.placeholder = (pPhLoc && pPhLoc !== 'modal.snapshots.ph_path') ? pPhLoc : '鍵名路徑（例：heroines.reimu.self.drunk）';
    pInp.value = manualPathVal;
    pInp.oninput = (e) => { manualPathVal = e.target.value; };

    const vInp = document.createElement('input');
    vInp.type = 'text';
    vInp.style.cssText = 'width:clamp(110px, 10em, 170px);';
    const vPhLoc = L('modal.snapshots.ph_val');
    vInp.placeholder = (vPhLoc && vPhLoc !== 'modal.snapshots.ph_val') ? vPhLoc : '目標值（例：0 / high）';
    vInp.value = manualRawVal;
    vInp.oninput = (e) => { manualRawVal = e.target.value; };

    const addItemBtn = document.createElement('button');
    addItemBtn.type = 'button';
    addItemBtn.className = 'small-btn secondary';
    const addItLoc = L('modal.snapshots.btn_add_item');
    addItemBtn.textContent = (addItLoc && addItLoc !== 'modal.snapshots.btn_add_item') ? addItLoc : '➕ 加入欄位';
    addItemBtn.onclick = () => {
      const pRes = parseSnapshotPathTokens(manualPathVal);
      if (!pRes.ok) {
        const hcErrLoc = L('modal.snapshots.err_high_coupling');
        const invErrLoc = L('modal.snapshots.err_invalid_path');
        pathErrMsg = pRes.reason === 'high_coupling'
          ? ((hcErrLoc && hcErrLoc !== 'modal.snapshots.err_high_coupling') ? hcErrLoc : '⚠️ 該路徑屬高耦合複合結構（如懷孕／親密紀錄），禁止納入數值快照。')
          : ((invErrLoc && invErrLoc !== 'modal.snapshots.err_invalid_path') ? invErrLoc : '⚠️ 鍵名路徑格式不合法或包含禁止鍵名。');
        rerenderSelf();
        return;
      }
      const pStr = pRes.tokens.join('.');
      const lbl = (saveData && typeof translateSessionChangeLabel === 'function')
        ? translateSessionChangeLabel(pRes.tokens, saveData, saveData)
        : pStr;
      draft.items.push({
        id: `it_${Date.now()}_${draft.items.length + 1}`,
        path: pStr,
        tokens: pRes.tokens,
        op: 'set',
        value: parseLooseVal(manualRawVal),
        enabled: true,
        label: lbl
      });
      manualPathVal = '';
      manualRawVal = '';
      pathErrMsg = '';
      rerenderSelf();
    };
    manRow.append(pInp, vInp, addItemBtn);
    addBox.appendChild(manRow);

    if (pathErrMsg) {
      const errDiv = document.createElement('div');
      errDiv.style.cssText = 'font-size:0.8em; color:#f38ba8;';
      errDiv.textContent = pathErrMsg;
      addBox.appendChild(errDiv);
    }
    itemsCard.appendChild(addBox);
    wrap.appendChild(itemsCard);

    const footer = document.createElement('div');
    footer.className = 'changes-footer';

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'small-btn secondary';
    closeBtn.textContent = L('common.close');
    closeBtn.onclick = () => { if (typeof closeModal === 'function') closeModal(); };

    const saveBtn = document.createElement('button');
    saveBtn.type = 'button';
    saveBtn.className = 'small-btn green-btn';
    const svBtnLoc = L('modal.snapshots.btn_save');
    saveBtn.textContent = (svBtnLoc && svBtnLoc !== 'modal.snapshots.btn_save') ? svBtnLoc : '💾 儲存快照';
    saveBtn.onclick = () => {
      const cleanName = String(draft.name || '').trim();
      if (!cleanName) {
        const reqNameLoc = L('modal.snapshots.err_name_required');
        pathErrMsg = (reqNameLoc && reqNameLoc !== 'modal.snapshots.err_name_required') ? reqNameLoc : '⚠️ 請先輸入快照名稱。';
        rerenderSelf();
        return;
      }
      draft.name = cleanName;
      upsertSnapshot(draft);
      const stErr = typeof getLastSnapshotStorageError === 'function' ? getLastSnapshotStorageError() : null;
      if (stErr && typeof notifyStorageWriteFailure === 'function') {
        notifyStorageWriteFailure(stErr.message);
      } else {
        const svMsgLoc = L('modal.snapshots.msg_saved', { name: cleanName });
        _snapFeedbackMsg = (svMsgLoc && svMsgLoc !== 'modal.snapshots.msg_saved') ? svMsgLoc : `✓ 已儲存快照「${cleanName}」。`;
      }
      if (typeof updateSnapshotsBtnBadge === 'function') updateSnapshotsBtnBadge();
      if (typeof closeModal === 'function') closeModal();
    };

    footer.append(closeBtn, saveBtn);
    wrap.appendChild(footer);
    modalBody.appendChild(wrap);
  });
}

// ------------------------------------------
// 5) 讀檔自動套用前確認彈窗：openAutoApplyConfirmModal(...)
// ------------------------------------------
function openAutoApplyConfirmModal(pendingSnaps, onConfirm, onSkip) {
  if (!saveData || !Array.isArray(pendingSnaps) || pendingSnaps.length === 0) return;
  const titleLoc = L('modal.snapshots.confirm_title');
  const title = (titleLoc && titleLoc !== 'modal.snapshots.confirm_title')
    ? titleLoc
    : '⚡ 讀檔自動套用快照確認';

  openModal(title, (modalBody) => {
    const preview = previewSnapshotsApplication(saveData, pendingSnaps);
    const wrap = document.createElement('div');
    wrap.className = 'snapshots-modal-body';
    wrap.style.cssText = 'display:flex; flex-direction:column; gap:10px;';

    const sumHint = document.createElement('div');
    sumHint.className = 'hint';
    sumHint.style.marginBottom = '0';
    const cfSumLoc = L('modal.snapshots.confirm_summary', { snaps: pendingSnaps.length, apply: preview.applyCount, same: preview.sameCount, skip: preview.skipCount });
    sumHint.textContent = (cfSumLoc && cfSumLoc !== 'modal.snapshots.confirm_summary')
      ? cfSumLoc
      : `即將依序套用 ${pendingSnaps.length} 組自動快照：預計更新 ${preview.applyCount} 項、已相同 ${preview.sameCount} 項、缺對象略過 ${preview.skipCount} 項。`;
    wrap.appendChild(sumHint);

    if (preview.dayGapWarnings.length > 0) {
      preview.dayGapWarnings.forEach(gw => {
        const w = document.createElement('div');
        w.className = 'hint';
        w.style.cssText = 'border-left:3px solid #f9e2af; color:#f9e2af; margin-bottom:0;';
        const gwLoc = L('modal.snapshots.day_gap_warn', { srcDay: gw.srcDay, curDay: gw.curDay, gap: gw.gap });
        w.textContent = `${gw.snapName}：${(gwLoc && gwLoc !== 'modal.snapshots.day_gap_warn') ? gwLoc : `⚠️ 快照來源為 Day ${gw.srcDay}，與目前存檔 Day ${gw.curDay} 相差 ${gw.gap} 天，請確認是否套用。`}`;
        wrap.appendChild(w);
      });
    }

    const listBox = document.createElement('div');
    listBox.style.cssText = 'display:flex; flex-direction:column; gap:6px; max-height:42vh; overflow-y:auto;';
    pendingSnaps.forEach((s, i) => {
      const row = document.createElement('div');
      row.style.cssText = 'display:flex; justify-content:space-between; align-items:center; gap:8px; background:#11111b; border:1px solid #313244; border-radius:6px; padding:7px 10px; font-size:0.84em;';
      const left = document.createElement('span');
      left.textContent = `${i + 1}. ${s.name}`;
      const right = document.createElement('span');
      right.className = 'mini-tag info';
      const cntLoc = L('modal.snapshots.tag_items', { n: s.items.length });
      right.textContent = (cntLoc && cntLoc !== 'modal.snapshots.tag_items') ? cntLoc : `${s.items.length} 項`;
      row.append(left, right);
      listBox.appendChild(row);
    });
    wrap.appendChild(listBox);

    const footer = document.createElement('div');
    footer.className = 'changes-footer';

    const skipBtn = document.createElement('button');
    skipBtn.type = 'button';
    skipBtn.className = 'small-btn secondary';
    const skLoc = L('modal.snapshots.confirm_skip_btn');
    skipBtn.textContent = (skLoc && skLoc !== 'modal.snapshots.confirm_skip_btn') ? skLoc : '略過（維持原檔）';
    skipBtn.onclick = () => {
      if (typeof closeModal === 'function') closeModal();
      if (typeof onSkip === 'function') onSkip();
    };

    const okBtn = document.createElement('button');
    okBtn.type = 'button';
    okBtn.className = 'small-btn green-btn';
    const okLoc = L('modal.snapshots.confirm_apply_btn');
    okBtn.textContent = (okLoc && okLoc !== 'modal.snapshots.confirm_apply_btn') ? okLoc : '▶ 立即套用';
    okBtn.onclick = () => {
      if (typeof closeModal === 'function') closeModal();
      if (typeof onConfirm === 'function') onConfirm();
    };

    footer.append(skipBtn, okBtn);
    wrap.appendChild(footer);
    modalBody.appendChild(wrap);
  });
}
