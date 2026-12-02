// === 第二主分頁（右側工具）：🧪 情境劇本巨集 [實驗]（9 組劇本 ＋ 偏好記憶） ===

let activeMacroId = 'lover';
let lastAppliedBannerMsg = '';
const macroFormState = {};

function buildDefaultMacroParams(macroId) {
  const hKeys = getMacroHeroKeys();
  const activeMen = getActiveManKeys();
  const defH = hKeys[0] || 'reimu';
  const defManOrPc = activeMen[0] || 'pc';
  const curDay = Number(saveData?.day) || 1;

  if (macroId === 'lover') {
    return {
      hKey: defH,
      actor: 'pc',
      affection: MACRO_DEFAULTS.lover.affection,
      mood: MACRO_DEFAULTS.lover.mood,
      isPublic: MACRO_DEFAULTS.lover.isPublic,
      clearNegative: MACRO_DEFAULTS.lover.clearNegative,
      syncHousing: MACRO_DEFAULTS.lover.syncHousing,
      pcRoom: MACRO_DEFAULTS.lover.pcRoom
    };
  }
  if (macroId === 'pregnancy') {
    const d = MACRO_DEFAULTS.pregnancy.days;
    return {
      hKey: defH,
      byActor: defManOrPc,
      believesActor: 'pc',
      days: d,
      conceivedDay: Math.max(1, curDay - d),
      told: MACRO_DEFAULTS.pregnancy.told,
      addMilk: d >= 7,
      alsoLover: MACRO_DEFAULTS.pregnancy.alsoLover
    };
  }
  if (macroId === 'ntr_fall') {
    const d = MACRO_DEFAULTS.ntr_fall.fallen;
    return {
      hKey: defH,
      intruder: defManOrPc,
      stage: 'fallen',
      affection: d.affection,
      dev: d.dev,
      surpass: d.surpass,
      lodgeWith: d.lodgeWith,
      boostCounts: d.boostCounts
    };
  }
  if (macroId === 'harem') {
    return {
      actor: 'pc',
      heroines: hKeys.slice(0, 2),
      affection: MACRO_DEFAULTS.harem.affection,
      mood: MACRO_DEFAULTS.harem.mood,
      isPublic: MACRO_DEFAULTS.harem.isPublic
    };
  }
  if (macroId === 'starter_boost') {
    return { ...MACRO_DEFAULTS.starter_boost };
  }
  if (macroId === 'all_residents') {
    return {
      heroines: [...hKeys],
      ...MACRO_DEFAULTS.all_residents
    };
  }
  if (macroId === 'caught_drama') {
    const defVictim = 'pc';
    const defIntruder = activeMen[0] || 'pc';
    return {
      hKey: defH,
      victim: defVictim,
      intruder: defIntruder,
      ...MACRO_DEFAULTS.caught_drama
    };
  }
  if (macroId === 'pure_reset') {
    return {
      hKey: defH,
      mode: MACRO_DEFAULTS.pure_reset.mode
    };
  }
  if (macroId === 'peace_reset') {
    return { ...MACRO_DEFAULTS.peace_reset };
  }
  return {};
}

function getMacroParams(macroId) {
  const hKeys = getMacroHeroKeys();
  const activeMen = getActiveManKeys();
  const defH = hKeys[0] || 'reimu';
  const defManOrPc = activeMen[0] || 'pc';
  const curDay = Number(saveData?.day) || 1;

  if (!macroFormState[macroId]) {
    const base = buildDefaultMacroParams(macroId);
    const saved = loadMacroPref(macroId);
    if (saved) {
      Object.assign(base, saved);
      if (macroId === 'pregnancy') {
        base.conceivedDay = Math.max(1, curDay - (Number(base.days) || 1));
      }
    }
    macroFormState[macroId] = base;
  }

  // 防呆校正：切換存檔後確保所選角色存在
  const p = macroFormState[macroId];
  const validActors = new Set(['pc', ...activeMen]);
  if (p.hKey && !saveData?.heroines?.[p.hKey]) p.hKey = defH;
  if (p.actor && !validActors.has(p.actor)) p.actor = 'pc';
  if (p.byActor && !validActors.has(p.byActor)) p.byActor = defManOrPc;
  if (p.believesActor && p.believesActor !== 'unknown' && !validActors.has(p.believesActor)) p.believesActor = 'pc';
  if (p.intruder && !validActors.has(p.intruder)) p.intruder = defManOrPc;
  if (p.victim && !validActors.has(p.victim)) p.victim = 'pc';
  if (Array.isArray(p.heroines)) {
    p.heroines = p.heroines.filter(k => saveData?.heroines?.[k]);
    if (p.heroines.length === 0 && macroId === 'all_residents') p.heroines = [...hKeys];
  }

  return p;
}

function renderScenarioMacrosTab(area) {
  if (!saveData?.heroines) {
    area.innerHTML = `<div class="card">${L('tab3.need_save')}</div>`;
    return;
  }

  const macroDefs = [
    { id: 'lover',         label: L('macro.item.lover'),         desc: L('macro.desc.lover') },
    { id: 'pregnancy',     label: L('macro.item.pregnancy'),     desc: L('macro.desc.pregnancy') },
    { id: 'ntr_fall',      label: L('macro.item.ntr_fall'),      desc: L('macro.desc.ntr_fall') },
    { id: 'harem',         label: L('macro.item.harem'),         desc: L('macro.desc.harem') },
    { id: 'caught_drama',  label: L('macro.item.caught_drama'),  desc: L('macro.desc.caught_drama') },
    { id: 'starter_boost', label: L('macro.item.starter_boost'), desc: L('macro.desc.starter_boost') },
    { id: 'all_residents', label: L('macro.item.all_residents'), desc: L('macro.desc.all_residents') },
    { id: 'pure_reset',    label: L('macro.item.pure_reset'),    desc: L('macro.desc.pure_reset') },
    { id: 'peace_reset',   label: L('macro.item.peace_reset'),   desc: L('macro.desc.peace_reset') }
  ];

  // 頂部實驗性警示橫幅 ＋ 單步復原鈕
  const warnBar = document.createElement('div');
  warnBar.className = 'macro-warn-banner';
  warnBar.innerHTML = `<div class="macro-warn-text">${L('macro.exp_banner_html')}</div>`;

  const undoBtn = document.createElement('button');
  undoBtn.className = hasMacroUndo() ? 'small-btn purple-btn' : 'small-btn secondary';
  undoBtn.disabled = !hasMacroUndo();
  undoBtn.textContent = hasMacroUndo()
    ? L('macro.btn_undo_named', { name: getLastMacroUndoLabel() })
    : L('macro.btn_undo_empty');
  undoBtn.onclick = () => {
    if (!hasMacroUndo()) return;
    if (confirm(L('macro.confirm_undo', { name: getLastMacroUndoLabel() }))) {
      lastAppliedBannerMsg = '';
      undoLastMacro();
    }
  };
  warnBar.appendChild(undoBtn);
  area.appendChild(warnBar);

  // 套用成功快捷確認條
  if (lastAppliedBannerMsg) {
    const okBar = document.createElement('div');
    okBar.className = 'macro-ok-banner';
    okBar.innerHTML = `<span>${lastAppliedBannerMsg}</span>`;
    const goOvBtn = document.createElement('button');
    goOvBtn.className = 'small-btn green-btn';
    goOvBtn.textContent = L('macro.btn_go_overview');
    goOvBtn.onclick = () => switchSection('overview', 'rel_matrix');
    okBar.appendChild(goOvBtn);
    area.appendChild(okBar);
  }

  const layout = document.createElement('div');
  layout.className = 'macro-layout';

  // --- 左側：劇本清單 ＋ 參數表單 ---
  const leftCol = document.createElement('div');
  leftCol.className = 'split-left';

  const navCard = document.createElement('div');
  navCard.className = 'card';
  navCard.innerHTML = `<h3>${L('macro.pick_title')}</h3>`;
  const navList = document.createElement('div');
  navList.className = 'macro-nav-list';
  macroDefs.forEach(def => {
    const btn = document.createElement('button');
    btn.className = `macro-nav-btn ${activeMacroId === def.id ? 'active' : ''}`;
    btn.textContent = def.label;
    btn.onclick = () => { activeMacroId = def.id; lastAppliedBannerMsg = ''; renderEditor(); };
    navList.appendChild(btn);
  });
  navCard.appendChild(navList);
  leftCol.appendChild(navCard);

  const curDef = macroDefs.find(d => d.id === activeMacroId) || macroDefs[0];
  const params = getMacroParams(activeMacroId);
  const onParamMutated = () => {
    saveMacroPref(activeMacroId, params);
    renderEditor();
  };

  const formCard = document.createElement('div');
  formCard.className = 'card';

  const formHead = document.createElement('h3');
  formHead.innerHTML = `<span>${curDef.label}</span>`;
  const resetDefBtn = document.createElement('button');
  resetDefBtn.className = 'small-btn secondary';
  resetDefBtn.textContent = L('macro.btn_reset_def');
  resetDefBtn.onclick = () => {
    clearMacroPref(activeMacroId);
    delete macroFormState[activeMacroId];
    renderEditor();
  };
  formHead.appendChild(resetDefBtn);
  formCard.appendChild(formHead);

  const descEl = document.createElement('div');
  descEl.className = 'hint';
  descEl.textContent = curDef.desc;
  formCard.appendChild(descEl);

  const addField = (label, ctrlEl, tip = '', isBlock = false) => {
    const row = document.createElement('div');
    row.className = isBlock ? 'field block-field' : 'field';
    const lbl = document.createElement('label');
    lbl.textContent = label;
    if (tip) lbl.title = tip;
    row.appendChild(lbl);
    row.appendChild(ctrlEl);
    formCard.appendChild(row);
  };

  const allH = getMacroHeroKeys();
  const activeMen = getActiveManKeys();

  const makeHeroSelect = (val, onChange) => {
    const sel = document.createElement('select');
    sel.style.width = '180px';
    allH.forEach(k => {
      const o = document.createElement('option');
      o.value = k; o.textContent = `🎀 ${getHeroineName(k, true)}`;
      if (k === val) o.selected = true;
      sel.appendChild(o);
    });
    sel.onchange = (e) => { onChange(e.target.value); onParamMutated(); };
    return sel;
  };

  const makeActorSelect = (val, onChange, { includeUnknown = false, includePc = true } = {}) => {
    const sel = document.createElement('select');
    sel.style.width = '180px';
    if (includeUnknown) {
      const oU = document.createElement('option');
      oU.value = 'unknown'; oU.textContent = L('modal.ev.opt_unknown');
      if (val === 'unknown') oU.selected = true;
      sel.appendChild(oU);
    }
    if (includePc) {
      const oP = document.createElement('option');
      oP.value = 'pc'; oP.textContent = `👤 ${saveData.pc?.name || L('common.pc_default')}`;
      if (val === 'pc') oP.selected = true;
      sel.appendChild(oP);
    }
    activeMen.forEach(mKey => {
      const o = document.createElement('option');
      o.value = mKey; o.textContent = `🧑 ${saveData.men[mKey].name || mKey} (${mKey})`;
      if (val === mKey) o.selected = true;
      sel.appendChild(o);
    });
    sel.onchange = (e) => { onChange(e.target.value); onParamMutated(); };
    return sel;
  };

  const makeNumInput = (val, onChange, min = null, max = null) => {
    const inp = document.createElement('input');
    inp.type = 'number';
    inp.value = val;
    if (min !== null) inp.min = min;
    if (max !== null) inp.max = max;
    inp.onchange = (e) => { onChange(Number(e.target.value)); onParamMutated(); };
    return inp;
  };

  const makeCheck = (checked, onChange) => {
    const inp = document.createElement('input');
    inp.type = 'checkbox';
    inp.checked = Boolean(checked);
    inp.onchange = (e) => { onChange(e.target.checked); onParamMutated(); };
    return inp;
  };

  const makeHeroMultiPills = (pickedArr, onUpdate) => {
    const hWrap = document.createElement('div');
    hWrap.className = 'pill-group';
    allH.forEach(k => {
      const on = pickedArr.includes(k);
      const p = document.createElement('span');
      p.className = `pill ${on ? 'selected' : ''}`;
      p.textContent = getHeroineName(k, true);
      p.onclick = () => {
        onUpdate(on ? pickedArr.filter(x => x !== k) : [...pickedArr, k]);
        onParamMutated();
      };
      hWrap.appendChild(p);
    });
    const selAllBtn = document.createElement('button');
    selAllBtn.className = 'small-btn secondary';
    selAllBtn.style.padding = '2px 8px';
    selAllBtn.textContent = L('macro.harem.btn_all');
    selAllBtn.onclick = () => { onUpdate([...allH]); onParamMutated(); };
    hWrap.appendChild(selAllBtn);
    return hWrap;
  };

  // --- 各劇本專屬表單 ---
  if (activeMacroId === 'lover') {
    addField(L('macro.lbl.heroine'), makeHeroSelect(params.hKey, v => { params.hKey = v; }));
    addField(L('macro.lbl.target_actor'), makeActorSelect(params.actor, v => { params.actor = v; }));
    addField(L('macro.lbl.aff'), makeNumInput(params.affection, v => { params.affection = v; }, -100, 100));
    addField(L('macro.lbl.mood'), makeNumInput(params.mood, v => { params.mood = v; }, 0, 100));
    addField(L('macro.lover.is_public'), makeCheck(params.isPublic, v => { params.isPublic = v; }), L('macro.lover.is_public_tip'));
    addField(L('macro.lover.clear_neg'), makeCheck(params.clearNegative, v => { params.clearNegative = v; }));
    addField(L('macro.lover.sync_housing'), makeCheck(params.syncHousing, v => { params.syncHousing = v; }));
    if (params.syncHousing && params.actor === 'pc') {
      const rSel = document.createElement('select');
      rSel.style.width = '180px';
      ['room_1', 'room_2', 'room_3', 'room_4', 'room_5'].forEach(rId => {
        const o = document.createElement('option');
        o.value = rId;
        o.textContent = L(`const.opt.permanent_room.${rId}`);
        if (params.pcRoom === rId) o.selected = true;
        rSel.appendChild(o);
      });
      rSel.onchange = (e) => { params.pcRoom = e.target.value; onParamMutated(); };
      addField(L('macro.lover.pc_room'), rSel);
    }
  } else if (activeMacroId === 'pregnancy') {
    const curDay = Number(saveData.day) || 1;
    addField(L('macro.lbl.heroine'), makeHeroSelect(params.hKey, v => { params.hKey = v; }));
    addField(L('tab1.hero.preg_by'), makeActorSelect(params.byActor, v => { params.byActor = v; }));
    addField(L('tab1.hero.preg_believes'), makeActorSelect(params.believesActor, v => { params.believesActor = v; }, { includeUnknown: true }));
    addField(L('tab1.hero.preg_days'), makeNumInput(params.days, v => {
      const clamped = Math.max(1, Math.min(14, Number(v) || 1));
      const isAware = clamped >= 7;
      params.days = clamped;
      params.conceivedDay = Math.max(1, curDay - clamped);
      params.addMilk = isAware;
      params.told = isAware;
      params.alsoLover = isAware;
    }, 1, 14), L('tab1.hero.preg_stage_tip'));
    addField(L('macro.preg.conceived_day'), makeNumInput(params.conceivedDay, v => { params.conceivedDay = v; }), L('macro.preg.conceived_tip'));

    if (curDay <= Number(params.days || 0)) {
      const dayWarn = document.createElement('div');
      dayWarn.className = 'hint';
      dayWarn.style.cssText = 'border-left:3px solid #f9e2af; color:#f9e2af;';
      dayWarn.textContent = L('macro.preg.day1_warn', { curDay, days: params.days });
      formCard.appendChild(dayWarn);
    }

    addField(L('const.flag.hpreg.told'), makeCheck(params.told, v => { params.told = v; }));
    addField(L('macro.preg.add_milk'), makeCheck(params.addMilk, v => { params.addMilk = v; }), L('macro.preg.add_milk_tip'));
    if (params.believesActor && params.believesActor !== 'unknown') {
      addField(L('macro.preg.also_lover'), makeCheck(params.alsoLover, v => { params.alsoLover = v; }));
    }
  } else if (activeMacroId === 'ntr_fall') {
    addField(L('macro.lbl.heroine'), makeHeroSelect(params.hKey, v => { params.hKey = v; }));
    addField(L('macro.ntr.intruder'), makeActorSelect(params.intruder, v => { params.intruder = v; }));

    const stageWrap = document.createElement('div');
    stageWrap.className = 'pill-group';
    [
      { id: 'wavering', label: L('macro.ntr.stage_wavering') },
      { id: 'fallen',   label: L('macro.ntr.stage_fallen') }
    ].forEach(st => {
      const p = document.createElement('span');
      p.className = `pill ${params.stage === st.id ? 'selected' : ''}`;
      p.textContent = st.label;
      p.onclick = () => {
        params.stage = st.id;
        const d = MACRO_DEFAULTS.ntr_fall[st.id];
        params.affection = d.affection;
        params.dev = d.dev;
        params.surpass = d.surpass;
        params.lodgeWith = d.lodgeWith;
        params.boostCounts = d.boostCounts;
        onParamMutated();
      };
      stageWrap.appendChild(p);
    });
    addField(L('macro.ntr.stage'), stageWrap, '', true);

    addField(L('macro.lbl.aff'), makeNumInput(params.affection, v => { params.affection = v; }, 0, 100));

    const devWrap = document.createElement('div');
    devWrap.className = 'macro-dev-wrap';
    devWrap.appendChild(makeNumInput(params.dev, v => { params.dev = v; }, 0, 100));
    const qPills = document.createElement('div');
    qPills.className = 'macro-quick-pills';
    [0, 20, 60, 100].forEach(v => {
      const b = document.createElement('span');
      b.className = `pill ${Number(params.dev) === v ? 'selected' : ''}`;
      b.textContent = String(v);
      b.onclick = () => { params.dev = v; onParamMutated(); };
      qPills.appendChild(b);
    });
    devWrap.appendChild(qPills);
    addField(L('rel.dev'), devWrap, L('macro.ntr.dev_tip'), true);

    addField(L('modal.adv.side_surpass_count'), makeNumInput(params.surpass, v => { params.surpass = v; }, 0, 10));

    if (params.stage === 'fallen') {
      if (params.intruder !== 'pc') {
        addField(L('macro.ntr.lodge_with'), makeCheck(params.lodgeWith, v => { params.lodgeWith = v; }));
      }
      addField(L('macro.ntr.boost_counts'), makeCheck(params.boostCounts, v => { params.boostCounts = v; }), L('macro.ntr.boost_counts_tip'));
    }
    if (activeMen.length === 0) {
      const noMenHint = document.createElement('div');
      noMenHint.className = 'hint';
      noMenHint.textContent = L('macro.no_men_hint');
      formCard.appendChild(noMenHint);
    }
  } else if (activeMacroId === 'harem') {
    addField(L('macro.harem.center'), makeActorSelect(params.actor, v => { params.actor = v; }));
    addField(L('macro.harem.pick_heroines'), makeHeroMultiPills(params.heroines, next => { params.heroines = next; }), L('macro.harem.pick_tip'), true);
    addField(L('macro.lbl.aff'), makeNumInput(params.affection, v => { params.affection = v; }, 0, 100));
    addField(L('macro.lbl.mood'), makeNumInput(params.mood, v => { params.mood = v; }, 0, 100));
    addField(L('macro.lover.is_public'), makeCheck(params.isPublic, v => { params.isPublic = v; }));
  } else if (activeMacroId === 'starter_boost') {
    addField(L('macro.boost.money_on'), makeCheck(params.boostMoney, v => { params.boostMoney = v; }));
    if (params.boostMoney) {
      addField(L('stat.money'), makeNumInput(params.money, v => { params.money = v; }, 0, 99999999));
    }
    addField(L('macro.boost.stats_on'), makeCheck(params.boostStats, v => { params.boostStats = v; }));
    if (params.boostStats) {
      addField(L('macro.boost.stat_val'), makeNumInput(params.statVal, v => { params.statVal = v; }, 0, 100));
      addField(L('macro.boost.stamina_max'), makeNumInput(params.staminaMax, v => { params.staminaMax = v; }, 1000, 3000));
    }
    addField(L('macro.boost.upgrades'), makeCheck(params.unlockUpgrades, v => { params.unlockUpgrades = v; }));
    addField(L('macro.boost.tools'), makeCheck(params.giveTools, v => { params.giveTools = v; }));
    addField(L('macro.boost.consumables'), makeCheck(params.giveConsumables, v => { params.giveConsumables = v; }));
    if (params.giveConsumables) {
      addField(L('macro.boost.qty'), makeNumInput(params.consumableQty, v => { params.consumableQty = v; }, 1, 99));
    }
  } else if (activeMacroId === 'all_residents') {
    addField(L('macro.res.pick_heroines'), makeHeroMultiPills(params.heroines, next => { params.heroines = next; }), '', true);
    addField(L('macro.res.use_pc_room'), makeCheck(params.usePcRoom, v => { params.usePcRoom = v; }), L('macro.res.use_pc_room_tip'));
    addField(L('macro.res.move_now'), makeCheck(params.moveNow, v => { params.moveNow = v; }));
    addField(L('macro.res.clear_lodge'), makeCheck(params.clearLodge, v => { params.clearLodge = v; }));
  } else if (activeMacroId === 'caught_drama') {
    addField(L('macro.lbl.heroine'), makeHeroSelect(params.hKey, v => { params.hKey = v; }));
    addField(L('macro.drama.victim'), makeActorSelect(params.victim, v => { params.victim = v; }));
    addField(L('macro.drama.intruder'), makeActorSelect(params.intruder, v => { params.intruder = v; }));

    if (params.victim === params.intruder) {
      const sameWarn = document.createElement('div');
      sameWarn.className = 'hint';
      sameWarn.style.cssText = 'border-left:3px solid #f38ba8; color:#f38ba8;';
      sameWarn.textContent = L('macro.drama.same_actor_warn');
      formCard.appendChild(sameWarn);
    }

    const relWrap = document.createElement('div');
    relWrap.className = 'pill-group';
    [
      { id: 'quarrel',  label: L('macro.drama.rel_quarrel') },
      { id: 'wavering', label: L('macro.drama.rel_wavering') },
      { id: 'keep',     label: L('macro.drama.rel_keep') }
    ].forEach(opt => {
      const p = document.createElement('span');
      p.className = `pill ${params.nextRelation === opt.id ? 'selected' : ''}`;
      p.textContent = opt.label;
      p.onclick = () => { params.nextRelation = opt.id; onParamMutated(); };
      relWrap.appendChild(p);
    });
    addField(L('macro.drama.next_rel'), relWrap, '', true);

    addField(L('macro.drama.add_intel'), makeCheck(params.addIntel, v => { params.addIntel = v; }));
    addField(L('macro.drama.cheat_open'), makeCheck(params.setCheatOpen, v => { params.setCheatOpen = v; }));
    addField(L('macro.drama.drop_mood'), makeCheck(params.dropMood, v => { params.dropMood = v; }));
    if (params.victim !== 'pc' && params.intruder !== 'pc') {
      addField(L('macro.drama.max_hos'), makeCheck(params.maxHostility, v => { params.maxHostility = v; }));
    }
  } else if (activeMacroId === 'pure_reset') {
    addField(L('macro.lbl.heroine'), makeHeroSelect(params.hKey, v => { params.hKey = v; }));
    const mWrap = document.createElement('div');
    mWrap.className = 'pill-group';
    [
      { id: 'history_only', label: L('macro.pure.mode_history') },
      { id: 'full_factory', label: L('macro.pure.mode_factory') }
    ].forEach(m => {
      const p = document.createElement('span');
      p.className = `pill ${params.mode === m.id ? 'selected' : ''}`;
      p.textContent = m.label;
      p.onclick = () => { params.mode = m.id; onParamMutated(); };
      mWrap.appendChild(p);
    });
    addField(L('macro.pure.mode_lbl'), mWrap, '', true);
  } else if (activeMacroId === 'peace_reset') {
    addField(L('macro.peace.men_hos'), makeCheck(params.menHostility, v => { params.menHostility = v; }));
    addField(L('macro.peace.hero_neg'), makeCheck(params.heroNegative, v => { params.heroNegative = v; }));
    addField(L('macro.peace.debts'), makeCheck(params.debts, v => { params.debts = v; }));
    addField(L('macro.peace.residuals'), makeCheck(params.residuals, v => { params.residuals = v; }));
  }

  leftCol.appendChild(formCard);

  // --- 右側：即時變更差異預覽與套用按鈕 ---
  const rightCol = document.createElement('div');
  const previewCard = document.createElement('div');
  previewCard.className = 'card';

  const plan = buildMacroPreviewPlan(activeMacroId, params);
  const totalChanges = plan.diffs.length + plan.effects.length;

  const pHead = document.createElement('h3');
  pHead.innerHTML = `<span>${L('macro.preview.title')}</span>`;
  const countBadge = document.createElement('span');
  countBadge.className = totalChanges > 0 ? 'mini-tag info' : 'mini-tag';
  countBadge.textContent = totalChanges > 0
    ? L('macro.preview.count', { n: totalChanges })
    : L('macro.preview.none');
  pHead.appendChild(countBadge);
  previewCard.appendChild(pHead);

  if (!plan.valid) {
    previewCard.innerHTML += `<div class="hint" style="color:#f38ba8;">${L('macro.preview.invalid')}</div>`;
  } else if (totalChanges === 0) {
    previewCard.innerHTML += `<div class="hint">${L('macro.preview.already_match')}</div>`;
  } else {
    if (plan.diffs.length > 0) {
      const diffGrid = document.createElement('div');
      diffGrid.className = 'bp-diff-grid';
      diffGrid.style.maxWidth = '100%';
      plan.diffs.forEach(d => {
        const item = document.createElement('div');
        item.className = 'bp-diff-item is-diff';
        item.innerHTML = `<span class="bp-lbl">${d.label}</span><span><span class="bp-cur">${d.cur}</span> ➔ <span class="bp-next">${d.next}</span></span>`;
        diffGrid.appendChild(item);
      });
      previewCard.appendChild(diffGrid);
    }

    if (plan.effects.length > 0) {
      const effTitle = document.createElement('div');
      effTitle.style.cssText = 'font-size:0.82em; font-weight:bold; color:#89dceb; margin:12px 0 6px 0;';
      effTitle.textContent = L('macro.preview.effects_title');
      previewCard.appendChild(effTitle);

      const effList = document.createElement('ul');
      effList.className = 'macro-effects-list';
      plan.effects.forEach(txt => {
        const li = document.createElement('li');
        li.textContent = txt;
        effList.appendChild(li);
      });
      previewCard.appendChild(effList);
    }
  }

  const applyBar = document.createElement('div');
  applyBar.style.cssText = 'display:flex; justify-content:flex-end; gap:10px; align-items:center; margin-top:16px; padding-top:12px; border-top:1px dashed #313244;';
  const applyBtn = document.createElement('button');
  applyBtn.className = 'green-btn';
  applyBtn.disabled = !plan.valid || totalChanges === 0;
  applyBtn.textContent = L('macro.btn_apply');
  applyBtn.onclick = () => {
    if (!confirm(L('macro.confirm_apply', { name: curDef.label }))) return;
    if (applyScenarioMacro(activeMacroId, params, curDef.label)) {
      lastAppliedBannerMsg = L('macro.applied_msg', { name: curDef.label });
      renderEditor();
    }
  };
  applyBar.appendChild(applyBtn);
  previewCard.appendChild(applyBar);

  rightCol.appendChild(previewCard);

  layout.appendChild(leftCol);
  layout.appendChild(rightCol);
  area.appendChild(layout);
}