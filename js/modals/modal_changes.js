// === 共用彈窗：📋 本次異動確認彈窗（v4.9.3：收斂異動清單 ＋ IME 安全搜尋 ＋ 單項安全還原 ＋ 精準路由跳轉） ===

let _changesCatFilter = 'all';
let _changesSearchText = '';

if (typeof registerSessionResetHook === 'function') {
  registerSessionResetHook(() => {
    _changesCatFilter = 'all';
    _changesSearchText = '';
  });
}

function openSessionChangesModal(opts = {}) {
  if (!saveData || !initialSaveData) return;
  const isExport = Boolean(opts && opts.fromExportAttempt);
  const titleLoc = isExport ? L('modal.changes.title_export') : L('modal.changes.title');
  const titleKey = isExport ? 'modal.changes.title_export' : 'modal.changes.title';
  const title = (titleLoc && titleLoc !== titleKey)
    ? titleLoc
    : (isExport ? '📋 匯出前異動確認' : '📋 本次異動確認');

  // 每次重繪即時計算最新差異，確保單項還原後立即可見
  openModal(title, (modalBody) => {
    renderSessionChangesModalContent(modalBody, opts);
  });
}

function executeChangeJumpTarget(jt) {
  if (!jt || typeof jt !== 'object') return;
  if (typeof closeAllModals === 'function') closeAllModals(true);
  else if (typeof closeModal === 'function') closeModal(true);

  if (jt.preSelect) {
    if (jt.preSelect.auditHeroineKey && typeof auditHeroineKey !== 'undefined') {
      auditHeroineKey = jt.preSelect.auditHeroineKey;
    }
    if (jt.preSelect.unfoldKey && typeof UI_FOLD_STATE !== 'undefined' && UI_FOLD_STATE) {
      UI_FOLD_STATE[jt.preSelect.unfoldKey] = true;
    }
    if (jt.preSelect.goneManKey && typeof selectedGoneManKey !== 'undefined') {
      selectedGoneManKey = jt.preSelect.goneManKey;
    }
    if (jt.preSelect.intelSubView && typeof _intelActiveSubView !== 'undefined') {
      _intelActiveSubView = jt.preSelect.intelSubView;
    }
    if (jt.preSelect.drugSubView && typeof _drugActiveSubView !== 'undefined') {
      _drugActiveSubView = jt.preSelect.drugSubView;
    }
    if (jt.preSelect.ongoingActorKey && typeof _ongoingSelectedActor !== 'undefined') {
      _ongoingSelectedActor = jt.preSelect.ongoingActorKey;
    }
    if (jt.preSelect.pregSubView) {
      window._pendingPregnancySection = jt.preSelect.pregSubView;
    }
    if (jt.preSelect.intimacySubView) {
      window._pendingIntimacySubView = jt.preSelect.intimacySubView;
    }
    if (jt.preSelect.hypnoSubView) {
      window._pendingHypnoSubView = jt.preSelect.hypnoSubView;
    }
    if (jt.preSelect.hypnoHeroKey) {
      window._pendingHypnoHeroKey = jt.preSelect.hypnoHeroKey;
    }
    if (jt.preSelect.hypnoManKey) {
      window._pendingHypnoManKey = jt.preSelect.hypnoManKey;
    }
    if (jt.preSelect.tab1RightTab && typeof tab1Prefs !== 'undefined' && tab1Prefs) {
      tab1Prefs.rightTab = jt.preSelect.tab1RightTab;
    }
  }

  if (jt.section && typeof switchSection === 'function') {
    switchSection(jt.section, jt.subTab || null);
  }

  if (jt.modalFn) {
    const args = Array.isArray(jt.modalArgs) ? jt.modalArgs : [];
    switch (jt.modalFn) {
      case 'openPcAssetsModal':
        if (typeof openPcAssetsModal === 'function') openPcAssetsModal();
        break;
      case 'openPcTitlesModal':
        if (typeof openPcTitlesModal === 'function') openPcTitlesModal();
        break;
      case 'openDatePlansModal':
        if (typeof openDatePlansModal === 'function') openDatePlansModal(...args);
        break;
      case 'openKnowledgeModal':
        if (typeof openKnowledgeModal === 'function') openKnowledgeModal(...args);
        break;
      case 'openSpecialEventsModal':
        if (typeof openSpecialEventsModal === 'function') openSpecialEventsModal();
        break;
      case 'openCycleAnchorModal':
        if (typeof openCycleAnchorModal === 'function') openCycleAnchorModal(...args);
        break;
      case 'openGoneMenModal':
        if (typeof openGoneMenModal === 'function') openGoneMenModal();
        break;
      default:
        break;
    }
  }
}

function formatChangeValDisplay(val, isNewSide) {
  if (val === undefined) {
    if (isNewSide) {
      const delLoc = L('modal.changes.val_deleted');
      return (delLoc && delLoc !== 'modal.changes.val_deleted') ? delLoc : '(已刪除)';
    }
    const misLoc = L('modal.changes.val_missing');
    return (misLoc && misLoc !== 'modal.changes.val_missing') ? misLoc : '(無)';
  }
  if (val === null) return 'null';
  if (val === '') {
    const emptyLoc = L('modal.changes.val_empty_str');
    return (emptyLoc && emptyLoc !== 'modal.changes.val_empty_str') ? emptyLoc : '"" (空)';
  }
  if (typeof val === 'boolean') return val ? L('common.yes') : L('common.no');
  if (typeof val === 'object') {
    try {
      const s = JSON.stringify(val);
      return s.length > 64 ? `${s.slice(0, 62)}…` : s;
    } catch (_) {
      return '[Object]';
    }
  }
  return String(val);
}

function formatComplexChangeSummary(item) {
  const o = item.oldVal;
  const n = item.newVal;
  const isObjO = Boolean(o && typeof o === 'object');
  const isObjN = Boolean(n && typeof n === 'object');
  if (!isObjO && !isObjN) return null;

  // 特殊日期事件物件友善顯示（today_event / next_event）
  const p = item.pathStr || '';
  if (p === 'flags.today_event' || p === 'flags.next_event') {
    const fmtEvObj = (ev) => {
      if (!ev || typeof ev !== 'object' || !ev.id) return formatChangeValDisplay(ev === undefined ? undefined : '', false);
      const def = (typeof getDailyEventDef === 'function') ? getDailyEventDef(ev.id) : { icon: '📅', label: ev.id };
      const dayTxt = ev.day !== undefined ? `Day ${ev.day} ` : '';
      return `${dayTxt}${def.icon || ''} ${def.label || ev.id}`.trim();
    };
    return { kind: 'pair', oldText: fmtEvObj(o), newText: fmtEvObj(n), tip: '' };
  }

  // 大型或複合結構（sexlog / recent_sex / best_sex / acts / talent_counts / reclaim 等）改顯示友善摘要
  const rawO = isObjO ? formatChangeValDisplay(o, false) : formatChangeValDisplay(o, false);
  const rawN = isObjN ? formatChangeValDisplay(n, true) : formatChangeValDisplay(n, true);
  const isLarge = item.safetyLevel === 'high_coupling' || rawO.length > 36 || rawN.length > 36;
  if (!isLarge) return null;

  const isEmptyObj = (v) => v === undefined || v === null || (typeof v === 'object' && !Array.isArray(v) && Object.keys(v).length === 0);
  let summaryTxt = '';
  if (isEmptyObj(o) && !isEmptyObj(n)) {
    const addLoc = L('modal.changes.obj_created');
    summaryTxt = (addLoc && addLoc !== 'modal.changes.obj_created') ? addLoc : '已寫入複合紀錄';
  } else if (!isEmptyObj(o) && isEmptyObj(n)) {
    const clrLoc = L('modal.changes.obj_cleared');
    summaryTxt = (clrLoc && clrLoc !== 'modal.changes.obj_cleared') ? clrLoc : '已清除複合紀錄';
  } else {
    const chgLoc = L('modal.changes.obj_changed');
    summaryTxt = (chgLoc && chgLoc !== 'modal.changes.obj_changed') ? chgLoc : '複合紀錄已變更';
  }
  return { kind: 'summary', text: summaryTxt, tip: `${rawO} ➔ ${rawN}` };
}

function renderSessionChangesModalContent(body, opts = {}) {
  if (!saveData || !initialSaveData) {
    if (typeof closeModal === 'function') closeModal(true);
    return;
  }

  const isExport = Boolean(opts && opts.fromExportAttempt);
  const summary = (typeof buildSessionChangesSummary === 'function')
    ? buildSessionChangesSummary(initialSaveData, saveData)
    : { totalCount: 0, groups: [], allItems: [], contentMenPreview: [] };

  const wrap = document.createElement('div');
  wrap.className = 'changes-modal-body';

  // --- 頂部列：異動總計 ＋ 7 段分類篩選 ＋ Batch 4 快照插槽 ---
  const topBar = document.createElement('div');
  topBar.className = 'changes-topbar';

  const topLeft = document.createElement('div');
  topLeft.style.cssText = 'display:flex; align-items:center; flex-wrap:wrap; gap:8px; flex:1;';

  const totalBadge = document.createElement('span');
  totalBadge.className = summary.totalCount > 0 ? 'mini-tag info' : 'mini-tag';
  totalBadge.style.fontWeight = 'bold';
  const totLoc = L('modal.changes.total_badge', { n: summary.totalCount });
  totalBadge.textContent = (totLoc && totLoc !== 'modal.changes.total_badge') ? totLoc : `共 ${summary.totalCount} 筆異動`;
  topLeft.appendChild(totalBadge);

  const catCounts = { all: summary.totalCount, pc: 0, hero: 0, man: 0, world: 0, collection: 0, other: 0 };
  summary.allItems.forEach(it => {
    if (Object.prototype.hasOwnProperty.call(catCounts, it.category)) catCounts[it.category]++;
    else catCounts.other++;
  });
  if (_changesCatFilter !== 'all' && !catCounts[_changesCatFilter]) {
    _changesCatFilter = 'all';
  }

  const catAllLoc = L('modal.changes.cat_all', { n: catCounts.all });
  const catPcLoc = L('modal.changes.cat_pc');
  const catHeroLoc = L('modal.changes.cat_hero');
  const catManLoc = L('modal.changes.cat_man');
  const catWorldLoc = L('modal.changes.cat_world');
  const catColLoc = L('modal.changes.cat_collection');
  const catOtherLoc = L('modal.changes.cat_other');

  const catDefs = [
    { id: 'all',        label: (catAllLoc && catAllLoc !== 'modal.changes.cat_all') ? catAllLoc : `全部 (${catCounts.all})` },
    { id: 'pc',         label: `${(catPcLoc && catPcLoc !== 'modal.changes.cat_pc') ? catPcLoc : '👤 主角'} (${catCounts.pc})` },
    { id: 'hero',       label: `${(catHeroLoc && catHeroLoc !== 'modal.changes.cat_hero') ? catHeroLoc : '🎀 女角'} (${catCounts.hero})` },
    { id: 'man',        label: `${(catManLoc && catManLoc !== 'modal.changes.cat_man') ? catManLoc : '🧑 房客'} (${catCounts.man})` },
    { id: 'world',      label: `${(catWorldLoc && catWorldLoc !== 'modal.changes.cat_world') ? catWorldLoc : '🗺️ 地圖與規則'} (${catCounts.world})` },
    { id: 'collection', label: `${(catColLoc && catColLoc !== 'modal.changes.cat_collection') ? catColLoc : '🔮 寶珠與相簿'} (${catCounts.collection})` },
    { id: 'other',      label: `${(catOtherLoc && catOtherLoc !== 'modal.changes.cat_other') ? catOtherLoc : '📦 其他'} (${catCounts.other})` }
  ];

  const catPillEls = new Map();
  const catBar = document.createElement('div');
  catBar.className = 'pill-group';
  catDefs.forEach(c => {
    if (c.id !== 'all' && catCounts[c.id] === 0) return;
    const p = document.createElement('button');
    p.type = 'button';
    p.className = `pill ${_changesCatFilter === c.id ? 'selected' : ''}`;
    p.textContent = c.label;
    p.onclick = () => {
      _changesCatFilter = c.id;
      catPillEls.forEach((el, id) => el.classList.toggle('selected', id === _changesCatFilter));
      renderChangesListOnly();
    };
    catPillEls.set(c.id, p);
    catBar.appendChild(p);
  });
  topLeft.appendChild(catBar);
  topBar.appendChild(topLeft);

  // Batch 4 快照按鈕無縫插槽（Batch 3 期間自動隱藏）
  if (typeof buildChangesSnapshotButtonsEl === 'function') {
    const snapEl = buildChangesSnapshotButtonsEl(summary);
    if (snapEl) topBar.appendChild(snapEl);
  }
  wrap.appendChild(topBar);

  // --- 第二列：IME 安全搜尋輸入框（僅局部重繪 #changesListHost，絕不觸發 activeModalRenderer） ---
  const searchBar = document.createElement('div');
  searchBar.className = 'changes-search-bar';
  const kwInp = document.createElement('input');
  kwInp.type = 'text';
  kwInp.value = _changesSearchText;
  const phLoc = L('modal.changes.search_ph');
  kwInp.placeholder = (phLoc && phLoc !== 'modal.changes.search_ph') ? phLoc : '搜尋欄位名、鍵名或數值…';
  kwInp.oninput = (e) => {
    _changesSearchText = e.target.value;
    renderChangesListOnly();
  };
  searchBar.appendChild(kwInp);
  wrap.appendChild(searchBar);

  // --- $.content.men 唯讀預告條（不計入異動數） ---
  if (Array.isArray(summary.contentMenPreview) && summary.contentMenPreview.length > 0) {
    const sep = (typeof window !== 'undefined' && window.CURRENT_LANG_CODE === 'en') ? ', ' : '、';
    const patsStr = summary.contentMenPreview.join(sep);
    const noteBar = document.createElement('div');
    noteBar.className = 'changes-preview-note';
    const noteLoc = L('modal.changes.content_men_note', { patterns: patsStr });
    noteBar.textContent = (noteLoc && noteLoc !== 'modal.changes.content_men_note')
      ? noteLoc
      : `💡 匯出時將自動為 $.content.men 補齊缺少之房客類型顯示名：${patsStr}（避免實機換時段異常，不計入本次異動）。`;
    wrap.appendChild(noteBar);
  }

  // --- 分群異動清單宿主容器 ---
  const listHost = document.createElement('div');
  listHost.id = 'changesListHost';
  listHost.className = 'changes-list-host';
  wrap.appendChild(listHost);

  const btnRevLoc = L('modal.changes.btn_revert');
  const btnRevLbl = (btnRevLoc && btnRevLoc !== 'modal.changes.btn_revert') ? btnRevLoc : '↺ 還原';
  const btnJumpLoc = L('modal.changes.btn_jump');
  const btnJumpLbl = (btnJumpLoc && btnJumpLoc !== 'modal.changes.btn_jump') ? btnJumpLoc : '↗ 前往檢視';
  const hcTagLoc = L('modal.changes.high_coupling_tag');
  const hcTagLbl = (hcTagLoc && hcTagLoc !== 'modal.changes.high_coupling_tag') ? hcTagLoc : '⚠️ 複合連動・請至原頁調整';

  const renderChangesListOnly = () => {
    listHost.innerHTML = '';

    if (summary.totalCount === 0) {
      const emp = document.createElement('div');
      emp.className = 'hint';
      emp.style.color = '#a6e3a1';
      const empLoc = L('modal.changes.empty_all');
      emp.textContent = (empLoc && empLoc !== 'modal.changes.empty_all')
        ? empLoc
        : '目前沒有任何未還原的異動項目，存檔與載入時完全一致。';
      listHost.appendChild(emp);
      return;
    }

    const kw = _changesSearchText.trim().toLowerCase();
    const matchItem = (it) => {
      if (_changesCatFilter !== 'all' && it.category !== _changesCatFilter) return false;
      if (kw) {
        const hay = [
          it.label,
          it.pathStr,
          it.detailNote,
          formatChangeValDisplay(it.oldVal, false),
          formatChangeValDisplay(it.newVal, true),
          ...(it.setAdded || []),
          ...(it.setRemoved || [])
        ].join(' ').toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    };

    let shownCount = 0;
    summary.groups.forEach(grp => {
      const items = grp.items.filter(matchItem);
      if (items.length === 0) return;
      shownCount += items.length;

      const card = document.createElement('div');
      card.className = 'changes-group-card';

      const gHead = document.createElement('div');
      gHead.className = 'changes-group-head';
      const gTitle = document.createElement('strong');
      gTitle.textContent = grp.label;
      const gCnt = document.createElement('span');
      gCnt.className = 'mini-tag';
      gCnt.textContent = String(items.length);
      gHead.append(gTitle, gCnt);
      card.appendChild(gHead);

      items.forEach(item => {
        const row = document.createElement('div');
        row.className = 'changes-row';

        // 1) 左側：友善欄位名 ＋ 等寬鍵名路徑
        const infoDiv = document.createElement('div');
        infoDiv.className = 'changes-row-info';
        const lblEl = document.createElement('div');
        lblEl.className = 'changes-row-label';
        lblEl.textContent = item.label;
        const pathEl = document.createElement('code');
        pathEl.className = 'changes-row-path';
        pathEl.textContent = item.pathStr;
        infoDiv.append(lblEl, pathEl);
        row.appendChild(infoDiv);

        // 2) 中段：變更值顯示
        const valsDiv = document.createElement('div');
        valsDiv.className = 'changes-row-vals';

        if (item.kind === 'set_diff') {
          (item.setAdded || []).forEach(txt => {
            const chip = document.createElement('span');
            chip.className = 'bp-chip add';
            chip.textContent = `+ ${txt}`;
            valsDiv.appendChild(chip);
          });
          (item.setRemoved || []).forEach(txt => {
            const chip = document.createElement('span');
            chip.className = 'bp-chip rem';
            chip.textContent = `- ${txt}`;
            valsDiv.appendChild(chip);
          });
        } else if (item.kind === 'added_man') {
          const noteSpan = document.createElement('span');
          noteSpan.style.color = '#a6e3a1';
          noteSpan.textContent = item.detailNote || item.newVal;
          valsDiv.appendChild(noteSpan);
        } else if (item.arrCounts) {
          const arrLoc = L('modal.changes.arr_summary', { oldN: item.arrCounts.oldN, newN: item.arrCounts.newN });
          const arrSpan = document.createElement('span');
          arrSpan.className = 'changes-val-new';
          arrSpan.textContent = (arrLoc && arrLoc !== 'modal.changes.arr_summary')
            ? arrLoc
            : `原 ${item.arrCounts.oldN} 筆 ➔ 現 ${item.arrCounts.newN} 筆`;
          valsDiv.appendChild(arrSpan);
        } else {
          const objFmt = formatComplexChangeSummary(item);
          if (objFmt && objFmt.kind === 'summary') {
            const sumSp = document.createElement('span');
            sumSp.className = 'mini-tag';
            sumSp.style.cssText = 'color:#f9e2af; border-color:#f9e2af55; background:rgba(249,226,175,0.08); cursor:help;';
            sumSp.textContent = objFmt.text;
            if (objFmt.tip) sumSp.title = objFmt.tip;
            valsDiv.appendChild(sumSp);
          } else {
            const oldSp = document.createElement('span');
            oldSp.className = 'changes-val-old';
            oldSp.textContent = (objFmt && objFmt.kind === 'pair') ? objFmt.oldText : formatChangeValDisplay(item.oldVal, false);
            const arrowSp = document.createElement('span');
            arrowSp.style.color = '#7f849c';
            arrowSp.textContent = ' ➔ ';
            const newSp = document.createElement('span');
            newSp.className = 'changes-val-new';
            newSp.textContent = (objFmt && objFmt.kind === 'pair') ? objFmt.newText : formatChangeValDisplay(item.newVal, true);
            valsDiv.append(oldSp, arrowSp, newSp);
          }
        }
        row.appendChild(valsDiv);

        // 3) 右側操作區（復原鈕 ↺ 一律置左，前往檢視 ↗ 置右）
        const actsDiv = document.createElement('div');
        actsDiv.className = 'changes-row-acts';

        if (item.safetyLevel !== 'high_coupling' && item.revertSpec) {
          const revBtn = document.createElement('button');
          revBtn.type = 'button';
          revBtn.className = 'revert-btn';
          revBtn.textContent = btnRevLbl;
          revBtn.onclick = () => {
            if (typeof revertSaveChange === 'function') {
              const res = revertSaveChange(saveData, item.revertSpec, initialSaveData);
              if (res?.ok) notifyDataChanged();
            }
          };
          actsDiv.appendChild(revBtn);
        } else if (item.safetyLevel === 'high_coupling') {
          const hcTag = document.createElement('span');
          hcTag.className = 'mini-tag warn';
          hcTag.textContent = hcTagLbl;
          actsDiv.appendChild(hcTag);
        }

        if (item.jumpTarget) {
          const jumpBtn = document.createElement('button');
          jumpBtn.type = 'button';
          jumpBtn.className = 'small-btn secondary';
          jumpBtn.textContent = btnJumpLbl;
          jumpBtn.onclick = () => executeChangeJumpTarget(item.jumpTarget);
          actsDiv.appendChild(jumpBtn);
        }

        row.appendChild(actsDiv);
        card.appendChild(row);
      });

      listHost.appendChild(card);
    });

    if (shownCount === 0) {
      const empF = document.createElement('div');
      empF.className = 'hint';
      empF.style.color = '#7f849c';
      const empFLoc = L('modal.changes.empty_filter');
      empF.textContent = (empFLoc && empFLoc !== 'modal.changes.empty_filter')
        ? empFLoc
        : '目前分類或搜尋條件下沒有符合的異動項目。';
      listHost.appendChild(empF);
    }
  };

  renderChangesListOnly();

  // --- 底部操作列（左：↺ 全部復原；右：✕ 關閉 ＋ 💾 匯出存檔） ---
  const footer = document.createElement('div');
  footer.className = 'changes-footer';

  const revAllBtn = document.createElement('button');
  revAllBtn.type = 'button';
  revAllBtn.className = 'small-btn secondary';
  revAllBtn.disabled = summary.totalCount === 0;
  revAllBtn.textContent = L('app.revert_all');
  revAllBtn.onclick = () => {
    if (typeof executeRevertAllChanges === 'function') executeRevertAllChanges();
  };

  const footerRight = document.createElement('div');
  footerRight.style.cssText = 'display:flex; align-items:center; gap:8px; flex-wrap:wrap;';

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'small-btn secondary';
  closeBtn.textContent = L('common.close');
  closeBtn.onclick = () => { if (typeof closeModal === 'function') closeModal(); };

  const expBtn = document.createElement('button');
  expBtn.type = 'button';
  expBtn.className = 'small-btn green-btn';
  if (isExport) {
    const expConfLoc = L('modal.changes.btn_export_confirm');
    expBtn.textContent = (expConfLoc && expConfLoc !== 'modal.changes.btn_export_confirm')
      ? expConfLoc
      : '💾 確認無誤，立即匯出';
  } else {
    expBtn.textContent = L('app.export_save');
  }
  expBtn.onclick = () => {
    if (typeof closeAllModals === 'function') closeAllModals(true);
    if (typeof executeSaveFileExport === 'function') executeSaveFileExport();
  };

  footerRight.append(closeBtn, expBtn);
  footer.append(revAllBtn, footerRight);
  wrap.appendChild(footer);

  body.appendChild(wrap);
}
