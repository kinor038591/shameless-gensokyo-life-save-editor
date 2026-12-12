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
  grid.className = 'grid modal-grid-2';

  grid.appendChild(buildCard(L('modal.adv.pc_card_extra'), [
    [L('pc.field.build'), createInput(pc, 'build', 'text', null, null, false, ['pc', 'build']), L('pc.field.build.tip'), false, 'pc.build'],
    [L('pc.field.title'), createInput(pc, 'title', 'text', null, null, false, ['pc', 'title']), L('pc.field.title.tip'), false, 'pc.title'],
    [L('pc.field.skip_days'), createInput(pc, 'skip_days', 'number', null, null, false, ['pc', 'skip_days']), null, false, 'pc.skip_days'],
    [L('pc.field.companion'), createInput(pc, 'companion', 'text', null, null, false, ['pc', 'companion']), L('pc.field.companion.tip'), false, 'pc.companion'],
    [L('pc.field.companion_mode'), createInput(pc, 'companion_mode', 'text', null, null, false, ['pc', 'companion_mode']), null, false, 'pc.companion_mode'],
    [L('pc.field.exp_count'), createInput(pc.exp_past, 'count', 'number', null, null, false, ['pc', 'exp_past', 'count']), null, false, 'pc.exp_past.count'],
    [L('pc.field.exp_partners'), createInput(pc.exp_past, 'partners', 'number', null, null, false, ['pc', 'exp_past', 'partners']), null, false, 'pc.exp_past.partners']
  ]));

  const dev = saveData.pack.noncon.device;
  grid.appendChild(buildCard(L('modal.adv.pc_card_noncon'), [
    [L('pc.field.hypno_cast'), createInput(saveData.pack.noncon, 'hypno_cast', 'boolean', null, null, false, ['pack', 'noncon', 'hypno_cast']), null, false, 'pack.noncon.hypno_cast'],
    [L('pc.field.dev_owned'), createInput(dev, 'owned', 'boolean', null, null, false, ['pack', 'noncon', 'device', 'owned']), null, false, 'pack.noncon.device.owned'],
    [L('pc.field.dev_stage'), createInput(dev, 'stage', 'number', null, null, false, ['pack', 'noncon', 'device', 'stage']), null, false, 'pack.noncon.device.stage'],
    [L('pc.field.dev_full'), createInput(dev, 'full', 'boolean', null, null, false, ['pack', 'noncon', 'device', 'full']), null, false, 'pack.noncon.device.full']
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
  if (h.self.pregnancy.conceived_how === undefined) h.self.pregnancy.conceived_how = '';
  if (h.self.pregnancy.thought === undefined) h.self.pregnancy.thought = false;
  if (h.self.pregnancy.denied === undefined) h.self.pregnancy.denied = false;
  if (h.self.spite_days === undefined) h.self.spite_days = 0;
  if (h.self.heartbroken_days === undefined) h.self.heartbroken_days = 0;
  if (h.self.body_lean === undefined) h.self.body_lean = '';
  if (h.home_room === undefined) h.home_room = '';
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
  grid.className = 'grid modal-grid-3';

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
    { v: 'normal', t: L('hero.field.clothing.normal') },
    { v: 'underwear', t: L('hero.field.clothing.underwear') },
    { v: 'nude', t: L('hero.field.clothing.nude') }
  ].forEach(opt => {
    const o = document.createElement('option');
    o.value = opt.v; o.textContent = opt.t;
    if ((h.self.clothing || 'normal') === opt.v) o.selected = true;
    cSel.appendChild(o);
  });
  cSel.onchange = (e) => { h.self.clothing = e.target.value; notifyDataChanged(); };
  clothingSelWrap.appendChild(cSel);

  grid.appendChild(buildCard(L('modal.adv.hero_card_self', { name: getHeroineName(hKey, true) }), [
    [L('hero.field.fav_known'), createArrayTogglePills(h, 'favorites_known', favSpecs, ['heroines', hKey, 'favorites_known'], false), L('hero.field.fav_known.tip'), true, 'favorites_known'],
    [L('hero.field.clothing'), clothingSelWrap, null, false, 'self.clothing'],
    [L('hero.field.drunk_asleep'), createInput(h.self, 'drunk_asleep', 'boolean', null, null, false, ['heroines', hKey, 'self', 'drunk_asleep']), null, false, 'self.drunk_asleep'],
    [L('hero.field.met_today'), createInput(h.self, 'met_today', 'boolean', null, null, false, ['heroines', hKey, 'self', 'met_today']), null, false, 'self.met_today'],
    [L('hero.field.company_today'), createInput(h.self, 'company_today', 'boolean', null, null, false, ['heroines', hKey, 'self', 'company_today']), null, false, 'self.company_today'],
    [L('hero.field.solo_checked'), createInput(h.self, 'solo_checked', 'boolean', null, null, false, ['heroines', hKey, 'self', 'solo_checked']), L('hero.field.solo_checked.tip'), false, 'self.solo_checked'],
    [L('hero.field.resident_since'), createInput(h, 'resident_since', 'number', null, null, false, ['heroines', hKey, 'resident_since']), L('hero.field.resident_since.tip'), false, 'resident_since'],
    [(() => { const k = 'hero.field.home_room'; const t = L(k); return (t && t !== k) ? t : '固定歸宿覆寫'; })(), (() => {
      const wrap = document.createElement('div');
      wrap.className = 'ctrl-wrap';
      const curVal = h.home_room || '';
      const initVal = getInitialByPath(['heroines', hKey, 'home_room']);
      const sel = document.createElement('select');
      const optNone = document.createElement('option');
      optNone.value = '';
      optNone.textContent = L('common.none');
      if (curVal === '') optNone.selected = true;
      sel.appendChild(optNone);
      const locList = (typeof VERIFIED_OPTIONS !== 'undefined' && Array.isArray(VERIFIED_OPTIONS.map_location)) ? VERIFIED_OPTIONS.map_location : [];
      if (curVal && !locList.some(o => o.val === curVal)) {
        const rawOpt = document.createElement('option');
        rawOpt.value = curVal;
        rawOpt.textContent = L('common.raw_val', { val: curVal });
        rawOpt.selected = true;
        sel.appendChild(rawOpt);
      }
      locList.forEach(item => {
        const o = document.createElement('option');
        o.value = item.val;
        o.textContent = item.label;
        if (item.val === curVal) o.selected = true;
        sel.appendChild(o);
      });
      sel.onchange = (e) => { h.home_room = e.target.value; notifyDataChanged(); };
      if (initVal !== undefined && String(curVal) !== String(initVal)) {
        const revBtn = document.createElement('button');
        revBtn.type = 'button';
        revBtn.className = 'revert-btn';
        revBtn.title = L('common.revert_to', { val: initVal || L('common.none') });
        revBtn.textContent = '↺';
        revBtn.onclick = () => { h.home_room = initVal; notifyDataChanged(); };
        wrap.appendChild(revBtn);
      }
      wrap.appendChild(sel);
      return wrap;
    })(), (() => { const k = 'hero.field.home_room.tip'; const t = L(k); return (t && t !== k) ? t : 'Save v52 新增：指定女角夜間預設歸宿房間（留空則依預設自宅或入住房間判定）。'; })(), false, 'home_room'],
    [L('hero.field.lodge_with'), createAdvActorSelect(h, 'lodge_with', { includePc: false, initPath: ['heroines', hKey, 'lodge_with'] }), L('hero.field.lodge_with.tip'), false, 'lodge_with'],
    [L('hero.field.body_lean'), createAdvActorSelect(h.self, 'body_lean', { includePc: true, initPath: ['heroines', hKey, 'self', 'body_lean'] }), L('hero.field.body_lean.tip'), false, 'self.body_lean'],
    [L('tab1.hero.lbl_spite'), createInput(h.self, 'spite_days', 'number', null, null, false, ['heroines', hKey, 'self', 'spite_days']), null, false, 'self.spite_days'],
    [L('tab1.hero.lbl_heartbroken'), createInput(h.self, 'heartbroken_days', 'number', null, null, false, ['heroines', hKey, 'self', 'heartbroken_days']), L('tab1.hero.tip_heartbroken'), false, 'self.heartbroken_days'],
    [L('hero.field.leave_grace'), createInput(h, 'leave_grace_until', 'number', null, null, false, ['heroines', hKey, 'leave_grace_until']), L('hero.field.leave_grace.tip'), false, 'leave_grace_until'],
    [L('hero.field.leaving'), (() => {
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
    })(), L('hero.field.leaving.tip'), false, 'leaving'],
    [L('stat.hypno'), createInput(h.pack.noncon, 'hypno', 'boolean', null, null, false, ['heroines', hKey, 'pack', 'noncon', 'hypno']), null, false, 'pack.noncon.hypno'],
    [L('hero.field.hypno_depth'), createInput(h.pack.noncon, 'depth', 'number', null, null, false, ['heroines', hKey, 'pack', 'noncon', 'depth']), null, false, 'pack.noncon.depth'],
    [L('stat.sleep_drug'), createInput(h.pack.noncon, 'sleep_drug', 'boolean', null, null, false, ['heroines', hKey, 'pack', 'noncon', 'sleep_drug']), null, false, 'pack.noncon.sleep_drug']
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

  const formatTalentKeyLabel = (tk) => {
    for (const p of ['hero.talent.acq.', 'side.rel.', 'hero.talent.innate.']) {
      const k = p + tk;
      const t = L(k);
      if (t && t !== k) return t;
    }
    return tk;
  };

  // 1) 後天素質詢問冷卻 (talent_ask)
  const askEl = document.createElement('div');
  askEl.style.cssText = 'display:flex; align-items:center; gap:5px; flex-wrap:wrap; justify-content:flex-end;';
  const askEntries = Object.entries(h.talent_ask || {});
  if (askEntries.length === 0) {
    askEl.innerHTML = `<span class="mini-tag">${L('common.none')}</span>`;
  } else {
    askEntries.forEach(([tk, tv]) => {
      const chip = document.createElement('span');
      chip.className = 'mini-tag info';
      chip.textContent = `${formatTalentKeyLabel(tk)}: ${tv} `;
      const x = document.createElement('span');
      x.textContent = '✕';
      x.style.cssText = 'color:#f38ba8; cursor:pointer; font-weight:bold;';
      x.title = L('modal.adv.btn_del_ask_tip');
      x.onclick = () => { delete h.talent_ask[tk]; notifyDataChanged(); };
      chip.appendChild(x);
      askEl.appendChild(chip);
    });
    if (askEntries.length > 1) {
      const clrAskBtn = document.createElement('button');
      clrAskBtn.className = 'small-btn danger-btn';
      clrAskBtn.textContent = L('modal.adv.btn_clear_ask');
      clrAskBtn.onclick = () => { h.talent_ask = {}; notifyDataChanged(); };
      askEl.appendChild(clrAskBtn);
    }
  }

  // 2) ver 0.14 拒絕轉化（淫亂／服從）不再詢問清單 (ask_off[])
  const askOffEl = document.createElement('div');
  askOffEl.style.cssText = 'display:flex; align-items:center; gap:5px; flex-wrap:wrap; justify-content:flex-end;';
  const askOffArr = Array.isArray(h.ask_off) ? h.ask_off : [];
  if (askOffArr.length === 0) {
    askOffEl.innerHTML = `<span class="mini-tag">${L('common.none')}</span>`;
  } else {
    askOffArr.forEach((tk, idx) => {
      const chip = document.createElement('span');
      chip.className = 'mini-tag warn';
      chip.title = `ask_off[${idx}] = "${tk}"`;
      chip.textContent = `${formatTalentKeyLabel(tk)} `;
      const x = document.createElement('span');
      x.textContent = '✕';
      x.style.cssText = 'color:#f38ba8; cursor:pointer; font-weight:bold;';
      x.title = L('modal.adv.btn_del_ask_tip');
      x.onclick = () => { h.ask_off.splice(idx, 1); notifyDataChanged(); };
      chip.appendChild(x);
      askOffEl.appendChild(chip);
    });
    if (askOffArr.length > 1) {
      const clrOffBtn = document.createElement('button');
      clrOffBtn.className = 'small-btn danger-btn';
      clrOffBtn.textContent = L('modal.adv.btn_clear_ask');
      clrOffBtn.onclick = () => { h.ask_off = []; notifyDataChanged(); };
      askOffEl.appendChild(clrOffBtn);
    }
  }

  grid.appendChild(buildCard(L('modal.adv.hero_card_counts'), [
    [L('hero.tc.orgasms'), createInput(h.talent_counts, 'orgasms', 'number', null, null, false, ['heroines', hKey, 'talent_counts', 'orgasms']), L('hero.tc.tip'), false, 'talent_counts.orgasms'],
    [L('hero.tc.creampies'), createInput(h.talent_counts, 'creampies', 'number', null, null, false, ['heroines', hKey, 'talent_counts', 'creampies']), L('hero.tc.creampies.tip'), false, 'talent_counts.creampies'],
    [L('hero.tc.cheats'), createInput(h.talent_counts, 'cheats', 'number', null, null, false, ['heroines', hKey, 'talent_counts', 'cheats']), L('hero.tc.tip'), false, 'talent_counts.cheats'],
    [L('hero.tc.paid_sex'), createInput(h.talent_counts, 'paid_sex', 'number', null, null, false, ['heroines', hKey, 'talent_counts', 'paid_sex']), L('hero.tc.tip'), false, 'talent_counts.paid_sex'],
    [L('hero.tc.reports_man'), createInput(h.talent_counts, 'reports_man', 'number', null, null, false, ['heroines', hKey, 'talent_counts', 'reports_man']), L('hero.tc.tip'), false, 'talent_counts.reports_man'],
    [L('hero.tc.body_paid'), createInput(h.talent_counts, 'body_paid', 'number', null, null, false, ['heroines', hKey, 'talent_counts', 'body_paid']), L('hero.tc.tip'), false, 'talent_counts.body_paid'],
    [L('hero.tc.public_orgasms'), createInput(h.talent_counts, 'public_orgasms', 'number', null, null, false, ['heroines', hKey, 'talent_counts', 'public_orgasms']), L('hero.tc.tip'), false, 'talent_counts.public_orgasms'],
    [L('hero.tc.forced'), createInput(h.talent_counts, 'forced', 'number', null, null, false, ['heroines', hKey, 'talent_counts', 'forced']), L('hero.tc.tip'), false, 'talent_counts.forced'],
    [L('hero.field.talent_ask'), askEl, L('hero.field.talent_ask.tip'), false, 'talent_ask'],
    [L('hero.field.ask_off'), askOffEl, L('hero.field.ask_off.tip'), false, 'ask_off'],
    [L('tab1.hero.preg_by'), createAdvActorSelect(h.self.pregnancy, 'by', { includePc: true, initPath: ['heroines', hKey, 'self', 'pregnancy', 'by'] }), null, false, 'pregnancy.by'],
    [L('tab1.hero.preg_believes'), believesWrap, L('modal.adv.sync_believes_tip'), false, 'pregnancy.believes'],
    [L('tab1.hero.preg_raised_by'), createAdvActorSelect(h.self.pregnancy, 'raised_by', { includePc: true, initPath: ['heroines', hKey, 'self', 'pregnancy', 'raised_by'] }), null, false, 'pregnancy.raised_by'],
    [L('hero.preg.conceived_how'), createInput(h.self.pregnancy, 'conceived_how', 'text', null, null, false, ['heroines', hKey, 'self', 'pregnancy', 'conceived_how']), L('hero.preg.conceived_how.tip'), false, 'pregnancy.conceived_how'],
    [L('hero.preg.thought'), createInput(h.self.pregnancy, 'thought', 'boolean', null, null, false, ['heroines', hKey, 'self', 'pregnancy', 'thought']), L('hero.preg.thought.tip'), false, 'pregnancy.thought'],
    [L('hero.preg.denied'), createInput(h.self.pregnancy, 'denied', 'boolean', null, null, false, ['heroines', hKey, 'self', 'pregnancy', 'denied']), L('hero.preg.denied.tip'), false, 'pregnancy.denied'],
    [L('hero.preg.puzzled'), createInput(h.self.pregnancy, 'puzzled', 'boolean', null, null, false, ['heroines', hKey, 'self', 'pregnancy', 'puzzled']), L('hero.preg.puzzled.tip'), false, 'pregnancy.puzzled'],
    [L('hero.field.mark'), markEl, L('hero.field.mark.tip'), false, 'self.mark'],
    [L('hero.field.mark_seen'), createInput(h.self, 'mark_seen', 'boolean', null, null, false, ['heroines', hKey, 'self', 'mark_seen']), null, false, 'self.mark_seen'],
    [L('hero.field.report_due'), reportEl, L('hero.field.report_due.tip'), false, 'self.report_due']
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
    const emptyEl = document.createElement('div');
    emptyEl.style.color = '#7f849c';
    emptyEl.textContent = L('modal.adv.hero_sides_empty');
    sideCard.appendChild(emptyEl);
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
    if (side.met === undefined) side.met = false;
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

    const _advText = (k, fb) => { const t = L(k); return (t && t !== k) ? t : fb; };
    const sideRows = [
      [_advText('side.field.met', '曾見過面 (met)'), createInput(side, 'met', 'boolean', null, null, false, [...baseP, 'met']), _advText('side.field.met.tip', 'Save v52 新增：是否曾與該對象正式碰面（影響初次見面判定）。'), false, 'met'],
      [L('side.field.was_lover'), createInput(side, 'was_lover', 'boolean', null, null, false, [...baseP, 'was_lover']), L('side.field.was_lover.tip'), false, 'was_lover'],
      [L('side.field.surpass_count'), createInput(side, 'surpass_count', 'number', null, null, false, [...baseP, 'surpass_count']), L('side.field.surpass_count.tip'), false, 'surpass_count'],
      [L('side.field.faint_count'), createInput(side, 'faint_count', 'number', null, null, false, [...baseP, 'faint_count']), null, false, 'faint_count'],
      [L('side.field.unaware_sex'), createInput(side, 'unaware_sex_count', 'number', null, null, false, [...baseP, 'unaware_sex_count']), L('side.field.unaware_sex.tip'), false, 'unaware_sex_count'],
      [L('side.field.waver_to'), createAdvActorSelect(side, 'waver_to', { includePc: true, initPath: [...baseP, 'waver_to'] }), L('side.field.waver_to.tip'), false, 'waver_to'],
      [L('side.field.how'), createInput(side, 'how', 'text', null, null, false, [...baseP, 'how']), L('side.field.how.tip'), false, 'how'],
      [L('side.field.ex_reason'), createInput(side, 'ex_reason', 'text', null, null, false, [...baseP, 'ex_reason']), L('side.field.ex_reason.tip'), false, 'ex_reason'],
      [L('side.field.tiff_day'), createInput(side, 'tiff_day', 'number', null, null, false, [...baseP, 'tiff_day']), L('side.field.tiff_day.tip'), false, 'tiff_day'],
      [L('side.field.hate_tier'), createInput(side, 'hate_tier', 'text', null, null, false, [...baseP, 'hate_tier']), L('side.field.hate_tier.tip'), false, 'hate_tier'],
      [L('side.field.accepted'), createAcceptedHeroinesPills(side, hKey, baseP), L('side.field.accepted.tip'), true, 'accepted'],
      [L('side.field.date_count'), createInput(side, 'date_count', 'number', null, null, false, [...baseP, 'date_count']), null, false, 'date_count'],
      [L('side.field.together_count'), createInput(side, 'together_count', 'number', null, null, false, [...baseP, 'together_count']), null, false, 'together_count'],
      [L('side.field.jealous_days'), createInput(side, 'jealous_days', 'number', null, null, false, [...baseP, 'jealous_days']), null, false, 'jealous_days'],
      [L('side.field.atone_days'), createInput(side, 'atone_days', 'number', null, null, false, [...baseP, 'atone_days']), null, false, 'atone_days'],
      [L('side.field.low_mood_days'), createInput(side, 'low_mood_days', 'number', null, null, false, [...baseP, 'low_mood_days']), L('side.field.low_mood_days.tip'), false, 'low_mood_days'],
      [L('side.field.mood_block_days'), createInput(side, 'mood_block_days', 'number', null, null, false, [...baseP, 'mood_block_days']), null, false, 'mood_block_days'],
      [L('side.field.assaults'), createInput(side, 'remembered_assaults', 'number', null, null, false, [...baseP, 'remembered_assaults']), L('side.field.negative_clear.tip'), false, 'remembered_assaults'],
      [L('side.field.coercions'), createInput(side, 'remembered_coercions', 'number', null, null, false, [...baseP, 'remembered_coercions']), L('side.field.negative_clear.tip'), false, 'remembered_coercions'],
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
  goneRo.title = L('man.field.gone.tip');

  const grid = document.createElement('div');
  grid.className = 'grid modal-grid-3';

  grid.appendChild(buildCard(L('modal.adv.man_card_cmd'), [
    [L('man.field.hands_off_id'), createInput(man.hands_off, 'id', 'text', 'target_heroine', null, false, ['men', manKey, 'hands_off', 'id']), null, false, 'hands_off.id'],
    [L('man.field.hands_off_days'), createInput(man.hands_off, 'days', 'number', null, null, false, ['men', manKey, 'hands_off', 'days']), null, false, 'hands_off.days'],
    [L('man.field.steer_id'), createInput(man.steer, 'id', 'text', 'target_heroine', null, false, ['men', manKey, 'steer', 'id']), null, false, 'steer.id'],
    [L('man.field.steer_days'), createInput(man.steer, 'days', 'number', null, null, false, ['men', manKey, 'steer', 'days']), null, false, 'steer.days'],
    [L('man.field.today'), createInput(man, 'today', 'text', 'target_heroine', null, false, ['men', manKey, 'today']), null, false, 'today'],
    [L('man.field.idle_slots'), createInput(man, 'idle_slots', 'number', null, null, false, ['men', manKey, 'idle_slots']), null, false, 'idle_slots'],
    [L('man.field.since_day'), createInput(man, 'since_day', 'number', null, null, false, ['men', manKey, 'since_day']), null, false, 'since_day'],
    [L('man.field.initiative'), createInput(man, 'initiative', 'number', null, null, false, ['men', manKey, 'initiative']), null, false, 'initiative']
  ]));

  const manStatusRows = [
    [L('man.field.numbed_day'), createInput(man, 'numbed_day', 'number', null, null, false, ['men', manKey, 'numbed_day']), L('man.field.numbed_day.tip'), false, 'numbed_day'],
    [L('man.field.gone'), goneRo, L('man.field.gone.tip'), false, 'gone'],
    [L('stat.hypno'), createInput(noncon, 'hypno', 'boolean', null, null, false, ['men', manKey, 'pack', 'noncon', 'hypno']), null, false, 'pack.noncon.hypno'],
    [L('stat.sleep_drug'), createInput(noncon, 'sleep_drug', 'boolean', null, null, false, ['men', manKey, 'pack', 'noncon', 'sleep_drug']), null, false, 'pack.noncon.sleep_drug']
  ];

  // 房客攻略結果欄位：won（已收服）與 tossed（已放棄）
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
    [L('man.field.won'), wonWrap, L('man.field.won.tip'), false, 'won'],
    [L('man.field.tossed'), tossedWrap, L('man.field.tossed.tip'), false, 'tossed']
  );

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
      noncon.held = { about: man.target || 'sakuya', day: Number(saveData.day) || 1, kind: 'cheat' };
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