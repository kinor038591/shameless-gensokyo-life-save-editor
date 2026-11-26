// === 第一主分頁：關係與動態狀態（v4 模組化＋多語抽離版） ===

let expandedIntelBadgeKey = null;
const heroineCollapseState = {};
const manCollapseState = {};

function getHeroineCollapseMap(hKey) {
  if (!heroineCollapseState[hKey]) {
    heroineCollapseState[hKey] = { preg: false, finance: false, parts: false, selfFlags: false };
  }
  return heroineCollapseState[hKey];
}

function getManCollapseMap(manKey) {
  if (!manCollapseState[manKey]) {
    manCollapseState[manKey] = { stats4: false };
  }
  return manCollapseState[manKey];
}

// ==========================================
// 1. 男女關係總覽矩陣
// ==========================================
function renderRelMatrixEditor(area) {
  if (!saveData?.heroines) return;
  const manKeys = Object.keys(saveData.men || {});
  const hKeys = Object.keys(HEROINE_NAMES).filter(k => saveData.heroines[k]);

  const card1 = document.createElement('div');
  card1.className = 'card compare-wrap';

  const anchor = getSavedCycleAnchor();
  const h3 = document.createElement('h3');
  h3.innerHTML = `<span>${L('tab1.rel_matrix.title')}</span>`;

  const cycleBtn = document.createElement('button');
  cycleBtn.className = anchor ? 'small-btn secondary' : 'small-btn info-btn';
  cycleBtn.textContent = anchor ? L('tab1.rel_matrix.btn_anchor', { day: anchor.baseDay }) : L('tab1.rel_matrix.btn_cal');
  cycleBtn.onclick = () => openCycleAnchorModal();
  h3.appendChild(cycleBtn);
  card1.appendChild(h3);

  if (!anchor) {
    const uncalBanner = document.createElement('div');
    uncalBanner.className = 'hint';
    uncalBanner.style.cssText = 'border-left:3px solid #f9e2af; color:#f9e2af;';
    uncalBanner.innerHTML = L('tab1.rel_matrix.uncal_banner');
    card1.appendChild(uncalBanner);
  }

  const tbl1 = document.createElement('table');
  tbl1.className = 'rel-table';
  let thead = `<thead><tr><th>${L('tab1.rel_matrix.th_hero')}</th><th><span class="char-link" onclick="switchSection('dynamic', 'pc')">👤 ${saveData.pc?.name || L('common.pc_default')}</span></th>`;
  manKeys.forEach(mKey => {
    thead += `<th><span class="char-link" onclick="switchSection('dynamic', 'man:${mKey}')">🧑 ${saveData.men[mKey].name || mKey}</span></th>`;
  });
  thead += `</tr></thead><tbody>`;

  hKeys.forEach(hKey => {
    const hObj = saveData.heroines[hKey];
    const hShort = getHeroineName(hKey, true);
    const statusTag = getHeroineStatusBadgeHtml(hObj);
    const owedVal = Number(hObj.owed) || 0;
    const owedHtml = owedVal > 0 ? ` <span class="mini-tag warn">${L('tab1.rel_matrix.owed_tag', { val: owedVal })}</span>` : "";
    let row = `<tr><td><span class="char-link" onclick="switchSection('dynamic', 'hero:${hKey}')">🎀 ${hShort}</span><div style="margin-top:4px;">${statusTag}${owedHtml}</div></td>`;
    row += `<td>${formatRelCell(hObj.sides?.pc)}</td>`;
    manKeys.forEach(mKey => {
      row += `<td>${formatRelCell(hObj.sides?.[mKey], saveData.men[mKey]?.affection?.[hKey])}</td>`;
    });
    row += `</tr>`;
    thead += row;
  });
  thead += `</tbody>`;
  tbl1.innerHTML = thead;
  card1.appendChild(tbl1);
  area.appendChild(card1);
}

function formatRelCell(sideObj, reverseAff = undefined) {
  if (!sideObj) return `<span class="rel-stranger">—</span>`;
  const rel = sideObj.relation || "stranger";
  const aff = Number(sideObj.affection ?? 0);
  let label = REL_LABELS[rel] || rel;
  if (rel === "lover" || rel === "wavering") {
    label += sideObj.is_public ? L('tab1.rel.public_suffix') : L('tab1.rel.secret_suffix');
  } else if (rel === "hate") {
    label = aff <= -40 ? L('tab1.rel.hate_deep') : L('tab1.rel.hate_mild');
  }
  const revText = reverseAff !== undefined ? `<div class="dir-m2f">${L('tab1.rel.dir_m2f')} <strong>${reverseAff}</strong></div>` : "";

  const activeTags = [];
  const curDay = Number(saveData.day) || 1;
  if ((Number(sideObj.avoid_until) || 0) >= curDay) {
    const rem = Number(sideObj.avoid_until) - curDay + 1;
    activeTags.push(`<span class="mini-tag warn">${L('tab1.rel.tag_avoid', { days: rem })}</span>`);
  }
  if (sideObj.is_public && rel !== "lover" && rel !== "wavering") activeTags.push(`<span class="mini-tag info">${L('tab1.rel.tag_public')}</span>`);
  if (sideObj.was_lover) activeTags.push(`<span class="mini-tag">${L('tab1.rel.tag_was_lover')}</span>`);
  if (sideObj.disdain) activeTags.push(`<span class="mini-tag warn">${L('tab1.rel.tag_disdain')}</span>`);
  if (sideObj.foul) activeTags.push(`<span class="mini-tag warn">${L('tab1.rel.tag_foul')}</span>`);
  if (sideObj.cheat_open) activeTags.push(`<span class="mini-tag warn">${L('tab1.rel.tag_cheat_open')}</span>`);
  if (sideObj.self_confessed) activeTags.push(`<span class="mini-tag info">${L('tab1.rel.tag_confessed')}</span>`);
  if (sideObj.last_dumped) activeTags.push(`<span class="mini-tag">${L('tab1.rel.tag_dumped')}</span>`);

  const tagsHtml = activeTags.length > 0 ? `<div class="mini-tag-list">${activeTags.join("")}</div>` : "";
  return `<div class="rel-badge rel-${rel}">${label}</div><div class="dir-f2m">${L('tab1.rel.dir_f2m')} <strong>${aff}</strong></div>${revText}${tagsHtml}`;
}

// ==========================================
// 2. 同性/敵對矩陣
// ==========================================
function renderSameSexMatrixEditor(area) {
  const hKeys = Object.keys(HEROINE_NAMES).filter(k => saveData.heroines?.[k]);
  const manKeys = Object.keys(saveData.men || {});

  if (saveData.intimacy) {
    const card2 = document.createElement('div');
    card2.className = 'card compare-wrap';
    card2.style.marginBottom = '16px';
    card2.innerHTML = `<h3>${L('tab1.samesex.hero_title')}</h3>`;

    const tbl2 = document.createElement('table');
    tbl2.className = 'rel-table';
    let h2 = `<thead><tr><th>${L('tab1.rel_matrix.th_hero')}</th>`;
    hKeys.forEach(k => h2 += `<th>🎀 ${getHeroineName(k, true)}</th>`);
    h2 += `</tr></thead>`;
    tbl2.innerHTML = h2;

    const tbody2 = document.createElement('tbody');
    hKeys.forEach(rKey => {
      const tr = document.createElement('tr');
      const tdName = document.createElement('td');
      tdName.innerHTML = `<strong>🎀 ${getHeroineName(rKey, true)}</strong>`;
      tr.appendChild(tdName);

      hKeys.forEach(cKey => {
        const td = document.createElement('td');
        if (rKey === cKey) {
          td.textContent = "—";
          td.style.color = "#585b70";
        } else {
          if (!saveData.intimacy[rKey]) saveData.intimacy[rKey] = {};
          if (saveData.intimacy[rKey][cKey] === undefined) saveData.intimacy[rKey][cKey] = 50;

          const inpCtrl = createInput(saveData.intimacy[rKey], cKey, "number", null, (num) => {
            if (!saveData.intimacy[cKey]) saveData.intimacy[cKey] = {};
            saveData.intimacy[cKey][rKey] = num;
          }, false, ["intimacy", rKey, cKey]);
          inpCtrl.querySelector('input').style.width = '68px';
          td.appendChild(inpCtrl);
        }
        tr.appendChild(td);
      });
      tbody2.appendChild(tr);
    });
    tbl2.appendChild(tbody2);
    card2.appendChild(tbl2);
    area.appendChild(card2);
  }

  if (manKeys.length > 0) {
    const card = document.createElement('div');
    card.className = 'card compare-wrap';
    card.innerHTML = `<h3>${L('tab1.samesex.men_title')}</h3>`;

    const tbl = document.createElement('table');
    tbl.className = 'rel-table';

    const thead = document.createElement('thead');
    const hRow = document.createElement('tr');
    hRow.innerHTML = `<th>${L('tab1.samesex.th_man')}</th>
      <th>${L('tab1.samesex.th_flags')}</th>
      <th title="${L('common.param_prefix', { param: 'mood' })}">${L('tab1.samesex.th_mood')}</th>
      <th title="${L('common.param_prefix', { param: 'affection.pc' })}">${L('tab1.samesex.th_aff_pc', { name: saveData.pc?.name || L('common.pc_default') })}</th>`;
    manKeys.forEach(mKey => {
      hRow.innerHTML += `<th title="${L('common.param_prefix', { param: `hostility.${mKey}` })}">${L('tab1.samesex.th_hos', { name: saveData.men[mKey].name || mKey })}</th>`;
    });
    thead.appendChild(hRow);
    tbl.appendChild(thead);

    const tbody = document.createElement('tbody');
    manKeys.forEach(rKey => {
      const man = saveData.men[rKey];
      if (!man.affection) man.affection = {};
      if (man.affection.pc === undefined) man.affection.pc = 0;
      if (!man.hostility) man.hostility = {};

      const tr = document.createElement('tr');
      const tdName = document.createElement('td');
      tdName.innerHTML = `<span class="char-link" onclick="switchSection('dynamic', 'man:${rKey}')">🧑 ${man.name || rKey}</span>`;
      tr.appendChild(tdName);

      const tdFlags = document.createElement('td');
      tdFlags.appendChild(createMultiTogglePills(man, [
        { prop: "natural_ntr", label: L('tab1.samesex.flag_ntr') },
        { prop: "gave_up", label: L('tab1.samesex.flag_gave_up') },
        { prop: "sedated", label: L('tab1.samesex.flag_sedated') }
      ], ["men", rKey]));
      tr.appendChild(tdFlags);

      const tdMood = document.createElement('td');
      const moodCtrl = createInput(man, "mood", "number", null, null, false, ["men", rKey, "mood"]);
      moodCtrl.querySelector('input').style.width = '64px';
      tdMood.appendChild(moodCtrl);
      tr.appendChild(tdMood);

      const tdPcAff = document.createElement('td');
      const pcCtrl = createInput(man.affection, "pc", "number", null, null, false, ["men", rKey, "affection", "pc"]);
      pcCtrl.querySelector('input').style.width = '64px';
      tdPcAff.appendChild(pcCtrl);
      tr.appendChild(tdPcAff);

      manKeys.forEach(cKey => {
        const tdHos = document.createElement('td');
        if (rKey === cKey) {
          tdHos.textContent = "—";
          tdHos.style.color = "#585b70";
        } else {
          if (man.hostility[cKey] === undefined) man.hostility[cKey] = 0;
          const hosCtrl = createInput(man.hostility, cKey, "number", null, null, false, ["men", rKey, "hostility", cKey]);
          hosCtrl.querySelector('input').style.width = '64px';
          tdHos.appendChild(hosCtrl);
        }
        tr.appendChild(tdHos);
      });

      tbody.appendChild(tr);
    });

    tbl.appendChild(tbody);
    card.appendChild(tbl);
    area.appendChild(card);
  }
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

  const pcCard = buildCard(L('tab1.pc.card_title', { name: pc.name || L('common.pc_default') }), [
    [L("stat.ap"), createInput(saveData, "ap", "number", null, null, false, ["ap"]), L('tab1.pc.ap_tip'), false, "ap"],
    [L("stat.name"), createInput(pc, "name", "text", null, () => renderSubNav(), false, ["pc", "name"]), null, false, "pc.name"],
    [L("stat.money"), createInput(pc, "money", "number", null, null, false, ["pc", "money"]), null, false, "pc.money"],
    [L("stat.condoms"), createInput(pc, "condoms", "number", null, null, false, ["pc", "condoms"]), L('tab1.pc.condoms_tip'), false, "pc.condoms"],
    [L("stat.charm"), createInput(pc, "charm", "number", null, null, false, ["pc", "charm"]), null, false, "pc.charm"],
    [L("stat.skill"), createInput(pc, "skill", "number", null, null, false, ["pc", "skill"]), null, false, "pc.skill"],
    [L("stat.stealth"), createInput(pc, "stealth", "number", null, null, false, ["pc", "stealth"]), null, false, "pc.stealth"],
    [L("stat.stamina"), createInput(pc, "stamina", "number", null, null, false, ["pc", "stamina"]), null, false, "pc.stamina"],
    [L("stat.stamina_max"), createInput(pc, "stamina_max", "number", null, null, false, ["pc", "stamina_max"]), null, false, "pc.stamina_max"],
    [L("stat.trust"), pc.reputation ? createInput(pc.reputation, "trust", "number", null, null, false, ["pc", "reputation", "trust"]) : document.createTextNode("-"), null, false, "pc.reputation.trust"],
    [L("stat.size"), createInput(pc, "size", "text", "size", null, false, ["pc", "size"]), null, false, "pc.size"],
    [L("stat.cum_speed"), createInput(pc, "cum_speed", "text", "cum_speed", null, false, ["pc", "cum_speed"]), null, false, "pc.cum_speed"]
  ]);

  const actionBar = buildActionBar([
    { label: L("btn.assets"), className: 'small-btn purple-btn', onClick: () => openPcAssetsModal() },
    { label: L("btn.map"), className: 'small-btn green-btn', onClick: () => openCharacterMapModal(pc.room) },
    { label: L("btn.dates", { n: pcDateCount }), className: pcDateCount > 0 ? 'small-btn info-btn' : 'small-btn secondary', onClick: () => openDatePlansModal('pc') },
    { label: L("btn.advanced"), className: 'small-btn secondary', onClick: () => openPcAdvancedModal() }
  ]);
  pcCard.querySelector('h3').insertAdjacentElement('afterend', actionBar);
  leftCol.appendChild(pcCard);

  const rightCol = document.createElement('div');
  rightCol.className = 'split-right';

  Object.keys(HEROINE_NAMES).forEach(hKey => {
    const hObj = saveData.heroines?.[hKey];
    const side = hObj?.sides?.pc;
    if (!side) return;
    if (!hObj.self) hObj.self = {};
    if (hObj.self.loneliness === undefined) hObj.self.loneliness = 0;

    const hShort = getHeroineName(hKey, true);
    rightCol.appendChild(buildCard(L('tab1.pc.rel_card_title', { name: hShort }), [
      [L("rel.relation"), createInput(side, "relation", "text", "relation", null, false, ["heroines", hKey, "sides", "pc", "relation"]), null, false, "relation"],
      [L("rel.flags"), createMultiTogglePills(side, SIDE_FLAG_SPECS, ["heroines", hKey, "sides", "pc"], (prop, val) => {
        if (prop === "is_public") syncPublicLoverKnowledge(hKey, "pc", val);
      }), null, true],
      [L("rel.her_aff_to_pc"), createInput(side, "affection", "number", null, null, false, ["heroines", hKey, "sides", "pc", "affection"]), null, false, "affection"],
      [L("rel.her_mood_to_pc"), createInput(side, "mood", "number", null, null, false, ["heroines", hKey, "sides", "pc", "mood"]), null, false, "mood"],
      [L("rel.loneliness"), createInput(hObj.self, "loneliness", "number", null, null, false, ["heroines", hKey, "self", "loneliness"]), L('tab1.pc.loneliness_tip'), false, "self.loneliness"],
      [L("rel.dev"), createInput(side, "dev", "number", null, null, false, ["heroines", hKey, "sides", "pc", "dev"]), null, false, "dev"]
    ]));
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
  if (h.self.heartbroken_days === undefined) h.self.heartbroken_days = 0;
  if (h.self.loneliness === undefined) h.self.loneliness = 0;
  if (!saveData.flags) saveData.flags = {};
  if (!saveData.flags.unpaid_today) saveData.flags.unpaid_today = {};
  if (saveData.flags.unpaid_today[hKey] === undefined) saveData.flags.unpaid_today[hKey] = 0;

  const colMap = getHeroineCollapseMap(hKey);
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

  if (!Array.isArray(h.talents)) h.talents = [];
  const innateIds = new Set(INNATE_HEROINE_TALENTS.map(t => t.id));
  const acqSpecs = [...ACQUIRED_HEROINE_TALENTS];
  h.talents.forEach(t => {
    if (!innateIds.has(t.id) && !acqSpecs.some(x => x.id === t.id)) {
      acqSpecs.push({ id: t.id, label: L('tab1.hero.detected_talent', { id: t.id }) });
    }
  });

  const dailyInc = HEROINE_DAILY_INCOME[hKey];
  const moneyLabel = dailyInc ? L('tab1.hero.money_daily', { inc: dailyInc }) : L("stat.money");

  // 1) 財務狀況折疊按鈕
  const curMoney = Number(h.money) || 0;
  const curOwed = Number(h.owed) || 0;
  const financeBtn = document.createElement('button');
  financeBtn.className = 'small-btn secondary';
  financeBtn.style.cssText = 'border:1px solid #45475a; color:#cdd6f4;';
  financeBtn.textContent = curOwed > 0
    ? L('tab1.hero.finance_btn_owed', { money: curMoney, owed: curOwed })
    : L('tab1.hero.finance_btn', { money: curMoney });
  financeBtn.title = L('tab1.hero.finance_tip');
  financeBtn.onclick = () => { colMap.finance = !colMap.finance; renderEditor(); };

  let financeDetailBox = null;
  if (colMap.finance) {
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
  const pregSummaryBtn = document.createElement('button');
  pregSummaryBtn.className = 'small-btn secondary';
  if (isPregnant) {
    pregSummaryBtn.style.cssText = 'border:1px solid #cba6f788; color:#f5c2e7; background:#cba6f718; font-weight:bold;';
    pregSummaryBtn.textContent = L('tab1.hero.preg_btn_on', { days: h.self.pregnancy.days || 0, father: fatherShort });
  } else {
    pregSummaryBtn.style.cssText = 'border:1px solid #45475a; color:#a6adc8; font-weight:normal;';
    pregSummaryBtn.textContent = L('tab1.hero.btn_none_fold');
  }
  pregSummaryBtn.onclick = () => { colMap.preg = !colMap.preg; renderEditor(); };

  let pregDetailBox = null;
  if (colMap.preg) {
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

    const openEvBtn = document.createElement('button');
    openEvBtn.className = 'small-btn green-btn';
    openEvBtn.style.cssText = 'width:100%; margin-top:4px;';
    openEvBtn.textContent = L('tab1.hero.btn_open_ev', { name: hShort });
    openEvBtn.onclick = () => openEvidenceCalibratorModal(hKey);
    pregDetailBox.appendChild(openEvBtn);
  }

  // 4) 即時狀態標籤折疊按鈕
  const activeSelfFlag = HEROINE_SELF_FLAG_SPECS.find(f => Boolean(h.self[f.prop]));
  const selfFlagsBtn = document.createElement('button');
  selfFlagsBtn.className = 'small-btn secondary';
  if (activeSelfFlag) {
    selfFlagsBtn.style.cssText = 'border:1px solid #f9e2af; color:#f9e2af; background:#f9e2af22; font-weight:bold;';
    selfFlagsBtn.textContent = `${activeSelfFlag.label} ▸`;
  } else {
    selfFlagsBtn.style.cssText = 'border:1px solid #45475a; color:#a6adc8; font-weight:normal;';
    selfFlagsBtn.textContent = L('tab1.hero.btn_none_fold');
  }
  selfFlagsBtn.onclick = () => { colMap.selfFlags = !colMap.selfFlags; renderEditor(); };

  let selfFlagsDetailBox = null;
  if (colMap.selfFlags) {
    selfFlagsDetailBox = document.createElement('div');
    selfFlagsDetailBox.className = 'inline-collapse-body';
    appendSubRowToBox(selfFlagsDetailBox, L('tab1.hero.self_flags_toggle'), createMultiTogglePills(h.self, HEROINE_SELF_FLAG_SPECS, ["heroines", hKey, "self"]), null, true);
  }

  // 5) 部位開發程度折疊按鈕
  let partsRow = null;
  let partsDetailBox = null;
  if (h.self.parts) {
    const mLv = Number(h.self.parts.mouth) || 0;
    const bLv = Number(h.self.parts.breast) || 0;
    const pLv = Number(h.self.parts.pussy) || 0;

    const partsBtn = document.createElement('button');
    partsBtn.className = 'small-btn secondary';
    partsBtn.style.cssText = 'border:1px solid #45475a; color:#cdd6f4;';
    partsBtn.textContent = L('tab1.hero.parts_btn', { m: mLv, b: bLv, p: pLv });
    partsBtn.onclick = () => { colMap.parts = !colMap.parts; renderEditor(); };

    partsRow = document.createElement('div');
    partsRow.className = 'field';
    const partsLbl = document.createElement('label');
    partsLbl.textContent = L('tab1.hero.parts_lbl');
    partsLbl.title = L('common.param_prefix', { param: 'self.parts' });
    partsRow.appendChild(partsLbl);
    partsRow.appendChild(partsBtn);

    if (colMap.parts) {
      partsDetailBox = document.createElement('div');
      partsDetailBox.className = 'inline-collapse-body';
      appendSubRowToBox(partsDetailBox, L('tab1.hero.parts_mouth'), createInput(h.self.parts, "mouth", "number", null, null, false, ["heroines", hKey, "self", "parts", "mouth"]), null, false, "parts.mouth");
      appendSubRowToBox(partsDetailBox, L('tab1.hero.parts_breast'), createInput(h.self.parts, "breast", "number", null, null, false, ["heroines", hKey, "self", "parts", "breast"]), null, false, "parts.breast");
      appendSubRowToBox(partsDetailBox, L('tab1.hero.parts_pussy'), createInput(h.self.parts, "pussy", "number", null, null, false, ["heroines", hKey, "self", "parts", "pussy"]), null, false, "parts.pussy");
    }
  }

  const pregLabelText = L('tab1.hero.lbl_preg');
  const selfFlagsLabelText = L('tab1.hero.lbl_self_flags');

  const statusCard = buildCard(L('tab1.hero.card_title', { name: hShort }), [
    [L('tab1.hero.lbl_finance'), financeBtn, L('tab1.hero.finance_tip')],
    [L('tab1.hero.lbl_fertility'), createInput(h.self, "fertility", "text", "fertility", null, false, ["heroines", hKey, "self", "fertility"]), null, false, "self.fertility"],
    [remDays !== null ? L('tab1.hero.lbl_danger_cal') : L('tab1.hero.lbl_cycle_phase'), dangerCtrlEl, null, false, "self.cycle_phase"],
    [pregLabelText, pregSummaryBtn, L('tab1.hero.tip_preg')],
    [L("stat.lust"), createInput(h.self, "lust", "number", null, null, false, ["heroines", hKey, "self", "lust"]), null, false, "self.lust"],
    [L("rel.loneliness"), createInput(h.self, "loneliness", "number", null, null, false, ["heroines", hKey, "self", "loneliness"]), L('tab1.hero.tip_loneliness'), false, "self.loneliness"],
    [L("stat.drunk"), createDrunkSelect(h.self, "drunk", ["heroines", hKey, "self", "drunk"]), null, false, "self.drunk"],
    [L('tab1.hero.lbl_spite'), createInput(h.self, "spite_days", "number", null, null, false, ["heroines", hKey, "self", "spite_days"]), null, false, "self.spite_days"],
    [L('tab1.hero.lbl_heartbroken'), createInput(h.self, "heartbroken_days", "number", null, null, false, ["heroines", hKey, "self", "heartbroken_days"]), L('tab1.hero.tip_heartbroken'), false, "self.heartbroken_days"],
    [selfFlagsLabelText, selfFlagsBtn, L('tab1.hero.tip_self_flags')],
    [L('tab1.hero.lbl_acq_talents'), createArrayTogglePills(h, "talents", acqSpecs, ["heroines", hKey, "talents"], true), null, true, "talents"]
  ]);

  const hActionBar = buildActionBar([
    { label: L("btn.map"), className: 'small-btn green-btn', onClick: () => openCharacterMapModal(h.room) },
    { label: L("btn.hero_design"), className: 'small-btn secondary', onClick: () => openModal(L('tab1.hero.design_modal_title', { name: getHeroineName(hKey) }), (b) => renderSingleHeroineDesignModal(b, hKey)) },
    { label: L("btn.advanced"), className: 'small-btn secondary', onClick: () => openHeroineAdvancedModal(hKey) }
  ]);
  statusCard.querySelector('h3').insertAdjacentElement('afterend', hActionBar);

  if (partsRow) {
    statusCard.appendChild(partsRow);
    if (partsDetailBox) partsRow.insertAdjacentElement('afterend', partsDetailBox);
  }
  const allFieldEls = statusCard.querySelectorAll('.field');
  if (financeDetailBox && allFieldEls[0]) allFieldEls[0].insertAdjacentElement('afterend', financeDetailBox);
  if (pregDetailBox) {
    const curFields = statusCard.querySelectorAll('.field');
    const idx = [...curFields].findIndex(f => f.querySelector('label')?.textContent === pregLabelText);
    if (idx !== -1) curFields[idx].insertAdjacentElement('afterend', pregDetailBox);
  }
  if (selfFlagsDetailBox) {
    const curFields = statusCard.querySelectorAll('.field');
    const idx = [...curFields].findIndex(f => f.querySelector('label')?.textContent === selfFlagsLabelText);
    if (idx !== -1) curFields[idx].insertAdjacentElement('afterend', selfFlagsDetailBox);
  }

  leftCol.appendChild(statusCard);

  const rightCol = document.createElement('div');
  rightCol.className = 'split-right';

  if (h.sides) {
    const otherKeys = Object.keys(h.sides).filter(k => k !== 'pc').sort((a, b) => (parseInt(a.replace('man', '')) || 999) - (parseInt(b.replace('man', '')) || 999));
    const orderedKeys = h.sides.pc ? ['pc', ...otherKeys] : otherKeys;

    orderedKeys.forEach(actorKey => {
      const side = h.sides[actorKey];
      const actorName = actorKey === 'pc' ? `👤 ${saveData.pc?.name || L('common.pc_default')}` : `🧑 ${saveData.men?.[actorKey]?.name || actorKey}`;
      if (side.avoid_until === undefined) side.avoid_until = 0;

      const rows = [
        [L("rel.relation"), createInput(side, "relation", "text", "relation", null, false, ["heroines", hKey, "sides", actorKey, "relation"]), L('tab1.hero.tip_hate'), false, "relation"],
        [L("rel.flags"), createMultiTogglePills(side, SIDE_FLAG_SPECS, ["heroines", hKey, "sides", actorKey], (prop, val) => {
          if (prop === "is_public") syncPublicLoverKnowledge(hKey, actorKey, val);
        }), null, true],
        [L("rel.her_aff_to_him"), createInput(side, "affection", "number", null, null, false, ["heroines", hKey, "sides", actorKey, "affection"]), null, false, "affection"],
        [L("rel.her_mood_to_him"), createInput(side, "mood", "number", null, null, false, ["heroines", hKey, "sides", actorKey, "mood"]), null, false, "mood"],
        [L("rel.dev"), createInput(side, "dev", "number", null, null, false, ["heroines", hKey, "sides", actorKey, "dev"]), null, false, "dev"],
        [L("rel.avoid_until"), createInput(side, "avoid_until", "number", null, null, false, ["heroines", hKey, "sides", actorKey, "avoid_until"]), L('tab1.hero.tip_avoid'), false, "avoid_until"]
      ];
      if (actorKey !== 'pc' && saveData.men?.[actorKey]) {
        if (!saveData.men[actorKey].affection) saveData.men[actorKey].affection = {};
        if (saveData.men[actorKey].affection[hKey] === undefined) saveData.men[actorKey].affection[hKey] = 0;
        rows.push([L("rel.him_aff_to_her"), createInput(saveData.men[actorKey].affection, hKey, "number", null, null, false, ["men", actorKey, "affection", hKey]), null, false, `men.${actorKey}.affection.${hKey}`]);
      }

      const relCard = buildCard(L('tab1.hero.rel_card_title', { actor: actorName }), rows);

      const relatedIntel = (h.knowledge || []).map((item, idx) => ({ item, idx }))
        .filter(({ item }) => item.actor === actorKey || item.about === actorKey);

      if (relatedIntel.length > 0) {
        const badgeKey = `${hKey}_${actorKey}`;
        const intelBtn = document.createElement('button');
        intelBtn.className = 'small-btn';
        intelBtn.style.cssText = 'background:#f9e2af22; color:#f9e2af; border:1px solid #f9e2af; font-size:0.75em;';
        intelBtn.textContent = L('tab1.hero.btn_intel', { n: relatedIntel.length });
        intelBtn.onclick = () => {
          expandedIntelBadgeKey = (expandedIntelBadgeKey === badgeKey) ? null : badgeKey;
          renderEditor();
        };
        relCard.querySelector('h3').appendChild(intelBtn);

        if (expandedIntelBadgeKey === badgeKey) {
          const intelBox = document.createElement('div');
          intelBox.style.cssText = 'background:#11111b; border:1px solid #f9e2af66; border-radius:6px; padding:8px; margin-top:8px; font-size:0.78em; display:flex; flex-direction:column; gap:5px;';
          relatedIntel.forEach(({ item, idx }) => {
            const r = document.createElement('div');
            r.style.cssText = 'display:flex; justify-content:space-between; align-items:center; gap:6px;';
            const rawKind = SPECIAL_EVENT_LABELS[item.kind] || item.kind || L('tab1.hero.intel_unknown');
            const cleanKind = rawKind.replace(/\s*\([^)]*\)$/, '');
            const rawSrc = SOURCE_LABELS[item.source] || item.source || L('common.unknown');

            const txtSpan = document.createElement('span');
            txtSpan.title = L('tab1.hero.intel_tip', { src: rawSrc, actor: item.actor, about: item.about, kind: item.kind });
            txtSpan.style.cursor = 'help';
            txtSpan.innerHTML = `Day ${item.day}：<strong>${getShortActorLabel(item.actor)}</strong> → <strong>${getShortActorLabel(item.about)}</strong> <code>[${cleanKind}]</code>`;

            const delB = document.createElement('button');
            delB.className = 'danger-btn'; delB.textContent = L('tab1.hero.btn_del_intel');
            delB.onclick = () => { h.knowledge.splice(idx, 1); notifyDataChanged(); };

            r.appendChild(txtSpan);
            r.appendChild(delB);
            intelBox.appendChild(r);
          });
          relCard.appendChild(intelBox);
        }
      }

      rightCol.appendChild(relCard);
    });
  }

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
  if (!man.pack) man.pack = {};
  if (!man.pack.noncon) man.pack.noncon = { held: {}, held_steer: "", held_hands_off: "" };
  const noncon = man.pack.noncon;
  if (man.drunk === undefined) man.drunk = 0;
  if (man.owed === undefined) man.owed = 0;

  const layout = document.createElement('div');
  layout.className = 'split-layout';

  const leftCol = document.createElement('div');
  leftCol.className = 'split-left';

  const manDateCount = Array.isArray(man.date_plans) ? man.date_plans.length : 0;

  const statusCard = buildCard(L('tab1.man.card_title', { name: man.name || manKey }), [
    [L("stat.name"), createInput(man, "name", "text", null, (v) => { man.short = v; renderSubNav(); }, false, ["men", manKey, "name"]), null, false, "name & short"],
    [L('tab1.man.lbl_fav'), createInput(man, "favorite", "text", "favorite", null, false, ["men", manKey, "favorite"]), null, false, "favorite"],
    [L('tab1.man.lbl_target'), createInput(man, "target", "text", "target_heroine", null, false, ["men", manKey, "target"]), null, false, "target"],
    [L("stat.money"), createInput(man, "money", "number", null, null, false, ["men", manKey, "money"]), null, false, "money"],
    [L("stat.owed"), createInput(man, "owed", "number", null, null, false, ["men", manKey, "owed"]), L('tab1.man.tip_owed'), false, "owed"],
    [L("stat.lust"), createInput(man, "lust", "number", null, null, false, ["men", manKey, "lust"]), null, false, "lust"],
    [L("stat.drunk"), createDrunkSelect(man, "drunk", ["men", manKey, "drunk"]), L('tab1.man.tip_drunk'), false, "drunk"],
    [L("stat.self_trust"), man.reputation ? createInput(man.reputation, "trust", "number", null, null, false, ["men", manKey, "reputation", "trust"]) : document.createTextNode("-"), null, false, "reputation.trust"],
    [L('tab1.man.lbl_flags'), createMultiTogglePills(man, MAN_FLAG_SPECS, ["men", manKey]), null, true]
  ]);

  const mActionBar = buildActionBar([
    { label: L("btn.map"), className: 'small-btn green-btn', onClick: () => openCharacterMapModal(man.room) },
    { label: L("btn.man_design"), className: 'small-btn secondary', onClick: () => openModal(L('tab1.man.design_modal_title', { name: man.name || manKey }), (b) => renderSingleManDesignModal(b, manKey)) },
    { label: L("btn.dates", { n: manDateCount }), className: manDateCount > 0 ? 'small-btn info-btn' : 'small-btn secondary', onClick: () => openDatePlansModal('man', manKey) },
    { label: L("btn.advanced"), className: 'small-btn secondary', onClick: () => openManAdvancedModal(manKey) }
  ]);
  statusCard.querySelector('h3').insertAdjacentElement('afterend', mActionBar);

  // 四維數值折疊列
  const manColMap = getManCollapseMap(manKey);
  const stats4Btn = document.createElement('button');
  stats4Btn.className = 'small-btn secondary';
  stats4Btn.style.cssText = 'border:1px solid #45475a; color:#cdd6f4;';
  stats4Btn.textContent = L('tab1.man.stats4_btn', {
    c: Number(man.charm) || 0,
    s: Number(man.skill) || 0,
    v: Number(man.vitality) || 0,
    st: Number(man.stealth) || 0
  });
  stats4Btn.onclick = () => { manColMap.stats4 = !manColMap.stats4; renderEditor(); };

  const stats4Row = document.createElement('div');
  stats4Row.className = 'field';
  const stats4Lbl = document.createElement('label');
  stats4Lbl.textContent = L('tab1.man.stats4_lbl');
  stats4Lbl.title = L('common.param_prefix', { param: 'charm / skill / vitality / stealth' });
  stats4Row.appendChild(stats4Lbl);
  stats4Row.appendChild(stats4Btn);

  const manFields = statusCard.querySelectorAll('.field');
  if (manFields[2]) manFields[2].insertAdjacentElement('afterend', stats4Row);
  else statusCard.appendChild(stats4Row);

  if (manColMap.stats4) {
    const stats4Box = document.createElement('div');
    stats4Box.className = 'inline-collapse-body';
    [
      [L("stat.charm"), createInput(man, "charm", "number", null, null, false, ["men", manKey, "charm"]), "charm"],
      [L("stat.skill"), createInput(man, "skill", "number", null, null, false, ["men", manKey, "skill"]), "skill"],
      [L("stat.vitality"), createInput(man, "vitality", "number", null, null, false, ["men", manKey, "vitality"]), "vitality"],
      [L("stat.stealth"), createInput(man, "stealth", "number", null, null, false, ["men", manKey, "stealth"]), "stealth"]
    ].forEach(([lTxt, ctrlEl, pKey]) => {
      const r = document.createElement('div');
      r.className = 'field';
      const l = document.createElement('label');
      l.textContent = lTxt;
      l.title = L("common.param_prefix", { param: pKey });
      r.appendChild(l);
      r.appendChild(ctrlEl);
      stats4Box.appendChild(r);
    });
    stats4Row.insertAdjacentElement('afterend', stats4Box);
  }
  leftCol.appendChild(statusCard);

  // 威脅與強迫指令卡
  const isHeld = Boolean(noncon.held && Object.keys(noncon.held).length > 0 && noncon.held.kind);
  const heldStatusEl = document.createElement('div');
  heldStatusEl.style.cssText = 'display:flex; align-items:center; gap:8px;';
  if (isHeld) {
    const aboutText = getHeroineName(noncon.held.about, true) || noncon.held.about || L('tab1.man.held_default');
    heldStatusEl.innerHTML = `<span class="mini-tag warn">${L('tab1.man.held_on', { about: aboutText })}</span>`;
    const relBtn = document.createElement('button');
    relBtn.className = 'small-btn secondary';
    relBtn.textContent = L('tab1.man.btn_release');
    relBtn.onclick = () => { noncon.held = {}; noncon.held_steer = ""; noncon.held_hands_off = ""; notifyDataChanged(); };
    heldStatusEl.appendChild(relBtn);
  } else {
    heldStatusEl.innerHTML = `<span class="mini-tag">${L('tab1.man.held_off')}</span>`;
    const forceHoldBtn = document.createElement('button');
    forceHoldBtn.className = 'small-btn danger-btn';
    forceHoldBtn.textContent = L('tab1.man.btn_force_hold');
    forceHoldBtn.onclick = () => {
      noncon.held = { about: man.favorite || "sakuya", day: Number(saveData.day) || 1, kind: "cheat" };
      notifyDataChanged();
    };
    heldStatusEl.appendChild(forceHoldBtn);
  }

  leftCol.appendChild(buildCard(L('tab1.man.coerce_title'), [
    [L('tab1.man.lbl_held'), heldStatusEl, L('tab1.man.tip_held'), false, "pack.noncon.held"],
    [L('tab1.man.lbl_steer'), createInput(noncon, "held_steer", "text", "target_heroine", null, false, ["men", manKey, "pack", "noncon", "held_steer"]), null, false, "pack.noncon.held_steer"],
    [L('tab1.man.lbl_hands_off'), createInput(noncon, "held_hands_off", "text", "target_heroine", null, false, ["men", manKey, "pack", "noncon", "held_hands_off"]), null, false, "pack.noncon.held_hands_off"]
  ]));

  const rightCol = document.createElement('div');
  rightCol.className = 'split-right';

  if (!man.affection) man.affection = {};
  Object.keys(HEROINE_NAMES).forEach(hKey => {
    if (!saveData.heroines?.[hKey]) return;
    const hShort = getHeroineName(hKey, true);
    if (man.affection[hKey] === undefined) man.affection[hKey] = 0;
    const side = saveData.heroines[hKey]?.sides?.[manKey];

    const rows = [
      [L("rel.man_to_her_aff", { name: hShort }), createInput(man.affection, hKey, "number", null, null, false, ["men", manKey, "affection", hKey]), null, false, `affection.${hKey}`]
    ];
    if (side) {
      if (side.avoid_until === undefined) side.avoid_until = 0;
      rows.push([L("rel.relation"), createInput(side, "relation", "text", "relation", null, false, ["heroines", hKey, "sides", manKey, "relation"]), null, false, "relation"]);
      rows.push([L("rel.flags"), createMultiTogglePills(side, SIDE_FLAG_SPECS, ["heroines", hKey, "sides", manKey], (prop, val) => {
        if (prop === "is_public") syncPublicLoverKnowledge(hKey, manKey, val);
      }), null, true]);
      rows.push([L("rel.her_to_man_aff", { name: hShort }), createInput(side, "affection", "number", null, null, false, ["heroines", hKey, "sides", manKey, "affection"]), null, false, "affection"]);
      rows.push([L("rel.her_to_man_mood", { name: hShort }), createInput(side, "mood", "number", null, null, false, ["heroines", hKey, "sides", manKey, "mood"]), null, false, "mood"]);
      rows.push([L("rel.dev"), createInput(side, "dev", "number", null, null, false, ["heroines", hKey, "sides", manKey, "dev"]), null, false, "dev"]);
      rows.push([L("rel.avoid_until"), createInput(side, "avoid_until", "number", null, null, false, ["heroines", hKey, "sides", manKey, "avoid_until"]), null, false, "avoid_until"]);
      rows.push([L("rel.lend_level"), createInput(side, "lend_level", "text", "lend_level", null, false, ["heroines", hKey, "sides", manKey, "lend_level"]), null, false, "lend_level"]);
    }
    const manRelCard = buildCard(L('tab1.man.rel_card_title', { name: hShort }), rows);
    manRelCard.querySelectorAll('.field').forEach((fEl, fIdx) => {
      fEl.classList.add('man-rel-field');
      if (fIdx === 0 || fIdx === 2) fEl.classList.add('field-fix-width');
    });
    rightCol.appendChild(manRelCard);
  });

  layout.appendChild(leftCol);
  layout.appendChild(rightCol);
  area.appendChild(layout);
}