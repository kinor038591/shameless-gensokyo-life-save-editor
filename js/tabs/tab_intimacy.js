// === 主分頁「💕 親密與懷孕」（tab_intimacy.js）：📊 親密經歷明細、快照與危險期紀錄 ===

let auditHeroineKey = "reimu";
let auditLogMode = "all"; // "all" | "aware"
let sexLedgerCollapsed = true;

// 換檔與全部復原時自動重置親密經歷篩選狀態
if (typeof registerSessionResetHook === 'function') {
  registerSessionResetHook(() => {
    auditHeroineKey = "reimu";
    auditLogMode = "all";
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

// ==========================================
// 子分頁 1：📊 親密明細與懷孕證據鏈
// ==========================================
function renderSexDetailAuditor(area) {
  if (!saveData || !saveData.heroines || Object.keys(saveData.heroines).length === 0) {
    area.innerHTML = `<div class="card">${L('common.need_save')}</div>`;
    return;
  }

  const hKeys = getAllHeroineKeys();
  if (!hKeys.includes(auditHeroineKey) && hKeys.length > 0) auditHeroineKey = hKeys[0];

  const navCard = document.createElement('div');
  navCard.className = 'card';
  navCard.style.marginBottom = '14px';
  navCard.innerHTML = `<h3>${L('intimacy.sex.pick_hero')}</h3>`;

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
  statHeadSpan.textContent = L('intimacy.sex.ledger_title', { name: getHeroineName(hKey, true) });
  statHead.appendChild(statHeadSpan);

  const statRightBtns = document.createElement('div');
  statRightBtns.style.cssText = 'display:flex; gap:8px; align-items:center;';

  if (!sexLedgerCollapsed) {
    const wipeAllBtn = document.createElement('button');
    wipeAllBtn.type = 'button';
    wipeAllBtn.className = 'danger-btn';
    wipeAllBtn.textContent = L('intimacy.sex.btn_wipe_all');
    wipeAllBtn.onclick = () => {
      if (confirm(L('intimacy.sex.confirm_wipe_all', { name: getHeroineName(hKey) }))) {
        wipeHeroineHistoryScoped(hKey, "ALL", "both");
        notifyDataChanged();
      }
    };
    statRightBtns.appendChild(wipeAllBtn);
  }

  const ledgerToggleBtn = document.createElement('button');
  ledgerToggleBtn.type = 'button';
  ledgerToggleBtn.className = 'small-btn secondary';
  ledgerToggleBtn.textContent = sexLedgerCollapsed ? L('common.btn_expand') : L('common.btn_collapse');
  ledgerToggleBtn.onclick = () => { sexLedgerCollapsed = !sexLedgerCollapsed; renderEditor(); };
  statRightBtns.appendChild(ledgerToggleBtn);

  statHead.appendChild(statRightBtns);
  statCard.appendChild(statHead);

  if (!sexLedgerCollapsed) {
    const tbl = document.createElement('table');
    tbl.className = 'rel-table';
    tbl.innerHTML = `<thead><tr>
      <th>${L('intimacy.sex.th_actor')}</th>
      <th>${L('intimacy.sex.th_kissed')}</th>
      <th title="${L('common.param_prefix', { param: 'sex_count' })}">${L('intimacy.sex.th_sex')}</th>
      <th title="${L('intimacy.sex.th_unaware_tip')}">${L('intimacy.sex.th_unaware')}</th>
      <th title="${L('common.param_prefix', { param: 'consensual_count' })}">${L('intimacy.sex.th_consensual')}</th>
      <th title="${L('common.param_prefix', { param: 'creampie_count' })}">${L('intimacy.sex.th_creampie')}</th>
      <th title="${L('common.param_prefix', { param: 'cheat_count' })}">${L('intimacy.sex.th_cheat')}</th>
      <th title="${L('common.param_prefix', { param: 'max_satisfaction' })}">${L('intimacy.sex.th_max_sat')}</th>
      <th>${L('intimacy.sex.th_clean')}</th>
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
      bBoth.textContent = L('intimacy.sex.btn_wipe_both');
      bBoth.onclick = () => { wipeHeroineHistoryScoped(hKey, aKey, "both"); notifyDataChanged(); };

      const bAwareOnly = document.createElement('button');
      bAwareOnly.type = 'button';
      bAwareOnly.className = 'small-btn secondary';
      bAwareOnly.style.cssText = 'padding:2px 6px; font-size:0.75em;';
      bAwareOnly.textContent = L('intimacy.sex.btn_wipe_aware');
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
  dHead.innerHTML = `<span>${L('intimacy.sex.detail_title')}</span>`;

  const modeToggle = document.createElement('div');
  modeToggle.className = 'pill-group';
  [
    { id: 'all', label: L('intimacy.sex.mode_all') },
    { id: 'aware', label: L('intimacy.sex.mode_aware') }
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
      if (recObj.sleeping) flags.push(L('intimacy.sex.flag_sleeping'));
      if (recObj.drunk) flags.push(L('intimacy.sex.flag_drunk'));
      if (recObj.forced) flags.push(L('intimacy.sex.flag_forced'));
      const flagSuffix = flags.length > 0 ? ` [${flags.join('/')}]` : '';
      box.innerHTML = `<strong style="color:#f5c2e7;">${escapeHtml(lbl)}</strong><span class="badge-day">Day ${escapeHtml(recObj.day ?? '?')}</span><span>${escapeHtml(getActorDisplayName(recObj.actor))}</span><span class="mini-tag">📍 ${escapeHtml(locTxt)}</span>${flagSuffix ? `<span class="mini-tag warn">${escapeHtml(flagSuffix.trim())}</span>` : ''}`;
      return box;
    };
    if (fkRec && fkRec.actor) firstBar.appendChild(buildFirstItem(L('intimacy.sex.first_kiss_lbl'), fkRec));
    if (fsRec && fsRec.actor) firstBar.appendChild(buildFirstItem(L('intimacy.sex.first_sex_lbl'), fsRec));
    detailCard.appendChild(firstBar);
  }

  const pairsObj = curLogObj.pairs || {};
  const pairActors = Object.keys(pairsObj);
  const delRecTipLoc = L('intimacy.sex.del_rec_tip');
  const delRecTip = (delRecTipLoc && delRecTipLoc !== 'intimacy.sex.del_rec_tip')
    ? delRecTipLoc
    : '僅刪除此筆近期快照，不會連動修改累計親密總次數';

  if (pairActors.length === 0) {
    const empty = document.createElement('div');
    empty.style.color = '#7f849c';
    empty.textContent = L('intimacy.sex.detail_empty', { mode: auditLogMode });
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
      subTitle.textContent = L('intimacy.sex.actor_sub', { actor: getActorDisplayName(aKey), n: recList.length });
      detailCard.appendChild(subTitle);

      recList.forEach((rec, rIdx) => {
        const box = document.createElement('div');
        box.style.cssText = 'background:#11111b; border:1px solid #313244; border-radius:6px; padding:10px 12px; margin-bottom:10px; display:flex; flex-direction:column; gap:8px;';

        const topRow = document.createElement('div');
        topRow.style.cssText = 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; font-size:0.82em;';
        const metaHtml = L('intimacy.sex.rec_meta', {
          room: escapeHtml(formatHistoryRoomDisplay(rec)),
          rel: escapeHtml(rec.relation || '-'),
          inv: escapeHtml(rec.invited === 'her' ? L('intimacy.sex.inv_her') : L('intimacy.sex.inv_him'))
        });
        topRow.innerHTML = `<span><span class="badge-day">${escapeHtml(L('common.day_slot', { day: rec.day, slot: rec.slot }))}</span> ${metaHtml}</span>`;

        const delRecBtn = document.createElement('button');
        delRecBtn.type = 'button';
        delRecBtn.className = 'danger-btn';
        delRecBtn.textContent = L('intimacy.sex.btn_del_rec');
        delRecBtn.title = delRecTip;
        delRecBtn.onclick = () => { recList.splice(rIdx, 1); notifyDataChanged(); };
        topRow.appendChild(delRecBtn);
        box.appendChild(topRow);

        const flagSpecs = [
          { prop: "cheat", label: L('intimacy.sex.flag_cheat'), tooltip: L('common.param_prefix', { param: 'cheat' }) },
          { prop: "condom", label: L('intimacy.sex.flag_condom'), tooltip: L('common.param_prefix', { param: 'condom' }) },
          { prop: "believed_condom", label: L('intimacy.sex.flag_bel_condom'), tooltip: L('common.param_prefix', { param: 'believed_condom' }) },
          { prop: "drunk", label: L('intimacy.sex.flag_drunk'), tooltip: L('common.param_prefix', { param: 'drunk' }) },
          { prop: "forced", label: L('intimacy.sex.flag_forced'), tooltip: L('common.param_prefix', { param: 'forced' }) },
          { prop: "coerced", label: L('intimacy.sex.flag_coerced'), tooltip: L('common.param_prefix', { param: 'coerced' }) },
          { prop: "sleeping", label: L('intimacy.sex.flag_sleeping'), tooltip: L('common.param_prefix', { param: 'sleeping' }) },
          { prop: "hypno", label: L('intimacy.sex.flag_hypno'), tooltip: L('common.param_prefix', { param: 'hypno' }) },
          { prop: "paid", label: L('intimacy.sex.flag_paid'), tooltip: L('common.param_prefix', { param: 'paid' }) }
        ];
        box.appendChild(createMultiTogglePills(
          rec,
          flagSpecs,
          recIndexAligned ? ["heroines", hKey, "self", "sexlog", auditLogMode, "pairs", aKey, "recent", String(rIdx)] : null
        ));

        const numGrid = document.createElement('div');
        numGrid.style.cssText = 'display:grid; grid-template-columns:repeat(auto-fit, minmax(135px, 1fr)); gap:8px; margin-top:2px;';
        [
          [L('intimacy.sex.num_inside'), 'cum_inside'],
          [L('intimacy.sex.num_holed'), 'cum_holed'],
          [L('intimacy.sex.num_orgasms'), 'orgasms'],
          [L('intimacy.sex.num_faints'), 'faints'],
          [L('intimacy.sex.num_pct'), 'pct'],
          [L('intimacy.sex.num_sat'), 'satisfaction']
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
