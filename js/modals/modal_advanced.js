// === 共用彈窗：主角 / 女角 / 男角「進階與待驗證參數」 ===

let advHeroineSideActor = "pc";

function buildExperimentalBanner(text) {
  const div = document.createElement('div');
  div.className = 'hint';
  div.style.cssText = 'border-left:3px solid #f9e2af; color:#f9e2af; margin-bottom:12px;';
  div.innerHTML = L('modal.adv.banner_html', { text: text || L('modal.adv.banner_default') });
  return div;
}

// ------------------------------------------
// 1) 主角進階參數彈窗
// ------------------------------------------
function openPcAdvancedModal() {
  const pc = saveData?.pc;
  if (!pc) return;
  openModal(L('modal.adv.title', { name: pc.name || L('common.pc_default') }), renderPcAdvancedModal);
}

function renderPcAdvancedModal(body) {
  const pc = saveData.pc;
  if (!pc.exp_past) pc.exp_past = { count: 0, partners: 0 };
  if (!saveData.pack) saveData.pack = {};
  if (!saveData.pack.noncon) saveData.pack.noncon = { device: { owned: false, stage: 0, full: false }, hypno_cast: false };
  if (!saveData.pack.noncon.device) saveData.pack.noncon.device = { owned: false, stage: 0, full: false };

  body.appendChild(buildExperimentalBanner(L('modal.adv.pc_banner')));

  const grid = document.createElement('div');
  grid.className = 'grid';

  grid.appendChild(buildCard(L('modal.adv.pc_card_extra'), [
    [L('modal.adv.pc_build'), createInput(pc, 'build', 'text', null, null, false, ['pc', 'build']), L('modal.adv.pc_build_tip'), false, 'pc.build'],
    [L('modal.adv.pc_title'), createInput(pc, 'title', 'text', null, null, false, ['pc', 'title']), L('modal.adv.pc_title_tip'), false, 'pc.title'],
    [L('modal.adv.pc_skip_days'), createInput(pc, 'skip_days', 'number', null, null, false, ['pc', 'skip_days']), null, false, 'pc.skip_days'],
    [L('modal.adv.pc_companion'), createInput(pc, 'companion', 'text', null, null, false, ['pc', 'companion']), L('modal.adv.pc_companion_tip'), false, 'pc.companion'],
    [L('modal.adv.pc_companion_mode'), createInput(pc, 'companion_mode', 'text', null, null, false, ['pc', 'companion_mode']), null, false, 'pc.companion_mode'],
    [L('modal.adv.pc_exp_count'), createInput(pc.exp_past, 'count', 'number', null, null, false, ['pc', 'exp_past', 'count']), null, false, 'pc.exp_past.count'],
    [L('modal.adv.pc_exp_partners'), createInput(pc.exp_past, 'partners', 'number', null, null, false, ['pc', 'exp_past', 'partners']), null, false, 'pc.exp_past.partners']
  ]));

  const dev = saveData.pack.noncon.device;
  grid.appendChild(buildCard(L('modal.adv.pc_card_noncon'), [
    [L('modal.adv.pc_hypno_cast'), createInput(saveData.pack.noncon, 'hypno_cast', 'boolean', null, null, false, ['pack', 'noncon', 'hypno_cast']), null, false, 'pack.noncon.hypno_cast'],
    [L('modal.adv.pc_dev_owned'), createInput(dev, 'owned', 'boolean', null, null, false, ['pack', 'noncon', 'device', 'owned']), null, false, 'pack.noncon.device.owned'],
    [L('modal.adv.pc_dev_stage'), createInput(dev, 'stage', 'number', null, null, false, ['pack', 'noncon', 'device', 'stage']), null, false, 'pack.noncon.device.stage'],
    [L('modal.adv.pc_dev_full'), createInput(dev, 'full', 'boolean', null, null, false, ['pack', 'noncon', 'device', 'full']), null, false, 'pack.noncon.device.full']
  ]));

  body.appendChild(grid);
}

// ------------------------------------------
// 2) 女角進階參數彈窗
// ------------------------------------------
function openHeroineAdvancedModal(hKey) {
  const h = saveData?.heroines?.[hKey];
  if (!h) return;
  openModal(L('modal.adv.title', { name: getHeroineName(hKey, true) }), (b) => renderHeroineAdvancedModal(b, hKey));
}

function renderHeroineAdvancedModal(body, hKey) {
  const h = saveData.heroines[hKey];
  if (!h.self) h.self = {};
  if (!Array.isArray(h.favorites_known)) h.favorites_known = [];
  if (!h.pack) h.pack = {};
  if (!h.pack.noncon) h.pack.noncon = { hypno: false, sleep_drug: false, depth: 0 };

  body.appendChild(buildExperimentalBanner(L('modal.adv.hero_banner')));

  const grid = document.createElement('div');
  grid.className = 'grid';

  const favIds = (typeof HEROINE_FAVORITE_GIFTS !== 'undefined' && HEROINE_FAVORITE_GIFTS[hKey]) || [];
  const itemLabelMap = new Map(VERIFIED_ITEMS.map(i => [i.id, i.label]));
  const favSpecs = favIds.map(id => ({ id, label: itemLabelMap.get(id) || id }));
  h.favorites_known.forEach(id => {
    if (!favSpecs.some(s => s.id === id)) favSpecs.push({ id, label: L('common.raw_val', { val: id }) });
  });

  const clothingSelWrap = document.createElement('div');
  clothingSelWrap.className = 'ctrl-wrap';
  const cSel = document.createElement('select');
  [
    { v: 'normal', t: L('modal.adv.cloth_normal') },
    { v: 'underwear', t: L('modal.adv.cloth_underwear') },
    { v: 'nude', t: L('modal.adv.cloth_nude') }
  ].forEach(opt => {
    const o = document.createElement('option');
    o.value = opt.v; o.textContent = opt.t;
    if ((h.self.clothing || 'normal') === opt.v) o.selected = true;
    cSel.appendChild(o);
  });
  cSel.onchange = (e) => { h.self.clothing = e.target.value; notifyDataChanged(); };
  clothingSelWrap.appendChild(cSel);

  grid.appendChild(buildCard(L('modal.adv.hero_card_self', { name: getHeroineName(hKey, true) }), [
    [L('modal.adv.hero_fav_known'), createArrayTogglePills(h, 'favorites_known', favSpecs, ['heroines', hKey, 'favorites_known'], false), L('modal.adv.hero_fav_known_tip'), true, 'favorites_known'],
    [L('modal.adv.hero_clothing'), clothingSelWrap, null, false, 'self.clothing'],
    [L('modal.adv.hero_drunk_asleep'), createInput(h.self, 'drunk_asleep', 'boolean', null, null, false, ['heroines', hKey, 'self', 'drunk_asleep']), null, false, 'self.drunk_asleep'],
    [L('modal.adv.hero_met_today'), createInput(h.self, 'met_today', 'boolean', null, null, false, ['heroines', hKey, 'self', 'met_today']), null, false, 'self.met_today'],
    [L('modal.adv.hero_company_today'), createInput(h.self, 'company_today', 'boolean', null, null, false, ['heroines', hKey, 'self', 'company_today']), null, false, 'self.company_today'],
    [L('modal.adv.hero_resident_since'), createInput(h, 'resident_since', 'number', null, null, false, ['heroines', hKey, 'resident_since']), L('modal.adv.hero_resident_since_tip'), false, 'resident_since'],
    [L('modal.adv.hypno'), createInput(h.pack.noncon, 'hypno', 'boolean', null, null, false, ['heroines', hKey, 'pack', 'noncon', 'hypno']), null, false, 'pack.noncon.hypno'],
    [L('modal.adv.hypno_depth'), createInput(h.pack.noncon, 'depth', 'number', null, null, false, ['heroines', hKey, 'pack', 'noncon', 'depth']), null, false, 'pack.noncon.depth'],
    [L('modal.adv.sleep_drug'), createInput(h.pack.noncon, 'sleep_drug', 'boolean', null, null, false, ['heroines', hKey, 'pack', 'noncon', 'sleep_drug']), null, false, 'pack.noncon.sleep_drug']
  ]));

  const actorKeys = ['pc', ...Object.keys(saveData.men || {})].filter(k => h.sides?.[k]);
  if (!actorKeys.includes(advHeroineSideActor) && actorKeys.length > 0) advHeroineSideActor = actorKeys[0];

  const sideCard = document.createElement('div');
  sideCard.className = 'card';
  const sHead = document.createElement('h3');
  sHead.textContent = L('modal.adv.hero_card_sides');
  sideCard.appendChild(sHead);

  if (actorKeys.length === 0) {
    sideCard.innerHTML += `<div style="color:#7f849c;">${L('modal.adv.hero_sides_empty')}</div>`;
  } else {
    const pillBar = document.createElement('div');
    pillBar.className = 'pill-group';
    pillBar.style.marginBottom = '12px';
    actorKeys.forEach(aKey => {
      const p = document.createElement('span');
      p.className = `pill ${advHeroineSideActor === aKey ? 'selected' : ''}`;
      p.textContent = getShortActorLabel(aKey);
      p.onclick = () => {
        advHeroineSideActor = aKey;
        if (activeModalRenderer) activeModalRenderer();
      };
      pillBar.appendChild(p);
    });
    sideCard.appendChild(pillBar);

    const side = h.sides[advHeroineSideActor];
    const baseP = ['heroines', hKey, 'sides', advHeroineSideActor];
    const sideRows = [
      [L('modal.adv.side_date_count'), createInput(side, 'date_count', 'number', null, null, false, [...baseP, 'date_count']), null, 'date_count'],
      [L('modal.adv.side_together_count'), createInput(side, 'together_count', 'number', null, null, false, [...baseP, 'together_count']), null, 'together_count'],
      [L('modal.adv.side_jealous_days'), createInput(side, 'jealous_days', 'number', null, null, false, [...baseP, 'jealous_days']), null, 'jealous_days'],
      [L('modal.adv.side_atone_days'), createInput(side, 'atone_days', 'number', null, null, false, [...baseP, 'atone_days']), null, 'atone_days'],
      [L('modal.adv.side_low_mood_days'), createInput(side, 'low_mood_days', 'number', null, null, false, [...baseP, 'low_mood_days']), null, 'low_mood_days'],
      [L('modal.adv.side_mood_block_days'), createInput(side, 'mood_block_days', 'number', null, null, false, [...baseP, 'mood_block_days']), null, 'mood_block_days'],
      [L('modal.adv.side_assaults'), createInput(side, 'remembered_assaults', 'number', null, null, false, [...baseP, 'remembered_assaults']), L('modal.adv.side_clear_tip'), 'remembered_assaults'],
      [L('modal.adv.side_coercions'), createInput(side, 'remembered_coercions', 'number', null, null, false, [...baseP, 'remembered_coercions']), L('modal.adv.side_clear_tip'), 'remembered_coercions']
    ];
    sideRows.forEach(([lblText, ctrlEl, tip, paramKey]) => {
      const row = document.createElement('div');
      row.className = 'field';
      const lbl = document.createElement('label');
      lbl.textContent = lblText;
      lbl.title = [tip, L('common.param_prefix', { param: paramKey })].filter(Boolean).join('｜');
      row.appendChild(lbl);
      row.appendChild(ctrlEl);
      sideCard.appendChild(row);
    });
  }

  grid.appendChild(sideCard);
  body.appendChild(grid);
}

// ------------------------------------------
// 3) 同居男角進階參數彈窗
// ------------------------------------------
function openManAdvancedModal(manKey) {
  const man = saveData?.men?.[manKey];
  if (!man) return;
  openModal(L('modal.adv.title', { name: man.name || manKey }), (b) => renderManAdvancedModal(b, manKey));
}

function renderManAdvancedModal(body, manKey) {
  const man = saveData.men[manKey];
  if (!man.hands_off) man.hands_off = { id: '', days: 0 };
  if (!man.steer) man.steer = { id: '', days: 0 };
  if (!man.pack) man.pack = {};
  if (!man.pack.noncon) man.pack.noncon = { hypno: false, sleep_drug: false };

  body.appendChild(buildExperimentalBanner(L('modal.adv.man_banner')));

  const grid = document.createElement('div');
  grid.className = 'grid';

  grid.appendChild(buildCard(L('modal.adv.man_card_cmd'), [
    [L('modal.adv.man_hands_off_id'), createInput(man.hands_off, 'id', 'text', 'target_heroine', null, false, ['men', manKey, 'hands_off', 'id']), null, false, 'hands_off.id'],
    [L('modal.adv.man_hands_off_days'), createInput(man.hands_off, 'days', 'number', null, null, false, ['men', manKey, 'hands_off', 'days']), null, false, 'hands_off.days'],
    [L('modal.adv.man_steer_id'), createInput(man.steer, 'id', 'text', 'target_heroine', null, false, ['men', manKey, 'steer', 'id']), null, false, 'steer.id'],
    [L('modal.adv.man_steer_days'), createInput(man.steer, 'days', 'number', null, null, false, ['men', manKey, 'steer', 'days']), null, false, 'steer.days'],
    [L('modal.adv.man_today'), createInput(man, 'today', 'text', 'target_heroine', null, false, ['men', manKey, 'today']), null, false, 'today'],
    [L('modal.adv.man_idle_slots'), createInput(man, 'idle_slots', 'number', null, null, false, ['men', manKey, 'idle_slots']), null, false, 'idle_slots'],
    [L('modal.adv.man_since_day'), createInput(man, 'since_day', 'number', null, null, false, ['men', manKey, 'since_day']), null, false, 'since_day']
  ]));

  grid.appendChild(buildCard(L('modal.adv.man_card_status'), [
    [L('modal.adv.man_numbed_day'), createInput(man, 'numbed_day', 'number', null, null, false, ['men', manKey, 'numbed_day']), L('modal.adv.man_numbed_day_tip'), false, 'numbed_day'],
    [L('modal.adv.man_gone'), createInput(man, 'gone', 'boolean', null, null, false, ['men', manKey, 'gone']), null, false, 'gone'],
    [L('modal.adv.hypno'), createInput(man.pack.noncon, 'hypno', 'boolean', null, null, false, ['men', manKey, 'pack', 'noncon', 'hypno']), null, false, 'pack.noncon.hypno'],
    [L('modal.adv.sleep_drug'), createInput(man.pack.noncon, 'sleep_drug', 'boolean', null, null, false, ['men', manKey, 'pack', 'noncon', 'sleep_drug']), null, false, 'pack.noncon.sleep_drug']
  ]));

  body.appendChild(grid);
}