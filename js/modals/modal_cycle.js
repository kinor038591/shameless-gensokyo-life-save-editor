// === 共用彈窗與卡片：危險日自動推算與手動校準（方案 3：🌙 自動推算 ⇄ 🧭 手動校準） ===

let anchorHeroineChoice = "reimu";
let anchorRemDaysChoice = 0;

function _cycleL(key, fallback, vars = null) {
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

function shuffleCycleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function randomizeHeroineCyclePhases(mode = 'random') {
  if (!saveData?.heroines) return;
  const hKeys = getAllHeroineKeys().filter(k => saveData.heroines?.[k]?.self);
  if (hKeys.length === 0) return;

  if (mode === 'balanced') {
    // 均勻打散：全員平均分配至 0~3 四個相位後洗牌
    const pool = [];
    for (let i = 0; i < hKeys.length; i++) pool.push(i % 4);
    shuffleCycleArray(pool);
    hKeys.forEach((k, idx) => {
      saveData.heroines[k].self.cycle_phase = pool[idx];
    });
  } else {
    // 完全隨機：全員各自獨立從 0~3 隨機抽取
    hKeys.forEach(k => {
      saveData.heroines[k].self.cycle_phase = Math.floor(Math.random() * 4);
    });
  }
  notifyDataChanged();
}

function openCycleAnchorModal(defaultHKey = null) {
  if (defaultHKey && saveData?.heroines?.[defaultHKey]) {
    anchorHeroineChoice = defaultHKey;
  }
  openModal(L('modal.cycle.modal_title'), (modalBody) => {
    modalBody.appendChild(buildCycleCalibratorCard(true));
  });
}

function buildCycleCalibratorCard(isModal = false, opts = null) {
  const isEmbedded = Boolean(opts && opts.embedded);
  const cycleCard = document.createElement('div');
  cycleCard.className = isModal
    ? 'card cycle-modal-card'
    : (isEmbedded ? 'card cycle-inline-card cycle-embedded-card' : 'card cycle-inline-card');
  const isManual = typeof isCycleManualMode === 'function' && isCycleManualMode();
  const manualInfo = typeof getManualCycleCalibrationInfo === 'function' ? getManualCycleCalibrationInfo() : null;

  if (!isModal) {
    cycleCard.style.borderColor = isManual ? '#f9e2af88' : '#313244';
    if (isEmbedded) cycleCard.style.marginBottom = '0';
  }

  // 標題列與操作工具列（內嵌模式將快捷按鈕與手動校準開關整合進標題列，與右側孕期卡水平對齊；彈窗版維持原有雙態切換列）
  const rndBtn = document.createElement('button');
  rndBtn.type = 'button';
  rndBtn.className = 'small-btn secondary';
  rndBtn.textContent = L('modal.cycle.btn_random');
  rndBtn.title = L('modal.cycle.btn_random_tip');
  rndBtn.onclick = () => randomizeHeroineCyclePhases('random');

  const balBtn = document.createElement('button');
  balBtn.type = 'button';
  balBtn.className = 'small-btn secondary';
  balBtn.textContent = L('modal.cycle.btn_balanced');
  balBtn.title = L('modal.cycle.btn_balanced_tip');
  balBtn.onclick = () => randomizeHeroineCyclePhases('balanced');

  if (isEmbedded && !isModal) {
    const h3 = document.createElement('h3');
    const titleSp = document.createElement('span');
    titleSp.textContent = L('modal.cycle.card_title');
    titleSp.title = L('common.param_prefix', { param: 'heroines.*.self.cycle_phase' });

    const headTools = document.createElement('div');
    headTools.className = 'estate-batch-group';

    const manualTog = document.createElement('button');
    manualTog.type = 'button';
    manualTog.className = `small-btn ${isManual ? 'purple-btn' : 'secondary'}`;
    manualTog.textContent = _cycleL('modal.cycle.btn_manual_toggle', '🧭 手動校準');
    manualTog.title = L('modal.cycle.mode_manual');
    manualTog.onclick = () => {
      setCycleManualMode(!isManual);
      notifyDataChanged();
    };

    headTools.append(rndBtn, balBtn, manualTog);
    h3.append(titleSp, headTools);
    cycleCard.appendChild(h3);
  } else {
    if (!isModal) {
      const h3 = document.createElement('h3');
      h3.textContent = L('modal.cycle.card_title');
      h3.title = L('common.param_prefix', { param: 'heroines.*.self.cycle_phase' });
      cycleCard.appendChild(h3);
    }

    // 雙態模式切換列：🌙 自動推算（預設） ⇄ 🧭 手動校準（當次有效）
    const modeBar = document.createElement('div');
    modeBar.style.cssText = 'display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap; margin-bottom:10px;';

    const seg = document.createElement('div');
    seg.className = 'ov-seg-group';

    const autoBtn = document.createElement('button');
    autoBtn.type = 'button';
    autoBtn.className = `ov-seg-btn ${!isManual ? 'active' : ''}`;
    autoBtn.textContent = L('modal.cycle.mode_auto');
    autoBtn.onclick = () => {
      if (!isManual) return;
      setCycleManualMode(false);
      notifyDataChanged();
    };

    const manualBtn = document.createElement('button');
    manualBtn.type = 'button';
    manualBtn.className = `ov-seg-btn ${isManual ? 'active' : ''}`;
    manualBtn.textContent = L('modal.cycle.mode_manual');
    manualBtn.onclick = () => {
      if (isManual) return;
      setCycleManualMode(true);
      notifyDataChanged();
    };

    seg.append(autoBtn, manualBtn);
    modeBar.appendChild(seg);

    const rngGroup = document.createElement('div');
    rngGroup.style.cssText = 'display:flex; align-items:center; gap:6px; flex-wrap:wrap;';
    rngGroup.append(rndBtn, balBtn);
    modeBar.appendChild(rngGroup);
    cycleCard.appendChild(modeBar);
  }

  // 狀態與操作說明
  const statusText = isManual
    ? (manualInfo?.baseDay
        ? L('modal.cycle.status_manual_locked', { day: manualInfo.baseDay })
        : L('modal.cycle.status_manual_ready'))
    : L('modal.cycle.status_auto');

  const hintDiv = document.createElement('div');
  hintDiv.className = 'hint';
  if (isEmbedded && !isModal && !isManual) {
    hintDiv.textContent = _cycleL(
      'modal.cycle.hint_auto_short',
      '已啟用自動推算公式，直接修改下方下拉選單即可改寫危險日；右側 💊 可切換當日排卵藥效。'
    );
  } else {
    const safeStatus = escapeHtml(statusText);
    hintDiv.innerHTML = isManual ? L('modal.cycle.hint_manual_html', { status: safeStatus }) : L('modal.cycle.hint_auto_html', { status: safeStatus });
  }
  cycleCard.appendChild(hintDiv);

  const hKeys = getAllHeroineKeys().filter(k => saveData.heroines?.[k]);
  if (!hKeys.includes(anchorHeroineChoice) && hKeys.length > 0) anchorHeroineChoice = hKeys[0];

  // 僅於手動校準模式展開對齊列
  if (isManual) {
    const calBar = document.createElement('div');
    calBar.style.cssText = 'display:flex; gap:8px; align-items:center; flex-wrap:wrap; background:#11111b; padding:10px; border-radius:6px; border:1px solid #f9e2af66; margin-bottom:12px; font-size:0.86em;';

    const hSel = document.createElement('select');
    hSel.classList.add('cycle-select', 'cycle-hero-select');
    hKeys.forEach(k => {
      const o = document.createElement('option');
      o.value = k; o.textContent = getHeroineName(k, true);
      if (k === anchorHeroineChoice) o.selected = true;
      hSel.appendChild(o);
    });
    hSel.onchange = (e) => { anchorHeroineChoice = e.target.value; };

    const remSel = document.createElement('select');
    remSel.classList.add('cycle-select');
    [
      { v: 0, t: L('modal.cycle.opt_0') },
      { v: 1, t: L('modal.cycle.opt_rem', { n: 1 }) },
      { v: 2, t: L('modal.cycle.opt_rem', { n: 2 }) },
      { v: 3, t: L('modal.cycle.opt_rem', { n: 3 }) }
    ].forEach(opt => {
      const o = document.createElement('option');
      o.value = opt.v; o.textContent = opt.t;
      if (opt.v === anchorRemDaysChoice) o.selected = true;
      remSel.appendChild(o);
    });
    remSel.onchange = (e) => { anchorRemDaysChoice = Number(e.target.value); };

    const lockBtn = document.createElement('button');
    lockBtn.type = 'button';
    lockBtn.className = 'small-btn info-btn';
    lockBtn.textContent = L('modal.cycle.btn_lock');
    lockBtn.onclick = () => {
      const refH = saveData.heroines[anchorHeroineChoice];
      const refPhase = Number(refH?.self?.cycle_phase) || 0;
      const curDay = Number(saveData.day) || 1;
      setManualCycleCalibration(curDay, refPhase, anchorRemDaysChoice);
      notifyDataChanged();
    };

    const resetAnchorBtn = document.createElement('button');
    resetAnchorBtn.type = 'button';
    resetAnchorBtn.className = 'small-btn secondary';
    resetAnchorBtn.textContent = L('modal.cycle.btn_clear');
    resetAnchorBtn.onclick = () => {
      resetCycleCalibrationToAuto();
      notifyDataChanged();
    };

    calBar.appendChild(document.createTextNode(L('modal.cycle.in_game_prefix')));
    calBar.appendChild(hSel);
    calBar.appendChild(remSel);
    calBar.appendChild(lockBtn);
    calBar.appendChild(resetAnchorBtn);
    cycleCard.appendChild(calBar);
  }

  // 是否顯示 cycle_phase 數值：獨立彈窗固定顯示；內嵌卡僅於手動校準模式顯示
  const showPhaseBadge = isModal || isManual;

  const rowsWrap = document.createElement('div');
  rowsWrap.className = 'cycle-rows-grid';

  hKeys.forEach(hKey => {
    const h = saveData.heroines[hKey];
    if (!h || !h.self) return;
    const row = document.createElement('div');
    row.className = 'field';
    if (isModal) row.style.cssText = 'justify-content: flex-start; gap: 16px;';

    const nameLk = document.createElement('span');
    nameLk.className = `char-link hc-${hKey}`;
    nameLk.textContent = getHeroineName(hKey, true);
    nameLk.title = L('common.param_prefix', { param: `heroines.${hKey}.self.cycle_phase` });
    if (isModal) nameLk.style.minWidth = '7em';
    nameLk.onclick = () => {
      if (isModal && typeof closeAllModals === 'function') closeAllModals(true);
      if (typeof jumpToCharacter === 'function') jumpToCharacter(`hero:${hKey}`);
      else if (typeof switchSection === 'function') switchSection('characters', `hero:${hKey}`);
    };
    row.appendChild(nameLk);

    const rightGrp = document.createElement('div');
    rightGrp.className = 'cycle-row-group';

    const rem = calcHeroineDangerRemDays(h);
    if (rem !== null) {
      const dSel = document.createElement('select');
      dSel.classList.add('cycle-select');
      [
        { v: 0, t: L('modal.cycle.opt_0_fire') },
        { v: 1, t: L('modal.cycle.opt_rem', { n: 1 }) },
        { v: 2, t: L('modal.cycle.opt_rem', { n: 2 }) },
        { v: 3, t: L('modal.cycle.opt_rem', { n: 3 }) }
      ].forEach(opt => {
        const o = document.createElement('option');
        o.value = opt.v; o.textContent = opt.t;
        if (opt.v === rem) o.selected = true;
        dSel.appendChild(o);
      });
      dSel.onchange = (e) => {
        const newP = calcPhaseFromDangerRemDays(Number(e.target.value));
        if (newP !== null) {
          h.self.cycle_phase = newP;
          notifyDataChanged();
        }
      };
      rightGrp.appendChild(dSel);
    }

    if (showPhaseBadge) {
      const phaseVal = Number(h.self.cycle_phase ?? 0);
      const phaseBadge = document.createElement('span');
      phaseBadge.className = 'mini-tag';
      phaseBadge.textContent = L('modal.cycle.phase_badge', { val: phaseVal });
      phaseBadge.title = L('modal.cycle.phase_tip_ok');
      rightGrp.appendChild(phaseBadge);
    }

    // 排卵藥效快速開關（僅改寫 self.drugs，不動 pc.drug_log；B7A-BUG-10：懷孕若殘留 ovul 允許單向點擊清除後轉鎖定）
    const isPreg = (Number(h.self.pregnancy?.days) || 0) > 0 || Boolean(h.self.pregnancy?.by);
    const drugsArr = Array.isArray(h.self.drugs) ? h.self.drugs : [];
    const hasOvul = drugsArr.includes('ovul');
    if (isPreg && hasOvul) {
      const clearOvulBtn = document.createElement('button');
      clearOvulBtn.type = 'button';
      clearOvulBtn.className = 'small-btn secondary cycle-ovul-btn is-clear';
      clearOvulBtn.textContent = '💊×';
      const clearTipLoc = L('modal.cycle.ovul_preg_clear_tip');
      clearOvulBtn.title = (clearTipLoc && clearTipLoc !== 'modal.cycle.ovul_preg_clear_tip')
        ? clearTipLoc
        : '⚠️ 此女角已懷孕但仍殘留排卵藥效（點擊可單向清除，清除後將恢復懷孕鎖定）';
      clearOvulBtn.onclick = () => {
        if (Array.isArray(h.self.drugs)) {
          h.self.drugs = h.self.drugs.filter(d => d !== 'ovul');
        }
        notifyDataChanged();
      };
      rightGrp.appendChild(clearOvulBtn);
    } else if (isPreg) {
      const lockWrap = document.createElement('span');
      lockWrap.style.cssText = 'display:inline-flex; cursor:not-allowed;';
      lockWrap.title = L('modal.cycle.ovul_preg_locked_tip');
      const ovulBtn = document.createElement('button');
      ovulBtn.type = 'button';
      ovulBtn.className = 'small-btn secondary cycle-ovul-btn is-locked';
      ovulBtn.disabled = true;
      ovulBtn.textContent = '💊';
      lockWrap.appendChild(ovulBtn);
      rightGrp.appendChild(lockWrap);
    } else {
      const ovulBtn = document.createElement('button');
      ovulBtn.type = 'button';
      ovulBtn.className = `small-btn secondary cycle-ovul-btn${hasOvul ? ' is-on' : ''}`;
      ovulBtn.textContent = '💊';
      ovulBtn.title = hasOvul ? L('modal.cycle.ovul_on_tip') : L('modal.cycle.ovul_off_tip');
      ovulBtn.onclick = () => {
        if (!Array.isArray(h.self.drugs)) h.self.drugs = [];
        if (h.self.drugs.includes('ovul')) {
          h.self.drugs = h.self.drugs.filter(d => d !== 'ovul');
        } else {
          h.self.drugs.push('ovul');
        }
        notifyDataChanged();
      };
      rightGrp.appendChild(ovulBtn);
    }

    row.appendChild(rightGrp);
    rowsWrap.appendChild(row);
  });

  cycleCard.appendChild(rowsWrap);
  return cycleCard;
}
