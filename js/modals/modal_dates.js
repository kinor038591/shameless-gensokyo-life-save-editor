// === 共用彈窗：主角與同居男角約會計畫 (date_plans) 編輯器（v4.9.2：即時重查防閉包鎖死 ＋ 未知值保護） ===

function openDatePlansModal(actorType, manKey = null) {
  const isPc = actorType === 'pc';
  const targetObj = isPc ? saveData?.pc : saveData?.men?.[manKey];
  if (!targetObj) return;
  const actorName = isPc ? (targetObj.name || L('common.pc_default')) : (targetObj.name || manKey);

  // B7A-BUG-03：僅傳入 (actorType, manKey)，於每次重繪時即時自 saveData 取值防閉包鎖死舊物件
  openModal(L('modal.dates.title', { name: actorName }), (modalBody) => {
    renderDatePlansModalContent(modalBody, actorType, manKey);
  });
}

function renderDatePlansModalContent(body, actorType, manKey = null) {
  const isPc = actorType === 'pc';
  const targetObj = isPc ? saveData?.pc : saveData?.men?.[manKey];
  if (!targetObj) {
    if (typeof closeModal === 'function') closeModal();
    return;
  }

  // 懶讀取：僅在實際新增約會時才建立 targetObj.date_plans，純瀏覽零寫入
  const plans = Array.isArray(targetObj.date_plans) ? targetObj.date_plans : [];
  const curDay = Number(saveData?.day) || 1;
  const curSlot = saveData?.slot || 'early';
  const hKeys = getAllHeroineKeys().filter(k => saveData.heroines?.[k]);

  const wrap = document.createElement('div');
  wrap.className = 'dates-modal-body';

  const topBar = document.createElement('div');
  topBar.style.cssText = 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;';
  const summarySpan = document.createElement('span');
  summarySpan.style.cssText = 'font-size:0.84em; color:#89dceb;';
  summarySpan.textContent = L('modal.dates.summary', { n: plans.length, day: curDay });
  topBar.appendChild(summarySpan);

  const addBtn = document.createElement('button');
  addBtn.type = 'button';
  addBtn.className = 'small-btn green-btn';
  addBtn.textContent = L('modal.dates.btn_add');
  addBtn.onclick = () => {
    if (!Array.isArray(targetObj.date_plans)) targetObj.date_plans = [];
    const newPlan = {
      day: curDay + 1,
      slot: 'evening',
      with: hKeys[0] || 'reimu',
      met: false
    };
    if (isPc) newPlan.made = `${curDay}:${curSlot}`;
    targetObj.date_plans.push(newPlan);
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
    <th title="${escapeHtml(L('common.param_prefix', { param: 'day' }))}">${escapeHtml(L('modal.dates.th_day'))}</th>
    <th title="${escapeHtml(L('common.param_prefix', { param: 'slot' }))}">${escapeHtml(L('modal.dates.th_slot'))}</th>
    <th title="${escapeHtml(L('common.param_prefix', { param: 'with' }))}">${escapeHtml(L('modal.dates.th_with'))}</th>
    <th title="${escapeHtml(L('common.param_prefix', { param: 'met' }))}">${escapeHtml(L('modal.dates.th_met'))}</th>
    <th>${escapeHtml(L('modal.dates.th_act'))}</th>
  </tr></thead>`;

  const tbody = document.createElement('tbody');
  const slotOpts = VERIFIED_OPTIONS.slot || [];
  const slotValSet = new Set(slotOpts.map(opt => opt.val));

  plans.forEach((plan, idx) => {
    const tr = document.createElement('tr');

    const tdDay = document.createElement('td');
    const dayInp = document.createElement('input');
    dayInp.type = 'number';
    dayInp.min = '1';
    dayInp.className = 'w-num-sm';
    dayInp.value = plan.day ?? curDay;
    dayInp.onchange = (e) => {
      const nextDay = Math.max(1, Math.floor(Number(e.target.value) || 1));
      plan.day = nextDay;
      notifyDataChanged();
    };
    tdDay.appendChild(dayInp);
    tr.appendChild(tdDay);

    const tdSlot = document.createElement('td');
    const slotSel = document.createElement('select');
    slotSel.className = 'w-sel-auto';
    // B7A-BUG-05：slot 未知值保護，防止靜默覆寫為清單第 1 項
    if (plan.slot !== undefined && !slotValSet.has(plan.slot)) {
      const rawOpt = document.createElement('option');
      rawOpt.value = String(plan.slot);
      rawOpt.textContent = L('common.raw_val', { val: plan.slot || '(empty)' });
      rawOpt.selected = true;
      slotSel.appendChild(rawOpt);
    }
    slotOpts.forEach(opt => {
      const o = document.createElement('option');
      o.value = opt.val;
      o.textContent = opt.label;
      if (opt.val === plan.slot) o.selected = true;
      slotSel.appendChild(o);
    });
    slotSel.onchange = (e) => { plan.slot = e.target.value; notifyDataChanged(); };
    tdSlot.appendChild(slotSel);
    tr.appendChild(tdSlot);

    const tdWith = document.createElement('td');
    const withSel = document.createElement('select');
    withSel.className = 'w-sel-auto';
    // B7A-BUG-05：with 未知值保護，防止靜默覆寫為清單第 1 位女角
    if (plan.with !== undefined && !hKeys.includes(plan.with)) {
      const rawOpt = document.createElement('option');
      rawOpt.value = String(plan.with);
      rawOpt.textContent = L('common.raw_val', { val: plan.with || '(empty)' });
      rawOpt.selected = true;
      withSel.appendChild(rawOpt);
    }
    hKeys.forEach(hKey => {
      const o = document.createElement('option');
      o.value = hKey;
      o.textContent = getHeroineName(hKey, true);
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
    delBtn.type = 'button';
    delBtn.className = 'danger-btn';
    delBtn.textContent = L('modal.dates.btn_cancel');
    delBtn.onclick = () => {
      if (Array.isArray(targetObj.date_plans)) {
        targetObj.date_plans.splice(idx, 1);
      }
      notifyDataChanged();
    };
    tdAct.appendChild(delBtn);
    tr.appendChild(tdAct);

    tbody.appendChild(tr);
  });

  tbl.appendChild(tbody);
  tblWrap.appendChild(tbl);
  wrap.appendChild(tblWrap);
  body.appendChild(wrap);
}
