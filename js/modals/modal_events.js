// === 共用彈窗：特殊日期事件排程總覽（v4.9.3 方案 B：唯讀鎖定當日事件 ＋ 取消未來排程 ＋ 清理歷史宴會殘留） ===

function openSpecialEventsModal() {
  if (!saveData) return;
  const titleLoc = L('modal.events.title');
  const title = (titleLoc && titleLoc !== 'modal.events.title') ? titleLoc : '📅 特殊日期事件排程總覽';
  // B7A-BUG-03：每次重繪皆即時自 saveData 讀取最新資料，避免閉包鎖死舊狀態
  openModal(title, (modalBody) => {
    renderSpecialEventsModalContent(modalBody);
  });
}

function renderSpecialEventsModalContent(body, opts = null) {
  const isEmbedded = Boolean(opts && opts.embedded);
  if (!saveData) {
    if (!isEmbedded && typeof closeModal === 'function') closeModal();
    return;
  }

  const curDay = Number(saveData.day) || 1;
  const curSlot = String(saveData.slot || 'early');
  const slotLoc = L(`slot.${curSlot}`);
  const curSlotLbl = (slotLoc && slotLoc !== `slot.${curSlot}`) ? slotLoc : curSlot;
  const sep = (typeof window !== 'undefined' && window.CURRENT_LANG_CODE === 'en') ? ', ' : '、';

  const fmtEv = (id) => (typeof getDailyEventDef === 'function')
    ? getDailyEventDef(id)
    : { id, icon: '📅', label: id || '—', desc: '' };

  const goMacroLblLoc = L('modal.events.btn_go_macro');
  const goMacroLbl = (goMacroLblLoc && goMacroLblLoc !== 'modal.events.btn_go_macro')
    ? goMacroLblLoc
    : '🎉 前往事件劇本 ↗';

  const makeGoMacroBtn = () => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'small-btn';
    btn.textContent = goMacroLbl;
    btn.onclick = () => {
      if (typeof closeAllModals === 'function') closeAllModals();
      else if (typeof closeModal === 'function') closeModal();
      if (typeof openMacroWithPreset === 'function') openMacroWithPreset('daily_event');
    };
    return btn;
  };

  const wrap = document.createElement('div');
  wrap.className = isEmbedded ? 'events-modal-body events-embedded' : 'events-modal-body';

  // --- 頂部摘要列 ---
  const topBar = document.createElement('div');
  topBar.style.cssText = 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;';

  const leftTop = document.createElement('div');
  leftTop.style.cssText = 'display:flex; align-items:center; flex-wrap:wrap; gap:8px; flex:1;';

  const dayBadge = document.createElement('span');
  dayBadge.className = 'badge-day';
  dayBadge.textContent = `${L('modal.intel.cur_day_tag', { day: curDay })} (${curSlotLbl})`;
  leftTop.appendChild(dayBadge);

  if (!isEmbedded) {
    const hintSpan = document.createElement('span');
    hintSpan.style.cssText = 'font-size:0.83em; color:#a6adc8;';
    const hintLoc = L('modal.events.hint');
    hintSpan.textContent = (hintLoc && hintLoc !== 'modal.events.hint')
      ? hintLoc
      : '檢視當日與未來已排程之特殊日期事件；建立或調整排程請前往「⚙️ 系統與紀錄 ➔ 📅 特殊日期事件」。';
    leftTop.appendChild(hintSpan);
  }

  topBar.appendChild(leftTop);
  if (!isEmbedded) topBar.appendChild(makeGoMacroBtn());
  wrap.appendChild(topBar);

  const flags = (saveData.flags && typeof saveData.flags === 'object') ? saveData.flags : {};
  const todayEvId = String(flags.today_event?.id || '').trim();
  const nextEvObj = (flags.next_event && typeof flags.next_event === 'object') ? flags.next_event : null;
  const nextEvId = String(nextEvObj?.id || '').trim();
  const nextEvDay = nextEvId ? (Number(nextEvObj.day) || (curDay + 1)) : -1;

  const banquetGuestsObj = (flags.banquet_guests && typeof flags.banquet_guests === 'object') ? flags.banquet_guests : null;
  const banquetGuestDay = banquetGuestsObj ? Number(banquetGuestsObj.day) : NaN;
  const banquetGuestIds = Array.isArray(banquetGuestsObj?.ids) ? banquetGuestsObj.ids.filter(Boolean) : [];
  const hasBanquetLineDay = Object.prototype.hasOwnProperty.call(flags, 'banquet_line_day');

  const statusHost = isEmbedded ? document.createElement('div') : wrap;
  if (isEmbedded) {
    statusHost.className = 'events-status-grid';
    wrap.appendChild(statusHost);
  }

  // --- 區塊 A：☀️ 當日進行中事件（嚴格唯讀鎖定，禁止修改或移除） ---
  const cardToday = document.createElement('div');
  cardToday.className = 'card';
  cardToday.style.marginBottom = '12px';

  const hToday = document.createElement('h3');
  const hTodaySpan = document.createElement('span');
  const secTodayLoc = L('modal.events.sec_today');
  hTodaySpan.textContent = (secTodayLoc && secTodayLoc !== 'modal.events.sec_today')
    ? secTodayLoc
    : '☀️ 當日進行中事件';
  hTodaySpan.title = L('common.param_prefix', { param: 'flags.today_event' });
  hToday.appendChild(hTodaySpan);

  if (todayEvId) {
    const lockTag = document.createElement('span');
    lockTag.className = 'mini-tag warn';
    const lockLoc = L('modal.events.today_locked');
    lockTag.textContent = (lockLoc && lockLoc !== 'modal.events.today_locked')
      ? lockLoc
      : '🔒 運行中・不可移除';
    const lockTipLoc = L('modal.events.today_locked_tip');
    lockTag.title = (lockTipLoc && lockTipLoc !== 'modal.events.today_locked_tip')
      ? lockTipLoc
      : '當日事件已於清晨啟動運行，為避免遊戲對話與狀態異常，不允許中途移除。';
    hToday.appendChild(lockTag);
  }
  cardToday.appendChild(hToday);

  if (todayEvId) {
    const tDef = fmtEv(todayEvId);
    const infoBox = document.createElement('div');
    infoBox.style.cssText = 'display:flex; flex-direction:column; gap:6px; background:#11111b; border:1px solid #45475a; border-radius:6px; padding:10px 12px;';

    const titleLine = document.createElement('div');
    titleLine.style.cssText = 'display:flex; align-items:center; gap:8px; flex-wrap:wrap; font-size:0.95em;';
    const nameStrong = document.createElement('strong');
    nameStrong.style.color = '#f9e2af';
    nameStrong.textContent = `${tDef.icon} ${tDef.label}`;
    const idCode = document.createElement('code');
    idCode.style.cssText = 'font-size:0.82em; color:#7f849c;';
    idCode.textContent = todayEvId;
    titleLine.append(nameStrong, idCode);
    infoBox.appendChild(titleLine);

    if (tDef.desc) {
      const descLine = document.createElement('div');
      descLine.style.cssText = 'font-size:0.84em; color:#cdd6f4;';
      descLine.textContent = tDef.desc;
      infoBox.appendChild(descLine);
    }

    if (todayEvId === 'banquet' && banquetGuestsObj && banquetGuestDay === curDay && banquetGuestIds.length > 0) {
      const guestLine = document.createElement('div');
      guestLine.style.cssText = 'font-size:0.82em; color:#89dceb; margin-top:2px;';
      const names = banquetGuestIds.map(hk => getHeroineName(hk, true)).join(sep);
      const bgLblLoc = L('modal.events.banquet_guests_lbl');
      const bgLbl = (bgLblLoc && bgLblLoc !== 'modal.events.banquet_guests_lbl') ? bgLblLoc : '宴會賓客';
      guestLine.textContent = `🍶 ${bgLbl} (Day ${curDay}): ${names}`;
      guestLine.title = L('common.param_prefix', { param: 'flags.banquet_guests' });
      infoBox.appendChild(guestLine);
    }

    cardToday.appendChild(infoBox);
  } else {
    const emptyToday = document.createElement('div');
    emptyToday.style.cssText = 'color:#7f849c; font-size:0.86em;';
    const emptyTodayLoc = L('modal.events.today_empty');
    emptyToday.textContent = (emptyTodayLoc && emptyTodayLoc !== 'modal.events.today_empty')
      ? emptyTodayLoc
      : '今日沒有進行中的特殊日期事件。';
    cardToday.appendChild(emptyToday);
  }
  statusHost.appendChild(cardToday);

  // --- 區塊 B：📅 已排程之未來事件（檢視 ＋ 取消排程） ---
  const cardNext = document.createElement('div');
  cardNext.className = 'card';
  cardNext.style.marginBottom = '12px';

  const hNext = document.createElement('h3');
  const hNextSpan = document.createElement('span');
  const secNextLoc = L('modal.events.sec_next');
  hNextSpan.textContent = (secNextLoc && secNextLoc !== 'modal.events.sec_next')
    ? secNextLoc
    : '📅 已排程之未來事件';
  hNextSpan.title = L('common.param_prefix', { param: 'flags.next_event' });
  hNext.appendChild(hNextSpan);

  if (nextEvId) {
    const cancelBtn = document.createElement('button');
    cancelBtn.type = 'button';
    cancelBtn.className = 'danger-btn';
    const cancelLblLoc = L('modal.events.btn_cancel_next');
    cancelBtn.textContent = (cancelLblLoc && cancelLblLoc !== 'modal.events.btn_cancel_next')
      ? cancelLblLoc
      : '🗑️ 取消排程';
    cancelBtn.onclick = async () => {
      const nDef = fmtEv(nextEvId);
      const cfLoc = L('modal.events.confirm_cancel_next', { day: nextEvDay, name: nDef.label });
      const cfMsg = (cfLoc && cfLoc !== 'modal.events.confirm_cancel_next')
        ? cfLoc
        : `確定要取消已排程之【Day ${nextEvDay} ${nDef.label}】嗎？`;
      if (!(await showConfirmDialog(cfMsg, { danger: true }))) return;
      if (saveData.flags && Object.prototype.hasOwnProperty.call(saveData.flags, 'next_event')) {
        delete saveData.flags.next_event;
      }
      if (saveData.flags?.banquet_guests && Number(saveData.flags.banquet_guests.day) === nextEvDay) {
        const cfGuestLoc = L('modal.events.confirm_cancel_next_guests', { day: nextEvDay });
        const cfGuestMsg = (cfGuestLoc && cfGuestLoc !== 'modal.events.confirm_cancel_next_guests')
          ? cfGuestLoc
          : `偵測到同日（Day ${nextEvDay}）預寫之宴會賓客名單，是否一併移除？`;
        if (await showConfirmDialog(cfGuestMsg, { danger: true })) {
          delete saveData.flags.banquet_guests;
        }
      }
      notifyDataChanged();
    };
    hNext.appendChild(cancelBtn);
  }
  cardNext.appendChild(hNext);

  if (nextEvId) {
    const nDef = fmtEv(nextEvId);
    const offset = Math.max(0, nextEvDay - curDay);
    const infoBox = document.createElement('div');
    infoBox.style.cssText = 'display:flex; flex-direction:column; gap:6px; background:#11111b; border:1px solid #45475a; border-radius:6px; padding:10px 12px;';

    const titleLine = document.createElement('div');
    titleLine.style.cssText = 'display:flex; align-items:center; gap:8px; flex-wrap:wrap; font-size:0.95em;';
    const nextDayBadge = document.createElement('span');
    nextDayBadge.className = 'badge-day';
    const inDaysLoc = L('modal.events.next_in_days', { day: nextEvDay, offset });
    nextDayBadge.textContent = (inDaysLoc && inDaysLoc !== 'modal.events.next_in_days')
      ? inDaysLoc
      : `Day ${nextEvDay}（+${offset} 天）`;
    const nameStrong = document.createElement('strong');
    nameStrong.style.color = '#89b4fa';
    nameStrong.textContent = `${nDef.icon} ${nDef.label}`;
    const idCode = document.createElement('code');
    idCode.style.cssText = 'font-size:0.82em; color:#7f849c;';
    idCode.textContent = nextEvId;
    titleLine.append(nextDayBadge, nameStrong, idCode);
    infoBox.appendChild(titleLine);

    if (nDef.desc) {
      const descLine = document.createElement('div');
      descLine.style.cssText = 'font-size:0.84em; color:#cdd6f4;';
      descLine.textContent = nDef.desc;
      infoBox.appendChild(descLine);
    }

    const nextGuests = (nextEvId === 'banquet' && banquetGuestsObj && banquetGuestDay === nextEvDay)
      ? banquetGuestIds
      : [];
    if (nextGuests.length > 0) {
      const guestLine = document.createElement('div');
      guestLine.style.cssText = 'font-size:0.82em; color:#89dceb;';
      const bgLblLoc = L('modal.events.banquet_guests_lbl');
      const bgLbl = (bgLblLoc && bgLblLoc !== 'modal.events.banquet_guests_lbl') ? bgLblLoc : '宴會賓客';
      guestLine.textContent = `🍶 ${bgLbl} (Day ${nextEvDay}): ${nextGuests.map(hk => getHeroineName(hk, true)).join(sep)}`;
      guestLine.title = L('common.param_prefix', { param: 'flags.banquet_guests' });
      infoBox.appendChild(guestLine);
    }

    // 唯讀偵測該排程日是否與現有約會計畫撞日
    if (typeof detectDailyEventConflicts === 'function') {
      const cfInfo = detectDailyEventConflicts(saveData, {
        mode: 'next',
        eventId: nextEvId,
        targetDay: nextEvDay,
        banquetGuestIds: nextGuests
      });
      if (cfInfo.dateConflicts.length > 0) {
        const listStr = cfInfo.dateConflicts.map(dc => {
          const sLoc = L(`slot.${dc.slot}`);
          const sTxt = (sLoc && sLoc !== `slot.${dc.slot}`) ? sLoc : dc.slot;
          return `${dc.ownerName}×${getHeroineName(dc.withKey, true)}(${sTxt})`;
        }).join(sep);
        const warnLine = document.createElement('div');
        warnLine.className = 'hint';
        warnLine.style.cssText = 'border-left:3px solid #f9e2af; color:#f9e2af; margin:4px 0 0 0;';
        const dcLoc = L('modal.events.next_date_conflict', { n: cfInfo.dateConflicts.length, list: listStr });
        warnLine.textContent = (dcLoc && dcLoc !== 'modal.events.next_date_conflict')
          ? dcLoc
          : `⚠️ 該日同時存在 ${cfInfo.dateConflicts.length} 筆約會計畫：${listStr}`;
        infoBox.appendChild(warnLine);
      }
    }

    cardNext.appendChild(infoBox);
  } else {
    const emptyRow = document.createElement('div');
    emptyRow.style.cssText = 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;';
    const emptyNext = document.createElement('span');
    emptyNext.style.cssText = 'color:#7f849c; font-size:0.86em;';
    const emptyNextLoc = L('modal.events.next_empty');
    emptyNext.textContent = (emptyNextLoc && emptyNextLoc !== 'modal.events.next_empty')
      ? emptyNextLoc
      : '目前沒有排程中的未來事件。';
    emptyRow.appendChild(emptyNext);
    cardNext.appendChild(emptyRow);
  }
  statusHost.appendChild(cardNext);

  // --- 區塊 C：📜 上次宴會歷史殘留（非今日且非已排程日之 banquet_guests / banquet_line_day） ---
  const hasStaleGuests = Boolean(banquetGuestsObj && banquetGuestDay !== curDay && banquetGuestDay !== nextEvDay);
  if (hasStaleGuests || hasBanquetLineDay) {
    const cardHist = document.createElement('div');
    cardHist.className = 'card';

    const hHist = document.createElement('h3');
    const hHistSpan = document.createElement('span');
    const secHistLoc = L('modal.events.sec_history');
    hHistSpan.textContent = (secHistLoc && secHistLoc !== 'modal.events.sec_history')
      ? secHistLoc
      : '📜 上次宴會歷史殘留（非今日事件）';
    hHist.appendChild(hHistSpan);

    const clrHistBtn = document.createElement('button');
    clrHistBtn.type = 'button';
    clrHistBtn.className = 'small-btn secondary';
    const clrLblLoc = L('modal.events.btn_clear_history');
    clrHistBtn.textContent = (clrLblLoc && clrLblLoc !== 'modal.events.btn_clear_history')
      ? clrLblLoc
      : '🧹 清理歷史殘留';
    clrHistBtn.onclick = async () => {
      const cfHistLoc = L('modal.events.confirm_clear_history');
      const cfHistMsg = (cfHistLoc && cfHistLoc !== 'modal.events.confirm_clear_history')
        ? cfHistLoc
        : '確定要清除舊日宴會殘留紀錄嗎？不影響今日事件。';
      if (!(await showConfirmDialog(cfHistMsg, { danger: true }))) return;
      if (saveData.flags) {
        if (hasStaleGuests) delete saveData.flags.banquet_guests;
        if (Object.prototype.hasOwnProperty.call(saveData.flags, 'banquet_line_day')) {
          delete saveData.flags.banquet_line_day;
        }
      }
      notifyDataChanged();
    };
    hHist.appendChild(clrHistBtn);
    cardHist.appendChild(hHist);

    const histDesc = document.createElement('div');
    histDesc.className = 'hint';
    const hdLoc = L('modal.events.history_desc');
    histDesc.textContent = (hdLoc && hdLoc !== 'modal.events.history_desc')
      ? hdLoc
      : '遊戲在宴會結束後不會自動清空賓客與台詞紀錄，以下為上次宴會歷史。';
    cardHist.appendChild(histDesc);

    const histBox = document.createElement('div');
    histBox.style.cssText = 'display:flex; flex-direction:column; gap:5px; background:#11111b; border:1px solid #313244; border-radius:6px; padding:9px 12px; font-size:0.83em;';
    if (hasStaleGuests) {
      const gRow = document.createElement('div');
      const gNames = banquetGuestIds.length > 0
        ? banquetGuestIds.map(hk => getHeroineName(hk, true)).join(sep)
        : L('common.none');
      const bgLblLoc = L('modal.events.banquet_guests_lbl');
      const bgLbl = (bgLblLoc && bgLblLoc !== 'modal.events.banquet_guests_lbl') ? bgLblLoc : '宴會賓客';
      gRow.textContent = `• ${bgLbl} - Day ${Number.isFinite(banquetGuestDay) ? banquetGuestDay : '?'}：${gNames}`;
      gRow.title = L('common.param_prefix', { param: 'flags.banquet_guests' });
      histBox.appendChild(gRow);
    }
    if (hasBanquetLineDay) {
      const lRow = document.createElement('div');
      const blLblLoc = L('modal.events.banquet_line_day_lbl');
      const blLbl = (blLblLoc && blLblLoc !== 'modal.events.banquet_line_day_lbl') ? blLblLoc : '上次宴會台詞紀錄日';
      lRow.textContent = `• ${blLbl} - Day ${flags.banquet_line_day}`;
      lRow.title = L('common.param_prefix', { param: 'flags.banquet_line_day' });
      histBox.appendChild(lRow);
    }
    cardHist.appendChild(histBox);
    wrap.appendChild(cardHist);
  }

  body.appendChild(wrap);
}
