// === 共用彈窗與卡片：[實驗性] 懷孕認知 (believes) 與危險期證據鏈校準 ===

function openEvidenceCalibratorModal(hKey) {
  const hShort = getHeroineName(hKey, true);
  openModal(L('modal.ev.title', { name: hShort }), (modalBody) => {
    modalBody.appendChild(buildEvidenceCalibratorBody(hKey));
  });
}

function buildEvidenceCalibratorBody(hKey) {
  const h = saveData?.heroines?.[hKey];
  const wrap = document.createElement('div');
  if (!h) return wrap;
  if (!h.self) h.self = {};
  if (!h.self.pregnancy) h.self.pregnancy = { days: 0, by: "", believes: "" };

  const curDayNum = Number(saveData?.day) || 1;
  const pregDaysNum = Number(h.self.pregnancy?.days) || 0;
  const inferredConceivedDay = h.self.pregnancy?.conceived_day
    || (pregDaysNum > 0 ? Math.max(1, curDayNum - pregDaysNum) : null);

  const pregHint = document.createElement('div');
  pregHint.className = 'hint';
  const inferredText = inferredConceivedDay
    ? L('modal.ev.inferred_html', { curDay: curDayNum, pregDays: pregDaysNum, conceivedDay: inferredConceivedDay })
    : '';
  pregHint.innerHTML = L('modal.ev.hint_html', { inferred: inferredText });
  wrap.appendChild(pregHint);

  const pregRow = document.createElement('div');
  pregRow.style.cssText = 'display:flex; gap:10px; flex-wrap:wrap; align-items:center; margin-bottom:10px;';

  const makeActorDrop = (curVal, onChange) => {
    const sel = document.createElement('select');
    const opts = [
      { val: "", label: L('modal.ev.opt_empty') },
      { val: "unknown", label: L('modal.ev.opt_unknown') },
      { val: "pc", label: `👤 ${saveData.pc?.name || L('common.pc_default')}` }
    ];
    Object.keys(saveData.men || {}).forEach(mKey => opts.push({ val: mKey, label: `🧑 ${saveData.men[mKey].name || mKey}` }));
    opts.forEach(o => {
      const opt = document.createElement('option');
      opt.value = o.val; opt.textContent = o.label;
      if (o.val === (curVal || "")) opt.selected = true;
      sel.appendChild(opt);
    });
    sel.onchange = (e) => onChange(e.target.value);
    return sel;
  };

  const byWrap = document.createElement('div');
  byWrap.className = 'mini-stat-box';
  byWrap.innerHTML = `<span>${L('modal.ev.lbl_by')}</span>`;
  byWrap.appendChild(makeActorDrop(h.self.pregnancy.by, (v) => { h.self.pregnancy.by = v; notifyDataChanged(); }));

  const belWrap = document.createElement('div');
  belWrap.className = 'mini-stat-box';
  belWrap.innerHTML = `<span>${L('modal.ev.lbl_believes')}</span>`;
  belWrap.appendChild(makeActorDrop(h.self.pregnancy.believes, (v) => { h.self.pregnancy.believes = v; notifyDataChanged(); }));

  const syncPregBtn = document.createElement('button');
  syncPregBtn.className = 'small-btn green-btn';
  syncPregBtn.textContent = L('modal.ev.btn_sync');
  syncPregBtn.onclick = () => {
    const targetBel = h.self.pregnancy.believes;
    if (!targetBel || targetBel === "unknown") {
      alert(L('modal.ev.alert_pick_actor'));
      return;
    }
    syncPregnancyEvidenceChain(hKey, targetBel);
    alert(L('modal.ev.alert_synced', { hero: getHeroineName(hKey, true), actor: getActorDisplayName(targetBel) }));
    notifyDataChanged();
  };

  pregRow.appendChild(byWrap);
  pregRow.appendChild(belWrap);
  pregRow.appendChild(syncPregBtn);
  wrap.appendChild(pregRow);

  const dLogs = h.self.danger_log || [];
  const dBox = document.createElement('div');
  dBox.style.cssText = 'background:#11111b; padding:8px 10px; border-radius:6px; border:1px solid #313244; font-size:0.81em;';
  dBox.innerHTML = `<strong style="color:#89dceb;">${L('modal.ev.dlog_header', { n: dLogs.length })}</strong>`;
  if (dLogs.length === 0) {
    dBox.innerHTML += ` <span style="color:#7f849c;">${L('modal.ev.dlog_empty')}</span>`;
  } else {
    const dList = document.createElement('div');
    dList.style.cssText = 'display:flex; flex-wrap:wrap; gap:6px; margin-top:6px;';
    dLogs.forEach((dl, idx) => {
      const chip = document.createElement('span');
      chip.className = 'mini-tag';
      chip.style.padding = '3px 7px';
      chip.innerHTML = L('modal.ev.dlog_chip', {
        day: dl.day,
        actor: getActorDisplayName(dl.actor),
        way: dl.way,
        aware: dl.aware ? L('common.yes') : L('common.no')
      });
      const xBtn = document.createElement('span');
      xBtn.textContent = '✕';
      xBtn.style.cssText = 'color:#f38ba8; cursor:pointer; font-weight:bold; margin-left:4px;';
      xBtn.title = L('modal.ev.dlog_del_tip');
      xBtn.onclick = () => { dLogs.splice(idx, 1); notifyDataChanged(); };
      chip.appendChild(xBtn);
      dList.appendChild(chip);
    });
    dBox.appendChild(dList);
  }
  wrap.appendChild(dBox);

  return wrap;
}