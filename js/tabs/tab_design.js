// === 主分頁「🎛️ 人設與招募」（tab_design.js）：角色人設設計總表（12+ 女角 19 項先天素質 ＋ 跨池開局素質去重 ＋ arg 保護） ===

// 對齊遊戲實機視覺分類與排序：先天・個性・素質 (14) ＋ 跨池開局 (motherly) ＋ 先天・性愛素質 (5)
const HERO_INNATE_GENERAL_ORDER = [
  'drinker', 'money_weak', 'flirty', 'night_owl', 'guiltless',
  'temperamental', 'dependent', 'crybaby', 'shy_stranger', 'cool', 'serious',
  'pushover', 'drifter', 'serves'
];
const HERO_DESIGN_CROSS_GENERAL_ORDER = ['motherly'];
const HERO_INNATE_ECCHI_ORDER = ['strong_drinker', 'danger_heat', 'leads', 'wants_led', 'solo_prone'];
const HERO_DESIGN_SENS_ORDER = ['sensitive_mouth', 'sensitive_breast', 'sensitive_pussy'];

function getHeroDesignSensTalents() {
  if (typeof ACQUIRED_HEROINE_TALENTS === 'undefined') return [];
  const specMap = new Map(ACQUIRED_HEROINE_TALENTS.map(t => [t.id, t]));
  return HERO_DESIGN_SENS_ORDER.map(id => specMap.get(id)).filter(Boolean);
}

function getOrderedInnateHeroTalents() {
  const specMap = new Map(INNATE_HEROINE_TALENTS.map(t => [t.id, t]));
  const acqMap = new Map((typeof ACQUIRED_HEROINE_TALENTS !== 'undefined' ? ACQUIRED_HEROINE_TALENTS : []).map(t => [t.id, t]));
  const ordered = [];
  const covered = new Set();
  [...HERO_INNATE_GENERAL_ORDER, ...HERO_DESIGN_CROSS_GENERAL_ORDER, ...HERO_INNATE_ECCHI_ORDER].forEach(id => {
    const spec = specMap.get(id) || acqMap.get(id);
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

function attachCompareScrollControls(area, wrap, targetSlot = null) {
  const bar = document.createElement('div');
  bar.className = targetSlot ? 'compare-scroll-inline' : 'compare-scroll-bar';

  const leftBtn = document.createElement('button');
  leftBtn.type = 'button';
  leftBtn.className = 'small-btn secondary';
  leftBtn.textContent = '◀';
  leftBtn.onclick = () => { wrap.scrollLeft -= 320; };

  const rightBtn = document.createElement('button');
  rightBtn.type = 'button';
  rightBtn.className = 'small-btn secondary';
  rightBtn.textContent = '▶';
  rightBtn.onclick = () => { wrap.scrollLeft += 320; };

  bar.appendChild(leftBtn);
  bar.appendChild(rightBtn);
  if (targetSlot) {
    targetSlot.appendChild(bar);
  } else {
    area.insertBefore(bar, wrap);
  }

  const syncVisibility = () => {
    const hasOverflow = wrap.scrollWidth > wrap.clientWidth + 2;
    bar.style.display = hasOverflow ? 'inline-flex' : 'none';
  };
  requestAnimationFrame(syncVisibility);
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(syncVisibility).observe(wrap);
  }
}

// 動態軸膠囊：若存檔含有尚未收錄的新軸值，自動補掛虛線膠囊避免遺失或誤覆蓋
function createAxisPillGroup(axesObj, prop, optionKey, initPath, onSelectCallback = null) {
  const wrap = createPillGroup(axesObj, prop, optionKey, onSelectCallback, initPath);
  const curVal = axesObj?.[prop];
  const opts = PILL_OPTIONS[optionKey] || [];
  if (curVal && !opts.some(o => o.val === curVal)) {
    const groupEl = wrap.classList?.contains('pill-group') ? wrap : (wrap.querySelector('.pill-group') || wrap);
    const extra = document.createElement('span');
    extra.className = 'pill selected';
    extra.style.borderStyle = 'dashed';
    extra.textContent = L('common.raw_val', { val: curVal });
    extra.title = L('design.man.unknown_axis_tip', { prop, val: curVal });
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
        baseList.push({ id: t.id, label: L('char.hero.detected_talent', { id: t.id }), desc: '' });
      }
    });
  });
  return baseList;
}

function createMatrixTalentToggle(holderObj, talentSpec, initPath) {
  if (!Array.isArray(holderObj.talents)) holderObj.talents = [];
  const isOn = holderObj.talents.some(x => x?.id === talentSpec.id);
  const initTalents = initPath ? getInitialByPath(initPath) : undefined;
  const initObj = Array.isArray(initTalents) ? initTalents.find(x => x?.id === talentSpec.id) : null;
  const wasOn = Boolean(initObj);
  const isChanged = Boolean(initPath && initTalents !== undefined && isOn !== wasOn);

  const btn = document.createElement('span');
  btn.className = `talent-toggle ${isOn ? 'active' : ''}${isChanged ? ' is-changed' : ''}`;
  btn.textContent = isOn ? L('design.talent.on') : L('design.talent.off');
  const descPart = talentSpec.desc ? `${talentSpec.label}：${talentSpec.desc}` : talentSpec.label;
  const chgPart = isChanged ? ` ${L('design.hero_matrix.talent_changed_tip')}` : '';
  btn.title = `${descPart}${chgPart}`;
  if (initPath) btn.dataset.path = `${initPath.join(".")}.${talentSpec.id}`;
  btn.onclick = () => {
    if (isOn) {
      holderObj.talents = holderObj.talents.filter(x => x?.id !== talentSpec.id);
    } else {
      holderObj.talents.push({ arg: initObj?.arg ? String(initObj.arg) : "", day: 0, id: talentSpec.id });
    }
    notifyDataChanged();
  };

  if (!isChanged) return btn;

  const wrap = document.createElement('div');
  wrap.className = 'ctrl-wrap';
  wrap.style.justifyContent = 'center';
  const revBtn = document.createElement('button');
  revBtn.type = 'button';
  revBtn.className = 'revert-btn';
  revBtn.textContent = '↺';
  revBtn.title = L('common.revert_to', { val: wasOn ? L('design.talent.on') : L('design.talent.off') });
  revBtn.onclick = (e) => {
    e.stopPropagation();
    holderObj.talents = holderObj.talents.filter(x => x?.id !== talentSpec.id);
    if (wasOn && initObj) holderObj.talents.push(structuredClone(initObj));
    notifyDataChanged();
  };
  wrap.append(revBtn, btn);
  return wrap;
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
  const heroHintSpan = document.createElement('span');
  heroHintSpan.style.cssText = 'font-size:0.84em; color:#89dceb;';
  heroHintSpan.textContent = L('design.hero_modal.hint', { name: getHeroineName(hKey) });
  topBar.appendChild(heroHintSpan);

  const btnGroup = document.createElement('div');
  btnGroup.style.cssText = 'display:flex; gap:6px; flex-wrap:wrap;';

  const bpBtn = document.createElement('button');
  bpBtn.type = 'button';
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
  jumpAllBtn.type = 'button';
  jumpAllBtn.className = 'small-btn secondary';
  jumpAllBtn.textContent = L('design.hero_modal.btn_all');
  jumpAllBtn.onclick = () => {
    if (typeof closeAllModals === 'function') closeAllModals();
    else closeModal();
    switchSection('design', 'hero_matrix');
  };
  btnGroup.appendChild(jumpAllBtn);

  topBar.appendChild(btnGroup);
  body.appendChild(topBar);

  const grid = document.createElement('div');
  grid.className = 'grid modal-grid-2';

  const traitRows = [
    [L('hero.field.fertility'), createPillGroup(hObj.self, "fertility", "fertility", null, ["heroines", hKey, "self", "fertility"]), L('hero.field.fertility.tip'), true, "self.fertility"],
    [L('hero.traits.sociability'), createPillGroup(hObj.traits, "sociability", "h_sociability", null, ["heroines", hKey, "traits", "sociability"]), null, true, "traits.sociability"],
    [L('hero.traits.chastity'), createPillGroup(hObj.traits, "chastity", "h_chastity", null, ["heroines", hKey, "traits", "chastity"]), null, true, "traits.chastity"],
    [L('hero.traits.fickleness'), createPillGroup(hObj.traits, "fickleness", "h_fickleness", null, ["heroines", hKey, "traits", "fickleness"]), null, true, "traits.fickleness"],
    [L('hero.traits.jealousy'), createPillGroup(hObj.traits, "jealousy", "h_jealousy", null, ["heroines", hKey, "traits", "jealousy"]), null, true, "traits.jealousy"],
    [L('hero.traits.initiative'), createPillGroup(hObj.traits, "initiative", "h_initiative", null, ["heroines", hKey, "traits", "initiative"]), null, true, "traits.initiative"],
    [L('hero.traits.sensitivity'), createPillGroup(hObj.traits, "sensitivity", "h_sensitivity", null, ["heroines", hKey, "traits", "sensitivity"]), null, true, "traits.sensitivity"],
    [L('hero.traits.loneliness'), createPillGroup(hObj.traits, "loneliness", "h_loneliness", null, ["heroines", hKey, "traits", "loneliness"]), null, true, "traits.loneliness"],
    [L('hero.traits.libido'), createPillGroup(hObj.traits, "libido", "h_libido", null, ["heroines", hKey, "traits", "libido"]), null, true, "traits.libido"],
    [L('hero.traits.shyness'), createPillGroup(hObj.traits, "shyness", "h_shyness", null, ["heroines", hKey, "traits", "shyness"]), null, true, "traits.shyness"]
  ];
  grid.appendChild(buildCard(L('design.hero_modal.card_traits', { name: getHeroineName(hKey, true) }), traitRows));

  const allInnateOrdered = getOrderedInnateHeroTalents();
  const servesSpec = allInnateOrdered.find(t => t.id === 'serves');
  const toggleInnateSpecs = allInnateOrdered.filter(t => t.id !== 'serves');
  const sensTalentSpecs = getHeroDesignSensTalents();
  // B4-BUG-02：單角設計彈窗與全女角設計總表一致，先天與開局敏感素質固定寫入 day: 0
  const talentCardRows = [
    [L('design.hero_modal.lbl_talents'), createScopedTalentPills(hObj, "talents", toggleInnateSpecs, ["heroines", hKey, "talents"], { defaultDay: 0 }), null, true, "talents"]
  ];
  if (servesSpec) {
    talentCardRows.push([
      servesSpec.label,
      createServesTargetSelect(hObj, hKey, servesSpec, { compact: false }),
      servesSpec.desc || null,
      false,
      "talents[serves].arg"
    ]);
  }
  if (sensTalentSpecs.length > 0) {
    talentCardRows.push([
      L('char.hero.parts_sens_lbl'),
      createScopedTalentPills(hObj, "talents", sensTalentSpecs, ["heroines", hKey, "talents"], { defaultDay: 0 }),
      L('char.hero.parts_tip'),
      true,
      "talents"
    ]);
  }
  const talentCard = buildCard(L('design.hero_modal.card_talents', { name: getHeroineName(hKey, true) }), talentCardRows);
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
  const manHintSpan = document.createElement('span');
  manHintSpan.style.cssText = 'font-size:0.84em; color:#89dceb;';
  manHintSpan.textContent = L('design.man_modal.hint', { name: m.name || mKey });
  topBar.appendChild(manHintSpan);

  const btnGroup = document.createElement('div');
  btnGroup.style.cssText = 'display:flex; gap:6px; flex-wrap:wrap;';

  const bpBtn = document.createElement('button');
  bpBtn.type = 'button';
  bpBtn.className = 'small-btn purple-btn';
  bpBtn.textContent = L('bp.btn_open_man_modal');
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
  jumpAllBtn.type = 'button';
  jumpAllBtn.className = 'small-btn secondary';
  jumpAllBtn.textContent = L('design.man_modal.btn_all');
  jumpAllBtn.onclick = () => {
    if (typeof closeAllModals === 'function') closeAllModals();
    else closeModal();
    switchSection('design', 'men_matrix');
  };
  btnGroup.appendChild(jumpAllBtn);

  topBar.appendChild(btnGroup);
  body.appendChild(topBar);

  const grid = document.createElement('div');
  grid.className = 'grid modal-grid-2';

  const baseRows = [
    [L('man.field.pattern'), createAxisPillGroup(m, "pattern", "pattern", ["men", mKey, "pattern"]), L('man.field.pattern.tip'), true, "pattern"],
    [L('man.field.power'), createPillGroup(m, "power", "power", null, ["men", mKey, "power"]), L('man.field.power.tip'), true, "power"],
    [L('man.field.size'), createPillGroup(m, "size", "size", null, ["men", mKey, "size"]), L('man.field.size.tip'), true, "size"],
    [L('man.field.cum_speed'), createPillGroup(m, "cum_speed", "cum_speed", null, ["men", mKey, "cum_speed"]), L('man.field.cum_speed.tip'), true, "cum_speed"],
    [L('stat.charm'), createInput(m, "charm", "number", null, null, false, ["men", mKey, "charm"]), null, false, "charm"],
    [L('stat.skill'), createInput(m, "skill", "number", null, null, false, ["men", mKey, "skill"]), null, false, "skill"],
    [L('stat.vitality'), createInput(m, "vitality", "number", null, null, false, ["men", mKey, "vitality"]), null, false, "vitality"],
    [L('stat.stealth'), createInput(m, "stealth", "number", null, null, false, ["men", mKey, "stealth"]), null, false, "stealth"]
  ];
  grid.appendChild(buildCard(L('design.man_modal.card_base', { name: m.name || mKey }), baseRows));

  const talentPool = getMenTalentsWithDetected([m]);
  const axesRows = [
    [L('man.axes.taste_trait'), createAxisPillGroup(m.axes, "taste_trait", "m_taste_trait", ["men", mKey, "axes", "taste_trait"]), L('man.axes.taste_trait.tip'), true, "axes.taste_trait"],
    [L('man.axes.taste_scene'), createAxisPillGroup(m.axes, "taste_scene", "m_taste_scene", ["men", mKey, "axes", "taste_scene"]), L('man.axes.taste_scene.tip'), true, "axes.taste_scene"],
    ...(typeof buildManTastePreviewEl === 'function' ? [[L('design.man_modal.lbl_taste_preview'), buildManTastePreviewEl(m.axes), L('design.man_modal.tip_taste_preview'), true]] : []),
    [L('man.axes.approach'), createAxisPillGroup(m.axes, "approach", "m_approach", ["men", mKey, "axes", "approach"]), L('man.axes.approach.tip'), true, "axes.approach"],
    [L('man.axes.keep'), createAxisPillGroup(m.axes, "keep", "m_keep", ["men", mKey, "axes", "keep"]), L('man.axes.keep.tip'), true, "axes.keep"],
    [L('man.axes.stance'), createAxisPillGroup(m.axes, "stance", "m_stance", ["men", mKey, "axes", "stance"]), L('man.axes.stance.tip'), true, "axes.stance"],
    [L('man.axes.roughness'), createAxisPillGroup(m.axes, "roughness", "roughness", ["men", mKey, "axes", "roughness"]), L('man.axes.roughness.tip'), true, "axes.roughness"],
    [L('man.flag.natural_ntr'), createInput(m, "natural_ntr", "boolean", null, null, false, ["men", mKey, "natural_ntr"]), L('man.flag.natural_ntr.tip'), false, "natural_ntr"],
    [L('design.man_modal.lbl_talents'), createArrayTogglePills(m, "talents", talentPool, ["men", mKey, "talents"], true), null, true, "talents"]
  ];
  grid.appendChild(buildCard(L('design.man_modal.card_axes_v14'), axesRows));

  body.appendChild(grid);
}

// ==========================================
// 全角色橫向對比總表（主分頁 3）
// ==========================================
function renderMenCompareMatrix(area) {
  const manKeys = getActiveManKeys();
  const manageBtn = (typeof createManManageBarBtn === 'function')
    ? createManManageBarBtn()
    : ((typeof createManManageGearBtn === 'function') ? createManManageGearBtn() : null);

  if (manKeys.length === 0) {
    const emptyCard = document.createElement('div');
    emptyCard.className = 'card men-matrix-empty-row';
    const msg = document.createElement('div');
    msg.style.color = 'var(--text-sub)';
    msg.textContent = L('design.men_matrix.empty');
    emptyCard.appendChild(msg);
    if (manageBtn) emptyCard.appendChild(manageBtn);
    area.appendChild(emptyCard);
    return;
  }

  // 方案 1：緊貼房客表上方的固定控制列（不隨表格橫捲裁切，零水平佔寬）
  const topBar = document.createElement('div');
  topBar.className = 'men-matrix-topbar';

  const hintDiv = document.createElement('div');
  hintDiv.className = 'men-matrix-topbar-hint';
  hintDiv.innerHTML = L('design.men_matrix.hint');

  const topActions = document.createElement('div');
  topActions.className = 'men-matrix-topbar-actions';
  if (manageBtn) topActions.appendChild(manageBtn);

  topBar.append(hintDiv, topActions);
  area.appendChild(topBar);

  const wrap = document.createElement('div');
  wrap.className = 'compare-wrap';

  const tbl = document.createElement('table');
  tbl.className = `compare-table${manKeys.length <= 3 ? ' is-few-cols' : ''}`;

  const thead = document.createElement('thead');
  const hRow = document.createElement('tr');
  hRow.innerHTML = `<th>${L('design.men_matrix.th_item')}</th>`;
  manKeys.forEach(mKey => {
    const man = saveData.men[mKey];
    const th = document.createElement('th');
    const linkDiv = document.createElement('div');
    linkDiv.style.cssText = 'display:flex; justify-content:center; align-items:center; gap:6px; margin-bottom:4px; flex-wrap:wrap;';
    const manLink = document.createElement('span');
    manLink.className = 'char-link';
    manLink.title = L('design.jump_char_tip');
    manLink.textContent = `${mKey} ↗`;
    manLink.onclick = () => jumpToCharacter(`man:${mKey}`);
    linkDiv.appendChild(manLink);

    const bpBtn = document.createElement('button');
    bpBtn.type = 'button';
    bpBtn.className = 'small-btn secondary';
    bpBtn.style.cssText = 'padding:2px 6px; font-size:0.78em;';
    bpBtn.textContent = L('bp.btn_open_man_modal');
    bpBtn.onclick = () => openBlueprintModal({
      type: 'man',
      title: L('bp.man_modal_title', { name: man.name || mKey }),
      hint: L('bp.man_modal_hint', { name: man.name || mKey }),
      targetObj: man,
      targetKey: mKey,
      isRecruit: false
    });
    linkDiv.appendChild(bpBtn);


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

  addSectionRow(L('design.men_matrix.sec_base'));
  addCompareRow(L('man.field.pattern'), (m, k) => createAxisPillGroup(m, "pattern", "pattern", ["men", k, "pattern"]), L('man.field.pattern.tip'), "pattern");
  addCompareRow(L('man.field.power'), (m, k) => createPillGroup(m, "power", "power", null, ["men", k, "power"]), L('man.field.power.tip'), "power");

  addCompareRow(L('design.men_matrix.row_stats'), (m, k) => {
    const box = document.createElement('div');
    box.className = 'mini-stats';
    [
      [L('stat.charm'), 'charm'],
      [L('stat.skill'), 'skill'],
      [L('stat.vitality'), 'vitality'],
      [L('stat.stealth'), 'stealth']
    ].forEach(([lbl, prop]) => {
      const curVal = Number(m[prop] ?? 0);
      const initVal = getInitialByPath(['men', k, prop]);
      const isChanged = initVal !== undefined && curVal !== Number(initVal);

      const item = document.createElement('div');
      item.className = `mini-stat-box${isChanged ? ' is-changed' : ''}`;
      item.dataset.path = `men.${k}.${prop}`;
      item.title = L('common.param_prefix', { param: prop });

      const lblSpan = document.createElement('span');
      lblSpan.textContent = lbl;
      item.appendChild(lblSpan);

      const ctrlRow = document.createElement('div');
      ctrlRow.className = 'ctrl-wrap';
      ctrlRow.style.cssText = 'justify-content:center; gap:3px; width:100%;';

      if (isChanged) {
        const revBtn = document.createElement('button');
        revBtn.type = 'button';
        revBtn.className = 'revert-btn';
        revBtn.textContent = '↺';
        revBtn.title = L('common.revert_to', { val: initVal });
        revBtn.onclick = (e) => {
          e.stopPropagation();
          m[prop] = Number(initVal);
          notifyDataChanged();
        };
        ctrlRow.appendChild(revBtn);
      }

      const inp = document.createElement('input');
      inp.type = 'number';
      inp.value = curVal;
      if (isChanged) inp.classList.add('is-changed');
      inp.onchange = (e) => { m[prop] = Number(e.target.value); notifyDataChanged(); };
      ctrlRow.appendChild(inp);

      item.appendChild(ctrlRow);
      box.appendChild(item);
    });
    return box;
  });

  addCompareRow(L('man.field.size'), (m, k) => createPillGroup(m, "size", "size", null, ["men", k, "size"]), L('man.field.size.tip'), "size");
  addCompareRow(L('man.field.cum_speed'), (m, k) => createPillGroup(m, "cum_speed", "cum_speed", null, ["men", k, "cum_speed"]), L('man.field.cum_speed.tip'), "cum_speed");

  addSectionRow(L('design.men_matrix.sec_axes_v14'));
  addCompareRow(L('man.axes.taste_trait'), (m, k) => createAxisPillGroup(m.axes || (m.axes = {}), "taste_trait", "m_taste_trait", ["men", k, "axes", "taste_trait"]), L('man.axes.taste_trait.tip'), "axes.taste_trait");
  addCompareRow(L('man.axes.taste_scene'), (m, k) => createAxisPillGroup(m.axes || (m.axes = {}), "taste_scene", "m_taste_scene", ["men", k, "axes", "taste_scene"]), L('man.axes.taste_scene.tip'), "axes.taste_scene");
  if (typeof buildManTastePreviewEl === 'function') {
    addCompareRow(L('design.man_modal.lbl_taste_preview'), (m) => buildManTastePreviewEl(m.axes || {}, { compact: true }), L('design.man_modal.tip_taste_preview'));
  }
  addCompareRow(L('man.axes.approach'), (m, k) => createAxisPillGroup(m.axes || (m.axes = {}), "approach", "m_approach", ["men", k, "axes", "approach"]), L('man.axes.approach.tip'), "axes.approach");
  addCompareRow(L('man.axes.keep'), (m, k) => createAxisPillGroup(m.axes || (m.axes = {}), "keep", "m_keep", ["men", k, "axes", "keep"]), L('man.axes.keep.tip'), "axes.keep");
  addCompareRow(L('man.axes.stance'), (m, k) => createAxisPillGroup(m.axes || (m.axes = {}), "stance", "m_stance", ["men", k, "axes", "stance"]), L('man.axes.stance.tip'), "axes.stance");
  addCompareRow(L('man.axes.roughness'), (m, k) => createAxisPillGroup(m.axes || (m.axes = {}), "roughness", "roughness", ["men", k, "axes", "roughness"]), L('man.axes.roughness.tip'), "axes.roughness");
  addCompareRow(L('man.flag.natural_ntr'), (m, k) => {
    const wrapBox = document.createElement('div');
    wrapBox.style.cssText = 'display:inline-flex; justify-content:center; align-items:center;';
    wrapBox.appendChild(createInput(m, "natural_ntr", "boolean", null, null, false, ["men", k, "natural_ntr"]));
    return wrapBox;
  }, L('man.flag.natural_ntr.tip'), "natural_ntr");

  addSectionRow(L('design.men_matrix.sec_talents'));
  const matrixTalents = getMenTalentsWithDetected(manKeys.map(k => saveData.men[k]));
  matrixTalents.forEach(t => {
    addCompareRow(t.label, (m, k) => createMatrixTalentToggle(m, t, ["men", k, "talents"]), t.desc, t.id);
  });

  tbl.appendChild(tbody);
  wrap.appendChild(tbl);
  area.appendChild(wrap);
  attachCompareScrollControls(area, wrap, topActions);
}

// 女角個性設計表：10 項固定維度定義（受孕難易度 ＋ 9 大個性維度）
const HERO_TRAIT_SPECS = [
  { id: 'fertility',   section: 'self',   prop: 'fertility',   optionKey: 'fertility',     labelKey: 'hero.field.fertility',    tipKey: 'hero.field.fertility.tip', paramKey: 'self.fertility' },
  { id: 'sociability', section: 'traits', prop: 'sociability', optionKey: 'h_sociability', labelKey: 'hero.traits.sociability', tipKey: '',                         paramKey: 'traits.sociability' },
  { id: 'chastity',    section: 'traits', prop: 'chastity',    optionKey: 'h_chastity',    labelKey: 'hero.traits.chastity',    tipKey: '',                         paramKey: 'traits.chastity' },
  { id: 'fickleness',  section: 'traits', prop: 'fickleness',  optionKey: 'h_fickleness',  labelKey: 'hero.traits.fickleness',  tipKey: '',                         paramKey: 'traits.fickleness' },
  { id: 'jealousy',    section: 'traits', prop: 'jealousy',    optionKey: 'h_jealousy',    labelKey: 'hero.traits.jealousy',    tipKey: '',                         paramKey: 'traits.jealousy' },
  { id: 'initiative',  section: 'traits', prop: 'initiative',  optionKey: 'h_initiative',  labelKey: 'hero.traits.initiative',  tipKey: '',                         paramKey: 'traits.initiative' },
  { id: 'sensitivity', section: 'traits', prop: 'sensitivity', optionKey: 'h_sensitivity', labelKey: 'hero.traits.sensitivity', tipKey: '',                         paramKey: 'traits.sensitivity' },
  { id: 'loneliness',  section: 'traits', prop: 'loneliness',  optionKey: 'h_loneliness',  labelKey: 'hero.traits.loneliness',  tipKey: '',                         paramKey: 'traits.loneliness' },
  { id: 'libido',      section: 'traits', prop: 'libido',      optionKey: 'h_libido',      labelKey: 'hero.traits.libido',      tipKey: '',                         paramKey: 'traits.libido' },
  { id: 'shyness',     section: 'traits', prop: 'shyness',     optionKey: 'h_shyness',     labelKey: 'hero.traits.shyness',     tipKey: '',                         paramKey: 'traits.shyness' }
];

let heroMatrixSortState = { stack: [], saveRef: null };
if (typeof registerSessionResetHook === 'function') {
  registerSessionResetHook(() => {
    heroMatrixSortState = { stack: [], saveRef: null };
  });
}

function toggleHeroMatrixSort(colId) {
  if (heroMatrixSortState.saveRef !== saveData) {
    heroMatrixSortState = { stack: [], saveRef: saveData };
  }
  const stack = heroMatrixSortState.stack;
  if (stack.length > 0 && stack[0].col === colId) {
    if (stack[0].dir === 'desc') {
      stack[0].dir = 'asc';
    } else {
      stack.shift();
    }
  } else {
    heroMatrixSortState.stack = [
      { col: colId, dir: 'desc' },
      ...stack.filter(item => item.col !== colId)
    ];
  }
  renderEditor();
}

function removeHeroMatrixSortCol(colId) {
  heroMatrixSortState.stack = heroMatrixSortState.stack.filter(item => item.col !== colId);
  renderEditor();
}

function getHeroMatrixSortInfo(colId) {
  const idx = heroMatrixSortState.stack.findIndex(item => item.col === colId);
  if (idx < 0) return null;
  return { rank: idx + 1, dir: heroMatrixSortState.stack[idx].dir };
}

function getHeroMatrixSortColLabel(colId, allDesignTalents) {
  if (colId.startsWith('talent:')) {
    const tId = colId.slice(7);
    const tSpec = allDesignTalents.find(t => t.id === tId);
    return tSpec ? tSpec.label : tId;
  }
  const spec = HERO_TRAIT_SPECS.find(s => s.id === colId);
  return spec ? L(spec.labelKey) : colId;
}

function getHeroTraitRank(hObj, spec) {
  const holder = spec.section === 'self' ? hObj?.self : hObj?.traits;
  const val = holder?.[spec.prop];
  const opts = PILL_OPTIONS[spec.optionKey] || [];
  const idx = opts.findIndex(o => o.val === val);
  return idx >= 0 ? idx : -1;
}

function getHeroMatrixSortVal(hObj, colId) {
  if (colId.startsWith('talent:')) {
    const tId = colId.slice(7);
    return Array.isArray(hObj?.talents) && hObj.talents.some(x => x?.id === tId) ? 1 : 0;
  }
  const spec = HERO_TRAIT_SPECS.find(s => s.id === colId);
  return spec ? getHeroTraitRank(hObj, spec) : -1;
}

function getHeroTraitToneIdx(idx, total) {
  if (idx < 0 || total <= 1) return 2;
  if (idx === 0) return 0;
  if (idx === total - 1) return 4;
  const ratio = idx / (total - 1);
  if (ratio < 0.45) return 1;
  if (ratio <= 0.55) return 2;
  return 3;
}

function createHeroTraitScaleCell(hObj, hKey, spec) {
  if (!hObj.traits) hObj.traits = {};
  if (!hObj.self) hObj.self = {};
  const holder = spec.section === 'self' ? hObj.self : hObj.traits;
  const initPath = ['heroines', hKey, spec.section, spec.prop];
  const opts = PILL_OPTIONS[spec.optionKey] || [];
  const curVal = holder[spec.prop];
  const initVal = getInitialByPath(initPath);
  const curIdx = opts.findIndex(o => o.val === curVal);
  const curOpt = curIdx >= 0 ? opts[curIdx] : null;
  const total = opts.length;

  const cell = document.createElement('div');
  cell.className = 'trait-scale-cell';
  cell.dataset.path = initPath.join('.');

  // 上半部：單行等分有序刻度條（永不折行，點擊任一格即切換）
  const bar = document.createElement('div');
  bar.className = 'trait-scale-bar';
  bar.style.gridTemplateColumns = `repeat(${Math.max(1, total)}, minmax(0, 1fr))`;

  opts.forEach((opt, idx) => {
    const seg = document.createElement('button');
    seg.type = 'button';
    const toneIdx = getHeroTraitToneIdx(idx, total);
    const isActive = idx === curIdx;
    seg.className = `trait-scale-seg tone-${toneIdx}${isActive ? ' is-active' : ''}`;
    const descPart = opt.desc ? `：${opt.desc}` : '';
    seg.title = `[${idx + 1}/${total}] ${opt.label}${descPart}`;
    seg.setAttribute('aria-label', `${opt.label} (${idx + 1}/${total})`);
    seg.onclick = () => {
      if (holder[spec.prop] === opt.val) return;
      holder[spec.prop] = opt.val;
      notifyDataChanged();
    };
    bar.appendChild(seg);
  });
  cell.appendChild(bar);

  // 下半部：精簡當前選中字樣（若有變動於左側附 ↺ 復原鈕）
  const foot = document.createElement('div');
  foot.className = 'trait-scale-foot';

  if (initVal !== undefined && curVal !== initVal) {
    const initOpt = opts.find(o => o.val === initVal);
    const revBtn = document.createElement('button');
    revBtn.type = 'button';
    revBtn.className = 'revert-btn trait-scale-rev';
    revBtn.textContent = '↺';
    revBtn.title = L('common.revert_to', { val: initOpt ? initOpt.label : initVal });
    revBtn.onclick = (e) => {
      e.stopPropagation();
      holder[spec.prop] = structuredClone(initVal);
      notifyDataChanged();
    };
    foot.appendChild(revBtn);
  }

  const valSpan = document.createElement('span');
  if (curOpt) {
    const curTone = getHeroTraitToneIdx(curIdx, total);
    valSpan.className = `trait-scale-val tone-${curTone}`;
    valSpan.textContent = curOpt.label;
    valSpan.title = curOpt.desc ? `${curOpt.label}：${curOpt.desc}` : curOpt.label;
  } else {
    valSpan.className = 'trait-scale-val is-raw';
    valSpan.textContent = curVal !== undefined && curVal !== '' ? L('common.raw_val', { val: curVal }) : L('common.none');
  }
  foot.appendChild(valSpan);
  cell.appendChild(foot);

  return cell;
}

function createServesTargetSelect(hObj, hKey, talentSpec, { compact = false } = {}) {
  if (!Array.isArray(hObj.talents)) hObj.talents = [];
  const curObj = hObj.talents.find(x => x?.id === 'serves');
  const hasServes = Boolean(curObj);
  const curArg = hasServes ? String(curObj.arg || '') : '';

  const initTalents = getInitialByPath(['heroines', hKey, 'talents']) || [];
  const initObj = Array.isArray(initTalents) ? initTalents.find(x => x?.id === 'serves') : null;
  const initHas = Boolean(initObj);
  const initArg = initHas ? String(initObj.arg || '') : '';
  const isChanged = (hasServes !== initHas) || (curArg !== initArg);

  const sel = document.createElement('select');
  sel.dataset.path = `heroines.${hKey}.talents.serves`;
  if (compact) {
    sel.className = `talent-serves-select${hasServes ? ' active' : ''}${isChanged ? ' is-changed' : ''}`;
  } else if (hasServes) {
    sel.className = 'talent-serves-modal-select active';
  } else {
    sel.className = 'talent-serves-modal-select';
  }

  const optNone = document.createElement('option');
  optNone.value = '';
  optNone.textContent = L('common.none');
  if (!hasServes) optNone.selected = true;
  sel.appendChild(optNone);

  // B4-BUG-10：異常空 arg 使用哨兵值 __raw_empty__，確保切換回「無 ("")」必定觸發 onchange 清除
  const RAW_EMPTY_SENTINEL = '__raw_empty__';
  const heroChoices = getAllHeroineKeys().filter(k => k !== hKey);
  if (hasServes && (!curArg || !heroChoices.includes(curArg))) {
    const rawOpt = document.createElement('option');
    rawOpt.value = curArg ? curArg : RAW_EMPTY_SENTINEL;
    rawOpt.textContent = curArg ? L('common.raw_val', { val: curArg }) : L('common.raw_val', { val: '(empty)' });
    rawOpt.selected = true;
    sel.appendChild(rawOpt);
  }

  heroChoices.forEach(targetKey => {
    const o = document.createElement('option');
    o.value = targetKey;
    o.textContent = getHeroineName(targetKey, true);
    if (hasServes && curArg === targetKey) o.selected = true;
    sel.appendChild(o);
  });

  const dispLabel = (hasServes && curArg && typeof formatTalentDisplayLabel === 'function')
    ? formatTalentDisplayLabel(curObj, talentSpec.label)
    : `${talentSpec.label}（${L('common.none')}）`;
  const descPart = talentSpec.desc ? `：${talentSpec.desc}` : '';
  const chgPart = isChanged ? ` ${L('design.hero_matrix.talent_changed_tip')}` : '';
  sel.title = `${getHeroineName(hKey, true)}｜${dispLabel}${descPart}${chgPart}`;

  sel.onchange = (e) => {
    const nextVal = e.target.value;
    if (nextVal === RAW_EMPTY_SENTINEL) return;
    if (!nextVal) {
      hObj.talents = hObj.talents.filter(x => x?.id !== 'serves');
    } else {
      const existing = hObj.talents.find(x => x?.id === 'serves');
      if (existing) {
        existing.arg = nextVal;
      } else {
        hObj.talents.push({ arg: nextVal, day: 0, id: 'serves' });
      }
    }
    notifyDataChanged();
  };

  if (compact) return sel;

  const wrap = document.createElement('div');
  wrap.className = 'ctrl-wrap';
  if (isChanged) {
    const revBtn = document.createElement('button');
    revBtn.type = 'button';
    revBtn.className = 'revert-btn';
    const initDisp = initHas ? (initArg ? getHeroineName(initArg, true) : L('common.none')) : L('common.none');
    revBtn.title = L('common.revert_to', { val: initDisp });
    revBtn.textContent = '↺';
    revBtn.onclick = () => {
      hObj.talents = hObj.talents.filter(x => x?.id !== 'serves');
      if (initHas) hObj.talents.push(structuredClone(initObj));
      notifyDataChanged();
    };
    wrap.appendChild(revBtn);
  }
  wrap.appendChild(sel);
  return wrap;
}

function createCompactHeroTalentCell(hObj, hKey, talentSpec, isSens = false) {
  if (!Array.isArray(hObj.talents)) hObj.talents = [];
  const curObj = hObj.talents.find(x => x?.id === talentSpec.id);
  const isOn = Boolean(curObj);
  const initTalents = getInitialByPath(['heroines', hKey, 'talents']) || [];
  const initObj = Array.isArray(initTalents) ? initTalents.find(x => x?.id === talentSpec.id) : null;
  const wasOn = Boolean(initObj);
  const isChanged = isOn !== wasOn;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = `talent-dot-btn${isOn ? ' active' : ''}${isSens ? ' is-sens' : ''}${isChanged ? ' is-changed' : ''}`;
  btn.textContent = isOn ? '✓' : '·';
  btn.dataset.path = `heroines.${hKey}.talents.${talentSpec.id}`;

  const dispLabel = (curObj?.arg && typeof formatTalentDisplayLabel === 'function')
    ? formatTalentDisplayLabel(curObj, talentSpec.label)
    : talentSpec.label;
  const descPart = talentSpec.desc ? `：${talentSpec.desc}` : '';
  const chgPart = isChanged ? ` ${L('design.hero_matrix.talent_changed_tip')}` : '';
  btn.title = `${getHeroineName(hKey, true)}｜${dispLabel}${descPart}${chgPart}`;

  btn.onclick = () => {
    if (isOn) {
      hObj.talents = hObj.talents.filter(x => x?.id !== talentSpec.id);
    } else {
      const nextArg = (initObj && initObj.arg)
        ? initObj.arg
        : (typeof getDefaultTalentArg === 'function' ? getDefaultTalentArg(talentSpec.id, hKey) : '');
      hObj.talents.push({ arg: nextArg, day: 0, id: talentSpec.id });
    }
    notifyDataChanged();
  };
  return btn;
}

function renderHeroCompareMatrix(area) {
  if (heroMatrixSortState.saveRef !== saveData) {
    heroMatrixSortState = { stack: [], saveRef: saveData };
  }

  const baseKeys = getAllHeroineKeys();
  const baseIdxMap = new Map(baseKeys.map((k, idx) => [k, idx]));
  const innateTalents = getOrderedInnateHeroTalents();
  const sensTalents = getHeroDesignSensTalents();
  const allDesignTalents = [...innateTalents, ...sensTalents];
  const ecchiSet = new Set(HERO_INNATE_ECCHI_ORDER);
  const sensSet = new Set(HERO_DESIGN_SENS_ORDER);
  const firstEcchiId = innateTalents.find(t => ecchiSet.has(t.id))?.id || null;
  const firstSensId = sensTalents[0]?.id || null;

  // 多鍵穩定排序鏈：依最近點擊為主排序，先前點擊自動保留為次級平手排序依據
  const sortStack = heroMatrixSortState.stack;
  const hKeys = [...baseKeys];
  if (sortStack.length > 0) {
    hKeys.sort((a, b) => {
      const ha = saveData.heroines?.[a];
      const hb = saveData.heroines?.[b];
      for (let i = 0; i < sortStack.length; i++) {
        const { col, dir } = sortStack[i];
        const va = getHeroMatrixSortVal(ha, col);
        const vb = getHeroMatrixSortVal(hb, col);
        if (va !== vb) {
          return (va - vb) * (dir === 'desc' ? -1 : 1);
        }
      }
      return (baseIdxMap.get(a) ?? 0) - (baseIdxMap.get(b) ?? 0);
    });
  }

  const sortTip = L('design.hero_matrix.sort_tip');
  const fullModalTip = L('design.hero_matrix.btn_full_modal_tip');

  // --- 表 1 頂部控制列（標題提示 ＋ 多層排序鏈膠囊 ＋ 還原排序鈕 ＋ 捲動控制） ---
  const topBar = document.createElement('div');
  topBar.className = 'men-matrix-topbar';

  const hintDiv = document.createElement('div');
  hintDiv.className = 'men-matrix-topbar-hint';
  hintDiv.innerHTML = `<strong style="color:var(--accent-peach); margin-right:8px;">${L('design.hero_matrix.title_traits')}</strong>${L('design.hero_matrix.hint_scale')}`;

  const topActions = document.createElement('div');
  topActions.className = 'men-matrix-topbar-actions';

  const appendSortControls = (slot) => {
    if (sortStack.length === 0) return;
    const chainWrap = document.createElement('div');
    chainWrap.className = 'hero-sort-chain';
    sortStack.forEach((item, idx) => {
      const chip = document.createElement('span');
      chip.className = `hero-sort-chip${idx === 0 ? ' is-primary' : ''}`;
      const lbl = getHeroMatrixSortColLabel(item.col, allDesignTalents);
      const arrow = item.dir === 'desc' ? '▼' : '▲';
      const txt = document.createElement('span');
      txt.textContent = `${idx + 1}. ${lbl}${arrow}`;
      txt.style.cursor = 'pointer';
      txt.onclick = () => toggleHeroMatrixSort(item.col);
      chip.appendChild(txt);

      const xBtn = document.createElement('button');
      xBtn.type = 'button';
      xBtn.className = 'hero-sort-chip-x';
      xBtn.textContent = '×';
      xBtn.onclick = (e) => {
        e.stopPropagation();
        removeHeroMatrixSortCol(item.col);
      };
      chip.appendChild(xBtn);
      chainWrap.appendChild(chip);
    });
    slot.appendChild(chainWrap);

    const resetSortBtn = document.createElement('button');
    resetSortBtn.type = 'button';
    resetSortBtn.className = 'small-btn info-btn';
    resetSortBtn.textContent = L('design.hero_matrix.btn_reset_sort');
    resetSortBtn.onclick = () => {
      heroMatrixSortState = { stack: [], saveRef: saveData };
      renderEditor();
    };
    slot.appendChild(resetSortBtn);
  };

  appendSortControls(topActions);

  topBar.append(hintDiv, topActions);
  area.appendChild(topBar);

  // =========================================================
  // 表 1：12 列女角 × 10 欄個性（行列轉置 ＋ 單行有序刻度條，無兩端提示）
  // =========================================================
  const wrapTraits = document.createElement('div');
  wrapTraits.className = 'compare-wrap hero-scale-wrap';

  const tblTraits = document.createElement('table');
  tblTraits.className = 'compare-table hero-scale-table';

  const thead1 = document.createElement('thead');
  const trHead1 = document.createElement('tr');
  const thCorner1 = document.createElement('th');
  thCorner1.textContent = L('design.hero_matrix.th_hero_traits');
  trHead1.appendChild(thCorner1);

  HERO_TRAIT_SPECS.forEach(spec => {
    const th = document.createElement('th');
    const sortInfo = getHeroMatrixSortInfo(spec.id);
    const sortCls = sortInfo ? (sortInfo.rank === 1 ? ' is-sorted is-sort-primary' : ' is-sorted is-sort-secondary') : '';
    th.className = `is-sortable${sortCls}`;
    const labelText = L(spec.labelKey);
    const tipParts = [
      spec.tipKey ? L(spec.tipKey) : '',
      L('common.param_prefix', { param: spec.paramKey }),
      sortTip
    ].filter(Boolean);
    th.title = tipParts.join('｜');

    const lblSpan = document.createElement('span');
    lblSpan.textContent = labelText;
    th.appendChild(lblSpan);

    if (sortInfo) {
      const ind = document.createElement('span');
      ind.className = `sort-ind${sortInfo.rank > 1 ? ' is-sub' : ''}`;
      const arrow = sortInfo.dir === 'desc' ? '▼' : '▲';
      ind.textContent = sortStack.length > 1 ? ` ${arrow}${sortInfo.rank}` : ` ${arrow}`;
      th.appendChild(ind);
    }

    th.onclick = () => toggleHeroMatrixSort(spec.id);
    trHead1.appendChild(th);
  });
  thead1.appendChild(trHead1);
  tblTraits.appendChild(thead1);

  const tbody1 = document.createElement('tbody');
  hKeys.forEach(k => {
    const hObj = saveData.heroines[k];
    if (!hObj) return;
    const tr = document.createElement('tr');

    const tdHero = document.createElement('td');
    tdHero.className = 'hero-row-cell';
    const rowHead = document.createElement('div');
    rowHead.className = 'hero-row-head';

    const colorCls = (typeof getHeroColorClass === 'function') ? getHeroColorClass(k) : '';
    const link = document.createElement('span');
    link.className = `char-link ${colorCls}`.trim();
    link.title = L('design.jump_char_tip');
    link.textContent = `🎀 ${getHeroineName(k, true)}`;
    link.onclick = () => jumpToCharacter(`hero:${k}`);
    rowHead.appendChild(link);

    const btns = document.createElement('span');
    btns.className = 'hero-row-btns';

    const modalBtn = document.createElement('button');
    modalBtn.type = 'button';
    modalBtn.className = 'small-btn secondary hero-mini-btn';
    modalBtn.textContent = '🎛️';
    modalBtn.title = fullModalTip;
    modalBtn.onclick = () => openModal(
      L('char.hero.design_modal_title', { name: getHeroineName(k) }),
      (b) => renderSingleHeroineDesignModal(b, k)
    );
    btns.appendChild(modalBtn);

    const bpBtn = document.createElement('button');
    bpBtn.type = 'button';
    bpBtn.className = 'small-btn secondary hero-mini-btn';
    bpBtn.textContent = '📋';
    bpBtn.title = L('bp.hero_modal_title', { name: getHeroineName(k) });
    bpBtn.onclick = () => openBlueprintModal({
      type: 'hero',
      title: L('bp.hero_modal_title', { name: getHeroineName(k) }),
      hint: L('bp.hero_modal_hint', { name: getHeroineName(k, true) }),
      targetObj: hObj,
      heroKey: k
    });
    btns.appendChild(bpBtn);

    rowHead.appendChild(btns);
    tdHero.appendChild(rowHead);
    tr.appendChild(tdHero);

    HERO_TRAIT_SPECS.forEach(spec => {
      const td = document.createElement('td');
      const sortInfo = getHeroMatrixSortInfo(spec.id);
      const colHi = sortInfo ? (sortInfo.rank === 1 ? ' is-col-sort-primary' : ' is-col-sort-secondary') : '';
      td.className = `hero-scale-td${colHi}`;
      td.appendChild(createHeroTraitScaleCell(hObj, k, spec));
      tr.appendChild(td);
    });

    tbody1.appendChild(tr);
  });
  tblTraits.appendChild(tbody1);
  wrapTraits.appendChild(tblTraits);
  area.appendChild(wrapTraits);
  attachCompareScrollControls(area, wrapTraits, topActions);

  // =========================================================
  // 表 2：12 列女角 × 先天素質＋敏感部位精簡點選矩陣（✓ / ·）
  // =========================================================
  const talentBar = document.createElement('div');
  talentBar.className = 'men-matrix-topbar hero-talent-topbar';

  const talentTitle = document.createElement('div');
  talentTitle.className = 'men-matrix-topbar-hint';
  talentTitle.innerHTML = `<strong style="color:var(--accent-blue);">${L('design.hero_matrix.sec_talents')}</strong>`;

  const talentActions = document.createElement('div');
  talentActions.className = 'men-matrix-topbar-actions';
  appendSortControls(talentActions);
  talentBar.append(talentTitle, talentActions);
  area.appendChild(talentBar);

  const wrapTalents = document.createElement('div');
  wrapTalents.className = 'compare-wrap hero-talent-wrap';

  const tblTalents = document.createElement('table');
  tblTalents.className = 'compare-table hero-talent-table';

  const thead2 = document.createElement('thead');
  const trHead2 = document.createElement('tr');
  const thCorner2 = document.createElement('th');
  thCorner2.textContent = L('design.hero_matrix.th_hero_talents');
  trHead2.appendChild(thCorner2);

  allDesignTalents.forEach(t => {
    const colKey = `talent:${t.id}`;
    const sortInfo = getHeroMatrixSortInfo(colKey);
    const sortCls = sortInfo ? (sortInfo.rank === 1 ? ' is-sorted is-sort-primary' : ' is-sorted is-sort-secondary') : '';
    const isEcchiStart = firstEcchiId && t.id === firstEcchiId;
    const isSens = sensSet.has(t.id);
    const isSensStart = firstSensId && t.id === firstSensId;

    const isServes = t.id === 'serves';
    const th = document.createElement('th');
    th.className = `is-sortable${sortCls}${isEcchiStart ? ' is-ecchi-start' : ''}${isSens ? ' is-sens-col' : ''}${isSensStart ? ' is-sens-start' : ''}${isServes ? ' is-serves-col' : ''}`;
    th.title = [t.desc, L('common.param_prefix', { param: t.id }), sortTip].filter(Boolean).join('｜');

    const lblSpan = document.createElement('span');
    lblSpan.textContent = t.label;
    th.appendChild(lblSpan);

    if (sortInfo) {
      const ind = document.createElement('span');
      ind.className = `sort-ind${sortInfo.rank > 1 ? ' is-sub' : ''}`;
      const arrow = sortInfo.dir === 'desc' ? '▼' : '▲';
      ind.textContent = sortStack.length > 1 ? ` ${arrow}${sortInfo.rank}` : ` ${arrow}`;
      th.appendChild(ind);
    }

    th.onclick = () => toggleHeroMatrixSort(colKey);
    trHead2.appendChild(th);
  });
  thead2.appendChild(trHead2);
  tblTalents.appendChild(thead2);

  const designTalentIdSet = new Set(allDesignTalents.map(t => t.id));
  const tbody2 = document.createElement('tbody');
  hKeys.forEach(k => {
    const hObj = saveData.heroines[k];
    if (!hObj) return;
    if (!Array.isArray(hObj.talents)) hObj.talents = [];
    const ownedCount = hObj.talents.filter(x => x?.id && designTalentIdSet.has(x.id)).length;

    const tr = document.createElement('tr');
    const tdHero = document.createElement('td');
    tdHero.className = 'hero-talent-name-cell';

    const rowWrap = document.createElement('div');
    rowWrap.className = 'hero-row-head';
    const colorCls = (typeof getHeroColorClass === 'function') ? getHeroColorClass(k) : '';
    const link = document.createElement('span');
    link.className = `char-link ${colorCls}`.trim();
    link.title = L('design.jump_char_tip');
    link.textContent = `🎀 ${getHeroineName(k, true)}`;
    link.onclick = () => jumpToCharacter(`hero:${k}`);
    rowWrap.appendChild(link);

    const cntBadge = document.createElement('span');
    cntBadge.className = `mini-tag${ownedCount > 0 ? ' info' : ''}`;
    cntBadge.style.cssText = 'padding:1px 5px; font-size:0.74em;';
    cntBadge.textContent = String(ownedCount);
    rowWrap.appendChild(cntBadge);

    tdHero.appendChild(rowWrap);
    tr.appendChild(tdHero);

    allDesignTalents.forEach(t => {
      const colKey = `talent:${t.id}`;
      const sortInfo = getHeroMatrixSortInfo(colKey);
      const colHi = sortInfo ? (sortInfo.rank === 1 ? ' is-col-sort-primary' : ' is-col-sort-secondary') : '';
      const isSens = sensSet.has(t.id);
      const td = document.createElement('td');
      const clsList = [];
      if (firstEcchiId && t.id === firstEcchiId) clsList.push('is-ecchi-start');
      if (firstSensId && t.id === firstSensId) clsList.push('is-sens-start');
      if (t.id === 'serves') clsList.push('is-serves-col');
      if (colHi) clsList.push(colHi.trim());
      if (clsList.length > 0) td.className = clsList.join(' ');
      if (t.id === 'serves') {
        td.appendChild(createServesTargetSelect(hObj, k, t, { compact: true }));
      } else {
        td.appendChild(createCompactHeroTalentCell(hObj, k, t, isSens));
      }
      tr.appendChild(td);
    });
    tbody2.appendChild(tr);
  });

  tblTalents.appendChild(tbody2);
  wrapTalents.appendChild(tblTalents);
  area.appendChild(wrapTalents);
  attachCompareScrollControls(area, wrapTalents, talentActions);
}
