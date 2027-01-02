// === 主分頁「⚙️ 系統與紀錄」（tab_system.js）：系統規則與債務、特殊日期事件、稱號與心得、雙存檔差異比對 ===

function renderSysRulesEditor(area) {
  const grid = document.createElement('div');
  grid.className = 'grid';

  const syncSaveTimeSummary = () => {
    if (!saveData) return;
    const d = Number(saveData.day) || 1;
    const s = String(saveData.slot || 'early');
    const slotZh = (typeof LANG_ZH_TW !== 'undefined' && LANG_ZH_TW[`slot.${s}`])
      ? LANG_ZH_TW[`slot.${s}`]
      : L(`slot.${s}`);
    if (typeof saveData.summary === 'string' && /^第\d+[天日]/.test(saveData.summary)) {
      const unit = /^第\d+日/.test(saveData.summary) ? '日' : '天';
      saveData.summary = `第${d}${unit} ${slotZh}`;
    } else if (saveData.summary !== undefined) {
      saveData.summary = `第${d}天 ${slotZh}`;
    }
  };

  grid.appendChild(buildCard(L('system.rules.card_save_info'), [
    [L('system.rules.saved_at'), createInput(saveData, "saved_at", "text", null, null, true), null, false, "saved_at"],
    [L('system.rules.version'), createInput(saveData, "version", "number", null, null, false, ["version"]), L('system.rules.version_tip'), false, "version"],
    [L('system.rules.day'), createInput(saveData, "day", "number", () => syncSaveTimeSummary(), false, ["day"]), null, false, "day"],
    [L('system.rules.slot'), createInput(saveData, "slot", "text", "slot", () => syncSaveTimeSummary(), false, ["slot"]), null, false, "slot"],
    [L('system.rules.tick'), createInput(saveData, 'tick', 'number', null, null, false, ['tick']), L('system.rules.tick_tip'), false, 'tick'],
    [L('system.rules.rng_seed'), createInput(saveData, "rng_seed", "text", null, null, false, ["rng_seed"]), L('system.rules.rng_seed_tip'), false, "rng_seed"],
    [L('system.rules.rng_state'), createInput(saveData, "rng_state", "text", null, null, false, ["rng_state"]), L('system.rules.rng_state_tip'), false, "rng_state"]
  ], L('system.rules.save_info_hint')));

  if (saveData.rules) {
    const orbDaysWrap = (() => {
      const box = document.createElement('div');
      box.style.cssText = 'display:inline-flex; align-items:center; gap:6px; flex-wrap:wrap; justify-content:flex-end;';
      const numInp = createInput(saveData.rules, "orb_days", "number", null, null, false, ["rules", "orb_days"]);
      const raw = numInp.querySelector('input');
      if (raw) raw.classList.add('w-num-sm');
      box.appendChild(numInp);

      const quickGrp = document.createElement('div');
      quickGrp.className = 'pill-group';
      const curDays = Number(saveData.rules.orb_days);
      const neverLoc = L('rule.orb_days.never');
      const neverLbl = (neverLoc && neverLoc !== 'rule.orb_days.never') ? neverLoc : '不消失 (0)';
      const dayUnitLoc = L('common.day_unit');
      const dayUnit = (dayUnitLoc && dayUnitLoc !== 'common.day_unit') ? dayUnitLoc : '天';
      [1, 2, 3, 7, 0].forEach(d => {
        const pill = document.createElement('span');
        pill.className = `pill${curDays === d ? ' selected' : ''}`;
        pill.textContent = d === 0 ? neverLbl : `${d}${dayUnit}`;
        pill.title = L('common.value_prefix', { val: d });
        pill.onclick = () => {
          saveData.rules.orb_days = d;
          notifyDataChanged();
        };
        quickGrp.appendChild(pill);
      });
      box.appendChild(quickGrp);
      return box;
    })();
    const orbTipLoc = L('system.rules.orb_days_tip');
    const orbTip = (orbTipLoc && orbTipLoc !== 'system.rules.orb_days_tip') ? orbTipLoc : '做愛後留在原地的寶珠，從結束到消失的天數（帶回去的寶珠不會消失）';
    const diffCtrl = createPillGroup(saveData.rules, "difficulty", "difficulty", null, ["rules", "difficulty"]);
    const curDiff = saveData.rules.difficulty;
    if (curDiff && !(PILL_OPTIONS.difficulty || []).some(o => o.val === curDiff)) {
      const extra = document.createElement('span');
      extra.className = 'pill selected';
      extra.style.borderStyle = 'dashed';
      extra.textContent = L('common.raw_val', { val: curDiff });
      diffCtrl.appendChild(extra);
    }
    const diffTipLoc = L('system.rules.difficulty_tip');
    const diffTip = (diffTipLoc && diffTipLoc !== 'system.rules.difficulty_tip') ? diffTipLoc : '告白、偷看、拍攝、找藉口、偷竊、夜襲等主角行動判定的成功率（男房客的行動判定不變）';
    grid.appendChild(buildCard(L('system.rules.card_rules'), [
      [L('system.rules.difficulty'), diffCtrl, diffTip, false, "rules.difficulty"],
      [L('system.rules.orb_days'), orbDaysWrap, orbTip, false, "rules.orb_days"]
    ]));
  }

  const makeClearCtrl = (countText, onClear, disabled = false) => {
    const wrap = document.createElement('div');
    wrap.style.cssText = 'display:flex; align-items:center; justify-content:flex-end; flex-wrap:wrap; gap:6px; flex-shrink:0;';
    const tag = document.createElement('span');
    tag.className = 'mini-tag';
    tag.textContent = countText;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'danger-btn';
    btn.textContent = L('system.rules.btn_clear');
    btn.disabled = disabled;
    btn.onclick = onClear;
    wrap.appendChild(tag);
    wrap.appendChild(btn);
    return wrap;
  };

  const logCount = Array.isArray(saveData.log) ? saveData.log.length : 0;
  const menLogCount = Array.isArray(saveData.men_log) ? saveData.men_log.length : 0;

  grid.appendChild(buildCard(L('system.rules.card_cleanup'), [
    [L('system.rules.log'), makeClearCtrl(L('system.rules.count_items', { n: logCount }), () => { saveData.log = []; notifyDataChanged(); }, logCount === 0), L('system.rules.log_tip'), false, "log"],
    [L('system.rules.men_log'), makeClearCtrl(L('system.rules.count_items', { n: menLogCount }), () => { saveData.men_log = []; notifyDataChanged(); }, menLogCount === 0), L('system.rules.men_log_tip'), false, "men_log"]
  ]));

  area.appendChild(grid);
}

// Tab 7-2「📅 特殊日期事件」整合子頁（上方檢視／取消／清殘留 ＋ 下方建立與排程）
function renderSystemEventsSubTab(area) {
  if (!saveData) {
    area.innerHTML = `<div class="card">${L('common.need_save')}</div>`;
    return;
  }
  const wrap = document.createElement('div');
  wrap.className = 'sys-events-wrap';
  wrap.style.cssText = 'display:flex; flex-direction:column; gap:14px;';

  const topCard = document.createElement('div');
  topCard.className = 'card';
  topCard.style.marginBottom = '0';
  const topH3 = document.createElement('h3');
  const evTitleLoc = L('modal.events.title');
  topH3.textContent = (evTitleLoc && evTitleLoc !== 'modal.events.title') ? evTitleLoc : '📅 特殊日期事件排程總覽';
  topCard.appendChild(topH3);
  if (typeof renderSpecialEventsModalContent === 'function') {
    renderSpecialEventsModalContent(topCard, { embedded: true });
  }
  wrap.appendChild(topCard);

  const botHost = document.createElement('div');
  botHost.className = 'sys-events-scenario-host';
  if (typeof renderEmbeddedScenarioPanel === 'function') {
    renderEmbeddedScenarioPanel(botHost, 'daily_event');
  }
  wrap.appendChild(botHost);

  area.appendChild(wrap);
}

// Tab 7-3「🏅 稱號與心得」獨立子頁（直接複用 modal_titles.js 核心渲染）
function renderSystemTitlesSubTab(area) {
  if (!saveData?.pc) {
    area.innerHTML = `<div class="card">${L('common.need_save')}</div>`;
    return;
  }
  const host = document.createElement('div');
  host.className = 'sys-titles-wrap';
  if (typeof renderPcTitlesModal === 'function') {
    renderPcTitlesModal(host, { embedded: true });
  }
  area.appendChild(host);
}

// Tab 7-4「🎬 結局紀錄」獨立子頁（仿實機 14 格動態清單 ＋ 實驗完整圖鑑與簡易新增 ＋ progress.json 已看交叉比對）
let _endingsSelectedSlot = 'all';
let _endingsExpMode = false;

if (typeof registerSessionResetHook === 'function') {
  registerSessionResetHook(() => {
    _endingsSelectedSlot = 'all';
    _endingsExpMode = false;
  });
}

function _endUiL(key, fallback, vars = null) {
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

function renderSystemEndingsSubTab(area) {
  if (!saveData) {
    area.innerHTML = `<div class="card">${L('common.need_save')}</div>`;
    return;
  }
  const curDayDefault = Math.max(1, Math.floor(Number(saveData.day) || 1));
  const prog = (typeof hasProgressData === 'function' && hasProgressData() && typeof getProgressState === 'function')
    ? getProgressState().data
    : null;
  const ov = (typeof getEndingsOverviewData === 'function')
    ? getEndingsOverviewData(saveData, prog, initialSaveData)
    : {
      heroKeys: getAllHeroineKeys(),
      totalCount: 0,
      verifiedCount: 0,
      unknownCount: 0,
      progressLoaded: Boolean(prog),
      seenCount: 0,
      unseenCount: 0,
      slots: { combo: { items: [], total: 0, unseen: 0 }, pc: { items: [], total: 0, unseen: 0 } },
      allItems: [],
      removedItems: [],
      trackItems: []
    };

  if (_endingsSelectedSlot !== 'all' && !ov.slots[_endingsSelectedSlot]) {
    _endingsSelectedSlot = 'all';
  }

  const wrap = document.createElement('div');
  wrap.className = 'endings-wrap';

  // 1. 頂部提示條（清楚標示收錄進度 ＋ 內建實驗模式開關）
  const notice = document.createElement('div');
  notice.className = 'endings-notice-banner';
  const noticeTop = document.createElement('div');
  noticeTop.className = 'endings-notice-top';

  const noticeTextBox = document.createElement('div');
  noticeTextBox.style.flex = '1 1 320px';
  const noticeTitle = document.createElement('div');
  noticeTitle.className = 'endings-notice-title';
  noticeTitle.textContent = _endUiL('endings.notice.title', 'ℹ️ 結局目錄持續驗證補完中');
  const noticeBody = document.createElement('div');
  noticeBody.className = 'endings-notice-body';
  noticeBody.textContent = _endUiL(
    'endings.notice.body',
    '目前僅收錄已實檔鎖定的 11 組結局名稱，其餘未收錄結局（如結婚、炮友、服從、威脅、被寢取、托卵、其餘組合與後宮等）將以原始鍵名安全呈現。移除主存檔 ends 條目後，該結局會從遊戲內「觀看結局」清單消失；「已看過／還沒看過」狀態由跨周目進度檔 progress.json 交叉判定。'
  );
  noticeTextBox.append(noticeTitle, noticeBody);

  const expToggleLbl = document.createElement('label');
  expToggleLbl.className = `endings-exp-toggle${_endingsExpMode ? ' is-on' : ''}`;
  const expChk = document.createElement('input');
  expChk.type = 'checkbox';
  expChk.checked = _endingsExpMode;
  expChk.onchange = (e) => {
    _endingsExpMode = Boolean(e.target.checked);
    renderEditor();
  };
  const expSpan = document.createElement('span');
  expSpan.textContent = _endUiL('endings.exp.toggle', '🧪 實驗模式：完整結局圖鑑與簡易新增');
  expToggleLbl.append(expChk, expSpan);

  noticeTop.append(noticeTextBox, expToggleLbl);
  notice.appendChild(noticeTop);
  wrap.appendChild(notice);

  // 2. 摘要與 progress.json 交叉比對狀態列
  const topCard = document.createElement('div');
  topCard.className = 'card endings-summary-card';

  const kpiRow = document.createElement('div');
  kpiRow.className = 'endings-kpi-row';

  const makeKpi = (label, val, tone = '') => {
    const box = document.createElement('div');
    box.className = `endings-kpi-item ${tone}`;
    const vEl = document.createElement('div');
    vEl.className = 'endings-kpi-val';
    vEl.textContent = String(val);
    const lEl = document.createElement('div');
    lEl.className = 'endings-kpi-lbl';
    lEl.textContent = label;
    box.append(vEl, lEl);
    return box;
  };

  kpiRow.appendChild(makeKpi(_endUiL('endings.kpi.total', '預見的未來（本輪達成）'), ov.totalCount, 'is-accent'));
  kpiRow.appendChild(makeKpi(_endUiL('endings.kpi.verified', '已收錄譯名'), ov.verifiedCount, 'is-good'));
  kpiRow.appendChild(makeKpi(_endUiL('endings.kpi.unknown', '未收錄（原鍵名）'), ov.unknownCount, ov.unknownCount > 0 ? 'is-warn' : ''));
  if (ov.progressLoaded) {
    kpiRow.appendChild(makeKpi(_endUiL('endings.kpi.seen', '已看過 (progress)'), ov.seenCount, 'is-good'));
    kpiRow.appendChild(makeKpi(_endUiL('endings.kpi.unseen', '還沒看過'), ov.unseenCount, ov.unseenCount > 0 ? 'is-warn' : ''));
  }
  topCard.appendChild(kpiRow);

  const progBar = document.createElement('div');
  progBar.className = 'endings-prog-bar';
  const progMsg = document.createElement('span');
  progMsg.className = 'endings-prog-msg';
  if (ov.progressLoaded) {
    progMsg.textContent = _endUiL(
      'endings.prog.linked',
      '✅ 已載入 progress.json，正在即時交叉比對 gallery / records["end.*"] 的觀看狀態。'
    );
  } else {
    progMsg.textContent = _endUiL(
      'endings.prog.unlinked',
      '💡 尚未載入 progress.json：拖曳或載入同資料夾的 progress.json 後，即可同步比對每項結局是否已經看過。'
    );
  }
  progBar.appendChild(progMsg);

  const progJumpBtn = document.createElement('button');
  progJumpBtn.type = 'button';
  progJumpBtn.className = 'small-btn secondary';
  progJumpBtn.textContent = ov.progressLoaded
    ? _endUiL('endings.prog.btn_open', '🗂️ 前往跨周目進度檔')
    : _endUiL('endings.prog.btn_load', '🗂️ 前往載入 progress.json');
  progJumpBtn.onclick = () => {
    if (typeof switchSection === 'function') switchSection('external', 'progress_mgr');
  };
  progBar.appendChild(progJumpBtn);
  topCard.appendChild(progBar);
  wrap.appendChild(topCard);

  // 3. 雙欄工作台（左：仿實機 14 格導覽；右：選取分類結局清單或完整圖鑑）
  const workbench = document.createElement('div');
  workbench.className = 'endings-workbench';

  // 左欄：14 格導覽卡
  const navCard = document.createElement('div');
  navCard.className = 'card endings-nav-card';

  const navHead = document.createElement('div');
  navHead.className = 'endings-nav-head';
  const navTitle = document.createElement('strong');
  navTitle.textContent = _endUiL('endings.nav.title', '今後的事（14 格分類）');
  const allBtn = document.createElement('button');
  allBtn.type = 'button';
  allBtn.className = `small-btn ${_endingsSelectedSlot === 'all' ? 'info-btn' : 'secondary'}`;
  allBtn.textContent = _endUiL('endings.nav.all', '全部 ({n})', { n: ov.totalCount });
  allBtn.onclick = () => {
    _endingsSelectedSlot = 'all';
    renderEditor();
  };
  navHead.append(navTitle, allBtn);
  navCard.appendChild(navHead);

  const makeSlotBtn = (slotId, titleTxt, colorClass = '', isSpecial = false) => {
    const sl = ov.slots[slotId] || { items: [], total: 0, unseen: 0 };
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `endings-slot-btn${isSpecial ? ' is-special' : ''}${sl.total === 0 ? ' is-empty' : ''}${_endingsSelectedSlot === slotId ? ' active' : ''}`;
    btn.title = slotId === 'combo'
      ? 'ends.combo:* / harem:*'
      : (slotId === 'pc' ? 'ends.pc:*' : `ends.${slotId}:*`);

    const nameEl = document.createElement('div');
    nameEl.className = `endings-slot-name ${colorClass}`.trim();
    nameEl.textContent = titleTxt;

    const subEl = document.createElement('div');
    subEl.className = 'endings-slot-meta';
    if (sl.total === 0) {
      subEl.textContent = '-';
    } else if (ov.progressLoaded && sl.unseen > 0) {
      subEl.classList.add('has-unseen');
      subEl.textContent = _endUiL('endings.slot.unseen', '● {u} 未看 / 共 {n}', { u: sl.unseen, n: sl.total });
    } else {
      subEl.textContent = _endUiL('endings.slot.count', '共 {n} 項', { n: sl.total });
    }

    btn.append(nameEl, subEl);
    btn.onclick = () => {
      _endingsSelectedSlot = slotId;
      renderEditor();
    };
    return btn;
  };

  // 12 女角 3×4 格
  const heroGrid = document.createElement('div');
  heroGrid.className = 'endings-hero-grid';
  ov.heroKeys.forEach(hk => {
    const colorCls = typeof getHeroColorClass === 'function' ? getHeroColorClass(hk) : '';
    heroGrid.appendChild(makeSlotBtn(hk, getHeroineName(hk, true), colorCls, false));
  });
  navCard.appendChild(heroGrid);

  // 下排 2 格：組合・後宮 ＋ 主人公
  const specialGrid = document.createElement('div');
  specialGrid.className = 'endings-special-grid';
  specialGrid.appendChild(makeSlotBtn('combo', _endUiL('endings.slot.combo', '👥 組合・後宮'), '', true));
  specialGrid.appendChild(makeSlotBtn('pc', _endUiL('endings.slot.pc', '👤 主人公'), '', true));
  navCard.appendChild(specialGrid);

  workbench.appendChild(navCard);

  // 右欄：目前分類結局清單卡
  const detailCard = document.createElement('div');
  detailCard.className = 'card endings-detail-card';

  const curSlotLabel = _endingsSelectedSlot === 'all'
    ? _endUiL('endings.list.all_title', '全部已達成結局')
    : (_endingsSelectedSlot === 'combo'
      ? _endUiL('endings.slot.combo', '👥 組合・後宮')
      : (_endingsSelectedSlot === 'pc'
        ? _endUiL('endings.slot.pc', '👤 主人公')
        : getHeroineName(_endingsSelectedSlot, true)));

  const buildAchievedItemCard = (item, showOwnerBadge = false) => {
    const row = document.createElement('div');
    row.className = `endings-item-card${item.verified ? '' : ' is-unverified'}`;

    const left = document.createElement('div');
    left.className = 'endings-item-main';

    const titleRow = document.createElement('div');
    titleRow.className = 'endings-item-title-row';

    if (showOwnerBadge) {
      const ownerTag = document.createElement('span');
      ownerTag.className = 'mini-tag';
      if (item.category === 'hero' && item.heroKey) {
        if (typeof getHeroColorClass === 'function') ownerTag.classList.add(getHeroColorClass(item.heroKey));
        ownerTag.textContent = getHeroineName(item.heroKey, true);
      } else if (item.category === 'pc') {
        ownerTag.textContent = _endUiL('endings.badge.pc', '主人公');
      } else {
        ownerTag.textContent = _endUiL('endings.badge.combo', '組合・後宮');
      }
      titleRow.appendChild(ownerTag);
    }

    const titleSpan = document.createElement('strong');
    titleSpan.className = 'endings-item-title';
    titleSpan.textContent = item.title;
    titleRow.appendChild(titleSpan);

    const keyCode = document.createElement('code');
    keyCode.className = 'endings-key-code';
    keyCode.textContent = item.endKey;
    keyCode.title = `ends.${item.endKey}`;
    titleRow.appendChild(keyCode);

    if (!item.verified) {
      const unkTag = document.createElement('span');
      unkTag.className = 'mini-tag warn endings-unverified-tag';
      unkTag.textContent = _endUiL('endings.badge.unverified', '尚未收錄譯名');
      titleRow.appendChild(unkTag);
    }

    left.appendChild(titleRow);

    const metaRow = document.createElement('div');
    metaRow.className = 'endings-item-meta';

    if (item.day > 0) {
      const daySpan = document.createElement('span');
      daySpan.className = 'endings-day-lbl';
      daySpan.textContent = _endUiL('endings.item.day', '第 {d} 天達成', { d: item.day });
      metaRow.appendChild(daySpan);
    }

    if (Array.isArray(item.ids) && item.ids.length > 1) {
      const idsSpan = document.createElement('span');
      idsSpan.className = 'endings-ids-lbl';
      const names = item.ids.map(hk => (saveData.heroines?.[hk] ? getHeroineName(hk, true) : hk)).join('・');
      idsSpan.textContent = _endUiL('endings.item.members', '參與角色：{names}', { names });
      metaRow.appendChild(idsSpan);
    }

    const extraKeys = Object.keys(item.extraFields || {});
    if (extraKeys.length > 0) {
      const exSpan = document.createElement('span');
      exSpan.className = 'endings-extra-lbl';
      exSpan.textContent = extraKeys.map(k => `${k}: ${JSON.stringify(item.extraFields[k])}`).join(' | ');
      metaRow.appendChild(exSpan);
    }

    left.appendChild(metaRow);

    const right = document.createElement('div');
    right.className = 'endings-item-actions';

    if (item.seen === true) {
      const seenBadge = document.createElement('span');
      seenBadge.className = 'mini-tag info endings-seen-badge is-seen';
      seenBadge.textContent = _endUiL('endings.badge.seen', '✅ 已看過');
      right.appendChild(seenBadge);
    } else if (item.seen === false) {
      const unseenBadge = document.createElement('span');
      unseenBadge.className = 'mini-tag warn endings-seen-badge is-unseen';
      unseenBadge.textContent = _endUiL('endings.badge.unseen', '● 還沒看過');
      right.appendChild(unseenBadge);
    }

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'danger-btn';
    delBtn.textContent = _endUiL('endings.btn.remove', '🗑️ 移除');
    delBtn.title = `delete ends.${item.endKey}`;
    delBtn.onclick = async () => {
      const msg = _endUiL(
        'endings.confirm_remove',
        '確定要從主存檔移除結局「{title}」（{key}）嗎？移除後將不再顯示於遊戲內「觀看結局」清單（本工作階段仍可一鍵還原）。',
        { title: item.title, key: item.endKey }
      );
      if (!(await showConfirmDialog(msg, { danger: true }))) return;
      if (typeof deleteEndingEntry === 'function' && deleteEndingEntry(saveData, item.endKey, initialSaveData)) {
        notifyDataChanged();
      }
    };
    right.appendChild(delBtn);

    row.append(left, right);
    return row;
  };

  const shownItems = _endingsSelectedSlot === 'all'
    ? ov.allItems
    : (ov.slots[_endingsSelectedSlot]?.items || []);

  const dHead = document.createElement('h3');
  const dHeadTitle = document.createElement('span');
  if (_endingsSelectedSlot !== 'all' && _endingsSelectedSlot !== 'combo' && _endingsSelectedSlot !== 'pc' && typeof getHeroColorClass === 'function') {
    dHeadTitle.className = getHeroColorClass(_endingsSelectedSlot);
  }
  dHeadTitle.textContent = _endingsExpMode && _endingsSelectedSlot !== 'all'
    ? _endUiL('endings.exp.slot_title', '{slot}（完整官方圖鑑）', { slot: curSlotLabel })
    : curSlotLabel;
  const dHeadCnt = document.createElement('span');
  dHeadCnt.className = 'mini-tag info';
  dHeadCnt.textContent = _endUiL('endings.list.count_tag', '{n} 項', { n: shownItems.length });
  dHead.append(dHeadTitle, dHeadCnt);
  detailCard.appendChild(dHead);

  if (_endingsExpMode && _endingsSelectedSlot !== 'all' && typeof getFullEndingCatalogForSlot === 'function') {
    // 實驗模式＋指定槽位：完整列出全部官方路線（已達成／已鎖定可新增／未收錄佔位）
    const cat = getFullEndingCatalogForSlot(_endingsSelectedSlot, saveData, prog);
    const listWrap = document.createElement('div');
    listWrap.className = 'endings-list';

    cat.extraAchieved.forEach(item => {
      listWrap.appendChild(buildAchievedItemCard(item, false));
    });

    cat.routes.forEach(rt => {
      if (rt.achieved && rt.targetKey) {
        const meta = resolveEndingDisplayMeta(rt.targetKey, saveData.ends?.[rt.targetKey], saveData);
        listWrap.appendChild(buildAchievedItemCard({ ...meta, seen: rt.seen }, false));
        return;
      }

      if (rt.verified && rt.targetKey) {
        // 已鎖定鍵名但尚未達成：提供簡易天數＋一鍵新增
        const row = document.createElement('div');
        row.className = 'endings-item-card is-addable';

        const left = document.createElement('div');
        left.className = 'endings-item-main';
        const titleRow = document.createElement('div');
        titleRow.className = 'endings-item-title-row';

        if (rt.kind === 'harem') {
          const hTag = document.createElement('span');
          hTag.className = 'mini-tag';
          hTag.textContent = _endUiL('endings.badge.harem', '後宮');
          titleRow.appendChild(hTag);
        }

        const tSpan = document.createElement('strong');
        tSpan.className = 'endings-item-title';
        tSpan.textContent = rt.title;
        const kCode = document.createElement('code');
        kCode.className = 'endings-key-code';
        kCode.textContent = rt.targetKey;
        kCode.title = `ends.${rt.targetKey}`;
        const stTag = document.createElement('span');
        stTag.className = 'mini-tag';
        stTag.textContent = _endUiL('endings.exp.not_achieved', '未達成');
        titleRow.append(tSpan, kCode, stTag);
        left.appendChild(titleRow);

        if (Array.isArray(rt.defaultIds) && rt.defaultIds.length > 1) {
          const mRow = document.createElement('div');
          mRow.className = 'endings-item-meta';
          const names = rt.defaultIds.map(hk => (saveData.heroines?.[hk] ? getHeroineName(hk, true) : hk)).join('・');
          mRow.textContent = _endUiL('endings.item.members', '參與角色：{names}', { names });
          left.appendChild(mRow);
        }

        const right = document.createElement('div');
        right.className = 'endings-item-actions';

        const dayLbl = document.createElement('span');
        dayLbl.className = 'endings-add-day-lbl';
        dayLbl.textContent = _endUiL('endings.exp.day_lbl', '天數');
        const dayInp = document.createElement('input');
        dayInp.type = 'number';
        dayInp.min = '1';
        dayInp.max = '9999';
        dayInp.value = String(curDayDefault);
        dayInp.className = 'w-num-sm';
        dayInp.title = 'ends.<key>.day';

        const addBtn = document.createElement('button');
        addBtn.type = 'button';
        addBtn.className = 'small-btn green-btn';
        addBtn.textContent = _endUiL('endings.exp.btn_add', '➕ 新增');
        addBtn.onclick = () => {
          const res = addEndingEntry(saveData, rt.targetKey, { day: Number(dayInp.value) || curDayDefault, ids: rt.defaultIds });
          if (res.ok) notifyDataChanged();
        };

        right.append(dayLbl, dayInp, addBtn);
        row.append(left, right);
        listWrap.appendChild(row);
        return;
      }

      // 尚未收錄鍵名資料：虛線唯讀佔位卡
      const row = document.createElement('div');
      row.className = 'endings-item-card is-placeholder';

      const left = document.createElement('div');
      left.className = 'endings-item-main';
      const titleRow = document.createElement('div');
      titleRow.className = 'endings-item-title-row';

      if (rt.kind === 'harem') {
        const hTag = document.createElement('span');
        hTag.className = 'mini-tag';
        hTag.textContent = _endUiL('endings.badge.harem', '後宮');
        titleRow.appendChild(hTag);
      }

      const tSpan = document.createElement('strong');
      tSpan.className = 'endings-item-title';
      tSpan.textContent = rt.title;
      titleRow.appendChild(tSpan);

      if (rt.variants > 1) {
        const vTag = document.createElement('span');
        vTag.className = 'mini-tag';
        vTag.textContent = _endUiL('endings.exp.variants', '{n} 支線', { n: rt.variants });
        titleRow.appendChild(vTag);
      }

      const noDataTag = document.createElement('span');
      noDataTag.className = 'mini-tag warn endings-unverified-tag';
      noDataTag.textContent = _endUiL('endings.exp.no_key_data', '尚未有鍵名資料');
      titleRow.appendChild(noDataTag);
      left.appendChild(titleRow);

      if (rt.note) {
        const nRow = document.createElement('div');
        nRow.className = 'endings-item-meta';
        nRow.textContent = rt.note;
        left.appendChild(nRow);
      }

      row.appendChild(left);
      listWrap.appendChild(row);
    });

    detailCard.appendChild(listWrap);
  } else {
    // 一般模式（或實驗模式選「全部」）：列出本存檔已達成結局
    if (shownItems.length === 0) {
      const emptyEl = document.createElement('div');
      emptyEl.className = 'endings-empty';
      emptyEl.textContent = ov.totalCount === 0
        ? _endUiL('endings.list.empty_save', '此存檔尚未達成任何結局（ends 為空）。')
        : _endUiL('endings.list.empty_slot', '此分類目前尚未達成結局。');
      detailCard.appendChild(emptyEl);
    } else {
      const listWrap = document.createElement('div');
      listWrap.className = 'endings-list';
      shownItems.forEach(item => {
        listWrap.appendChild(buildAchievedItemCard(item, _endingsSelectedSlot === 'all'));
      });
      detailCard.appendChild(listWrap);
    }

    if (_endingsExpMode && _endingsSelectedSlot === 'all') {
      const expAllHint = document.createElement('div');
      expAllHint.className = 'endings-exp-all-hint';
      expAllHint.textContent = _endUiL(
        'endings.exp.all_hint',
        '💡 實驗模式已開啟：點擊左側任一女角（各 9 條路線）、「組合・後宮」（11 組）或「主人公」（4 組），即可檢視完整官方圖鑑並針對已知鍵名一鍵新增結局。'
      );
      detailCard.appendChild(expAllHint);
    }
  }

  // 實驗模式底部：自訂鍵名簡易新增卡（支援測試尚未收錄之新鍵名）
  if (_endingsExpMode && typeof addEndingEntry === 'function') {
    const customBox = document.createElement('div');
    customBox.className = 'endings-custom-add-box';

    const cTitle = document.createElement('div');
    cTitle.className = 'endings-custom-add-title';
    cTitle.textContent = _endUiL('endings.exp.custom_title', '🧪 實驗：手動新增自訂結局鍵名');
    customBox.appendChild(cTitle);

    const cHint = document.createElement('div');
    cHint.className = 'endings-custom-add-hint';
    cHint.textContent = _endUiL(
      'endings.exp.custom_hint',
      '可直接填入已知鍵名或欲測試的新鍵名寫入主存檔 ends（如 reimu:body_only、combo:barrier、pc:resolve）；組合類結局可於角色 ID 欄填入以逗號分隔之女角 ID。'
    );
    customBox.appendChild(cHint);

    const cRow = document.createElement('div');
    cRow.className = 'endings-custom-add-row';

    const keyInp = document.createElement('input');
    keyInp.type = 'text';
    keyInp.className = 'endings-custom-key-inp';
    const prefHint = _endingsSelectedSlot === 'all'
      ? 'reimu:body_only'
      : (_endingsSelectedSlot === 'combo'
        ? 'combo:mayohiga'
        : (_endingsSelectedSlot === 'pc' ? 'pc:resolve' : `${_endingsSelectedSlot}:body_only`));
    keyInp.placeholder = _endUiL('endings.exp.custom_key_ph', '結局鍵名（例：{ex}）', { ex: prefHint });

    const dayInp = document.createElement('input');
    dayInp.type = 'number';
    dayInp.min = '1';
    dayInp.max = '9999';
    dayInp.value = String(curDayDefault);
    dayInp.className = 'w-num-sm';
    dayInp.title = 'day';

    const idsInp = document.createElement('input');
    idsInp.type = 'text';
    idsInp.className = 'endings-custom-ids-inp';
    idsInp.placeholder = _endUiL('endings.exp.custom_ids_ph', '選填 ids（例：reimu,marisa）');

    const submitBtn = document.createElement('button');
    submitBtn.type = 'button';
    submitBtn.className = 'small-btn green-btn';
    submitBtn.textContent = _endUiL('endings.exp.btn_add_custom', '➕ 寫入 ends');
    submitBtn.onclick = () => {
      const k = String(keyInp.value || '').trim();
      if (!k) {
        showToast(_endUiL('endings.exp.err_empty_key', '請先輸入結局鍵名。'), { type: 'warn' });
        return;
      }
      const parsedIds = String(idsInp.value || '')
        .split(/[,，\s]+/)
        .map(s => s.trim())
        .filter(Boolean);
      const res = addEndingEntry(saveData, k, { day: Number(dayInp.value) || curDayDefault, ids: parsedIds });
      if (res.ok) notifyDataChanged();
    };

    cRow.append(keyInp, dayInp, idsInp, submitBtn);
    customBox.appendChild(cRow);
    detailCard.appendChild(customBox);
  }

  // 本工作階段已移除結局之單鍵還原列
  if (ov.removedItems.length > 0) {
    const recBox = document.createElement('div');
    recBox.className = 'endings-removed-box';
    const recTitle = document.createElement('div');
    recTitle.className = 'endings-removed-title';
    recTitle.textContent = _endUiL('endings.removed.title', '↺ 本次編輯已移除之結局（可隨時還原）');
    recBox.appendChild(recTitle);

    const recList = document.createElement('div');
    recList.className = 'endings-removed-list';
    ov.removedItems.forEach(item => {
      const chip = document.createElement('div');
      chip.className = 'endings-removed-chip';
      const lbl = document.createElement('span');
      const ownerPrefix = item.heroKey ? `${getHeroineName(item.heroKey, true)} · ` : '';
      lbl.textContent = `${ownerPrefix}${item.title} (${item.endKey})`;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'revert-btn';
      btn.textContent = _endUiL('endings.btn.restore', '↺ 還原');
      btn.onclick = () => {
        if (typeof restoreEndingEntry === 'function' && restoreEndingEntry(saveData, item.endKey, initialSaveData)) {
          notifyDataChanged();
        }
      };
      chip.append(lbl, btn);
      recList.appendChild(chip);
    });
    recBox.appendChild(recList);
    detailCard.appendChild(recBox);
  }

  workbench.appendChild(detailCard);
  wrap.appendChild(workbench);

  // 4. 底部唯讀檢視：ends_track（多日條件計時鍵）
  if (ov.trackItems.length > 0) {
    const trackCard = document.createElement('div');
    trackCard.className = 'card endings-track-card';
    const th = document.createElement('h3');
    th.textContent = _endUiL('endings.track.title', '⏱️ 多日結局進度追蹤 (ends_track · 唯讀)');
    trackCard.appendChild(th);

    const trackGrid = document.createElement('div');
    trackGrid.className = 'endings-track-grid';
    ov.trackItems.forEach(ti => {
      const cell = document.createElement('div');
      cell.className = 'endings-track-item';
      const kSpan = document.createElement('span');
      kSpan.className = 'endings-track-lbl';
      kSpan.textContent = ti.label;
      kSpan.title = `ends_track.${ti.key}`;
      const codeSpan = document.createElement('code');
      codeSpan.className = 'endings-key-code';
      codeSpan.textContent = ti.key;
      const vSpan = document.createElement('strong');
      vSpan.className = 'endings-track-val';
      vSpan.textContent = typeof ti.value === 'object' ? JSON.stringify(ti.value) : String(ti.value);
      cell.append(kSpan, codeSpan, vSpan);
      trackGrid.appendChild(cell);
    });
    trackCard.appendChild(trackGrid);
    wrap.appendChild(trackCard);
  }

  area.appendChild(wrap);
}

// 主分頁「⚙️ 系統與紀錄」總入口
function renderSystemTab(area) {
  if (currentSubTab === 'sys_events') {
    renderSystemEventsSubTab(area);
  } else if (currentSubTab === 'sys_titles') {
    renderSystemTitlesSubTab(area);
  } else if (currentSubTab === 'sys_endings') {
    renderSystemEndingsSubTab(area);
  } else if (currentSubTab === 'save_diff') {
    if (typeof renderSaveDiffTab === 'function') renderSaveDiffTab(area);
  } else {
    renderSysRulesEditor(area);
  }
}
