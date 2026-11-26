// === 共用彈窗與卡片：危險日推算與基準定位 ===

let anchorHeroineChoice = "reimu";
let anchorRemDaysChoice = 0;

function openCycleAnchorModal(defaultHKey = null) {
  if (defaultHKey && saveData?.heroines?.[defaultHKey]) {
    anchorHeroineChoice = defaultHKey;
  }
  openModal(L('modal.cycle.modal_title'), (modalBody) => {
    modalBody.appendChild(buildCycleCalibratorCard(true));
  });
}

function buildCycleCalibratorCard(isModal = false) {
  const cycleCard = document.createElement('div');
  cycleCard.className = 'card';
  const anchor = getSavedCycleAnchor();
  if (!isModal) {
    cycleCard.style.borderColor = anchor ? '#313244' : '#f38ba8';
  }

  const statusText = anchor
    ? L('modal.cycle.status_ok', { day: anchor.baseDay })
    : L('modal.cycle.status_none');

  cycleCard.innerHTML = `${isModal ? '' : `<h3>${L('modal.cycle.card_title')}</h3>`}
    <div class="hint">${L('modal.cycle.hint_html', { status: statusText })}</div>`;

  const calBar = document.createElement('div');
  calBar.style.cssText = 'display:flex; gap:8px; align-items:center; flex-wrap:wrap; background:#11111b; padding:10px; border-radius:6px; border:1px solid #45475a; margin-bottom:12px;';

  const hKeys = Object.keys(HEROINE_NAMES).filter(k => saveData.heroines?.[k]);
  if (!hKeys.includes(anchorHeroineChoice) && hKeys.length > 0) anchorHeroineChoice = hKeys[0];

  const hSel = document.createElement('select');
  hSel.style.width = '105px';
  hKeys.forEach(k => {
    const o = document.createElement('option');
    o.value = k; o.textContent = getHeroineName(k, true);
    if (k === anchorHeroineChoice) o.selected = true;
    hSel.appendChild(o);
  });
  hSel.onchange = (e) => { anchorHeroineChoice = e.target.value; };

  const remSel = document.createElement('select');
  remSel.style.width = '130px';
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
  lockBtn.className = 'small-btn info-btn';
  lockBtn.textContent = L('modal.cycle.btn_lock');
  lockBtn.onclick = () => {
    const refH = saveData.heroines[anchorHeroineChoice];
    const refPhase = Number(refH?.self?.cycle_phase) || 0;
    const curDay = Number(saveData.day) || 1;
    const dangerPhase = (((refPhase + anchorRemDaysChoice) % 4) + 4) % 4;
    setSavedCycleAnchor(curDay, dangerPhase);
    notifyDataChanged();
  };

  const resetAnchorBtn = document.createElement('button');
  resetAnchorBtn.className = 'small-btn secondary';
  resetAnchorBtn.textContent = L('modal.cycle.btn_clear');
  resetAnchorBtn.onclick = () => {
    clearSessionCycleAnchor();
    notifyDataChanged();
  };

  calBar.appendChild(document.createTextNode(L('modal.cycle.in_game_prefix')));
  calBar.appendChild(hSel);
  calBar.appendChild(remSel);
  calBar.appendChild(lockBtn);
  calBar.appendChild(resetAnchorBtn);
  cycleCard.appendChild(calBar);

  hKeys.forEach(hKey => {
    const h = saveData.heroines[hKey];
    if (!h || !h.self) return;
    const row = document.createElement('div');
    row.className = 'field';
    if (isModal) row.style.cssText = 'justify-content: flex-start; gap: 16px;';

    const lbl = document.createElement('label');
    lbl.textContent = getHeroineName(hKey, true);
    if (isModal) lbl.style.minWidth = '115px';
    row.appendChild(lbl);

    const rightGrp = document.createElement('div');
    rightGrp.style.cssText = 'display:flex; align-items:center; gap:6px;';

    const rem = calcHeroineDangerRemDays(h);
    if (rem !== null) {
      const dSel = document.createElement('select');
      dSel.style.width = '130px';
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

    const phaseVal = Number(h.self.cycle_phase ?? 0);
    const phaseBadge = document.createElement('span');
    phaseBadge.className = 'mini-tag';
    phaseBadge.textContent = L('modal.cycle.phase_badge', { val: phaseVal });
    phaseBadge.title = anchor ? L('modal.cycle.phase_tip_ok') : L('modal.cycle.phase_tip_none');
    rightGrp.appendChild(phaseBadge);

    row.appendChild(rightGrp);
    cycleCard.appendChild(row);
  });

  return cycleCard;
}