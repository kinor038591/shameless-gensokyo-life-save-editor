// === 共用彈窗：主角與同居男角約會計畫 (date_plans) 編輯器 ===

function openDatePlansModal(actorType, manKey = null) {
  const isPc = actorType === 'pc';
  const targetObj = isPc ? saveData?.pc : saveData?.men?.[manKey];
  if (!targetObj) return;
  const actorName = isPc ? (targetObj.name || L('common.pc_default')) : (targetObj.name || manKey);

  openModal(L('modal.dates.title', { name: actorName }), (modalBody) => {
    renderDatePlansModalContent(modalBody, targetObj, isPc);
  });
}

function renderDatePlansModalContent(body, targetObj, isPc) {
  if (!Array.isArray(targetObj.date_plans)) targetObj.date_plans = [];
  const plans = targetObj.date_plans;
  const curDay = Number(saveData?.day) || 1;
  const curSlot = saveData?.slot || 'early';
  const hKeys = getAllHeroineKeys().filter(k => saveData.heroines?.[k]);

  const wrap = document.createElement('div');
  wrap.className = 'dates-modal-body';

  const topBar = document.createElement('div');
  topBar.style.cssText = 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;';
  topBar.innerHTML = `<span style="font-size:0.84em; color:#89dceb;">${L('modal.dates.summary', { n: plans.length, day: curDay })}</span>`;

  const addBtn = document.createElement('button');
  addBtn.className = 'small-btn green-btn';
  addBtn.textContent = L('modal.dates.btn_add');
  addBtn.onclick = () => {
    const newPlan = {
      day: curDay + 1,
      slot: 'evening',
      with: hKeys[0] || 'reimu',
      met: false
    };
    if (isPc) newPlan.made = `${curDay}:${curSlot}`;
    plans.push(newPlan);
    notifyDataChanged();
  };
  topBar.appendChild(addBtn);
  wrap.appendChild(topBar);

  if (plans.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'hint';
    empty.style.color = '#7f849c';
    empty.textContent = L('modal.dates.empty');
    wrap.appendChild(empty);
    body.appendChild(wrap);
    return;
  }

  const tblWrap = document.createElement('div');
  tblWrap.className = 'compare-wrap';
  tblWrap.style.padding = '8px';

  const tbl = document.createElement('table');
  tbl.className = 'rel-table';
  tbl.innerHTML = `<thead><tr>
    <th title="${L('common.param_prefix', { param: 'day' })}">${L('modal.dates.th_day')}</th>
    <th title="${L('common.param_prefix', { param: 'slot' })}">${L('modal.dates.th_slot')}</th>
    <th title="${L('common.param_prefix', { param: 'with' })}">${L('modal.dates.th_with')}</th>
    <th title="${L('common.param_prefix', { param: 'met' })}">${L('modal.dates.th_met')}</th>
    <th>${L('modal.dates.th_act')}</th>
  </tr></thead>`;

  const tbody = document.createElement('tbody');

  plans.forEach((plan, idx) => {
    const tr = document.createElement('tr');

    const tdDay = document.createElement('td');
    const dayInp = document.createElement('input');
    dayInp.type = 'number';
    dayInp.className = 'w-num-sm';
    dayInp.value = plan.day ?? curDay;
    dayInp.onchange = (e) => { plan.day = Number(e.target.value); notifyDataChanged(); };
    tdDay.appendChild(dayInp);
    tr.appendChild(tdDay);

    const tdSlot = document.createElement('td');
    const slotSel = document.createElement('select');
    slotSel.className = 'w-sel-auto';
    (VERIFIED_OPTIONS.slot || []).forEach(opt => {
      const o = document.createElement('option');
      o.value = opt.val; o.textContent = opt.label;
      if (opt.val === plan.slot) o.selected = true;
      slotSel.appendChild(o);
    });
    slotSel.onchange = (e) => { plan.slot = e.target.value; notifyDataChanged(); };
    tdSlot.appendChild(slotSel);
    tr.appendChild(tdSlot);

    const tdWith = document.createElement('td');
    const withSel = document.createElement('select');
    withSel.className = 'w-sel-auto';
    hKeys.forEach(hKey => {
      const o = document.createElement('option');
      o.value = hKey; o.textContent = getHeroineName(hKey, true);
      if (hKey === plan.with) o.selected = true;
      withSel.appendChild(o);
    });
    withSel.onchange = (e) => { plan.with = e.target.value; notifyDataChanged(); };
    tdWith.appendChild(withSel);
    tr.appendChild(tdWith);

    const tdMet = document.createElement('td');
    const metChk = document.createElement('input');
    metChk.type = 'checkbox';
    metChk.checked = Boolean(plan.met);
    metChk.onchange = (e) => { plan.met = e.target.checked; notifyDataChanged(); };
    tdMet.appendChild(metChk);
    tr.appendChild(tdMet);

    const tdAct = document.createElement('td');
    const delBtn = document.createElement('button');
    delBtn.className = 'danger-btn';
    delBtn.textContent = L('modal.dates.btn_cancel');
    delBtn.onclick = () => { plans.splice(idx, 1); notifyDataChanged(); };
    tdAct.appendChild(delBtn);
    tr.appendChild(tdAct);

    tbody.appendChild(tr);
  });

  tbl.appendChild(tbody);
  tblWrap.appendChild(tbl);
  wrap.appendChild(tblWrap);
  body.appendChild(wrap);
}
