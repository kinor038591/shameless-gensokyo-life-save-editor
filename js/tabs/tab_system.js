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
    const v52RulesHintLoc = L('system.rules.v52_removed_hint');
    const v52RulesHint = (v52RulesHintLoc && v52RulesHintLoc !== 'system.rules.v52_removed_hint')
      ? v52RulesHintLoc
      : '💡 體驗版 ver 0.5（Save v52）已將舊版無消耗行動／體力與必定成功／失敗移至「🏅 稱號與心得 ➔ 🎲 番外」（kokoroe_levels），規則區目前僅保留難度與記憶寶珠有效天數。';

    // v4.9.3 方案 B：規則卡內僅附 1 列精簡特殊日期事件狀態與彈窗入口（純瀏覽零寫入）
    const evCtrlWrap = document.createElement('div');
    evCtrlWrap.style.cssText = 'display:flex; align-items:center; justify-content:flex-end; flex-wrap:wrap; gap:6px; flex-shrink:0;';

    const fmtEv = (id) => (typeof getDailyEventDef === 'function')
      ? getDailyEventDef(id)
      : { id, icon: '📅', label: id, desc: '' };
    const todayEvId = String(saveData.flags?.today_event?.id || '').trim();
    const nextEvObj = (saveData.flags?.next_event && typeof saveData.flags.next_event === 'object') ? saveData.flags.next_event : null;
    const nextEvId = String(nextEvObj?.id || '').trim();
    const nextEvDay = nextEvId ? (Number(nextEvObj.day) || ((Number(saveData.day) || 1) + 1)) : 0;

    const evTag = document.createElement('span');
    if (todayEvId) {
      const tDef = fmtEv(todayEvId);
      evTag.className = 'mini-tag warn';
      const tTagLoc = L('system.rules.event_today_tag', { icon: tDef.icon, name: tDef.label });
      evTag.textContent = (tTagLoc && tTagLoc !== 'system.rules.event_today_tag')
        ? tTagLoc
        : `${tDef.icon} 今日：${tDef.label}`;
      if (tDef.desc) evTag.title = tDef.desc;
    } else if (nextEvId) {
      const nDef = fmtEv(nextEvId);
      evTag.className = 'mini-tag info';
      const nTagLoc = L('system.rules.event_next_tag', { icon: nDef.icon, day: nextEvDay, name: nDef.label });
      evTag.textContent = (nTagLoc && nTagLoc !== 'system.rules.event_next_tag')
        ? nTagLoc
        : `${nDef.icon} Day ${nextEvDay}：${nDef.label}`;
      if (nDef.desc) evTag.title = nDef.desc;
    } else {
      evTag.className = 'mini-tag';
      const noneLoc = L('system.rules.event_none');
      evTag.textContent = (noneLoc && noneLoc !== 'system.rules.event_none') ? noneLoc : '無事件';
    }
    evCtrlWrap.appendChild(evTag);

    const viewEvBtn = document.createElement('button');
    viewEvBtn.type = 'button';
    viewEvBtn.className = 'small-btn secondary';
    const viewBtnLoc = L('system.rules.btn_view_events');
    viewEvBtn.textContent = (viewBtnLoc && viewBtnLoc !== 'system.rules.btn_view_events') ? viewBtnLoc : '📅 檢視事件';
    viewEvBtn.onclick = () => {
      if (typeof MAIN_SECTION_ORDER !== 'undefined' && Array.isArray(MAIN_SECTION_ORDER) && MAIN_SECTION_ORDER.includes('system') && typeof switchSection === 'function') {
        switchSection('system', 'sys_events');
      } else if (typeof openSpecialEventsModal === 'function') {
        openSpecialEventsModal();
      }
    };
    evCtrlWrap.appendChild(viewEvBtn);

    const evRowLblLoc = L('system.rules.special_events');
    const evRowLbl = (evRowLblLoc && evRowLblLoc !== 'system.rules.special_events') ? evRowLblLoc : '特殊日期事件';

    const ruleRows = [
      [L('system.rules.orb_days'), createInput(saveData.rules, "orb_days", "number", null, null, false, ["rules", "orb_days"]), null, false, "rules.orb_days"],
      [L('system.rules.difficulty'), createInput(saveData.rules, "difficulty", "text", "difficulty", null, false, ["rules", "difficulty"]), null, false, "rules.difficulty"],
      [evRowLbl, evCtrlWrap, null, false, "flags.today_event / flags.next_event"]
    ];
    if (typeof MAIN_SECTION_ORDER !== 'undefined' && Array.isArray(MAIN_SECTION_ORDER) && MAIN_SECTION_ORDER.includes('intimacy')) {
      const cycBtn = document.createElement('button');
      cycBtn.type = 'button';
      cycBtn.className = 'small-btn secondary';
      const cycLoc = L('sub.pregnancy_mgr');
      cycBtn.textContent = `${(cycLoc && cycLoc !== 'sub.pregnancy_mgr') ? cycLoc : '🤰 懷孕與危險日管理'} ↗`;
      cycBtn.onclick = () => {
        if (typeof switchSection === 'function') switchSection('intimacy', 'pregnancy_mgr');
      };
      ruleRows.push([L('modal.cycle.card_title'), cycBtn, null, false, 'heroines.*.self.cycle_phase']);
    }
    grid.appendChild(buildCard(L('system.rules.card_rules'), ruleRows, v52RulesHint));
  }

  const _useNineTabSys = typeof MAIN_SECTION_ORDER !== 'undefined' && Array.isArray(MAIN_SECTION_ORDER) && MAIN_SECTION_ORDER.includes('intimacy');
  if (saveData.heroines && !_useNineTabSys) {
    grid.appendChild(buildCycleCalibratorCard(false));
  }

  if (saveData.heroines) {
    const debtRows = [];
    getAllHeroineKeys().forEach(hKey => {
      const h = saveData.heroines[hKey];
      if (!h) return;

      const dualWrap = document.createElement('div');
      dualWrap.style.cssText = 'display:flex; align-items:center; gap:5px; flex-shrink:0;';
      const owedInp = createInput(h, "owed", "number", null, null, false, ["heroines", hKey, "owed"]);
      owedInp.querySelector('input').classList.add('w-num-sm');
      owedInp.title = L('system.rules.owed_tip');

      const hadInitUnpaid = Boolean(initialSaveData?.flags?.unpaid_today && Object.prototype.hasOwnProperty.call(initialSaveData.flags.unpaid_today, hKey));
      const curUnpaid = Number(saveData.flags?.unpaid_today?.[hKey]) || 0;
      const unpaidProxy = { [hKey]: curUnpaid };
      const unpaidInp = createInput(unpaidProxy, hKey, "number", null, (val) => {
        const num = Number(val) || 0;
        if (num !== 0 || hadInitUnpaid) {
          if (!saveData.flags) saveData.flags = {};
          if (!saveData.flags.unpaid_today) saveData.flags.unpaid_today = {};
          saveData.flags.unpaid_today[hKey] = num;
        } else if (saveData.flags?.unpaid_today) {
          delete saveData.flags.unpaid_today[hKey];
        }
      }, false, hadInitUnpaid ? ["flags", "unpaid_today", hKey] : null);
      if (!hadInitUnpaid && curUnpaid !== 0) {
        const revBtn = document.createElement('button');
        revBtn.type = 'button';
        revBtn.className = 'revert-btn';
        revBtn.title = L("common.revert_to", { val: 0 });
        revBtn.textContent = '↺';
        revBtn.onclick = () => {
          if (saveData.flags?.unpaid_today) delete saveData.flags.unpaid_today[hKey];
          notifyDataChanged();
        };
        unpaidInp.insertBefore(revBtn, unpaidInp.firstChild);
      }
      unpaidInp.querySelector('input').classList.add('w-num-sm');
      unpaidInp.title = L('system.rules.unpaid_tip');

      dualWrap.appendChild(owedInp);
      dualWrap.appendChild(document.createTextNode('/'));
      dualWrap.appendChild(unpaidInp);
      debtRows.push([L('system.rules.debt_row_lbl', { name: getHeroineName(hKey, true) }), dualWrap, L('system.rules.debt_row_tip')]);
    });
    grid.appendChild(buildCard(L('system.rules.card_debt'), debtRows));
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

  const incenseCount = Object.keys(saveData.flags?.incense || {}).length;
  const condomCount = Object.keys(saveData.flags?.used_condoms || {}).length;
  const logCount = Array.isArray(saveData.log) ? saveData.log.length : 0;
  const menLogCount = Array.isArray(saveData.men_log) ? saveData.men_log.length : 0;

  grid.appendChild(buildCard(L('system.rules.card_cleanup'), [
    [L('system.rules.incense'), makeClearCtrl(L('system.rules.count_places', { n: incenseCount }), () => { if (saveData.flags) saveData.flags.incense = {}; notifyDataChanged(); }, incenseCount === 0), L('system.rules.incense_tip'), false, "flags.incense"],
    [L('system.rules.used_condoms'), makeClearCtrl(L('system.rules.count_places', { n: condomCount }), () => { if (saveData.flags) saveData.flags.used_condoms = {}; notifyDataChanged(); }, condomCount === 0), L('system.rules.used_condoms_tip'), false, "flags.used_condoms"],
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
    renderPcTitlesModal(host);
  }
  area.appendChild(host);
}

// 主分頁「⚙️ 系統與紀錄」總入口（Batch 5 正式接軌）
function renderSystemTab(area) {
  if (currentSubTab === 'sys_events') {
    renderSystemEventsSubTab(area);
  } else if (currentSubTab === 'sys_titles') {
    renderSystemTitlesSubTab(area);
  } else if (currentSubTab === 'save_diff') {
    if (typeof renderSaveDiffTab === 'function') renderSaveDiffTab(area);
  } else {
    renderSysRulesEditor(area);
  }
}
