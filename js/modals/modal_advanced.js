// === 共用彈窗：主角 / 女角 / 男角「進階與待驗證參數」 ===

let advHeroineSideActor = "pc";

function buildExperimentalBanner(text) {
  const div = document.createElement('div');
  div.className = 'hint';
  div.style.cssText = 'border-left:3px solid #f9e2af; color:#f9e2af; margin-bottom:12px;';
  div.innerHTML = L('modal.adv.banner_html', { text: text || L('modal.adv.banner_default') });
  return div;
}

// 共用下拉選單：指定對象（無 / 主角 / 現存男角，並保留已離開男角或原值防遺失）
function createAdvActorSelect(targetObj, prop, { includePc = true, includeUnknown = false, initPath = null } = {}) {
  const wrap = document.createElement('div');
  wrap.className = 'ctrl-wrap';

  const curVal = targetObj[prop] ?? '';
  const sel = document.createElement('select');

  const optEmpty = document.createElement('option');
  optEmpty.value = '';
  optEmpty.textContent = L('modal.ev.opt_empty');
  sel.appendChild(optEmpty);

  const addedVals = new Set(['']);
  if (includeUnknown) {
    const oUnk = document.createElement('option');
    oUnk.value = 'unknown';
    oUnk.textContent = L('modal.ev.opt_unknown');
    sel.appendChild(oUnk);
    addedVals.add('unknown');
  }
  if (includePc) {
    const oPc = document.createElement('option');
    oPc.value = 'pc';
    oPc.textContent = `👤 ${saveData?.pc?.name || L('common.pc_default')}`;
    sel.appendChild(oPc);
    addedVals.add('pc');
  }

  const manKeys = (typeof getActiveManKeys === 'function')
    ? getActiveManKeys()
    : Object.keys(saveData?.men || {});
  manKeys.forEach(mKey => {
    const o = document.createElement('option');
    o.value = mKey;
    o.textContent = `🧑 ${saveData.men[mKey]?.name || mKey} (${mKey})`;
    sel.appendChild(o);
    addedVals.add(mKey);
  });

  if (curVal && !addedVals.has(curVal)) {
    const oExtra = document.createElement('option');
    oExtra.value = curVal;
    oExtra.textContent = saveData?.men?.[curVal]
      ? `🚪 ${saveData.men[curVal].name || curVal} (${curVal})`
      : L('common.raw_val', { val: curVal });
    sel.appendChild(oExtra);
  }

  sel.value = curVal;
  sel.onchange = (e) => {
    targetObj[prop] = e.target.value;
    notifyDataChanged();
  };
  wrap.appendChild(sel);

  const initVal = initPath ? getInitialByPath(initPath) : undefined;
  const normInit = initVal === undefined ? '' : String(initVal);
  if (initPath && String(curVal) !== normInit) {
    const revBtn = document.createElement('button');
    revBtn.className = 'revert-btn';
    revBtn.title = L('common.revert_to', { val: normInit || L('common.none') });
    revBtn.textContent = '↺';
    revBtn.onclick = () => {
      targetObj[prop] = initVal === undefined ? '' : structuredClone(initVal);
      notifyDataChanged();
    };
    wrap.appendChild(revBtn);
  }

  return wrap;
}

// 女角默許對方劈腿／後宮名單（同步維護 accepted 與 accept_how）
function createAcceptedHeroinesPills(side, hKey, baseP) {
  if (!Array.isArray(side.accepted)) side.accepted = [];
  if (!side.accept_how || typeof side.accept_how !== 'object') side.accept_how = {};
  const otherHeroines = getAllHeroineKeys().filter(k => k !== hKey);
  const initAcc = getInitialByPath([...baseP, 'accepted']) || [];
  const initHow = getInitialByPath([...baseP, 'accept_how']) || {};

  const wrap = document.createElement('div');
  wrap.className = 'pill-group';
  let changed = false;

  otherHeroines.forEach(ok => {
    const isOn = side.accepted.includes(ok);
    const wasOn = Array.isArray(initAcc) && initAcc.includes(ok);
    if (isOn !== wasOn) changed = true;

    const pill = document.createElement('span');
    pill.className = `pill ${isOn ? 'selected' : ''}`;
    pill.textContent = getHeroineName(ok, true);
    const howVal = side.accept_how[ok];
    pill.title = howVal ? `${ok} (${howVal})` : ok;
    pill.onclick = () => {
      if (isOn) {
        side.accepted = side.accepted.filter(x => x !== ok);
        delete side.accept_how[ok];
      } else {
        side.accepted.push(ok);
        if (!side.accept_how[ok]) side.accept_how[ok] = 'smooth';
      }
      notifyDataChanged();
    };
    wrap.appendChild(pill);
  });

  if (changed) {
    const revBtn = document.createElement('button');
    revBtn.className = 'revert-btn';
    revBtn.title = L('common.revert_group');
    revBtn.textContent = '↺';
    revBtn.onclick = () => {
      side.accepted = structuredClone(initAcc);
      side.accept_how = structuredClone(initHow);
      notifyDataChanged();
    };
    wrap.appendChild(revBtn);
  }

  return wrap;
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
// 2) 女角進階參數彈窗（3 欄卡片：自身狀態 / 計數與痕跡排程 / 對象關係進階）
// ------------------------------------------
function openHeroineAdvancedModal(hKey) {
  const h = saveData?.heroines?.[hKey];
  if (!h) return;
  openModal(L('modal.adv.title', { name: getHeroineName(hKey, true) }), (b) => renderHeroineAdvancedModal(b, hKey));
}

function renderHeroineAdvancedModal(body, hKey) {
  const h = saveData.heroines[hKey];
  if (!h.self) h.self = {};
  if (!h.self.pregnancy) h.self.pregnancy = { days: 0, by: '', believes: '', raised_by: '' };
  if (h.self.pregnancy.by === undefined) h.self.pregnancy.by = '';
  if (h.self.pregnancy.believes === undefined) h.self.pregnancy.believes = '';
  if (h.self.pregnancy.raised_by === undefined) h.self.pregnancy.raised_by = '';
  if (h.self.spite_days === undefined) h.self.spite_days = 0;
  if (h.self.heartbroken_days === undefined) h.self.heartbroken_days = 0;
  if (h.self.body_lean === undefined) h.self.body_lean = '';
  if (h.lodge_with === undefined) h.lodge_with = '';
  if (h.leave_grace_until === undefined) h.leave_grace_until = -1;
  if (!h.talent_counts || typeof h.talent_counts !== 'object') h.talent_counts = {};
  ['orgasms', 'creampies', 'cheats', 'paid_sex', 'body_paid', 'public_orgasms', 'forced', 'reports_man'].forEach(k => {
    if (h.talent_counts[k] === undefined) h.talent_counts[k] = 0;
  });
  if (!Array.isArray(h.favorites_known)) h.favorites_known = [];
  if (!h.pack) h.pack = {};
  if (!h.pack.noncon) h.pack.noncon = { hypno: false, sleep_drug: false, depth: 0 };

  body.appendChild(buildExperimentalBanner(L('modal.adv.hero_banner')));

  const grid = document.createElement('div');
  grid.className = 'grid';

  // --- 卡片 1：自身進階狀態 ---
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
    [L('modal.adv.hero_solo_checked'), createInput(h.self, 'solo_checked', 'boolean', null, null, false, ['heroines', hKey, 'self', 'solo_checked']), L('modal.adv.hero_solo_checked_tip'), false, 'self.solo_checked'],
    [L('modal.adv.hero_resident_since'), createInput(h, 'resident_since', 'number', null, null, false, ['heroines', hKey, 'resident_since']), L('modal.adv.hero_resident_since_tip'), false, 'resident_since'],
    [L('modal.adv.hero_lodge_with'), createAdvActorSelect(h, 'lodge_with', { includePc: false, initPath: ['heroines', hKey, 'lodge_with'] }), L('modal.adv.hero_lodge_with_tip'), false, 'lodge_with'],
    [L('modal.adv.hero_body_lean'), createAdvActorSelect(h.self, 'body_lean', { includePc: true, initPath: ['heroines', hKey, 'self', 'body_lean'] }), L('modal.adv.hero_body_lean_tip'), false, 'self.body_lean'],
    [L('tab1.hero.lbl_spite'), createInput(h.self, 'spite_days', 'number', null, null, false, ['heroines', hKey, 'self', 'spite_days']), null, false, 'self.spite_days'],
    [L('tab1.hero.lbl_heartbroken'), createInput(h.self, 'heartbroken_days', 'number', null, null, false, ['heroines', hKey, 'self', 'heartbroken_days']), L('tab1.hero.tip_heartbroken'), false, 'self.heartbroken_days'],
    [L('modal.adv.hero_leave_grace'), createInput(h, 'leave_grace_until', 'number', null, null, false, ['heroines', hKey, 'leave_grace_until']), L('modal.adv.hero_leave_grace_tip'), false, 'leave_grace_until'],
    [L('modal.adv.hero_leaving'), (() => {
      const lvWrap = document.createElement('div');
      lvWrap.style.cssText = 'display:flex; align-items:center; gap:6px; flex-wrap:wrap; justify-content:flex-end;';
      const lvEntries = (h.leaving && typeof h.leaving === 'object') ? Object.entries(h.leaving) : [];
      if (lvEntries.length === 0) {
        lvWrap.innerHTML = `<span class="mini-tag">${L('common.none')}</span>`;
      } else {
        const summary = lvEntries.map(([k, v]) => `${k}: ${typeof v === 'object' ? JSON.stringify(v) : v}`).join(' · ');
        const tag = document.createElement('span');
        tag.className = 'mini-tag warn';
        tag.textContent = summary;
        lvWrap.appendChild(tag);
        const clrBtn = document.createElement('button');
        clrBtn.className = 'small-btn danger-btn';
        clrBtn.textContent = L('modal.adv.btn_clear_leaving');
        clrBtn.onclick = () => { h.leaving = {}; notifyDataChanged(); };
        lvWrap.appendChild(clrBtn);
      }
      return lvWrap;
    })(), L('modal.adv.hero_leaving_tip'), false, 'leaving'],
    [L('modal.adv.hypno'), createInput(h.pack.noncon, 'hypno', 'boolean', null, null, false, ['heroines', hKey, 'pack', 'noncon', 'hypno']), null, false, 'pack.noncon.hypno'],
    [L('modal.adv.hypno_depth'), createInput(h.pack.noncon, 'depth', 'number', null, null, false, ['heroines', hKey, 'pack', 'noncon', 'depth']), null, false, 'pack.noncon.depth'],
    [L('modal.adv.sleep_drug'), createInput(h.pack.noncon, 'sleep_drug', 'boolean', null, null, false, ['heroines', hKey, 'pack', 'noncon', 'sleep_drug']), null, false, 'pack.noncon.sleep_drug']
  ]));

  // --- 卡片 2：後天素質計數、吻痕痕跡與傾訴排程 ---
  const markEl = document.createElement('div');
  markEl.style.cssText = 'display:flex; align-items:center; gap:6px; flex-wrap:wrap; justify-content:flex-end;';
  if (h.self.mark && h.self.mark.by) {
    const mTag = document.createElement('span');
    mTag.className = 'mini-tag warn';
    mTag.textContent = `Day ${h.self.mark.day ?? '?'} · ${getShortActorLabel(h.self.mark.by)}`;
    markEl.appendChild(mTag);

    const clrMarkBtn = document.createElement('button');
    clrMarkBtn.className = 'small-btn danger-btn';
    clrMarkBtn.textContent = L('modal.adv.btn_clear_mark');
    clrMarkBtn.onclick = () => {
      h.self.mark = {};
      h.self.mark_seen = false;
      notifyDataChanged();
    };
    markEl.appendChild(clrMarkBtn);
  } else {
    markEl.innerHTML = `<span class="mini-tag">${L('common.none')}</span>`;
  }

  const reportEl = document.createElement('div');
  reportEl.style.cssText = 'display:flex; align-items:center; gap:6px; flex-wrap:wrap; justify-content:flex-end;';
  if (h.self.report_due && h.self.report_due.man) {
    const rTag = document.createElement('span');
    rTag.className = 'mini-tag info';
    rTag.textContent = `Day ${h.self.report_due.day ?? '?'} · ${getShortActorLabel(h.self.report_due.man)}`;
    reportEl.appendChild(rTag);

    const cancelRepBtn = document.createElement('button');
    cancelRepBtn.className = 'small-btn danger-btn';
    cancelRepBtn.textContent = L('modal.adv.btn_cancel_report');
    cancelRepBtn.onclick = () => {
      delete h.self.report_due;
      notifyDataChanged();
    };
    reportEl.appendChild(cancelRepBtn);
  } else {
    reportEl.innerHTML = `<span class="mini-tag">${L('common.none')}</span>`;
  }

  const believesWrap = document.createElement('div');
  believesWrap.style.cssText = 'display:flex; align-items:center; gap:5px; flex-wrap:wrap; justify-content:flex-end;';
  believesWrap.appendChild(createAdvActorSelect(h.self.pregnancy, 'believes', {
    includePc: true,
    includeUnknown: true,
    initPath: ['heroines', hKey, 'self', 'pregnancy', 'believes']
  }));
  const syncBelBtn = document.createElement('button');
  syncBelBtn.className = 'small-btn green-btn';
  syncBelBtn.style.cssText = 'padding:3px 7px; font-size:0.76em;';
  syncBelBtn.textContent = L('modal.adv.btn_sync_believes');
  syncBelBtn.title = L('modal.adv.sync_believes_tip');
  syncBelBtn.onclick = () => {
    const targetBel = h.self.pregnancy.believes;
    if (!targetBel || targetBel === 'unknown') {
      alert(L('modal.ev.alert_pick_actor'));
      return;
    }
    if (!h.self.sexlog) h.self.sexlog = { all: {}, aware: {} };
    if (!h.self.sexlog.aware) h.self.sexlog.aware = {};
    syncPregnancyEvidenceChain(hKey, targetBel);
    alert(L('modal.ev.alert_synced', { hero: getHeroineName(hKey, true), actor: getActorDisplayName(targetBel) }));
    notifyDataChanged();
  };
  believesWrap.appendChild(syncBelBtn);

  // 素質詢問冷卻與 ver 0.14 拒絕轉化（淫亂／服從）紀錄清除（相容 talent_ask 與未來可能之拒絕鍵）
  const askEl = document.createElement('div');
  askEl.style.cssText = 'display:flex; align-items:center; gap:5px; flex-wrap:wrap; justify-content:flex-end;';
  const formatTalentKeyLabel = (tk) => {
    for (const p of ['const.talent.acq.', 'const.rel.', 'const.talent.hero.']) {
      const k = p + tk;
      const t = L(k);
      if (t && t !== k) return t;
    }
    return tk;
  };
  const askEntries = Object.entries(h.talent_ask || {});
  const extraRefusedSources = [
    { holder: h, prop: 'talent_refused' },
    { holder: h.self, prop: 'talent_refused' },
    { holder: h, prop: 'ask_refused' },
    { holder: h.self, prop: 'ask_refused' },
    { holder: h, prop: 'refused_talents' }
  ];
  const extraRefusedItems = [];
  extraRefusedSources.forEach(({ holder, prop }) => {
    const val = holder?.[prop];
    if (Array.isArray(val)) {
      val.forEach((tk, idx) => {
        if (tk) extraRefusedItems.push({ label: `${formatTalentKeyLabel(tk)} (${prop})`, onDel: () => { val.splice(idx, 1); notifyDataChanged(); } });
      });
    } else if (val && typeof val === 'object') {
      Object.entries(val).forEach(([tk, tv]) => {
        if (tv) extraRefusedItems.push({ label: `${formatTalentKeyLabel(tk)}: ${tv === true ? L('common.yes') : tv}`, onDel: () => { delete val[tk]; notifyDataChanged(); } });
      });
    }
  });

  if (askEntries.length === 0 && extraRefusedItems.length === 0) {
    askEl.innerHTML = `<span class="mini-tag">${L('common.none')}</span>`;
  } else {
    askEntries.forEach(([tk, tv]) => {
      const isRefusedLike = tv === false || tv === true || tv === 'refused' || tv === 'no' || Number(tv) >= 9999;
      const chip = document.createElement('span');
      chip.className = `mini-tag ${isRefusedLike ? 'warn' : 'info'}`;
      const valDisp = typeof tv === 'boolean' ? (tv ? L('common.yes') : L('common.no')) : String(tv);
      chip.textContent = `${formatTalentKeyLabel(tk)}: ${valDisp} `;
      const x = document.createElement('span');
      x.textContent = '✕';
      x.style.cssText = 'color:#f38ba8; cursor:pointer; font-weight:bold;';
      x.title = L('modal.adv.btn_del_ask_tip');
      x.onclick = () => { delete h.talent_ask[tk]; notifyDataChanged(); };
      chip.appendChild(x);
      askEl.appendChild(chip);
    });
    extraRefusedItems.forEach(item => {
      const chip = document.createElement('span');
      chip.className = 'mini-tag warn';
      chip.textContent = `${item.label} `;
      const x = document.createElement('span');
      x.textContent = '✕';
      x.style.cssText = 'color:#f38ba8; cursor:pointer; font-weight:bold;';
      x.onclick = item.onDel;
      chip.appendChild(x);
      askEl.appendChild(chip);
    });
    if (askEntries.length + extraRefusedItems.length > 1) {
      const clrAllBtn = document.createElement('button');
      clrAllBtn.className = 'small-btn danger-btn';
      clrAllBtn.textContent = L('modal.adv.btn_clear_ask');
      clrAllBtn.onclick = () => {
        h.talent_ask = {};
        extraRefusedSources.forEach(({ holder, prop }) => {
          if (Array.isArray(holder?.[prop])) holder[prop] = [];
          else if (holder?.[prop] && typeof holder[prop] === 'object') holder[prop] = {};
        });
        notifyDataChanged();
      };
      askEl.appendChild(clrAllBtn);
    }
  }

  grid.appendChild(buildCard(L('modal.adv.hero_card_counts'), [
    [L('modal.adv.tc_orgasms'), createInput(h.talent_counts, 'orgasms', 'number', null, null, false, ['heroines', hKey, 'talent_counts', 'orgasms']), L('modal.adv.tc_tip'), false, 'talent_counts.orgasms'],
    [L('modal.adv.tc_creampies'), createInput(h.talent_counts, 'creampies', 'number', null, null, false, ['heroines', hKey, 'talent_counts', 'creampies']), L('modal.adv.tc_creampies_tip'), false, 'talent_counts.creampies'],
    [L('modal.adv.tc_cheats'), createInput(h.talent_counts, 'cheats', 'number', null, null, false, ['heroines', hKey, 'talent_counts', 'cheats']), L('modal.adv.tc_tip'), false, 'talent_counts.cheats'],
    [L('modal.adv.tc_paid_sex'), createInput(h.talent_counts, 'paid_sex', 'number', null, null, false, ['heroines', hKey, 'talent_counts', 'paid_sex']), L('modal.adv.tc_tip'), false, 'talent_counts.paid_sex'],
    [L('modal.adv.tc_reports_man'), createInput(h.talent_counts, 'reports_man', 'number', null, null, false, ['heroines', hKey, 'talent_counts', 'reports_man']), L('modal.adv.tc_tip'), false, 'talent_counts.reports_man'],
    [L('modal.adv.tc_body_paid'), createInput(h.talent_counts, 'body_paid', 'number', null, null, false, ['heroines', hKey, 'talent_counts', 'body_paid']), L('modal.adv.tc_tip'), false, 'talent_counts.body_paid'],
    [L('modal.adv.tc_public_orgasms'), createInput(h.talent_counts, 'public_orgasms', 'number', null, null, false, ['heroines', hKey, 'talent_counts', 'public_orgasms']), L('modal.adv.tc_tip'), false, 'talent_counts.public_orgasms'],
    [L('modal.adv.tc_forced'), createInput(h.talent_counts, 'forced', 'number', null, null, false, ['heroines', hKey, 'talent_counts', 'forced']), L('modal.adv.tc_tip'), false, 'talent_counts.forced'],
    [L('modal.adv.hero_talent_ask'), askEl, L('modal.adv.hero_talent_ask_tip'), false, 'talent_ask'],
    [L('tab1.hero.preg_by'), createAdvActorSelect(h.self.pregnancy, 'by', { includePc: true, initPath: ['heroines', hKey, 'self', 'pregnancy', 'by'] }), null, false, 'pregnancy.by'],
    [L('tab1.hero.preg_believes'), believesWrap, L('modal.adv.sync_believes_tip'), false, 'pregnancy.believes'],
    [L('tab1.hero.preg_raised_by'), createAdvActorSelect(h.self.pregnancy, 'raised_by', { includePc: true, initPath: ['heroines', hKey, 'self', 'pregnancy', 'raised_by'] }), null, false, 'pregnancy.raised_by'],
    [L('modal.adv.hero_mark'), markEl, L('modal.adv.hero_mark_tip'), false, 'self.mark'],
    [L('modal.adv.hero_mark_seen'), createInput(h.self, 'mark_seen', 'boolean', null, null, false, ['heroines', hKey, 'self', 'mark_seen']), null, false, 'self.mark_seen'],
    [L('modal.adv.hero_report_due'), reportEl, L('modal.adv.hero_report_due_tip'), false, 'self.report_due']
  ]));

  // --- 卡片 3：對象關係進階計數 ---
  const activeMen = (typeof getActiveManKeys === 'function')
    ? getActiveManKeys()
    : Object.keys(saveData.men || {});
  const actorKeys = ['pc', ...activeMen].filter(k => h.sides?.[k]);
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
    if (side.avoid_until === undefined) side.avoid_until = 0;
    if (side.lend_level === undefined) side.lend_level = 'all';
    if (side.was_lover === undefined) side.was_lover = false;
    if (side.surpass_count === undefined) side.surpass_count = 0;
    if (side.faint_count === undefined) side.faint_count = 0;
    if (side.unaware_sex_count === undefined) side.unaware_sex_count = 0;
    if (side.waver_to === undefined) side.waver_to = '';
    if (side.how === undefined) side.how = '';
    if (side.ex_reason === undefined) side.ex_reason = '';
    if (side.tiff_day === undefined) side.tiff_day = 0;
    if (side.hate_tier === undefined) side.hate_tier = '';

    const sideRows = [
      [L('modal.adv.side_was_lover'), createInput(side, 'was_lover', 'boolean', null, null, false, [...baseP, 'was_lover']), L('modal.adv.side_was_lover_tip'), false, 'was_lover'],
      [L('modal.adv.side_surpass_count'), createInput(side, 'surpass_count', 'number', null, null, false, [...baseP, 'surpass_count']), L('modal.adv.side_surpass_tip'), false, 'surpass_count'],
      [L('modal.adv.side_faint_count'), createInput(side, 'faint_count', 'number', null, null, false, [...baseP, 'faint_count']), null, false, 'faint_count'],
      [L('modal.adv.side_unaware_sex'), createInput(side, 'unaware_sex_count', 'number', null, null, false, [...baseP, 'unaware_sex_count']), L('modal.adv.side_unaware_sex_tip'), false, 'unaware_sex_count'],
      [L('modal.adv.side_waver_to'), createAdvActorSelect(side, 'waver_to', { includePc: true, initPath: [...baseP, 'waver_to'] }), L('modal.adv.side_waver_to_tip'), false, 'waver_to'],
      [L('modal.adv.side_how'), createInput(side, 'how', 'text', null, null, false, [...baseP, 'how']), L('modal.adv.side_how_tip'), false, 'how'],
      [L('modal.adv.side_ex_reason'), createInput(side, 'ex_reason', 'text', null, null, false, [...baseP, 'ex_reason']), L('modal.adv.side_ex_reason_tip'), false, 'ex_reason'],
      [L('modal.adv.side_tiff_day'), createInput(side, 'tiff_day', 'number', null, null, false, [...baseP, 'tiff_day']), L('modal.adv.side_tiff_day_tip'), false, 'tiff_day'],
      [L('modal.adv.side_hate_tier'), createInput(side, 'hate_tier', 'text', null, null, false, [...baseP, 'hate_tier']), L('modal.adv.side_hate_tier_tip'), false, 'hate_tier'],
      [L('modal.adv.side_accepted'), createAcceptedHeroinesPills(side, hKey, baseP), L('modal.adv.side_accepted_tip'), true, 'accepted'],
      [L('modal.adv.side_date_count'), createInput(side, 'date_count', 'number', null, null, false, [...baseP, 'date_count']), null, false, 'date_count'],
      [L('modal.adv.side_together_count'), createInput(side, 'together_count', 'number', null, null, false, [...baseP, 'together_count']), null, false, 'together_count'],
      [L('modal.adv.side_jealous_days'), createInput(side, 'jealous_days', 'number', null, null, false, [...baseP, 'jealous_days']), null, false, 'jealous_days'],
      [L('modal.adv.side_atone_days'), createInput(side, 'atone_days', 'number', null, null, false, [...baseP, 'atone_days']), null, false, 'atone_days'],
      [L('modal.adv.side_low_mood_days'), createInput(side, 'low_mood_days', 'number', null, null, false, [...baseP, 'low_mood_days']), (typeof isV14Save === 'function' && isV14Save()) ? L('modal.adv.low_mood_tip_v14') : L('modal.adv.low_mood_tip_v13'), false, 'low_mood_days'],
      [L('modal.adv.side_mood_block_days'), createInput(side, 'mood_block_days', 'number', null, null, false, [...baseP, 'mood_block_days']), null, false, 'mood_block_days'],
      [L('modal.adv.side_assaults'), createInput(side, 'remembered_assaults', 'number', null, null, false, [...baseP, 'remembered_assaults']), L('modal.adv.side_clear_tip'), false, 'remembered_assaults'],
      [L('modal.adv.side_coercions'), createInput(side, 'remembered_coercions', 'number', null, null, false, [...baseP, 'remembered_coercions']), L('modal.adv.side_clear_tip'), false, 'remembered_coercions'],
      [L('rel.avoid_until'), createInput(side, 'avoid_until', 'number', null, null, false, [...baseP, 'avoid_until']), L('tab1.hero.tip_avoid'), false, 'avoid_until'],
      [L('rel.lend_level'), createInput(side, 'lend_level', 'text', 'lend_level', null, false, [...baseP, 'lend_level']), null, false, 'lend_level']
    ];
    sideRows.forEach(([lblText, ctrlEl, tip, isBlock, paramKey]) => {
      const row = document.createElement('div');
      row.className = isBlock ? 'field block-field' : 'field';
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
  if (!man.pack.noncon) man.pack.noncon = { hypno: false, sleep_drug: false, held: {}, held_steer: '', held_hands_off: '' };
  const noncon = man.pack.noncon;
  if (!noncon.held) noncon.held = {};
  if (noncon.held_steer === undefined) noncon.held_steer = '';
  if (noncon.held_hands_off === undefined) noncon.held_hands_off = '';

  body.appendChild(buildExperimentalBanner(L('modal.adv.man_banner')));

  const goneRo = document.createElement('span');
  goneRo.className = `mini-tag ${man.gone ? 'warn' : ''}`;
  goneRo.textContent = man.gone ? L('common.yes') : L('common.no');
  goneRo.title = L('modal.adv.man_gone_ro_tip');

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

  const manStatusRows = [
    [L('modal.adv.man_numbed_day'), createInput(man, 'numbed_day', 'number', null, null, false, ['men', manKey, 'numbed_day']), L('modal.adv.man_numbed_day_tip'), false, 'numbed_day'],
    [L('modal.adv.man_gone'), goneRo, L('modal.adv.man_gone_ro_tip'), false, 'gone'],
    [L('modal.adv.hypno'), createInput(noncon, 'hypno', 'boolean', null, null, false, ['men', manKey, 'pack', 'noncon', 'hypno']), null, false, 'pack.noncon.hypno'],
    [L('modal.adv.sleep_drug'), createInput(noncon, 'sleep_drug', 'boolean', null, null, false, ['men', manKey, 'pack', 'noncon', 'sleep_drug']), null, false, 'pack.noncon.sleep_drug']
  ];

  // v0.14 新增男角攻略結果欄位：won（已收服）與 tossed（已放棄）
  const showV14ManRecords = (typeof isManV14 === 'function' && isManV14(man)) || ('won' in man) || ('tossed' in man);
  if (showV14ManRecords) {
    const wonWrap = document.createElement('div');
    wonWrap.style.cssText = 'display:flex; align-items:center; gap:5px; flex-wrap:wrap; justify-content:flex-end;';
    const wonRaw = man.won;
    const wonList = Array.isArray(wonRaw)
      ? wonRaw.map((id, idx) => ({ key: idx, label: getShortActorLabel(id), onDel: () => { wonRaw.splice(idx, 1); notifyDataChanged(); } }))
      : (wonRaw && typeof wonRaw === 'object'
          ? Object.entries(wonRaw).map(([hk, val]) => ({
              key: hk,
              label: (val === true || val === '') ? getShortActorLabel(hk) : `${getShortActorLabel(hk)} (${typeof val === 'object' ? JSON.stringify(val) : val})`,
              onDel: () => { delete wonRaw[hk]; notifyDataChanged(); }
            }))
          : []);
    if (wonList.length === 0) {
      wonWrap.innerHTML = `<span class="mini-tag">${L('common.none')}</span>`;
    } else {
      wonList.forEach(item => {
        const chip = document.createElement('span');
        chip.className = 'mini-tag info';
        chip.textContent = `${item.label} `;
        const x = document.createElement('span');
        x.textContent = '✕';
        x.style.cssText = 'color:#f38ba8; cursor:pointer; font-weight:bold;';
        x.onclick = item.onDel;
        chip.appendChild(x);
        wonWrap.appendChild(chip);
      });
    }

    const tossedWrap = document.createElement('div');
    tossedWrap.style.cssText = 'display:flex; align-items:center; gap:5px; flex-wrap:wrap; justify-content:flex-end;';
    const tossedArr = Array.isArray(man.tossed) ? man.tossed : [];
    if (tossedArr.length === 0) {
      tossedWrap.innerHTML = `<span class="mini-tag">${L('common.none')}</span>`;
    } else {
      tossedArr.forEach((hk, idx) => {
        const chip = document.createElement('span');
        chip.className = 'mini-tag warn';
        chip.textContent = `${getShortActorLabel(hk)} `;
        const x = document.createElement('span');
        x.textContent = '✕';
        x.style.cssText = 'color:#f38ba8; cursor:pointer; font-weight:bold;';
        x.onclick = () => { tossedArr.splice(idx, 1); notifyDataChanged(); };
        chip.appendChild(x);
        tossedWrap.appendChild(chip);
      });
    }

    manStatusRows.push(
      [L('modal.adv.man_won'), wonWrap, L('modal.adv.man_won_tip'), false, 'won'],
      [L('modal.adv.man_tossed'), tossedWrap, L('modal.adv.man_tossed_tip'), false, 'tossed']
    );
  }

  grid.appendChild(buildCard(L('modal.adv.man_card_status'), manStatusRows));

  const isHeld = Boolean(noncon.held && Object.keys(noncon.held).length > 0 && noncon.held.kind);
  const heldStatusEl = document.createElement('div');
  heldStatusEl.style.cssText = 'display:flex; align-items:center; gap:8px; flex-wrap:wrap;';
  if (isHeld) {
    const aboutText = getHeroineName(noncon.held.about, true) || noncon.held.about || L('tab1.man.held_default');
    heldStatusEl.innerHTML = `<span class="mini-tag warn">${L('tab1.man.held_on', { about: aboutText })}</span>`;
    const relBtn = document.createElement('button');
    relBtn.className = 'small-btn secondary';
    relBtn.textContent = L('tab1.man.btn_release');
    relBtn.onclick = () => { noncon.held = {}; noncon.held_steer = ''; noncon.held_hands_off = ''; notifyDataChanged(); };
    heldStatusEl.appendChild(relBtn);
  } else {
    heldStatusEl.innerHTML = `<span class="mini-tag">${L('tab1.man.held_off')}</span>`;
    const forceHoldBtn = document.createElement('button');
    forceHoldBtn.className = 'small-btn danger-btn';
    forceHoldBtn.textContent = L('tab1.man.btn_force_hold');
    forceHoldBtn.onclick = () => {
      noncon.held = { about: man.target || man.favorite || 'sakuya', day: Number(saveData.day) || 1, kind: 'cheat' };
      notifyDataChanged();
    };
    heldStatusEl.appendChild(forceHoldBtn);
  }

  grid.appendChild(buildCard(L('tab1.man.coerce_title'), [
    [L('tab1.man.lbl_held'), heldStatusEl, L('tab1.man.tip_held'), false, 'pack.noncon.held'],
    [L('tab1.man.lbl_steer'), createInput(noncon, 'held_steer', 'text', 'target_heroine', null, false, ['men', manKey, 'pack', 'noncon', 'held_steer']), null, false, 'pack.noncon.held_steer'],
    [L('tab1.man.lbl_hands_off'), createInput(noncon, 'held_hands_off', 'text', 'target_heroine', null, false, ['men', manKey, 'pack', 'noncon', 'held_hands_off']), null, false, 'pack.noncon.held_hands_off']
  ]));

  body.appendChild(grid);
}