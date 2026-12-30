// === 主分頁「🎛️ 人設與招募」（tab_design.js）：角色人設設計總表（12+ 女角 20 項先天素質 ＋ 跨池開局素質去重 ＋ arg 保護） ===

// 對齊遊戲實機視覺分類與排序：先天・個性・素質 (14) ＋ 跨池開局 (motherly) ＋ 先天・飲酒與性愛素質 (6)
const HERO_INNATE_GENERAL_ORDER = [
  'drinker', 'money_weak', 'flirty', 'night_owl', 'guiltless',
  'temperamental', 'dependent', 'crybaby', 'shy_stranger', 'cool', 'serious',
  'pushover', 'drifter', 'serves'
];
const HERO_DESIGN_CROSS_GENERAL_ORDER = ['motherly'];
const HERO_INNATE_ECCHI_ORDER = ['weak_drinker', 'strong_drinker', 'danger_heat', 'leads', 'wants_led', 'solo_prone'];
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
  const curVal = axesObj?.__lazySubObj ? axesObj.get()?.[prop] : axesObj?.[prop];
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

function getMenTalentsWithDetected(menObjects, includeInitialObjects = null) {
  const baseList = (typeof OFFICIAL_MEN_TALENTS !== 'undefined' && Array.isArray(OFFICIAL_MEN_TALENTS))
    ? [...OFFICIAL_MEN_TALENTS]
    : [...VERIFIED_MEN_TALENTS];
  const seen = new Set(baseList.map(t => t.id));
  const legacyMap = new Map(
    ((typeof LEGACY_MEN_TALENTS !== 'undefined' && Array.isArray(LEGACY_MEN_TALENTS)) ? LEGACY_MEN_TALENTS : [])
      .map(t => [t.id, t])
  );
  const scanList = [...(menObjects || []), ...(includeInitialObjects || [])];
  scanList.forEach(m => {
    (Array.isArray(m?.talents) ? m.talents : []).forEach(t => {
      if (t?.id && !seen.has(t.id)) {
        seen.add(t.id);
        const legSpec = legacyMap.get(t.id);
        if (legSpec) {
          const legSuffix = _designPcL('man.talent.legacy_tag', '舊版殘留');
          baseList.push({
            id: legSpec.id,
            label: `${legSpec.label} [${legSuffix}]`,
            desc: legSpec.desc || '',
            isLegacy: true
          });
        } else {
          baseList.push({ id: t.id, label: L('char.hero.detected_talent', { id: t.id }), desc: '' });
        }
      }
    });
  });
  return baseList;
}

function _buildArtSelectorControl(targetObj, initPath, { compact = false, onUpdated = null } = {}) {
  const curVal = String(targetObj?.art ?? '');
  const initVal = initPath ? getInitialByPath(initPath) : undefined;
  const hadInit = initVal !== undefined;
  const normInit = hadInit ? String(initVal ?? '') : '';
  const isChanged = Boolean(initPath && (curVal !== normInit));
  const presetIds = (typeof ART_PRESET_IDS !== 'undefined') ? ART_PRESET_IDS : [];
  const isPreset = !curVal || presetIds.includes(curVal);
  const isOwn = curVal.startsWith('own:');

  const wrap = document.createElement('div');
  wrap.className = 'ctrl-wrap';
  wrap.style.cssText = compact
    ? 'display:flex; flex-direction:column; gap:4px; align-items:center;'
    : 'display:flex; align-items:center; gap:6px; flex-wrap:wrap;';

  const topRow = document.createElement('div');
  topRow.style.cssText = 'display:inline-flex; align-items:center; gap:5px; flex-wrap:wrap;';

  if (isChanged) {
    const revBtn = document.createElement('button');
    revBtn.type = 'button';
    revBtn.className = 'revert-btn';
    revBtn.textContent = '↺';
    revBtn.title = L('common.revert_to', { val: (typeof formatArtDisplayLabel === 'function') ? formatArtDisplayLabel(normInit) : (normInit || L('common.none')) });
    revBtn.onclick = () => {
      if (!hadInit) delete targetObj.art;
      else targetObj.art = initVal;
      notifyDataChanged();
      if (typeof onUpdated === 'function') onUpdated();
    };
    topRow.appendChild(revBtn);
  }

  const applyArtValue = (nextRaw) => {
    const nv = String(nextRaw ?? '').trim();
    if (!nv && !hadInit) delete targetObj.art;
    else targetObj.art = nv;
    notifyDataChanged();
    if (typeof onUpdated === 'function') onUpdated();
  };

  const sel = document.createElement('select');
  sel.className = compact ? 'w-sel-auto' : 'w-sel-auto';
  if (isChanged) sel.classList.add('is-changed');
  if (compact) sel.style.maxWidth = '150px';

  const optDef = document.createElement('option');
  optDef.value = '';
  optDef.textContent = (typeof formatArtDisplayLabel === 'function') ? formatArtDisplayLabel('') : '預設';
  if (!curVal) optDef.selected = true;
  sel.appendChild(optDef);

  if (typeof ART_PRESET_GROUPS !== 'undefined') {
    ART_PRESET_GROUPS.forEach(g => {
      const og = document.createElement('optgroup');
      og.label = _designPcL(`art.group.${g.group}`, g.group);
      for (let i = 1; i <= g.count; i++) {
        const val = `${g.prefix}${i}`;
        const opt = document.createElement('option');
        opt.value = val;
        opt.textContent = (typeof formatArtDisplayLabel === 'function') ? formatArtDisplayLabel(val) : val;
        if (curVal === val) opt.selected = true;
        og.appendChild(opt);
      }
      sel.appendChild(og);
    });
  }

  if (!isPreset) {
    const optCustom = document.createElement('option');
    optCustom.value = curVal;
    optCustom.textContent = (typeof formatArtDisplayLabel === 'function') ? formatArtDisplayLabel(curVal) : curVal;
    optCustom.selected = true;
    sel.appendChild(optCustom);
  }

  sel.onchange = (e) => applyArtValue(e.target.value);
  topRow.appendChild(sel);

  if (!compact) {
    const rawInp = document.createElement('input');
    rawInp.type = 'text';
    rawInp.value = curVal;
    rawInp.placeholder = 'man:chara:1 / own:...';
    rawInp.style.cssText = 'width:150px; font-size:0.84em;';
    if (isChanged) rawInp.classList.add('is-changed');
    rawInp.title = _designPcL('art.raw_input.tip', '可直接輸入剪影代號（如 man:chara:1、free:extra:1）或保留自訂圖片代號（own:<id>）；留空還原預設');
    rawInp.onchange = (e) => applyArtValue(e.target.value);
    topRow.appendChild(rawInp);
  }

  wrap.appendChild(topRow);

  if (isOwn) {
    const ownTag = document.createElement('span');
    ownTag.className = 'mini-tag info';
    ownTag.textContent = _designPcL('art.own_hint', '🖼️ 自訂圖片 (save/own_art/{id}.png)', { id: curVal.slice(4) });
    ownTag.title = _designPcL('art.own_hint.tip', '此角色使用遊戲自訂圖片，圖片與裁切設定存放於遊戲資料夾 save/own_art/ 內');
    wrap.appendChild(ownTag);
  }

  return wrap;
}

function _buildHeroineBirthDaysControl(hObj, hKey) {
  const curRaw = hObj?.self?.birth_days;
  const initRaw = getInitialByPath(['heroines', hKey, 'self', 'birth_days']);
  const hadInit = initRaw !== undefined;
  const effDays = (curRaw !== undefined && curRaw !== null && curRaw !== '' && Number.isFinite(Number(curRaw)))
    ? Number(curRaw)
    : 14;
  const awareDay = Math.max(1, Math.floor(effDays / 2));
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
      if (!hadInit) {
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
    if (!raw) {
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
  note.textContent = _designPcL('hero.field.birth_days.aware_badge', '察覺 D{d}', { d: awareDay });
  note.title = _designPcL('hero.field.birth_days.tip', '懷孕到生產所需天數（3–60 天，預設 14）；察覺懷孕與肚子變大為一半天數');
  wrap.appendChild(note);

  return wrap;
}

function _buildHeroineExpPastControl(hObj, hKey) {
  const curObj = (hObj?.exp_past && typeof hObj.exp_past === 'object') ? hObj.exp_past : null;
  const initObj = getInitialByPath(['heroines', hKey, 'exp_past']);
  const hadInit = initObj !== undefined && initObj !== null && typeof initObj === 'object';
  const curCount = Number(curObj?.count) || 0;
  const curPartners = Number(curObj?.partners) || 0;
  const initCount = Number(initObj?.count) || 0;
  const initPartners = Number(initObj?.partners) || 0;
  const isChanged = (Boolean(curObj) !== hadInit) || (curCount !== initCount) || (curPartners !== initPartners);

  const wrap = document.createElement('div');
  wrap.className = 'ctrl-wrap';
  wrap.style.cssText = 'display:inline-flex; align-items:center; gap:5px; flex-wrap:wrap;';

  if (isChanged) {
    const revBtn = document.createElement('button');
    revBtn.type = 'button';
    revBtn.className = 'revert-btn';
    revBtn.textContent = '↺';
    revBtn.title = L('common.revert_to', { val: hadInit ? `${initCount}/${initPartners}` : L('common.none') });
    revBtn.onclick = () => {
      if (!hadInit) delete hObj.exp_past;
      else hObj.exp_past = structuredClone(initObj);
      notifyDataChanged();
    };
    wrap.appendChild(revBtn);
  }

  const updateExpPast = (nextC, nextP) => {
    const c = Math.max(0, Math.round(Number(nextC) || 0));
    const p = Math.max(0, Math.round(Number(nextP) || 0));
    if (c === 0 && p === 0 && !hadInit) {
      delete hObj.exp_past;
    } else {
      if (!hObj.exp_past || typeof hObj.exp_past !== 'object') hObj.exp_past = {};
      hObj.exp_past.count = c;
      hObj.exp_past.partners = p;
    }
    notifyDataChanged();
  };

  const lblC = document.createElement('span');
  lblC.style.cssText = 'font-size:0.8em; color:var(--text-sub);';
  lblC.textContent = _designPcL('hero.exp_past.count_short', '次數');
  const inpC = document.createElement('input');
  inpC.type = 'number';
  inpC.min = '0';
  inpC.className = 'w-num-sm';
  inpC.value = curObj ? String(curCount) : '';
  inpC.placeholder = '0';
  if (isChanged) inpC.classList.add('is-changed');
  inpC.onchange = (e) => updateExpPast(e.target.value, curPartners);

  const lblP = document.createElement('span');
  lblP.style.cssText = 'font-size:0.8em; color:var(--text-sub);';
  lblP.textContent = _designPcL('hero.exp_past.partners_short', '人數');
  const inpP = document.createElement('input');
  inpP.type = 'number';
  inpP.min = '0';
  inpP.className = 'w-num-sm';
  inpP.value = curObj ? String(curPartners) : '';
  inpP.placeholder = '0';
  if (isChanged) inpP.classList.add('is-changed');
  inpP.onchange = (e) => updateExpPast(curCount, e.target.value);

  wrap.append(lblC, inpC, lblP, inpP);
  return wrap;
}

function createMatrixTalentToggle(holderObj, talentSpec, initPath) {
  const curTalents = Array.isArray(holderObj?.talents) ? holderObj.talents : [];
  const isOn = curTalents.some(x => x?.id === talentSpec.id);
  const initTalents = initPath ? getInitialByPath(initPath) : undefined;
  const hadInit = initTalents !== undefined;
  const initObj = Array.isArray(initTalents) ? initTalents.find(x => x?.id === talentSpec.id) : null;
  const wasOn = Boolean(initObj);
  const isChanged = Boolean(initPath && (hadInit ? isOn !== wasOn : isOn));

  const btn = document.createElement('span');
  btn.className = `talent-toggle ${isOn ? 'active' : ''}${isChanged ? ' is-changed' : ''}`;
  btn.textContent = isOn ? L('design.talent.on') : L('design.talent.off');
  const descPart = talentSpec.desc ? `${talentSpec.label}：${talentSpec.desc}` : talentSpec.label;
  const chgPart = isChanged ? ` ${L('design.hero_matrix.talent_changed_tip')}` : '';
  btn.title = `${descPart}${chgPart}`;
  if (initPath) btn.dataset.path = `${initPath.join(".")}.${talentSpec.id}`;
  btn.onclick = () => {
    const list = Array.isArray(holderObj?.talents) ? holderObj.talents : [];
    if (isOn) {
      const next = list.filter(x => x?.id !== talentSpec.id);
      if (!hadInit && next.length === 0) delete holderObj.talents;
      else holderObj.talents = next;
    } else {
      holderObj.talents = [...list, { arg: initObj?.arg ? String(initObj.arg) : "", day: 0, id: talentSpec.id }];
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
    const list = Array.isArray(holderObj?.talents) ? holderObj.talents : [];
    const next = list.filter(x => x?.id !== talentSpec.id);
    if (wasOn && initObj) next.push(structuredClone(initObj));
    if (!hadInit && next.length === 0) delete holderObj.talents;
    else holderObj.talents = next;
    notifyDataChanged();
  };
  wrap.append(revBtn, btn);
  return wrap;
}

// ==========================================
// 彈窗專用：單一女主角個性與先天素質設計視窗（不跳離原分頁）
// ==========================================


function _buildCompactStatsGrid(specs) {
  const grid = document.createElement('div');
  grid.className = 'tab1-stats-grid';
  specs.forEach(({ label, ctrl, tip = null, paramKey = null }) => {
    const cell = document.createElement('div');
    cell.className = 'tab1-stat-cell';
    const lbl = document.createElement('label');
    lbl.className = 'tab1-stat-lbl';
    lbl.textContent = label;
    const tipParts = [];
    if (tip) tipParts.push(tip);
    if (paramKey) tipParts.push(L('common.param_prefix', { param: paramKey }));
    if (tipParts.length > 0) lbl.title = tipParts.join('｜');
    cell.append(lbl, ctrl);
    grid.appendChild(cell);
  });
  return grid;
}
function _buildSizeBoostNoteEl(actorObj) {
  const info = (typeof getEffectiveSizeInfo === 'function') ? getEffectiveSizeInfo(actorObj, saveData) : null;
  if (!info || !info.boosted) return null;
  const getSz = (sz) => {
    const loc = L(`man.field.size.${sz}`);
    return (loc && loc !== `man.field.size.${sz}`) ? loc : sz;
  };
  const note = document.createElement('div');
  note.className = 'tab1-size-boost-note';
  note.style.marginTop = '4px';
  note.textContent = info.upgraded
    ? _designPcL('char.stamina_phys.note_upgraded', '實戰尺寸：{base} ➔ {eff}（強精劑 +1 級・射精量 +5）', { base: getSz(info.baseSize), eff: getSz(info.effectiveSize) })
    : _designPcL('char.stamina_phys.note_capped', '實戰尺寸：{eff}（已達上限・射精量 +5）', { eff: getSz(info.effectiveSize) });
  return note;
}
function renderSingleHeroineDesignModal(body, hKey, opts = {}) {
  const embeddedInCharTab = Boolean(opts && opts.embeddedInCharTab);
  const toolbarSlot = opts?.toolbarSlot || null;
  const hObj = saveData.heroines?.[hKey];
  if (!hObj) return;
  const lazyHeroSelf = makeLazySubObj(hObj, 'self', ['heroines', hKey, 'self']);
  const lazyHeroTraits = makeLazySubObj(hObj, 'traits', ['heroines', hKey, 'traits']);

  const bpBtn = document.createElement('button');
  bpBtn.type = 'button';
  bpBtn.className = 'small-btn purple-btn';
  bpBtn.textContent = L('bp.btn_open_modal');
  bpBtn.onclick = () => openBlueprintModal({
    type: 'hero',
    title: L('bp.hero_modal_title', { name: getHeroineName(hKey) }),
    hint: L('bp.hero_modal_hint', { name: getHeroineName(hKey, true) }),
    targetObj: hObj,
    heroKey: hKey
  });

  const jumpAllBtn = document.createElement('button');
  jumpAllBtn.type = 'button';
  jumpAllBtn.className = 'small-btn secondary';
  jumpAllBtn.textContent = L('design.hero_modal.btn_all');
  jumpAllBtn.onclick = () => {
    if (typeof closeAllModals === 'function') closeAllModals();
    else closeModal();
    switchSection('design', 'hero_matrix');
  };

  if (embeddedInCharTab && toolbarSlot) {
    toolbarSlot.append(bpBtn, jumpAllBtn);
  } else {
    const topBar = document.createElement('div');
    topBar.style.cssText = 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;';
    const heroHintSpan = document.createElement('span');
    heroHintSpan.style.cssText = 'font-size:0.84em; color:#89dceb;';
    heroHintSpan.textContent = L('design.hero_modal.hint', { name: getHeroineName(hKey) });
    const btnGroup = document.createElement('div');
    btnGroup.style.cssText = 'display:flex; gap:6px; flex-wrap:wrap;';
    btnGroup.append(bpBtn, jumpAllBtn);
    topBar.append(heroHintSpan, btnGroup);
    body.appendChild(topBar);
  }

  const grid = document.createElement('div');
  grid.className = embeddedInCharTab ? 'grid tab1-design-grid' : 'grid modal-grid-2';

  const presetPillWrap = (() => {
    const grp = document.createElement('div');
    grp.className = 'pill-group';
    const curPreset = (typeof detectHeroineOfficialPresetId === 'function') ? detectHeroineOfficialPresetId(hObj) : '';
    const presets = (typeof HEROINE_OFFICIAL_PERSONALITY_PRESETS !== 'undefined') ? HEROINE_OFFICIAL_PERSONALITY_PRESETS : [];
    presets.forEach(pr => {
      const p = document.createElement('span');
      p.className = `pill${curPreset === pr.id ? ' selected' : ''}`;
      p.textContent = _designPcL(pr.labelKey, pr.id);
      p.title = _designPcL(`${pr.labelKey}.desc`, '依遊戲官方性格類型批次套用對應個性欄位');
      p.onclick = () => {
        if (typeof applyHeroineOfficialPreset === 'function') {
          applyHeroineOfficialPreset(hObj, pr.id);
          notifyDataChanged();
        }
      };
      grp.appendChild(p);
    });
    return grp;
  })();

  const traitRows = [
    [L('hero.field.fertility'), createPillGroup(lazyHeroSelf, "fertility", "fertility", null, ["heroines", hKey, "self", "fertility"]), L('hero.field.fertility.tip'), false, "self.fertility"],
    [_designPcL('hero.field.birth_days', '距生產天數'), _buildHeroineBirthDaysControl(hObj, hKey), _designPcL('hero.field.birth_days.tip', '懷孕到生產所需天數（3–60 天，預設 14）；察覺懷孕與肚子變大為一半天數'), false, "self.birth_days"],
    [_designPcL('pc.field.exp_past', '過去經驗'), _buildHeroineExpPastControl(hObj, hKey), _designPcL('hero.exp_past.tip', '開局前過去性經驗次數與人數；皆歸零且原檔無此鍵時自動移除'), false, "exp_past"],
    [_designPcL('hero.preset.label', '性格類型'), presetPillWrap, _designPcL('hero.preset.tip', '遊戲官方預設性格類型，點擊後依官方規則套用對應個性項目'), false],
    [L('hero.traits.sociability'), createPillGroup(lazyHeroTraits, "sociability", "h_sociability", null, ["heroines", hKey, "traits", "sociability"]), null, false, "traits.sociability"],
    [L('hero.traits.chastity'), createPillGroup(lazyHeroTraits, "chastity", "h_chastity", null, ["heroines", hKey, "traits", "chastity"]), null, false, "traits.chastity"],
    [L('hero.traits.fickleness'), createPillGroup(lazyHeroTraits, "fickleness", "h_fickleness", null, ["heroines", hKey, "traits", "fickleness"]), null, false, "traits.fickleness"],
    [L('hero.traits.jealousy'), createPillGroup(lazyHeroTraits, "jealousy", "h_jealousy", null, ["heroines", hKey, "traits", "jealousy"]), null, false, "traits.jealousy"],
    [L('hero.traits.initiative'), createPillGroup(lazyHeroTraits, "initiative", "h_initiative", null, ["heroines", hKey, "traits", "initiative"]), null, false, "traits.initiative"],
    [L('hero.traits.sensitivity'), createPillGroup(lazyHeroTraits, "sensitivity", "h_sensitivity", null, ["heroines", hKey, "traits", "sensitivity"]), null, false, "traits.sensitivity"],
    [L('hero.traits.loneliness'), createPillGroup(lazyHeroTraits, "loneliness", "h_loneliness", null, ["heroines", hKey, "traits", "loneliness"]), null, false, "traits.loneliness"],
    [L('hero.traits.libido'), createPillGroup(lazyHeroTraits, "libido", "h_libido", null, ["heroines", hKey, "traits", "libido"]), null, false, "traits.libido"],
    [L('hero.traits.shyness'), createPillGroup(lazyHeroTraits, "shyness", "h_shyness", null, ["heroines", hKey, "traits", "shyness"]), null, false, "traits.shyness"]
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
  if (embeddedInCharTab) {
    // 欄 2：先天素質 ＋ 侍奉主人
    const innateCard = buildCard(L('design.hero_modal.card_talents', { name: getHeroineName(hKey, true) }), talentCardRows);
    grid.appendChild(innateCard);

    // 欄 3：後天素質 ＋ 部位開發度 ＋ 開發敏感素質
    const hTalents = Array.isArray(hObj.talents) ? hObj.talents : [];
    const innateAndCrossIds = new Set(allInnateOrdered.map(t => t.id));
    const sensIds = new Set(['sensitive_mouth', 'sensitive_breast', 'sensitive_pussy']);
    const acqEventSpecs = ACQUIRED_HEROINE_TALENTS.filter(t => !sensIds.has(t.id) && !innateAndCrossIds.has(t.id));
    hTalents.forEach(t => {
      if (t?.id && !innateAndCrossIds.has(t.id) && !sensIds.has(t.id) && !acqEventSpecs.some(x => x.id === t.id)) {
        acqEventSpecs.push({ id: t.id, label: L('char.hero.detected_talent', { id: t.id }) });
      }
    });
    const acqPartsRows = [
      [
        L('char.hero.lbl_acq_talents'),
        createScopedTalentPills(hObj, "talents", acqEventSpecs, ["heroines", hKey, "talents"]),
        L('char.hero.tip_acq_talents'),
        true,
        "talents"
      ]
    ];
    if (hObj.self?.parts) {
      const partsWrap = document.createElement('div');
      partsWrap.className = 'tab1-parts-grid';
      [
        ['mouth',  L('char.hero.parts_mouth'),  'sensitive_mouth'],
        ['breast', L('char.hero.parts_breast'), 'sensitive_breast'],
        ['pussy',  L('char.hero.parts_pussy'),  'sensitive_pussy']
      ].forEach(([partKey, partLbl, sensId]) => {
        const hasSens = hTalents.some(t => t?.id === sensId);
        const cell = document.createElement('div');
        cell.className = 'tab1-part-cell';
        const lbl = document.createElement('span');
        lbl.className = `tab1-part-lbl${hasSens ? ' is-sens' : ''}`;
        lbl.textContent = hasSens ? `${partLbl} ★` : partLbl;
        cell.append(lbl, createInput(hObj.self.parts, partKey, "number", null, null, false, ["heroines", hKey, "self", "parts", partKey]));
        partsWrap.appendChild(cell);
      });
      acqPartsRows.push([
        L('char.hero.parts_lbl'),
        partsWrap,
        L('char.hero.parts_tip'),
        true,
        "self.parts"
      ]);
    }
    if (sensTalentSpecs.length > 0) {
      acqPartsRows.push([
        L('char.hero.parts_sens_lbl'),
        createScopedTalentPills(hObj, "talents", sensTalentSpecs, ["heroines", hKey, "talents"], { defaultDay: 0 }),
        L('char.hero.parts_tip'),
        true,
        "talents"
      ]);
    }
    const acqPartsCard = buildCard(
      _designPcL('design.hero_modal.card_acq_parts', '💎 【{name}】後天素質與部位開發', { name: getHeroineName(hKey, true) }),
      acqPartsRows
    );
    grid.appendChild(acqPartsCard);
  } else {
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
  }

  body.appendChild(grid);
}

// ==========================================
// 彈窗專用：單一房客（男角）特質與能力設計視窗（不跳離原分頁）
// ==========================================
function renderSingleManDesignModal(body, mKey, opts = {}) {
  const embeddedInCharTab = Boolean(opts && opts.embeddedInCharTab);
  const toolbarSlot = opts?.toolbarSlot || null;
  const m = saveData.men?.[mKey];
  if (!m) return;
  const lazyManAxes = makeLazySubObj(m, 'axes', ['men', mKey, 'axes']);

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

  const jumpAllBtn = document.createElement('button');
  jumpAllBtn.type = 'button';
  jumpAllBtn.className = 'small-btn secondary';
  jumpAllBtn.textContent = L('design.man_modal.btn_all');
  jumpAllBtn.onclick = () => {
    if (typeof closeAllModals === 'function') closeAllModals();
    else closeModal();
    switchSection('design', 'men_matrix');
  };

  if (embeddedInCharTab && toolbarSlot) {
    toolbarSlot.append(bpBtn, jumpAllBtn);
  } else {
    const topBar = document.createElement('div');
    topBar.style.cssText = 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;';
    const manHintSpan = document.createElement('span');
    manHintSpan.style.cssText = 'font-size:0.84em; color:#89dceb;';
    manHintSpan.textContent = L('design.man_modal.hint', { name: m.name || mKey });
    const btnGroup = document.createElement('div');
    btnGroup.style.cssText = 'display:flex; gap:6px; flex-wrap:wrap;';
    btnGroup.append(bpBtn, jumpAllBtn);
    topBar.append(manHintSpan, btnGroup);
    body.appendChild(topBar);
  }

  const grid = document.createElement('div');
  grid.className = embeddedInCharTab ? 'grid tab1-design-grid' : 'grid modal-grid-2';

  const manSizeCtrl = (() => {
    const pills = createPillGroup(m, "size", "size", null, ["men", mKey, "size"]);
    const boostNote = _buildSizeBoostNoteEl(m);
    if (!boostNote) return pills;
    const box = document.createElement('div');
    box.className = 'tab1-size-boost-wrap';
    box.append(pills, boostNote);
    return box;
  })();

  const initManObj = getInitialByPath(['men', mKey]);
  const talentPool = getMenTalentsWithDetected([m], initManObj ? [initManObj] : null);
  const officialManSpecs = talentPool.filter(t => !t.isLegacy);
  const legacyManSpecs = talentPool.filter(t => t.isLegacy);

  if (embeddedInCharTab) {
    // 欄 1：基礎設定 ＋ 2×2 緊湊四維格
    const manStatsGrid = _buildCompactStatsGrid([
      { label: L('stat.charm'),    ctrl: createInput(m, "charm", "number", null, null, false, ["men", mKey, "charm"]),       paramKey: "charm" },
      { label: L('stat.skill'),    ctrl: createInput(m, "skill", "number", null, null, false, ["men", mKey, "skill"]),       paramKey: "skill" },
      { label: L('stat.vitality'), ctrl: createInput(m, "vitality", "number", null, null, false, ["men", mKey, "vitality"]), paramKey: "vitality" },
      { label: L('stat.stealth'),  ctrl: createInput(m, "stealth", "number", null, null, false, ["men", mKey, "stealth"]),   paramKey: "stealth" }
    ]);
    const baseRows = [
      [L('man.field.pattern'), createAxisPillGroup(m, "pattern", "pattern", ["men", mKey, "pattern"]), L('man.field.pattern.tip'), false, "pattern"],
      [_designPcL('man.field.art', '外觀'), _buildArtSelectorControl(m, ["men", mKey, "art"]), _designPcL('man.field.art.tip', '選擇內建剪影或保留自訂圖片代號（own:<id>）；預設隨類型決定'), false, "art"],
      [L('man.field.power'), createPillGroup(m, "power", "power", null, ["men", mKey, "power"]), L('man.field.power.tip'), false, "power"],
      [L('man.field.size'), manSizeCtrl, L('man.field.size.tip'), false, "size"],
      [L('man.field.cum_speed'), createPillGroup(m, "cum_speed", "cum_speed", null, ["men", mKey, "cum_speed"]), L('man.field.cum_speed.tip'), false, "cum_speed"],
      [L('bp.preview.sec_stats'), manStatsGrid, null, true, "charm / skill / vitality / stealth"]
    ];
    grid.appendChild(buildCard(L('design.man_modal.card_base', { name: m.name || mKey }), baseRows));

    // 欄 2：偏好、偏好命中預覽與行為六軸
    const axesOnlyRows = [
      [L('man.axes.taste_trait'), createAxisPillGroup(lazyManAxes, "taste_trait", "m_taste_trait", ["men", mKey, "axes", "taste_trait"]), L('man.axes.taste_trait.tip'), false, "axes.taste_trait"],
      [L('man.axes.taste_scene'), createAxisPillGroup(lazyManAxes, "taste_scene", "m_taste_scene", ["men", mKey, "axes", "taste_scene"]), L('man.axes.taste_scene.tip'), false, "axes.taste_scene"],
      ...(typeof buildManTastePreviewEl === 'function' ? [[L('design.man_modal.lbl_taste_preview'), buildManTastePreviewEl(m.axes || {}), L('design.man_modal.tip_taste_preview'), true]] : []),
      [L('man.axes.approach'), createAxisPillGroup(lazyManAxes, "approach", "m_approach", ["men", mKey, "axes", "approach"]), L('man.axes.approach.tip'), false, "axes.approach"],
      [L('man.axes.keep'), createAxisPillGroup(lazyManAxes, "keep", "m_keep", ["men", mKey, "axes", "keep"]), L('man.axes.keep.tip'), false, "axes.keep"],
      [L('man.axes.stance'), createAxisPillGroup(lazyManAxes, "stance", "m_stance", ["men", mKey, "axes", "stance"]), L('man.axes.stance.tip'), false, "axes.stance"],
      [L('man.axes.roughness'), createAxisPillGroup(lazyManAxes, "roughness", "roughness", ["men", mKey, "axes", "roughness"]), L('man.axes.roughness.tip'), false, "axes.roughness"],
      [L('man.flag.natural_ntr'), createInput(m, "natural_ntr", "boolean", null, null, false, ["men", mKey, "natural_ntr"]), L('man.flag.natural_ntr.tip'), false, "natural_ntr"]
    ];
    grid.appendChild(buildCard(_designPcL('design.man_modal.card_axes_only', '🎭 偏好與行為六軸'), axesOnlyRows));

    // 欄 3：具備素質（官方 8 項；若存檔原帶舊版 3 項則額外顯示舊版殘留區供管理）
    const manTalentRows = [
      [
        _designPcL('design.man_modal.talents_official_lbl', '✨ 具備素質（官方 8 項）'),
        (typeof createScopedTalentPills === 'function')
          ? createScopedTalentPills(m, "talents", officialManSpecs, ["men", mKey, "talents"], { defaultDay: 0 })
          : createArrayTogglePills(m, "talents", officialManSpecs, ["men", mKey, "talents"], true),
        null,
        true,
        "talents"
      ]
    ];
    if (legacyManSpecs.length > 0) {
      manTalentRows.push([
        _designPcL('design.man_modal.talents_legacy_lbl', '🏷️ 舊版殘留素質'),
        (typeof createScopedTalentPills === 'function')
          ? createScopedTalentPills(m, "talents", legacyManSpecs, ["men", mKey, "talents"], { defaultDay: 0 })
          : createArrayTogglePills(m, "talents", legacyManSpecs, ["men", mKey, "talents"], true),
        _designPcL('design.man_modal.talents_legacy_tip', '此存檔保留了早期版本素質（現行版本已整合至行為手段「霸王硬上弓／持續威脅」），編輯器不自動移除，可自行開關'),
        true,
        "talents"
      ]);
    }
    grid.appendChild(buildCard(_designPcL('design.man_modal.card_talents', '✨ 【{name}】具備素質', { name: m.name || mKey }), manTalentRows));
  } else {
    const baseRows = [
      [L('man.field.pattern'), createAxisPillGroup(m, "pattern", "pattern", ["men", mKey, "pattern"]), L('man.field.pattern.tip'), false, "pattern"],
      [_designPcL('man.field.art', '外觀'), _buildArtSelectorControl(m, ["men", mKey, "art"]), _designPcL('man.field.art.tip', '選擇內建剪影或保留自訂圖片代號（own:<id>）；預設隨類型決定'), false, "art"],
      [L('man.field.power'), createPillGroup(m, "power", "power", null, ["men", mKey, "power"]), L('man.field.power.tip'), false, "power"],
      [L('man.field.size'), manSizeCtrl, L('man.field.size.tip'), false, "size"],
      [L('man.field.cum_speed'), createPillGroup(m, "cum_speed", "cum_speed", null, ["men", mKey, "cum_speed"]), L('man.field.cum_speed.tip'), false, "cum_speed"],
      [L('stat.charm'), createInput(m, "charm", "number", null, null, false, ["men", mKey, "charm"]), null, false, "charm"],
      [L('stat.skill'), createInput(m, "skill", "number", null, null, false, ["men", mKey, "skill"]), null, false, "skill"],
      [L('stat.vitality'), createInput(m, "vitality", "number", null, null, false, ["men", mKey, "vitality"]), null, false, "vitality"],
      [L('stat.stealth'), createInput(m, "stealth", "number", null, null, false, ["men", mKey, "stealth"]), null, false, "stealth"]
    ];
    grid.appendChild(buildCard(L('design.man_modal.card_base', { name: m.name || mKey }), baseRows));

    const axesRows = [
      [L('man.axes.taste_trait'), createAxisPillGroup(lazyManAxes, "taste_trait", "m_taste_trait", ["men", mKey, "axes", "taste_trait"]), L('man.axes.taste_trait.tip'), false, "axes.taste_trait"],
      [L('man.axes.taste_scene'), createAxisPillGroup(lazyManAxes, "taste_scene", "m_taste_scene", ["men", mKey, "axes", "taste_scene"]), L('man.axes.taste_scene.tip'), false, "axes.taste_scene"],
      ...(typeof buildManTastePreviewEl === 'function' ? [[L('design.man_modal.lbl_taste_preview'), buildManTastePreviewEl(m.axes || {}), L('design.man_modal.tip_taste_preview'), true]] : []),
      [L('man.axes.approach'), createAxisPillGroup(lazyManAxes, "approach", "m_approach", ["men", mKey, "axes", "approach"]), L('man.axes.approach.tip'), false, "axes.approach"],
      [L('man.axes.keep'), createAxisPillGroup(lazyManAxes, "keep", "m_keep", ["men", mKey, "axes", "keep"]), L('man.axes.keep.tip'), false, "axes.keep"],
      [L('man.axes.stance'), createAxisPillGroup(lazyManAxes, "stance", "m_stance", ["men", mKey, "axes", "stance"]), L('man.axes.stance.tip'), false, "axes.stance"],
      [L('man.axes.roughness'), createAxisPillGroup(lazyManAxes, "roughness", "roughness", ["men", mKey, "axes", "roughness"]), L('man.axes.roughness.tip'), false, "axes.roughness"],
      [L('man.flag.natural_ntr'), createInput(m, "natural_ntr", "boolean", null, null, false, ["men", mKey, "natural_ntr"]), L('man.flag.natural_ntr.tip'), false, "natural_ntr"],
      [L('design.man_modal.lbl_talents'), createArrayTogglePills(m, "talents", officialManSpecs, ["men", mKey, "talents"], true), null, true, "talents"]
    ];
    if (legacyManSpecs.length > 0) {
      axesRows.push([
        _designPcL('design.man_modal.talents_legacy_lbl', '🏷️ 舊版殘留素質'),
        createArrayTogglePills(m, "talents", legacyManSpecs, ["men", mKey, "talents"], true),
        _designPcL('design.man_modal.talents_legacy_tip', '此存檔保留了早期版本素質（現行版本已整合至行為手段「霸王硬上弓／持續威脅」），編輯器不自動移除，可自行開關'),
        true,
        "talents"
      ]);
    }
    grid.appendChild(buildCard(L('design.man_modal.card_axes_v14'), axesRows));
  }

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
    if (manageBtn) emptyCard.appendChild(manageBtn);
    const msg = document.createElement('div');
    msg.style.color = 'var(--text-sub)';
    msg.textContent = L('design.men_matrix.empty');
    emptyCard.appendChild(msg);
    area.appendChild(emptyCard);
    return;
  }

  // 緊貼房客表上方的固定控制列：房客管理鈕靠左置於提示文字之前，右側保留給水平捲動快滑鈕
  const topBar = document.createElement('div');
  topBar.className = 'men-matrix-topbar';

  const hintDiv = document.createElement('div');
  hintDiv.className = 'men-matrix-topbar-hint';
  hintDiv.innerHTML = L('design.men_matrix.hint');

  const topActions = document.createElement('div');
  topActions.className = 'men-matrix-topbar-actions';

  if (manageBtn) topBar.appendChild(manageBtn);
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
    const nameWrap = document.createElement('div');
    nameWrap.className = 'man-matrix-name-wrap';
    const nameInp = createInput(man, "name", "text", null, (v) => { man.short = v; renderSubNav(); }, false, ["men", mKey, "name"]);
    const nameCollisions = (typeof getActorNameCollisions === 'function')
      ? getActorNameCollisions(man?.name, { excludeManKey: mKey })
      : [];
    if (nameCollisions.length > 0) {
      const rawInp = nameInp.tagName === 'INPUT' ? nameInp : nameInp.querySelector('input');
      if (rawInp) rawInp.style.borderColor = '#fab387';
    }
    nameWrap.appendChild(nameInp);
    if (nameCollisions.length > 0) {
      const dupBadge = document.createElement('span');
      dupBadge.className = 'dup-badge';
      dupBadge.textContent = L('recruit.dup_badge');
      dupBadge.title = L('recruit.dup_tip', { who: nameCollisions.join('、') });
      nameWrap.appendChild(dupBadge);
    }
    th.appendChild(nameWrap);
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
  addCompareRow(_designPcL('man.field.art', '外觀'), (m, k) => _buildArtSelectorControl(m, ["men", k, "art"], { compact: true }), _designPcL('man.field.art.tip', '選擇內建剪影或保留自訂圖片代號（own:<id>）；預設隨類型決定'), "art");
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
  addCompareRow(L('man.axes.taste_trait'), (m, k) => createAxisPillGroup(makeLazySubObj(m, "axes", ["men", k, "axes"]), "taste_trait", "m_taste_trait", ["men", k, "axes", "taste_trait"]), L('man.axes.taste_trait.tip'), "axes.taste_trait");
  addCompareRow(L('man.axes.taste_scene'), (m, k) => createAxisPillGroup(makeLazySubObj(m, "axes", ["men", k, "axes"]), "taste_scene", "m_taste_scene", ["men", k, "axes", "taste_scene"]), L('man.axes.taste_scene.tip'), "axes.taste_scene");
  if (typeof buildManTastePreviewEl === 'function') {
    addCompareRow(L('design.man_modal.lbl_taste_preview'), (m) => buildManTastePreviewEl(m.axes || {}, { compact: true }), L('design.man_modal.tip_taste_preview'));
  }
  addCompareRow(L('man.axes.approach'), (m, k) => createAxisPillGroup(makeLazySubObj(m, "axes", ["men", k, "axes"]), "approach", "m_approach", ["men", k, "axes", "approach"]), L('man.axes.approach.tip'), "axes.approach");
  addCompareRow(L('man.axes.keep'), (m, k) => createAxisPillGroup(makeLazySubObj(m, "axes", ["men", k, "axes"]), "keep", "m_keep", ["men", k, "axes", "keep"]), L('man.axes.keep.tip'), "axes.keep");
  addCompareRow(L('man.axes.stance'), (m, k) => createAxisPillGroup(makeLazySubObj(m, "axes", ["men", k, "axes"]), "stance", "m_stance", ["men", k, "axes", "stance"]), L('man.axes.stance.tip'), "axes.stance");
  addCompareRow(L('man.axes.roughness'), (m, k) => createAxisPillGroup(makeLazySubObj(m, "axes", ["men", k, "axes"]), "roughness", "roughness", ["men", k, "axes", "roughness"]), L('man.axes.roughness.tip'), "axes.roughness");
  addCompareRow(L('man.flag.natural_ntr'), (m, k) => {
    const wrapBox = document.createElement('div');
    wrapBox.style.cssText = 'display:inline-flex; justify-content:center; align-items:center;';
    wrapBox.appendChild(createInput(m, "natural_ntr", "boolean", null, null, false, ["men", k, "natural_ntr"]));
    return wrapBox;
  }, L('man.flag.natural_ntr.tip'), "natural_ntr");

  addSectionRow(L('design.men_matrix.sec_talents'));
  const initMenObjs = manKeys.map(k => getInitialByPath(['men', k])).filter(Boolean);
  const matrixTalents = getMenTalentsWithDetected(manKeys.map(k => saveData.men[k]), initMenObjs);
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
  const secKey = spec.section === 'self' ? 'self' : 'traits';
  const lazySec = makeLazySubObj(hObj, secKey, ['heroines', hKey, secKey]);
  const holderRead = lazySec.get() || {};
  const initPath = ['heroines', hKey, spec.section, spec.prop];
  const opts = PILL_OPTIONS[spec.optionKey] || [];
  const curVal = holderRead[spec.prop];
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
      if (curVal === opt.val) return;
      const target = lazySec.ensure();
      if (target) target[spec.prop] = opt.val;
      notifyDataChanged();
    };
    bar.appendChild(seg);
  });
  cell.appendChild(bar);

  // 下半部：精簡當前選中字樣（若有變動於左側附 ↺ 復原鈕）
  const foot = document.createElement('div');
  foot.className = 'trait-scale-foot';

  const hasScaleDiff = initVal !== undefined ? curVal !== initVal : curVal !== undefined;
  if (hasScaleDiff) {
    const initOpt = opts.find(o => o.val === initVal);
    const revBtn = document.createElement('button');
    revBtn.type = 'button';
    revBtn.className = 'revert-btn trait-scale-rev';
    revBtn.textContent = '↺';
    revBtn.title = L('common.revert_to', { val: initOpt ? initOpt.label : (initVal !== undefined ? initVal : L('common.none')) });
    revBtn.onclick = (e) => {
      e.stopPropagation();
      if (initVal !== undefined) {
        const target = lazySec.ensure();
        if (target) target[spec.prop] = structuredClone(initVal);
      } else {
        const target = lazySec.get();
        if (target) delete target[spec.prop];
        lazySec.pruneIfEmpty();
      }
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
  const curTalents = Array.isArray(hObj?.talents) ? hObj.talents : [];
  const curObj = curTalents.find(x => x?.id === 'serves');
  const hasServes = Boolean(curObj);
  const curArg = hasServes ? String(curObj.arg || '') : '';

  const rawInitTalents = getInitialByPath(['heroines', hKey, 'talents']);
  const hadInitTalents = rawInitTalents !== undefined;
  const initTalents = Array.isArray(rawInitTalents) ? rawInitTalents : [];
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
    const list = Array.isArray(hObj?.talents) ? hObj.talents : [];
    if (!nextVal) {
      const next = list.filter(x => x?.id !== 'serves');
      if (!hadInitTalents && next.length === 0) delete hObj.talents;
      else hObj.talents = next;
    } else {
      const next = [...list];
      const existing = next.find(x => x?.id === 'serves');
      if (existing) {
        existing.arg = nextVal;
      } else {
        next.push({ arg: nextVal, day: 0, id: 'serves' });
      }
      hObj.talents = next;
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
      const list = Array.isArray(hObj?.talents) ? hObj.talents : [];
      const next = list.filter(x => x?.id !== 'serves');
      if (initHas) next.push(structuredClone(initObj));
      if (!hadInitTalents && next.length === 0) delete hObj.talents;
      else hObj.talents = next;
      notifyDataChanged();
    };
    wrap.appendChild(revBtn);
  }
  wrap.appendChild(sel);
  return wrap;
}

function createCompactHeroTalentCell(hObj, hKey, talentSpec, isSens = false) {
  const curTalents = Array.isArray(hObj?.talents) ? hObj.talents : [];
  const curObj = curTalents.find(x => x?.id === talentSpec.id);
  const isOn = Boolean(curObj);
  const rawInitTalents = getInitialByPath(['heroines', hKey, 'talents']);
  const hadInitTalents = rawInitTalents !== undefined;
  const initTalents = Array.isArray(rawInitTalents) ? rawInitTalents : [];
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
    const list = Array.isArray(hObj?.talents) ? hObj.talents : [];
    if (isOn) {
      const next = list.filter(x => x?.id !== talentSpec.id);
      if (!hadInitTalents && next.length === 0) delete hObj.talents;
      else hObj.talents = next;
    } else {
      const nextArg = (initObj && initObj.arg)
        ? initObj.arg
        : (typeof getDefaultTalentArg === 'function' ? getDefaultTalentArg(talentSpec.id, hKey) : '');
      hObj.talents = [...list, { arg: nextArg, day: 0, id: talentSpec.id }];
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
    const hTalentsList = Array.isArray(hObj.talents) ? hObj.talents : [];
    const ownedCount = hTalentsList.filter(x => x?.id && designTalentIdSet.has(x.id)).length;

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


// ==========================================
// 主角設計表（Tab 2 主角右側「個性與素質」共用元件）
// ==========================================
function _designPcL(key, fallback, vars = null) {
  let out = fallback;
  if (typeof L === 'function') {
    const v = L(key, vars);
    if (v && v !== key) out = v;
  }
  if (vars && typeof out === 'string') {
    out = out.replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? String(vars[k]) : m));
  }
  return out;
}

function _buildPcBuildControl(pc, onUpdated = null) {
  const knownSpecs = [
    { val: 'small',  rawLbl: _designPcL('pc.build.small',  '身材矮小 (small)') },
    { val: 'medium', rawLbl: _designPcL('pc.build.medium', '身材中等 (medium)') },
    { val: 'large',  rawLbl: _designPcL('pc.build.large',  '身材高大 (large)') },
    { val: 'femboy', rawLbl: _designPcL('pc.build.femboy', '偽娘 (femboy)') }
  ];
  const knownVals = new Set(knownSpecs.map(s => s.val));
  const curVal = String(pc?.build ?? '');
  const initVal = getInitialByPath(['pc', 'build']);
  const hadInit = initVal !== undefined;
  const normInit = hadInit ? String(initVal ?? '') : '';
  const isUnknown = Boolean(curVal && !knownVals.has(curVal));
  const isChanged = curVal !== normInit;

  const wrap = document.createElement('div');
  wrap.className = 'ctrl-wrap';
  wrap.style.flexWrap = 'wrap';

  if (isChanged) {
    const revBtn = document.createElement('button');
    revBtn.type = 'button';
    revBtn.className = 'revert-btn';
    revBtn.textContent = '↺';
    revBtn.title = L('common.revert_to', { val: normInit || L('common.none') });
    revBtn.onclick = () => {
      if (!hadInit) delete pc.build;
      else pc.build = initVal;
      notifyDataChanged();
      if (typeof onUpdated === 'function') onUpdated();
    };
    wrap.appendChild(revBtn);
  }

  const group = document.createElement('div');
  group.className = 'pill-group';

  knownSpecs.forEach(sp => {
    const shortLbl = sp.rawLbl.replace(/\s*\([^)]+\)\s*$/, '').trim() || sp.val;
    const pill = document.createElement('span');
    pill.className = `pill${curVal === sp.val ? ' selected' : ''}`;
    pill.textContent = shortLbl;
    pill.title = sp.rawLbl;
    pill.onclick = () => {
      pc.build = sp.val;
      notifyDataChanged();
      if (typeof onUpdated === 'function') onUpdated();
    };
    group.appendChild(pill);
  });

  if (isUnknown) {
    const rawInp = document.createElement('input');
    rawInp.type = 'text';
    rawInp.className = 'tab1-build-unknown-inp';
    rawInp.value = curVal;
    rawInp.title = _designPcL('pc.build.unknown_tip', '偵測到存檔含未收錄之體型值「{val}」，可直接手動編輯或點擊左側標準體型膠囊切換', { val: curVal });
    rawInp.onchange = (e) => {
      const nv = e.target.value.trim();
      if (!nv && !hadInit) delete pc.build;
      else pc.build = nv;
      notifyDataChanged();
      if (typeof onUpdated === 'function') onUpdated();
    };
    group.appendChild(rawInp);
  }

  wrap.appendChild(group);
  return wrap;
}

function _buildPcDesignContent(container, { inModal = false, embeddedInCharTab = false, toolbarSlot = null } = {}) {
  const pc = saveData?.pc;
  if (!pc) return;
  const pcName = pc.name || L('common.pc_default');
  const rerenderSelf = () => {
    if (embeddedInCharTab && typeof refreshTab1View === 'function') {
      refreshTab1View();
      return;
    }
    container.innerHTML = '';
    _buildPcDesignContent(container, { inModal, embeddedInCharTab, toolbarSlot: null });
  };

  const bpBtn = document.createElement('button');
  bpBtn.type = 'button';
  bpBtn.className = 'small-btn purple-btn';
  bpBtn.textContent = _designPcL('bp.btn_open_pc_modal', '📋 主角範本 / 重骰');
  bpBtn.onclick = () => {
    if (typeof openBlueprintModal === 'function') {
      openBlueprintModal({
        type: 'pc',
        title: _designPcL('bp.pc_modal_title', '📋 主角範本與重骰：{name}', { name: pcName }),
        hint: _designPcL('bp.pc_modal_hint', '可將目前主角存成範本、套用內建或自訂範本，或依偏向隨機重骰並逐項鎖定留牌。'),
        targetObj: pc,
        targetKey: 'pc',
        isRecruit: false
      });
    }
  };

  if (embeddedInCharTab && toolbarSlot) {
    toolbarSlot.append(bpBtn);
  } else {
    const topBar = document.createElement('div');
    topBar.className = 'tab1-rel-toolbar';
    topBar.style.marginBottom = '10px';
    const btnGroup = document.createElement('div');
    btnGroup.style.cssText = 'display:inline-flex; gap:6px; flex-wrap:wrap; align-items:center;';
    btnGroup.append(bpBtn);
    topBar.append(btnGroup);
    container.appendChild(topBar);
  }

  const grid = document.createElement('div');
  grid.className = inModal ? 'grid modal-grid-2' : 'grid tab1-design-grid';

  const pcSizeCtrl = (() => {
    const pills = createPillGroup(pc, 'size', 'size', () => rerenderSelf(), ['pc', 'size']);
    const boostNote = _buildSizeBoostNoteEl(pc);
    if (!boostNote) return pills;
    const box = document.createElement('div');
    box.className = 'tab1-size-boost-wrap';
    box.append(pills, boostNote);
    return box;
  })();

  // 天賦素質區塊（官方 8 項；若舊檔原帶舊版 3 項才動態顯示「舊版殘留」區）
  const initPcObj = getInitialByPath(['pc']);
  const allPcSpecs = getMenTalentsWithDetected([pc], initPcObj ? [initPcObj] : null);
  const officialPcSpecs = allPcSpecs.filter(s => !s.isLegacy);
  const legacyPcSpecs = allPcSpecs.filter(s => s.isLegacy);

  const talentArea = document.createElement('div');
  talentArea.style.cssText = 'display:flex; flex-direction:column; gap:8px; width:100%;';

  const effHint = document.createElement('div');
  effHint.style.cssText = 'font-size:0.78em; color:var(--text-sub); line-height:1.45;';
  effHint.textContent = _designPcL(
    'design.pc.talents_eff_hint',
    '對應遊戲官方 8 項主角素質（含成長加速、主導／被主導、精力強與綠帽癖）。'
  );
  talentArea.appendChild(effHint);

  const effPills = (typeof createScopedTalentPills === 'function')
    ? createScopedTalentPills(pc, 'talents', officialPcSpecs, ['pc', 'talents'], { defaultDay: 0 })
    : createArrayTogglePills(pc, 'talents', officialPcSpecs, ['pc', 'talents'], true);
  talentArea.appendChild(effPills);

  if (legacyPcSpecs.length > 0) {
    const legDetails = document.createElement('details');
    legDetails.style.cssText = 'margin-top:4px; padding:6px 8px; background:#11111b; border:1px dashed #313244; border-radius:6px;';
    legDetails.open = true;

    const legSum = document.createElement('summary');
    legSum.style.cssText = 'cursor:pointer; font-size:0.78em; color:var(--text-muted); user-select:none;';
    legSum.textContent = _designPcL(
      'design.pc.talents_legacy_summary',
      '🏷️ 舊版殘留素質（存檔保留，不自動移除）'
    );
    legDetails.appendChild(legSum);

    const legBody = document.createElement('div');
    legBody.style.marginTop = '8px';
    const legPills = (typeof createScopedTalentPills === 'function')
      ? createScopedTalentPills(pc, 'talents', legacyPcSpecs, ['pc', 'talents'], { defaultDay: 0 })
      : createArrayTogglePills(pc, 'talents', legacyPcSpecs, ['pc', 'talents'], true);
    legBody.appendChild(legPills);
    legDetails.appendChild(legBody);
    talentArea.appendChild(legDetails);
  }

  const buildStandalonePcTalentCard = () => {
    const card = buildCard(_designPcL('design.pc.lbl_talents', '✨ 主角天賦素質'), []);
    card.appendChild(talentArea);
    return card;
  };

  // Tab 2 三欄均衡：欄 1 外觀與生理 ｜ 欄 2 基礎能力 (2×2) ｜ 欄 3 ✨ 主角天賦素質
  const physRows = [
    [L('pc.field.build'), _buildPcBuildControl(pc, rerenderSelf), L('pc.field.build.tip'), false, 'pc.build'],
    [_designPcL('pc.field.art', '外觀'), _buildArtSelectorControl(pc, ['pc', 'art'], { onUpdated: rerenderSelf }), _designPcL('pc.field.art.tip', '選擇內建剪影或保留自訂圖片代號（own:<id>）；預設隨體格決定'), false, 'pc.art'],
    [L('man.field.size'), pcSizeCtrl, L('man.field.size.tip'), false, 'pc.size'],
    [L('man.field.cum_speed'), createPillGroup(pc, 'cum_speed', 'cum_speed', null, ['pc', 'cum_speed']), L('man.field.cum_speed.tip'), false, 'pc.cum_speed']
  ];
  grid.appendChild(buildCard(_designPcL('design.pc.card_phys', '👤 外觀與生理'), physRows));

  const pcStatsCard = buildCard(_designPcL('design.pc.card_stats', '📊 基礎能力'), []);
  pcStatsCard.appendChild(_buildCompactStatsGrid([
    { label: L('stat.charm'),       ctrl: createInput(pc, 'charm', 'number', null, null, false, ['pc', 'charm']),             tip: L('char.pc.charm_tip'),       paramKey: 'pc.charm' },
    { label: L('stat.skill'),       ctrl: createInput(pc, 'skill', 'number', null, null, false, ['pc', 'skill']),             tip: L('char.pc.skill_tip'),       paramKey: 'pc.skill' },
    { label: L('stat.stealth'),     ctrl: createInput(pc, 'stealth', 'number', null, null, false, ['pc', 'stealth']),         tip: L('char.pc.stealth_tip'),     paramKey: 'pc.stealth' },
    { label: L('stat.stamina_max'), ctrl: createInput(pc, 'stamina_max', 'number', null, null, false, ['pc', 'stamina_max']), tip: L('char.pc.stamina_max_tip'), paramKey: 'pc.stamina_max' },
    { label: L('stat.trust'),       ctrl: pc.reputation ? createInput(pc.reputation, 'trust', 'number', null, null, false, ['pc', 'reputation', 'trust']) : document.createTextNode('-'), tip: L('char.pc.trust_tip'), paramKey: 'pc.reputation.trust' }
  ]));
  grid.appendChild(pcStatsCard);

  grid.appendChild(buildStandalonePcTalentCard());

  container.appendChild(grid);
}

function renderSinglePcDesignModal(body, opts = {}) {
  const embeddedInCharTab = Boolean(opts && opts.embeddedInCharTab);
  const toolbarSlot = opts?.toolbarSlot || null;
  _buildPcDesignContent(body, { inModal: !embeddedInCharTab, embeddedInCharTab, toolbarSlot });
}
