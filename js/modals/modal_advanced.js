// === 共用彈窗：主角 / 女角 / 男角「進階與待驗證欄位」（v4.9.2：全面懶寫入防汙染 ＋ 補齊 pregnancy.alone） ===

let advHeroineSideActor = "pc";

function buildExperimentalBanner(text) {
  const div = document.createElement('div');
  div.className = 'hint';
  div.style.cssText = 'border-left:3px solid #f9e2af; color:#f9e2af; margin-bottom:12px;';
  div.innerHTML = L('modal.adv.banner_html', { text: text || L('modal.adv.banner_default') });
  return div;
}

// B7A-BUG-02：進階彈窗通用懶寫入控制項（純瀏覽零寫入；修改才落盤；還原至原檔不存在鍵時自動 delete）
function createLazyAdvInput(getTarget, ensureTarget, prop, defaultVal, type = 'text', optionKey = null, initPath = null, onAfterDelete = null) {
  const curTarget = getTarget();
  const hasCur = Boolean(curTarget && Object.prototype.hasOwnProperty.call(curTarget, prop));
  const curVal = hasCur ? curTarget[prop] : defaultVal;
  const initVal = initPath ? getInitialByPath(initPath) : undefined;
  const hadInit = initVal !== undefined;

  const norm = (v) => {
    if (type === 'boolean') return Boolean(v);
    if (type === 'number') return Number(v ?? defaultVal ?? 0);
    return String(v ?? defaultVal ?? '');
  };

  const proxyObj = { [prop]: curVal };
  const ctrlEl = createInput(proxyObj, prop, type, optionKey, (nextVal) => {
    if (!hadInit && norm(nextVal) === norm(defaultVal)) {
      const t = getTarget();
      if (t && Object.prototype.hasOwnProperty.call(t, prop)) {
        delete t[prop];
        if (typeof onAfterDelete === 'function') onAfterDelete();
      }
    } else {
      const t = ensureTarget();
      t[prop] = nextVal;
    }
  }, false, hadInit ? initPath : null);

  if (!hadInit && hasCur && norm(curVal) !== norm(defaultVal)) {
    const revBtn = document.createElement('button');
    revBtn.type = 'button';
    revBtn.className = 'revert-btn';
    const defDisp = defaultVal === '' ? L('common.none') : String(defaultVal);
    revBtn.title = L('common.revert_to', { val: defDisp });
    revBtn.textContent = '↺';
    revBtn.onclick = () => {
      const t = getTarget();
      if (t && Object.prototype.hasOwnProperty.call(t, prop)) {
        delete t[prop];
        if (typeof onAfterDelete === 'function') onAfterDelete();
      }
      notifyDataChanged();
    };
    ctrlEl.insertBefore(revBtn, ctrlEl.firstChild);
  }
  return ctrlEl;
}

// 共用下拉選單：指定對象（支援懶寫入、保留已離開男角或原值防遺失；B7A-BUG-06 復原鈕 ↺ 一律置左並補 type="button"）
function createAdvActorSelect(targetOrGetter, prop, { includePc = true, includeUnknown = false, initPath = null, ensureTarget = null, onAfterDelete = null } = {}) {
  const getTarget = typeof targetOrGetter === 'function' ? targetOrGetter : () => targetOrGetter;
  const ensureFn = typeof ensureTarget === 'function' ? ensureTarget : getTarget;

  const wrap = document.createElement('div');
  wrap.className = 'ctrl-wrap';

  const curTarget = getTarget();
  const hasCur = Boolean(curTarget && Object.prototype.hasOwnProperty.call(curTarget, prop));
  const curVal = hasCur ? (curTarget[prop] ?? '') : '';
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

  const initVal = initPath ? getInitialByPath(initPath) : undefined;
  const hadInit = initVal !== undefined;
  const normInit = hadInit ? String(initVal) : '';

  sel.value = curVal;
  sel.onchange = (e) => {
    const v = e.target.value;
    if (!hadInit && v === '') {
      const t = getTarget();
      if (t && Object.prototype.hasOwnProperty.call(t, prop)) {
        delete t[prop];
        if (typeof onAfterDelete === 'function') onAfterDelete();
      }
    } else {
      const t = ensureFn();
      if (t) t[prop] = v;
    }
    notifyDataChanged();
  };

  // B7A-BUG-06：復原鈕 ↺ 一律置於 <select> 左側並補齊 type="button"
  if (initPath && String(curVal) !== normInit) {
    const revBtn = document.createElement('button');
    revBtn.type = 'button';
    revBtn.className = 'revert-btn';
    revBtn.title = L('common.revert_to', { val: normInit || L('common.none') });
    revBtn.textContent = '↺';
    revBtn.onclick = () => {
      if (hadInit) {
        const t = ensureFn();
        if (t) t[prop] = structuredClone(initVal);
      } else {
        const t = getTarget();
        if (t && Object.prototype.hasOwnProperty.call(t, prop)) {
          delete t[prop];
          if (typeof onAfterDelete === 'function') onAfterDelete();
        }
      }
      notifyDataChanged();
    };
    wrap.appendChild(revBtn);
  }
  wrap.appendChild(sel);

  return wrap;
}

// 女角默許對方劈腿／後宮名單（同步維護 accepted 與 accept_how；純瀏覽零寫入）
function createAcceptedHeroinesPills(side, hKey, baseP) {
  const curAcc = Array.isArray(side.accepted) ? side.accepted : [];
  const curHow = (side.accept_how && typeof side.accept_how === 'object') ? side.accept_how : {};
  const otherHeroines = getAllHeroineKeys().filter(k => k !== hKey);
  const rawInitAcc = getInitialByPath([...baseP, 'accepted']);
  const rawInitHow = getInitialByPath([...baseP, 'accept_how']);
  const initAcc = Array.isArray(rawInitAcc) ? rawInitAcc : [];

  const wrap = document.createElement('div');
  wrap.className = 'pill-group';
  let changed = false;

  otherHeroines.forEach(ok => {
    const isOn = curAcc.includes(ok);
    const wasOn = initAcc.includes(ok);
    if (isOn !== wasOn) changed = true;

    const pill = document.createElement('span');
    pill.className = `pill ${isOn ? 'selected' : ''}`;
    pill.textContent = getHeroineName(ok, true);
    const howVal = curHow[ok];
    pill.title = howVal ? `${ok} (${howVal})` : ok;
    pill.onclick = () => {
      if (!Array.isArray(side.accepted)) side.accepted = [];
      if (!side.accept_how || typeof side.accept_how !== 'object') side.accept_how = {};
      if (isOn) {
        side.accepted = side.accepted.filter(x => x !== ok);
        delete side.accept_how[ok];
        if (rawInitAcc === undefined && side.accepted.length === 0) delete side.accepted;
        if (rawInitHow === undefined && Object.keys(side.accept_how).length === 0) delete side.accept_how;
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
    revBtn.type = 'button';
    revBtn.className = 'revert-btn';
    revBtn.title = L('common.revert_group');
    revBtn.textContent = '↺';
    revBtn.onclick = () => {
      if (rawInitAcc === undefined) delete side.accepted;
      else side.accepted = structuredClone(rawInitAcc);
      if (rawInitHow === undefined) delete side.accept_how;
      else side.accept_how = structuredClone(rawInitHow);
      notifyDataChanged();
    };
    wrap.insertBefore(revBtn, wrap.firstChild);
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
  const pc = saveData?.pc;
  if (!pc) {
    if (typeof closeModal === 'function') closeModal();
    return;
  }

  const getExpPast = () => pc.exp_past || null;
  const ensureExpPast = () => {
    if (!pc.exp_past || typeof pc.exp_past !== 'object') pc.exp_past = {};
    return pc.exp_past;
  };
  const cleanExpPast = () => {
    if (initialSaveData?.pc?.exp_past === undefined && pc.exp_past && Object.keys(pc.exp_past).length === 0) {
      delete pc.exp_past;
    }
  };

  const getNoncon = () => saveData.pack?.noncon || null;
  const ensureNoncon = () => {
    if (!saveData.pack || typeof saveData.pack !== 'object') saveData.pack = {};
    if (!saveData.pack.noncon || typeof saveData.pack.noncon !== 'object') saveData.pack.noncon = {};
    return saveData.pack.noncon;
  };
  const getDevice = () => saveData.pack?.noncon?.device || null;
  const ensureDevice = () => {
    const nc = ensureNoncon();
    if (!nc.device || typeof nc.device !== 'object') nc.device = {};
    return nc.device;
  };
  const cleanDevice = () => {
    const nc = getNoncon();
    if (initialSaveData?.pack?.noncon?.device === undefined && nc?.device && Object.keys(nc.device).length === 0) {
      delete nc.device;
    }
    if (initialSaveData?.pack?.noncon === undefined && nc && Object.keys(nc).length === 0) {
      delete saveData.pack.noncon;
    }
    if (initialSaveData?.pack === undefined && saveData.pack && Object.keys(saveData.pack).length === 0) {
      delete saveData.pack;
    }
  };

  body.appendChild(buildExperimentalBanner(L('modal.adv.pc_banner')));

  const grid = document.createElement('div');
  grid.className = 'grid modal-grid-2';

  grid.appendChild(buildCard(L('modal.adv.pc_card_extra'), [
    [L('pc.field.build'), createLazyAdvInput(() => pc, () => pc, 'build', '', 'text', null, ['pc', 'build']), L('pc.field.build.tip'), false, 'pc.build'],
    [L('pc.field.title'), createLazyAdvInput(() => pc, () => pc, 'title', '', 'text', null, ['pc', 'title']), L('pc.field.title.tip'), false, 'pc.title'],
    [L('pc.field.skip_days'), createLazyAdvInput(() => pc, () => pc, 'skip_days', 0, 'number', null, ['pc', 'skip_days']), null, false, 'pc.skip_days'],
    [L('pc.field.stamina_day'), createLazyAdvInput(() => pc, () => pc, 'stamina_day', 0, 'number', null, ['pc', 'stamina_day']), L('pc.field.stamina_day.tip'), false, 'pc.stamina_day'],
    [L('pc.field.companion'), createLazyAdvInput(() => pc, () => pc, 'companion', '', 'text', null, ['pc', 'companion']), L('pc.field.companion.tip'), false, 'pc.companion'],
    [L('pc.field.companion_mode'), createLazyAdvInput(() => pc, () => pc, 'companion_mode', '', 'text', null, ['pc', 'companion_mode']), null, false, 'pc.companion_mode'],
    [L('pc.field.exp_count'), createLazyAdvInput(getExpPast, ensureExpPast, 'count', 0, 'number', null, ['pc', 'exp_past', 'count'], cleanExpPast), null, false, 'pc.exp_past.count'],
    [L('pc.field.exp_partners'), createLazyAdvInput(getExpPast, ensureExpPast, 'partners', 0, 'number', null, ['pc', 'exp_past', 'partners'], cleanExpPast), null, false, 'pc.exp_past.partners']
  ]));

  grid.appendChild(buildCard(L('modal.adv.pc_card_noncon'), [
    [L('pc.field.hypno_cast'), createLazyAdvInput(getNoncon, ensureNoncon, 'hypno_cast', false, 'boolean', null, ['pack', 'noncon', 'hypno_cast'], cleanDevice), null, false, 'pack.noncon.hypno_cast'],
    [L('pc.field.dev_owned'), createLazyAdvInput(getDevice, ensureDevice, 'owned', false, 'boolean', null, ['pack', 'noncon', 'device', 'owned'], cleanDevice), null, false, 'pack.noncon.device.owned'],
    [L('pc.field.dev_stage'), createLazyAdvInput(getDevice, ensureDevice, 'stage', 0, 'number', null, ['pack', 'noncon', 'device', 'stage'], cleanDevice), null, false, 'pack.noncon.device.stage'],
    [L('pc.field.dev_full'), createLazyAdvInput(getDevice, ensureDevice, 'full', false, 'boolean', null, ['pack', 'noncon', 'device', 'full'], cleanDevice), null, false, 'pack.noncon.device.full']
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
  const h = saveData?.heroines?.[hKey];
  if (!h) {
    if (typeof closeModal === 'function') closeModal();
    return;
  }

  // 懶讀取／按需建立輔助（純開啟瀏覽零寫入）
  const getSelf = () => h.self || null;
  const ensureSelf = () => {
    if (!h.self || typeof h.self !== 'object') h.self = {};
    return h.self;
  };
  const getPreg = () => h.self?.pregnancy || null;
  const ensurePreg = () => {
    const s = ensureSelf();
    if (!s.pregnancy || typeof s.pregnancy !== 'object') s.pregnancy = {};
    return s.pregnancy;
  };
  const cleanPreg = () => {
    if (initialSaveData?.heroines?.[hKey]?.self?.pregnancy === undefined && h.self?.pregnancy && Object.keys(h.self.pregnancy).length === 0) {
      delete h.self.pregnancy;
    }
  };
  const getTc = () => (h.talent_counts && typeof h.talent_counts === 'object') ? h.talent_counts : null;
  const ensureTc = () => {
    if (!h.talent_counts || typeof h.talent_counts !== 'object') h.talent_counts = {};
    return h.talent_counts;
  };
  const cleanTc = () => {
    if (initialSaveData?.heroines?.[hKey]?.talent_counts === undefined && h.talent_counts && Object.keys(h.talent_counts).length === 0) {
      delete h.talent_counts;
    }
  };
  const getHNoncon = () => h.pack?.noncon || null;
  const ensureHNoncon = () => {
    if (!h.pack || typeof h.pack !== 'object') h.pack = {};
    if (!h.pack.noncon || typeof h.pack.noncon !== 'object') h.pack.noncon = {};
    return h.pack.noncon;
  };
  const cleanHNoncon = () => {
    const nc = getHNoncon();
    if (initialSaveData?.heroines?.[hKey]?.pack?.noncon === undefined && nc && Object.keys(nc).length === 0) {
      delete h.pack.noncon;
    }
    if (initialSaveData?.heroines?.[hKey]?.pack === undefined && h.pack && Object.keys(h.pack).length === 0) {
      delete h.pack;
    }
  };

  body.appendChild(buildExperimentalBanner(L('modal.adv.hero_banner')));

  const grid = document.createElement('div');
  grid.className = 'grid modal-grid-3';

  // --- 卡片 1：自身進階狀態 ---
  const favIds = (typeof HEROINE_FAVORITE_GIFTS !== 'undefined' && HEROINE_FAVORITE_GIFTS[hKey]) || [];
  const itemLabelMap = new Map(VERIFIED_ITEMS.map(i => [i.id, i.label]));
  const curFavKnown = Array.isArray(h.favorites_known) ? h.favorites_known : [];
  const favSpecs = favIds.map(id => ({ id, label: itemLabelMap.get(id) || id }));
  curFavKnown.forEach(id => {
    if (!favSpecs.some(s => s.id === id)) favSpecs.push({ id, label: L('common.raw_val', { val: id }) });
  });
  const favBindTarget = Array.isArray(h.favorites_known) ? h : { favorites_known: [...curFavKnown] };
  const favPillsEl = createArrayTogglePills(favBindTarget, 'favorites_known', favSpecs, ['heroines', hKey, 'favorites_known'], false, () => {
    if (favBindTarget !== h) {
      const hadInitFav = initialSaveData?.heroines?.[hKey]?.favorites_known !== undefined;
      if (!hadInitFav && favBindTarget.favorites_known.length === 0) {
        delete h.favorites_known;
      } else {
        h.favorites_known = [...favBindTarget.favorites_known];
      }
    }
  });

  // B7A-BUG-06：女角服裝補齊左側 ↺ 復原鈕與 (raw: ...) 未知值保護（懶寫入）
  const clothingSelWrap = document.createElement('div');
  clothingSelWrap.className = 'ctrl-wrap';
  const hasCurClothing = Boolean(h.self && Object.prototype.hasOwnProperty.call(h.self, 'clothing'));
  const curClothing = hasCurClothing ? String(h.self.clothing ?? '') : 'normal';
  const initClothing = getInitialByPath(['heroines', hKey, 'self', 'clothing']);
  const hadInitClothing = initClothing !== undefined;
  const normInitClothing = hadInitClothing ? String(initClothing) : 'normal';

  const clothingOpts = [
    { v: 'normal', t: L('hero.field.clothing.normal') },
    { v: 'underwear', t: L('hero.field.clothing.underwear') },
    { v: 'nude', t: L('hero.field.clothing.nude') }
  ];
  const cSel = document.createElement('select');
  if (!clothingOpts.some(o => o.v === curClothing)) {
    const rawOpt = document.createElement('option');
    rawOpt.value = curClothing;
    rawOpt.textContent = L('common.raw_val', { val: curClothing || '(empty)' });
    rawOpt.selected = true;
    cSel.appendChild(rawOpt);
  }
  clothingOpts.forEach(opt => {
    const o = document.createElement('option');
    o.value = opt.v;
    o.textContent = opt.t;
    if (curClothing === opt.v) o.selected = true;
    cSel.appendChild(o);
  });
  cSel.onchange = (e) => {
    const nextV = e.target.value;
    if (!hadInitClothing && nextV === 'normal') {
      if (h.self) delete h.self.clothing;
    } else {
      ensureSelf().clothing = nextV;
    }
    notifyDataChanged();
  };
  if (curClothing !== normInitClothing) {
    const cRevBtn = document.createElement('button');
    cRevBtn.type = 'button';
    cRevBtn.className = 'revert-btn';
    cRevBtn.title = L('common.revert_to', { val: normInitClothing });
    cRevBtn.textContent = '↺';
    cRevBtn.onclick = () => {
      if (hadInitClothing) ensureSelf().clothing = structuredClone(initClothing);
      else if (h.self) delete h.self.clothing;
      notifyDataChanged();
    };
    clothingSelWrap.appendChild(cRevBtn);
  }
  clothingSelWrap.appendChild(cSel);

  // 固定歸宿覆寫（懶寫入 ＋ 左側 ↺ 復原鈕）
  const homeRoomWrap = (() => {
    const wrap = document.createElement('div');
    wrap.className = 'ctrl-wrap';
    const hasCurHome = Object.prototype.hasOwnProperty.call(h, 'home_room');
    const curVal = hasCurHome ? String(h.home_room || '') : '';
    const initVal = getInitialByPath(['heroines', hKey, 'home_room']);
    const hadInitHome = initVal !== undefined;
    const normInitHome = hadInitHome ? String(initVal) : '';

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
    sel.onchange = (e) => {
      const nextV = e.target.value;
      if (!hadInitHome && nextV === '') {
        delete h.home_room;
      } else {
        h.home_room = nextV;
      }
      notifyDataChanged();
    };
    if (curVal !== normInitHome) {
      const revBtn = document.createElement('button');
      revBtn.type = 'button';
      revBtn.className = 'revert-btn';
      revBtn.title = L('common.revert_to', { val: normInitHome || L('common.none') });
      revBtn.textContent = '↺';
      revBtn.onclick = () => {
        if (hadInitHome) h.home_room = structuredClone(initVal);
        else delete h.home_room;
        notifyDataChanged();
      };
      wrap.appendChild(revBtn);
    }
    wrap.appendChild(sel);
    return wrap;
  })();

  const leavingWrap = (() => {
    const lvWrap = document.createElement('div');
    lvWrap.style.cssText = 'display:flex; align-items:center; gap:6px; flex-wrap:wrap; justify-content:flex-end;';
    const lvEntries = (h.leaving && typeof h.leaving === 'object') ? Object.entries(h.leaving) : [];
    if (lvEntries.length === 0) {
      const noneTag = document.createElement('span');
      noneTag.className = 'mini-tag';
      noneTag.textContent = L('common.none');
      lvWrap.appendChild(noneTag);
    } else {
      const summary = lvEntries.map(([k, v]) => `${k}: ${typeof v === 'object' ? JSON.stringify(v) : v}`).join(' · ');
      const tag = document.createElement('span');
      tag.className = 'mini-tag warn';
      tag.textContent = summary;
      lvWrap.appendChild(tag);
      const clrBtn = document.createElement('button');
      clrBtn.type = 'button';
      clrBtn.className = 'small-btn danger-btn';
      clrBtn.textContent = L('modal.adv.btn_clear_leaving');
      clrBtn.onclick = () => { h.leaving = {}; notifyDataChanged(); };
      lvWrap.appendChild(clrBtn);
    }
    return lvWrap;
  })();

  grid.appendChild(buildCard(L('modal.adv.hero_card_self', { name: getHeroineName(hKey, true) }), [
    [L('hero.field.fav_known'), favPillsEl, L('hero.field.fav_known.tip'), true, 'favorites_known'],
    [L('hero.field.clothing'), clothingSelWrap, null, false, 'self.clothing'],
    [L('hero.field.drunk_asleep'), createLazyAdvInput(getSelf, ensureSelf, 'drunk_asleep', false, 'boolean', null, ['heroines', hKey, 'self', 'drunk_asleep']), null, false, 'self.drunk_asleep'],
    [L('hero.field.met_today'), createLazyAdvInput(getSelf, ensureSelf, 'met_today', false, 'boolean', null, ['heroines', hKey, 'self', 'met_today']), null, false, 'self.met_today'],
    [L('hero.field.company_today'), createLazyAdvInput(getSelf, ensureSelf, 'company_today', false, 'boolean', null, ['heroines', hKey, 'self', 'company_today']), null, false, 'self.company_today'],
    [L('hero.field.solo_checked'), createLazyAdvInput(getSelf, ensureSelf, 'solo_checked', false, 'boolean', null, ['heroines', hKey, 'self', 'solo_checked']), L('hero.field.solo_checked.tip'), false, 'self.solo_checked'],
    [L('hero.field.resident_since'), createLazyAdvInput(() => h, () => h, 'resident_since', 0, 'number', null, ['heroines', hKey, 'resident_since']), L('hero.field.resident_since.tip'), false, 'resident_since'],
    [L('hero.field.home_room'), homeRoomWrap, L('hero.field.home_room.tip'), false, 'home_room'],
    [L('hero.field.lodge_with'), createAdvActorSelect(() => h, 'lodge_with', { includePc: false, initPath: ['heroines', hKey, 'lodge_with'], ensureTarget: () => h }), L('hero.field.lodge_with.tip'), false, 'lodge_with'],
    [L('hero.field.body_lean'), createAdvActorSelect(getSelf, 'body_lean', { includePc: true, initPath: ['heroines', hKey, 'self', 'body_lean'], ensureTarget: ensureSelf }), L('hero.field.body_lean.tip'), false, 'self.body_lean'],
    [L('char.hero.lbl_spite'), createLazyAdvInput(getSelf, ensureSelf, 'spite_days', 0, 'number', null, ['heroines', hKey, 'self', 'spite_days']), null, false, 'self.spite_days'],
    [L('char.hero.lbl_heartbroken'), createLazyAdvInput(getSelf, ensureSelf, 'heartbroken_days', 0, 'number', null, ['heroines', hKey, 'self', 'heartbroken_days']), L('char.hero.tip_heartbroken'), false, 'self.heartbroken_days'],
    [L('hero.field.leave_grace'), createLazyAdvInput(() => h, () => h, 'leave_grace_until', -1, 'number', null, ['heroines', hKey, 'leave_grace_until']), L('hero.field.leave_grace.tip'), false, 'leave_grace_until'],
    [L('hero.field.leaving'), leavingWrap, L('hero.field.leaving.tip'), false, 'leaving'],
    [L('stat.hypno'), createLazyAdvInput(getHNoncon, ensureHNoncon, 'hypno', false, 'boolean', null, ['heroines', hKey, 'pack', 'noncon', 'hypno'], cleanHNoncon), null, false, 'pack.noncon.hypno'],
    [L('hero.field.hypno_depth'), createLazyAdvInput(getHNoncon, ensureHNoncon, 'depth', 0, 'number', null, ['heroines', hKey, 'pack', 'noncon', 'depth'], cleanHNoncon), null, false, 'pack.noncon.depth'],
    [L('stat.sleep_drug'), createLazyAdvInput(getHNoncon, ensureHNoncon, 'sleep_drug', false, 'boolean', null, ['heroines', hKey, 'pack', 'noncon', 'sleep_drug'], cleanHNoncon), null, false, 'pack.noncon.sleep_drug'],
    [L('hero.field.nap_day'), createLazyAdvInput(getHNoncon, ensureHNoncon, 'nap_day', -1, 'number', null, ['heroines', hKey, 'pack', 'noncon', 'nap_day'], cleanHNoncon), L('hero.field.nap_day.tip'), false, 'pack.noncon.nap_day']
  ]));

  // --- 卡片 2：後天素質計數、吻痕痕跡與傾訴排程 ---
  const markEl = document.createElement('div');
  markEl.style.cssText = 'display:flex; align-items:center; gap:6px; flex-wrap:wrap; justify-content:flex-end;';
  if (h.self?.mark && h.self.mark.by) {
    const mTag = document.createElement('span');
    mTag.className = 'mini-tag warn';
    mTag.textContent = `Day ${h.self.mark.day ?? '?'} · ${getShortActorLabel(h.self.mark.by)}`;
    markEl.appendChild(mTag);

    const clrMarkBtn = document.createElement('button');
    clrMarkBtn.type = 'button';
    clrMarkBtn.className = 'small-btn danger-btn';
    clrMarkBtn.textContent = L('modal.adv.btn_clear_mark');
    clrMarkBtn.onclick = () => {
      ensureSelf().mark = {};
      ensureSelf().mark_seen = false;
      notifyDataChanged();
    };
    markEl.appendChild(clrMarkBtn);
  } else {
    const noneTag = document.createElement('span');
    noneTag.className = 'mini-tag';
    noneTag.textContent = L('common.none');
    markEl.appendChild(noneTag);
  }

  const reportEl = document.createElement('div');
  reportEl.style.cssText = 'display:flex; align-items:center; gap:6px; flex-wrap:wrap; justify-content:flex-end;';
  if (h.self?.report_due && h.self.report_due.man) {
    const rTag = document.createElement('span');
    rTag.className = 'mini-tag info';
    rTag.textContent = `Day ${h.self.report_due.day ?? '?'} · ${getShortActorLabel(h.self.report_due.man)}`;
    reportEl.appendChild(rTag);

    const cancelRepBtn = document.createElement('button');
    cancelRepBtn.type = 'button';
    cancelRepBtn.className = 'small-btn danger-btn';
    cancelRepBtn.textContent = L('modal.adv.btn_cancel_report');
    cancelRepBtn.onclick = () => {
      if (h.self) delete h.self.report_due;
      notifyDataChanged();
    };
    reportEl.appendChild(cancelRepBtn);
  } else {
    const noneTag = document.createElement('span');
    noneTag.className = 'mini-tag';
    noneTag.textContent = L('common.none');
    reportEl.appendChild(noneTag);
  }

  const believesWrap = document.createElement('div');
  believesWrap.style.cssText = 'display:flex; align-items:center; gap:5px; flex-wrap:wrap; justify-content:flex-end;';
  believesWrap.appendChild(createAdvActorSelect(getPreg, 'believes', {
    includePc: true,
    includeUnknown: true,
    initPath: ['heroines', hKey, 'self', 'pregnancy', 'believes'],
    ensureTarget: ensurePreg,
    onAfterDelete: cleanPreg
  }));
  const syncBelBtn = document.createElement('button');
  syncBelBtn.type = 'button';
  syncBelBtn.className = 'small-btn green-btn';
  syncBelBtn.style.cssText = 'padding:3px 7px; font-size:0.76em;';
  syncBelBtn.textContent = L('modal.adv.btn_sync_believes');
  syncBelBtn.title = L('modal.adv.sync_believes_tip');
  syncBelBtn.onclick = () => {
    const targetBel = h.self?.pregnancy?.believes;
    if (!targetBel || targetBel === 'unknown') {
      alert(L('modal.ev.alert_pick_actor'));
      return;
    }
    const s = ensureSelf();
    if (!s.sexlog) s.sexlog = { all: {}, aware: {} };
    if (!s.sexlog.aware) s.sexlog.aware = {};
    syncPregnancyEvidenceChain(hKey, targetBel);
    alert(L('modal.ev.alert_synced', { hero: getHeroineName(hKey, true), actor: getActorDisplayName(targetBel) }));
    notifyDataChanged();
  };
  believesWrap.appendChild(syncBelBtn);

  // B7A-ENH-03：直呼 L(`prefix.${tk}`) 對齊 i18n Studio v2.5 靜態偵測
  const formatTalentKeyLabel = (tk) => {
    const acq = L(`hero.talent.acq.${tk}`);
    if (acq && acq !== `hero.talent.acq.${tk}`) return acq;
    const rel = L(`side.rel.${tk}`);
    if (rel && rel !== `side.rel.${tk}`) return rel;
    const inn = L(`hero.talent.innate.${tk}`);
    if (inn && inn !== `hero.talent.innate.${tk}`) return inn;
    return tk;
  };

  // 1) 後天素質詢問冷卻 (talent_ask)
  const askEl = document.createElement('div');
  askEl.style.cssText = 'display:flex; align-items:center; gap:5px; flex-wrap:wrap; justify-content:flex-end;';
  const askEntries = Object.entries(h.talent_ask || {});
  if (askEntries.length === 0) {
    const noneTag = document.createElement('span');
    noneTag.className = 'mini-tag';
    noneTag.textContent = L('common.none');
    askEl.appendChild(noneTag);
  } else {
    askEntries.forEach(([tk, tv]) => {
      const chip = document.createElement('span');
      chip.className = 'mini-tag info';
      chip.textContent = `${formatTalentKeyLabel(tk)}: ${tv} `;
      const x = document.createElement('span');
      x.textContent = '✕';
      x.style.cssText = 'color:#f38ba8; cursor:pointer; font-weight:bold;';
      x.title = L('modal.adv.btn_del_ask_tip');
      x.onclick = () => { if (h.talent_ask) delete h.talent_ask[tk]; notifyDataChanged(); };
      chip.appendChild(x);
      askEl.appendChild(chip);
    });
    if (askEntries.length > 1) {
      const clrAskBtn = document.createElement('button');
      clrAskBtn.type = 'button';
      clrAskBtn.className = 'small-btn danger-btn';
      clrAskBtn.textContent = L('modal.adv.btn_clear_ask');
      clrAskBtn.onclick = () => { h.talent_ask = {}; notifyDataChanged(); };
      askEl.appendChild(clrAskBtn);
    }
  }

  // 2) 拒絕轉化（淫亂／服從）不再詢問清單 (ask_off[])
  const askOffEl = document.createElement('div');
  askOffEl.style.cssText = 'display:flex; align-items:center; gap:5px; flex-wrap:wrap; justify-content:flex-end;';
  const askOffArr = Array.isArray(h.ask_off) ? h.ask_off : [];
  if (askOffArr.length === 0) {
    const noneTag = document.createElement('span');
    noneTag.className = 'mini-tag';
    noneTag.textContent = L('common.none');
    askOffEl.appendChild(noneTag);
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
      x.onclick = () => { if (Array.isArray(h.ask_off)) h.ask_off.splice(idx, 1); notifyDataChanged(); };
      chip.appendChild(x);
      askOffEl.appendChild(chip);
    });
    if (askOffArr.length > 1) {
      const clrOffBtn = document.createElement('button');
      clrOffBtn.type = 'button';
      clrOffBtn.className = 'small-btn danger-btn';
      clrOffBtn.textContent = L('modal.adv.btn_clear_ask');
      clrOffBtn.onclick = () => { h.ask_off = []; notifyDataChanged(); };
      askOffEl.appendChild(clrOffBtn);
    }
  }

  grid.appendChild(buildCard(L('modal.adv.hero_card_counts'), [
    [L('hero.tc.orgasms'), createLazyAdvInput(getTc, ensureTc, 'orgasms', 0, 'number', null, ['heroines', hKey, 'talent_counts', 'orgasms'], cleanTc), L('hero.tc.tip'), false, 'talent_counts.orgasms'],
    [L('hero.tc.creampies'), createLazyAdvInput(getTc, ensureTc, 'creampies', 0, 'number', null, ['heroines', hKey, 'talent_counts', 'creampies'], cleanTc), L('hero.tc.creampies.tip'), false, 'talent_counts.creampies'],
    [L('hero.tc.cheats'), createLazyAdvInput(getTc, ensureTc, 'cheats', 0, 'number', null, ['heroines', hKey, 'talent_counts', 'cheats'], cleanTc), L('hero.tc.tip'), false, 'talent_counts.cheats'],
    [L('hero.tc.paid_sex'), createLazyAdvInput(getTc, ensureTc, 'paid_sex', 0, 'number', null, ['heroines', hKey, 'talent_counts', 'paid_sex'], cleanTc), L('hero.tc.tip'), false, 'talent_counts.paid_sex'],
    [L('hero.tc.reports_man'), createLazyAdvInput(getTc, ensureTc, 'reports_man', 0, 'number', null, ['heroines', hKey, 'talent_counts', 'reports_man'], cleanTc), L('hero.tc.tip'), false, 'talent_counts.reports_man'],
    [L('hero.tc.body_paid'), createLazyAdvInput(getTc, ensureTc, 'body_paid', 0, 'number', null, ['heroines', hKey, 'talent_counts', 'body_paid'], cleanTc), L('hero.tc.tip'), false, 'talent_counts.body_paid'],
    [L('hero.tc.public_orgasms'), createLazyAdvInput(getTc, ensureTc, 'public_orgasms', 0, 'number', null, ['heroines', hKey, 'talent_counts', 'public_orgasms'], cleanTc), L('hero.tc.tip'), false, 'talent_counts.public_orgasms'],
    [L('hero.tc.forced'), createLazyAdvInput(getTc, ensureTc, 'forced', 0, 'number', null, ['heroines', hKey, 'talent_counts', 'forced'], cleanTc), L('hero.tc.tip'), false, 'talent_counts.forced'],
    [L('hero.field.talent_ask'), askEl, L('hero.field.talent_ask.tip'), false, 'talent_ask'],
    [L('hero.field.ask_off'), askOffEl, L('hero.field.ask_off.tip'), false, 'ask_off'],
    [L('char.hero.preg_by'), createAdvActorSelect(getPreg, 'by', { includePc: true, initPath: ['heroines', hKey, 'self', 'pregnancy', 'by'], ensureTarget: ensurePreg, onAfterDelete: cleanPreg }), null, false, 'pregnancy.by'],
    [L('char.hero.preg_believes'), believesWrap, L('modal.adv.sync_believes_tip'), false, 'pregnancy.believes'],
    [L('char.hero.preg_raised_by'), createAdvActorSelect(getPreg, 'raised_by', { includePc: true, initPath: ['heroines', hKey, 'self', 'pregnancy', 'raised_by'], ensureTarget: ensurePreg, onAfterDelete: cleanPreg }), null, false, 'pregnancy.raised_by'],
    [L('hero.preg.conceived_how'), createLazyAdvInput(getPreg, ensurePreg, 'conceived_how', '', 'text', null, ['heroines', hKey, 'self', 'pregnancy', 'conceived_how'], cleanPreg), L('hero.preg.conceived_how.tip'), false, 'pregnancy.conceived_how'],
    [L('hero.preg.thought'), createLazyAdvInput(getPreg, ensurePreg, 'thought', false, 'boolean', null, ['heroines', hKey, 'self', 'pregnancy', 'thought'], cleanPreg), L('hero.preg.thought.tip'), false, 'pregnancy.thought'],
    [L('hero.preg.denied'), createLazyAdvInput(getPreg, ensurePreg, 'denied', false, 'boolean', null, ['heroines', hKey, 'self', 'pregnancy', 'denied'], cleanPreg), L('hero.preg.denied.tip'), false, 'pregnancy.denied'],
    // B7A-BUG-07：補齊 v4.9.1 實測之 pregnancy.alone（獨自扶養）懶寫入布林開關
    [L('hero.preg.alone'), createLazyAdvInput(getPreg, ensurePreg, 'alone', false, 'boolean', null, ['heroines', hKey, 'self', 'pregnancy', 'alone'], cleanPreg), L('hero.preg.alone.tip'), false, 'pregnancy.alone'],
    [L('hero.preg.puzzled'), createLazyAdvInput(getPreg, ensurePreg, 'puzzled', false, 'boolean', null, ['heroines', hKey, 'self', 'pregnancy', 'puzzled'], cleanPreg), L('hero.preg.puzzled.tip'), false, 'pregnancy.puzzled'],
    [L('hero.field.mark'), markEl, L('hero.field.mark.tip'), false, 'self.mark'],
    [L('hero.field.mark_seen'), createLazyAdvInput(getSelf, ensureSelf, 'mark_seen', false, 'boolean', null, ['heroines', hKey, 'self', 'mark_seen']), null, false, 'self.mark_seen'],
    [L('hero.field.report_due'), reportEl, L('hero.field.report_due.tip'), false, 'self.report_due']
  ]));

  // --- 卡片 3：對象關係進階計數（全面懶寫入，純瀏覽不建立任何預設鍵） ---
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
    const getSide = () => side;
    const ensureSide = () => side;

    const sideRows = [
      [L('side.field.met'), createLazyAdvInput(getSide, ensureSide, 'met', false, 'boolean', null, [...baseP, 'met']), L('side.field.met.tip'), false, 'met'],
      [L('side.field.was_lover'), createLazyAdvInput(getSide, ensureSide, 'was_lover', false, 'boolean', null, [...baseP, 'was_lover']), L('side.field.was_lover.tip'), false, 'was_lover'],
      [L('side.field.surpass_count'), createLazyAdvInput(getSide, ensureSide, 'surpass_count', 0, 'number', null, [...baseP, 'surpass_count']), L('side.field.surpass_count.tip'), false, 'surpass_count'],
      [L('side.field.faint_count'), createLazyAdvInput(getSide, ensureSide, 'faint_count', 0, 'number', null, [...baseP, 'faint_count']), null, false, 'faint_count'],
      [L('side.field.unaware_sex'), createLazyAdvInput(getSide, ensureSide, 'unaware_sex_count', 0, 'number', null, [...baseP, 'unaware_sex_count']), L('side.field.unaware_sex.tip'), false, 'unaware_sex_count'],
      [L('side.field.waver_to'), createAdvActorSelect(getSide, 'waver_to', { includePc: true, initPath: [...baseP, 'waver_to'], ensureTarget: ensureSide }), L('side.field.waver_to.tip'), false, 'waver_to'],
      [L('side.field.how'), createLazyAdvInput(getSide, ensureSide, 'how', '', 'text', null, [...baseP, 'how']), L('side.field.how.tip'), false, 'how'],
      [L('side.field.ex_reason'), createLazyAdvInput(getSide, ensureSide, 'ex_reason', '', 'text', null, [...baseP, 'ex_reason']), L('side.field.ex_reason.tip'), false, 'ex_reason'],
      [L('side.field.tiff_day'), createLazyAdvInput(getSide, ensureSide, 'tiff_day', 0, 'number', null, [...baseP, 'tiff_day']), L('side.field.tiff_day.tip'), false, 'tiff_day'],
      [L('side.field.hate_tier'), createLazyAdvInput(getSide, ensureSide, 'hate_tier', '', 'text', null, [...baseP, 'hate_tier']), L('side.field.hate_tier.tip'), false, 'hate_tier'],
      [L('side.field.accepted'), createAcceptedHeroinesPills(side, hKey, baseP), L('side.field.accepted.tip'), true, 'accepted'],
      [L('side.field.date_count'), createLazyAdvInput(getSide, ensureSide, 'date_count', 0, 'number', null, [...baseP, 'date_count']), null, false, 'date_count'],
      [L('side.field.together_count'), createLazyAdvInput(getSide, ensureSide, 'together_count', 0, 'number', null, [...baseP, 'together_count']), null, false, 'together_count'],
      [L('side.field.jealous_days'), createLazyAdvInput(getSide, ensureSide, 'jealous_days', 0, 'number', null, [...baseP, 'jealous_days']), null, false, 'jealous_days'],
      [L('side.field.atone_days'), createLazyAdvInput(getSide, ensureSide, 'atone_days', 0, 'number', null, [...baseP, 'atone_days']), null, false, 'atone_days'],
      [L('side.field.low_mood_days'), createLazyAdvInput(getSide, ensureSide, 'low_mood_days', 0, 'number', null, [...baseP, 'low_mood_days']), L('side.field.low_mood_days.tip'), false, 'low_mood_days'],
      [L('side.field.mood_block_days'), createLazyAdvInput(getSide, ensureSide, 'mood_block_days', 0, 'number', null, [...baseP, 'mood_block_days']), null, false, 'mood_block_days'],
      [L('side.field.assaults'), createLazyAdvInput(getSide, ensureSide, 'remembered_assaults', 0, 'number', null, [...baseP, 'remembered_assaults']), L('side.field.negative_clear.tip'), false, 'remembered_assaults'],
      [L('side.field.coercions'), createLazyAdvInput(getSide, ensureSide, 'remembered_coercions', 0, 'number', null, [...baseP, 'remembered_coercions']), L('side.field.negative_clear.tip'), false, 'remembered_coercions'],
      [L('rel.avoid_until'), createLazyAdvInput(getSide, ensureSide, 'avoid_until', 0, 'number', null, [...baseP, 'avoid_until']), L('char.hero.tip_avoid'), false, 'avoid_until'],
      [L('rel.lend_level'), createLazyAdvInput(getSide, ensureSide, 'lend_level', 'all', 'text', 'lend_level', [...baseP, 'lend_level']), null, false, 'lend_level']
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
  const man = saveData?.men?.[manKey];
  if (!man) {
    if (typeof closeModal === 'function') closeModal();
    return;
  }

  // B7A-BUG-02：房客進階欄位全面懶寫入
  const getHandsOff = () => man.hands_off || null;
  const ensureHandsOff = () => {
    if (!man.hands_off || typeof man.hands_off !== 'object') man.hands_off = {};
    return man.hands_off;
  };
  const cleanHandsOff = () => {
    if (initialSaveData?.men?.[manKey]?.hands_off === undefined && man.hands_off && Object.keys(man.hands_off).length === 0) {
      delete man.hands_off;
    }
  };

  const getSteer = () => man.steer || null;
  const ensureSteer = () => {
    if (!man.steer || typeof man.steer !== 'object') man.steer = {};
    return man.steer;
  };
  const cleanSteer = () => {
    if (initialSaveData?.men?.[manKey]?.steer === undefined && man.steer && Object.keys(man.steer).length === 0) {
      delete man.steer;
    }
  };

  const getManNoncon = () => man.pack?.noncon || null;
  const ensureManNoncon = () => {
    if (!man.pack || typeof man.pack !== 'object') man.pack = {};
    if (!man.pack.noncon || typeof man.pack.noncon !== 'object') man.pack.noncon = {};
    return man.pack.noncon;
  };
  const cleanManNoncon = () => {
    const nc = getManNoncon();
    if (initialSaveData?.men?.[manKey]?.pack?.noncon === undefined && nc && Object.keys(nc).length === 0) {
      delete man.pack.noncon;
    }
    if (initialSaveData?.men?.[manKey]?.pack === undefined && man.pack && Object.keys(man.pack).length === 0) {
      delete man.pack;
    }
  };

  body.appendChild(buildExperimentalBanner(L('modal.adv.man_banner')));

  const goneRo = document.createElement('span');
  goneRo.className = `mini-tag ${man.gone ? 'warn' : ''}`;
  goneRo.textContent = man.gone ? L('common.yes') : L('common.no');
  goneRo.title = L('man.field.gone.tip');

  const grid = document.createElement('div');
  grid.className = 'grid modal-grid-3';

  grid.appendChild(buildCard(L('modal.adv.man_card_cmd'), [
    [L('man.field.hands_off_id'), createLazyAdvInput(getHandsOff, ensureHandsOff, 'id', '', 'text', 'target_heroine', ['men', manKey, 'hands_off', 'id'], cleanHandsOff), null, false, 'hands_off.id'],
    [L('man.field.hands_off_days'), createLazyAdvInput(getHandsOff, ensureHandsOff, 'days', 0, 'number', null, ['men', manKey, 'hands_off', 'days'], cleanHandsOff), null, false, 'hands_off.days'],
    [L('man.field.steer_id'), createLazyAdvInput(getSteer, ensureSteer, 'id', '', 'text', 'target_heroine', ['men', manKey, 'steer', 'id'], cleanSteer), null, false, 'steer.id'],
    [L('man.field.steer_days'), createLazyAdvInput(getSteer, ensureSteer, 'days', 0, 'number', null, ['men', manKey, 'steer', 'days'], cleanSteer), null, false, 'steer.days'],
    [L('man.field.today'), createLazyAdvInput(() => man, () => man, 'today', '', 'text', 'target_heroine', ['men', manKey, 'today']), null, false, 'today'],
    [L('man.field.idle_slots'), createLazyAdvInput(() => man, () => man, 'idle_slots', 0, 'number', null, ['men', manKey, 'idle_slots']), null, false, 'idle_slots'],
    [L('man.field.since_day'), createLazyAdvInput(() => man, () => man, 'since_day', 0, 'number', null, ['men', manKey, 'since_day']), null, false, 'since_day'],
    [L('man.field.initiative'), createLazyAdvInput(() => man, () => man, 'initiative', 0, 'number', null, ['men', manKey, 'initiative']), null, false, 'initiative']
  ]));

  const manStatusRows = [
    [L('man.field.numbed_day'), createLazyAdvInput(() => man, () => man, 'numbed_day', -1, 'number', null, ['men', manKey, 'numbed_day']), L('man.field.numbed_day.tip'), false, 'numbed_day'],
    [L('man.field.stamina_day'), createLazyAdvInput(() => man, () => man, 'stamina_day', 0, 'number', null, ['men', manKey, 'stamina_day']), L('man.field.stamina_day.tip'), false, 'stamina_day'],
    [L('man.field.gone'), goneRo, L('man.field.gone.tip'), false, 'gone'],
    [L('stat.hypno'), createLazyAdvInput(getManNoncon, ensureManNoncon, 'hypno', false, 'boolean', null, ['men', manKey, 'pack', 'noncon', 'hypno'], cleanManNoncon), null, false, 'pack.noncon.hypno'],
    [L('stat.sleep_drug'), createLazyAdvInput(getManNoncon, ensureManNoncon, 'sleep_drug', false, 'boolean', null, ['men', manKey, 'pack', 'noncon', 'sleep_drug'], cleanManNoncon), null, false, 'pack.noncon.sleep_drug']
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
    const noneTag = document.createElement('span');
    noneTag.className = 'mini-tag';
    noneTag.textContent = L('common.none');
    wonWrap.appendChild(noneTag);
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
    const noneTag = document.createElement('span');
    noneTag.className = 'mini-tag';
    noneTag.textContent = L('common.none');
    tossedWrap.appendChild(noneTag);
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

  const curNoncon = getManNoncon();
  const isHeld = Boolean(curNoncon?.held && Object.keys(curNoncon.held).length > 0 && curNoncon.held.kind);
  const heldStatusEl = document.createElement('div');
  heldStatusEl.style.cssText = 'display:flex; align-items:center; gap:8px; flex-wrap:wrap;';
  if (isHeld) {
    // B7A-BUG-08：使用 escapeHtml() 防自訂名稱注入
    const aboutText = getHeroineName(curNoncon.held.about, true) || curNoncon.held.about || L('char.man.held_default');
    const heldTag = document.createElement('span');
    heldTag.className = 'mini-tag warn';
    heldTag.innerHTML = escapeHtml(L('char.man.held_on', { about: aboutText }));
    heldStatusEl.appendChild(heldTag);

    const relBtn = document.createElement('button');
    relBtn.type = 'button';
    relBtn.className = 'small-btn secondary';
    relBtn.textContent = L('char.man.btn_release');
    relBtn.onclick = () => {
      const nc = ensureManNoncon();
      nc.held = {};
      nc.held_steer = '';
      nc.held_hands_off = '';
      notifyDataChanged();
    };
    heldStatusEl.appendChild(relBtn);
  } else {
    const heldOffTag = document.createElement('span');
    heldOffTag.className = 'mini-tag';
    heldOffTag.textContent = L('char.man.held_off');
    heldStatusEl.appendChild(heldOffTag);

    const forceHoldBtn = document.createElement('button');
    forceHoldBtn.type = 'button';
    forceHoldBtn.className = 'small-btn danger-btn';
    forceHoldBtn.textContent = L('char.man.btn_force_hold');
    forceHoldBtn.onclick = () => {
      // B7A-ENH-02：動態回退首位女角，不硬寫特定女角 ID
      const nc = ensureManNoncon();
      const defaultAbout = man.target || getAllHeroineKeys()[0] || 'reimu';
      nc.held = { about: defaultAbout, day: Number(saveData.day) || 1, kind: 'cheat' };
      notifyDataChanged();
    };
    heldStatusEl.appendChild(forceHoldBtn);
  }

  grid.appendChild(buildCard(L('char.man.coerce_title'), [
    [L('char.man.lbl_held'), heldStatusEl, L('char.man.tip_held'), false, 'pack.noncon.held'],
    [L('char.man.lbl_steer'), createLazyAdvInput(getManNoncon, ensureManNoncon, 'held_steer', '', 'text', 'target_heroine', ['men', manKey, 'pack', 'noncon', 'held_steer'], cleanManNoncon), null, false, 'pack.noncon.held_steer'],
    [L('char.man.lbl_hands_off'), createLazyAdvInput(getManNoncon, ensureManNoncon, 'held_hands_off', '', 'text', 'target_heroine', ['men', manKey, 'pack', 'noncon', 'held_hands_off'], cleanManNoncon), null, false, 'pack.noncon.held_hands_off']
  ]));

  body.appendChild(grid);
}
