// === 第三主分頁：🎛️ 角色人設與招募設計（v4.7：純 v0.14+，專注男女角特質確認與調整，新增／重骰收斂至彈窗） ===

// 對齊遊戲實機視覺分類與排序：先天・個性・素質 (11) 與 先天・性愛素質 (2)
const HERO_INNATE_GENERAL_ORDER = [
  'drinker', 'money_weak', 'flirty', 'night_owl', 'guiltless',
  'temperamental', 'dependent', 'crybaby', 'shy_stranger', 'cool', 'serious'
];
const HERO_INNATE_ECCHI_ORDER = ['strong_drinker', 'danger_heat'];

function _designText(key, fallback) {
  const txt = L(key);
  return (txt && txt !== key) ? txt : fallback;
}

function getOrderedInnateHeroTalents() {
  const specMap = new Map(INNATE_HEROINE_TALENTS.map(t => [t.id, t]));
  const ordered = [];
  const covered = new Set();
  [...HERO_INNATE_GENERAL_ORDER, ...HERO_INNATE_ECCHI_ORDER].forEach(id => {
    const spec = specMap.get(id);
    if (spec) {
      ordered.push(spec);
      covered.add(id);
    }
  });
  INNATE_HEROINE_TALENTS.forEach(t => {
    if (!covered.has(t.id)) ordered.push(t);
  });
  return ordered;
}

function attachCompareScrollControls(area, wrap) {
  const bar = document.createElement('div');
  bar.className = 'compare-scroll-bar';

  const leftBtn = document.createElement('button');
  leftBtn.className = 'small-btn secondary';
  leftBtn.textContent = '◀';
  leftBtn.onclick = () => { wrap.scrollLeft -= 320; };

  const rightBtn = document.createElement('button');
  rightBtn.className = 'small-btn secondary';
  rightBtn.textContent = '▶';
  rightBtn.onclick = () => { wrap.scrollLeft += 320; };

  bar.appendChild(leftBtn);
  bar.appendChild(rightBtn);
  area.insertBefore(bar, wrap);

  const syncVisibility = () => {
    const hasOverflow = wrap.scrollWidth > wrap.clientWidth + 2;
    bar.style.display = hasOverflow ? 'flex' : 'none';
  };
  requestAnimationFrame(syncVisibility);
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(syncVisibility).observe(wrap);
  }
}

// 動態軸膠囊：若存檔含有尚未收錄的新軸值，自動補掛虛線膠囊避免遺失或誤覆蓋
function createAxisPillGroup(axesObj, prop, optionKey, initPath) {
  const wrap = createPillGroup(axesObj, prop, optionKey, null, initPath);
  const curVal = axesObj?.[prop];
  const opts = PILL_OPTIONS[optionKey] || [];
  if (curVal && !opts.some(o => o.val === curVal)) {
    const groupEl = wrap.classList?.contains('pill-group') ? wrap : (wrap.querySelector('.pill-group') || wrap);
    const extra = document.createElement('span');
    extra.className = 'pill selected';
    extra.style.borderStyle = 'dashed';
    extra.textContent = L('common.raw_val', { val: curVal });
    extra.title = L('tab2.man.unknown_axis_tip', { prop, val: curVal });
    groupEl.appendChild(extra);
  }
  return wrap;
}

function getMenTalentsWithDetected(menObjects) {
  const baseList = [...VERIFIED_MEN_TALENTS];
  const seen = new Set(baseList.map(t => t.id));
  (menObjects || []).forEach(m => {
    (Array.isArray(m?.talents) ? m.talents : []).forEach(t => {
      if (t?.id && !seen.has(t.id)) {
        seen.add(t.id);
        baseList.push({ id: t.id, label: L('tab1.hero.detected_talent', { id: t.id }), desc: '' });
      }
    });
  });
  return baseList;
}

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

  const btnGroup = document.createElement('div');
  btnGroup.style.cssText = 'display:flex; gap:6px; flex-wrap:wrap;';

  const bpBtn = document.createElement('button');
  bpBtn.className = 'small-btn secondary';
  bpBtn.textContent = L('bp.btn_open_modal');
  bpBtn.onclick = () => openBlueprintModal({
    type: 'hero',
    title: L('bp.hero_modal_title', { name: getHeroineName(hKey) }),
    hint: L('bp.hero_modal_hint', { name: getHeroineName(hKey, true) }),
    targetObj: hObj,
    heroKey: hKey
  });
  btnGroup.appendChild(bpBtn);

  const jumpAllBtn = document.createElement('button');
  jumpAllBtn.className = 'small-btn secondary';
  jumpAllBtn.textContent = L('tab2.hero_modal.btn_all');
  jumpAllBtn.onclick = () => {
    closeModal();
    switchSection('compare', 'hero_matrix');
  };
  btnGroup.appendChild(jumpAllBtn);

  topBar.appendChild(btnGroup);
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
    [L('tab2.hero_modal.lbl_talents'), createScopedTalentPills(hObj, "talents", getOrderedInnateHeroTalents(), ["heroines", hKey, "talents"]), null, true, "talents"]
  ]);
  grid.appendChild(talentCard);

  body.appendChild(grid);
}

// ==========================================
// 彈窗專用：單一房客（男角）特質與能力設計視窗（不跳離原分頁）
// ==========================================
function renderSingleManDesignModal(body, mKey) {
  const m = saveData.men?.[mKey];
  if (!m) return;
  if (!m.axes) m.axes = {};

  const topBar = document.createElement('div');
  topBar.style.cssText = 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;';
  topBar.innerHTML = `<span style="font-size:0.84em; color:#89dceb;">${L('tab2.man_modal.hint', { name: m.name || mKey })}</span>`;

  const btnGroup = document.createElement('div');
  btnGroup.style.cssText = 'display:flex; gap:6px; flex-wrap:wrap;';

  const bpBtn = document.createElement('button');
  bpBtn.className = 'small-btn purple-btn';
  bpBtn.textContent = _designText('bp.btn_open_man_modal', '⚙️ 範本 / 重骰');
  bpBtn.onclick = () => openBlueprintModal({
    type: 'man',
    title: L('bp.man_modal_title', { name: m.name || mKey }),
    hint: L('bp.man_modal_hint', { name: m.name || mKey }),
    targetObj: m,
    targetKey: mKey,
    isRecruit: false
  });
  btnGroup.appendChild(bpBtn);

  const jumpAllBtn = document.createElement('button');
  jumpAllBtn.className = 'small-btn secondary';
  jumpAllBtn.textContent = L('tab2.man_modal.btn_all');
  jumpAllBtn.onclick = () => {
    closeModal();
    switchSection('compare', 'men_matrix');
  };
  btnGroup.appendChild(jumpAllBtn);

  topBar.appendChild(btnGroup);
  body.appendChild(topBar);

  const grid = document.createElement('div');
  grid.className = 'grid';

  const baseRows = [
    [L('tab2.man.pattern'), createAxisPillGroup(m, "pattern", "pattern", ["men", mKey, "pattern"]), L('tab2.man.pattern_tip'), true, "pattern"],
    [L('tab2.man.power'), createPillGroup(m, "power", "power", null, ["men", mKey, "power"]), L('tab2.man.power_tip_v14'), true, "power"],
    [L('tab2.man.size'), createPillGroup(m, "size", "size", null, ["men", mKey, "size"]), L('tab2.man.size_tip'), true, "size"],
    [L('tab2.man.cum_speed'), createPillGroup(m, "cum_speed", "cum_speed", null, ["men", mKey, "cum_speed"]), L('tab2.man.cum_speed_tip'), true, "cum_speed"],
    [L('stat.charm'), createInput(m, "charm", "number", null, null, false, ["men", mKey, "charm"]), null, false, "charm"],
    [L('stat.skill'), createInput(m, "skill", "number", null, null, false, ["men", mKey, "skill"]), null, false, "skill"],
    [L('stat.vitality'), createInput(m, "vitality", "number", null, null, false, ["men", mKey, "vitality"]), null, false, "vitality"],
    [L('stat.stealth'), createInput(m, "stealth", "number", null, null, false, ["men", mKey, "stealth"]), null, false, "stealth"],
    [L('tab2.man.initiative'), createInput(m, "initiative", "number", null, null, false, ["men", mKey, "initiative"]), null, false, "initiative"]
  ];
  grid.appendChild(buildCard(L('tab2.man_modal.card_base', { name: m.name || mKey }), baseRows));

  const talentPool = getMenTalentsWithDetected([m]);
  const axesRows = [
    [L('tab2.man.taste_trait'), createAxisPillGroup(m.axes, "taste_trait", "m_taste_trait", ["men", mKey, "axes", "taste_trait"]), L('tab2.man.taste_trait_tip'), true, "axes.taste_trait"],
    [L('tab2.man.taste_scene'), createAxisPillGroup(m.axes, "taste_scene", "m_taste_scene", ["men", mKey, "axes", "taste_scene"]), L('tab2.man.taste_scene_tip'), true, "axes.taste_scene"],
    [L('tab2.man.approach'), createAxisPillGroup(m.axes, "approach", "m_approach", ["men", mKey, "axes", "approach"]), L('tab2.man.approach_tip'), true, "axes.approach"],
    [L('tab2.man.keep'), createAxisPillGroup(m.axes, "keep", "m_keep", ["men", mKey, "axes", "keep"]), L('tab2.man.keep_tip'), true, "axes.keep"],
    [L('tab2.man.stance'), createAxisPillGroup(m.axes, "stance", "m_stance", ["men", mKey, "axes", "stance"]), L('tab2.man.stance_tip'), true, "axes.stance"],
    [L('tab2.man.roughness'), createAxisPillGroup(m.axes, "roughness", "roughness", ["men", mKey, "axes", "roughness"]), L('tab2.man.roughness_tip'), true, "axes.roughness"],
    [L('tab2.man_modal.lbl_talents'), createArrayTogglePills(m, "talents", talentPool, ["men", mKey, "talents"], true), null, true, "talents"]
  ];
  grid.appendChild(buildCard(L('tab2.man_modal.card_axes_v14'), axesRows));

  body.appendChild(grid);
}

// ==========================================
// 全角色橫向對比總表（主分頁 3）
// ==========================================
function renderMenCompareMatrix(area) {
  const manKeys = getActiveManKeys();
  const plusBtn = (typeof createAddResidentPlusBtn === 'function') ? createAddResidentPlusBtn() : null;

  if (manKeys.length === 0) {
    const emptyCard = document.createElement('div');
    emptyCard.className = 'card men-matrix-empty-row';
    const msg = document.createElement('div');
    msg.style.color = 'var(--text-sub)';
    msg.textContent = L('tab2.men_matrix.empty');
    emptyCard.appendChild(msg);
    if (plusBtn) {
      plusBtn.classList.add('is-compact');
      emptyCard.appendChild(plusBtn);
    }
    area.appendChild(emptyCard);
    return;
  }

  const wrap = document.createElement('div');
  wrap.className = 'compare-wrap';

  const hintDiv = document.createElement('div');
  hintDiv.className = 'hint';
  hintDiv.innerHTML = L('tab2.men_matrix.hint');
  wrap.appendChild(hintDiv);

  const tbl = document.createElement('table');
  tbl.className = `compare-table${manKeys.length <= 3 ? ' is-few-cols' : ''}`;

  const thead = document.createElement('thead');
  const hRow = document.createElement('tr');
  hRow.innerHTML = `<th>${L('tab2.men_matrix.th_item')}</th>`;
  manKeys.forEach(mKey => {
    const man = saveData.men[mKey];
    const th = document.createElement('th');
    const linkDiv = document.createElement('div');
    linkDiv.style.cssText = 'display:flex; justify-content:center; align-items:center; gap:6px; margin-bottom:4px; flex-wrap:wrap;';
    linkDiv.innerHTML = `<span class="char-link" title="${L('tab2.jump_char_tip')}" onclick="jumpToCharacter('man:${mKey}')">${mKey} ↗</span>`;

    const bpBtn = document.createElement('button');
    bpBtn.className = 'small-btn secondary';
    bpBtn.style.cssText = 'padding:2px 6px; font-size:0.78em;';
    bpBtn.textContent = _designText('bp.btn_open_man_modal', '⚙️ 範本 / 重骰');
    bpBtn.onclick = () => openBlueprintModal({
      type: 'man',
      title: L('bp.man_modal_title', { name: man.name || mKey }),
      hint: L('bp.man_modal_hint', { name: man.name || mKey }),
      targetObj: man,
      targetKey: mKey,
      isRecruit: false
    });
    linkDiv.appendChild(bpBtn);

    if (typeof isSessionAddedMan === 'function' && isSessionAddedMan(mKey) && typeof confirmAndRemoveSessionMan === 'function') {
      const delBtn = document.createElement('button');
      delBtn.className = 'danger-btn';
      delBtn.style.cssText = 'padding:2px 6px; font-size:0.78em;';
      delBtn.textContent = '🗑️';
      delBtn.title = L('tab2.add_man.btn_del_tip');
      delBtn.onclick = () => confirmAndRemoveSessionMan(mKey);
      linkDiv.appendChild(delBtn);
    }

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
  addCompareRow(L('tab2.man.pattern'), (m, k) => createAxisPillGroup(m, "pattern", "pattern", ["men", k, "pattern"]), L('tab2.man.pattern_tip'), "pattern");
  addCompareRow(L('tab2.man.power'), (m, k) => createPillGroup(m, "power", "power", null, ["men", k, "power"]), L('tab2.man.power_tip_v14'), "power");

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
      inp.onchange = (e) => { m[prop] = Number(e.target.value); notifyDataChanged(); };
      item.appendChild(inp);
      box.appendChild(item);
    });
    return box;
  });

  addCompareRow(L('tab2.man.size'), (m, k) => createPillGroup(m, "size", "size", null, ["men", k, "size"]), L('tab2.man.size_tip'), "size");
  addCompareRow(L('tab2.man.cum_speed'), (m, k) => createPillGroup(m, "cum_speed", "cum_speed", null, ["men", k, "cum_speed"]), L('tab2.man.cum_speed_tip'), "cum_speed");

  addSectionRow(L('tab2.men_matrix.sec_axes_v14'));
  addCompareRow(L('tab2.man.taste_trait'), (m, k) => createAxisPillGroup(m.axes || (m.axes = {}), "taste_trait", "m_taste_trait", ["men", k, "axes", "taste_trait"]), L('tab2.man.taste_trait_tip'), "axes.taste_trait");
  addCompareRow(L('tab2.man.taste_scene'), (m, k) => createAxisPillGroup(m.axes || (m.axes = {}), "taste_scene", "m_taste_scene", ["men", k, "axes", "taste_scene"]), L('tab2.man.taste_scene_tip'), "axes.taste_scene");
  addCompareRow(L('tab2.man.approach'), (m, k) => createAxisPillGroup(m.axes || (m.axes = {}), "approach", "m_approach", ["men", k, "axes", "approach"]), L('tab2.man.approach_tip'), "axes.approach");
  addCompareRow(L('tab2.man.keep'), (m, k) => createAxisPillGroup(m.axes || (m.axes = {}), "keep", "m_keep", ["men", k, "axes", "keep"]), L('tab2.man.keep_tip'), "axes.keep");
  addCompareRow(L('tab2.man.stance'), (m, k) => createAxisPillGroup(m.axes || (m.axes = {}), "stance", "m_stance", ["men", k, "axes", "stance"]), L('tab2.man.stance_tip'), "axes.stance");
  addCompareRow(L('tab2.man.roughness'), (m, k) => createAxisPillGroup(m.axes || (m.axes = {}), "roughness", "roughness", ["men", k, "axes", "roughness"]), L('tab2.man.roughness_tip'), "axes.roughness");

  addSectionRow(L('tab2.men_matrix.sec_talents'));
  const matrixTalents = getMenTalentsWithDetected(manKeys.map(k => saveData.men[k]));
  matrixTalents.forEach(t => {
    addCompareRow(t.label, (m, k) => createMatrixTalentToggle(m, t, ["men", k, "talents"]), t.desc, t.id);
  });

  tbl.appendChild(tbody);
  if (plusBtn) {
    const stage = document.createElement('div');
    stage.className = `men-matrix-stage${manKeys.length <= 3 ? ' is-few-cols' : ''}`;
    stage.append(tbl, plusBtn);
    wrap.appendChild(stage);
  } else {
    wrap.appendChild(tbl);
  }
  area.appendChild(wrap);
  attachCompareScrollControls(area, wrap);
}

function renderHeroCompareMatrix(area) {
  const hKeys = getAllHeroineKeys();
  const wrap = document.createElement('div');
  wrap.className = 'compare-wrap';
  const tbl = document.createElement('table');
  tbl.className = 'compare-table';

  const thead = document.createElement('thead');
  const hRow = document.createElement('tr');
  hRow.innerHTML = `<th>${L('tab2.hero_matrix.th_item')}</th>`;
  hKeys.forEach(k => {
    const th = document.createElement('th');
    const headWrap = document.createElement('div');
    headWrap.style.cssText = 'display:flex; justify-content:center; align-items:center; gap:8px;';
    headWrap.innerHTML = `<span class="char-link" title="${L('tab2.jump_char_tip')}" onclick="jumpToCharacter('hero:${k}')">🎀 ${getHeroineName(k, true)} ↗</span>`;
    const bpBtn = document.createElement('button');
    bpBtn.className = 'small-btn secondary';
    bpBtn.style.cssText = 'padding:2px 6px; font-size:0.78em;';
    bpBtn.textContent = L('bp.btn_open_modal');
    bpBtn.onclick = () => openBlueprintModal({
      type: 'hero',
      title: L('bp.hero_modal_title', { name: getHeroineName(k) }),
      hint: L('bp.hero_modal_hint', { name: getHeroineName(k, true) }),
      targetObj: saveData.heroines[k],
      heroKey: k
    });
    headWrap.appendChild(bpBtn);
    th.appendChild(headWrap);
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

  // 維持單一「先天素質」分區，依遊戲實機順序排列（11 項日常個性素質在前、2 項性愛先天素質集中排後）
  addSection(L('tab2.hero_matrix.sec_talents'));
  getOrderedInnateHeroTalents().forEach(t => {
    addRow(t.label, (h, k) => createMatrixTalentToggle(h, t, ["heroines", k, "talents"]), t.desc, t.id);
  });

  tbl.appendChild(tbody);
  wrap.appendChild(tbl);
  area.appendChild(wrap);
  attachCompareScrollControls(area, wrap);
}
