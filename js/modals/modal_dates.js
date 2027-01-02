// === 共用彈窗：全角色約會計畫 (date_plans) 編輯器（v4.9.3：四視角切換 ＋ 雙向撞期警告 ＋ 條件鍵保留 ＋ 女角約會地點歷史） ===

function _dtL(key, fallback, vars = null) {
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

function _dtRoomLabel(roomId) {
  if (!roomId) return '—';
  if (typeof formatDynamicRoomLabel === 'function') {
    return formatDynamicRoomLabel(roomId, { withBuildingPrefix: true });
  }
  const loc = (typeof L === 'function') ? L(`map.room.${roomId}`) : '';
  return (loc && loc !== `map.room.${roomId}`) ? loc : roomId;
}

function _buildOngoingDatesSection(shownOngoing, rerenderSelf, isEmbedded) {
  const sec = document.createElement('div');
  sec.className = 'date-now-section';

  const head = document.createElement('div');
  head.className = 'date-now-sec-head';
  const hTitle = document.createElement('strong');
  hTitle.style.color = '#f9e2af';
  hTitle.textContent = _dtL('modal.dates.ongoing.sec_title', '☕ 進行中約會（{n} 組）', { n: shownOngoing.length });
  const hSub = document.createElement('span');
  hSub.className = 'hint';
  hSub.style.margin = '0';
  hSub.textContent = _dtL('modal.dates.ongoing.sec_hint', '可直接增減行程站點、調整目前站數 (at)／氣氛 (fun)／主角目擊，或安全中斷約會；行程換站時遊戲會自動讓雙方匯合。');
  head.append(hTitle, hSub);
  sec.appendChild(head);

  const spotBase = (typeof ONGOING_DATE_SPOT_POOL !== 'undefined' && Array.isArray(ONGOING_DATE_SPOT_POOL))
    ? ONGOING_DATE_SPOT_POOL
    : (typeof KNOWN_DATE_SPOT_IDS !== 'undefined' && Array.isArray(KNOWN_DATE_SPOT_IDS) ? KNOWN_DATE_SPOT_IDS : []);

  const afterMutate = () => {
    notifyDataChanged();
    rerenderSelf();
  };

  shownOngoing.forEach(item => {
    const { manKey, heroKey, course, at, isPastLastStop, currentRoom, manRoom, heroRoom, isLocationSynced, fun, seenPc, hasChanges, initDateNow } = item;
    const mName = saveData?.men?.[manKey]?.name || manKey;
    const hName = getHeroineName(heroKey, true);

    const card = document.createElement('div');
    card.className = 'date-now-card';

    // Top header row
    const top = document.createElement('div');
    top.className = 'date-now-head';

    const left = document.createElement('div');
    left.className = 'date-now-head-left';

    const liveBadge = document.createElement('span');
    liveBadge.className = 'mini-tag warn';
    liveBadge.textContent = _dtL('modal.dates.ongoing.badge_live', '☕ 約會中');

    const mLink = document.createElement('span');
    mLink.className = 'char-link';
    mLink.style.fontWeight = 'bold';
    mLink.textContent = `🧑 ${mName}`;
    mLink.onclick = () => {
      if (!isEmbedded && typeof closeAllModals === 'function') closeAllModals(true);
      if (typeof switchSection === 'function') switchSection('characters', `man:${manKey}`);
    };

    const cross = document.createElement('span');
    cross.style.color = 'var(--text-muted)';
    cross.textContent = '×';

    const hLink = document.createElement('span');
    hLink.className = `char-link hc-${heroKey}`;
    hLink.style.fontWeight = 'bold';
    hLink.textContent = `🎀 ${hName}`;
    hLink.onclick = () => {
      if (!isEmbedded && typeof closeAllModals === 'function') closeAllModals(true);
      if (typeof switchSection === 'function') switchSection('characters', `hero:${heroKey}`);
    };

    const progTag = document.createElement('span');
    progTag.className = `mini-tag ${isPastLastStop ? 'warn' : 'info'}`;
    progTag.textContent = isPastLastStop
      ? _dtL('modal.dates.ongoing.progress_end', '🏁 已達末站外（at={at}/{len} · 待結算）', { at, len: course.length })
      : _dtL('modal.dates.ongoing.progress_at', '📍 第 {cur} / {len} 站：{room}', { cur: at + 1, len: course.length, room: _dtRoomLabel(currentRoom) });

    left.append(liveBadge, mLink, cross, hLink, progTag);

    if (!isLocationSynced && currentRoom) {
      const unsyncTag = document.createElement('span');
      unsyncTag.className = 'mini-tag';
      unsyncTag.title = _dtL('modal.dates.ongoing.unsync_tip', '目前位置：男方 {mRoom} ／ 女方 {hRoom}（換站時遊戲會自動匯合，或可按右側同步移動）', {
        mRoom: _dtRoomLabel(manRoom),
        hRoom: _dtRoomLabel(heroRoom)
      });
      unsyncTag.textContent = _dtL('modal.dates.ongoing.unsync_badge', '🧭 雙方暫不同室');
      left.appendChild(unsyncTag);
    }

    const right = document.createElement('div');
    right.className = 'date-now-head-actions';

    if (currentRoom) {
      const syncBtn = document.createElement('button');
      syncBtn.type = 'button';
      syncBtn.className = 'small-btn secondary';
      syncBtn.textContent = _dtL('modal.dates.ongoing.btn_sync_room', '📍 同步雙方至此站');
      syncBtn.disabled = isLocationSynced;
      syncBtn.onclick = () => {
        if (syncOngoingDateParticipantsRoom(saveData, manKey)) afterMutate();
      };
      right.appendChild(syncBtn);
    }

    const endSoonBtn = document.createElement('button');
    endSoonBtn.type = 'button';
    endSoonBtn.className = 'small-btn info-btn';
    endSoonBtn.textContent = _dtL('modal.dates.ongoing.btn_end_soon', '⏭️ 設為末站待結束');
    endSoonBtn.title = _dtL('modal.dates.ongoing.btn_end_soon.tip', '將進度設為超過最後一站（at = 總站數），推進數個 tick 後將自然走完並結算');
    endSoonBtn.disabled = isPastLastStop;
    endSoonBtn.onclick = () => {
      if (setOngoingDateAt(saveData, manKey, course.length)) afterMutate();
    };
    right.appendChild(endSoonBtn);

    if (hasChanges) {
      const revAllBtn = document.createElement('button');
      revAllBtn.type = 'button';
      revAllBtn.className = 'small-btn secondary';
      revAllBtn.textContent = _dtL('modal.dates.ongoing.btn_revert', '↺ 還原');
      revAllBtn.onclick = () => {
        revertOngoingDate(saveData, initialSaveData, manKey);
        afterMutate();
      };
      right.appendChild(revAllBtn);
    }

    const stopBtn = document.createElement('button');
    stopBtn.type = 'button';
    stopBtn.className = 'small-btn danger-btn';
    stopBtn.textContent = _dtL('modal.dates.ongoing.btn_abort', '🛑 中斷約會');
    stopBtn.title = _dtL('modal.dates.ongoing.btn_abort.tip', '直接刪除進行中約會紀錄 (date_now)，雙方立即恢復自由互動');
    stopBtn.onclick = async () => {
      if (!(await showConfirmDialog(_dtL('modal.dates.ongoing.confirm_abort', '確定要立即中斷【{man} × {hero}】的進行中約會嗎？（雙方將恢復一般互動，可由本次異動確認還原）', { man: mName, hero: hName }), { danger: true }))) return;
      if (cancelOngoingDate(saveData, manKey)) afterMutate();
    };
    right.appendChild(stopBtn);

    top.append(left, right);
    card.appendChild(top);

    // Course route editor strip
    const courseWrap = document.createElement('div');
    courseWrap.className = 'date-now-course';

    const cLbl = document.createElement('span');
    cLbl.className = 'date-now-course-lbl';
    cLbl.textContent = _dtL('modal.dates.ongoing.course_lbl', '🗺️ 約會行程：');
    courseWrap.appendChild(cLbl);

    if (isOngoingDateFieldChanged(initialSaveData, saveData, manKey, 'course')) {
      const cRev = document.createElement('button');
      cRev.type = 'button';
      cRev.className = 'revert-btn';
      cRev.textContent = '↺';
      cRev.title = L('common.revert_to', { val: Array.isArray(initDateNow?.course) ? initDateNow.course.join(' → ') : '' });
      cRev.onclick = () => {
        revertOngoingDateField(saveData, initialSaveData, manKey, 'course');
        afterMutate();
      };
      courseWrap.appendChild(cRev);
    }

    course.forEach((spotId, idx) => {
      if (idx > 0) {
        const arr = document.createElement('span');
        arr.className = 'date-now-arrow';
        arr.textContent = '➔';
        courseWrap.appendChild(arr);
      }

      const stopBox = document.createElement('div');
      const isCur = idx === at;
      const isDone = idx < at;
      stopBox.className = `date-now-stop ${isCur ? 'is-current' : (isDone ? 'is-done' : '')}`;

      const idxBtn = document.createElement('button');
      idxBtn.type = 'button';
      idxBtn.className = 'date-now-stop-idx';
      idxBtn.textContent = `#${idx + 1}`;
      idxBtn.title = _dtL('modal.dates.ongoing.set_at_tip', '點擊切換目前進度至此站 (at = {n})', { n: idx });
      idxBtn.onclick = () => {
        if (setOngoingDateAt(saveData, manKey, idx)) afterMutate();
      };

      const sel = document.createElement('select');
      sel.className = 'w-sel-auto date-now-stop-sel';
      const choices = spotBase.slice();
      if (spotId && !choices.includes(spotId)) choices.unshift(spotId);
      choices.forEach(rid => {
        const o = document.createElement('option');
        o.value = rid;
        o.textContent = _dtRoomLabel(rid);
        if (rid === spotId) o.selected = true;
        sel.appendChild(o);
      });
      sel.onchange = (e) => {
        if (setOngoingDateCourseStop(saveData, manKey, idx, e.target.value)) afterMutate();
      };

      stopBox.append(idxBtn, sel);

      if (course.length > 1) {
        const delStopBtn = document.createElement('button');
        delStopBtn.type = 'button';
        delStopBtn.className = 'date-now-stop-del';
        delStopBtn.textContent = '✕';
        delStopBtn.title = _dtL('modal.dates.ongoing.del_stop_tip', '移除此行程站點');
        delStopBtn.onclick = () => {
          if (removeOngoingDateCourseStop(saveData, manKey, idx)) afterMutate();
        };
        stopBox.appendChild(delStopBtn);
      }

      courseWrap.appendChild(stopBox);
    });

    const addStopBtn = document.createElement('button');
    addStopBtn.type = 'button';
    addStopBtn.className = 'small-btn green-btn';
    addStopBtn.textContent = _dtL('modal.dates.ongoing.btn_add_stop', '➕ 加長一站');
    addStopBtn.onclick = () => {
      if (addOngoingDateCourseStop(saveData, manKey)) afterMutate();
    };
    courseWrap.appendChild(addStopBtn);
    card.appendChild(courseWrap);

    // Controls row: at / fun / seen_pc
    const ctrlRow = document.createElement('div');
    ctrlRow.className = 'date-now-controls';

    // at
    const atItem = document.createElement('div');
    atItem.className = 'date-now-ctrl-item';
    const atLbl = document.createElement('span');
    atLbl.className = 'date-now-ctrl-lbl';
    atLbl.textContent = _dtL('modal.dates.ongoing.lbl_at', '目前站別索引 (at)');
    atLbl.title = _dtL('modal.dates.ongoing.tip_at', '0 起算；調小會重跑後續站點，設等於總站數會在數個 tick 後自然結束');
    atItem.appendChild(atLbl);
    if (isOngoingDateFieldChanged(initialSaveData, saveData, manKey, 'at')) {
      const rb = document.createElement('button');
      rb.type = 'button';
      rb.className = 'revert-btn';
      rb.textContent = '↺';
      rb.title = L('common.revert_to', { val: String(initDateNow?.at ?? 0) });
      rb.onclick = () => { revertOngoingDateField(saveData, initialSaveData, manKey, 'at'); afterMutate(); };
      atItem.appendChild(rb);
    }
    const atInp = document.createElement('input');
    atInp.type = 'number';
    atInp.min = '0';
    atInp.max = String(course.length);
    atInp.step = '1';
    atInp.className = 'w-xs';
    atInp.value = String(at);
    atInp.onchange = (e) => {
      if (setOngoingDateAt(saveData, manKey, e.target.value)) afterMutate();
    };
    atItem.appendChild(atInp);

    // fun
    const funItem = document.createElement('div');
    funItem.className = 'date-now-ctrl-item';
    const funLbl = document.createElement('span');
    funLbl.className = 'date-now-ctrl-lbl';
    funLbl.textContent = _dtL('modal.dates.ongoing.lbl_fun', '氣氛／開心度 (fun)');
    funLbl.title = _dtL('modal.dates.ongoing.tip_fun', '行程推進時累計；推測影響約會結束後是否銜接接吻、告白或親密等進階行動');
    funItem.appendChild(funLbl);
    if (isOngoingDateFieldChanged(initialSaveData, saveData, manKey, 'fun')) {
      const rb = document.createElement('button');
      rb.type = 'button';
      rb.className = 'revert-btn';
      rb.textContent = '↺';
      rb.title = L('common.revert_to', { val: String(initDateNow?.fun ?? 0) });
      rb.onclick = () => { revertOngoingDateField(saveData, initialSaveData, manKey, 'fun'); afterMutate(); };
      funItem.appendChild(rb);
    }
    const funInp = document.createElement('input');
    funInp.type = 'number';
    funInp.min = '-99';
    funInp.max = '999';
    funInp.step = '1';
    funInp.className = 'w-xs';
    funInp.value = String(fun);
    funInp.onchange = (e) => {
      if (setOngoingDateFun(saveData, manKey, e.target.value)) afterMutate();
    };
    funItem.appendChild(funInp);

    // seen_pc
    const seenItem = document.createElement('div');
    seenItem.className = 'date-now-ctrl-item';
    if (isOngoingDateFieldChanged(initialSaveData, saveData, manKey, 'seen_pc')) {
      const rb = document.createElement('button');
      rb.type = 'button';
      rb.className = 'revert-btn';
      rb.textContent = '↺';
      rb.title = L('common.revert_to', { val: String(Boolean(initDateNow?.seen_pc)) });
      rb.onclick = () => { revertOngoingDateField(saveData, initialSaveData, manKey, 'seen_pc'); afterMutate(); };
      seenItem.appendChild(rb);
    }
    const seenLbl = document.createElement('label');
    seenLbl.style.cssText = 'display:inline-flex; align-items:center; gap:6px; cursor:pointer; font-size:0.84em; color:var(--text-main);';
    const seenChk = document.createElement('input');
    seenChk.type = 'checkbox';
    seenChk.checked = seenPc;
    seenChk.onchange = (e) => {
      if (setOngoingDateSeenPc(saveData, manKey, e.target.checked)) afterMutate();
    };
    const seenSp = document.createElement('span');
    seenSp.textContent = _dtL('modal.dates.ongoing.lbl_seen_pc', '主角已目擊 (seen_pc)');
    seenLbl.append(seenChk, seenSp);
    seenItem.appendChild(seenLbl);

    ctrlRow.append(atItem, funItem, seenItem);
    card.appendChild(ctrlRow);
    sec.appendChild(card);
  });

  return sec;
}

let _dateModalScope = 'target';       // 'target' | 'all'
let _dateModalShowHistory = false;    // 是否展開「📍 約會地點歷史」
let _dateModalHistoryHero = '';       // 主角／全部視角下檢視地點歷史所選女角 ID
let _lastAddedDatePlanRef = null;     // 標記本次剛新增的約會物件參考（高光＋NEW 徽章）
let _shouldScrollToNewDatePlan = false;

if (typeof registerSessionResetHook === 'function') {
  registerSessionResetHook(() => {
    _dateModalScope = 'target';
    _dateModalShowHistory = false;
    _dateModalHistoryHero = '';
    _lastAddedDatePlanRef = null;
    _shouldScrollToNewDatePlan = false;
  });
}

function openDatePlansModal(targetType = 'all', targetKey = null) {
  if (!saveData) return;
  const effType = (targetType === 'pc' || targetType === 'man' || targetType === 'hero') ? targetType : 'all';
  const effKey = effType === 'pc' ? 'pc' : (targetKey ? String(targetKey) : null);

  let modalTitle = '';
  if (effType === 'pc') {
    if (!saveData.pc) return;
    modalTitle = L('modal.dates.title', { name: saveData.pc.name || L('common.pc_default') });
  } else if (effType === 'man') {
    if (!effKey || !saveData.men?.[effKey]) return;
    modalTitle = L('modal.dates.title', { name: saveData.men[effKey].name || effKey });
  } else if (effType === 'hero') {
    if (!effKey || !saveData.heroines?.[effKey]) return;
    _dateModalHistoryHero = effKey;
    modalTitle = L('modal.dates.title', { name: getHeroineName(effKey, true) });
  } else {
    const allTitleLoc = L('modal.dates.title_all');
    modalTitle = (allTitleLoc && allTitleLoc !== 'modal.dates.title_all') ? allTitleLoc : '📅 全存檔約會計畫總覽';
  }

  _dateModalScope = (effType === 'all') ? 'all' : 'target';
  _dateModalShowHistory = false;
  _lastAddedDatePlanRef = null;
  _shouldScrollToNewDatePlan = false;

  // B7A-BUG-03：僅傳入識別鍵，每次重繪皆即時自 saveData 讀取最新資料防閉包鎖死
  openModal(modalTitle, (modalBody) => {
    renderDatePlansModalContent(modalBody, effType, effKey);
  });
}

function renderDatePlansModalContent(body, targetType = 'all', targetKey = null, opts = null) {
  const isEmbedded = Boolean(opts && opts.embedded);
  if (!saveData) {
    if (!isEmbedded && typeof closeModal === 'function') closeModal();
    return;
  }

  let targetName = '';
  if (targetType === 'pc') {
    if (!saveData.pc) { if (!isEmbedded && typeof closeModal === 'function') closeModal(); return; }
    targetName = saveData.pc.name || L('common.pc_default');
  } else if (targetType === 'man') {
    if (!targetKey || !saveData.men?.[targetKey]) { if (!isEmbedded && typeof closeModal === 'function') closeModal(); return; }
    targetName = saveData.men[targetKey].name || targetKey;
  } else if (targetType === 'hero') {
    if (!targetKey || !saveData.heroines?.[targetKey]) { if (!isEmbedded && typeof closeModal === 'function') closeModal(); return; }
    targetName = getHeroineName(targetKey, true);
  }

  const curDay = Number(saveData.day) || 1;
  const curSlot = String(saveData.slot || 'early');
  const hKeys = getAllHeroineKeys().filter(k => Boolean(saveData.heroines?.[k]));
  const activeMen = (typeof getActiveManKeys === 'function')
    ? getActiveManKeys(saveData)
    : Object.keys(saveData.men || {}).filter(k => saveData.men[k] && !saveData.men[k].gone);
  const sep = (typeof window !== 'undefined' && window.CURRENT_LANG_CODE === 'en') ? ', ' : '、';

  // 純瀏覽唯讀彙整全存檔約會計畫（零寫入，且已排除 gone 房客）
  const allPlans = (typeof collectAllDatePlans === 'function') ? collectAllDatePlans(saveData) : [];
  const targetPlans = allPlans.filter(entry => {
    if (targetType === 'pc') return entry.ownerType === 'pc';
    if (targetType === 'man') return entry.ownerType === 'man' && entry.ownerKey === targetKey;
    if (targetType === 'hero') return entry.withKey === targetKey;
    return true;
  });

  const isAllScope = (targetType === 'all' || _dateModalScope === 'all');
  const shownPlans = isAllScope ? allPlans : targetPlans;
  const conflicts = (typeof detectDatePlanConflicts === 'function')
    ? detectDatePlanConflicts(allPlans)
    : { byUid: new Map(), totalConflictPlans: 0, hasAnyConflict: false };

  const rerenderSelf = () => {
    if (isEmbedded) {
      if (body) {
        body.innerHTML = '';
        renderDatePlansModalContent(body, targetType, targetKey, opts);
      }
      return;
    }
    if (typeof activeModalRenderer === 'function' && activeModalRenderer) activeModalRenderer();
  };

  const wrap = document.createElement('div');
  wrap.className = isEmbedded ? 'card dates-modal-body dates-embedded' : 'dates-modal-body';

  // ==========================================
  // 1. 頂部列（對齊情報彈窗排版；純文字說明零 HTML 標籤）
  // ==========================================
  const topBar = document.createElement('div');
  topBar.style.cssText = 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;';

  const leftGrp = document.createElement('div');
  leftGrp.style.cssText = 'display:flex; align-items:center; gap:8px; flex-wrap:wrap; flex:1;';

  if (targetType !== 'all') {
    const seg = document.createElement('div');
    seg.className = 'ov-seg-group';
    const scopeTgtLoc = L('modal.dates.scope_target', { name: targetName, n: targetPlans.length });
    const scopeTgtLbl = (scopeTgtLoc && scopeTgtLoc !== 'modal.dates.scope_target')
      ? scopeTgtLoc
      : `${targetName} (${targetPlans.length})`;
    [
      { id: 'target', label: scopeTgtLbl },
      { id: 'all',    label: L('modal.intel.scope_all', { n: allPlans.length }) }
    ].forEach(sc => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `ov-seg-btn ${_dateModalScope === sc.id ? 'active' : ''}`;
      b.textContent = sc.label;
      b.onclick = () => {
        _dateModalScope = sc.id;
        rerenderSelf();
      };
      seg.appendChild(b);
    });
    leftGrp.appendChild(seg);
  }

  const dayTag = document.createElement('span');
  dayTag.className = 'badge-day';
  dayTag.style.cssText = 'border-color:#89dceb88; color:#89dceb; font-weight:bold;';
  dayTag.textContent = L('modal.intel.cur_day_tag', { day: curDay });
  leftGrp.appendChild(dayTag);

  const summarySpan = document.createElement('span');
  summarySpan.className = 'hint';
  summarySpan.style.margin = '0';
  const sumPlainLoc = L('modal.dates.summary_plain');
  summarySpan.textContent = (sumPlainLoc && sumPlainLoc !== 'modal.dates.summary_plain')
    ? sumPlainLoc
    : '可直接調整日期、時段、對象與赴約狀態，系統將自動檢查同日同時段撞期。';
  leftGrp.appendChild(summarySpan);
  topBar.appendChild(leftGrp);

  const rightGrp = document.createElement('div');
  rightGrp.style.cssText = 'display:flex; align-items:center; gap:6px; flex-wrap:wrap;';

  const canShowHistory = (targetType === 'pc' || targetType === 'hero' || isAllScope) && hKeys.length > 0;
  if (canShowHistory) {
    const histBtn = document.createElement('button');
    histBtn.type = 'button';
    histBtn.className = `small-btn ${_dateModalShowHistory ? 'info-btn' : 'secondary'}`;
    const histLblLoc = L('modal.dates.btn_history');
    histBtn.textContent = (histLblLoc && histLblLoc !== 'modal.dates.btn_history') ? histLblLoc : '📍 約會地點歷史';
    histBtn.onclick = () => {
      _dateModalShowHistory = !_dateModalShowHistory;
      rerenderSelf();
    };
    rightGrp.appendChild(histBtn);
  }

  const addBtn = document.createElement('button');
  addBtn.type = 'button';
  addBtn.className = 'small-btn green-btn';
  addBtn.textContent = L('modal.dates.btn_add');
  addBtn.disabled = hKeys.length === 0;
  addBtn.onclick = () => {
    if (hKeys.length === 0) return;
    let createdPlan = null;
    if (targetType === 'man' && !isAllScope) {
      const mObj = saveData.men?.[targetKey];
      if (!mObj) return;
      if (!Array.isArray(mObj.date_plans)) mObj.date_plans = [];
      createdPlan = {
        day: curDay + 1,
        slot: 'evening',
        with: hKeys[0],
        met: false
      };
      mObj.date_plans.push(createdPlan);
    } else {
      if (!saveData.pc) return;
      if (!Array.isArray(saveData.pc.date_plans)) saveData.pc.date_plans = [];
      const pickedWith = (targetType === 'hero' && targetKey && hKeys.includes(targetKey))
        ? targetKey
        : hKeys[0];
      createdPlan = {
        day: curDay + 1,
        slot: 'evening',
        with: pickedWith,
        met: false,
        made: `${curDay}:${curSlot}`
      };
      saveData.pc.date_plans.push(createdPlan);
    }
    _lastAddedDatePlanRef = createdPlan;
    _shouldScrollToNewDatePlan = true;
    notifyDataChanged();
  };
  rightGrp.appendChild(addBtn);
  topBar.appendChild(rightGrp);
  wrap.appendChild(topBar);

  // ==========================================
  // 2. 📍 女角約會地點歷史面板（嚴格唯讀零寫入）
  // ==========================================
  if (canShowHistory && _dateModalShowHistory && typeof getHeroineDateSpotStats === 'function') {
    const isHeroLocked = (targetType === 'hero' && !isAllScope && targetKey && hKeys.includes(targetKey));
    let pickedHero = isHeroLocked ? targetKey : _dateModalHistoryHero;
    if (!pickedHero || !hKeys.includes(pickedHero)) {
      const fromPlans = shownPlans.find(e => e.withKey && hKeys.includes(e.withKey))?.withKey || '';
      const fromVisited = hKeys.find(hk => getHeroineDateSpotStats(hk, saveData).visitedSpotCount > 0) || '';
      pickedHero = fromPlans || fromVisited || hKeys[0];
      _dateModalHistoryHero = pickedHero;
    }

    const stats = getHeroineDateSpotStats(pickedHero, saveData);
    const pickedHeroName = getHeroineName(pickedHero, true);

    const histCard = document.createElement('div');
    histCard.className = 'card date-history-panel';
    histCard.style.marginBottom = '12px';

    const histHead = document.createElement('div');
    histHead.style.cssText = 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:8px; padding-bottom:6px; border-bottom:1px dashed #313244;';

    const hTitle = document.createElement('strong');
    hTitle.style.cssText = 'font-size:0.88em; color:#89dceb;';
    const hTitleLoc = L('modal.dates.history_title', {
      name: pickedHeroName,
      total: stats.totalVisits,
      spots: stats.visitedSpotCount
    });
    hTitle.textContent = (hTitleLoc && hTitleLoc !== 'modal.dates.history_title')
      ? hTitleLoc
      : `📍 ${pickedHeroName} 約會地點歷史（累計 ${stats.totalVisits} 次 · 已訪 ${stats.visitedSpotCount} 處）`;
    histHead.appendChild(hTitle);

    if (!isHeroLocked) {
      const hSel = document.createElement('select');
      hSel.className = 'w-sel-auto';
      hKeys.forEach(hk => {
        const st = getHeroineDateSpotStats(hk, saveData);
        const o = document.createElement('option');
        o.value = hk;
        o.textContent = `🎀 ${getHeroineName(hk, true)} (${st.visitedSpotCount})`;
        if (hk === pickedHero) o.selected = true;
        hSel.appendChild(o);
      });
      hSel.onchange = (e) => {
        _dateModalHistoryHero = e.target.value;
        rerenderSelf();
      };
      histHead.appendChild(hSel);
    }
    histCard.appendChild(histHead);

    const formatSpotName = (roomId) => {
      const loc = L(`map.room.${roomId}`);
      return (loc && loc !== `map.room.${roomId}`) ? loc : roomId;
    };

    // 已造訪地點區
    const visRow = document.createElement('div');
    visRow.style.cssText = 'display:flex; flex-wrap:wrap; align-items:center; gap:5px; margin-bottom:6px; font-size:0.82em;';
    const visLbl = document.createElement('span');
    visLbl.style.color = '#a6adc8';
    const visLblLoc = L('modal.dates.history_visited');
    visLbl.textContent = (visLblLoc && visLblLoc !== 'modal.dates.history_visited') ? visLblLoc : '已造訪地點：';
    visRow.appendChild(visLbl);

    if (stats.visited.length === 0) {
      const noneSpan = document.createElement('span');
      noneSpan.style.color = '#7f849c';
      const noneLoc = L('modal.dates.history_none', { hero: pickedHero });
      noneSpan.textContent = (noneLoc && noneLoc !== 'modal.dates.history_none')
        ? noneLoc
        : `目前尚無約會地點紀錄（heroines.${pickedHero}.dates 為空）。`;
      visRow.appendChild(noneSpan);
    } else {
      stats.visited.forEach(item => {
        const chip = document.createElement('span');
        chip.className = 'mini-tag info';
        chip.textContent = `${formatSpotName(item.roomId)} ×${item.count} (Day ${item.day})`;
        chip.title = item.roomId;
        visRow.appendChild(chip);
      });
    }
    histCard.appendChild(visRow);

    // 尚未造訪地點區
    const unvisRow = document.createElement('div');
    unvisRow.style.cssText = 'display:flex; flex-wrap:wrap; align-items:center; gap:5px; font-size:0.82em;';
    const unvisLbl = document.createElement('span');
    unvisLbl.style.color = '#a6adc8';
    const unvisLblLoc = L('modal.dates.history_unvisited');
    unvisLbl.textContent = (unvisLblLoc && unvisLblLoc !== 'modal.dates.history_unvisited') ? unvisLblLoc : '尚未造訪之已知約會點：';
    unvisRow.appendChild(unvisLbl);

    if (stats.unvisited.length === 0) {
      const doneChip = document.createElement('span');
      doneChip.className = 'mini-tag';
      doneChip.style.cssText = 'border-color:#a6e3a188; color:#a6e3a1; background:#a6e3a118;';
      const doneLoc = L('modal.dates.history_all_visited');
      doneChip.textContent = (doneLoc && doneLoc !== 'modal.dates.history_all_visited') ? doneLoc : '已全數造訪！';
      unvisRow.appendChild(doneChip);
    } else {
      stats.unvisited.forEach(rId => {
        const chip = document.createElement('span');
        chip.className = 'mini-tag';
        chip.style.cssText = 'border-style:dashed; border-color:#585b70; color:#7f849c; background:transparent;';
        chip.textContent = formatSpotName(rId);
        chip.title = rId;
        unvisRow.appendChild(chip);
      });
    }
    histCard.appendChild(unvisRow);
    wrap.appendChild(histCard);
  }

  // ==========================================
  // 2.5 ☕ 進行中約會 (men.*.date_now) 實況面板（有進行中約會才顯示，純瀏覽零寫入）
  // ==========================================
  const allOngoingDates = (typeof collectOngoingDates === 'function')
    ? collectOngoingDates(saveData, initialSaveData)
    : [];
  const shownOngoingDates = isAllScope
    ? allOngoingDates
    : allOngoingDates.filter(d => {
        if (targetType === 'man') return d.manKey === targetKey;
        if (targetType === 'hero') return d.heroKey === targetKey;
        return false;
      });
  if (shownOngoingDates.length > 0) {
    wrap.appendChild(_buildOngoingDatesSection(shownOngoingDates, rerenderSelf, isEmbedded));
  }

  // ==========================================
  // 3. 雙向撞期警告橫幅
  // ==========================================
  const shownConflictCount = shownPlans.filter(entry => conflicts.byUid.has(entry.uid)).length;
  if (shownConflictCount > 0) {
    const cfBar = document.createElement('div');
    cfBar.className = 'hint';
    cfBar.style.cssText = 'border:1px solid #f38ba888; border-left:3px solid #f38ba8; background:rgba(243,139,168,0.1); color:#f38ba8; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;';

    const cfTxt = document.createElement('span');
    const cfBannerLoc = L('modal.dates.conflict_banner', { n: shownConflictCount });
    cfTxt.textContent = (cfBannerLoc && cfBannerLoc !== 'modal.dates.conflict_banner')
      ? cfBannerLoc
      : `⚠️ 偵測到 ${shownConflictCount} 筆同日同時段約會撞期（不計赴約狀態），請留意可能造成事件衝突。`;
    cfBar.appendChild(cfTxt);

    if (targetType !== 'all' && !isAllScope) {
      const viewAllBtn = document.createElement('button');
      viewAllBtn.type = 'button';
      viewAllBtn.className = 'small-btn secondary';
      const vaLoc = L('modal.dates.btn_view_all_conflicts');
      viewAllBtn.textContent = (vaLoc && vaLoc !== 'modal.dates.btn_view_all_conflicts') ? vaLoc : '切換至全部檢視衝突';
      viewAllBtn.onclick = () => {
        _dateModalScope = 'all';
        rerenderSelf();
      };
      cfBar.appendChild(viewAllBtn);
    }
    wrap.appendChild(cfBar);
  }

  // ==========================================
  // 4. 空態檢查與約會計畫資料表
  // ==========================================
  if (shownPlans.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'hint';
    empty.style.color = '#7f849c';
    empty.textContent = L('modal.dates.empty');
    wrap.appendChild(empty);
    body.appendChild(wrap);
    return;
  }

  const showOwnerCol = (targetType === 'hero' || targetType === 'all' || isAllScope);

  const tblWrap = document.createElement('div');
  tblWrap.className = 'compare-wrap';
  tblWrap.style.padding = '8px';

  const tbl = document.createElement('table');
  tbl.className = 'rel-table';

  const thead = document.createElement('thead');
  const headTr = document.createElement('tr');
  const ownerThLoc = L('modal.dates.th_owner');
  const ownerThLbl = (ownerThLoc && ownerThLoc !== 'modal.dates.th_owner') ? ownerThLoc : '邀約方';
  const headCols = [];
  if (showOwnerCol) headCols.push([ownerThLbl, '']);
  headCols.push(
    [L('modal.dates.th_day'), L('common.param_prefix', { param: 'day' })],
    [L('modal.dates.th_slot'), L('common.param_prefix', { param: 'slot' })],
    [L('modal.dates.th_with'), L('common.param_prefix', { param: 'with' })],
    [L('modal.dates.th_met'), L('common.param_prefix', { param: 'met' })],
    [L('modal.dates.th_act'), '']
  );
  headCols.forEach(([lbl, tip]) => {
    const th = document.createElement('th');
    th.textContent = lbl;
    if (tip) th.title = tip;
    headTr.appendChild(th);
  });
  thead.appendChild(headTr);
  tbl.appendChild(thead);

  const tbody = document.createElement('tbody');
  const slotOpts = VERIFIED_OPTIONS.slot || [];
  const slotValSet = new Set(slotOpts.map(opt => opt.val));
  const pcDispName = saveData.pc?.name || L('common.pc_default');

  const tagHeroCfLoc = L('modal.dates.tag_hero_conflict');
  const tagHeroCfLbl = (tagHeroCfLoc && tagHeroCfLoc !== 'modal.dates.tag_hero_conflict') ? tagHeroCfLoc : '⚠️ 女角撞期';
  const tagOwnerCfLoc = L('modal.dates.tag_owner_conflict');
  const tagOwnerCfLbl = (tagOwnerCfLoc && tagOwnerCfLoc !== 'modal.dates.tag_owner_conflict') ? tagOwnerCfLoc : '⚠️ 重複邀約';

  let newlyAddedRowEl = null;

  shownPlans.forEach(entry => {
    const plan = entry.plan;
    const rowConflict = conflicts.byUid.get(entry.uid) || null;
    const isNewAdded = Boolean(_lastAddedDatePlanRef && plan === _lastAddedDatePlanRef);
    const tr = document.createElement('tr');
    if (isNewAdded) {
      tr.classList.add('date-new-row');
      newlyAddedRowEl = tr;
    }
    if (rowConflict) {
      tr.classList.add('date-conflict-row');
      tr.style.backgroundColor = 'rgba(243, 139, 168, 0.10)';
    }

    // ① 邀約方（showOwnerCol 時顯示，支援跨陣列搬移並保留條件鍵）
    if (showOwnerCol) {
      const tdOwner = document.createElement('td');
      const ownerSel = document.createElement('select');
      ownerSel.className = 'w-sel-auto';

      const validOwnerKeys = new Set(['pc', ...activeMen]);
      if (!validOwnerKeys.has(entry.ownerKey)) {
        const rawO = document.createElement('option');
        rawO.value = entry.ownerKey;
        rawO.textContent = L('common.raw_val', { val: entry.ownerName || entry.ownerKey });
        rawO.selected = true;
        ownerSel.appendChild(rawO);
      }

      if (saveData.pc) {
        const pcO = document.createElement('option');
        pcO.value = 'pc';
        pcO.textContent = `👤 ${pcDispName}`;
        if (entry.ownerKey === 'pc') pcO.selected = true;
        ownerSel.appendChild(pcO);
      }
      activeMen.forEach(mKey => {
        const o = document.createElement('option');
        o.value = mKey;
        o.textContent = `🧑 ${saveData.men[mKey]?.name || mKey}`;
        if (entry.ownerKey === mKey) o.selected = true;
        ownerSel.appendChild(o);
      });

      ownerSel.onchange = (e) => {
        const nextKey = e.target.value;
        const nextType = nextKey === 'pc' ? 'pc' : 'man';
        if (typeof moveDatePlanOwner === 'function') {
          const initRef = (typeof initialSaveData !== 'undefined') ? initialSaveData : null;
          const res = moveDatePlanOwner(saveData, entry.ownerType, entry.ownerKey, entry.planIdx, nextType, nextKey, initRef);
          if (res.ok) notifyDataChanged();
        }
      };
      if (isNewAdded) {
        const ownerWrap = document.createElement('div');
        ownerWrap.style.cssText = 'display:inline-flex; align-items:center; justify-content:center; gap:5px; flex-wrap:wrap;';
        const newTag = document.createElement('span');
        newTag.className = 'mini-tag date-new-badge';
        newTag.textContent = 'NEW';
        ownerWrap.append(newTag, ownerSel);
        tdOwner.appendChild(ownerWrap);
      } else {
        tdOwner.appendChild(ownerSel);
      }
      tr.appendChild(tdOwner);
    }

    // ② 約會日期 (day) + 重複邀約徽章
    const tdDay = document.createElement('td');
    const dayInp = document.createElement('input');
    dayInp.type = 'number';
    dayInp.min = '1';
    dayInp.className = 'w-num-sm';
    dayInp.value = plan.day ?? curDay;
    dayInp.onchange = (e) => {
      plan.day = Math.max(1, Math.floor(Number(e.target.value) || 1));
      notifyDataChanged();
    };
    if (isNewAdded && !showOwnerCol) {
      const dayWrap = document.createElement('div');
      dayWrap.style.cssText = 'display:inline-flex; align-items:center; justify-content:center; gap:5px; flex-wrap:wrap;';
      const newTag = document.createElement('span');
      newTag.className = 'mini-tag date-new-badge';
      newTag.textContent = 'NEW';
      dayWrap.append(newTag, dayInp);
      tdDay.appendChild(dayWrap);
    } else {
      tdDay.appendChild(dayInp);
    }
    if (rowConflict?.ownerConflict) {
      const badgeWrap = document.createElement('div');
      badgeWrap.style.marginTop = '3px';
      const ocTag = document.createElement('span');
      ocTag.className = 'mini-tag warn';
      ocTag.textContent = tagOwnerCfLbl;
      const namesStr = rowConflict.ownerConflictHeroines.join(sep);
      const ocTipLoc = L('modal.dates.tag_owner_conflict_tip', { names: namesStr });
      ocTag.title = (ocTipLoc && ocTipLoc !== 'modal.dates.tag_owner_conflict_tip')
        ? ocTipLoc
        : `同一邀約方同時段已另約其他女角：${namesStr}`;
      badgeWrap.appendChild(ocTag);
      tdDay.appendChild(badgeWrap);
    }
    tr.appendChild(tdDay);

    // ③ 時段 (slot，保留未知值保護)
    const tdSlot = document.createElement('td');
    const slotSel = document.createElement('select');
    slotSel.className = 'w-sel-auto';
    if (plan.slot !== undefined && !slotValSet.has(plan.slot)) {
      const rawOpt = document.createElement('option');
      rawOpt.value = String(plan.slot);
      rawOpt.textContent = L('common.raw_val', { val: plan.slot || '(empty)' });
      rawOpt.selected = true;
      slotSel.appendChild(rawOpt);
    }
    slotOpts.forEach(opt => {
      const o = document.createElement('option');
      o.value = opt.val;
      o.textContent = opt.label;
      if (opt.val === plan.slot) o.selected = true;
      slotSel.appendChild(o);
    });
    slotSel.onchange = (e) => { plan.slot = e.target.value; notifyDataChanged(); };
    tdSlot.appendChild(slotSel);
    tr.appendChild(tdSlot);

    // ④ 約會對象 (with，保留未知值保護) + 女角撞期徽章
    const tdWith = document.createElement('td');
    const withSel = document.createElement('select');
    withSel.className = 'w-sel-auto';
    if (plan.with !== undefined && !hKeys.includes(plan.with)) {
      const rawOpt = document.createElement('option');
      rawOpt.value = String(plan.with);
      rawOpt.textContent = L('common.raw_val', { val: plan.with || '(empty)' });
      rawOpt.selected = true;
      withSel.appendChild(rawOpt);
    }
    hKeys.forEach(hKey => {
      const o = document.createElement('option');
      o.value = hKey;
      o.textContent = getHeroineName(hKey, true);
      if (hKey === plan.with) o.selected = true;
      withSel.appendChild(o);
    });
    withSel.onchange = (e) => { plan.with = e.target.value; notifyDataChanged(); };
    tdWith.appendChild(withSel);
    if (rowConflict?.heroConflict) {
      const badgeWrap = document.createElement('div');
      badgeWrap.style.marginTop = '3px';
      const hcTag = document.createElement('span');
      hcTag.className = 'mini-tag warn';
      hcTag.textContent = tagHeroCfLbl;
      const partnersStr = rowConflict.heroConflictPartners.join(sep);
      const hcTipLoc = L('modal.dates.tag_hero_conflict_tip', { names: partnersStr });
      hcTag.title = (hcTipLoc && hcTipLoc !== 'modal.dates.tag_hero_conflict_tip')
        ? hcTipLoc
        : `同時段已有其他邀約方約此女角：${partnersStr}`;
      badgeWrap.appendChild(hcTag);
      tdWith.appendChild(badgeWrap);
    }
    tr.appendChild(tdWith);

    // ⑤ 已赴約 (met) + 附加條件鍵保留提示徽章（broke / broke_sex / with_pc）
    const tdMet = document.createElement('td');
    const metWrap = document.createElement('div');
    metWrap.style.cssText = 'display:inline-flex; align-items:center; justify-content:center; gap:5px;';
    const metChk = document.createElement('input');
    metChk.type = 'checkbox';
    metChk.checked = Boolean(plan.met);
    metChk.onchange = (e) => { plan.met = e.target.checked; notifyDataChanged(); };
    metWrap.appendChild(metChk);

    const extraKeys = ['broke', 'broke_sex', 'with_pc'].filter(k => Object.prototype.hasOwnProperty.call(plan, k));
    if (extraKeys.length > 0) {
      const exTag = document.createElement('span');
      exTag.className = 'mini-tag';
      exTag.textContent = '🏷️';
      const keysStr = extraKeys.join(', ');
      const exTipLoc = L('modal.dates.extra_keys_tip', { keys: keysStr });
      exTag.title = (exTipLoc && exTipLoc !== 'modal.dates.extra_keys_tip')
        ? exTipLoc
        : `已保留原始附加鍵名：${keysStr}`;
      metWrap.appendChild(exTag);
    }
    tdMet.appendChild(metWrap);
    tr.appendChild(tdMet);

    // ⑥ 操作（取消約會 ＋ 懶寫入刪空鍵復原）
    const tdAct = document.createElement('td');
    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'danger-btn';
    delBtn.textContent = L('modal.dates.btn_cancel');
    delBtn.onclick = () => {
      const ownerObj = entry.ownerType === 'pc' ? saveData.pc : saveData.men?.[entry.ownerKey];
      if (plan === _lastAddedDatePlanRef) _lastAddedDatePlanRef = null;
      if (ownerObj && Array.isArray(ownerObj.date_plans) && entry.planIdx >= 0 && entry.planIdx < ownerObj.date_plans.length) {
        ownerObj.date_plans.splice(entry.planIdx, 1);
        if (ownerObj.date_plans.length === 0) {
          const initRef = (typeof initialSaveData !== 'undefined') ? initialSaveData : null;
          const hadInitKey = entry.ownerType === 'pc'
            ? (initRef?.pc?.date_plans !== undefined)
            : (initRef?.men?.[entry.ownerKey]?.date_plans !== undefined);
          if (!hadInitKey) delete ownerObj.date_plans;
        }
      }
      notifyDataChanged();
    };
    tdAct.appendChild(delBtn);
    tr.appendChild(tdAct);

    tbody.appendChild(tr);
  });

  tbl.appendChild(tbody);
  tblWrap.appendChild(tbl);
  wrap.appendChild(tblWrap);
  body.appendChild(wrap);

  if (newlyAddedRowEl && _shouldScrollToNewDatePlan) {
    _shouldScrollToNewDatePlan = false;
    requestAnimationFrame(() => {
      newlyAddedRowEl.scrollIntoView({ behavior: 'auto', block: 'nearest' });
    });
  }
}
