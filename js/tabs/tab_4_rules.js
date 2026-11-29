// === 第四主分頁（子分頁 2）：⚙️ 系統規則、危險日校準、債務與實驗區（多語抽離版） ===

function renderSysRulesEditor(area) {
  const grid = document.createElement('div');
  grid.className = 'grid';

  grid.appendChild(buildCard(L('tab4.rules.card_save_info'), [
    [L('tab4.rules.saved_at'), createInput(saveData, "saved_at", "text", null, null, true), null, false, "saved_at"],
    [L('tab4.rules.version'), createInput(saveData, "version", "number", null, () => updateMetaBar(originalFileName), false, ["version"]), L('tab4.rules.version_tip'), false, "version"],
    [L('tab4.rules.day'), createInput(saveData, "day", "number", null, () => updateMetaBar(originalFileName), false, ["day"]), null, false, "day"],
    [L('tab4.rules.slot'), createInput(saveData, "slot", "text", "slot", null, false, ["slot"]), null, false, "slot"],
    [L('tab4.rules.tick'), createInput(saveData, 'tick', 'number', null, null, false, ['tick']), L('tab4.rules.tick_tip'), false, 'tick'],
    [L('tab4.rules.rng_seed'), createInput(saveData, "rng_seed", "text", null, null, false, ["rng_seed"]), L('tab4.rules.rng_seed_tip'), false, "rng_seed"],
    [L('tab4.rules.rng_state'), createInput(saveData, "rng_state", "text", null, null, false, ["rng_state"]), L('tab4.rules.rng_state_tip'), false, "rng_state"]
  ], L('tab4.rules.save_info_hint')));

  if (saveData.rules) {
    grid.appendChild(buildCard(L('tab4.rules.card_rules'), [
      [L('tab4.rules.rule_flags'), createMultiTogglePills(saveData.rules, [
        { prop: "ap_free", label: L('tab4.rules.ap_free') },
        { prop: "stamina_free", label: L('tab4.rules.stamina_free') }
      ], ["rules"]), null, true],
      [L('tab4.rules.orb_days'), createInput(saveData.rules, "orb_days", "number", null, null, false, ["rules", "orb_days"]), null, false, "rules.orb_days"],
      [L('tab4.rules.difficulty'), createInput(saveData.rules, "difficulty", "text", "difficulty", null, false, ["rules", "difficulty"]), null, false, "rules.difficulty"],
      [L('tab4.rules.judge'), createInput(saveData.rules, "judge", "text", "judge", null, false, ["rules", "judge"]), null, false, "rules.judge"]
    ]));
  }

  if (saveData.heroines) {
    grid.appendChild(buildCycleCalibratorCard(false));
  }

  if (saveData.heroines) {
    if (!saveData.flags) saveData.flags = {};
    if (!saveData.flags.unpaid_today) saveData.flags.unpaid_today = {};
    const debtRows = [];
    Object.keys(HEROINE_NAMES).forEach(hKey => {
      const h = saveData.heroines[hKey];
      if (!h) return;
      if (saveData.flags.unpaid_today[hKey] === undefined) saveData.flags.unpaid_today[hKey] = 0;

      const dualWrap = document.createElement('div');
      dualWrap.style.cssText = 'display:flex; align-items:center; gap:6px;';
      const owedInp = createInput(h, "owed", "number", null, null, false, ["heroines", hKey, "owed"]);
      owedInp.querySelector('input').style.width = '68px';
      owedInp.title = L('tab4.rules.owed_tip');

      const unpaidInp = createInput(saveData.flags.unpaid_today, hKey, "number", null, null, false, ["flags", "unpaid_today", hKey]);
      unpaidInp.querySelector('input').style.width = '68px';
      unpaidInp.title = L('tab4.rules.unpaid_tip');

      dualWrap.appendChild(owedInp);
      dualWrap.appendChild(document.createTextNode('/'));
      dualWrap.appendChild(unpaidInp);
      debtRows.push([L('tab4.rules.debt_row_lbl', { name: getHeroineName(hKey, true) }), dualWrap, L('tab4.rules.debt_row_tip')]);
    });
    grid.appendChild(buildCard(L('tab4.rules.card_debt'), debtRows));
  }

  const makeClearCtrl = (countText, onClear, disabled = false) => {
    const wrap = document.createElement('div');
    wrap.style.cssText = 'display:flex; align-items:center; gap:8px;';
    const tag = document.createElement('span');
    tag.className = 'mini-tag';
    tag.textContent = countText;
    const btn = document.createElement('button');
    btn.className = 'danger-btn';
    btn.textContent = L('tab4.rules.btn_clear');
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

  grid.appendChild(buildCard(L('tab4.rules.card_cleanup'), [
    [L('tab4.rules.incense'), makeClearCtrl(L('tab4.rules.count_places', { n: incenseCount }), () => { if (saveData.flags) saveData.flags.incense = {}; notifyDataChanged(); }, incenseCount === 0), L('tab4.rules.incense_tip'), false, "flags.incense"],
    [L('tab4.rules.used_condoms'), makeClearCtrl(L('tab4.rules.count_places', { n: condomCount }), () => { if (saveData.flags) saveData.flags.used_condoms = {}; notifyDataChanged(); }, condomCount === 0), L('tab4.rules.used_condoms_tip'), false, "flags.used_condoms"],
    [L('tab4.rules.log'), makeClearCtrl(L('tab4.rules.count_items', { n: logCount }), () => { saveData.log = []; notifyDataChanged(); }, logCount === 0), L('tab4.rules.log_tip'), false, "log"],
    [L('tab4.rules.men_log'), makeClearCtrl(L('tab4.rules.count_items', { n: menLogCount }), () => { saveData.men_log = []; notifyDataChanged(); }, menLogCount === 0), L('tab4.rules.men_log_tip'), false, "men_log"]
  ]));

  area.appendChild(grid);
}