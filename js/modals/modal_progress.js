// === 共用彈窗層：modal_progress.js（v4.10 Batch 2：🗂️ 跨周目進度檔 progress.json 獨立管理彈窗） ===

let _progressModalActiveTab = 'achievements';
let _progressModalSearch = '';
let _progressModalLimit = 100;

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

function renderProgressManagerModalBody(container, opts = null) {
  const isEmbedded = Boolean(opts && opts.embedded);
  container.innerHTML = '';
  const wrap = document.createElement('div');
  wrap.className = isEmbedded ? 'progress-modal-body progress-embedded' : 'progress-modal-body';
  container.appendChild(wrap);

  const loaded = typeof hasProgressData === 'function' && hasProgressData();
  const st = loaded ? getProgressState() : { loaded: false, data: null, initial: null, fileName: 'progress.json' };
  const sum = loaded ? summarizeProgressData(st.data) : null;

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
          alert(_pgL('modal.progress.err_invalid', '無法載入進度檔：{err}', { err: res.error }));
          return;
        }
        _progressModalLimit = 100;
        _notifyProgressUiRefresh(isEmbedded);
        renderProgressManagerModalBody(container, opts);
      } catch (err) {
        alert(_pgL('modal.progress.err_json', 'JSON 解析失敗：{err}', { err: err.message }));
      }
    };
    reader.onerror = () => alert(_pgL('modal.progress.err_json', '檔案讀取失敗'));
    reader.readAsText(file);
  };
  wrap.appendChild(fileInput);

  // --- 頂部操作列 ---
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
    revertBtn.onclick = () => {
      if (!confirm(_pgL('modal.progress.confirm_revert', '確定捨棄對 progress.json 的所有修改並還原至載入時狀態嗎？'))) return;
      revertProgressDataToInitial();
      _notifyProgressUiRefresh(isEmbedded);
      renderProgressManagerModalBody(container, opts);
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
    closeFileBtn.onclick = () => {
      if (sum.hasChanges && !confirm(_pgL('modal.progress.confirm_unload', 'progress.json 尚有未匯出的修改，確定卸載關閉嗎？'))) return;
      resetProgressDataState();
      _notifyProgressUiRefresh(isEmbedded);
      renderProgressManagerModalBody(container, opts);
    };
    btnBar.appendChild(closeFileBtn);
  }

  topBar.append(statusWrap, btnBar);
  wrap.appendChild(topBar);

  // --- 未載入空狀態 ---
  if (!loaded || !sum) {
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
    return;
  }

  // --- KPI 摘要卡 ---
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

  // --- 核心解鎖控制卡：gallery_all ---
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
    '實測確認：僅將 gallery_all 設為 true 即可在遊戲中直接解鎖 4 項「番外」心得（行動力／體力不減、檢定必成／必敗）與原受畫廊鎖定之 Lv 3 心得，無須偽造成就或通關紀錄。'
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
      _notifyProgressUiRefresh(isEmbedded);
      renderProgressManagerModalBody(container, opts);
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
    _notifyProgressUiRefresh(isEmbedded);
    renderProgressManagerModalBody(container, opts);
  };
  const uChkTxt = document.createElement('span');
  uChkTxt.textContent = _pgL('modal.progress.gallery_all_chk', '啟用 gallery_all');
  uToggleLbl.append(uChk, uChkTxt);
  uRight.appendChild(uToggleLbl);

  uRow.append(uLeft, uRight);
  unlockCard.appendChild(uRow);
  wrap.appendChild(unlockCard);

  // --- 本次修改預覽條（僅有異動時顯示） ---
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

  // --- 結構分頁檢視器（常駐搜尋輸入框 ＋ 獨立結果容器，杜絕 IME 中斷） ---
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
