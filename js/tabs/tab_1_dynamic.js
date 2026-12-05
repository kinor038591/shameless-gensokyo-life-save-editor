// === 第一主分頁：關係與動態狀態（v4 模組化＋多語抽離版） ===

// 共用彈窗：主角／女角／男角「🕵️ 掌握情報 (knowledge)」
function openKnowledgeModal(holderType, holderKey = null) {
  let holderObj = null;
  let holderName = '';
  if (holderType === 'pc') {
    holderObj = saveData?.pc;
    holderName = holderObj?.name || L('common.pc_default');
  } else if (holderType === 'hero') {
    holderObj = saveData?.heroines?.[holderKey];
    holderName = getHeroineName(holderKey, true);
  } else if (holderType === 'man') {
    holderObj = saveData?.men?.[holderKey];
    holderName = holderObj?.name || holderKey;
  }
  if (!holderObj) return;

  openModal(L('modal.intel.title', { name: holderName }), (body) => {
    if (!Array.isArray(holderObj.knowledge)) holderObj.knowledge = [];
    const list = holderObj.knowledge;

    const topBar = document.createElement('div');
    topBar.style.cssText = 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;';
    topBar.innerHTML = `<span class="hint" style="margin:0; flex:1;">${L('modal.intel.summary', { name: holderName, n: list.length })}</span>`;

    const clearBtn = document.createElement('button');
    clearBtn.className = 'danger-btn';
    clearBtn.style.padding = '5px 10px';
    clearBtn.textContent = L('modal.intel.btn_clear');
    clearBtn.disabled = list.length === 0;
    clearBtn.onclick = () => {
      if (!confirm(L('modal.intel.confirm_clear', { name: holderName, n: list.length }))) return;
      holderObj.knowledge = [];
      notifyDataChanged();
    };
    topBar.appendChild(clearBtn);
    body.appendChild(topBar);

    if (list.length === 0) {
      body.innerHTML += `<div class="card" style="color:#7f849c;">${L('modal.intel.empty')}</div>`;
      return;
    }

    const formatRoom = (rId) => {
      if (!rId) return '—';
      const key = `map.room.${rId}`;
      const txt = L(key);
      return (txt && txt !== key) ? txt : rId;
    };

    const indexed = list.map((item, idx) => ({ item, idx }))
      .sort((a, b) => (Number(b.item.day) || 0) - (Number(a.item.day) || 0));

    const tbl = document.createElement('table');
    tbl.className = 'rel-table';
    tbl.innerHTML = `<thead><tr>
      <th>${L('modal.intel.th_day')}</th>
      <th>${L('modal.intel.th_actor')}</th>
      <th>${L('modal.intel.th_about')}</th>
      <th>${L('modal.intel.th_kind')}</th>
      <th>${L('modal.intel.th_source')}</th>
      <th>${L('modal.intel.th_room')}</th>
      <th>${L('modal.intel.th_act')}</th>
    </tr></thead>`;

    const tbody = document.createElement('tbody');
    indexed.forEach(({ item, idx }) => {
      const tr = document.createElement('tr');
      const kindLabel = SPECIAL_EVENT_LABELS[item.kind] || item.kind || L('tab1.hero.intel_unknown');
      const srcLabel = SOURCE_LABELS[item.source] || item.source || L('common.unknown');
      const roomLabel = formatRoom(item.room || item.place);

      tr.innerHTML = `
        <td><span class="badge-day">Day ${item.day ?? '?'}</span></td>
        <td><strong>${getShortActorLabel(item.actor)}</strong></td>
        <td><strong>${getShortActorLabel(item.about)}</strong></td>
        <td><code>${kindLabel}</code></td>
        <td>${srcLabel}</td>
        <td>${roomLabel}</td>
      `;
      const tdAct = document.createElement('td');
      const delBtn = document.createElement('button');
      delBtn.className = 'danger-btn';
      delBtn.textContent = L('tab1.hero.btn_del_intel');
      delBtn.onclick = () => {
        holderObj.knowledge.splice(idx, 1);
        notifyDataChanged();
      };
      tdAct.appendChild(delBtn);
      tr.appendChild(tdAct);
      tbody.appendChild(tr);
    });
    tbl.appendChild(tbody);
    body.appendChild(tbl);
  });
}

function getMoodDropThreshold() {
  return (typeof isV14Save === 'function' && isV14Save()) ? 40 : 30;
}

function getMoodDropTooltip() {
  return getMoodDropThreshold() >= 40 ? L('tab1.mood_drop_tip_v14') : L('tab1.mood_drop_tip_v13');
}

function createMoodInputWithWarn(targetObj, prop, initPath) {
  const ctrl = createInput(targetObj, prop, 'number', null, null, false, initPath);
  const val = Number(targetObj?.[prop] ?? 50);
  const th = getMoodDropThreshold();
  if (val < th) {
    const rawInp = ctrl.tagName === 'INPUT' ? ctrl : ctrl.querySelector('input');
    if (rawInp) {
      rawInp.style.borderColor = '#f38ba8';
      rawInp.style.color = '#f38ba8';
      rawInp.title = getMoodDropTooltip();
    }
  }
  return ctrl;
}

// 共用元件：男女角雙向關係卡（女角頁與男角頁完全統一 6 列結構）
function buildHeroManRelCard(hKey, mKey, viewMode = 'hero') {
  const h = saveData?.heroines?.[hKey];
  const man = saveData?.men?.[mKey];
  const side = h?.sides?.[mKey];
  const hShort = getHeroineName(hKey, true);
  const manName = man?.name || mKey;

  const title = viewMode === 'man'
    ? L('tab1.man.rel_card_title', { name: hShort })
    : L('tab1.hero.rel_card_title', { actor: `🧑 ${manName}` });

  const rows = [];
  let flagsFold = null;

  if (side) {
    flagsFold = createFoldableFlagPills({
      targetObj: side,
      flagSpecs: SIDE_FLAG_SPECS,
      initPath: ["heroines", hKey, "sides", mKey],
      stateKey: `${viewMode}_${hKey}_${mKey}_flags`,
      tooltip: L("rel.flags_tip"),
      onToggle: (prop, val) => {
        if (prop === "is_public") syncPublicLoverKnowledge(hKey, mKey, val);
      }
    });

    rows.push([L("rel.relation"), createInput(side, "relation", "text", "relation", null, false, ["heroines", hKey, "sides", mKey, "relation"]), L('tab1.hero.tip_hate'), false, "relation"]);
    rows.push([L("rel.flags"), flagsFold.btn, L("rel.flags_tip"), false]);
    rows.push([L("rel.f2m_aff", { name: hShort }), createInput(side, "affection", "number", null, null, false, ["heroines", hKey, "sides", mKey, "affection"]), null, false, "affection", "lbl-f2m"]);
    rows.push([L("rel.f2m_mood", { name: hShort }), createMoodInputWithWarn(side, "mood", ["heroines", hKey, "sides", mKey, "mood"]), getMoodDropTooltip(), false, "mood", "lbl-f2m"]);
  }

  if (man) {
    if (!man.affection) man.affection = {};
    if (man.affection[hKey] === undefined) man.affection[hKey] = 0;
    rows.push([L("rel.m2f_aff", { name: hShort }), createInput(man.affection, hKey, "number", null, null, false, ["men", mKey, "affection", hKey]), null, false, `men.${mKey}.affection.${hKey}`, "lbl-m2f"]);
  }

  if (side) {
    rows.push([L("rel.dev"), createInput(side, "dev", "number", null, null, false, ["heroines", hKey, "sides", mKey, "dev"]), null, false, "dev"]);
  }

  const card = buildCard(title, rows);
  if (flagsFold?.detailBox) {
    flagsFold.btn.closest('.field')?.insertAdjacentElement('afterend', flagsFold.detailBox);
  }
  card.querySelectorAll('.field').forEach(fEl => fEl.classList.add('man-rel-field'));
  return card;
}

// ==========================================
// 3. 主角 (PC) 頁面
// ==========================================
function renderPcEditor(area) {
  const pc = saveData.pc;
  if (!pc) return;
  if (pc.condoms === undefined) pc.condoms = 2;

  const layout = document.createElement('div');
  layout.className = 'split-layout';

  const leftCol = document.createElement('div');
  leftCol.className = 'split-left';

  const pcDateCount = Array.isArray(pc.date_plans) ? pc.date_plans.length : 0;
  const pcIntelCount = Array.isArray(pc.knowledge) ? pc.knowledge.length : 0;

  const pcCard = buildCard(L('tab1.pc.card_title', { name: pc.name || L('common.pc_default') }), [
    [L("stat.ap"), createInput(saveData, "ap", "number", null, null, false, ["ap"]), L('tab1.pc.ap_tip'), false, "ap"],
    [L("stat.name"), createInput(pc, "name", "text", null, () => renderSubNav(), false, ["pc", "name"]), null, false, "pc.name"],
    [L("stat.money"), createInput(pc, "money", "number", null, null, false, ["pc", "money"]), null, false, "pc.money"],
    [L("stat.condoms"), createInput(pc, "condoms", "number", null, null, false, ["pc", "condoms"]), L('tab1.pc.condoms_tip'), false, "pc.condoms"],
    [L("stat.charm"), createInput(pc, "charm", "number", null, null, false, ["pc", "charm"]), L('tab1.pc.charm_tip'), false, "pc.charm"],
    [L("stat.skill"), createInput(pc, "skill", "number", null, null, false, ["pc", "skill"]), L('tab1.pc.skill_tip'), false, "pc.skill"],
    [L("stat.stealth"), createInput(pc, "stealth", "number", null, null, false, ["pc", "stealth"]), L('tab1.pc.stealth_tip'), false, "pc.stealth"],
    [L("stat.stamina"), createInput(pc, "stamina", "number", null, null, false, ["pc", "stamina"]), null, false, "pc.stamina"],
    [L("stat.stamina_max"), createInput(pc, "stamina_max", "number", null, null, false, ["pc", "stamina_max"]), L('tab1.pc.stamina_max_tip'), false, "pc.stamina_max"],
    [L("stat.trust"), pc.reputation ? createInput(pc.reputation, "trust", "number", null, null, false, ["pc", "reputation", "trust"]) : document.createTextNode("-"), L('tab1.pc.trust_tip'), false, "pc.reputation.trust"],
    [L("stat.size"), createInput(pc, "size", "text", "size", null, false, ["pc", "size"]), null, false, "pc.size"],
    [L("stat.cum_speed"), createInput(pc, "cum_speed", "text", "cum_speed", null, false, ["pc", "cum_speed"]), null, false, "pc.cum_speed"]
  ]);

  const titlePts = (typeof getPcTitlePointsInfo === 'function')
    ? getPcTitlePointsInfo(saveData)
    : { spent: 0, total: 1, rem: 1, openCount: 0 };

  const actionBar = buildActionBar([
    { label: L("btn.assets"), className: 'small-btn purple-btn', onClick: () => openPcAssetsModal() },
    {
      label: L("btn.titles", { spent: titlePts.spent, total: titlePts.total }),
      className: titlePts.rem > 0 ? 'small-btn info-btn' : 'small-btn secondary',
      style: titlePts.rem < 0 ? 'border:1px solid #fab387; color:#fab387;' : '',
      title: L("btn.titles_tip", titlePts),
      onClick: () => openPcTitlesModal()
    },
    { label: L("btn.map"), className: 'small-btn green-btn', onClick: () => openCharacterMapModal(pc.room) },
    { label: L("btn.dates", { n: pcDateCount }), className: pcDateCount > 0 ? 'small-btn info-btn' : 'small-btn secondary', onClick: () => openDatePlansModal('pc') },
    { label: L("btn.intel", { n: pcIntelCount }), className: pcIntelCount > 0 ? 'small-btn info-btn' : 'small-btn secondary', onClick: () => openKnowledgeModal('pc') },
    { label: L("btn.advanced"), className: 'small-btn secondary', onClick: () => openPcAdvancedModal() }
  ]);
  pcCard.querySelector('h3').insertAdjacentElement('afterend', actionBar);
  leftCol.appendChild(pcCard);

  const rightCol = document.createElement('div');
  rightCol.className = 'split-right';

  getAllHeroineKeys().forEach(hKey => {
    const hObj = saveData.heroines?.[hKey];
    const side = hObj?.sides?.pc;
    if (!side) return;

    const hShort = getHeroineName(hKey, true);
    const flagsFold = createFoldableFlagPills({
      targetObj: side,
      flagSpecs: SIDE_FLAG_SPECS,
      initPath: ["heroines", hKey, "sides", "pc"],
      stateKey: `pc_${hKey}_flags`,
      tooltip: L("rel.flags_tip"),
      onToggle: (prop, val) => { if (prop === "is_public") syncPublicLoverKnowledge(hKey, "pc", val); }
    });
    const relCard = buildCard(L('tab1.pc.rel_card_title', { name: hShort }), [
      [L("rel.relation"), createInput(side, "relation", "text", "relation", null, false, ["heroines", hKey, "sides", "pc", "relation"]), L('tab1.hero.tip_hate'), false, "relation"],
      [L("rel.flags"), flagsFold.btn, L("rel.flags_tip"), false],
      [L("rel.f2pc_aff", { name: hShort }), createInput(side, "affection", "number", null, null, false, ["heroines", hKey, "sides", "pc", "affection"]), null, false, "affection", "lbl-f2m"],
      [L("rel.f2pc_mood", { name: hShort }), createMoodInputWithWarn(side, "mood", ["heroines", hKey, "sides", "pc", "mood"]), getMoodDropTooltip(), false, "mood", "lbl-f2m"],
      [L("rel.dev"), createInput(side, "dev", "number", null, null, false, ["heroines", hKey, "sides", "pc", "dev"]), null, false, "dev"]
    ]);
    if (flagsFold.detailBox) {
      flagsFold.btn.closest('.field')?.insertAdjacentElement('afterend', flagsFold.detailBox);
    }
    rightCol.appendChild(relCard);
  });

  layout.appendChild(leftCol);
  layout.appendChild(rightCol);
  area.appendChild(layout);
}

// ==========================================
// 4. 女主角個體動態精修
// ==========================================
function renderHeroineEditor(area, hKey) {
  const h = saveData?.heroines?.[hKey];
  if (!h) return;
  if (!h.self) h.self = {};
  if (!h.self.pregnancy) h.self.pregnancy = { days: 0, by: "", believes: "" };
  if (h.self.loneliness === undefined) h.self.loneliness = 0;
  if (!saveData.flags) saveData.flags = {};
  if (!saveData.flags.unpaid_today) saveData.flags.unpaid_today = {};
  if (saveData.flags.unpaid_today[hKey] === undefined) saveData.flags.unpaid_today[hKey] = 0;

  const hShort = getHeroineName(hKey, true);
  const layout = document.createElement('div');
  layout.className = 'split-layout';

  const leftCol = document.createElement('div');
  leftCol.className = 'split-left';

  const formatReadOnlyActor = (actorVal) => {
    if (!actorVal) return L('tab1.hero.ro_empty');
    if (actorVal === "unknown") return L('tab1.hero.ro_unknown');
    if (actorVal === "pc") return `👤 ${saveData.pc?.name || L('common.pc_default')} (pc)`;
    if (saveData.men?.[actorVal]) return `🧑 ${saveData.men[actorVal].name || actorVal} (${actorVal})`;
    return actorVal;
  };

  const makeReadOnlyFieldEl = (textVal) => {
    const wrap = document.createElement('div');
    wrap.className = 'ctrl-wrap';
    const inp = document.createElement('input');
    inp.type = 'text';
    inp.readOnly = true;
    inp.value = textVal;
    inp.title = L('tab1.hero.ro_tip');
    wrap.appendChild(inp);
    return wrap;
  };

  const appendSubRowToBox = (boxEl, labelText, inputEl, tooltip = null, isBlock = false, paramKey = null) => {
    const row = document.createElement('div');
    row.className = isBlock ? 'field block-field' : 'field';
    const label = document.createElement('label');
    label.textContent = labelText;
    const tips = [tooltip, paramKey ? L("common.param_prefix", { param: paramKey }) : null].filter(Boolean);
    if (tips.length > 0) label.title = tips.join("｜");
    row.appendChild(label);
    row.appendChild(inputEl);
    boxEl.appendChild(row);
  };

  // 拆分為「開發敏感素質 (3 項)」與「後天素質 (8 項 + 存檔偵測未知項)」
  if (!Array.isArray(h.talents)) h.talents = [];
  const innateIds = new Set(INNATE_HEROINE_TALENTS.map(t => t.id));
  const sensIds = new Set(['sensitive_mouth', 'sensitive_breast', 'sensitive_pussy']);
  const sensSpecs = ACQUIRED_HEROINE_TALENTS.filter(t => sensIds.has(t.id));
  const acqEventSpecs = ACQUIRED_HEROINE_TALENTS.filter(t => !sensIds.has(t.id));
  h.talents.forEach(t => {
    if (t?.id && !innateIds.has(t.id) && !sensIds.has(t.id) && !acqEventSpecs.some(x => x.id === t.id)) {
      acqEventSpecs.push({ id: t.id, label: L('tab1.hero.detected_talent', { id: t.id }) });
    }
  });

  const dailyInc = HEROINE_DAILY_INCOME[hKey];
  const moneyLabel = dailyInc ? L('tab1.hero.money_daily', { inc: dailyInc }) : L("stat.money");

  // 1) 財務狀況折疊按鈕（有借款或今日拖欠時局部高亮並套用警示外框）
  const curMoney = Number(h.money) || 0;
  const curOwed = Number(h.owed) || 0;
  const curUnpaid = Number(saveData.flags.unpaid_today[hKey]) || 0;
  const hasDebt = curOwed > 0 || curUnpaid > 0;
  const finParts = [`<span>${L('stat.money')} ${curMoney}</span>`];
  if (curOwed > 0) {
    finParts.push(`<span style="color:#f38ba8; font-weight:bold;">${L('ov.status.owed_tag', { val: curOwed })}</span>`);
  }
  if (curUnpaid > 0) {
    finParts.push(`<span style="color:#fab387; font-weight:bold;">${L('ov.status.unpaid_tag', { val: curUnpaid })}</span>`);
  }
  const financeFold = createFoldableSummaryBtn({
    stateKey: `hero_${hKey}_finance`,
    labelHtml: finParts.join(' <span style="color:#585b70;">/</span> '),
    tooltip: L('tab1.hero.finance_tip'),
    style: hasDebt
      ? 'border:1px solid #f38ba8aa; color:#cdd6f4; background:#f38ba818;'
      : 'border:1px solid #45475a; color:#cdd6f4;'
  });

  let financeDetailBox = null;
  if (financeFold.isOpen) {
    financeDetailBox = document.createElement('div');
    financeDetailBox.className = 'inline-collapse-body';
    appendSubRowToBox(financeDetailBox, moneyLabel, createInput(h, "money", "number", null, null, false, ["heroines", hKey, "money"]), null, false, "money");
    appendSubRowToBox(financeDetailBox, L('tab1.hero.owed_lbl'), createInput(h, "owed", "number", null, null, false, ["heroines", hKey, "owed"]), L('tab1.hero.owed_tip'), false, "owed");
    appendSubRowToBox(financeDetailBox, L('tab1.hero.unpaid_lbl'), createInput(saveData.flags.unpaid_today, hKey, "number", null, null, false, ["flags", "unpaid_today", hKey]), L('tab1.hero.unpaid_tip'), false, "flags.unpaid_today");
  }

  // 2) 生理週期與危險日調整
  const remDays = calcHeroineDangerRemDays(h);
  let dangerCtrlEl = document.createElement('div');
  dangerCtrlEl.style.cssText = 'display:inline-flex; align-items:center; gap:6px;';
  if (remDays !== null) {
    const dSel = document.createElement('select');
    [
      { v: 0, t: L('modal.cycle.opt_0_fire') },
      { v: 1, t: L('modal.cycle.opt_rem', { n: 1 }) },
      { v: 2, t: L('modal.cycle.opt_rem', { n: 2 }) },
      { v: 3, t: L('modal.cycle.opt_rem', { n: 3 }) }
    ].forEach(opt => {
      const o = document.createElement('option');
      o.value = opt.v; o.textContent = opt.t;
      if (opt.v === remDays) o.selected = true;
      dSel.appendChild(o);
    });
    dSel.onchange = (e) => {
      const newP = calcPhaseFromDangerRemDays(Number(e.target.value));
      if (newP !== null) { h.self.cycle_phase = newP; notifyDataChanged(); }
    };
    dangerCtrlEl.appendChild(dSel);
  } else {
    const calBtn = document.createElement('button');
    calBtn.className = 'small-btn info-btn';
    calBtn.style.cssText = 'padding:3px 9px; font-size:0.78em;';
    calBtn.textContent = L('tab1.hero.btn_cal_danger');
    calBtn.onclick = () => openCycleAnchorModal(hKey);
    dangerCtrlEl.appendChild(calBtn);
  }

  // 3) 懷孕狀態折疊按鈕
  const isPregnant = (Number(h.self.pregnancy?.days) || 0) > 0 || Boolean(h.self.pregnancy?.by);
  const fatherShort = h.self.pregnancy?.by ? getHeroineShortActorName(h.self.pregnancy.by) : L('tab1.hero.father_unset');
  const pregFold = createFoldableSummaryBtn({
    stateKey: `hero_${hKey}_preg`,
    label: isPregnant
      ? L('tab1.hero.preg_btn_on', { days: h.self.pregnancy.days || 0, father: fatherShort })
      : L('tab1.hero.btn_none_fold'),
    tooltip: L('tab1.hero.tip_preg'),
    style: isPregnant
      ? 'border:1px solid #cba6f788; color:#f5c2e7; background:#cba6f718; font-weight:bold;'
      : 'border:1px solid #45475a; color:#a6adc8; font-weight:normal;'
  });

  let pregDetailBox = null;
  if (pregFold.isOpen) {
    pregDetailBox = document.createElement('div');
    pregDetailBox.className = 'inline-collapse-body';
    if (isPregnant) pregDetailBox.style.borderColor = '#cba6f766';

    appendSubRowToBox(pregDetailBox, L('tab1.hero.preg_days'), createInput(h.self.pregnancy, "days", "number", null, null, false, ["heroines", hKey, "self", "pregnancy", "days"]), L('tab1.hero.preg_stage_tip'), false, "pregnancy.days");

    const daysStageHint = document.createElement('div');
    daysStageHint.style.cssText = 'font-size:0.75em; color:#a6adc8; margin:-4px 0 8px 0;';
    daysStageHint.textContent = L('tab1.hero.preg_stage_hint');
    pregDetailBox.appendChild(daysStageHint);

    appendSubRowToBox(pregDetailBox, L('tab1.hero.preg_flags'), createMultiTogglePills(h.self.pregnancy, HEROINE_PREG_FLAG_SPECS, ["heroines", hKey, "self", "pregnancy"]), null, true);
    appendSubRowToBox(pregDetailBox, L('tab1.hero.preg_by'), makeReadOnlyFieldEl(formatReadOnlyActor(h.self.pregnancy?.by)), null, false, "pregnancy.by");
    appendSubRowToBox(pregDetailBox, L('tab1.hero.preg_believes'), makeReadOnlyFieldEl(formatReadOnlyActor(h.self.pregnancy?.believes)), null, false, "pregnancy.believes");
    appendSubRowToBox(pregDetailBox, L('tab1.hero.preg_raised_by'), makeReadOnlyFieldEl(formatReadOnlyActor(h.self.pregnancy?.raised_by)), null, false, "pregnancy.raised_by");
  }

  // 4) 即時狀態標籤（方案 A 多選摺疊）
  const selfFlagsFold = createFoldableFlagPills({
    targetObj: h.self,
    flagSpecs: HEROINE_SELF_FLAG_SPECS,
    initPath: ["heroines", hKey, "self"],
    stateKey: `hero_${hKey}_selfFlags`,
    tooltip: L('tab1.hero.tip_self_flags')
  });

  // 5) 後天素質（方案 A 多選摺疊，不含 3 項部位敏感）
  const acqTalentsFold = createFoldableTalentPills({
    targetObj: h,
    prop: "talents",
    itemSpecs: acqEventSpecs,
    initPath: ["heroines", hKey, "talents"],
    stateKey: `hero_${hKey}_acqTalents`,
    tooltip: L('tab1.hero.tip_acq_talents')
  });

  // 6) 部位開發程度 Lv（部位名旁顯示 ★ 敏感標記，展開內含 3 項敏感素質開關）
  let partsFold = null;
  let partsDetailBox = null;
  if (h.self.parts) {
    const mLv = Number(h.self.parts.mouth) || 0;
    const bLv = Number(h.self.parts.breast) || 0;
    const pLv = Number(h.self.parts.pussy) || 0;
    const hasSensM = h.talents.some(t => t?.id === 'sensitive_mouth');
    const hasSensB = h.talents.some(t => t?.id === 'sensitive_breast');
    const hasSensP = h.talents.some(t => t?.id === 'sensitive_pussy');

    const hasAnySens = hasSensM || hasSensB || hasSensP;
    const fmtPartSeg = (lbl, lv, isSens) => isSens
      ? `<span style="color:#f9e2af; font-weight:bold;">${lbl}★ ${lv}</span>`
      : `<span>${lbl} ${lv}</span>`;

    const partsHtml = [
      fmtPartSeg(L('ov.chart.part_m'), mLv, hasSensM),
      fmtPartSeg(L('ov.chart.part_b'), bLv, hasSensB),
      fmtPartSeg(L('ov.chart.part_p'), pLv, hasSensP)
    ].join(' <span style="color:#585b70;">/</span> ');

    partsFold = createFoldableSummaryBtn({
      stateKey: `hero_${hKey}_parts`,
      labelHtml: partsHtml,
      tooltip: L('tab1.hero.parts_tip'),
      style: hasAnySens
        ? 'border:1px solid #f9e2afaa; color:#cdd6f4; background:#f9e2af14;'
        : 'border:1px solid #45475a; color:#cdd6f4;'
    });

    if (partsFold.isOpen) {
      partsDetailBox = document.createElement('div');
      partsDetailBox.className = 'inline-collapse-body';
      appendSubRowToBox(partsDetailBox, L('tab1.hero.parts_mouth'), createInput(h.self.parts, "mouth", "number", null, null, false, ["heroines", hKey, "self", "parts", "mouth"]), null, false, "parts.mouth");
      appendSubRowToBox(partsDetailBox, L('tab1.hero.parts_breast'), createInput(h.self.parts, "breast", "number", null, null, false, ["heroines", hKey, "self", "parts", "breast"]), null, false, "parts.breast");
      appendSubRowToBox(partsDetailBox, L('tab1.hero.parts_pussy'), createInput(h.self.parts, "pussy", "number", null, null, false, ["heroines", hKey, "self", "parts", "pussy"]), null, false, "parts.pussy");
      appendSubRowToBox(partsDetailBox, L('tab1.hero.parts_sens_lbl'), createScopedTalentPills(h, "talents", sensSpecs, ["heroines", hKey, "talents"]), null, true, "talents");
    }
  }

  const statusRows = [
    [L('tab1.hero.lbl_finance'), financeFold.btn, L('tab1.hero.finance_tip')],
    [L("rel.loneliness"), createInput(h.self, "loneliness", "number", null, null, false, ["heroines", hKey, "self", "loneliness"]), L('tab1.hero.tip_loneliness'), false, "self.loneliness"],
    [L("stat.lust"), createInput(h.self, "lust", "number", null, null, false, ["heroines", hKey, "self", "lust"]), null, false, "self.lust"],
    [L("stat.drunk"), createDrunkSelect(h.self, "drunk", ["heroines", hKey, "self", "drunk"]), null, false, "self.drunk"],
    [L('tab1.hero.lbl_fertility'), createInput(h.self, "fertility", "text", "fertility", null, false, ["heroines", hKey, "self", "fertility"]), null, false, "self.fertility"],
    [remDays !== null ? L('tab1.hero.lbl_danger_cal') : L('tab1.hero.lbl_cycle_phase'), dangerCtrlEl, null, false, "self.cycle_phase"],
    [L('tab1.hero.lbl_preg'), pregFold.btn, L('tab1.hero.tip_preg')],
    [L('tab1.hero.lbl_self_flags'), selfFlagsFold.btn, L('tab1.hero.tip_self_flags')],
    [L('tab1.hero.lbl_acq_talents'), acqTalentsFold.btn, L('tab1.hero.tip_acq_talents'), false, "talents"]
  ];
  if (partsFold) {
    statusRows.push([L('tab1.hero.parts_lbl'), partsFold.btn, L('tab1.hero.parts_tip'), false, "self.parts"]);
  }

  const statusCard = buildCard(L('tab1.hero.card_title', { name: hShort }), statusRows);

  const sortManFn = (typeof compareManKeys === 'function')
    ? compareManKeys
    : (a, b) => (parseInt(a.replace('man', '')) || 999) - (parseInt(b.replace('man', '')) || 999);
  const allManSideKeys = Object.keys(h.sides || {}).filter(k => k !== 'pc').sort(sortManFn);
  const activeManSideKeys = allManSideKeys.filter(k => !saveData.men?.[k]?.gone);
  const goneManSideKeys = allManSideKeys.filter(k => Boolean(saveData.men?.[k]?.gone));

  const heroIntelCount = Array.isArray(h.knowledge) ? h.knowledge.length : 0;
  const hActionBtns = [
    { label: L("btn.map"), className: 'small-btn green-btn', onClick: () => openCharacterMapModal(h.room) },
    { label: L("btn.hero_design"), className: 'small-btn secondary', onClick: () => openModal(L('tab1.hero.design_modal_title', { name: getHeroineName(hKey) }), (b) => renderSingleHeroineDesignModal(b, hKey)) },
    { label: L("btn.intel", { n: heroIntelCount }), className: heroIntelCount > 0 ? 'small-btn info-btn' : 'small-btn secondary', onClick: () => openKnowledgeModal('hero', hKey) },
    { label: L("btn.advanced"), className: 'small-btn secondary', onClick: () => openHeroineAdvancedModal(hKey) }
  ];
  if (goneManSideKeys.length > 0) {
    hActionBtns.push({
      label: L('tab1.hero.btn_gone_rels', { n: goneManSideKeys.length }),
      className: 'small-btn secondary',
      onClick: () => openModal(L('tab1.hero.gone_rels_title', { name: hShort, n: goneManSideKeys.length }), (b) => {
        const g = document.createElement('div');
        g.className = 'grid';
        goneManSideKeys.forEach(aKey => g.appendChild(buildHeroManRelCard(hKey, aKey, 'hero')));
        b.appendChild(g);
      })
    });
  }
  const hActionBar = buildActionBar(hActionBtns);
  statusCard.querySelector('h3').insertAdjacentElement('afterend', hActionBar);

  if (financeDetailBox) financeFold.btn.closest('.field')?.insertAdjacentElement('afterend', financeDetailBox);
  if (pregDetailBox) pregFold.btn.closest('.field')?.insertAdjacentElement('afterend', pregDetailBox);
  if (selfFlagsFold.detailBox) selfFlagsFold.btn.closest('.field')?.insertAdjacentElement('afterend', selfFlagsFold.detailBox);
  if (acqTalentsFold.detailBox) acqTalentsFold.btn.closest('.field')?.insertAdjacentElement('afterend', acqTalentsFold.detailBox);
  if (partsDetailBox && partsFold) partsFold.btn.closest('.field')?.insertAdjacentElement('afterend', partsDetailBox);

  leftCol.appendChild(statusCard);

  const rightCol = document.createElement('div');
  rightCol.className = 'split-right';

  if (h.sides?.pc) {
    const pcSide = h.sides.pc;
    const pcActorName = `👤 ${saveData.pc?.name || L('common.pc_default')}`;
    const pcFlagsFold = createFoldableFlagPills({
      targetObj: pcSide,
      flagSpecs: SIDE_FLAG_SPECS,
      initPath: ["heroines", hKey, "sides", "pc"],
      stateKey: `hero_${hKey}_pc_flags`,
      tooltip: L("rel.flags_tip"),
      onToggle: (prop, val) => { if (prop === "is_public") syncPublicLoverKnowledge(hKey, "pc", val); }
    });
    const pcRelCard = buildCard(L('tab1.hero.rel_card_title', { actor: pcActorName }), [
      [L("rel.relation"), createInput(pcSide, "relation", "text", "relation", null, false, ["heroines", hKey, "sides", "pc", "relation"]), L('tab1.hero.tip_hate'), false, "relation"],
      [L("rel.flags"), pcFlagsFold.btn, L("rel.flags_tip"), false],
      [L("rel.f2pc_aff", { name: hShort }), createInput(pcSide, "affection", "number", null, null, false, ["heroines", hKey, "sides", "pc", "affection"]), null, false, "affection", "lbl-f2m"],
      [L("rel.f2pc_mood", { name: hShort }), createMoodInputWithWarn(pcSide, "mood", ["heroines", hKey, "sides", "pc", "mood"]), getMoodDropTooltip(), false, "mood", "lbl-f2m"],
      [L("rel.dev"), createInput(pcSide, "dev", "number", null, null, false, ["heroines", hKey, "sides", "pc", "dev"]), null, false, "dev"]
    ]);
    if (pcFlagsFold.detailBox) {
      pcFlagsFold.btn.closest('.field')?.insertAdjacentElement('afterend', pcFlagsFold.detailBox);
    }
    rightCol.appendChild(pcRelCard);
  }

  activeManSideKeys.forEach(mKey => {
    rightCol.appendChild(buildHeroManRelCard(hKey, mKey, 'hero'));
  });

  layout.appendChild(leftCol);
  layout.appendChild(rightCol);
  area.appendChild(layout);
}

// ==========================================
// 5. 同居男角個體動態精修
// ==========================================
function renderManEditor(area, manKey) {
  const man = saveData?.men?.[manKey];
  if (!man) return;
  if (man.drunk === undefined) man.drunk = 0;
  if (man.owed === undefined) man.owed = 0;
  if (man.mood === undefined) man.mood = 50;

  const layout = document.createElement('div');
  layout.className = 'split-layout';

  const leftCol = document.createElement('div');
  leftCol.className = 'split-left';

  const manDateCount = Array.isArray(man.date_plans) ? man.date_plans.length : 0;
  const manIntelCount = Array.isArray(man.knowledge) ? man.knowledge.length : 0;

  // 1) 四維數值折疊按鈕
  const stats4Fold = createFoldableSummaryBtn({
    stateKey: `man_${manKey}_stats4`,
    label: L('tab1.man.stats4_btn', {
      c: Number(man.charm) || 0,
      s: Number(man.skill) || 0,
      v: Number(man.vitality) || 0,
      st: Number(man.stealth) || 0
    })
  });

  // 2) 財務狀況折疊按鈕（合併所持金與借款，有欠款時局部高亮並套用警示外框）
  const curMoney = Number(man.money) || 0;
  const curOwed = Number(man.owed) || 0;
  const hasManDebt = curOwed > 0;
  const manFinParts = [`<span>${L('stat.money')} ${curMoney}</span>`];
  if (curOwed > 0) {
    manFinParts.push(`<span style="color:#f38ba8; font-weight:bold;">${L('ov.status.owed_tag', { val: curOwed })}</span>`);
  }
  const manFinanceFold = createFoldableSummaryBtn({
    stateKey: `man_${manKey}_finance`,
    labelHtml: manFinParts.join(' <span style="color:#585b70;">/</span> '),
    tooltip: L('tab1.man.finance_tip'),
    style: hasManDebt
      ? 'border:1px solid #f38ba8aa; color:#cdd6f4; background:#f38ba818;'
      : 'border:1px solid #45475a; color:#cdd6f4;'
  });

  // 3) 狀態標籤（方案 A 多選摺疊）
  const manFlagsFold = createFoldableFlagPills({
    targetObj: man,
    flagSpecs: MAN_FLAG_SPECS,
    initPath: ["men", manKey],
    stateKey: `man_${manKey}_flags`,
    tooltip: L('tab1.man.flags_tip')
  });

  const manIsV14 = (typeof isManV14 === 'function') ? isManV14(man) : false;

  // v0.14：以「偏好 (好み)」摘要按鈕取代已移除的 favorite，點擊直開特質設計彈窗
  let favOrTasteRow;
  if (manIsV14) {
    const fmtAxis = (grp, val) => {
      if (!val) return L('common.none');
      const k = `const.pill.${grp}.${val}`;
      const t = L(k);
      return (t && t !== k) ? t : val;
    };
    const traitTxt = fmtAxis('m_taste_trait', man.axes?.taste_trait);
    const sceneTxt = fmtAxis('m_taste_scene', man.axes?.taste_scene);
    const tasteBtn = document.createElement('button');
    tasteBtn.type = 'button';
    tasteBtn.className = 'small-btn secondary';
    tasteBtn.style.cssText = 'border:1px solid #45475a; color:#f9e2af; font-weight:normal; white-space:normal; text-align:right; line-height:1.35;';
    tasteBtn.textContent = `${traitTxt} · ${sceneTxt} ↗`;
    tasteBtn.title = L('tab1.man.taste_tip');
    tasteBtn.onclick = () => openModal(L('tab1.man.design_modal_title', { name: man.name || manKey }), (b) => renderSingleManDesignModal(b, manKey));
    favOrTasteRow = [L('tab1.man.lbl_taste'), tasteBtn, L('tab1.man.taste_tip'), false, "axes.taste_trait / axes.taste_scene"];
  } else {
    favOrTasteRow = [L('tab1.man.lbl_fav'), createInput(man, "favorite", "text", "favorite", null, false, ["men", manKey, "favorite"]), null, false, "favorite"];
  }

  const statusCard = buildCard(L('tab1.man.card_title', { name: man.name || manKey }), [
    [L("stat.name"), createInput(man, "name", "text", null, (v) => { man.short = v; renderSubNav(); }, false, ["men", manKey, "name"]), null, false, "name & short"],
    favOrTasteRow,
    [L('tab1.man.lbl_target'), createInput(man, "target", "text", "target_heroine", null, false, ["men", manKey, "target"]), null, false, "target"],
    [L('tab1.man.stats4_lbl'), stats4Fold.btn, null, false, "charm / skill / vitality / stealth"],
    [L("stat.self_trust"), man.reputation ? createInput(man.reputation, "trust", "number", null, null, false, ["men", manKey, "reputation", "trust"]) : document.createTextNode("-"), null, false, "reputation.trust"],
    [L("tab1.samesex.th_mood"), createMoodInputWithWarn(man, "mood", ["men", manKey, "mood"]), getMoodDropTooltip(), false, "mood"],
    [L("stat.lust"), createInput(man, "lust", "number", null, null, false, ["men", manKey, "lust"]), null, false, "lust"],
    [L("stat.drunk"), createDrunkSelect(man, "drunk", ["men", manKey, "drunk"]), L('tab1.man.tip_drunk'), false, "drunk"],
    [L('tab1.hero.lbl_finance'), manFinanceFold.btn, L('tab1.man.finance_tip')],
    [L('tab1.man.lbl_flags'), manFlagsFold.btn, L('tab1.man.flags_tip'), false]
  ]);

  const mActionBar = buildActionBar([
    { label: L("btn.map"), className: 'small-btn green-btn', onClick: () => openCharacterMapModal(man.room) },
    { label: L("btn.man_design"), className: 'small-btn secondary', onClick: () => openModal(L('tab1.man.design_modal_title', { name: man.name || manKey }), (b) => renderSingleManDesignModal(b, manKey)) },
    { label: L("btn.dates", { n: manDateCount }), className: manDateCount > 0 ? 'small-btn info-btn' : 'small-btn secondary', onClick: () => openDatePlansModal('man', manKey) },
    { label: L("btn.intel", { n: manIntelCount }), className: manIntelCount > 0 ? 'small-btn info-btn' : 'small-btn secondary', onClick: () => openKnowledgeModal('man', manKey) },
    { label: L("btn.advanced"), className: 'small-btn secondary', onClick: () => openManAdvancedModal(manKey) }
  ]);
  statusCard.querySelector('h3').insertAdjacentElement('afterend', mActionBar);

  const appendMiniRow = (box, lTxt, ctrlEl, pKey, tip = null) => {
    const r = document.createElement('div');
    r.className = 'field';
    const l = document.createElement('label');
    l.textContent = lTxt;
    const tips = [tip, pKey ? L("common.param_prefix", { param: pKey }) : null].filter(Boolean);
    if (tips.length > 0) l.title = tips.join("｜");
    r.appendChild(l);
    r.appendChild(ctrlEl);
    box.appendChild(r);
  };

  if (stats4Fold.isOpen) {
    const stats4Box = document.createElement('div');
    stats4Box.className = 'inline-collapse-body';
    appendMiniRow(stats4Box, L("stat.charm"), createInput(man, "charm", "number", null, null, false, ["men", manKey, "charm"]), "charm");
    appendMiniRow(stats4Box, L("stat.skill"), createInput(man, "skill", "number", null, null, false, ["men", manKey, "skill"]), "skill");
    appendMiniRow(stats4Box, L("stat.vitality"), createInput(man, "vitality", "number", null, null, false, ["men", manKey, "vitality"]), "vitality");
    appendMiniRow(stats4Box, L("stat.stealth"), createInput(man, "stealth", "number", null, null, false, ["men", manKey, "stealth"]), "stealth");
    stats4Fold.btn.closest('.field')?.insertAdjacentElement('afterend', stats4Box);
  }

  if (manFinanceFold.isOpen) {
    const finBox = document.createElement('div');
    finBox.className = 'inline-collapse-body';
    appendMiniRow(finBox, L("stat.money"), createInput(man, "money", "number", null, null, false, ["men", manKey, "money"]), "money");
    appendMiniRow(finBox, L("stat.owed"), createInput(man, "owed", "number", null, null, false, ["men", manKey, "owed"]), "owed", L('tab1.man.tip_owed'));
    manFinanceFold.btn.closest('.field')?.insertAdjacentElement('afterend', finBox);
  }

  if (manFlagsFold.detailBox) {
    manFlagsFold.btn.closest('.field')?.insertAdjacentElement('afterend', manFlagsFold.detailBox);
  }
  leftCol.appendChild(statusCard);

  const rightCol = document.createElement('div');
  rightCol.className = 'split-right';

  getAllHeroineKeys().forEach(hKey => {
    if (!saveData.heroines?.[hKey]) return;
    rightCol.appendChild(buildHeroManRelCard(hKey, manKey, 'man'));
  });

  layout.appendChild(leftCol);
  layout.appendChild(rightCol);
  area.appendChild(layout);
}

let selectedGoneManKey = null;

function openGoneMenModal() {
  const goneKeys = getGoneManKeys();
  if (goneKeys.length === 0) return;
  if (!selectedGoneManKey || !goneKeys.includes(selectedGoneManKey)) {
    selectedGoneManKey = goneKeys[0];
  }

  openModal(L('tab1.gone_modal.title', { n: goneKeys.length }), (body) => {
    const hint = document.createElement('div');
    hint.className = 'hint';
    hint.textContent = L('tab1.gone_modal.hint');
    body.appendChild(hint);

    const nav = document.createElement('div');
    nav.className = 'sub-nav';
    goneKeys.forEach(mKey => {
      const btn = document.createElement('button');
      btn.className = `sub-btn man-sub ${selectedGoneManKey === mKey ? 'active' : ''}`;
      btn.textContent = `🧑 ${saveData.men[mKey]?.name || mKey} (${mKey})`;
      btn.onclick = () => {
        selectedGoneManKey = mKey;
        if (activeModalRenderer) activeModalRenderer();
      };
      nav.appendChild(btn);
    });
    body.appendChild(nav);

    const content = document.createElement('div');
    renderManEditor(content, selectedGoneManKey);
    body.appendChild(content);
  });
}