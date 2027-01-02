// === 共用彈窗：主角 / 女角 / 男角「進階與待驗證欄位」（專頁捷徑、顯示鍵名開關與標準化枚舉編輯） ===

let advHeroineSideActor = "pc";
let _advShowRawKeys = false;

if (typeof registerSessionResetHook === 'function') {
  registerSessionResetHook(() => {
    advHeroineSideActor = "pc";
    _advShowRawKeys = false;
  });
}

function _advL(key, fallback, vars = null) {
  if (typeof L === 'function') {
    const val = L(key, vars);
    if (val && val !== key) return val;
  }
  let out = String(fallback || '');
  if (vars) {
    Object.entries(vars).forEach(([k, v]) => {
      out = out.replaceAll(`{${k}}`, String(v));
    });
  }
  return out;
}

function buildExperimentalBanner(text) {
  const div = document.createElement('div');
  div.className = 'hint';
  div.style.cssText = 'border-left:3px solid #f9e2af; color:#f9e2af; margin-bottom:8px; line-height:1.55;';
  const baseLine = document.createElement('div');
  baseLine.innerHTML = L('modal.adv.banner_html', { text: escapeHtml(text || L('modal.adv.banner_default')) });
  const estLine = document.createElement('div');
  estLine.style.cssText = 'font-size:0.92em; color:#fab387; margin-top:3px;';
  estLine.textContent = _advL(
    'modal.adv.disclaimer_estimate',
    '⚠️ 本區部分欄位的中文名稱與說明係依存檔結構推估，可能與遊戲實際作用略有出入；未驗證之數值建議優先保留存檔原值或先備份再測試。'
  );
  div.append(baseLine, estLine);
  return div;
}

// 彈窗頂部共用列：專頁捷徑群組 ＋ 「顯示鍵名」開關
function _buildAdvTopBar(bannerText, shortcuts = []) {
  const wrap = document.createElement('div');
  wrap.className = 'adv-topbar-wrap';
  wrap.appendChild(buildExperimentalBanner(bannerText));

  const bar = document.createElement('div');
  bar.className = 'adv-toolbar';

  const left = document.createElement('div');
  left.className = 'adv-shortcuts';
  shortcuts.forEach(sc => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'small-btn secondary';
    btn.textContent = sc.label;
    btn.onclick = () => {
      if (typeof sc.beforeJump === 'function') sc.beforeJump();
      if (typeof closeAllModals === 'function') closeAllModals(true);
      if (typeof switchSection === 'function') switchSection(sc.section, sc.subTab || null);
    };
    left.appendChild(btn);
  });

  const right = document.createElement('div');
  const keyLbl = document.createElement('label');
  keyLbl.className = 'progress-toggle-pill';
  keyLbl.style.padding = '3px 9px';
  const keyChk = document.createElement('input');
  keyChk.type = 'checkbox';
  keyChk.checked = _advShowRawKeys;
  keyChk.onchange = (e) => {
    _advShowRawKeys = e.target.checked;
    if (typeof activeModalRenderer === 'function' && activeModalRenderer) activeModalRenderer();
  };
  const keySp = document.createElement('span');
  keySp.textContent = _advL('modal.adv.show_keys', '顯示鍵名');
  keyLbl.append(keyChk, keySp);
  right.appendChild(keyLbl);

  bar.append(left, right);
  wrap.appendChild(bar);
  return wrap;
}

// 彈窗專用卡片建構器（支援勾選「顯示鍵名」時於標籤旁顯示藍色原始鍵名膠囊）
function _buildAdvCard(title, rows) {
  const card = document.createElement('div');
  card.className = 'card';
  const h3 = document.createElement('h3');
  h3.textContent = title;
  card.appendChild(h3);

  rows.forEach(([lblText, ctrlEl, tip, isBlock, paramKey]) => {
    const row = document.createElement('div');
    row.className = isBlock ? 'field block-field' : 'field';
    const lbl = document.createElement('label');
    lbl.className = 'adv-field-lbl';
    const txtSpan = document.createElement('span');
    txtSpan.textContent = lblText;
    lbl.appendChild(txtSpan);
    if (_advShowRawKeys && paramKey) {
      const codeEl = document.createElement('code');
      codeEl.className = 'ongoing-key-chip';
      codeEl.textContent = paramKey;
      lbl.appendChild(codeEl);
    }
    const tipParts = [tip, paramKey ? L('common.param_prefix', { param: paramKey }) : ''].filter(Boolean);
    if (tipParts.length > 0) lbl.title = tipParts.join('｜');
    row.appendChild(lbl);
    row.appendChild(ctrlEl);
    card.appendChild(row);
  });
  return card;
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

function _withAdvMinZero(ctrlEl) {
  const inp = ctrlEl?.querySelector?.('input[type="number"]');
  if (inp) inp.min = '0';
  return ctrlEl;
}

function _createAdvBirthDaysControl(hObj, hKey) {
  const curRaw = hObj?.self?.birth_days;
  const initRaw = getInitialByPath(['heroines', hKey, 'self', 'birth_days']);
  const hadInit = initRaw !== undefined;
  const bdInfo = (typeof getHeroineBirthDaysInfo === 'function')
    ? getHeroineBirthDaysInfo(hObj)
    : (() => {
        const eff = (curRaw !== undefined && curRaw !== null && curRaw !== '' && Number.isFinite(Number(curRaw)))
          ? Number(curRaw)
          : 14;
        return { birthDays: eff, awareDay: Math.max(1, Math.ceil(eff / 2)) };
      })();
  const awareDay = bdInfo.awareDay;
  const isChanged = (curRaw === undefined ? '' : String(curRaw)) !== (initRaw === undefined ? '' : String(initRaw));

  const wrap = document.createElement('div');
  wrap.className = 'ctrl-wrap';
  wrap.style.cssText = 'display:inline-flex; align-items:center; gap:6px; flex-wrap:wrap;';

  if (isChanged) {
    const revBtn = document.createElement('button');
    revBtn.type = 'button';
    revBtn.className = 'revert-btn';
    revBtn.textContent = '↺';
    revBtn.title = L('common.revert_to', { val: hadInit ? initRaw : '14' });
    revBtn.onclick = () => {
      if (typeof setHeroineBirthDaysSynced === 'function') {
        setHeroineBirthDaysSynced(saveData, hKey, hadInit ? initRaw : '', initialSaveData);
      } else if (!hadInit) {
        if (hObj.self) delete hObj.self.birth_days;
      } else {
        if (!hObj.self) hObj.self = {};
        hObj.self.birth_days = initRaw;
      }
      notifyDataChanged();
    };
    wrap.appendChild(revBtn);
  }

  const inp = document.createElement('input');
  inp.type = 'number';
  inp.min = '3';
  inp.max = '60';
  inp.step = '1';
  inp.className = 'w-num-sm';
  inp.value = curRaw !== undefined && curRaw !== null ? String(curRaw) : '';
  inp.placeholder = '14';
  if (isChanged) inp.classList.add('is-changed');
  inp.onchange = (e) => {
    const raw = e.target.value.trim();
    if (typeof setHeroineBirthDaysSynced === 'function') {
      setHeroineBirthDaysSynced(saveData, hKey, (!raw && hadInit) ? 14 : raw, initialSaveData);
    } else if (!raw) {
      if (!hadInit) {
        if (hObj.self) delete hObj.self.birth_days;
      } else {
        if (!hObj.self) hObj.self = {};
        hObj.self.birth_days = 14;
      }
    } else {
      const n = Math.max(3, Math.min(60, Math.round(Number(raw) || 14)));
      if (!hObj.self) hObj.self = {};
      hObj.self.birth_days = n;
    }
    notifyDataChanged();
  };
  wrap.appendChild(inp);

  const note = document.createElement('span');
  note.className = 'mini-tag';
  note.textContent = _advL('hero.field.birth_days.aware_badge', '察覺 D{d}', { d: awareDay });
  note.title = _advL('hero.field.birth_days.tip', '懷孕到生產所需天數（3–60 天，預設 14）；察覺懷孕與肚子變大為一半天數');
  wrap.appendChild(note);

  return wrap;
}

// 共用懶寫入枚舉下拉（保留未知原值防遺失 ＋ 自適應寬度 ＋ 左側 ↺ 復原鈕）
function createAdvEnumSelect(getTarget, ensureTarget, prop, options, { defaultVal = '', initPath = null, onAfterDelete = null } = {}) {
  const wrap = document.createElement('div');
  wrap.className = 'ctrl-wrap';

  const curTarget = getTarget();
  const hasCur = Boolean(curTarget && Object.prototype.hasOwnProperty.call(curTarget, prop));
  const curVal = hasCur ? String(curTarget[prop] ?? '') : String(defaultVal);
  const initVal = initPath ? getInitialByPath(initPath) : undefined;
  const hadInit = initVal !== undefined;
  const normInit = hadInit ? String(initVal ?? '') : String(defaultVal);

  const sel = document.createElement('select');
  sel.className = 'w-sel-auto';

  const knownVals = new Set();
  options.forEach(opt => {
    const o = document.createElement('option');
    o.value = opt.val;
    o.textContent = opt.label;
    if (curVal === opt.val) o.selected = true;
    sel.appendChild(o);
    knownVals.add(opt.val);
  });

  if (curVal && !knownVals.has(curVal)) {
    const rawOpt = document.createElement('option');
    rawOpt.value = curVal;
    rawOpt.textContent = L('common.raw_val', { val: curVal });
    rawOpt.selected = true;
    sel.appendChild(rawOpt);
  }

  sel.onchange = (e) => {
    const v = e.target.value;
    if (!hadInit && v === String(defaultVal)) {
      const t = getTarget();
      if (t && Object.prototype.hasOwnProperty.call(t, prop)) {
        delete t[prop];
        if (typeof onAfterDelete === 'function') onAfterDelete();
      }
    } else {
      const t = ensureTarget();
      if (t) t[prop] = v;
    }
    notifyDataChanged();
  };

  if (initPath && curVal !== normInit) {
    const revBtn = document.createElement('button');
    revBtn.type = 'button';
    revBtn.className = 'revert-btn';
    revBtn.title = L('common.revert_to', { val: normInit || L('common.none') });
    revBtn.textContent = '↺';
    revBtn.onclick = () => {
      if (hadInit) {
        const t = ensureTarget();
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

let _advDatalistSeq = 0;

// 共用自由輸入＋已驗證建議清單（<datalist>）：保留存檔原值、不鎖死未觀測新值、僅列實檔確認值
function createAdvDatalistInput(getTarget, ensureTarget, prop, suggestions, { defaultVal = '', initPath = null, onAfterDelete = null, placeholder = '' } = {}) {
  const wrap = document.createElement('div');
  wrap.className = 'ctrl-wrap';

  const curTarget = getTarget();
  const hasCur = Boolean(curTarget && Object.prototype.hasOwnProperty.call(curTarget, prop));
  const curVal = hasCur ? String(curTarget[prop] ?? '') : String(defaultVal);
  const initVal = initPath ? getInitialByPath(initPath) : undefined;
  const hadInit = initVal !== undefined;
  const normInit = hadInit ? String(initVal ?? '') : String(defaultVal);

  _advDatalistSeq += 1;
  const listId = `adv_dl_${prop}_${_advDatalistSeq}`;
  const dl = document.createElement('datalist');
  dl.id = listId;
  (suggestions || []).forEach(opt => {
    if (!opt || !opt.val) return;
    const o = document.createElement('option');
    o.value = opt.val;
    o.textContent = opt.label || opt.val;
    dl.appendChild(o);
  });

  const inp = document.createElement('input');
  inp.type = 'text';
  inp.setAttribute('list', listId);
  inp.placeholder = placeholder || L('modal.ev.opt_empty');
  inp.value = curVal;
  inp.onchange = (e) => {
    const v = e.target.value.trim();
    if (!hadInit && v === String(defaultVal)) {
      const t = getTarget();
      if (t && Object.prototype.hasOwnProperty.call(t, prop)) {
        delete t[prop];
        if (typeof onAfterDelete === 'function') onAfterDelete();
      }
    } else {
      const t = ensureTarget();
      if (t) t[prop] = v;
    }
    notifyDataChanged();
  };

  if (initPath && curVal !== normInit) {
    const revBtn = document.createElement('button');
    revBtn.type = 'button';
    revBtn.className = 'revert-btn';
    revBtn.title = L('common.revert_to', { val: normInit || L('common.none') });
    revBtn.textContent = '↺';
    revBtn.onclick = () => {
      if (hadInit) {
        const t = ensureTarget();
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
  wrap.append(inp, dl);
  return wrap;
}

// 共用下拉選單：指定對象（支援懶寫入、保留已離開男角或原值防遺失；復原鈕 ↺ 一律置左並補 type="button"）
function createAdvActorSelect(targetOrGetter, prop, { includePc = true, includeUnknown = false, initPath = null, ensureTarget = null, onAfterDelete = null } = {}) {
  const getTarget = typeof targetOrGetter === 'function' ? targetOrGetter : () => targetOrGetter;
  const ensureFn = typeof ensureTarget === 'function' ? ensureTarget : getTarget;

  const wrap = document.createElement('div');
  wrap.className = 'ctrl-wrap';

  const curTarget = getTarget();
  const hasCur = Boolean(curTarget && Object.prototype.hasOwnProperty.call(curTarget, prop));
  const curVal = hasCur ? (curTarget[prop] ?? '') : '';
  const sel = document.createElement('select');
  sel.className = 'w-sel-auto';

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

// 共用下拉選單：指定女角（服務 pc.companion 等欄位）
function createAdvHeroineSelect(getTarget, ensureTarget, prop, initPath = null) {
  const hKeys = (typeof getAllHeroineKeys === 'function')
    ? getAllHeroineKeys()
    : Object.keys(saveData?.heroines || {});
  const opts = [
    { val: '', label: L('modal.ev.opt_empty') },
    ...hKeys.map(hk => ({ val: hk, label: `🎀 ${getHeroineName(hk, true)}` }))
  ];
  return createAdvEnumSelect(getTarget, ensureTarget, prop, opts, { defaultVal: '', initPath });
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

function _createAdvArtControl(targetObj, initPath, suggestions) {
  const box = document.createElement('div');
  box.style.cssText = 'display:flex; flex-direction:column; align-items:flex-end; gap:4px;';
  const inpWrap = createAdvDatalistInput(() => targetObj, () => targetObj, 'art', suggestions, { defaultVal: '', initPath });
  const rawInp = inpWrap.querySelector('input');
  if (rawInp) rawInp.style.minWidth = '195px';
  box.appendChild(inpWrap);

  const curArt = String(targetObj?.art ?? '').trim();
  if (curArt.startsWith('own:')) {
    const ownTag = document.createElement('span');
    ownTag.className = 'mini-tag info';
    ownTag.textContent = _advL('art.own_hint', '🖼️ 自訂圖片 (save/own_art/{id}.png)', { id: curArt.slice(4) });
    ownTag.title = _advL('art.own_hint.tip', '此角色使用遊戲自訂圖片，圖片與裁切設定存放於遊戲資料夾 save/own_art/ 內');
    box.appendChild(ownTag);
  }
  return box;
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

  body.appendChild(_buildAdvTopBar(L('modal.adv.pc_banner'), [
    { label: _advL('modal.adv.jump_hypno', '🌀 前往催眠系統 ↗'), section: 'influence', subTab: 'hypno_mgr' },
    { label: _advL('modal.adv.jump_titles', '🏅 前往稱號與心得 ↗'), section: 'system', subTab: 'sys_titles' },
    { label: _advL('modal.adv.jump_drugs', '💊 施藥與薰香工坊 ↗'), section: 'influence', subTab: 'drug_log' },
    { label: _advL('modal.adv.jump_man_ok', '🤝 出借許可 ↗'), section: 'influence', subTab: 'man_ok_mgr' }
  ]));

  const buildSuggestions = [
    { val: 'small',  label: _advL('pc.build.small', '身材矮小 (small)') },
    { val: 'medium', label: _advL('pc.build.medium', '身材中等 (medium)') },
    { val: 'large',  label: _advL('pc.build.large', '身材高大 (large)') },
    { val: 'femboy', label: _advL('pc.build.femboy', '偽娘 (femboy)') }
  ];
  const artSuggestions = (typeof getArtPresetOptions === 'function') ? getArtPresetOptions() : [];

  const grid = document.createElement('div');
  grid.className = 'grid';

  grid.appendChild(_buildAdvCard(L('modal.adv.pc_card_extra'), [
    [L('pc.field.build'), createAdvDatalistInput(() => pc, () => pc, 'build', buildSuggestions, { defaultVal: '', initPath: ['pc', 'build'] }), L('pc.field.build.tip'), false, 'pc.build'],
    [_advL('pc.field.art', '外觀'), _createAdvArtControl(pc, ['pc', 'art'], artSuggestions), _advL('art.raw_input.tip', '可直接輸入剪影代號（如 man:chara:1、free:extra:1）或保留自訂圖片代號（own:<id>）；留空還原預設'), false, 'pc.art'],
    [L('pc.field.skip_days'), createLazyAdvInput(() => pc, () => pc, 'skip_days', 0, 'number', null, ['pc', 'skip_days']), null, false, 'pc.skip_days'],
    [L('pc.field.stamina_day'), createLazyAdvInput(() => pc, () => pc, 'stamina_day', 0, 'number', null, ['pc', 'stamina_day']), L('pc.field.stamina_day.tip'), false, 'pc.stamina_day'],
    [L('pc.field.companion'), createAdvHeroineSelect(() => pc, () => pc, 'companion', ['pc', 'companion']), L('pc.field.companion.tip'), false, 'pc.companion'],
    [_advL('pc.field.companion_by', '同行發起方'), createAdvDatalistInput(() => pc, () => pc, 'companion_by', [
      { val: 'pc', label: _advL('pc.companion_by.pc', '主角發起 (pc)') }
    ], { defaultVal: '', initPath: ['pc', 'companion_by'] }), _advL('pc.field.companion_by.tip', '已實測值：pc（主角發起邀請／強迫帶走）；留空代表未同行'), false, 'pc.companion_by'],
    [L('pc.field.companion_mode'), createAdvDatalistInput(() => pc, () => pc, 'companion_mode', [
      { val: 'invite', label: _advL('pc.companion_mode.invite', '邀請同行／洗澡 (invite)') },
      { val: 'drag',   label: _advL('pc.companion_mode.drag',   '強迫帶著到處走 (drag)') }
    ], { defaultVal: '', initPath: ['pc', 'companion_mode'] }), _advL('pc.field.companion_mode.tip', '已實測值：invite（邀請同行／邀請洗澡）、drag（強迫帶著到處走）'), false, 'pc.companion_mode'],
    [L('pc.field.exp_count'), _withAdvMinZero(createLazyAdvInput(getExpPast, ensureExpPast, 'count', 0, 'number', null, ['pc', 'exp_past', 'count'], cleanExpPast)), _advL('hero.exp_past.tip', '開局前的過去性經驗次數與人數；皆設為 0 時自動移除（代表無過去經驗）'), false, 'pc.exp_past.count'],
    [L('pc.field.exp_partners'), _withAdvMinZero(createLazyAdvInput(getExpPast, ensureExpPast, 'partners', 0, 'number', null, ['pc', 'exp_past', 'partners'], cleanExpPast)), _advL('hero.exp_past.tip', '開局前的過去性經驗次數與人數；皆設為 0 時自動移除（代表無過去經驗）'), false, 'pc.exp_past.partners']
  ]));

  body.appendChild(grid);
}

// ------------------------------------------
// 2) 女角進階參數彈窗（3 欄卡片：自身狀態 / 素質計數與排程 / 對象關係進階）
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

  const getSelf = () => h.self || null;
  const ensureSelf = () => {
    if (!h.self || typeof h.self !== 'object') h.self = {};
    return h.self;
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

  body.appendChild(_buildAdvTopBar(L('modal.adv.hero_banner'), [
    {
      label: _advL('modal.adv.jump_preg', '🤰 前往懷孕與產後 ↗'),
      section: 'intimacy',
      subTab: 'pregnancy_mgr',
      beforeJump: () => { window._pendingPregnancySection = 'active_preg'; }
    },
    {
      label: _advL('modal.adv.jump_traces', '🧹 殘留與特殊狀態清理 ↗'),
      section: 'intimacy',
      subTab: 'sex_detail',
      beforeJump: () => { window._pendingIntimacySubView = 'traces'; }
    },
    {
      label: _advL('modal.adv.jump_hypno', '🌀 前往催眠系統 ↗'),
      section: 'influence',
      subTab: 'hypno_mgr',
      beforeJump: () => { window._pendingHypnoHeroKey = hKey; }
    },
    { label: _advL('modal.adv.jump_drugs', '💊 施藥與薰香工坊 ↗'), section: 'influence', subTab: 'drug_log' }
  ]));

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

  const clothingSelWrap = createAdvEnumSelect(
    getSelf,
    ensureSelf,
    'clothing',
    [
      { val: 'normal',    label: L('hero.field.clothing.normal') },
      { val: 'underwear', label: L('hero.field.clothing.underwear') },
      { val: 'nude',      label: L('hero.field.clothing.nude') }
    ],
    { defaultVal: 'normal', initPath: ['heroines', hKey, 'self', 'clothing'] }
  );

  const locList = (typeof VERIFIED_OPTIONS !== 'undefined' && Array.isArray(VERIFIED_OPTIONS.map_location)) ? VERIFIED_OPTIONS.map_location : [];
  const homeRoomWrap = createAdvEnumSelect(
    () => h,
    () => h,
    'home_room',
    [{ val: '', label: L('common.none') }, ...locList.map(it => ({ val: it.val, label: it.label }))],
    { defaultVal: '', initPath: ['heroines', hKey, 'home_room'] }
  );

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

  const undressedWrap = (() => {
    const uWrap = document.createElement('div');
    uWrap.style.cssText = 'display:flex; align-items:center; gap:6px; flex-wrap:wrap; justify-content:flex-end;';
    const origCloth = String(h.self?.undressed_from || '');
    const uRoom = String(h.self?.undressed_room || '');
    if (!origCloth && !uRoom) {
      const noneTag = document.createElement('span');
      noneTag.className = 'mini-tag';
      noneTag.textContent = L('common.none');
      uWrap.appendChild(noneTag);
    } else {
      const roomLbl = uRoom
        ? ((typeof formatDynamicRoomLabel === 'function') ? formatDynamicRoomLabel(uRoom, { withBuildingPrefix: true }) : uRoom)
        : '';
      const clothLoc = origCloth ? L(`hero.field.clothing.${origCloth}`) : '';
      const clothLbl = (clothLoc && clothLoc !== `hero.field.clothing.${origCloth}`) ? clothLoc : origCloth;
      const parts = [roomLbl, clothLbl ? `(${clothLbl})` : ''].filter(Boolean);
      const tag = document.createElement('span');
      tag.className = 'mini-tag warn';
      tag.textContent = parts.join(' ');
      uWrap.appendChild(tag);

      const clrBtn = document.createElement('button');
      clrBtn.type = 'button';
      clrBtn.className = 'small-btn danger-btn';
      clrBtn.textContent = _advL('modal.adv.btn_clear_undressed', '恢復衣著並清除');
      clrBtn.onclick = () => {
        const s = ensureSelf();
        if (origCloth && s.clothing === 'nude') s.clothing = origCloth;
        if (initialSaveData?.heroines?.[hKey]?.self?.undressed_from !== undefined) s.undressed_from = '';
        else delete s.undressed_from;
        if (initialSaveData?.heroines?.[hKey]?.self?.undressed_room !== undefined) s.undressed_room = '';
        else delete s.undressed_room;
        if (initialSaveData?.heroines?.[hKey]?.self?.undressed_seen_by !== undefined) s.undressed_seen_by = [];
        else delete s.undressed_seen_by;
        notifyDataChanged();
      };
      uWrap.appendChild(clrBtn);
    }
    return uWrap;
  })();

  const getHeroExpPast = () => (h.exp_past && typeof h.exp_past === 'object') ? h.exp_past : null;
  const ensureHeroExpPast = () => {
    if (!h.exp_past || typeof h.exp_past !== 'object') h.exp_past = {};
    return h.exp_past;
  };
  const cleanHeroExpPast = () => {
    if (initialSaveData?.heroines?.[hKey]?.exp_past === undefined && h.exp_past && Object.keys(h.exp_past).length === 0) {
      delete h.exp_past;
    }
  };

  grid.appendChild(_buildAdvCard(L('modal.adv.hero_card_self', { name: getHeroineName(hKey, true) }), [
    [L('hero.field.fav_known'), favPillsEl, L('hero.field.fav_known.tip'), true, 'favorites_known'],
    [_advL('hero.field.birth_days', '距生產天數'), _createAdvBirthDaysControl(h, hKey), _advL('hero.field.birth_days.tip', '懷孕到生產所需天數（3–60 天，預設 14）；察覺懷孕與肚子變大為一半天數'), false, 'self.birth_days'],
    [L('pc.field.exp_count'), _withAdvMinZero(createLazyAdvInput(getHeroExpPast, ensureHeroExpPast, 'count', 0, 'number', null, ['heroines', hKey, 'exp_past', 'count'], cleanHeroExpPast)), _advL('hero.exp_past.tip', '開局前的過去性經驗次數與人數；皆設為 0 時自動移除（代表無過去經驗）'), false, 'exp_past.count'],
    [L('pc.field.exp_partners'), _withAdvMinZero(createLazyAdvInput(getHeroExpPast, ensureHeroExpPast, 'partners', 0, 'number', null, ['heroines', hKey, 'exp_past', 'partners'], cleanHeroExpPast)), _advL('hero.exp_past.tip', '開局前的過去性經驗次數與人數；皆設為 0 時自動移除（代表無過去經驗）'), false, 'exp_past.partners'],
    [L('hero.field.clothing'), clothingSelWrap, null, false, 'self.clothing'],
    [_advL('hero.field.undressed_state', '強迫脫衣殘留'), undressedWrap, _advL('hero.field.undressed_state.tip', '強迫「脫衣」寫入原服裝與所在房間，離開該房時會自動穿回；點擊可立即恢復原衣著並清除殘留'), false, 'self.undressed_from'],
    [L('hero.field.drunk_asleep'), createLazyAdvInput(getSelf, ensureSelf, 'drunk_asleep', false, 'boolean', null, ['heroines', hKey, 'self', 'drunk_asleep']), null, false, 'self.drunk_asleep'],
    [L('hero.field.met_today'), createLazyAdvInput(getSelf, ensureSelf, 'met_today', false, 'boolean', null, ['heroines', hKey, 'self', 'met_today']), null, false, 'self.met_today'],
    [L('hero.field.company_today'), createLazyAdvInput(getSelf, ensureSelf, 'company_today', false, 'boolean', null, ['heroines', hKey, 'self', 'company_today']), null, false, 'self.company_today'],
    [L('hero.field.solo_checked'), createLazyAdvInput(getSelf, ensureSelf, 'solo_checked', false, 'boolean', null, ['heroines', hKey, 'self', 'solo_checked']), L('hero.field.solo_checked.tip'), false, 'self.solo_checked'],
    [_advL('hero.field.report_visit', '主動回報情事'), createLazyAdvInput(getSelf, ensureSelf, 'report_visit', false, 'boolean', null, ['heroines', hKey, 'self', 'report_visit']), _advL('hero.field.report_visit.tip', '詢問與房客情事且主角不生氣後開啟，日後會主動回報與房客的互動'), false, 'self.report_visit'],
    [L('hero.field.resident_since'), createLazyAdvInput(() => h, () => h, 'resident_since', 0, 'number', null, ['heroines', hKey, 'resident_since']), L('hero.field.resident_since.tip'), false, 'resident_since'],
    [L('hero.field.home_room'), homeRoomWrap, L('hero.field.home_room.tip'), false, 'home_room'],
    [L('hero.field.lodge_with'), createAdvActorSelect(() => h, 'lodge_with', { includePc: false, initPath: ['heroines', hKey, 'lodge_with'], ensureTarget: () => h }), L('hero.field.lodge_with.tip'), false, 'lodge_with'],
    [_advL('hero.field.night_invite', '夜間叫來／邀來對象'), createAdvActorSelect(() => h, 'night_invite', { includePc: true, initPath: ['heroines', hKey, 'night_invite'], ensureTarget: () => h }), _advL('hero.field.night_invite.tip', '強迫「叫來」或「待會來房」成功時寫入對象代碼（如 pc，須已入住宅邸）'), false, 'night_invite'],
    [_advL('hero.field.stay_home_day', '約定留在家中日期'), createLazyAdvInput(() => h, () => h, 'stay_home_day', -1, 'number', null, ['heroines', hKey, 'stay_home_day']), _advL('hero.field.stay_home_day.tip', '請同居女角「留在家裡」時寫入當日天數（-1 代表無）'), false, 'stay_home_day'],
    [L('hero.field.body_lean'), createAdvActorSelect(getSelf, 'body_lean', { includePc: true, initPath: ['heroines', hKey, 'self', 'body_lean'], ensureTarget: ensureSelf }), L('hero.field.body_lean.tip'), false, 'self.body_lean'],
    [L('char.hero.lbl_spite'), createLazyAdvInput(getSelf, ensureSelf, 'spite_days', 0, 'number', null, ['heroines', hKey, 'self', 'spite_days']), null, false, 'self.spite_days'],
    [L('char.hero.lbl_heartbroken'), createLazyAdvInput(getSelf, ensureSelf, 'heartbroken_days', 0, 'number', null, ['heroines', hKey, 'self', 'heartbroken_days']), L('char.hero.tip_heartbroken'), false, 'self.heartbroken_days'],
    [L('hero.field.leave_grace'), createLazyAdvInput(() => h, () => h, 'leave_grace_until', -1, 'number', null, ['heroines', hKey, 'leave_grace_until']), L('hero.field.leave_grace.tip'), false, 'leave_grace_until'],
    [L('hero.field.leaving'), leavingWrap, L('hero.field.leaving.tip'), false, 'leaving'],
    [L('stat.sleep_drug'), createLazyAdvInput(getHNoncon, ensureHNoncon, 'sleep_drug', false, 'boolean', null, ['heroines', hKey, 'pack', 'noncon', 'sleep_drug'], cleanHNoncon), null, false, 'pack.noncon.sleep_drug'],
    [L('hero.field.nap_day'), createLazyAdvInput(getHNoncon, ensureHNoncon, 'nap_day', -1, 'number', null, ['heroines', hKey, 'pack', 'noncon', 'nap_day'], cleanHNoncon), L('hero.field.nap_day.tip'), false, 'pack.noncon.nap_day'],
    [_advL('hero.field.threatened', '被威脅階段'), createLazyAdvInput(getHNoncon, ensureHNoncon, 'threatened', 0, 'number', null, ['heroines', hKey, 'pack', 'noncon', 'threatened'], cleanHNoncon), _advL('hero.field.threatened.tip', '強迫「威脅」成功後寫入 1（同步轉為 coerced 狀態並降好感至 -100）'), false, 'pack.noncon.threatened']
  ]));

  // --- 卡片 2：後天素質計數與待觸發排程（懷孕與吻痕已歸位 Tab 3，精簡聚焦） ---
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

  const formatTalentKeyLabel = (tk) => {
    const acq = L(`hero.talent.acq.${tk}`);
    if (acq && acq !== `hero.talent.acq.${tk}`) return acq;
    const rel = L(`side.rel.${tk}`);
    if (rel && rel !== `side.rel.${tk}`) return rel;
    const inn = L(`hero.talent.innate.${tk}`);
    if (inn && inn !== `hero.talent.innate.${tk}`) return inn;
    return tk;
  };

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

  grid.appendChild(_buildAdvCard(L('modal.adv.hero_card_counts'), [
    [L('hero.tc.orgasms'), createLazyAdvInput(getTc, ensureTc, 'orgasms', 0, 'number', null, ['heroines', hKey, 'talent_counts', 'orgasms'], cleanTc), L('hero.tc.tip'), false, 'talent_counts.orgasms'],
    [L('hero.tc.creampies'), createLazyAdvInput(getTc, ensureTc, 'creampies', 0, 'number', null, ['heroines', hKey, 'talent_counts', 'creampies'], cleanTc), L('hero.tc.creampies.tip'), false, 'talent_counts.creampies'],
    [L('hero.tc.cheats'), createLazyAdvInput(getTc, ensureTc, 'cheats', 0, 'number', null, ['heroines', hKey, 'talent_counts', 'cheats'], cleanTc), _advL('hero.tc.cheats.tip', '實測滿 3 次即觸發解鎖「出軌癖」後天素質'), false, 'talent_counts.cheats'],
    [L('hero.tc.paid_sex'), createLazyAdvInput(getTc, ensureTc, 'paid_sex', 0, 'number', null, ['heroines', hKey, 'talent_counts', 'paid_sex'], cleanTc), L('hero.tc.tip'), false, 'talent_counts.paid_sex'],
    [L('hero.tc.reports_man'), createLazyAdvInput(getTc, ensureTc, 'reports_man', 0, 'number', null, ['heroines', hKey, 'talent_counts', 'reports_man'], cleanTc), _advL('hero.tc.reports_man.tip', '實測滿 3 次即觸發解鎖「話匣子」後天素質'), false, 'talent_counts.reports_man'],
    [L('hero.tc.body_paid'), createLazyAdvInput(getTc, ensureTc, 'body_paid', 0, 'number', null, ['heroines', hKey, 'talent_counts', 'body_paid'], cleanTc), L('hero.tc.tip'), false, 'talent_counts.body_paid'],
    [L('hero.tc.public_orgasms'), createLazyAdvInput(getTc, ensureTc, 'public_orgasms', 0, 'number', null, ['heroines', hKey, 'talent_counts', 'public_orgasms'], cleanTc), _advL('hero.tc.public_orgasms.tip', '實測滿 4 次即觸發解鎖「露出癖」後天素質'), false, 'talent_counts.public_orgasms'],
    [L('hero.tc.forced'), createLazyAdvInput(getTc, ensureTc, 'forced', 0, 'number', null, ['heroines', hKey, 'talent_counts', 'forced'], cleanTc), _advL('hero.tc.forced.tip', '實測滿 3 次即觸發解鎖「不信任男性」後天素質'), false, 'talent_counts.forced'],
    [L('hero.field.talent_ask'), askEl, L('hero.field.talent_ask.tip'), false, 'talent_ask'],
    [L('hero.field.ask_off'), askOffEl, L('hero.field.ask_off.tip'), false, 'ask_off'],
    [L('hero.field.report_due'), reportEl, L('hero.field.report_due.tip'), false, 'self.report_due']
  ]));

  // --- 卡片 3：對象關係進階計數 ---
  const activeMen = (typeof getActiveManKeys === 'function')
    ? getActiveManKeys()
    : Object.keys(saveData.men || {}).filter(k => !saveData.men[k]?.gone);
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

    const howSuggestions = [
      { val: 'straight', label: `${L('side.how.straight')} (straight)` },
      { val: 'stole',    label: `${L('side.how.stole')} (stole)` },
      { val: 'back',     label: `${L('side.how.back')} (back)` }
    ];
    const exReasonSuggestions = [
      { val: 'dumper',  label: `${L('side.ex_reason.dumper')} (dumper)` },
      { val: 'dumped',  label: `${L('side.ex_reason.dumped')} (dumped)` },
      { val: 'cheated', label: `${L('side.ex_reason.cheated')} (cheated)` },
      { val: 'strayed', label: `${L('side.ex_reason.strayed')} (strayed)` },
      { val: 'faded',   label: `${L('side.ex_reason.faded')} (faded)` }
    ];
    const hateTierSuggestions = [
      { val: 'mild',   label: _advL('side.hate_tier.mild', '輕度厭惡 (mild)') },
      { val: 'severe', label: _advL('side.hate_tier.severe', '重度厭惡 (severe)') }
    ];

    const sideRows = [
      [L('side.field.met'), createLazyAdvInput(getSide, ensureSide, 'met', false, 'boolean', null, [...baseP, 'met']), L('side.field.met.tip'), false, 'met'],
      [L('side.field.was_lover'), createLazyAdvInput(getSide, ensureSide, 'was_lover', false, 'boolean', null, [...baseP, 'was_lover']), L('side.field.was_lover.tip'), false, 'was_lover'],
      [L('side.field.surpass_count'), createLazyAdvInput(getSide, ensureSide, 'surpass_count', 0, 'number', null, [...baseP, 'surpass_count']), L('side.field.surpass_count.tip'), false, 'surpass_count'],
      [L('side.field.faint_count'), createLazyAdvInput(getSide, ensureSide, 'faint_count', 0, 'number', null, [...baseP, 'faint_count']), null, false, 'faint_count'],
      [L('side.field.unaware_sex'), createLazyAdvInput(getSide, ensureSide, 'unaware_sex_count', 0, 'number', null, [...baseP, 'unaware_sex_count']), L('side.field.unaware_sex.tip'), false, 'unaware_sex_count'],
      [L('side.field.waver_to'), createAdvActorSelect(getSide, 'waver_to', { includePc: true, initPath: [...baseP, 'waver_to'], ensureTarget: ensureSide }), L('side.field.waver_to.tip'), false, 'waver_to'],
      [L('side.field.how'), createAdvDatalistInput(getSide, ensureSide, 'how', howSuggestions, { defaultVal: '', initPath: [...baseP, 'how'] }), L('side.field.how.tip'), false, 'how'],
      [L('side.field.ex_reason'), createAdvDatalistInput(getSide, ensureSide, 'ex_reason', exReasonSuggestions, { defaultVal: '', initPath: [...baseP, 'ex_reason'] }), L('side.field.ex_reason.tip'), false, 'ex_reason'],
      [L('side.field.tiff_day'), createLazyAdvInput(getSide, ensureSide, 'tiff_day', 0, 'number', null, [...baseP, 'tiff_day']), L('side.field.tiff_day.tip'), false, 'tiff_day'],
      [L('side.field.hate_tier'), createAdvDatalistInput(getSide, ensureSide, 'hate_tier', hateTierSuggestions, { defaultVal: '', initPath: [...baseP, 'hate_tier'] }), L('side.field.hate_tier.tip'), false, 'hate_tier'],
      [L('side.field.accepted'), createAcceptedHeroinesPills(side, hKey, baseP), L('side.field.accepted.tip'), true, 'accepted'],
      [L('side.field.date_count'), createLazyAdvInput(getSide, ensureSide, 'date_count', 0, 'number', null, [...baseP, 'date_count']), null, false, 'date_count'],
      [L('side.field.together_count'), createLazyAdvInput(getSide, ensureSide, 'together_count', 0, 'number', null, [...baseP, 'together_count']), null, false, 'together_count'],
      [L('side.field.jealous_days'), createLazyAdvInput(getSide, ensureSide, 'jealous_days', 0, 'number', null, [...baseP, 'jealous_days']), null, false, 'jealous_days'],
      [L('side.field.atone_days'), createLazyAdvInput(getSide, ensureSide, 'atone_days', 0, 'number', null, [...baseP, 'atone_days']), null, false, 'atone_days'],
      [L('side.field.low_mood_days'), createLazyAdvInput(getSide, ensureSide, 'low_mood_days', 0, 'number', null, [...baseP, 'low_mood_days']), L('side.field.low_mood_days.tip'), false, 'low_mood_days'],
      [L('side.field.mood_block_days'), createLazyAdvInput(getSide, ensureSide, 'mood_block_days', 0, 'number', null, [...baseP, 'mood_block_days']), null, false, 'mood_block_days'],
      [L('side.field.assaults'), createLazyAdvInput(getSide, ensureSide, 'remembered_assaults', 0, 'number', null, [...baseP, 'remembered_assaults']), L('side.field.negative_clear.tip'), false, 'remembered_assaults'],
      [L('side.field.coercions'), createLazyAdvInput(getSide, ensureSide, 'remembered_coercions', 0, 'number', null, [...baseP, 'remembered_coercions']), L('side.field.negative_clear.tip'), false, 'remembered_coercions'],
      [L('side.field.broken_promise'), createLazyAdvInput(getSide, ensureSide, 'broken_promise', 0, 'number', null, [...baseP, 'broken_promise']), L('side.field.broken_promise.tip'), false, 'broken_promise'],
      [L('rel.avoid_until'), createLazyAdvInput(getSide, ensureSide, 'avoid_until', 0, 'number', null, [...baseP, 'avoid_until']), L('char.hero.tip_avoid'), false, 'avoid_until'],
      [_advL('side.field.promise_broken_day', '出借破戒日'), createLazyAdvInput(getSide, ensureSide, 'promise_broken_day', -99, 'number', null, [...baseP, 'promise_broken_day']), _advL('side.field.promise_broken_day.tip', '「去讓他抱」過程中女角違反約定上限（如戴套改無套）時寫入當日天數（預設 -99）'), false, 'promise_broken_day'],
      [L('rel.lend_level'), createLazyAdvInput(getSide, ensureSide, 'lend_level', 'all', 'text', 'lend_level', [...baseP, 'lend_level']), _advL('side.field.lend_level.tip', '房客同意主角「讓我抱你女友」時寫入於該房客側 lend_level（condom／all）；主角端「和他可以」則寫入 sides.pc.man_ok（請至「🎭 關係手段 ➔ 🤝 出借許可」）'), false, 'lend_level'],
      [_advL('side.field.lend_day', '房客出借同意日'), createLazyAdvInput(getSide, ensureSide, 'lend_day', -99, 'number', null, [...baseP, 'lend_day']), _advL('side.field.lend_day.tip', '搭配 lend_level 記錄房客答應出借女友的當日天數（預設 -99 代表未啟用）'), false, 'lend_day']
    ];
    sideRows.forEach(([lblText, ctrlEl, tip, isBlock, paramKey]) => {
      const row = document.createElement('div');
      row.className = isBlock ? 'field block-field' : 'field';
      const lbl = document.createElement('label');
      lbl.className = 'adv-field-lbl';
      const txtSpan = document.createElement('span');
      txtSpan.textContent = lblText;
      lbl.appendChild(txtSpan);
      if (_advShowRawKeys && paramKey) {
        const codeEl = document.createElement('code');
        codeEl.className = 'ongoing-key-chip';
        codeEl.textContent = `sides.${advHeroineSideActor}.${paramKey}`;
        lbl.appendChild(codeEl);
      }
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

  const getManExpPast = () => (man.exp_past && typeof man.exp_past === 'object') ? man.exp_past : null;
  const ensureManExpPast = () => {
    if (!man.exp_past || typeof man.exp_past !== 'object') man.exp_past = {};
    return man.exp_past;
  };
  const cleanManExpPast = () => {
    if (initialSaveData?.men?.[manKey]?.exp_past === undefined && man.exp_past && Object.keys(man.exp_past).length === 0) {
      delete man.exp_past;
    }
  };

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

  body.appendChild(_buildAdvTopBar(L('modal.adv.man_banner'), [
    { label: _advL('modal.adv.jump_housing', '🏠 前往住房與請離 ↗'), section: 'map', subTab: 'housing_mgr' },
    { label: _advL('modal.adv.jump_hypno', '🌀 前往催眠系統 ↗'), section: 'influence', subTab: 'hypno_mgr' },
    { label: _advL('modal.adv.jump_drugs', '💊 施藥與薰香工坊 ↗'), section: 'influence', subTab: 'drug_log' }
  ]));

  const goneRo = document.createElement('span');
  goneRo.className = `mini-tag ${man.gone ? 'warn' : ''}`;
  goneRo.textContent = man.gone ? L('common.yes') : L('common.no');
  goneRo.title = L('man.field.gone.tip');

  const leftManorRo = document.createElement('span');
  leftManorRo.className = `mini-tag ${man.left_manor ? 'info' : ''}`;
  leftManorRo.textContent = man.left_manor ? L('common.yes') : L('common.no');

  const grid = document.createElement('div');
  grid.className = 'grid modal-grid-3';

  grid.appendChild(_buildAdvCard(L('modal.adv.man_card_cmd'), [
    [L('man.field.hands_off_id'), createLazyAdvInput(getHandsOff, ensureHandsOff, 'id', '', 'text', 'target_heroine', ['men', manKey, 'hands_off', 'id'], cleanHandsOff), null, false, 'hands_off.id'],
    [L('man.field.hands_off_days'), createLazyAdvInput(getHandsOff, ensureHandsOff, 'days', 0, 'number', null, ['men', manKey, 'hands_off', 'days'], cleanHandsOff), null, false, 'hands_off.days'],
    [L('man.field.steer_id'), createLazyAdvInput(getSteer, ensureSteer, 'id', '', 'text', 'target_heroine', ['men', manKey, 'steer', 'id'], cleanSteer), null, false, 'steer.id'],
    [L('man.field.steer_days'), createLazyAdvInput(getSteer, ensureSteer, 'days', 0, 'number', null, ['men', manKey, 'steer', 'days'], cleanSteer), null, false, 'steer.days'],
    [L('man.field.today'), createLazyAdvInput(() => man, () => man, 'today', '', 'text', 'target_heroine', ['men', manKey, 'today']), null, false, 'today'],
    [L('man.field.idle_slots'), createLazyAdvInput(() => man, () => man, 'idle_slots', 0, 'number', null, ['men', manKey, 'idle_slots']), null, false, 'idle_slots'],
    [L('man.field.since_day'), createLazyAdvInput(() => man, () => man, 'since_day', 0, 'number', null, ['men', manKey, 'since_day']), null, false, 'since_day'],
    [L('man.field.initiative'), createLazyAdvInput(() => man, () => man, 'initiative', 0, 'number', null, ['men', manKey, 'initiative']), _advL('man.field.initiative.tip', '實測 ≤ -1 會完全停止主動追求女角，改為全天專心打工賺錢與自我鍛鍊（魅力／體力／隱秘）；≥ 0 則照常追求女角（0～1000 無顯著差異）'), false, 'initiative']
  ]));

  const manArtSuggestions = (typeof getArtPresetOptions === 'function') ? getArtPresetOptions() : [];
  const manStatusRows = [
    [_advL('man.field.art', '外觀'), _createAdvArtControl(man, ['men', manKey, 'art'], manArtSuggestions), _advL('art.raw_input.tip', '可直接輸入剪影代號（如 man:chara:1、free:extra:1）或保留自訂圖片代號（own:<id>）；留空還原預設'), false, 'art'],
    [L('pc.field.exp_count'), _withAdvMinZero(createLazyAdvInput(getManExpPast, ensureManExpPast, 'count', 0, 'number', null, ['men', manKey, 'exp_past', 'count'], cleanManExpPast)), _advL('hero.exp_past.tip', '開局前的過去性經驗次數與人數；皆設為 0 時自動移除（代表無過去經驗）'), false, 'exp_past.count'],
    [L('pc.field.exp_partners'), _withAdvMinZero(createLazyAdvInput(getManExpPast, ensureManExpPast, 'partners', 0, 'number', null, ['men', manKey, 'exp_past', 'partners'], cleanManExpPast)), _advL('hero.exp_past.tip', '開局前的過去性經驗次數與人數；皆設為 0 時自動移除（代表無過去經驗）'), false, 'exp_past.partners'],
    [L('man.field.numbed_day'), createLazyAdvInput(() => man, () => man, 'numbed_day', -1, 'number', null, ['men', manKey, 'numbed_day']), L('man.field.numbed_day.tip'), false, 'numbed_day'],
    [L('man.field.stamina_day'), createLazyAdvInput(() => man, () => man, 'stamina_day', 0, 'number', null, ['men', manKey, 'stamina_day']), L('man.field.stamina_day.tip'), false, 'stamina_day'],
    [L('man.field.left_manor'), leftManorRo, null, false, 'left_manor'],
    [L('man.field.gone'), goneRo, L('man.field.gone.tip'), false, 'gone'],
    [L('stat.hypno'), createLazyAdvInput(getManNoncon, ensureManNoncon, 'hypno', false, 'boolean', null, ['men', manKey, 'pack', 'noncon', 'hypno'], cleanManNoncon), _advL('man.field.hypno_trial_tip', '房客催眠對應催眠裝置階段 3，此項供進階測試使用'), false, 'pack.noncon.hypno'],
    [L('stat.sleep_drug'), createLazyAdvInput(getManNoncon, ensureManNoncon, 'sleep_drug', false, 'boolean', null, ['men', manKey, 'pack', 'noncon', 'sleep_drug'], cleanManNoncon), null, false, 'pack.noncon.sleep_drug']
  ];

  const wonWrap = document.createElement('div');
  wonWrap.style.cssText = 'display:flex; align-items:center; gap:5px; flex-wrap:wrap; justify-content:flex-end;';
  const wonEntries = Array.isArray(man.won)
    ? man.won.map((hk, i) => [String(hk), i, true])
    : (man.won && typeof man.won === 'object' ? Object.entries(man.won).map(([k, v]) => [k, v, false]) : []);
  if (wonEntries.length === 0) {
    const noneTag = document.createElement('span');
    noneTag.className = 'mini-tag';
    noneTag.textContent = L('common.none');
    wonWrap.appendChild(noneTag);
  } else {
    wonEntries.forEach(([hk, val, isArr]) => {
      const chip = document.createElement('span');
      chip.className = 'mini-tag info';
      chip.textContent = `${getHeroineName(hk, true)}${(!isArr && val !== true) ? `: ${val}` : ''} `;
      const x = document.createElement('span');
      x.textContent = '✕';
      x.style.cssText = 'color:#f38ba8; cursor:pointer; font-weight:bold;';
      x.onclick = () => {
        if (Array.isArray(man.won)) man.won = man.won.filter(item => item !== hk);
        else if (man.won && typeof man.won === 'object') delete man.won[hk];
        notifyDataChanged();
      };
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
      chip.textContent = `${getHeroineName(hk, true)} `;
      const x = document.createElement('span');
      x.textContent = '✕';
      x.style.cssText = 'color:#f38ba8; cursor:pointer; font-weight:bold;';
      x.onclick = () => {
        if (Array.isArray(man.tossed)) man.tossed.splice(idx, 1);
        notifyDataChanged();
      };
      chip.appendChild(x);
      tossedWrap.appendChild(chip);
    });
  }

  manStatusRows.push(
    [L('man.field.won'), wonWrap, L('man.field.won.tip'), false, 'won'],
    [L('man.field.tossed'), tossedWrap, L('man.field.tossed.tip'), false, 'tossed']
  );

  grid.appendChild(_buildAdvCard(L('modal.adv.man_card_status'), manStatusRows));

  const curNoncon = getManNoncon();
  const isHeld = Boolean(curNoncon?.held && Object.keys(curNoncon.held).length > 0 && curNoncon.held.kind);
  const heldStatusEl = document.createElement('div');
  heldStatusEl.style.cssText = 'display:flex; align-items:center; gap:8px; flex-wrap:wrap;';
  if (isHeld) {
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
      const nc = ensureManNoncon();
      const defaultAbout = man.target || getAllHeroineKeys()[0] || 'reimu';
      nc.held = { about: defaultAbout, day: Number(saveData.day) || 1, kind: 'cheat' };
      notifyDataChanged();
    };
    heldStatusEl.appendChild(forceHoldBtn);
  }

  grid.appendChild(_buildAdvCard(L('char.man.coerce_title'), [
    [L('char.man.lbl_held'), heldStatusEl, L('char.man.tip_held'), false, 'pack.noncon.held'],
    [L('char.man.lbl_steer'), createLazyAdvInput(getManNoncon, ensureManNoncon, 'held_steer', '', 'text', 'target_heroine', ['men', manKey, 'pack', 'noncon', 'held_steer'], cleanManNoncon), null, false, 'pack.noncon.held_steer'],
    [L('char.man.lbl_hands_off'), createLazyAdvInput(getManNoncon, ensureManNoncon, 'held_hands_off', '', 'text', 'target_heroine', ['men', manKey, 'pack', 'noncon', 'held_hands_off'], cleanManNoncon), null, false, 'pack.noncon.held_hands_off']
  ]));

  body.appendChild(grid);
}
