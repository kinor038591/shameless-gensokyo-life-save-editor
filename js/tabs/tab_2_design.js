// === 第二主分頁：🎛️ 角色人設與招募設計（含角色頁專屬彈窗編輯器，v4 多語抽離版） ===

function createMatrixTalentToggle(holderObj, talentSpec, initPath) {
  if (!Array.isArray(holderObj.talents)) holderObj.talents = [];
  const isOn = holderObj.talents.some(x => x.id === talentSpec.id);
  const btn = document.createElement('span');
  btn.className = `talent-toggle ${isOn ? 'active' : ''}`;
  btn.textContent = isOn ? L('tab2.talent.on') : L('tab2.talent.off');
  if (talentSpec.desc) btn.title = `${talentSpec.label}：${talentSpec.desc}`;
  if (initPath) btn.dataset.path = `${initPath.join(".")}.${talentSpec.id}`;
  btn.onclick = () => {
    if (isOn) {
      holderObj.talents = holderObj.talents.filter(x => x.id !== talentSpec.id);
    } else {
      holderObj.talents.push({ arg: "", day: 0, id: talentSpec.id });
    }
    notifyDataChanged();
  };
  return btn;
}

// ==========================================
// 彈窗專用：單一女主角個性與先天素質設計視窗（不跳離原分頁）
// ==========================================
function renderSingleHeroineDesignModal(body, hKey) {
  const hObj = saveData.heroines?.[hKey];
  if (!hObj) return;
  if (!hObj.traits) hObj.traits = {};
  if (!hObj.self) hObj.self = {};

  const topBar = document.createElement('div');
  topBar.style.cssText = 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;';
  topBar.innerHTML = `<span style="font-size:0.84em; color:#89dceb;">${L('tab2.hero_modal.hint', { name: getHeroineName(hKey) })}</span>`;

  const jumpAllBtn = document.createElement('button');
  jumpAllBtn.className = 'small-btn secondary';
  jumpAllBtn.textContent = L('tab2.hero_modal.btn_all');
  jumpAllBtn.onclick = () => {
    closeModal();
    switchSection('compare', 'hero_matrix');
  };
  topBar.appendChild(jumpAllBtn);
  body.appendChild(topBar);

  const grid = document.createElement('div');
  grid.className = 'grid';

  const traitRows = [
    [L('tab2.trait.fertility'), createPillGroup(hObj.self, "fertility", "fertility", null, ["heroines", hKey, "self", "fertility"]), L('tab2.trait.fertility_tip'), true, "self.fertility"],
    [L('tab2.trait.sociability'), createPillGroup(hObj.traits, "sociability", "h_sociability", null, ["heroines", hKey, "traits", "sociability"]), null, true, "traits.sociability"],
    [L('tab2.trait.chastity'), createPillGroup(hObj.traits, "chastity", "h_chastity", null, ["heroines", hKey, "traits", "chastity"]), null, true, "traits.chastity"],
    [L('tab2.trait.fickleness'), createPillGroup(hObj.traits, "fickleness", "h_fickleness", null, ["heroines", hKey, "traits", "fickleness"]), null, true, "traits.fickleness"],
    [L('tab2.trait.jealousy'), createPillGroup(hObj.traits, "jealousy", "h_jealousy", null, ["heroines", hKey, "traits", "jealousy"]), null, true, "traits.jealousy"],
    [L('tab2.trait.initiative'), createPillGroup(hObj.traits, "initiative", "h_initiative", null, ["heroines", hKey, "traits", "initiative"]), null, true, "traits.initiative"],
    [L('tab2.trait.sensitivity'), createPillGroup(hObj.traits, "sensitivity", "h_sensitivity", null, ["heroines", hKey, "traits", "sensitivity"]), null, true, "traits.sensitivity"],
    [L('tab2.trait.loneliness'), createPillGroup(hObj.traits, "loneliness", "h_loneliness", null, ["heroines", hKey, "traits", "loneliness"]), null, true, "traits.loneliness"],
    [L('tab2.trait.libido'), createPillGroup(hObj.traits, "libido", "h_libido", null, ["heroines", hKey, "traits", "libido"]), null, true, "traits.libido"],
    [L('tab2.trait.shyness'), createPillGroup(hObj.traits, "shyness", "h_shyness", null, ["heroines", hKey, "traits", "shyness"]), null, true, "traits.shyness"]
  ];
  grid.appendChild(buildCard(L('tab2.hero_modal.card_traits', { name: getHeroineName(hKey, true) }), traitRows));

  const talentCard = buildCard(L('tab2.hero_modal.card_talents', { name: getHeroineName(hKey, true) }), [
    [L('tab2.hero_modal.lbl_talents'), createArrayTogglePills(hObj, "talents", INNATE_HEROINE_TALENTS, ["heroines", hKey, "talents"], true), null, true, "talents"]
  ]);
  grid.appendChild(talentCard);

  body.appendChild(grid);
}

// ==========================================
// 彈窗專用：單一同居男角特質與能力設計視窗（不跳離原分頁）
// ==========================================
function renderSingleManDesignModal(body, mKey) {
  const m = saveData.men?.[mKey];
  if (!m) return;
  if (!m.axes) m.axes = {};

  const topBar = document.createElement('div');
  topBar.style.cssText = 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;';
  topBar.innerHTML = `<span style="font-size:0.84em; color:#89dceb;">${L('tab2.man_modal.hint', { name: m.name || mKey })}</span>`;

  const jumpAllBtn = document.createElement('button');
  jumpAllBtn.className = 'small-btn secondary';
  jumpAllBtn.textContent = L('tab2.man_modal.btn_all');
  jumpAllBtn.onclick = () => {
    closeModal();
    switchSection('compare', 'men_matrix');
  };
  topBar.appendChild(jumpAllBtn);
  body.appendChild(topBar);

  const grid = document.createElement('div');
  grid.className = 'grid';

  const baseRows = [
    [L('tab2.man.pattern'), createPillGroup(m, "pattern", "pattern", null, ["men", mKey, "pattern"]), L('tab2.man.pattern_tip'), true, "pattern"],
    [L('tab2.man.power'), createPillGroup(m, "power", "power", (newP) => {
      const v = POWER_STAT_MAP[newP];
      if (v !== undefined) { m.charm = v; m.skill = v; m.vitality = v; m.stealth = v; }
    }, ["men", mKey, "power"]), L('tab2.man.power_tip'), true, "power"],
    [L('tab2.man.size'), createPillGroup(m, "size", "size", null, ["men", mKey, "size"]), L('tab2.man.size_tip'), true, "size"],
    [L('tab2.man.cum_speed'), createPillGroup(m, "cum_speed", "cum_speed", null, ["men", mKey, "cum_speed"]), L('tab2.man.cum_speed_tip'), true, "cum_speed"],
    [L('tab2.man.favorite'), createPillGroup(m, "favorite", "favorite", null, ["men", mKey, "favorite"]), L('tab2.man.favorite_tip'), true, "favorite"],
    [L('stat.charm'), createInput(m, "charm", "number", null, null, false, ["men", mKey, "charm"]), null, false, "charm"],
    [L('stat.skill'), createInput(m, "skill", "number", null, null, false, ["men", mKey, "skill"]), null, false, "skill"],
    [L('stat.vitality'), createInput(m, "vitality", "number", null, null, false, ["men", mKey, "vitality"]), null, false, "vitality"],
    [L('stat.stealth'), createInput(m, "stealth", "number", null, null, false, ["men", mKey, "stealth"]), null, false, "stealth"],
    [L('tab2.man.initiative'), createInput(m, "initiative", "number", null, null, false, ["men", mKey, "initiative"]), null, false, "initiative"]
  ];
  grid.appendChild(buildCard(L('tab2.man_modal.card_base', { name: m.name || mKey }), baseRows));

  const axesAndTalents = buildCard(L('tab2.man_modal.card_axes'), [
    [L('tab2.man.eagerness'), createPillGroup(m.axes, "eagerness", "eagerness", null, ["men", mKey, "axes", "eagerness"]), L('tab2.man.eagerness_tip'), true, "axes.eagerness"],
    [L('tab2.man.pushiness'), createPillGroup(m.axes, "pushiness", "pushiness", null, ["men", mKey, "axes", "pushiness"]), L('tab2.man.pushiness_tip'), true, "axes.pushiness"],
    [L('tab2.man.roughness'), createPillGroup(m.axes, "roughness", "roughness", null, ["men", mKey, "axes", "roughness"]), L('tab2.man.roughness_tip'), true, "axes.roughness"],
    [L('tab2.man.levity'), createPillGroup(m.axes, "levity", "levity", null, ["men", mKey, "axes", "levity"]), L('tab2.man.levity_tip'), true, "axes.levity"],
    [L('tab2.man_modal.lbl_talents'), createArrayTogglePills(m, "talents", VERIFIED_MEN_TALENTS, ["men", mKey, "talents"], true), null, true, "talents"]
  ]);
  grid.appendChild(axesAndTalents);

  body.appendChild(grid);
}

// ==========================================
// 全角色橫向對比總表（主分頁 2）
// ==========================================
function renderMenCompareMatrix(area) {
  const manKeys = Object.keys(saveData.men || {});
  if (manKeys.length === 0) {
    area.innerHTML = `<div class="card">${L('tab2.men_matrix.empty')}</div>`;
    return;
  }

  const wrap = document.createElement('div');
  wrap.className = 'compare-wrap';
  wrap.innerHTML = `<div class="hint">${L('tab2.men_matrix.hint')}</div>`;

  const tbl = document.createElement('table');
  tbl.className = 'compare-table';

  const thead = document.createElement('thead');
  const hRow = document.createElement('tr');
  hRow.innerHTML = `<th>${L('tab2.men_matrix.th_item')}</th>`;
  manKeys.forEach(mKey => {
    const man = saveData.men[mKey];
    const th = document.createElement('th');
    const linkDiv = document.createElement('div');
    linkDiv.style.marginBottom = '4px';
    linkDiv.innerHTML = `<span class="char-link" title="${L('tab2.jump_char_tip')}" onclick="jumpToCharacter('man:${mKey}')">${mKey} ↗</span>`;
    th.appendChild(linkDiv);
    th.appendChild(createInput(man, "name", "text", null, (v) => { man.short = v; renderSubNav(); }, false, ["men", mKey, "name"]));
    hRow.appendChild(th);
  });
  thead.appendChild(hRow);
  tbl.appendChild(thead);

  const tbody = document.createElement('tbody');
  const addSectionRow = (title) => {
    const tr = document.createElement('tr');
    tr.className = 'section-divider';
    tr.innerHTML = `<td colspan="${manKeys.length + 1}">${title}</td>`;
    tbody.appendChild(tr);
  };
  const addCompareRow = (label, cellBuilder, rowDesc = "", paramKey = null) => {
    const tr = document.createElement('tr');
    const tdLabel = document.createElement('td');
    tdLabel.textContent = label;
    const tips = [rowDesc, paramKey ? L('common.param_prefix', { param: paramKey }) : null].filter(Boolean);
    if (tips.length > 0) { tdLabel.title = tips.join('｜'); tdLabel.style.cursor = "help"; }
    tr.appendChild(tdLabel);
    manKeys.forEach(mKey => {
      const td = document.createElement('td');
      td.appendChild(cellBuilder(saveData.men[mKey], mKey));
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  };

  addSectionRow(L('tab2.men_matrix.sec_base'));
  addCompareRow(L('tab2.man.pattern'), (m, k) => createPillGroup(m, "pattern", "pattern", null, ["men", k, "pattern"]), L('tab2.man.pattern_tip'), "pattern");
  addCompareRow(L('tab2.man.power'), (m, k) => createPillGroup(m, "power", "power", (newP) => {
    const v = POWER_STAT_MAP[newP];
    if (v !== undefined) { m.charm = v; m.skill = v; m.vitality = v; m.stealth = v; }
  }, ["men", k, "power"]), L('tab2.man.power_tip'), "power");

  addCompareRow(L('tab2.men_matrix.row_stats'), (m, k) => {
    const box = document.createElement('div');
    box.className = 'mini-stats';
    [
      [L('stat.charm'), 'charm'],
      [L('stat.skill'), 'skill'],
      [L('stat.vitality'), 'vitality'],
      [L('stat.stealth'), 'stealth'],
      [L('tab2.man.initiative_short'), 'initiative'],
      [L('tab2.man.money_short'), 'money']
    ].forEach(([lbl, prop]) => {
      const item = document.createElement('div');
      item.className = 'mini-stat-box';
      item.dataset.path = `men.${k}.${prop}`;
      item.title = L('common.param_prefix', { param: prop });
      item.innerHTML = `<span>${lbl}</span>`;
      const inp = document.createElement('input');
      inp.type = 'number'; inp.value = m[prop] ?? 0;
      if (prop === 'money') inp.style.width = '58px';
      inp.onchange = (e) => { m[prop] = Number(e.target.value); notifyDataChanged(); };
      item.appendChild(inp);
      box.appendChild(item);
    });
    return box;
  });

  addCompareRow(L('tab2.man.size'), (m, k) => createPillGroup(m, "size", "size", null, ["men", k, "size"]), L('tab2.man.size_tip'), "size");
  addCompareRow(L('tab2.man.cum_speed'), (m, k) => createPillGroup(m, "cum_speed", "cum_speed", null, ["men", k, "cum_speed"]), L('tab2.man.cum_speed_tip'), "cum_speed");
  addCompareRow(L('tab2.man.favorite'), (m, k) => createPillGroup(m, "favorite", "favorite", null, ["men", k, "favorite"]), L('tab2.man.favorite_tip'), "favorite");

  addSectionRow(L('tab2.men_matrix.sec_axes'));
  addCompareRow(L('tab2.man.eagerness'), (m, k) => createPillGroup(m.axes || (m.axes = {}), "eagerness", "eagerness", null, ["men", k, "axes", "eagerness"]), L('tab2.man.eagerness_tip'), "axes.eagerness");
  addCompareRow(L('tab2.man.pushiness'), (m, k) => createPillGroup(m.axes || (m.axes = {}), "pushiness", "pushiness", null, ["men", k, "axes", "pushiness"]), L('tab2.man.pushiness_tip'), "axes.pushiness");
  addCompareRow(L('tab2.man.roughness'), (m, k) => createPillGroup(m.axes || (m.axes = {}), "roughness", "roughness", null, ["men", k, "axes", "roughness"]), L('tab2.man.roughness_tip'), "axes.roughness");
  addCompareRow(L('tab2.man.levity'), (m, k) => createPillGroup(m.axes || (m.axes = {}), "levity", "levity", null, ["men", k, "axes", "levity"]), L('tab2.man.levity_tip'), "axes.levity");

  addSectionRow(L('tab2.men_matrix.sec_talents'));
  VERIFIED_MEN_TALENTS.forEach(t => {
    addCompareRow(t.label, (m, k) => createMatrixTalentToggle(m, t, ["men", k, "talents"]), t.desc, t.id);
  });

  tbl.appendChild(tbody);
  wrap.appendChild(tbl);
  area.appendChild(wrap);
}

function renderHeroCompareMatrix(area) {
  const hKeys = Object.keys(HEROINE_NAMES).filter(k => saveData.heroines?.[k]);
  const wrap = document.createElement('div');
  wrap.className = 'compare-wrap';
  const tbl = document.createElement('table');
  tbl.className = 'compare-table';

  const thead = document.createElement('thead');
  const hRow = document.createElement('tr');
  hRow.innerHTML = `<th>${L('tab2.hero_matrix.th_item')}</th>`;
  hKeys.forEach(k => {
    const th = document.createElement('th');
    th.innerHTML = `<span class="char-link" title="${L('tab2.jump_char_tip')}" onclick="jumpToCharacter('hero:${k}')">🎀 ${getHeroineName(k, true)} ↗</span>`;
    hRow.appendChild(th);
  });
  thead.appendChild(hRow);
  tbl.appendChild(thead);

  const tbody = document.createElement('tbody');
  const addSection = (title) => {
    const tr = document.createElement('tr');
    tr.className = 'section-divider';
    tr.innerHTML = `<td colspan="${hKeys.length + 1}">${title}</td>`;
    tbody.appendChild(tr);
  };
  const addRow = (label, builder, desc = "", paramKey = null) => {
    const tr = document.createElement('tr');
    const tdL = document.createElement('td');
    tdL.textContent = label;
    const tips = [desc, paramKey ? L('common.param_prefix', { param: paramKey }) : null].filter(Boolean);
    if (tips.length > 0) { tdL.title = tips.join('｜'); tdL.style.cursor = "help"; }
    tr.appendChild(tdL);
    hKeys.forEach(k => {
      const td = document.createElement('td');
      const hObj = saveData.heroines[k];
      if (!hObj.traits) hObj.traits = {};
      if (!hObj.self) hObj.self = {};
      td.appendChild(builder(hObj, k));
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  };

  addSection(L('tab2.hero_matrix.sec_traits'));
  addRow(L('tab2.trait.fertility'), (h, k) => createPillGroup(h.self, "fertility", "fertility", null, ["heroines", k, "self", "fertility"]), L('tab2.trait.fertility_tip'), "self.fertility");
  addRow(L('tab2.trait.sociability'), (h, k) => createPillGroup(h.traits, "sociability", "h_sociability", null, ["heroines", k, "traits", "sociability"]), "", "traits.sociability");
  addRow(L('tab2.trait.chastity'), (h, k) => createPillGroup(h.traits, "chastity", "h_chastity", null, ["heroines", k, "traits", "chastity"]), "", "traits.chastity");
  addRow(L('tab2.trait.fickleness'), (h, k) => createPillGroup(h.traits, "fickleness", "h_fickleness", null, ["heroines", k, "traits", "fickleness"]), "", "traits.fickleness");
  addRow(L('tab2.trait.jealousy'), (h, k) => createPillGroup(h.traits, "jealousy", "h_jealousy", null, ["heroines", k, "traits", "jealousy"]), "", "traits.jealousy");
  addRow(L('tab2.trait.initiative'), (h, k) => createPillGroup(h.traits, "initiative", "h_initiative", null, ["heroines", k, "traits", "initiative"]), "", "traits.initiative");
  addRow(L('tab2.trait.sensitivity'), (h, k) => createPillGroup(h.traits, "sensitivity", "h_sensitivity", null, ["heroines", k, "traits", "sensitivity"]), "", "traits.sensitivity");
  addRow(L('tab2.trait.loneliness'), (h, k) => createPillGroup(h.traits, "loneliness", "h_loneliness", null, ["heroines", k, "traits", "loneliness"]), "", "traits.loneliness");
  addRow(L('tab2.trait.libido'), (h, k) => createPillGroup(h.traits, "libido", "h_libido", null, ["heroines", k, "traits", "libido"]), "", "traits.libido");
  addRow(L('tab2.trait.shyness'), (h, k) => createPillGroup(h.traits, "shyness", "h_shyness", null, ["heroines", k, "traits", "shyness"]), "", "traits.shyness");

  addSection(L('tab2.hero_matrix.sec_talents'));
  INNATE_HEROINE_TALENTS.forEach(t => {
    addRow(t.label, (h, k) => createMatrixTalentToggle(h, t, ["heroines", k, "talents"]), t.desc, t.id);
  });

  tbl.appendChild(tbody);
  wrap.appendChild(tbl);
  area.appendChild(wrap);
}

function renderRecruitsEditor(area) {
  if (!saveData.flags) saveData.flags = {};
  if (!saveData.flags.recruits) saveData.flags.recruits = { day: saveData.day || 1, men: [] };
  if (!Array.isArray(saveData.flags.recruits.men)) saveData.flags.recruits.men = [];
  const recList = saveData.flags.recruits.men;

  const topCard = document.createElement('div');
  topCard.className = 'card';
  topCard.style.marginBottom = '16px';
  topCard.innerHTML = `<h3>${L('tab2.recruits.title', { n: recList.length })}</h3>
    <div class="hint">${L('tab2.recruits.hint')}</div>`;

  const addBtn = document.createElement('button');
  addBtn.textContent = L('tab2.recruits.btn_add');
  addBtn.onclick = () => {
    recList.push({
      axes: { eagerness: "normal", levity: "light", pushiness: "yields", roughness: "gentle" },
      backs_off: false, blackmail: false, buys_sex: false, cum_speed: "normal", elope: false,
      grow_charm: true, grow_skill: true, grow_stealth: false, grow_vitality: true,
      leads: false, lend_demand: false, name: pickRandomRecruitName(recList), night_raid: false, ntr_hobby: false,
      pattern: "naive", ply_drink: false, potent: false, power: "strong", size: "large",
      wants_led: false, womanizer: false
    });
    notifyDataChanged();
  };
  topCard.appendChild(addBtn);
  area.appendChild(topCard);

  const grid = document.createElement('div');
  grid.className = 'grid';

  recList.forEach((cand, idx) => {
    if (!cand.axes) cand.axes = { eagerness: "normal", levity: "light", pushiness: "yields", roughness: "gentle" };
    const delBtn = document.createElement('button');
    delBtn.className = 'danger-btn'; delBtn.textContent = L('tab2.recruits.btn_remove');
    delBtn.onclick = () => { recList.splice(idx, 1); notifyDataChanged(); };

    const baseP = ["flags", "recruits", "men", String(idx)];
    const recruitTalentSpecs = VERIFIED_MEN_TALENTS.map(t => ({
      prop: t.id, label: t.label, tooltip: `${t.label}：${t.desc}`
    }));

    const card = buildCard(L('tab2.recruits.card_title', { idx: idx + 1, name: cand.name }), [
      [L('stat.name'), createInput(cand, "name", "text", null, null, false, [...baseP, "name"]), null, false, "name"],
      [L('tab2.man.pattern'), createPillGroup(cand, "pattern", "pattern", null, [...baseP, "pattern"]), L('tab2.man.pattern_tip'), true, "pattern"],
      [L('tab2.man.power'), createPillGroup(cand, "power", "power", null, [...baseP, "power"]), L('tab2.man.power_tip_short'), true, "power"],
      [L('tab2.man.size'), createPillGroup(cand, "size", "size", null, [...baseP, "size"]), L('tab2.man.size_tip'), true, "size"],
      [L('tab2.man.cum_speed'), createPillGroup(cand, "cum_speed", "cum_speed", null, [...baseP, "cum_speed"]), L('tab2.man.cum_speed_tip'), true, "cum_speed"],
      [L('tab2.man.eagerness'), createPillGroup(cand.axes, "eagerness", "eagerness", null, [...baseP, "axes", "eagerness"]), L('tab2.man.eagerness_tip'), true, "axes.eagerness"],
      [L('tab2.man.pushiness'), createPillGroup(cand.axes, "pushiness", "pushiness", null, [...baseP, "axes", "pushiness"]), L('tab2.man.pushiness_tip'), true, "axes.pushiness"],
      [L('tab2.man.roughness'), createPillGroup(cand.axes, "roughness", "roughness", null, [...baseP, "axes", "roughness"]), L('tab2.man.roughness_tip'), true, "axes.roughness"],
      [L('tab2.man.levity'), createPillGroup(cand.axes, "levity", "levity", null, [...baseP, "axes", "levity"]), L('tab2.man.levity_tip'), true, "axes.levity"],
      [L('tab2.recruits.lbl_talents'), createMultiTogglePills(cand, recruitTalentSpecs, baseP), null, true, "talents"]
    ]);
    card.querySelector('h3').appendChild(delBtn);
    grid.appendChild(card);
  });
  area.appendChild(grid);
}

function pickRandomRecruitName(currentRecruits = []) {
  const poolStr = L('tab2.recruits.name_pool');
  const pool = (poolStr && poolStr !== 'tab2.recruits.name_pool')
    ? poolStr.split(',').map(s => s.trim()).filter(Boolean)
    : [];
  const fallbackBase = L('tab2.recruits.default_name');

  const used = new Set([
    saveData?.pc?.name,
    ...Object.values(saveData?.men || {}).map(m => m?.name),
    ...(Array.isArray(currentRecruits) ? currentRecruits : []).map(r => r?.name)
  ].filter(Boolean));

  const available = pool.filter(n => !used.has(n));
  if (available.length > 0) {
    return available[Math.floor(Math.random() * available.length)];
  }

  // 若 30 個名稱全部用完，從池中挑一個並自動補編號確保絕不重複
  const base = pool.length > 0 ? pool[Math.floor(Math.random() * pool.length)] : fallbackBase;
  let idx = 2;
  while (used.has(`${base} ${idx}`)) idx++;
  return `${base} ${idx}`;
}