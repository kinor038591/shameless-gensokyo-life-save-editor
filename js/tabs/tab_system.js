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
    const orbTip = (orbTipLoc && orbTipLoc !== 'system.rules.orb_days_tip') ? orbTipLoc : '寶珠保留天數（1 / 2 / 3 / 7 天，設為 0 表示永不消失）';
    grid.appendChild(buildCard(L('system.rules.card_rules'), [
      [L('system.rules.orb_days'), orbDaysWrap, orbTip, false, "rules.orb_days"],
      [L('system.rules.difficulty'), createInput(saveData.rules, "difficulty", "text", "difficulty", null, false, ["rules", "difficulty"]), null, false, "rules.difficulty"]
    ]));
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
