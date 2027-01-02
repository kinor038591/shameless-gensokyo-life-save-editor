// === 共用彈窗層：modal_progress.js（v4.10 Batch 2：🗂️ 跨周目進度檔 progress.json 獨立管理彈窗） ===

let _progressModalActiveTab = 'achievements';
let _progressModalSearch = '';
let _progressModalLimit = 100;
let _progressNewPeakKey = '';
let _progressNewPeakVal = '';
let _progressNewCarryKey = '';
let _progressNewCarryType = 'number';
let _progressNewCarryVal = '';

if (typeof registerSessionResetHook === 'function') {
  registerSessionResetHook(() => {
    _progressModalSearch = '';
    _progressModalLimit = 100;
    _progressNewPeakKey = '';
    _progressNewPeakVal = '';
    _progressNewCarryKey = '';
    _progressNewCarryType = 'number';
    _progressNewCarryVal = '';
  });
}

function _pgL(key, fallback, vars = null) {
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

function _triggerProgressDownload() {
  if (typeof hasProgressData !== 'function' || !hasProgressData()) return;
  const st = getProgressState();
  const jsonText = serializeProgressJson(st.data);
  const blob = new Blob([jsonText], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = st.fileName || 'progress.json';
  a.click();
  URL.revokeObjectURL(url);
}

function _notifyProgressUiRefresh(isEmbedded = false) {
  if (typeof updateProgressStatusBadge === 'function') updateProgressStatusBadge();
  if (typeof currentSection !== 'undefined' && (currentSection === 'external' || currentSection === 'collection')) {
    if (typeof renderSubNav === 'function') renderSubNav();
    if (!isEmbedded && typeof renderEditor === 'function') {
      renderEditor();
    }
  }
}

function openProgressManagerModal(defaultTab = null) {
  if (defaultTab) _progressModalActiveTab = defaultTab;
  _progressModalSearch = '';
  _progressModalLimit = 100;

  openModal(_pgL('modal.progress.title', '🗂️ 跨周目進度檔 (progress.json) 管理'), (body) => {
    renderProgressManagerModalBody(body);
  });
}

function _renderProgressTopBar(wrap, ctx) {
  const { loaded, st, sum, isEmbedded, fileInput, rerenderProg } = ctx;
  const topBar = document.createElement('div');
  topBar.className = 'progress-topbar';

  const statusWrap = document.createElement('div');
  statusWrap.style.cssText = 'display:flex; align-items:center; gap:8px; flex-wrap:wrap;';
  if (loaded && sum) {
    const fnSpan = document.createElement('strong');
    fnSpan.style.color = '#cba6f7';
    fnSpan.textContent = `📄 ${st.fileName}`;
    statusWrap.appendChild(fnSpan);

    const verPill = document.createElement('span');
    verPill.className = 'ver-badge';
    verPill.textContent = `progress v${sum.version ?? '?'}`;
    statusWrap.appendChild(verPill);

    if (sum.hasChanges) {
      const dirtyPill = document.createElement('span');
      dirtyPill.className = 'mini-tag warn';
      dirtyPill.textContent = _pgL('modal.progress.badge_dirty', '已變更 {n} 項（尚未匯出）', { n: sum.changedCount });
      statusWrap.appendChild(dirtyPill);
    } else {
      const cleanPill = document.createElement('span');
      cleanPill.className = 'mini-tag info';
      cleanPill.textContent = _pgL('modal.progress.badge_clean', '與原始進度檔一致');
      statusWrap.appendChild(cleanPill);
    }
  } else {
    const emptyLbl = document.createElement('span');
    emptyLbl.style.color = 'var(--text-sub)';
    emptyLbl.textContent = _pgL('modal.progress.not_loaded', '尚未載入跨周目進度檔 (progress.json)');
    statusWrap.appendChild(emptyLbl);
  }

  const btnBar = document.createElement('div');
  btnBar.style.cssText = 'display:flex; align-items:center; gap:6px; flex-wrap:wrap;';

  const loadBtn = document.createElement('button');
  loadBtn.type = 'button';
  loadBtn.className = 'small-btn purple-btn';
  loadBtn.textContent = loaded
    ? _pgL('modal.progress.btn_reload', '📂 更換進度檔')
    : _pgL('modal.progress.btn_load', '📂 載入 progress.json');
  loadBtn.onclick = () => fileInput.click();
  btnBar.appendChild(loadBtn);

  if (loaded) {
    const exportBtn = document.createElement('button');
    exportBtn.type = 'button';
    exportBtn.className = 'small-btn green-btn';
    exportBtn.textContent = _pgL('modal.progress.btn_export', '💾 匯出 progress.json');
    exportBtn.onclick = () => _triggerProgressDownload();
    btnBar.appendChild(exportBtn);

    const revertBtn = document.createElement('button');
    revertBtn.type = 'button';
    revertBtn.className = 'small-btn secondary';
    revertBtn.textContent = _pgL('modal.progress.btn_revert', '↺ 還原變更');
    revertBtn.disabled = !sum.hasChanges;
    revertBtn.onclick = async () => {
      if (!(await showConfirmDialog(_pgL('modal.progress.confirm_revert', '確定捨棄對 progress.json 的所有修改並還原至載入時狀態嗎？'), { danger: true }))) return;
      revertProgressDataToInitial();
      rerenderProg();
    };
    btnBar.appendChild(revertBtn);

    if (!isEmbedded) {
      const jumpOrbBtn = document.createElement('button');
      jumpOrbBtn.type = 'button';
      jumpOrbBtn.className = 'small-btn info-btn';
      jumpOrbBtn.textContent = _pgL('modal.progress.btn_goto_orbs', '🔮 前往記憶寶珠頁 ({n})', { n: sum.orbsCount });
      jumpOrbBtn.onclick = () => {
        if (typeof closeAllModals === 'function') closeAllModals(true);
        if (typeof switchSection === 'function') {
          if (!saveData) {
            saveData = { heroines: {}, men: {}, pc: { name: L('common.pc_default') }, orbs: [] };
            initialSaveData = structuredClone(saveData);
            const nav = document.getElementById('mainNav');
            if (nav) nav.style.display = 'flex';
          }
          const targetSec = (typeof MAIN_SECTION_ORDER !== 'undefined' && Array.isArray(MAIN_SECTION_ORDER) && MAIN_SECTION_ORDER.includes('external'))
            ? 'external'
            : 'collection';
          switchSection(targetSec, 'orbs_mgr');
        }
      };
      btnBar.appendChild(jumpOrbBtn);
    }

    const closeFileBtn = document.createElement('button');
    closeFileBtn.type = 'button';
    closeFileBtn.className = 'small-btn danger-btn';
    closeFileBtn.textContent = _pgL('modal.progress.btn_unload', '✕ 卸載');
    closeFileBtn.onclick = async () => {
      if (sum.hasChanges && !(await showConfirmDialog(_pgL('modal.progress.confirm_unload', 'progress.json 尚有未匯出的修改，確定卸載關閉嗎？'), { danger: true }))) return;
      resetProgressDataState();
      rerenderProg();
    };
    btnBar.appendChild(closeFileBtn);
  }

  topBar.append(statusWrap, btnBar);
  wrap.appendChild(topBar);
}

function _renderProgressEmptyState(wrap, fileInput) {
  const emptyBox = document.createElement('div');
  emptyBox.className = 'card';
  emptyBox.style.cssText = 'background:#11111b; text-align:center; padding:26px 18px;';

  const title = document.createElement('div');
  title.style.cssText = 'font-size:1em; font-weight:bold; color:#cba6f7; margin-bottom:8px;';
  title.textContent = _pgL('modal.progress.empty_title', '載入遊戲存檔目錄中的 progress.json 以管理跨周目進度');

  const desc = document.createElement('div');
  desc.style.cssText = 'font-size:0.84em; color:var(--text-sub); line-height:1.65; max-width:620px; margin:0 auto 14px auto;';
  desc.textContent = _pgL(
    'modal.progress.empty_desc',
    'progress.json 獨立於單輪存檔（save_*.json），負責記錄跨周目成就、畫廊、結局、記憶寶珠、跨周目繼承與全解鎖開關（gallery_all）。可點上方按鈕載入，或直接將 progress.json 拖曳至編輯器視窗。'
  );

  const bigLoadBtn = document.createElement('button');
  bigLoadBtn.type = 'button';
  bigLoadBtn.className = 'purple-btn';
  bigLoadBtn.textContent = _pgL('modal.progress.btn_load', '📂 載入 progress.json');
  bigLoadBtn.onclick = () => fileInput.click();

  emptyBox.append(title, desc, bigLoadBtn);
  wrap.appendChild(emptyBox);
}

function _renderProgressSummaryAndUnlock(wrap, ctx) {
  const { st, sum, rerenderProg } = ctx;

  const kpiGrid = document.createElement('div');
  kpiGrid.className = 'progress-kpi-grid';
  const kpiSpecs = [
    { lbl: _pgL('modal.progress.kpi_cleared', '通關次數 (cleared)'), val: String(sum.cleared), tone: '#a6e3a1' },
    { lbl: _pgL('modal.progress.kpi_orbs', '跨周目記憶寶珠'), val: `${sum.orbsCount}`, tone: '#cba6f7' },
    { lbl: _pgL('modal.progress.kpi_achievements', '已解鎖成就'), val: `${sum.achievementsCount}`, tone: '#f9e2af' },
    { lbl: _pgL('modal.progress.kpi_gallery', '畫廊解鎖項'), val: `${sum.galleryCount}`, tone: '#f38ba8' },
    { lbl: _pgL('modal.progress.kpi_episodes', '角色章節／結局'), val: `${sum.episodesCount}`, tone: '#89dceb' },
    { lbl: _pgL('modal.progress.kpi_records', '累計紀錄條目'), val: `${sum.recordsLeafCount}`, tone: '#89b4fa' }
  ];
  kpiSpecs.forEach(item => {
    const box = document.createElement('div');
    box.className = 'progress-kpi-box';
    const l = document.createElement('div');
    l.className = 'progress-kpi-lbl';
    l.textContent = item.lbl;
    const v = document.createElement('div');
    v.className = 'progress-kpi-val';
    v.style.color = item.tone;
    v.textContent = item.val;
    box.append(l, v);
    kpiGrid.appendChild(box);
  });
  wrap.appendChild(kpiGrid);

  const unlockCard = document.createElement('div');
  unlockCard.className = `progress-unlock-card ${sum.galleryAll ? 'is-on' : ''}`;

  const uRow = document.createElement('div');
  uRow.style.cssText = 'display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;';

  const uLeft = document.createElement('div');
  uLeft.style.cssText = 'flex:1 1 320px;';
  const uTitle = document.createElement('div');
  uTitle.style.cssText = 'font-weight:bold; color:var(--text-main); margin-bottom:4px; display:flex; align-items:center; gap:8px; flex-wrap:wrap;';
  const uTitleTxt = document.createElement('span');
  uTitleTxt.textContent = _pgL('modal.progress.gallery_all_title', '🔓 全解鎖模式（gallery_all）');
  const uStateBadge = document.createElement('span');
  uStateBadge.className = `mini-tag ${sum.galleryAll ? 'info' : ''}`;
  uStateBadge.textContent = sum.galleryAll
    ? _pgL('modal.progress.gallery_all_on', '✅ 已開啟')
    : _pgL('modal.progress.gallery_all_off', '🔒 關閉');
  uTitle.append(uTitleTxt, uStateBadge);

  const uDesc = document.createElement('div');
  uDesc.style.cssText = 'font-size:0.8em; color:var(--text-sub); line-height:1.55;';
  uDesc.textContent = _pgL(
    'modal.progress.gallery_all_desc',
    '設為 true 並匯出覆蓋後，重新啟動遊戲即可解鎖全部畫廊內容；另外只要在遊戲內看過任一結局，畫廊畫面右上角也會直接顯示「全部解鎖／取消全部解鎖」開關。番外與 Lv 3 心得請改於主存檔的「成就與心得」以房東點數直接配點。'
  );
  uLeft.append(uTitle, uDesc);

  const uRight = document.createElement('div');
  uRight.style.cssText = 'display:flex; align-items:center; gap:8px; flex-shrink:0;';

  const initGalleryAll = Boolean(st.initial?.gallery_all);
  if (sum.galleryAll !== initGalleryAll) {
    const revGalBtn = document.createElement('button');
    revGalBtn.type = 'button';
    revGalBtn.className = 'revert-btn';
    revGalBtn.textContent = '↺';
    revGalBtn.title = L('common.revert_to', { val: String(initGalleryAll) });
    revGalBtn.onclick = () => {
      setProgressGalleryAll(st.data, initGalleryAll);
      rerenderProg();
    };
    uRight.appendChild(revGalBtn);
  }

  const uToggleLbl = document.createElement('label');
  uToggleLbl.className = 'progress-toggle-pill';
  const uChk = document.createElement('input');
  uChk.type = 'checkbox';
  uChk.checked = sum.galleryAll;
  uChk.onchange = (e) => {
    setProgressGalleryAll(st.data, e.target.checked);
    rerenderProg();
  };
  const uChkTxt = document.createElement('span');
  uChkTxt.textContent = _pgL('modal.progress.gallery_all_chk', '啟用 gallery_all');
  uToggleLbl.append(uChk, uChkTxt);
  uRight.appendChild(uToggleLbl);

  uRow.append(uLeft, uRight);
  unlockCard.appendChild(uRow);
  wrap.appendChild(unlockCard);
}

function _renderProgressPeaksSubSection(editCard, ctx) {
  const { st, initProg, makeNestedRevertBtn, rerenderProg } = ctx;
  const pkHead = document.createElement('div');
  pkHead.className = 'progress-sub-heading';
  pkHead.textContent = _pgL('modal.progress.sec_peaks', '🏔️ 巔峰紀錄 (peaks)');
  editCard.appendChild(pkHead);

  const pkCur = (st.data.peaks && typeof st.data.peaks === 'object' && !Array.isArray(st.data.peaks)) ? st.data.peaks : {};
  const pkInit = (initProg.peaks && typeof initProg.peaks === 'object' && !Array.isArray(initProg.peaks)) ? initProg.peaks : {};
  const pkKnown = (typeof PROGRESS_PEAK_KEYS !== 'undefined') ? PROGRESS_PEAK_KEYS : ['money_reached'];
  const pkExtra = Array.from(new Set([...Object.keys(pkCur), ...Object.keys(pkInit)])).filter(k => !pkKnown.includes(k)).sort();
  const pkAllKeys = [...pkKnown, ...pkExtra];

  const pkGrid = document.createElement('div');
  pkGrid.className = 'progress-edit-grid progress-edit-grid-2';
  pkAllKeys.forEach(pk => {
    const f = document.createElement('div');
    f.className = 'progress-edit-field';
    const l = document.createElement('span');
    l.className = 'progress-edit-lbl';
    l.textContent = pk === 'money_reached'
      ? _pgL('modal.progress.peak_money_reached', '最高持有金錢 (money_reached)')
      : pk;
    const c = document.createElement('div');
    c.className = 'progress-edit-ctrl';
    const rb = makeNestedRevertBtn('peaks', pk);
    if (rb) c.appendChild(rb);
    const inp = document.createElement('input');
    inp.type = 'number';
    inp.min = '0';
    inp.step = '1';
    inp.className = 'w-sm';
    inp.placeholder = '—';
    const hasK = Object.prototype.hasOwnProperty.call(pkCur, pk) && pkCur[pk] !== undefined && pkCur[pk] !== null;
    inp.value = hasK ? String(pkCur[pk]) : '';
    inp.onchange = (e) => {
      if (e.target.value.trim() === '') return;
      setProgressPeakValue(st.data, pk, e.target.value);
      rerenderProg();
    };
    c.appendChild(inp);
    if (!pkKnown.includes(pk) && hasK && !Object.prototype.hasOwnProperty.call(pkInit, pk)) {
      const delPkBtn = document.createElement('button');
      delPkBtn.type = 'button';
      delPkBtn.className = 'small-btn danger-btn';
      delPkBtn.textContent = '✕';
      delPkBtn.title = L('common.btn_delete');
      delPkBtn.onclick = () => {
        deleteProgressPeakKey(st.data, pk);
        rerenderProg();
      };
      c.appendChild(delPkBtn);
    }
    f.append(l, c);
    pkGrid.appendChild(f);
  });
  editCard.appendChild(pkGrid);

  const pkAddRow = document.createElement('div');
  pkAddRow.className = 'progress-add-row';
  const pkKeyInp = document.createElement('input');
  pkKeyInp.type = 'text';
  pkKeyInp.className = 'w-sel-sm';
  pkKeyInp.placeholder = _pgL('modal.progress.ph_peak_key', '新增 peaks 鍵名...');
  pkKeyInp.value = _progressNewPeakKey;
  pkKeyInp.oninput = (e) => { _progressNewPeakKey = e.target.value; };
  const pkValInp = document.createElement('input');
  pkValInp.type = 'number';
  pkValInp.min = '0';
  pkValInp.step = '1';
  pkValInp.className = 'w-sm';
  pkValInp.placeholder = '0';
  pkValInp.value = _progressNewPeakVal;
  pkValInp.oninput = (e) => { _progressNewPeakVal = e.target.value; };
  const pkAddBtn = document.createElement('button');
  pkAddBtn.type = 'button';
  pkAddBtn.className = 'small-btn secondary';
  pkAddBtn.textContent = _pgL('modal.progress.btn_add_peak', '➕ 新增巔峰鍵');
  pkAddBtn.onclick = () => {
    const k = _progressNewPeakKey.trim();
    if (!k) {
      showToast(_pgL('modal.progress.err_empty_key', '請先輸入欄位鍵名。'), { type: 'warn' });
      return;
    }
    setProgressPeakValue(st.data, k, _progressNewPeakVal || 0);
    _progressNewPeakKey = '';
    _progressNewPeakVal = '';
    rerenderProg();
  };
  pkAddRow.append(pkKeyInp, pkValInp, pkAddBtn);
  editCard.appendChild(pkAddRow);
}

function _renderProgressCarrySubSection(editCard, ctx) {
  const { st, makeNestedRevertBtn, rerenderProg } = ctx;
  const cyHead = document.createElement('div');
  cyHead.className = 'progress-sub-heading';
  cyHead.textContent = _pgL('modal.progress.sec_carry', '🎒 跨周目繼承資料 (carry)');
  editCard.appendChild(cyHead);

  const cyCur = (st.data.carry && typeof st.data.carry === 'object' && !Array.isArray(st.data.carry)) ? st.data.carry : {};
  const cyKeys = Object.keys(cyCur).sort();

  if (cyKeys.length === 0) {
    const cyEmp = document.createElement('div');
    cyEmp.style.cssText = 'font-size:0.8em; color:var(--text-muted); margin-bottom:6px;';
    cyEmp.textContent = _pgL(
      'modal.progress.carry_empty_edit',
      '目前 carry 為空；載入含通關繼承資料的 progress.json 後會自動展開對應欄位供直接編輯，亦可於下方手動新增鍵值。'
    );
    editCard.appendChild(cyEmp);
  } else {
    const cyList = document.createElement('div');
    cyList.className = 'progress-carry-list';
    cyKeys.forEach(ck => {
      const val = cyCur[ck];
      const row = document.createElement('div');
      row.className = 'progress-carry-row';

      const kCode = document.createElement('code');
      kCode.className = 'progress-viewer-key';
      kCode.textContent = ck;

      const ctrl = document.createElement('div');
      ctrl.className = 'progress-edit-ctrl';
      const rb = makeNestedRevertBtn('carry', ck);
      if (rb) ctrl.appendChild(rb);

      if (typeof val === 'boolean') {
        const chk = document.createElement('input');
        chk.type = 'checkbox';
        chk.checked = val;
        chk.onchange = (e) => {
          setProgressCarryValue(st.data, ck, e.target.checked, 'boolean');
          rerenderProg();
        };
        ctrl.appendChild(chk);
      } else if (typeof val === 'number') {
        const nInp = document.createElement('input');
        nInp.type = 'number';
        nInp.step = 'any';
        nInp.className = 'w-sm';
        nInp.value = String(val);
        nInp.onchange = (e) => {
          setProgressCarryValue(st.data, ck, e.target.value, 'number');
          rerenderProg();
        };
        ctrl.appendChild(nInp);
      } else if (typeof val === 'string') {
        const tInp = document.createElement('input');
        tInp.type = 'text';
        tInp.className = 'w-sel-sm';
        tInp.value = val;
        tInp.onchange = (e) => {
          setProgressCarryValue(st.data, ck, e.target.value, 'string');
          rerenderProg();
        };
        ctrl.appendChild(tInp);
      } else {
        const roTag = document.createElement('span');
        roTag.className = 'mini-tag';
        const preview = JSON.stringify(val);
        roTag.textContent = preview.length > 48 ? `${preview.slice(0, 48)}…` : preview;
        roTag.title = preview;
        ctrl.appendChild(roTag);
      }

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'small-btn danger-btn';
      delBtn.textContent = '✕';
      delBtn.title = L('common.btn_delete');
      delBtn.onclick = () => {
        deleteProgressCarryKey(st.data, ck);
        rerenderProg();
      };
      ctrl.appendChild(delBtn);

      row.append(kCode, ctrl);
      cyList.appendChild(row);
    });
    editCard.appendChild(cyList);
  }

  const cyAddRow = document.createElement('div');
  cyAddRow.className = 'progress-add-row';
  const cyKeyInp = document.createElement('input');
  cyKeyInp.type = 'text';
  cyKeyInp.className = 'w-sel-sm';
  cyKeyInp.placeholder = _pgL('modal.progress.ph_carry_key', '新增 carry 鍵名...');
  cyKeyInp.value = _progressNewCarryKey;
  cyKeyInp.oninput = (e) => { _progressNewCarryKey = e.target.value; };

  const cyTypeSel = document.createElement('select');
  cyTypeSel.className = 'w-xs';
  cyTypeSel.style.width = 'auto';
  ['number', 'boolean', 'string'].forEach(tp => {
    const o = document.createElement('option');
    o.value = tp;
    o.textContent = tp;
    if (_progressNewCarryType === tp) o.selected = true;
    cyTypeSel.appendChild(o);
  });

  const cyValInp = document.createElement('input');
  cyValInp.type = _progressNewCarryType === 'number' ? 'number' : 'text';
  cyValInp.className = 'w-sm';
  cyValInp.placeholder = _progressNewCarryType === 'boolean' ? 'true / false' : (_progressNewCarryType === 'number' ? '0' : 'text');
  cyValInp.value = _progressNewCarryVal;
  cyValInp.oninput = (e) => { _progressNewCarryVal = e.target.value; };

  cyTypeSel.onchange = (e) => {
    _progressNewCarryType = e.target.value;
    cyValInp.type = _progressNewCarryType === 'number' ? 'number' : 'text';
    cyValInp.placeholder = _progressNewCarryType === 'boolean' ? 'true / false' : (_progressNewCarryType === 'number' ? '0' : 'text');
  };

  const cyAddBtn = document.createElement('button');
  cyAddBtn.type = 'button';
  cyAddBtn.className = 'small-btn secondary';
  cyAddBtn.textContent = _pgL('modal.progress.btn_add_carry', '➕ 新增繼承鍵');
  cyAddBtn.onclick = () => {
    const k = _progressNewCarryKey.trim();
    if (!k) {
      showToast(_pgL('modal.progress.err_empty_key', '請先輸入欄位鍵名。'), { type: 'warn' });
      return;
    }
    setProgressCarryValue(st.data, k, _progressNewCarryVal, _progressNewCarryType);
    _progressNewCarryKey = '';
    _progressNewCarryVal = '';
    rerenderProg();
  };
  cyAddRow.append(cyKeyInp, cyTypeSel, cyValInp, cyAddBtn);
  editCard.appendChild(cyAddRow);
}

function _renderProgressInheritEditorCard(wrap, ctx) {
  const { st, rerenderProg } = ctx;
  const initProg = st.initial || {};
  const isProgTopChanged = (k) => _progressStableJson(initProg[k]) !== _progressStableJson(st.data[k]);
  const isProgNestedChanged = (pk, ck) => {
    const iv = (initProg[pk] && typeof initProg[pk] === 'object') ? initProg[pk][ck] : undefined;
    const cv = (st.data[pk] && typeof st.data[pk] === 'object') ? st.data[pk][ck] : undefined;
    return _progressStableJson(iv) !== _progressStableJson(cv);
  };
  const makeTopRevertBtn = (k) => {
    if (!isProgTopChanged(k)) return null;
    const rb = document.createElement('button');
    rb.type = 'button';
    rb.className = 'revert-btn';
    rb.textContent = '↺';
    const iv = initProg[k];
    rb.title = L('common.revert_to', { val: iv === undefined ? _pgL('modal.progress.val_unset', '未設定') : String(iv) });
    rb.onclick = () => {
      revertProgressTopField(st.data, k);
      rerenderProg();
    };
    return rb;
  };
  const makeNestedRevertBtn = (pk, ck) => {
    if (!isProgNestedChanged(pk, ck)) return null;
    const rb = document.createElement('button');
    rb.type = 'button';
    rb.className = 'revert-btn';
    rb.textContent = '↺';
    const iv = (initProg[pk] && typeof initProg[pk] === 'object') ? initProg[pk][ck] : undefined;
    rb.title = L('common.revert_to', { val: iv === undefined ? _pgL('modal.progress.val_unset', '未設定') : String(iv) });
    rb.onclick = () => {
      revertProgressNestedField(st.data, pk, ck);
      rerenderProg();
    };
    return rb;
  };

  const editCard = document.createElement('div');
  editCard.className = 'card progress-edit-card';
  editCard.style.cssText = 'background:#11111b; margin-bottom:0;';

  const eHead = document.createElement('h3');
  const eTitle = document.createElement('span');
  eTitle.textContent = _pgL('modal.progress.edit_title', '🎒 跨周目繼承與能力高峰編輯');
  eHead.appendChild(eTitle);
  editCard.appendChild(eHead);

  const eHint = document.createElement('div');
  eHint.className = 'hint';
  eHint.style.marginBottom = '10px';
  eHint.textContent = _pgL(
    'modal.progress.edit_hint',
    '直接調整通關次數、最高性技／能力、巔峰紀錄與跨周目繼承數值；僅在實際修改時寫入欄位，支援單項 ↺ 還原並完整保留未識別鍵。'
  );
  editCard.appendChild(eHint);

  const baseGrid = document.createElement('div');
  baseGrid.className = 'progress-edit-grid progress-edit-grid-2';
  const buildTopNumField = (fieldKey, labelTxt, setterFn) => {
    const f = document.createElement('div');
    f.className = 'progress-edit-field';
    const l = document.createElement('span');
    l.className = 'progress-edit-lbl';
    l.textContent = labelTxt;
    const c = document.createElement('div');
    c.className = 'progress-edit-ctrl';
    const rb = makeTopRevertBtn(fieldKey);
    if (rb) c.appendChild(rb);
    const inp = document.createElement('input');
    inp.type = 'number';
    inp.min = '0';
    inp.step = '1';
    inp.className = 'w-sm';
    inp.placeholder = '—';
    const hasKey = Object.prototype.hasOwnProperty.call(st.data, fieldKey) && st.data[fieldKey] !== undefined && st.data[fieldKey] !== null;
    inp.value = hasKey ? String(st.data[fieldKey]) : '';
    inp.onchange = (e) => {
      if (e.target.value.trim() === '') return;
      setterFn(st.data, e.target.value);
      rerenderProg();
    };
    c.appendChild(inp);
    f.append(l, c);
    return f;
  };
  baseGrid.appendChild(buildTopNumField('cleared', _pgL('modal.progress.edit_cleared', '通關次數 (cleared)'), setProgressCleared));
  baseGrid.appendChild(buildTopNumField('max_skill', _pgL('modal.progress.edit_max_skill', '最高性技 (max_skill)'), setProgressMaxSkill));
  editCard.appendChild(baseGrid);

  const abHead = document.createElement('div');
  abHead.className = 'progress-sub-heading';
  abHead.textContent = _pgL('modal.progress.sec_max_abilities', '📈 最高能力紀錄 (max_abilities)');
  editCard.appendChild(abHead);

  const abCur = (st.data.max_abilities && typeof st.data.max_abilities === 'object' && !Array.isArray(st.data.max_abilities)) ? st.data.max_abilities : {};
  const abInit = (initProg.max_abilities && typeof initProg.max_abilities === 'object' && !Array.isArray(initProg.max_abilities)) ? initProg.max_abilities : {};
  const abKnown = (typeof PROGRESS_MAX_ABILITY_KEYS !== 'undefined') ? PROGRESS_MAX_ABILITY_KEYS : ['charm', 'stealth', 'skill', 'stamina_max'];
  const abExtra = Array.from(new Set([...Object.keys(abCur), ...Object.keys(abInit)])).filter(k => !abKnown.includes(k)).sort();
  const abAllKeys = [...abKnown, ...abExtra];

  const abGrid = document.createElement('div');
  abGrid.className = 'progress-edit-grid';
  const abLabelMap = {
    charm:       () => L('stat.charm'),
    stealth:     () => L('stat.stealth'),
    skill:       () => L('stat.skill'),
    stamina_max: () => L('stat.stamina_max')
  };
  abAllKeys.forEach(ak => {
    const f = document.createElement('div');
    f.className = 'progress-edit-field';
    const l = document.createElement('span');
    l.className = 'progress-edit-lbl';
    const friendly = abLabelMap[ak] ? abLabelMap[ak]() : ak;
    l.textContent = abLabelMap[ak] ? `${friendly} (${ak})` : ak;
    const c = document.createElement('div');
    c.className = 'progress-edit-ctrl';
    const rb = makeNestedRevertBtn('max_abilities', ak);
    if (rb) c.appendChild(rb);
    const inp = document.createElement('input');
    inp.type = 'number';
    inp.min = '0';
    inp.step = '1';
    inp.className = 'w-sm';
    inp.placeholder = '—';
    const hasK = Object.prototype.hasOwnProperty.call(abCur, ak) && abCur[ak] !== undefined && abCur[ak] !== null;
    inp.value = hasK ? String(abCur[ak]) : '';
    inp.onchange = (e) => {
      if (e.target.value.trim() === '') return;
      setProgressMaxAbility(st.data, ak, e.target.value);
      rerenderProg();
    };
    c.appendChild(inp);
    f.append(l, c);
    abGrid.appendChild(f);
  });
  editCard.appendChild(abGrid);

  const subCtx = { st, initProg, makeNestedRevertBtn, rerenderProg };
  _renderProgressPeaksSubSection(editCard, subCtx);
  _renderProgressCarrySubSection(editCard, subCtx);

  wrap.appendChild(editCard);
}

function _renderProgressDiffAndViewer(wrap, ctx) {
  const { st, sum } = ctx;

  if (sum.hasChanges && sum.diffItems.length > 0) {
    const diffBar = document.createElement('div');
    diffBar.className = 'changes-preview-note';
    const dTitle = document.createElement('strong');
    dTitle.textContent = _pgL('modal.progress.diff_prefix', '📝 本次對 progress.json 的變更：');
    const dText = document.createElement('span');
    dText.textContent = sum.diffItems.map(it => `${it.key} (${it.beforeSummary} ➔ ${it.afterSummary})`).join(' ｜ ');
    diffBar.append(dTitle, document.createTextNode(' '), dText);
    wrap.appendChild(diffBar);
  }

  const viewerCard = document.createElement('div');
  viewerCard.className = 'card';
  viewerCard.style.cssText = 'background:#11111b; margin-bottom:0;';

  const tabDefs = [
    { id: 'achievements', label: _pgL('modal.progress.tab_achievements', '🏆 成就 ({n})', { n: sum.achievementsCount }) },
    { id: 'gallery',      label: _pgL('modal.progress.tab_gallery', '🖼️ 畫廊 ({n})', { n: sum.galleryCount }) },
    { id: 'episodes',     label: _pgL('modal.progress.tab_episodes', '📖 章節／結局 ({n})', { n: sum.episodesCount }) },
    { id: 'carry',        label: _pgL('modal.progress.tab_carry', '🎒 跨周目繼承 ({n})', { n: sum.carryCount }) },
    { id: 'peaks',        label: _pgL('modal.progress.tab_peaks', '📈 能力高峰 ({n})', { n: sum.peaksCount }) },
    { id: 'records',      label: _pgL('modal.progress.tab_records', '📊 累計紀錄 ({n})', { n: sum.recordsLeafCount }) }
  ];
  if (!tabDefs.some(t => t.id === _progressModalActiveTab)) {
    _progressModalActiveTab = 'achievements';
  }

  const tabBar = document.createElement('div');
  tabBar.className = 'pill-group';
  tabBar.style.marginBottom = '10px';
  const tabPillEls = new Map();

  const searchBar = document.createElement('div');
  searchBar.className = 'changes-search-bar';
  searchBar.style.marginBottom = '10px';

  const searchInp = document.createElement('input');
  searchInp.type = 'text';
  searchInp.value = _progressModalSearch;
  searchInp.placeholder = _pgL('modal.progress.search_ph', '篩選目前分頁之鍵名或數值（如 hypno_item / knows / ability）...');

  const countPill = document.createElement('span');
  countPill.className = 'mini-tag';
  countPill.style.flexShrink = '0';

  searchBar.append(searchInp, countPill);

  const listHost = document.createElement('div');
  listHost.className = 'progress-viewer-list';

  const renderViewerListOnly = () => {
    listHost.innerHTML = '';
    const allRows = extractProgressSectionEntries(st.data, _progressModalActiveTab);
    const q = _progressModalSearch.trim().toLowerCase();
    const filtered = q
      ? allRows.filter(r => r.key.toLowerCase().includes(q) || r.valueText.toLowerCase().includes(q))
      : allRows;

    countPill.textContent = `${filtered.length} / ${allRows.length}`;

    if (filtered.length === 0) {
      const emp = document.createElement('div');
      emp.style.cssText = 'color:var(--text-muted); padding:16px 8px; text-align:center; font-size:0.84em;';
      emp.textContent = allRows.length === 0
        ? _pgL('modal.progress.sec_empty', '此區塊目前為空（無紀錄）。')
        : _pgL('modal.progress.search_empty', '找不到符合篩選條件的項目。');
      listHost.appendChild(emp);
      return;
    }

    const slice = filtered.slice(0, _progressModalLimit);
    slice.forEach(r => {
      const row = document.createElement('div');
      row.className = 'progress-viewer-row';

      const kEl = document.createElement('code');
      kEl.className = 'progress-viewer-key';
      kEl.textContent = r.key;

      const vEl = document.createElement('span');
      vEl.className = 'progress-viewer-val';
      vEl.textContent = r.valueText;
      if (r.valueText.length > 100) vEl.title = r.valueText;

      row.append(kEl, vEl);
      listHost.appendChild(row);
    });

    if (filtered.length > _progressModalLimit) {
      const moreWrap = document.createElement('div');
      moreWrap.style.cssText = 'text-align:center; padding:8px 0;';
      const moreBtn = document.createElement('button');
      moreBtn.type = 'button';
      moreBtn.className = 'small-btn secondary';
      moreBtn.textContent = _pgL('modal.progress.btn_more', '顯示更多（剩餘 {n} 筆）', { n: filtered.length - _progressModalLimit });
      moreBtn.onclick = () => {
        _progressModalLimit += 200;
        renderViewerListOnly();
      };
      moreWrap.appendChild(moreBtn);
      listHost.appendChild(moreWrap);
    }
  };

  tabDefs.forEach(td => {
    const p = document.createElement('span');
    p.className = `pill ${_progressModalActiveTab === td.id ? 'selected' : ''}`;
    p.textContent = td.label;
    p.onclick = () => {
      _progressModalActiveTab = td.id;
      _progressModalLimit = 100;
      tabPillEls.forEach((el, id) => el.classList.toggle('selected', id === td.id));
      renderViewerListOnly();
    };
    tabPillEls.set(td.id, p);
    tabBar.appendChild(p);
  });

  searchInp.oninput = (e) => {
    _progressModalSearch = e.target.value;
    _progressModalLimit = 100;
    renderViewerListOnly();
  };

  viewerCard.append(tabBar, searchBar, listHost);
  wrap.appendChild(viewerCard);

  renderViewerListOnly();
}

function renderProgressManagerModalBody(container, opts = null) {
  const isEmbedded = Boolean(opts && opts.embedded);
  container.innerHTML = '';
  const wrap = document.createElement('div');
  wrap.className = isEmbedded ? 'progress-modal-body progress-embedded' : 'progress-modal-body';
  container.appendChild(wrap);

  const loaded = typeof hasProgressData === 'function' && hasProgressData();
  const st = loaded ? getProgressState() : { loaded: false, data: null, initial: null, fileName: 'progress.json' };
  const sum = loaded ? summarizeProgressData(st.data) : null;

  const rerenderProg = () => {
    _notifyProgressUiRefresh(isEmbedded);
    renderProgressManagerModalBody(container, opts);
  };

  // 隱藏檔案選取器（載入／重載 progress.json）
  const fileInput = document.createElement('input');
  fileInput.type = 'file';
  fileInput.accept = '.json';
  fileInput.style.display = 'none';
  fileInput.onchange = (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        const res = loadProgressDataIntoState(parsed, file.name);
        if (!res.ok) {
          showToast(_pgL('modal.progress.err_invalid', '無法載入進度檔：{err}', { err: res.error }), { type: 'error' });
          return;
        }
        _progressModalLimit = 100;
        rerenderProg();
      } catch (err) {
        showToast(_pgL('modal.progress.err_json', 'JSON 解析失敗：{err}', { err: err.message }), { type: 'error' });
      }
    };
    reader.onerror = () => showToast(_pgL('modal.progress.err_json', '檔案讀取失敗'), { type: 'error' });
    reader.readAsText(file);
  };
  wrap.appendChild(fileInput);

  const ctx = { loaded, st, sum, isEmbedded, fileInput, rerenderProg };
  _renderProgressTopBar(wrap, ctx);

  if (!loaded || !sum) {
    _renderProgressEmptyState(wrap, fileInput);
    return;
  }

  _renderProgressSummaryAndUnlock(wrap, ctx);
  _renderProgressInheritEditorCard(wrap, ctx);
  _renderProgressDiffAndViewer(wrap, ctx);
}
