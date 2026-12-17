// === 第三主分頁：📜 經歷稽核、把柄與紀錄（v4 模組化＋多語抽離版） ===

let auditHeroineKey = "reimu";
let auditLogMode = "all"; // "all" | "aware"
let sexLedgerCollapsed = true;
let timelineFilters = { char: "ALL", type: "ALL", sort: "day_asc" };
let intelFilters = { holder: "ALL", actor: "ALL", about: "ALL", kind: "ALL", source: "ALL", sort: "day_desc" };

function openIntelHubForHolder(holderId = "ALL") {
  intelFilters = {
    holder: holderId || "ALL",
    actor: "ALL",
    about: "ALL",
    kind: "ALL",
    source: "ALL",
    sort: "day_desc"
  };
  if (typeof switchSection === 'function') {
    switchSection('audit', 'intel_lib');
  }
}
let dialogueRules = [{ logic: "AND", kw: "" }];

// B7B-BUG-05：換檔與全部復原時自動重置經歷稽核篩選與台詞搜尋條件
if (typeof registerSessionResetHook === 'function') {
  registerSessionResetHook(() => {
    auditHeroineKey = "reimu";
    auditLogMode = "all";
    timelineFilters = { char: "ALL", type: "ALL", sort: "day_asc" };
    intelFilters = { holder: "ALL", actor: "ALL", about: "ALL", kind: "ALL", source: "ALL", sort: "day_desc" };
    dialogueRules = [{ logic: "AND", kw: "" }];
  });
}

function formatHistoryRoomDisplay(rec) {
  if (!rec) return L('common.unknown');
  const roomId = rec.room || '';
  const customName = rec.room_name || rec.place_name || '';
  const rawLoc = roomId ? L(`map.room.${roomId}`) : '';
  const localized = (roomId && rawLoc && rawLoc !== `map.room.${roomId}`) ? rawLoc : '';
  if (customName && localized && customName !== localized) return `${customName} (${localized})`;
  if (customName) return roomId ? `${customName} (${roomId})` : customName;
  if (localized) return `${localized} (${roomId})`;
  return roomId || L('common.unknown');
}

function renderHistoryAuditTab(area) {
  if (currentSubTab === "sex_detail") {
    renderSexDetailAuditor(area);
  } else if (currentSubTab === "intel_lib") {
    renderIntelEditor(area);
  } else if (currentSubTab === "drug_log") {
    renderDrugLogEditor(area);
  } else if (currentSubTab === "timeline") {
    renderTimelineEditor(area);
  } else if (currentSubTab === "dialogue") {
    renderDialogueEditor(area);
  } else if (currentSubTab === "save_diff") {
    renderSaveDiffTab(area);
  }
}

// ==========================================
// 子分頁 1：📊 親密明細與懷孕證據鏈
// ==========================================
function renderSexDetailAuditor(area) {
  if (!saveData || !saveData.heroines || Object.keys(saveData.heroines).length === 0) {
    area.innerHTML = `<div class="card">${L('tab3.need_save')}</div>`;
    return;
  }

  const hKeys = getAllHeroineKeys();
  if (!hKeys.includes(auditHeroineKey) && hKeys.length > 0) auditHeroineKey = hKeys[0];

  const navCard = document.createElement('div');
  navCard.className = 'card';
  navCard.style.marginBottom = '14px';
  navCard.innerHTML = `<h3>${L('tab3.sex.pick_hero')}</h3>`;

  const pillBar = document.createElement('div');
  pillBar.className = 'pill-group';
  hKeys.forEach(k => {
    const p = document.createElement('span');
    p.className = `pill ${auditHeroineKey === k ? 'selected' : ''}`;
    p.textContent = getHeroineName(k);
    p.onclick = () => { auditHeroineKey = k; renderEditor(); };
    pillBar.appendChild(p);
  });
  navCard.appendChild(pillBar);
  area.appendChild(navCard);

  const hKey = auditHeroineKey;
  const h = saveData.heroines[hKey];
  // B7B-BUG-08：純瀏覽唯讀回退，不預先建立空的 pregnancy / sexlog 結構汙染存檔
  const hSelf = h.self || {};
  const ensureSexlogTrack = (track) => {
    if (!h.self || typeof h.self !== 'object') h.self = {};
    if (!h.self.sexlog || typeof h.self.sexlog !== 'object') h.self.sexlog = {};
    if (!h.self.sexlog[track] || typeof h.self.sexlog[track] !== 'object') h.self.sexlog[track] = {};
    return h.self.sexlog[track];
  };

  // 區塊 1：輕量危險期性行為紀錄 (self.danger_log) 檢視與單筆刪除
  const dLogs = Array.isArray(hSelf.danger_log) ? hSelf.danger_log : [];
  const dlogCard = document.createElement('div');
  dlogCard.className = 'card';
  dlogCard.style.cssText = 'margin-bottom:14px; padding:10px 14px;';

  const dBox = document.createElement('div');
  dBox.style.cssText = 'font-size:0.82em; display:flex; align-items:center; flex-wrap:wrap; gap:6px;';
  const dTitle = document.createElement('strong');
  dTitle.style.color = '#89dceb';
  dTitle.textContent = L('modal.ev.dlog_header', { n: dLogs.length });
  dBox.appendChild(dTitle);

  if (dLogs.length === 0) {
    // B7B-BUG-01：改用 createElement + appendChild，避免重序列化容器
    const emptyDlog = document.createElement('span');
    emptyDlog.style.color = '#7f849c';
    emptyDlog.textContent = L('modal.ev.dlog_empty');
    dBox.appendChild(emptyDlog);
  } else {
    dLogs.forEach((dl, idx) => {
      const chip = document.createElement('span');
      chip.className = 'mini-tag';
      chip.style.padding = '3px 7px';
      chip.innerHTML = L('modal.ev.dlog_chip', {
        day: escapeHtml(dl.day),
        actor: escapeHtml(getActorDisplayName(dl.actor)),
        way: escapeHtml(dl.way),
        aware: escapeHtml(dl.aware ? L('common.yes') : L('common.no'))
      });
      const xBtn = document.createElement('span');
      xBtn.textContent = '✕';
      xBtn.style.cssText = 'color:#f38ba8; cursor:pointer; font-weight:bold; margin-left:4px;';
      xBtn.title = L('modal.ev.dlog_del_tip');
      xBtn.onclick = () => { dLogs.splice(idx, 1); notifyDataChanged(); };
      chip.appendChild(xBtn);
      dBox.appendChild(chip);
    });
  }
  dlogCard.appendChild(dBox);
  area.appendChild(dlogCard);

  // 區塊 2：親密經歷統計與單向／全清抹除控制
  const statCard = document.createElement('div');
  statCard.className = 'card compare-wrap';
  statCard.style.marginBottom = '14px';

  const statHead = document.createElement('h3');
  const statHeadSpan = document.createElement('span');
  statHeadSpan.textContent = L('tab3.sex.ledger_title', { name: getHeroineName(hKey, true) });
  statHead.appendChild(statHeadSpan);

  const statRightBtns = document.createElement('div');
  statRightBtns.style.cssText = 'display:flex; gap:8px; align-items:center;';

  if (!sexLedgerCollapsed) {
    const wipeAllBtn = document.createElement('button');
    wipeAllBtn.type = 'button';
    wipeAllBtn.className = 'danger-btn';
    wipeAllBtn.textContent = L('tab3.sex.btn_wipe_all');
    wipeAllBtn.onclick = () => {
      if (confirm(L('tab3.sex.confirm_wipe_all', { name: getHeroineName(hKey) }))) {
        wipeHeroineHistoryScoped(hKey, "ALL", "both");
        notifyDataChanged();
      }
    };
    statRightBtns.appendChild(wipeAllBtn);
  }

  const ledgerToggleBtn = document.createElement('button');
  ledgerToggleBtn.type = 'button';
  ledgerToggleBtn.className = 'small-btn secondary';
  ledgerToggleBtn.textContent = sexLedgerCollapsed ? L('tab3.btn_expand') : L('tab3.btn_collapse');
  ledgerToggleBtn.onclick = () => { sexLedgerCollapsed = !sexLedgerCollapsed; renderEditor(); };
  statRightBtns.appendChild(ledgerToggleBtn);

  statHead.appendChild(statRightBtns);
  statCard.appendChild(statHead);

  if (!sexLedgerCollapsed) {
    const tbl = document.createElement('table');
    tbl.className = 'rel-table';
    tbl.innerHTML = `<thead><tr>
      <th>${L('tab3.sex.th_actor')}</th>
      <th>${L('tab3.sex.th_kissed')}</th>
      <th title="${L('common.param_prefix', { param: 'sex_count' })}">${L('tab3.sex.th_sex')}</th>
      <th title="${L('tab3.sex.th_unaware_tip')}">${L('tab3.sex.th_unaware')}</th>
      <th title="${L('common.param_prefix', { param: 'consensual_count' })}">${L('tab3.sex.th_consensual')}</th>
      <th title="${L('common.param_prefix', { param: 'creampie_count' })}">${L('tab3.sex.th_creampie')}</th>
      <th title="${L('common.param_prefix', { param: 'cheat_count' })}">${L('tab3.sex.th_cheat')}</th>
      <th title="${L('common.param_prefix', { param: 'max_satisfaction' })}">${L('tab3.sex.th_max_sat')}</th>
      <th>${L('tab3.sex.th_clean')}</th>
    </tr></thead>`;

    const tbody = document.createElement('tbody');
    const sortedMen = Object.keys(saveData.men || {}).sort(
      typeof compareManKeys === 'function' ? compareManKeys : undefined
    );
    const actorKeys = ['pc', ...sortedMen];

    actorKeys.forEach(aKey => {
      const side = h.sides?.[aKey];
      if (!side) return;
      const tr = document.createElement('tr');
      const aName = aKey === 'pc' ? `👤 ${saveData.pc?.name || L('common.pc_default')}` : `🧑 ${saveData.men?.[aKey]?.name || aKey}`;

      const tdName = document.createElement('td');
      tdName.innerHTML = `<strong>${escapeHtml(aName)}</strong>`;
      tr.appendChild(tdName);

      const tdKiss = document.createElement('td');
      tdKiss.appendChild(createInput(side, "kissed", "boolean", null, null, false, ["heroines", hKey, "sides", aKey, "kissed"]));
      tr.appendChild(tdKiss);

      const makeNum = (prop, cb) => {
        const td = document.createElement('td');
        const c = createInput(side, prop, "number", null, cb, false, ["heroines", hKey, "sides", aKey, prop]);
        c.querySelector('input').classList.add('w-num-sm');
        td.appendChild(c);
        return td;
      };

      const makeLazySideNum = (prop) => {
        const td = document.createElement('td');
        const hasCur = Object.prototype.hasOwnProperty.call(side, prop);
        const curV = hasCur ? Number(side[prop]) : 0;
        const initPath = ["heroines", hKey, "sides", aKey, prop];
        const initV = getInitialByPath(initPath);
        const hadInit = initV !== undefined;
        const proxyObj = { [prop]: curV };
        const c = createInput(proxyObj, prop, "number", null, (nextV) => {
          const n = Number(nextV) || 0;
          if (!hadInit && n === 0) delete side[prop];
          else side[prop] = n;
        }, false, hadInit ? initPath : null);
        const rawInp = c.querySelector('input');
        if (rawInp) rawInp.classList.add('w-num-sm');
        if (!hadInit && hasCur && curV !== 0) {
          const revBtn = document.createElement('button');
          revBtn.type = 'button';
          revBtn.className = 'revert-btn';
          revBtn.textContent = '↺';
          revBtn.title = L('common.revert_to', { val: 0 });
          revBtn.onclick = () => { delete side[prop]; notifyDataChanged(); };
          c.insertBefore(revBtn, c.firstChild);
        }
        td.appendChild(c);
        return td;
      };

      // B7B-BUG-02：守住表裏落差 — 修改 sex_count / creampie_count 僅更新 all 軌與 pairs[aKey].n，僅原表裏相等時連動 aware
      tr.appendChild(makeNum("sex_count", (num) => {
        const n = Math.max(0, Number(num) || 0);
        const allTrack = ensureSexlogTrack("all");
        const awareTrack = h.self?.sexlog?.aware || null;
        const prevAllSex = Number(allTrack.pairs?.[aKey]?.n?.sex ?? allTrack.partners?.[aKey] ?? 0);
        const prevAwareSex = Number(awareTrack?.pairs?.[aKey]?.n?.sex ?? awareTrack?.partners?.[aKey] ?? 0);
        const wasSynced = prevAwareSex === prevAllSex;

        if (!allTrack.partners) allTrack.partners = {};
        if (n > 0) allTrack.partners[aKey] = n;
        else delete allTrack.partners[aKey];
        if (allTrack.pairs?.[aKey]?.n) allTrack.pairs[aKey].n.sex = n;

        if (awareTrack && (wasSynced || n < prevAwareSex)) {
          const nextAware = wasSynced ? n : Math.min(prevAwareSex, n);
          if (!awareTrack.partners) awareTrack.partners = {};
          if (nextAware > 0) awareTrack.partners[aKey] = nextAware;
          else delete awareTrack.partners[aKey];
          if (awareTrack.pairs?.[aKey]?.n) awareTrack.pairs[aKey].n.sex = nextAware;
        }
        recalcSexTotals(hKey);
      }));
      tr.appendChild(makeLazySideNum("unaware_sex_count"));
      tr.appendChild(makeNum("consensual_count", null));
      tr.appendChild(makeNum("creampie_count", (num) => {
        const n = Math.max(0, Number(num) || 0);
        const allPairN = h.self?.sexlog?.all?.pairs?.[aKey]?.n;
        const awarePairN = h.self?.sexlog?.aware?.pairs?.[aKey]?.n;
        const prevAllCr = Number(allPairN?.creampie ?? 0);
        const prevAwareCr = Number(awarePairN?.creampie ?? 0);
        const wasSynced = prevAwareCr === prevAllCr;
        if (allPairN) allPairN.creampie = n;
        if (awarePairN && (wasSynced || n < prevAwareCr)) {
          awarePairN.creampie = wasSynced ? n : Math.min(prevAwareCr, n);
        }
        recalcSexTotals(hKey);
      }));
      tr.appendChild(makeNum("cheat_count", null));
      tr.appendChild(makeNum("max_satisfaction", null));

      const tdAct = document.createElement('td');
      tdAct.style.cssText = 'display:flex; gap:4px; justify-content:center; flex-wrap:wrap;';

      const bBoth = document.createElement('button');
      bBoth.type = 'button';
      bBoth.className = 'danger-btn';
      bBoth.textContent = L('tab3.sex.btn_wipe_both');
      bBoth.onclick = () => { wipeHeroineHistoryScoped(hKey, aKey, "both"); notifyDataChanged(); };

      const bAwareOnly = document.createElement('button');
      bAwareOnly.type = 'button';
      bAwareOnly.className = 'small-btn secondary';
      bAwareOnly.style.cssText = 'padding:2px 6px; font-size:0.75em;';
      bAwareOnly.textContent = L('tab3.sex.btn_wipe_aware');
      bAwareOnly.onclick = () => { wipeHeroineHistoryScoped(hKey, aKey, "aware_only"); notifyDataChanged(); };

      tdAct.appendChild(bBoth);
      tdAct.appendChild(bAwareOnly);
      tr.appendChild(tdAct);
      tbody.appendChild(tr);
    });

    tbl.appendChild(tbody);
    statCard.appendChild(tbl);
  }
  area.appendChild(statCard);

  // 區塊 3：單場親密快照明細編輯器
  const detailCard = document.createElement('div');
  detailCard.className = 'card';

  const dHead = document.createElement('h3');
  dHead.innerHTML = `<span>${L('tab3.sex.detail_title')}</span>`;

  const modeToggle = document.createElement('div');
  modeToggle.className = 'pill-group';
  [
    { id: 'all', label: L('tab3.sex.mode_all') },
    { id: 'aware', label: L('tab3.sex.mode_aware') }
  ].forEach(m => {
    const p = document.createElement('span');
    p.className = `pill ${auditLogMode === m.id ? 'selected' : ''}`;
    p.textContent = m.label;
    p.onclick = () => { auditLogMode = m.id; renderEditor(); };
    modeToggle.appendChild(p);
  });
  dHead.appendChild(modeToggle);
  detailCard.appendChild(dHead);

  // 初吻／初體驗紀錄摘要（對照 all / aware 模式與記錄當下地點）
  const curLogObj = hSelf.sexlog?.[auditLogMode] || {};
  const fkRec = curLogObj.first_kiss;
  const fsRec = curLogObj.first_sex;
  if ((fkRec && fkRec.actor) || (fsRec && fsRec.actor)) {
    const firstBar = document.createElement('div');
    firstBar.style.cssText = 'display:flex; flex-wrap:wrap; gap:10px; background:#11111b; border:1px solid #313244; border-radius:6px; padding:8px 12px; margin-bottom:10px; font-size:0.82em;';
    const buildFirstItem = (lbl, recObj) => {
      const box = document.createElement('div');
      box.style.cssText = 'display:flex; align-items:center; gap:6px; flex-wrap:wrap;';
      const locTxt = formatHistoryRoomDisplay(recObj);
      const flags = [];
      if (recObj.sleeping) flags.push(L('tab3.sex.flag_sleeping'));
      if (recObj.drunk) flags.push(L('tab3.sex.flag_drunk'));
      if (recObj.forced) flags.push(L('tab3.sex.flag_forced'));
      const flagSuffix = flags.length > 0 ? ` [${flags.join('/')}]` : '';
      box.innerHTML = `<strong style="color:#f5c2e7;">${escapeHtml(lbl)}</strong><span class="badge-day">Day ${escapeHtml(recObj.day ?? '?')}</span><span>${escapeHtml(getActorDisplayName(recObj.actor))}</span><span class="mini-tag">📍 ${escapeHtml(locTxt)}</span>${flagSuffix ? `<span class="mini-tag warn">${escapeHtml(flagSuffix.trim())}</span>` : ''}`;
      return box;
    };
    if (fkRec && fkRec.actor) firstBar.appendChild(buildFirstItem(L('tab3.sex.first_kiss_lbl'), fkRec));
    if (fsRec && fsRec.actor) firstBar.appendChild(buildFirstItem(L('tab3.sex.first_sex_lbl'), fsRec));
    detailCard.appendChild(firstBar);
  }

  const pairsObj = curLogObj.pairs || {};
  const pairActors = Object.keys(pairsObj);
  const delRecTipLoc = L('tab3.sex.del_rec_tip');
  const delRecTip = (delRecTipLoc && delRecTipLoc !== 'tab3.sex.del_rec_tip')
    ? delRecTipLoc
    : '僅刪除此筆近期快照，不會連動修改累計親密總次數';

  if (pairActors.length === 0) {
    const empty = document.createElement('div');
    empty.style.color = '#7f849c';
    empty.textContent = L('tab3.sex.detail_empty', { mode: auditLogMode });
    detailCard.appendChild(empty);
  } else {
    pairActors.forEach(aKey => {
      const pEntry = pairsObj[aKey];
      const recList = Array.isArray(pEntry?.recent) ? pEntry.recent : [];
      if (recList.length === 0) return;

      // B7B-BUG-09：刪除單筆 recent 後若陣列長度與初始檔不符，停用索引 initPath 對照防錯位復原
      const initRecList = getInitialByPath(["heroines", hKey, "self", "sexlog", auditLogMode, "pairs", aKey, "recent"]);
      const recIndexAligned = Array.isArray(initRecList) && initRecList.length === recList.length;

      const subTitle = document.createElement('div');
      subTitle.style.cssText = 'font-weight:bold; color:#fab387; margin:12px 0 6px 0; font-size:0.9em;';
      subTitle.textContent = L('tab3.sex.actor_sub', { actor: getActorDisplayName(aKey), n: recList.length });
      detailCard.appendChild(subTitle);

      recList.forEach((rec, rIdx) => {
        const box = document.createElement('div');
        box.style.cssText = 'background:#11111b; border:1px solid #313244; border-radius:6px; padding:10px 12px; margin-bottom:10px; display:flex; flex-direction:column; gap:8px;';

        const topRow = document.createElement('div');
        topRow.style.cssText = 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; font-size:0.82em;';
        const metaHtml = L('tab3.sex.rec_meta', {
          room: escapeHtml(formatHistoryRoomDisplay(rec)),
          rel: escapeHtml(rec.relation || '-'),
          inv: escapeHtml(rec.invited === 'her' ? L('tab3.sex.inv_her') : L('tab3.sex.inv_him'))
        });
        topRow.innerHTML = `<span><span class="badge-day">${escapeHtml(L('tab3.day_slot', { day: rec.day, slot: rec.slot }))}</span> ${metaHtml}</span>`;

        const delRecBtn = document.createElement('button');
        delRecBtn.type = 'button';
        delRecBtn.className = 'danger-btn';
        delRecBtn.textContent = L('tab3.sex.btn_del_rec');
        delRecBtn.title = delRecTip;
        delRecBtn.onclick = () => { recList.splice(rIdx, 1); notifyDataChanged(); };
        topRow.appendChild(delRecBtn);
        box.appendChild(topRow);

        const flagSpecs = [
          { prop: "cheat", label: L('tab3.sex.flag_cheat'), tooltip: L('common.param_prefix', { param: 'cheat' }) },
          { prop: "condom", label: L('tab3.sex.flag_condom'), tooltip: L('common.param_prefix', { param: 'condom' }) },
          { prop: "believed_condom", label: L('tab3.sex.flag_bel_condom'), tooltip: L('common.param_prefix', { param: 'believed_condom' }) },
          { prop: "drunk", label: L('tab3.sex.flag_drunk'), tooltip: L('common.param_prefix', { param: 'drunk' }) },
          { prop: "forced", label: L('tab3.sex.flag_forced'), tooltip: L('common.param_prefix', { param: 'forced' }) },
          { prop: "coerced", label: L('tab3.sex.flag_coerced'), tooltip: L('common.param_prefix', { param: 'coerced' }) },
          { prop: "sleeping", label: L('tab3.sex.flag_sleeping'), tooltip: L('common.param_prefix', { param: 'sleeping' }) },
          { prop: "hypno", label: L('tab3.sex.flag_hypno'), tooltip: L('common.param_prefix', { param: 'hypno' }) },
          { prop: "paid", label: L('tab3.sex.flag_paid'), tooltip: L('common.param_prefix', { param: 'paid' }) }
        ];
        box.appendChild(createMultiTogglePills(
          rec,
          flagSpecs,
          recIndexAligned ? ["heroines", hKey, "self", "sexlog", auditLogMode, "pairs", aKey, "recent", String(rIdx)] : null
        ));

        const numGrid = document.createElement('div');
        numGrid.style.cssText = 'display:grid; grid-template-columns:repeat(auto-fit, minmax(135px, 1fr)); gap:8px; margin-top:2px;';
        [
          [L('tab3.sex.num_inside'), 'cum_inside'],
          [L('tab3.sex.num_holed'), 'cum_holed'],
          [L('tab3.sex.num_orgasms'), 'orgasms'],
          [L('tab3.sex.num_faints'), 'faints'],
          [L('tab3.sex.num_pct'), 'pct'],
          [L('tab3.sex.num_sat'), 'satisfaction']
        ].forEach(([lbl, prop]) => {
          const item = document.createElement('div');
          item.style.cssText = 'background:#181825; border:1px solid #45475a; border-radius:6px; padding:6px 8px; display:flex; flex-direction:column; gap:4px;';
          item.title = L('common.param_prefix', { param: prop });
          const lSpan = document.createElement('span');
          lSpan.style.cssText = 'font-size:0.75em; color:#a6adc8; font-weight:bold;';
          lSpan.textContent = lbl;

          const inp = document.createElement('input');
          inp.type = 'number';
          inp.value = rec[prop] ?? 0;
          inp.style.cssText = 'width:100%; box-sizing:border-box; font-weight:bold; color:#f9e2af;';
          inp.onchange = (e) => { rec[prop] = Number(e.target.value); notifyDataChanged(); };

          item.appendChild(lSpan);
          item.appendChild(inp);
          numGrid.appendChild(item);
        });
        box.appendChild(numGrid);

        detailCard.appendChild(box);
      });
    });
  }

  area.appendChild(detailCard);
}

// ==========================================
// 子分頁 2：🕵️ 把柄與流言庫
// ==========================================
function renderIntelEditor(area) {
  const kCard = document.createElement('div');
  kCard.className = 'card';
  kCard.style.marginBottom = '16px';
  kCard.innerHTML = `<h3>${L('tab3.intel.title')}</h3>`;

  const allEntries = [];
  const holdersSet = new Map([["ALL", L('tab3.intel.all_holder')]]);
  const actorsSet = new Map([["ALL", L('tab3.intel.all_actor')]]);
  const aboutsSet = new Map([["ALL", L('tab3.intel.all_about')]]);
  const kindsSet = new Map([["ALL", L('tab3.intel.all_kind')]]);
  const sourcesSet = new Map([["ALL", L('tab3.intel.all_source')]]);

  const addEntries = (hId, hLabel, arr) => {
    if (!Array.isArray(arr)) return;
    if (arr.length > 0) holdersSet.set(hId, hLabel);
    arr.forEach((item, idx) => {
      if (item.actor) actorsSet.set(item.actor, getActorDisplayName(item.actor));
      if (item.about) aboutsSet.set(item.about, getActorDisplayName(item.about));
      if (item.kind) kindsSet.set(item.kind, SPECIAL_EVENT_LABELS[item.kind] || item.kind);
      if (item.source) sourcesSet.set(item.source, SOURCE_LABELS[item.source] || item.source);
      allEntries.push({ hId, hLabel, item, arr, idx });
    });
  };

  if (saveData.pc?.knowledge) addEntries("pc", `👤 ${saveData.pc.name || L('common.pc_default')}`, saveData.pc.knowledge);
  getAllHeroineKeys().forEach(hKey => {
    if (saveData.heroines?.[hKey]?.knowledge) addEntries(hKey, `🎀 ${getHeroineName(hKey, true)}`, saveData.heroines[hKey].knowledge);
  });
  Object.keys(saveData.men || {}).forEach(mKey => {
    if (saveData.men[mKey]?.knowledge) addEntries(mKey, `🧑 ${saveData.men[mKey].name || mKey}`, saveData.men[mKey].knowledge);
  });

  // 防呆：切換存檔或刪光資料後，若原篩選值已不存在則自動回退為 ALL
  if (intelFilters.holder !== "ALL" && !holdersSet.has(intelFilters.holder)) intelFilters.holder = "ALL";
  if (intelFilters.actor !== "ALL" && !actorsSet.has(intelFilters.actor)) intelFilters.actor = "ALL";
  if (intelFilters.about !== "ALL" && !aboutsSet.has(intelFilters.about)) intelFilters.about = "ALL";
  if (intelFilters.kind !== "ALL" && !kindsSet.has(intelFilters.kind)) intelFilters.kind = "ALL";
  if (intelFilters.source !== "ALL" && !sourcesSet.has(intelFilters.source)) intelFilters.source = "ALL";

  const fGrid = document.createElement('div');
  fGrid.style.cssText = 'display:grid; grid-template-columns:repeat(auto-fill, minmax(160px, 1fr)); gap:8px; background:#11111b; padding:10px; border-radius:6px; border:1px solid #313244; margin-bottom:10px;';
  const makeSel = (label, key, mapObj, stateObj) => {
    const box = document.createElement('div');
    box.style.cssText = 'display:flex; flex-direction:column; gap:4px; font-size:0.78em; color:#a6adc8;';
    box.innerHTML = `<span>${label}</span>`;
    const sel = document.createElement('select');
    sel.style.width = '100%';
    mapObj.forEach((txt, val) => {
      const opt = document.createElement('option');
      opt.value = val; opt.textContent = txt;
      if (stateObj[key] === val) opt.selected = true;
      sel.appendChild(opt);
    });
    sel.onchange = (e) => { stateObj[key] = e.target.value; renderEditor(); };
    box.appendChild(sel);
    return box;
  };

  fGrid.appendChild(makeSel(L('tab3.intel.lbl_holder'), "holder", holdersSet, intelFilters));
  fGrid.appendChild(makeSel(L('tab3.intel.lbl_actor'), "actor", actorsSet, intelFilters));
  fGrid.appendChild(makeSel(L('tab3.intel.lbl_about'), "about", aboutsSet, intelFilters));
  fGrid.appendChild(makeSel(L('tab3.intel.lbl_kind'), "kind", kindsSet, intelFilters));
  fGrid.appendChild(makeSel(L('tab3.intel.lbl_source'), "source", sourcesSet, intelFilters));
  fGrid.appendChild(makeSel(L('tab3.intel.lbl_sort'), "sort", new Map([
    ["day_desc", L('tab3.intel.sort_desc')],
    ["day_asc", L('tab3.intel.sort_asc')],
    ["holder", L('tab3.intel.sort_holder')]
  ]), intelFilters));
  kCard.appendChild(fGrid);

  let filtered = allEntries.filter(e => {
    if (intelFilters.holder !== "ALL" && e.hId !== intelFilters.holder) return false;
    if (intelFilters.actor !== "ALL" && e.item.actor !== intelFilters.actor) return false;
    if (intelFilters.about !== "ALL" && e.item.about !== intelFilters.about) return false;
    if (intelFilters.kind !== "ALL" && e.item.kind !== intelFilters.kind) return false;
    if (intelFilters.source !== "ALL" && e.item.source !== intelFilters.source) return false;
    return true;
  });
  if (intelFilters.sort === "day_desc") filtered.sort((a, b) => (b.item.day || 0) - (a.item.day || 0));
  else if (intelFilters.sort === "day_asc") filtered.sort((a, b) => (a.item.day || 0) - (b.item.day || 0));
  else filtered.sort((a, b) => a.hId.localeCompare(b.hId));

  const kList = document.createElement('div');
  kList.style.cssText = 'max-height:380px; overflow-y:auto; display:flex; flex-direction:column; gap:6px;';
  filtered.forEach(entry => {
    const { hLabel, item, arr, idx } = entry;
    const row = document.createElement('div');
    row.style.cssText = 'background:#11111b; border:1px solid #313244; padding:7px 12px; border-radius:6px; font-size:0.83em; display:flex; justify-content:space-between; align-items:center; gap:10px;';
    const kindLbl = SPECIAL_EVENT_LABELS[item.kind] || item.kind;
    const srcLbl = SOURCE_LABELS[item.source] || item.source;
    row.innerHTML = `<div>${L('tab3.intel.row_html', {
      day: escapeHtml(item.day),
      holder: escapeHtml(hLabel),
      actor: escapeHtml(getActorDisplayName(item.actor)),
      about: escapeHtml(getActorDisplayName(item.about)),
      kind: escapeHtml(kindLbl),
      src: escapeHtml(srcLbl)
    })}</div>`;
    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'danger-btn'; del.textContent = L('tab3.btn_delete');
    del.onclick = () => { arr.splice(idx, 1); notifyDataChanged(); };
    row.appendChild(del);
    kList.appendChild(row);
  });
  if (filtered.length === 0) kList.innerHTML = `<div style="color:#7f849c;">${L('tab3.intel.empty')}</div>`;
  kCard.appendChild(kList);
  area.appendChild(kCard);

  const rCard = document.createElement('div');
  rCard.className = 'card';
  rCard.innerHTML = `<h3>${L('tab3.rumor.title')}</h3>`;
  const rumors = saveData.flags?.town_rumors || [];
  const rList = document.createElement('div');
  rList.style.cssText = 'max-height:320px; overflow-y:auto; display:flex; flex-direction:column; gap:6px;';
  rumors.forEach((r, idx) => {
    const row = document.createElement('div');
    row.style.cssText = 'background:#11111b; border:1px solid #313244; padding:7px 12px; border-radius:6px; font-size:0.83em; display:flex; justify-content:space-between; align-items:center; gap:10px;';
    const kindLbl = SPECIAL_EVENT_LABELS[r.kind] || r.kind;
    row.innerHTML = `<div>${L('tab3.rumor.row_html', {
      day: escapeHtml(r.day),
      actor: escapeHtml(getActorDisplayName(r.actor)),
      about: escapeHtml(getActorDisplayName(r.about)),
      kind: escapeHtml(kindLbl),
      power: escapeHtml(r.power)
    })}</div>`;
    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'danger-btn'; del.textContent = L('tab3.btn_delete');
    del.onclick = () => { rumors.splice(idx, 1); notifyDataChanged(); };
    row.appendChild(del);
    rList.appendChild(row);
  });
  if (rumors.length === 0) rList.innerHTML = `<div style="color:#7f849c;">${L('tab3.rumor.empty')}</div>`;
  rCard.appendChild(rList);
  area.appendChild(rCard);
}

// ==========================================
// 子分頁 3：💊 用藥與薰香歷史 (pc.drug_log)
// ==========================================
function renderDrugLogEditor(area) {
  if (!saveData.pc) return;
  // B7B-BUG-08：唯讀回退空陣列，純瀏覽不建立 pc.drug_log
  const logs = Array.isArray(saveData.pc.drug_log) ? saveData.pc.drug_log : [];

  const card = document.createElement('div');
  card.className = 'card';

  const h3 = document.createElement('h3');
  h3.innerHTML = `<span>${escapeHtml(L('tab3.drug.title', { n: logs.length }))}</span>`;

  if (logs.length > 0) {
    const clrBtn = document.createElement('button');
    clrBtn.type = 'button';
    clrBtn.className = 'danger-btn';
    clrBtn.textContent = L('tab3.drug.btn_clear');
    clrBtn.onclick = () => {
      if (confirm(L('tab3.drug.confirm_clear', { n: logs.length }))) {
        saveData.pc.drug_log = [];
        notifyDataChanged();
      }
    };
    h3.appendChild(clrBtn);
  }
  card.appendChild(h3);

  const drugLabelMap = new Map(VERIFIED_ITEMS.map(i => [i.id, i.label]));

  if (logs.length === 0) {
    const empty = document.createElement('div');
    empty.style.color = '#7f849c';
    empty.textContent = L('tab3.drug.empty');
    card.appendChild(empty);
  } else {
    const list = document.createElement('div');
    list.style.cssText = 'display:flex; flex-direction:column; gap:6px; max-height:480px; overflow-y:auto;';
    logs.forEach((item, idx) => {
      const row = document.createElement('div');
      row.style.cssText = 'background:#11111b; border:1px solid #313244; padding:7px 12px; border-radius:6px; font-size:0.84em; display:flex; justify-content:space-between; align-items:center; gap:10px;';
      const dLbl = drugLabelMap.get(item.drug) || item.drug || L('tab3.drug.unknown');
      const viaTeaLoc = L('tab3.drug.via_tea');
      const viaMap = {
        incense: L('tab3.drug.via_incense'),
        meal:    L('tab3.drug.via_meal'),
        feed:    L('tab3.drug.via_feed'),
        tea:     (viaTeaLoc && viaTeaLoc !== 'tab3.drug.via_tea') ? viaTeaLoc : '茶飲'
      };
      const viaLbl = viaMap[item.via] || (item.via || L('tab3.drug.via_direct'));
      row.innerHTML = `<div>${L('tab3.drug.row_html', {
        daySlot: escapeHtml(L('tab3.day_slot', { day: item.day ?? '?', slot: item.slot ?? '?' })),
        actor: escapeHtml(getActorDisplayName(item.id)),
        drug: escapeHtml(dLbl),
        via: escapeHtml(viaLbl)
      })}</div>`;
      const del = document.createElement('button');
      del.type = 'button';
      del.className = 'danger-btn'; del.textContent = L('tab3.btn_delete');
      del.onclick = () => { logs.splice(idx, 1); notifyDataChanged(); };
      row.appendChild(del);
      list.appendChild(row);
    });
    card.appendChild(list);
  }
  area.appendChild(card);
}

// ==========================================
// 子分頁 4：📜 關係演變年表
// ==========================================
function renderTimelineEditor(area) {
  const tCard = document.createElement('div');
  tCard.className = 'card';
  tCard.innerHTML = `<h3>${L('tab3.tl.title')}</h3>`;

  const events = [];
  const charSet = new Map([["ALL", L('tab3.tl.all_char')]]);
  const isReal = (id) => id && (id === "pc" || Boolean(HEROINE_NAMES[id]) || Boolean(saveData.heroines?.[id]) || Boolean(saveData.men?.[id]));
  const regChar = (id) => { if (isReal(id)) charSet.set(id, getActorDisplayName(id)); };

  if (saveData.ends) {
    Object.entries(saveData.ends).forEach(([endKey, info]) => {
      const realIds = endKey.split(/[:.]/).filter(isReal);
      realIds.forEach(regChar);
      events.push({ day: info.day || 0, type: "end", chars: realIds, text: L('tab3.tl.ev_end', { key: escapeHtml(endKey) }) });
    });
  }
  getAllHeroineKeys().forEach(hKey => {
    const h = saveData.heroines?.[hKey];
    if (!h) return;
    const hName = getHeroineName(hKey, true);
    const fk = h.self?.sexlog?.all?.first_kiss;
    if (fk && fk.day) {
      [hKey, fk.actor].forEach(regChar);
      const fkLoc = (fk.room || fk.room_name) ? ` <span style="color:var(--text-muted); font-size:0.9em;">(📍 ${escapeHtml(formatHistoryRoomDisplay(fk))})</span>` : '';
      events.push({ day: fk.day, type: "kiss", chars: [hKey, fk.actor], text: L('tab3.tl.ev_kiss', { name: escapeHtml(hName), actor: escapeHtml(getActorDisplayName(fk.actor)) }) + fkLoc });
    }
    const fs = h.self?.sexlog?.all?.first_sex;
    if (fs && fs.day) {
      [hKey, fs.actor].forEach(regChar);
      const fsLoc = (fs.room || fs.room_name) ? ` <span style="color:var(--text-muted); font-size:0.9em;">(📍 ${escapeHtml(formatHistoryRoomDisplay(fs))})</span>` : '';
      events.push({ day: fs.day, type: "sex", chars: [hKey, fs.actor], text: L('tab3.tl.ev_sex', { name: escapeHtml(hName), actor: escapeHtml(getActorDisplayName(fs.actor)) }) + fsLoc });
    }
    (h.self?.children || []).forEach(c => {
      [hKey, c.father].forEach(regChar);
      events.push({ day: c.day, type: "child", chars: [hKey, c.father], text: L('tab3.tl.ev_child', { name: escapeHtml(hName), actor: escapeHtml(getActorDisplayName(c.father)) }) });
    });
  });

  // B7B-BUG-05：換檔後若原篩選角色不存在，自動回退 ALL 防空白卡死
  if (timelineFilters.char !== "ALL" && !charSet.has(timelineFilters.char)) {
    timelineFilters.char = "ALL";
  }

  const fGrid = document.createElement('div');
  fGrid.style.cssText = 'display:flex; gap:10px; flex-wrap:wrap; margin-bottom:10px;';
  const makeSel = (label, key, mapObj) => {
    const box = document.createElement('div');
    box.className = 'mini-stat-box';
    box.innerHTML = `<span>${label}：</span>`;
    const sel = document.createElement('select');
    mapObj.forEach((txt, val) => {
      const opt = document.createElement('option');
      opt.value = val; opt.textContent = txt;
      if (timelineFilters[key] === val) opt.selected = true;
      sel.appendChild(opt);
    });
    sel.onchange = (e) => { timelineFilters[key] = e.target.value; renderEditor(); };
    box.appendChild(sel);
    return box;
  };

  fGrid.appendChild(makeSel(L('tab3.tl.lbl_char'), "char", charSet));
  fGrid.appendChild(makeSel(L('tab3.tl.lbl_type'), "type", new Map([
    ["ALL", L('tab3.tl.type_all')],
    ["end", L('tab3.tl.type_end')],
    ["kiss", L('tab3.tl.type_kiss')],
    ["sex", L('tab3.tl.type_sex')],
    ["child", L('tab3.tl.type_child')]
  ])));
  fGrid.appendChild(makeSel(L('tab3.tl.lbl_sort'), "sort", new Map([
    ["day_asc", L('tab3.tl.sort_asc')],
    ["day_desc", L('tab3.tl.sort_desc')]
  ])));
  tCard.appendChild(fGrid);

  let filtered = events.filter(ev => {
    if (timelineFilters.char !== "ALL" && !ev.chars.includes(timelineFilters.char)) return false;
    if (timelineFilters.type !== "ALL" && ev.type !== timelineFilters.type) return false;
    return true;
  });
  filtered.sort((a, b) => timelineFilters.sort === "day_asc" ? a.day - b.day : b.day - a.day);

  const tList = document.createElement('div');
  tList.style.cssText = 'display:flex; flex-direction:column; gap:6px; max-height:450px; overflow-y:auto;';
  filtered.forEach(ev => {
    const row = document.createElement('div');
    row.style.cssText = 'background:#11111b; border:1px solid #313244; padding:7px 12px; border-radius:6px; font-size:0.84em;';
    row.innerHTML = `<span class="badge-day">Day ${ev.day}</span> ${ev.text}`;
    tList.appendChild(row);
  });
  if (filtered.length === 0) tList.innerHTML = `<div style="color:#7f849c;">${L('tab3.tl.empty')}</div>`;
  tCard.appendChild(tList);
  area.appendChild(tCard);
}

// ==========================================
// 子分頁 5：📖 已觸發台詞圖鑑（含清空功能）
// ==========================================
function renderDialogueEditor(area) {
  const dCard = document.createElement('div');
  dCard.className = 'card';
  const textDays = saveData.flags?.text_days || {};
  const allEntries = Object.entries(textDays)
    .filter(([k]) => k.trim() !== "")
    .map(([line, day]) => ({ line, day: Number(day) || 0 }));

  const h3 = document.createElement('h3');
  h3.innerHTML = `<span>${L('tab3.dlg.title', { n: allEntries.length })}</span>`;

  const btnBar = document.createElement('div');
  btnBar.style.cssText = 'display:flex; gap:8px; align-items:center;';

  const addRuleBtn = document.createElement('button');
  addRuleBtn.type = 'button';
  addRuleBtn.className = 'small-btn';
  addRuleBtn.textContent = L('tab3.dlg.btn_add_rule');
  addRuleBtn.onclick = () => { dialogueRules.push({ logic: "OR", kw: "" }); renderEditor(); };
  btnBar.appendChild(addRuleBtn);

  if (allEntries.length > 0) {
    const clearTextBtn = document.createElement('button');
    clearTextBtn.type = 'button';
    clearTextBtn.className = 'danger-btn';
    clearTextBtn.textContent = L('tab3.dlg.btn_clear');
    clearTextBtn.title = L('tab3.dlg.clear_tip');
    clearTextBtn.onclick = () => {
      if (confirm(L('tab3.dlg.confirm_clear', { n: allEntries.length }))) {
        if (saveData.flags) saveData.flags.text_days = {};
        notifyDataChanged();
      }
    };
    btnBar.appendChild(clearTextBtn);
  }
  h3.appendChild(btnBar);
  dCard.appendChild(h3);

  const ruleWrap = document.createElement('div');
  ruleWrap.style.cssText = 'display:flex; flex-direction:column; gap:6px; background:#11111b; padding:10px; border-radius:6px; border:1px solid #313244; margin-bottom:10px;';

  dialogueRules.forEach((rule, idx) => {
    const row = document.createElement('div');
    row.style.cssText = 'display:flex; gap:8px; align-items:center; flex-wrap:wrap;';

    const logicSel = document.createElement('select');
    [
      ["AND", L('tab3.dlg.logic_and')],
      ["OR", L('tab3.dlg.logic_or')],
      ["NOT", L('tab3.dlg.logic_not')]
    ].forEach(([val, lbl]) => {
      const opt = document.createElement('option');
      opt.value = val; opt.textContent = lbl;
      if (rule.logic === val) opt.selected = true;
      logicSel.appendChild(opt);
    });
    logicSel.onchange = (e) => { rule.logic = e.target.value; renderList(); };

    const kwInp = document.createElement('input');
    kwInp.type = 'text';
    kwInp.placeholder = L('tab3.dlg.kw_placeholder', { idx: idx + 1 });
    kwInp.value = rule.kw;
    kwInp.style.flex = '1';
    kwInp.oninput = (e) => { rule.kw = e.target.value; renderList(); };

    row.appendChild(logicSel);
    row.appendChild(kwInp);
    if (dialogueRules.length > 1) {
      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'danger-btn'; delBtn.textContent = '✕';
      delBtn.onclick = () => { dialogueRules.splice(idx, 1); renderEditor(); };
      row.appendChild(delBtn);
    }
    ruleWrap.appendChild(row);
  });
  dCard.appendChild(ruleWrap);

  const dList = document.createElement('div');
  dList.style.cssText = 'max-height:420px; overflow-y:auto; display:flex; flex-direction:column; gap:6px;';

  const renderList = () => {
    dList.innerHTML = '';
    // B7B-BUG-10：大小寫不敏感搜尋 ＋ 空態提示 ＋ 超過 150 筆截斷提示；B7B-BUG-07：以 textContent 安全顯示台詞原字
    const activeRules = dialogueRules
      .map(r => ({ logic: r.logic, kw: r.kw.trim().toLowerCase() }))
      .filter(r => r.kw !== "");
    const andRules = activeRules.filter(r => r.logic === "AND");
    const orRules = activeRules.filter(r => r.logic === "OR");
    const notRules = activeRules.filter(r => r.logic === "NOT");

    let matched = allEntries.filter(item => {
      const low = item.line.toLowerCase();
      for (const r of andRules) { if (!low.includes(r.kw)) return false; }
      for (const r of notRules) { if (low.includes(r.kw)) return false; }
      if (orRules.length > 0 && !orRules.some(r => low.includes(r.kw))) return false;
      return true;
    });
    matched.sort((a, b) => b.day - a.day);

    if (matched.length === 0) {
      const emp = document.createElement('div');
      emp.style.color = '#7f849c';
      const empLoc = L('tab3.dlg.empty');
      emp.textContent = (empLoc && empLoc !== 'tab3.dlg.empty') ? empLoc : '目前搜尋條件下沒有符合的已觸發台詞。';
      dList.appendChild(emp);
      return;
    }

    const MAX_SHOW = 150;
    if (matched.length > MAX_SHOW) {
      const truncHint = document.createElement('div');
      truncHint.className = 'hint';
      truncHint.style.margin = '0 0 4px 0';
      const trLoc = L('tab3.dlg.truncated', { shown: MAX_SHOW, total: matched.length });
      truncHint.textContent = (trLoc && trLoc !== 'tab3.dlg.truncated')
        ? trLoc
        : `僅顯示最新 ${MAX_SHOW} / 共 ${matched.length} 筆符合台詞，請增加關鍵字縮小範圍。`;
      dList.appendChild(truncHint);
    }

    matched.slice(0, MAX_SHOW).forEach(item => {
      const row = document.createElement('div');
      row.style.cssText = 'background:#11111b; border:1px solid #313244; padding:7px 12px; border-radius:6px; font-size:0.83em; display:flex; justify-content:space-between; align-items:center; gap:10px;';
      const lineDiv = document.createElement('div');
      lineDiv.textContent = item.line;
      const dayBadge = document.createElement('span');
      dayBadge.className = 'badge-day';
      dayBadge.textContent = `Day ${item.day}`;
      row.append(lineDiv, dayBadge);
      dList.appendChild(row);
    });
  };
  renderList();

  dCard.appendChild(dList);
  area.appendChild(dCard);
}